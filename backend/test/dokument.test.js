// Tester för panel 4: filläsning, sökning i filer, argumentbanken och utkastet.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { analysera, forKlient, hittaAtalspunkter, hittaSignal, hittaBrott, hittaDatum } from "../../docs/analys.js";
import { ARGUMENT, RUBRICERING, INVANDNINGAR, GRUPPER } from "../../docs/argument.js";
import { byggKontext, foreslaArgument, hittaInvandningar, byggUtkast } from "../../docs/utkast.js";
import { aterstallLage, farErsattaUtkast, fyllFalt } from "../../docs/dokument.js";
import { lasFil, lasDocx, saknadTextNotis, skapaDocx } from "../../docs/filer.js";
import { domText } from "../../docs/pm.js";
import { berakna } from "../../docs/calc.js";
import { STRAFFSKALOR } from "../src/straffskalor.js";

const lasJson = (namn) => JSON.parse(fs.readFileSync(new URL(`../../docs/data/${namn}`, import.meta.url), "utf8"));
const { referensdomar } = lasJson("referensdomar.json");
const { forklarande_kallor: forklarande } = lasJson("forklarande-kallor.json");

const FIL = {
  namn: "stamning.pdf",
  sidor: [
    `STÄMNINGSANSÖKAN
Göteborgs tingsrätt
Mål nr: B 1234-26
Tilltalad: Kim Exempel, 20090115-1234

1. RÅN (8 kap. 5 § brottsbalken)
Gärning
Kim Exempel har den 3 oktober 2026 med hot om våld till-
gripit en mobiltelefon. Kim Exempel begick gärningen med uppsåt.

2. STÖLD (8 kap. 1 § brottsbalken)
Kim Exempel har den 5 oktober 2026 stulit varor för 2 300 kr.`,
    `Kim erkänner stölden men förnekar rån. Kim är inte tidigare dömd.
Enligt utredningen har Kim ersatt målsäganden för varorna. Kim har ett missbruk av tabletter.
Gärningen var planerad. Kim erkänner inte att det fanns en kniv.`,
  ],
};
const IDAG = "2026-12-23";
const rakna = (brott, extra = {}) => berakna({
  brott: brott.map(([typId, manader, falt = {}], i) => ({ instId: i + 1, typId, manader, ...falt })),
  vikter: [], golvProcent: 3, straffskalor: STRAFFSKALOR, takAllmantManader: 216, allmantGolvManader: 1, ...extra,
});

function utkast({ filer = [FIL], res = rakna([]), val = {}, valj = (a) => a.foreslagen } = {}) {
  const fakta = analysera(filer, STRAFFSKALOR, IDAG);
  const ctx = byggKontext({ res, fakta, installning: val.installning, idag: new Date(IDAG) });
  return byggUtkast({
    val: { typ: "yttrande", installning: "", malnr: "", domstol: "", klient: "", ...val },
    fakta, ctx, argument: foreslaArgument(filer, ctx).filter(valj), invandningar: hittaInvandningar(filer), res,
    straffskalor: STRAFFSKALOR, referensdomar, datum: "23 december 2026",
    kallor: new Map([...referensdomar, ...forklarande].map((r) => [r.id, { namn: r.id, url: r.kalla_url }])),
  }).replace(/\s+/g, " ");
}

