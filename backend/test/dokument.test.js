// Tester för panel 4: filläsning, sökning i filer, argumentbanken och utkastet.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { analysera, hittaAtalspunkter, hittaSignal, hittaBrott, hittaDatum } from "../../docs/analys.js";
import { ARGUMENT, RUBRICERING, INVANDNINGAR, GRUPPER } from "../../docs/argument.js";
import { byggKontext, foreslaArgument, hittaInvandningar, byggUtkast } from "../../docs/utkast.js";
import { lasFil, lasDocx, skapaDocx } from "../../docs/filer.js";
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
  brott: brott.map(([typId, manader], i) => ({ instId: i + 1, typId, manader })),
  vikter: [], golvProcent: 3, straffskalor: STRAFFSKALOR, takAllmantManader: 216, allmantGolvManader: 1, ...extra,
});

function utkast({ filer = [FIL], res = rakna([]), val = {}, valj = (a) => a.foreslagen } = {}) {
  const fakta = analysera(filer, STRAFFSKALOR, IDAG);
  const ctx = byggKontext({ res, fakta, idag: new Date(IDAG) });
  return byggUtkast({
    val: { typ: "yttrande", installning: "", malnr: "", domstol: "", klient: "", ...val },
    fakta, ctx, argument: foreslaArgument(filer, ctx).filter(valj), invandningar: hittaInvandningar(filer), res,
    straffskalor: STRAFFSKALOR, referensdomar, datum: "23 december 2026",
    kallor: new Map([...referensdomar, ...forklarande].map((r) => [r.id, { namn: r.id, url: r.kalla_url }])),
  }).replace(/\s+/g, " ");
}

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
  assert.match(html, /ska stöld bedömas som ringa stöld och rån bedömas som grov stöld\./);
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