test("byggUtkast: straffvärde under minimistraffet kräver att skälet fylls i", () => {
  assert.match(utkast({ res: rakna([["ran", 8, { underMinimum: true }]]) }), /Straffet för rån ska bestämmas under straffskalans minimum\. <mark>\[Ange skälet/);
  assert.doesNotMatch(utkast({ res: rakna([["ran", 20]]) }), /straffskalans minimum/);
});

test("argumentbanken: varje dom finns i databasen och brottstyperna i straffskalorna", () => {
  const ids = new Set([...referensdomar, ...forklarande].map((r) => r.id));
  const typer = new Set(STRAFFSKALOR.map((s) => s.id));
  for (const a of ARGUMENT) {
    assert.ok(GRUPPER[a.grupp], a.id);
    for (const [id, text, t] of a.domar) {
      assert.ok(ids.has(id), `${a.id}: ${id} saknas`);
      assert.ok(text.length > 20, id);
      for (const x of t ?? []) assert.ok(typer.has(x), `${a.id}: ${x}`);
    }
  }
  for (const r of RUBRICERING) {
    assert.ok(ids.has(r.id), r.id);
    for (const x of r.typer) assert.ok(typer.has(x), x);
  }
  // Domar som nämns i löptext, t.ex. i invändningarna.
  const lopande = [...ARGUMENT.map((a) => a.mot), ...INVANDNINGAR.map((i) => i.svar)].join(" ");
  const kanda = JSON.stringify([...referensdomar.map((r) => r.id), ...forklarande.map((f) => f.titel)]);
  for (const [nja] of lopande.matchAll(/NJA \d{4} s\. \d+/g)) assert.ok(kanda.includes(nja), nja);
});

test("analysera: åtalspunkter, målnummer, domstol, klient och ålder", () => {
  const f = analysera([FIL], STRAFFSKALOR, IDAG);
  assert.deepEqual(f.atalspunkter.map((p) => [p.typId, p.datum, p.sida]), [["ran", "2026-10-03", 1], ["stold", "2026-10-05", 1]]);
  assert.match(f.atalspunkter[0].text, /^Kim Exempel har den 3 oktober 2026 med hot om våld tillgripit/);
  assert.deepEqual([f.malnr, f.domstol, f.klient, f.alder], ["B 1234-26", "Göteborgs tingsrätt", "Kim Exempel", 17]);
});

test("hittaAtalspunkter: text ur andra avsnitt hamnar inte i åklagarens gärningsbeskrivning", () => {
  const punkter = (sidor) => hittaAtalspunkter([{ namn: "a", sidor }], STRAFFSKALOR).map((p) => p.text);
  assert.deepEqual(punkter(["1. HÄLERI\nKim har tagit emot en telefon.\nBevisning\nKim uppger att den var hans."]), ["Kim har tagit emot en telefon."]);
  assert.deepEqual(punkter(["1. HÄLERI\nKim har tagit emot en telefon.", "Kim erkänner."]), ["Kim har tagit emot en telefon."]);
  assert.deepEqual(punkter(["1. HÄLERI\nKim har tagit emot", "en telefon."]), ["Kim har tagit emot en telefon."]);
});

test("hittaBrott: grövre grad räknas inte som grundbrottet, och sammansatta ord hoppas över", () => {
  const b = hittaBrott([{ namn: "a", sidor: ["Grov stöld och grova stölder. Rånet. Stöldgods. Häleriet. Transport. Ringa stöld, snatteri."] }], STRAFFSKALOR);
  const antal = Object.fromEntries(b.map((x) => [x.typId, x.antal]));
  assert.equal(antal.grov_stold, 2);
  assert.equal(antal.ringa_stold, 2);
  assert.equal(antal.ran, 1);
  assert.equal(antal.haleri, 1);
  assert.equal(antal.stold, undefined);
});

test("hittaDatum: båda formaten, ogiltiga hoppas över", () => {
  assert.deepEqual(hittaDatum("den 3 mars 2026, 2025-12-01 och 2025-13-40"), ["2026-03-03", "2025-12-01"]);
});

test("hittaSignal: nekande meningar räknas inte som erkännande", () => {
  const utredning = ARGUMENT.find((a) => a.id === "utredning");
  assert.equal(hittaSignal([{ namn: "a", sidor: ["Hon erkänner inte gärningen. Han förnekar."] }], utredning).length, 0);
  assert.equal(hittaSignal([{ namn: "a", sidor: ["Hon erkänner gärningen."] }], utredning).length, 1);
});

test("hittaSignal: numret på nästa åtalspunkt följer inte med i citatet", () => {
  const planering = INVANDNINGAR.find((i) => i.id === "planering");
  const [traff] = hittaSignal([{ namn: "a", sidor: ["Det föregicks av särskild planering.\n2. STÖLD\nKim tog en cykel."] }], planering);
  assert.equal(traff.citat, "Det föregicks av särskild planering.");
});

test("foreslaArgument: förslag efter filerna, kalkylatorn och åldern", () => {
  const ctx = byggKontext({ res: rakna([]), fakta: analysera([FIL], STRAFFSKALOR, IDAG), idag: new Date(IDAG) });
  const forslag = foreslaArgument([FIL], ctx).filter((a) => a.foreslagen).map((a) => a.id);
  for (const id of ["bevis", "rubricering", "mangdrabatt", "ungdom", "ersatt", "villkorlig", "skyddstillsyn"]) assert.ok(forslag.includes(id), id);
  for (const id of ["jobb", "psyk", "tid", "nodvarn"]) assert.ok(!forslag.includes(id), id);
  const tomt = byggKontext({ res: rakna([]), fakta: analysera([], STRAFFSKALOR, IDAG) });
  assert.deepEqual(foreslaArgument([], tomt).filter((a) => a.foreslagen), []);
});

test("byggUtkast: yrkanden, citat med källa, siffror ur kalkylatorn och arbetsblad", () => {
  const html = utkast({ res: rakna([["ran", 20], ["stold", 10]], { alderVidBrott: 17 }), val: { installning: "fornekar", klient: "Kim <b>" } });
  assert.match(html, /Kim &lt;b&gt; förnekar brott/);
  assert.match(html, /inte i något fall bedömas högre än 25.månader/);
  assert.match(html, /ersatt målsäganden för varorna\.” \(stamning\.pdf, s\. 2\)/);
  assert.match(html, /NJA 2025:12\.<\/strong>/);
  assert.match(html, /Arbetsblad.*Planering och systematik.*Gärningen var planerad/);
  assert.match(html, /Vid en fällande dom ska stöld i stället bedömas som ringa stöld, och rån som grov stöld\./);
  assert.doesNotMatch(html, /undefined|\[object|NaN|kalkylatorn/);
});

test("byggUtkast: fungerar utan filer och brott, och med alla argument på en gång", () => {
  assert.match(utkast({ filer: [] }), /\[Beskriv kort vad åtalet gäller/);
  for (const alder of [16, 19, 40]) {
    const html = utkast({ res: rakna(STRAFFSKALOR.map((s) => [s.id, s.min_manader || 1]), { alderVidBrott: alder }), valj: () => true });
    assert.doesNotMatch(html, /undefined|\[object|NaN/);
  }
});

test("domText: tar bort kalkylatorns etiketter men inte innehåll", () => {
  assert.equal(domText('Gränsdragningsmål ("Pianobäraren"), INTE ett flerfaldighetsexempel: en man tog en plånbok.'), "En man tog en plånbok.");
  assert.equal(domText("FRIANDE DOM - en man köpte silver."), "FRIANDE DOM - en man köpte silver.");
  assert.equal(domText("Straffet blev 1 år. En av de bästa domarna för den här kalkylatorn."), "Straffet blev 1 år.");
  for (const r of referensdomar) assert.ok(domText(r.brott_sammanfattning).length > 40, r.id);
});

test("Word: skapad fil går att läsa igen, med specialtecken", async () => {
  const blob = skapaDocx([{ stil: "h1", delar: [{ text: "Å & <b>" }] }, { stil: "num", delar: [{ text: "Rad 1\nRad 2", fet: true }] }]);
  assert.equal((await lasDocx(new Uint8Array(await blob.arrayBuffer()))).trim(), "Å & <b>\nRad 1\nRad 2");
});

test("lasFil: tydliga fel för fel format och tomma filer", async () => {
  await assert.rejects(lasFil(new File(["x"], "a.doc")), /\.doc går inte/);
  await assert.rejects(lasFil(new File(["x"], "a.png")), /Bara PDF/);
  await assert.rejects(lasFil(new File(["  "], "a.txt")), /ingen text/);
  assert.deepEqual(await lasFil(new File(["Hej"], "a.TXT")), { namn: "a.TXT", sidor: ["Hej"] });
});

// ---- Den tilltalades ålder ----

const medText = (text) => analysera([{ namn: "a", sidor: [text] }], STRAFFSKALOR, IDAG);
const PUNKT = "\n1. STÖLD (8 kap. 1 § brottsbalken)\nKim Exempel har den 5 oktober 2026 stulit varor.";

test("ålder: personnummer som hör till målsägande eller vittne används aldrig", () => {
  for (const text of [
    "Tilltalad: Kim Exempel\nMålsägande: Anna Testberg, 19850101-1234",
    "Tilltalad: Kim Exempel, adress okänd\nVittne\nOlle Prov\nPersonnummer 19850101-1234",
    "Den tilltalade Kim Exempel slog Anna Testberg, 19850101-1234.",
    "Misstänkt\nMålsägande Anna Testberg, 19850101-1234",
    "Hörd person\nTestberg, Anna\nPersonnummer\n19850101-1234\nDen hörde är\nMålsägande\nBrott där Kim är misstänkt",
  ]) assert.equal(medText(text + PUNKT).alder, null, text);
});

test("ålder: den tilltalades eget personnummer hittas i olika uppställningar", () => {
  for (const text of [
    "Målsägande: Anna Testberg, 19850101-1234\nTilltalad: Kim Exempel, 20061001-1234",
    "Misstänkt (Efternamn och förnamn)\nExempel, Kim\nPersonnummer\n20061001-1234",
    "Hörd person\nExempel, Kim\nPersonnummer\n061001-1234\nDen hörde är\nMisstänkt",
    "TILLTALAD\nKim Exempel (20061001-1234)",
    "Tilltalad: 20061001-1234",
  ]) assert.equal(medText(text + PUNKT).alder, 20, text);
});

test("ålder: flera tilltalade hålls isär och klienten avgör vems ålder som används", () => {
  const f = medText(`Tilltalade
Kim Exempel, 20061001-1234
Robin Prov, 19900101-1234
Målsägande: Anna Testberg, 19850101-1234

1. STÖLD (8 kap. 1 § brottsbalken)
Robin Prov har den 5 oktober 2025 stulit varor.

2. RÅN (8 kap. 5 § brottsbalken)
Kim Exempel och Robin Prov har den 5 oktober 2026 rånat Anna Testberg.`);
  assert.deepEqual(f.tilltalade, [
    { namn: "Kim Exempel", alder: 20, forstaDatum: "2026-10-05" },
    { namn: "Robin Prov", alder: 35, forstaDatum: "2025-10-05" },
  ]);
  assert.deepEqual([f.alder, f.klient], [null, ""]);
  const vald = (klient) => { const v = forKlient(f, klient); return [v.alder, v.forstaDatum]; };
  assert.deepEqual(vald("Prov, Robin"), [35, "2025-10-05"]);
  assert.deepEqual(vald("Kim"), [20, "2026-10-05"]);
  assert.deepEqual(vald(""), [null, null]);
  assert.deepEqual(vald("Någon Annan"), [null, null]);
  assert.equal(byggKontext({ res: rakna([]), fakta: forKlient(f, "") }).ungdomsreduktion, false);
  // Bara den ena har ett personnummer: åldern får inte användas för den andra.
  const en = medText("Tilltalad: Kim Exempel, 20061001-1234\nTilltalad: Robin Prov" + PUNKT);
  assert.deepEqual([en.alder, en.klient, forKlient(en, "Robin Prov").alder, forKlient(en, "Kim Exempel").alder], [null, "", null, 20]);
});

// ---- Fälten, inställningen och utkastet ----

test("fyllFalt: egna uppgifter står kvar, ifyllda följer filerna", () => {
  const tomt = { malnr: "", domstol: "", klient: "", installning: "fornekar" };
  const a = fyllFalt(tomt, {}, { malnr: "B 1-26", domstol: "Örebro tingsrätt", klient: "Kim Exempel" });
  assert.deepEqual(a.val, { malnr: "B 1-26", domstol: "Örebro tingsrätt", klient: "Kim Exempel", installning: "fornekar" });
  // Användaren skriver en egen klient. Sedan byts filen, och till sist tas den bort.
  const egen = { val: { ...a.val, klient: "Robin Prov" }, auto: { ...a.auto, klient: false } };
  const b = fyllFalt(egen.val, egen.auto, { malnr: "B 2-26", domstol: "", klient: "Anna Testberg" });
  assert.deepEqual(b.val, { malnr: "B 2-26", domstol: "", klient: "Robin Prov", installning: "fornekar" });
  const c = fyllFalt(b.val, b.auto, { malnr: "", domstol: "", klient: "" });
  assert.deepEqual(c.val, { malnr: "", domstol: "", klient: "Robin Prov", installning: "fornekar" });
});

test("bevisargumentet förväljs inte vid erkännande", () => {
  const fakta = analysera([FIL], STRAFFSKALOR, IDAG);
  const bevis = (installning) => foreslaArgument([FIL], byggKontext({ res: rakna([]), fakta, installning })).find((a) => a.id === "bevis");
  assert.equal(bevis("erkanner").foreslagen, false);
  for (const i of ["", "fornekar", "delvis"]) assert.equal(bevis(i).foreslagen, true, i);
});

test("\"förnekar inte\" är inget förnekande", () => {
  const [bevis, utredning] = ["bevis", "utredning"].map((id) => ARGUMENT.find((a) => a.id === id));
  const traff = (mening, regel) => hittaSignal([{ namn: "a", sidor: [mening] }], regel).length === 1;
  for (const m of ["Kim förnekar inte gärningen.", "Kim förnekar ej stölden.", "Kim har inte förnekat stölden.", "Därför förnekar hon inte brottet.", "Kim bestrider inte kravet.", "Kim har aldrig bestritt det."]) {
    assert.equal(traff(m, bevis), false, m);
  }
  for (const m of ["Kim förnekar brott.", "Kim förnekar inte stölden men förnekar rånet.", "Kim nekar.", "Kim bestrider kravet.", "Kim förnekar att hon inte betalade.", "Förnekar gärningen."]) {
    assert.equal(traff(m, bevis), true, m);
  }
  assert.equal(traff("Kim förnekar inte stölden utan erkänner den.", utredning), true);
  assert.equal(traff("Kim erkänner stölden men förnekar rånet.", utredning), false);
});

test("ett redigerat utkast ersätts bara efter en fråga", () => {
  const fragor = [];
  const fraga = (svar) => () => { fragor.push(svar); return svar; };
  assert.equal(farErsattaUtkast({ html: "", redigerat: false }, fraga(false)), true);
  assert.equal(farErsattaUtkast({ html: "<p>", redigerat: false }, fraga(false)), true);
  assert.deepEqual(fragor, []);
  assert.equal(farErsattaUtkast({ html: "<p>", redigerat: true }, fraga(false)), false);
  assert.equal(farErsattaUtkast({ html: "<p>", redigerat: true }, fraga(true)), true);
  assert.deepEqual(fragor, [false, true]);
  // Ett utkast som sparats före ändringen kan vara redigerat.
  assert.deepEqual([aterstallLage({ html: "<p>" }), aterstallLage({ html: "<p>", redigerat: false }), aterstallLage(undefined)].map((l) => l.redigerat), [true, false, false]);
});

test("omrubricering: meningen fungerar med ett, två och tre brott", () => {
  const mening = (typer) => /Vid en fällande dom ska [^.]*\./.exec(utkast({ filer: [], res: rakna(typer.map((t) => [t, 80])), valj: (a) => a.id === "rubricering" }))[0];
  assert.equal(mening(["ran"]), "Vid en fällande dom ska rån i stället bedömas som grov stöld.");
  assert.equal(mening(["stold", "ran"]), "Vid en fällande dom ska stöld i stället bedömas som ringa stöld, och rån som grov stöld.");
  assert.equal(mening(["stold", "ran", "grovt_ran"]), "Vid en fällande dom ska stöld i stället bedömas som ringa stöld, rån som grov stöld, och grovt rån som rån av normalgraden.");
});

test("mängdrabatten beskrivs efter den modell som används", () => {
  const text = (brott, modell) => utkast({ filer: [], res: rakna(brott, { modell }), valj: (a) => a.id === "mangdrabatt" });
  const latta = [["stold", 10], ["stold", 6]], svara = [["ran", 24], ["stold", 6]];
  assert.match(text(latta, "halvering"), /Med minskande tillägg blir det samlade straffvärdet/);
  assert.match(text(latta, "andelsmodell"), /svåraste brottet fullt ut och hälften av vart och ett av de övriga blir det samlade straffvärdet <strong>13.månader/);
  assert.match(text(svara, "andelsmodell"), /fullt ut och en tredjedel av vart och ett av de övriga blir det samlade straffvärdet <strong>26.månader/);
  for (const b of [latta, svara]) assert.doesNotMatch(text(b, "andelsmodell"), /minskande/);
});

// ---- Filer ----

test("Word: tabbstopp i styckeformatet räknas inte som tecken, men tabbar i texten gör det", async () => {
  // En okomprimerad zip-fil med bara word/document.xml.
  const las = (inre) => {
    const xml = new TextEncoder().encode(`<w:document><w:body>${inre}</w:body></w:document>`);
    const namn = new TextEncoder().encode("word/document.xml");
    const b = Buffer.alloc(30 + namn.length + xml.length + 46 + namn.length + 22);
    b.writeUInt32LE(0x04034b50, 0); b.writeUInt16LE(namn.length, 26); b.set(namn, 30); b.set(xml, 30 + namn.length);
    const r = 30 + namn.length + xml.length;
    b.writeUInt32LE(0x02014b50, r); b.writeUInt32LE(xml.length, r + 20); b.writeUInt16LE(namn.length, r + 28); b.set(namn, r + 46);
    const s = r + 46 + namn.length;
    b.writeUInt32LE(0x06054b50, s); b.writeUInt16LE(1, s + 10); b.writeUInt32LE(r, s + 16);
    return lasDocx(new Uint8Array(b));
  };
  const stopp = '<w:pPr><w:tabs><w:tab w:val="left" w:pos="720"/><w:tab w:val="right" w:pos="9000"/></w:tabs></w:pPr>';
  assert.equal(await las(`<w:p>${stopp}<w:r><w:t>Mål</w:t><w:tab/><w:t>B 1-26</w:t></w:r></w:p>`), "Mål\tB 1-26\n");
  assert.equal(await las(`<w:p><w:pPr><w:tabs/></w:pPr><w:r><w:t>Kvar</w:t></w:r></w:p><w:p>${stopp}<w:r><w:t>Två</w:t></w:r></w:p>`), "Kvar\nTvå\n");
});

// Minsta möjliga PDF med en sida per text. Tom text ger en sida utan text, som en inskannad sida.
function pdf(texter) {
  const obj = ["<</Type/Catalog/Pages 2 0 R>>", `<</Type/Pages/Count ${texter.length}/Kids[${texter.map((_, i) => `${4 + i * 2} 0 R`).join(" ")}]>>`, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>"];
  texter.forEach((t, i) => {
    const strom = t ? `BT /F1 12 Tf 50 700 Td (${t}) Tj ET` : "0 0 100 100 re f";
    obj.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ${5 + i * 2} 0 R>>`, `<</Length ${strom.length}>>stream\n${strom}\nendstream`);
  });
  let ut = "%PDF-1.4\n";
  const pos = obj.map((o, i) => { const p = ut.length; ut += `${i + 1} 0 obj${o}endobj\n`; return p; });
  const xref = ut.length;
  ut += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n${pos.map((p) => `${String(p).padStart(10, "0")} 00000 n \n`).join("")}trailer<</Size ${obj.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return new File([ut], "a.pdf");
}

test("PDF: sidor utan text ger en varning", async () => {
  const blandad = await lasFil(pdf(["Hej", "", "Svej", "", ""]));
  assert.deepEqual([blandad.sidor.map((s) => s.trim()), blandad.utanText], [["Hej", "", "Svej", "", ""], [2, 4, 5]]);
  assert.equal(saknadTextNotis(blandad), "Sidorna 2 och 4–5 saknar text och är inte genomsökta. De kan vara inskannade.");
  assert.equal(saknadTextNotis({ utanText: [3] }), "Sidan 3 saknar text och är inte genomsökt. Den kan vara inskannad.");
  const hel = await lasFil(pdf(["Hej"]));
  assert.deepEqual([hel.utanText, saknadTextNotis(hel)], [undefined, ""]);
  await assert.rejects(lasFil(pdf(["", ""])), /ingen text/);
});
