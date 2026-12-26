// Lokal databas med gamla handlingar (stämningsansökningar, yttranden m.m.) som skrivförlagor.
// Handlingarna innehåller personuppgifter. Därför ligger allt utanför repot och OneDrive, och
// bara anonymiserad text sparas i databasen. Används inte av sajten.
//
//   npm run forlagor                  läser in filerna i mappen original
//   npm run forlagor -- --ta-bort 3   tar bort förlaga 3

import { DatabaseSync } from "node:sqlite";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { lasFil, saknadTextNotis } from "../../docs/filer.js";
import { hittaBrott, hittaDatum, rubriklasare } from "../../docs/analys.js";
import { STRAFFSKALOR } from "./straffskalor.js";

export const MAPP = process.env.MANGDRABATT_FORLAGOR || path.join(os.homedir(), "mangdrabatt-forlagor");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS forlagor (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hash TEXT NOT NULL UNIQUE,
    dokumenttyp TEXT NOT NULL,
    ar INTEGER,
    brottstyper TEXT NOT NULL DEFAULT '[]',
    antal_sidor INTEGER NOT NULL,
    text TEXT NOT NULL,
    inlast TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS avsnitt (
    forlaga_id INTEGER NOT NULL REFERENCES forlagor(id) ON DELETE CASCADE,
    ordning INTEGER NOT NULL,
    typ TEXT NOT NULL,
    brottstyp TEXT,
    rubrik TEXT NOT NULL,
    text TEXT NOT NULL,
    PRIMARY KEY (forlaga_id, ordning)
);
CREATE INDEX IF NOT EXISTS avsnitt_typ ON avsnitt (typ, brottstyp);
`;

// ---- Anonymisering ----

const NAMNORD = "\\p{Lu}[\\p{L}'’]+(?:-\\p{Lu}[\\p{L}'’]+)*";
const STORT_ORD = "\\p{Lu}\\p{Ll}[\\p{L}'’]*(?:-\\p{Lu}\\p{Ll}+)*";
const PARTIKEL = "(?:(?:von|van|af|de|la|al|el|bin)[ \\t]+)?";
const HELT_NAMN = `${NAMNORD}(?:,?[ \\t]+${PARTIKEL}${NAMNORD}){1,3}`;
// "Efternamn, Förnamn", även utan mellanslag, med radbrytning efter kommat eller med initial.
const OMVANT_NAMN = `(?<![\\p{L}-])(?<!\\p{Lu}[\\p{L}'’-]+[ \\t]+)(${NAMNORD})[ \\t]?,[ \\t]*\\n?[ \\t]*(${NAMNORD}(?:[ \\t]+${NAMNORD}){0,2}|\\p{Lu}(?!\\p{L}))`;
const PNR = "(?<!\\d)(?:19|20)?\\d{6}[ \\t]?[-–+][ \\t]?(?:\\d{4}|[xX]{4})(?!\\d)";

const ROLLER = {
  TILLTALAD: "[Tt]illtalade?n?|TILLTALAD|[Mm]isstänkte?|MISSTÄNKT|[Ss]varanden?|SVARANDE",
  MÅLSÄGANDE: "[Mm]ålsäganden?|MÅLSÄGANDE|[Kk]äranden?|KÄRANDE",
  VITTNE: "[Vv]ittnet?|VITTNE",
  OMBUD: "[Ff]örsvararen?|FÖRSVARARE|[Aa]dvokaten?|ADVOKAT|[Bb]iträdande jurist(?:en)?|[Mm]ålsägandebiträdet?|MÅLSÄGANDEBITRÄDE|[Oo]mbudet?|OMBUD",
  ÅKLAGARE: "(?:[Kk]ammar|[Vv]ice chefs|[Cc]hefs|[Ee]xtra |[Ss]enior )?[Åå]klagaren?|ÅKLAGARE",
};

// Ord med stor bokstav som inte är namn. Jämförs med små bokstäver.
const VANLIGA = new Set(`den det de detta denna dessa en ett han hon hen man jag vi ni när där då om att av för från med mot och
  men samt eller enligt efter under över vid till trots genom gärningen brottet brotten som så sedan även inte ingen inget båda
  både alla allt varje vissa någon något vidare därefter därför dessutom således härutöver i på ur utan innan mellan
  tilltalad tilltalade misstänkt målsägande målsäganden vittne vittnet försvarare åklagare åklagaren advokat ombud part parter
  svarande kärande biträde rätten tingsrätten hovrätten domstolen högsta mark allmänna offentlig särskild särskilda muntlig skriftlig
  bevis bevisning lagrum gärning yrkande yrkanden ansvarsyrkande inställning bakgrund grund grunder påföljd skadestånd bilaga
  handläggning personnummer adress telefon mobil epost e-post mål målnr diarienummer datum sida postadress född medborgarskap
  sverige svensk svenska europakonventionen europadomstolen brottsbalken rättegångsbalken polisen polismyndigheten åklagarmyndigheten
  kriminalvården migrationsverket försäkringskassan skatteverket januari februari mars april maj juni juli augusti september oktober
  november december måndag tisdag onsdag torsdag fredag lördag söndag stämningsansökan yttrande plädering överklagande svaromål
  grov grovt ringa försök medhjälp anstiftan förhör förhöret handlingarna utredningen ja nej ansökan stämning kammare kammaren
  särskilt ärende ärendenummer kammaråklagare chefsåklagare målsägandebiträde nja rh brb rb hd hovrätt tingsrätt domstol sakframställning omständigheter staten statens justitiekanslern
  personalia personbevis hörd hörs
  hur vad varför vem vilka vilken vilket var finns kan ska skulle borde är har hade gäller erkänner förnekar ge visa jämför
  förklara skriv hitta tidigare ostraffad åtalad hans hennes hens nu tack rånet stölden`.split(/\s+/)
  .concat(STRAFFSKALOR.flatMap((s) => s.namn.toLowerCase().split(/[\s,]+/))));

// Vanliga ord som också är namn. De döljs när de skrivs som namn, men inte i datum.
const MANADSNAMN = ["mars", "april", "maj", "juni", "juli"];
const TVETYDIGA = new Set([...MANADSNAMN, "hans", "mark"]);
const arTvetydigt = (ord) => TVETYDIGA.has(ord.toLowerCase());
const arVanligt = (ord) => VANLIGA.has(ord.toLowerCase()) && !arTvetydigt(ord);
const MANADER = "(?:januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december)";
const DATUM_EFTER = new RegExp(`^(?:[ \\t]*(?:[-–/,]|och|till)[ \\t]*(?:\\d{1,2}[ \\t]+)?${MANADER})*[ \\t]*,?[ \\t]*\\d{4}(?!\\d)`, "iu");
const arDatum = (ord, text, index) => MANADSNAMN.includes(ord.toLowerCase())
  && (/(?<!\d)\d{1,2}[.:]?[ \t]*$/.test(text.slice(Math.max(0, index - 6), index)) || DATUM_EFTER.test(text.slice(index + ord.length, index + ord.length + 60)));
const flykta = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const NUMMER = [
  [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/gu, "[E-POST]"],
  [/(?:https?:\/\/|www\.)\S+/gi, "[LÄNK]"],
  [new RegExp(PNR, "g"), "[PERSONNUMMER]"],
  [/(född(?:\s+den)?\s+)(?:\d{4}-\d{2}-\d{2}|\d{8}|\d{6}|\d{1,2}\s+\p{L}+\s+\d{4})/giu, "$1[FÖDELSEDATUM]"],
  [/(?<![\p{L}\d])(?:B|T|Ö|FT|PMT|ÄT)[ \t]?\d{1,6}[-–/]\d{2,4}(?!\d)/gu, "[MÅLNUMMER]"],
  [/(?<![\p{L}\d])(?:AM|K|5000-K|0\d{3}-K|EB)-?\d{2,8}[-–]\d{2,4}(?:[-–]\d+)?(?!\d)/gu, "[DIARIENUMMER]"],
  [/(?<!\d)(?:\d{1,3}\.){3}\d{1,3}(?!\d)/g, "[IP-ADRESS]"],
  [/(?<![\d-])(?:\+46|0046|0)[ \t]?\(?0?\)?[1-9]\d{0,2}[ \t]?[-–]?[ \t]?\d{2,3}(?:[ \t]?\d{2,3}){1,3}(?![\d-])/g, "[TELEFON]"],
  [/(?<!\p{L})[A-HJ-PR-UW-Z]{3}[ \t]?\d{2}[A-HJ-PR-UW-Z\d](?![\p{L}\d])/gu, "[REGNUMMER]"],
  [/(?<!\d)\d{4}[- ,]?\d{2,4}[- ]?\d{3,4}[- ]?\d{3,4}(?!\d)/g, "[KONTONUMMER]"],
  [/(?<!\p{L})\p{Lu}[\p{L}-]*(?:[ \t]\p{Lu}?[\p{L}-]+)?(?:gatan|vägen|gränden?|torget|stigen|allén?|platsen|backen|plan|leden|väg|gata)[ \t]+\d+(?:[ \t]?\p{L}(?!\p{L}))?(?:[ \t]*,?[ \t]*(?:lgh|läg)\.?[ \t]*\d+)?/gu, "[ADRESS]"],
  [/(?<!\d)\d{3}[ \t]\d{2}[ \t]+\p{Lu}[\p{L}]+(?:[ \t]\p{Lu}\p{L}+)?/gu, "[POSTADRESS]"],
];

// Returnerar { text, osakra }: osakra är ord som kan vara namn men står först i en mening.
// Etiketter som redan finns i texten eller i tidigare (det som skickats förut i samtalet) återanvänds
// inte, så att en ny person aldrig får någon annans nummer.
export function anonymisera(original, doljOcksa = [], tidigare = "") {
  const personer = [];
  const laggTill = (roll, namn) => {
    const delar = namn.split(/[,\s]+/).filter((d) => /^\p{Lu}/u.test(d));
    if (delar.length < 2 || delar.some(arVanligt) || delar.every(arTvetydigt)) return;
    const nyckel = delar.map((d) => d.toUpperCase());
    if (personer.some((p) => nyckel.every((d) => p.nyckel.includes(d)))) return;
    const upptagna = [...`${tidigare}\n${original}`.matchAll(new RegExp(`\\[${roll} (\\d{1,6})\\]`, "g"))].map((m) => Number(m[1]));
    const nr = Math.max(0, ...upptagna) + personer.filter((p) => p.roll === roll).length + 1;
    personer.push({ nyckel, etikett: `[${roll} ${nr}]`, roll });
  };
  for (const [roll, ord] of Object.entries(ROLLER)) {
    for (const m of original.matchAll(new RegExp(`(?<!\\p{L})(?:${ord})[ \\t]*(?:\\d+[ \\t]*)?:?\\s+(${HELT_NAMN})`, "gu"))) {
      // "Exempel, Kim, målsägande" sist på raden gäller inte namnet på nästa rad.
      const mellan = m[0].slice(0, -m[1].length);
      if (!(mellan.includes("\n") && /,[ \t]*$/.test(original.slice(Math.max(0, m.index - 5), m.index)))) laggTill(roll, m[1]);
    }
  }
  for (const m of original.matchAll(new RegExp(`(${HELT_NAMN})[,;\\s(]+${PNR}`, "gu"))) laggTill("PERSON", m[1]);

  const dolda = new Set();
  for (const m of original.matchAll(new RegExp(`(?=(${OMVANT_NAMN}))`, "gu"))) {
    // Matchningarna får överlappa, så att alla par i "Bilaga, Testberg, Kim" prövas.
    const delar = [m[2], ...m[3].split(/[ \t]+/).filter((d) => d.length > 1)];
    while (delar.length > 2 && arVanligt(delar.at(-1))) delar.pop();
    if (delar.some(arVanligt) || delar.every(arTvetydigt)) continue;
    // I en uppräkning ("Kim, Anna och Olle") är det olika personer.
    const efter = original.slice(m.index + m[1].length);
    const upprakning = new RegExp(`^(?:,\\s*${NAMNORD}|\\s+(?:och|samt)\\s+${NAMNORD}(?!\\p{L}|,))`, "u").test(efter);
    if (delar.length < 2 || upprakning) delar.forEach((d) => dolda.add(d));
    else laggTill("PERSON", delar.join(" "));
  }

  // Övriga för- och efternamn, så att samma person får samma etikett i hela texten.
  for (const m of original.matchAll(new RegExp(`(?<![\\p{L}-])${STORT_ORD}(?:[ \\t]+${PARTIKEL}${STORT_ORD})+(?!\\p{L})`, "gu"))) {
    const ord = m[0].split(/[ \t]+/);
    while (ord.length > 0 && arVanligt(ord[0])) ord.shift();
    if (!/^[ \t]+(?:tingsrätt|hovrätt|åklagarkammare)/.test(original.slice(m.index + m[0].length))) laggTill("PERSON", ord.join(" "));
  }

  let text = original;
  for (const [re, ny] of NUMMER) text = text.replace(re, ny);
  for (const ord of doljOcksa) {
    text = text.replace(new RegExp(`(?<![\\p{L}\\d])${flykta(ord)}s?(?![\\p{L}\\d])`, "giu"), "[DOLT]");
  }

  // Kända personer, även med bara för- eller efternamn och i genitiv.
  const byt = (delar, etikettFor) => {
    if (delar.length === 0) return;
    const ord = `(?:${delar.sort((a, b) => b.length - a.length).map((d) => flykta(d)).join("|")})[sS]?`;
    text = text.replace(new RegExp(`(?<![\\p{L}\\[-])(?:(?:von|van|af)[ \\t]+)?${ord}(?:(?:,?[ \\t]+|[ \\t]?,[ \\t]*\\n?[ \\t]*)${PARTIKEL}${ord})*(?!\\p{L})`, "gu"),
      (traff, index, hel) => (arDatum(traff, hel, index) ? traff : etikettFor(traff)));
  };
  const bada = (d) => [d, d.split(/(?<=[-'’])/).map((x) => x[0] + x.slice(1).toLowerCase()).join("")];
  const skrivsatt = new Set(personer.flatMap((p) => p.nyckel).flatMap(bada));
  for (const p of original.matchAll(new RegExp(NAMNORD, "gu"))) {
    if (personer.some((x) => x.nyckel.includes(p[0].toUpperCase()))) skrivsatt.add(p[0]);
  }
  const etikett = (traff) => {
    const delar = traff.split(/[,\s]+/).filter((d) => /^\p{Lu}/u.test(d)).map((d) => d.toUpperCase());
    const poang = (p) => delar.filter((d) => p.nyckel.includes(d) || p.nyckel.includes(d.replace(/S$/, ""))).length;
    const bast = personer.reduce((b, p) => (poang(p) > poang(b) ? p : b));
    // Komma kan också skilja två personer åt: "Kim Exempel, Anna Testberg".
    if (poang(bast) < delar.length && traff.includes(",")) return traff.split(/(,\s*)/).map((d, i) => (i % 2 ? d : etikett(d))).join("");
    return bast.etikett;
  };
  byt([...skrivsatt], etikett);
  byt([...dolda], () => "[EGENNAMN]");
  // Månader skrivs med liten bokstav. "Maj" utanför ett datum är därför oftast ett namn.
  byt(MANADSNAMN.flatMap((d) => [d[0].toUpperCase() + d.slice(1), d.toUpperCase()]), () => "[EGENNAMN]");

  text = text.replace(/(?<!\p{L})\p{Lu}\p{Ll}+(?:[ \t]\p{Lu}\p{Ll}+)*(?=[ \t](?:tingsrätt|hovrätt|åklagarkammare))/gu, "[ORT]");

  const gemener = new Set(text.match(/(?<!\p{L})\p{Ll}+/gu) ?? []);

  // Övriga egennamn: flera ord med stor bokstav i rad, eller ett sådant ord mitt i en mening.
  const kanda = new Set();
  text = text.replace(new RegExp(`(?<![\\p{L}\\[-])${STORT_ORD}(?:[ \\t]+${PARTIKEL}${STORT_ORD})+(?![\\p{L}\\]])`, "gu"), (traff) => {
    const ord = traff.split(/([ \t]+)/);
    let start = 0;
    while (start < ord.length && arVanligt(ord[start])) start += 2;
    const rest = ord.slice(start).filter((d) => d.trim());
    if (rest.length < 2 || rest.every(arVanligt)) return traff;
    rest.filter((d) => /^\p{Lu}/u.test(d) && !arVanligt(d)).forEach((d) => kanda.add(d));
    return `${ord.slice(0, start).join("")}[NAMN]`;
  });
  text = text.replace(new RegExp(`(?<=[\\p{Ll}\\d,;:)\\]][ \\t]*\\n?[ \\t]*(?<=\\s))${STORT_ORD}(?![\\p{L}\\]])`, "gu"), (ord, index) => {
    // Efter en kort rad är ordet oftast en rubrik eller ett nytt stycke. Efter en lång rad fortsätter meningen.
    const fore = text.slice(0, index).split("\n");
    const radstart = !fore.at(-1).trim();
    if (arVanligt(ord) || arDatum(ord, text, index) || /^\s*\d{1,3}[.)]?\s*$/.test(fore.at(-1))) return ord;
    if (radstart && ((fore.at(-2) ?? "").trim().length < 50 || !/[\p{Ll}\d,]\s*$/u.test(fore.at(-2)) || gemener.has(ord.toLowerCase()))) return ord;
    kanda.add(ord);
    return "[EGENNAMN]";
  });
  byt([...kanda].filter((d) => d.length > 2), () => "[EGENNAMN]");

  const osakra = new Set((text.match(new RegExp(`(?<![\\p{L}\\[-])${STORT_ORD}(?![\\p{L}\\]])`, "gu")) ?? [])
    .filter((d) => !arVanligt(d) && (arTvetydigt(d) ? !MANADSNAMN.includes(d.toLowerCase()) : !gemener.has(d.toLowerCase()))));
  // Namn i bara versaler går inte att skilja från rubriker och listas därför för kontroll.
  for (const [d] of text.matchAll(/(?<![\p{L}\d\[-])\p{Lu}{3,}(?:-\p{Lu}+)*(?![\p{L}\d\]-])/gu)) {
    if (!arVanligt(d) && !arTvetydigt(d) && !gemener.has(d.toLowerCase())) osakra.add(d);
  }
  return { text, osakra: [...osakra].sort((a, b) => a.localeCompare(b, "sv")) };
}

// ---- Struktur ----

const DOKUMENTTYPER = [
  ["stamningsansokan", /stämningsansökan|ansökan om stämning/i], ["overklagande", /överklagande/i],
  ["svaromal", /svaromål/i], ["genmale", /genmäle/i], ["pladering", /plädering|slutanförande/i],
  ["yttrande", /yttrande/i], ["forundersokning", /förundersökning/i], ["dom", /(?<!\p{L})dom(?!\p{L})/iu],
];

export function dokumenttyp(text) {
  const borjan = text.slice(0, 2000);
  return DOKUMENTTYPER.map(([typ, re]) => [typ, borjan.search(re)]).filter(([, i]) => i >= 0)
    .sort((a, b) => a[1] - b[1])[0]?.[0] ?? "ovrigt";
}

const AVSNITT = [
  ["parter", "tilltalade?|misstänkt|målsägande|försvarare|offentlig försvarare|målsägandebiträde|åklagare|parter|kärande|svarande|ombud"],
  ["yrkanden", "(?:ansvars)?yrkanden?|särskil(?:t|da) yrkanden?|inställning(?: och yrkanden)?|inställning till åtalet"],
  ["garning", "gärning(?:en|sbeskrivning|spåstående)?"],
  ["lagrum", "(?:tillämpliga )?lagrum"],
  ["bevisning", "bevis(?:ning|uppgift)?|(?:muntlig|skriftlig) bevisning|åberopad bevisning|bevistema"],
  ["utredning", "förhör(?: med [^.]{1,60})?|utredning(?:en)?"],
  ["grunder", "grund(?:er|erna|en)?(?: för (?:talan|yrkandena|åtalet))?|rättslig (?:argumentation|bedömning)|skälen(?: för .{1,40})?|rubricering"],
  ["bakgrund", "bakgrund|sakframställning|omständigheter(?:na)?|utveckling av talan|händelseförlopp(?:et)?"],
  ["straffvarde", "straffvärde(?:t)?|straffmätning"],
  ["pafoljd", "påföljd(?:en|sfrågan)?"],
  ["skadestand", "skadestånd(?:syrkande)?|enskilt anspråk|enskilda anspråk"],
  ["handlaggning", "handläggning(?:en)?|övrigt|tvångsmedel|frihetsberövande(?:n)?"],
  ["avslutning", "avslutning|sammanfattning"],
].map(([typ, ord]) => [typ, new RegExp(`^\\s*(?:\\d{1,2}(?:\\.\\d{1,2})*[.)]?\\s+)?(${ord})(?: m\\.?\\s?m\\.?)?\\s*(?:$|:\\s*(.*)$)`, "iu")]);

export function delaIAvsnitt(text) {
  const brottsrubrik = rubriklasare(STRAFFSKALOR);
  const ut = [{ typ: "inledning", brottstyp: null, rubrik: "", text: "" }];
  let brottstyp = null;
  for (const rad of text.split("\n")) {
    const brott = brottsrubrik(rad);
    const traff = !brott && AVSNITT.map(([typ, re]) => [typ, re.exec(rad)]).find(([, m]) => m);
    if (brott) {
      brottstyp = brott.typId;
      ut.push({ typ: "garning", brottstyp, rubrik: rad.trim(), text: "" });
    } else if (traff && !(traff[0] === "utredning" && ut.at(-1).typ === "bevisning")) {
      const [typ, m] = traff;
      const sist = ut.at(-1);
      if (["bakgrund", "pafoljd", "avslutning", "handlaggning"].includes(typ)) brottstyp = null;
      // "Gärning" direkt under brottsrubriken hör till samma avsnitt.
      if (typ === "garning" && sist.typ === "garning" && !sist.text.trim()) sist.text += m[2] ? `${m[2]}\n` : "";
      else ut.push({ typ, brottstyp, rubrik: m[1], text: m[2] ? `${m[2]}\n` : "" });
    } else ut.at(-1).text += `${rad}\n`;
  }
  return ut.map((a) => ({ ...a, text: a.text.trim() })).filter((a) => a.text);
}

// ---- Databas ----

export function kontrolleraMapp(mapp) {
  const hel = path.resolve(mapp);
  const repo = path.resolve(import.meta.dirname, "..", "..");
  const utanfor = path.relative(repo, hel);
  if (utanfor === "" || !(utanfor.startsWith("..") || path.isAbsolute(utanfor))) throw new Error("Förlagorna får inte ligga i projektmappen, eftersom repot är publikt.");
  if (/[\\/](?:onedrive|dropbox|google drive|icloud)/i.test(hel)) throw new Error("Förlagorna får inte ligga i en mapp som synkas till molnet.");
  return hel;
}

export function oppna(mapp = MAPP) {
  const rot = kontrolleraMapp(mapp);
  for (const m of ["original", "anonymiserat"]) fs.mkdirSync(path.join(rot, m), { recursive: true });
  const lista = path.join(rot, "dolj-ocksa.txt");
  if (!fs.existsSync(lista)) fs.writeFileSync(lista, "# Skriv ord som också ska döljas, ett per rad. Kör sedan npm run forlagor igen.\r\n");
  const db = new DatabaseSync(path.join(rot, "forlagor.db"));
  db.exec("PRAGMA foreign_keys = ON; PRAGMA secure_delete = ON;");
  db.exec(SCHEMA);
  return { db, rot };
}

const textfil = (rot, id) => path.join(rot, "anonymiserat", `forlaga-${id}.txt`);

export async function lasIn({ db, rot }) {
  const dolj = fs.readFileSync(path.join(rot, "dolj-ocksa.txt"), "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).map((r) => r.trim()).filter((r) => r && !r.startsWith("#"));
  const resultat = { inlasta: [], fel: [], varningar: [] };
  const mapp = path.join(rot, "original");
  for (const post of fs.readdirSync(mapp, { withFileTypes: true })) {
    if (!post.isFile() || post.name.startsWith(".") || post.name === "desktop.ini") continue;
    try {
      const data = fs.readFileSync(path.join(mapp, post.name));
      const last = await lasFil(new File([data], post.name));
      const { sidor } = last;
      const { text, osakra } = anonymisera(sidor.join("\n").replace(/\r\n?/g, "\n"), dolj);
      const rad = {
        hash: createHash("sha256").update(data).digest("hex"), dokumenttyp: dokumenttyp(text),
        ar: Number(hittaDatum(text).at(-1)?.slice(0, 4)) || null,
        brottstyper: JSON.stringify(hittaBrott([{ namn: "", sidor: [text] }], STRAFFSKALOR).map((b) => b.typId)),
        antal_sidor: sidor.length, text, inlast: new Date().toISOString().slice(0, 10),
      };
      db.exec("BEGIN");
      let id;
      try {
        id = db.prepare(`INSERT INTO forlagor (hash, dokumenttyp, ar, brottstyper, antal_sidor, text, inlast)
          VALUES (@hash, @dokumenttyp, @ar, @brottstyper, @antal_sidor, @text, @inlast)
          ON CONFLICT(hash) DO UPDATE SET dokumenttyp=excluded.dokumenttyp, ar=excluded.ar, brottstyper=excluded.brottstyper,
            antal_sidor=excluded.antal_sidor, text=excluded.text, inlast=excluded.inlast RETURNING id`).get(rad).id;
        db.prepare("DELETE FROM avsnitt WHERE forlaga_id = ?").run(id);
        const nytt = db.prepare("INSERT INTO avsnitt (forlaga_id, ordning, typ, brottstyp, rubrik, text) VALUES (?, ?, ?, ?, ?, ?)");
        delaIAvsnitt(text).forEach((a, i) => nytt.run(id, i + 1, a.typ, a.brottstyp, a.rubrik, a.text));
        db.exec("COMMIT");
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
      fs.writeFileSync(textfil(rot, id), `\uFEFFKONTROLLERA att inga namn eller andra personuppgifter är kvar.\n${
        osakra.length ? `Ord som kan vara namn: ${osakra.join(", ")}\n` : ""}\n----------\n\n${text}\n`);
      resultat.inlasta.push(id);
      if (last.utanText) resultat.varningar.push({ fil: post.name, varning: saknadTextNotis(last) });
    } catch (e) {
      resultat.fel.push({ fil: post.name, fel: e.message });
    }
  }
  return resultat;
}

// Tar bort förlagan ur databasen men rör inte originalet. Returnerar texten som visas för användaren.
export function taBortMedBesked(lager, id) {
  const hash = lager.db.prepare("SELECT hash FROM forlagor WHERE id = ?").get(id)?.hash;
  if (!taBort(lager, id)) return "Det finns ingen förlaga med det numret.";
  const mapp = path.join(lager.rot, "original");
  const kvar = fs.readdirSync(mapp, { withFileTypes: true }).filter((p) => p.isFile())
    .find((p) => createHash("sha256").update(fs.readFileSync(path.join(mapp, p.name))).digest("hex") === hash);
  return `Förlaga ${id} är borttagen ur databasen. ${kvar
    ? `Originalfilen ligger kvar och läses in igen nästa gång du kör npm run forlagor. Ta bort den själv om du inte vill det: ${path.join(mapp, kvar.name)}`
    : `Originalfilen finns inte kvar i ${mapp}.`}`;
}

export function taBort({ db, rot }, id) {
  fs.rmSync(textfil(rot, id), { force: true });
  return db.prepare("DELETE FROM forlagor WHERE id = ?").run(id).changes > 0;
}

export function lista({ db }) {
  return db.prepare(`SELECT f.id, f.dokumenttyp, f.ar, f.antal_sidor AS sidor, f.brottstyper,
    (SELECT COUNT(*) FROM avsnitt a WHERE a.forlaga_id = f.id) AS avsnitt FROM forlagor f ORDER BY f.id`).all();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const lager = oppna();
  const i = process.argv.indexOf("--ta-bort");
  if (i > 0) {
    console.log(taBortMedBesked(lager, Number(process.argv[i + 1])));
  } else {
    // pdf.js varnar för grafikdelar som inte behövs när bara texten läses.
    const { log, warn } = console;
    console.log = console.warn = () => {};
    const { inlasta, fel, varningar } = await lasIn(lager);
    Object.assign(console, { log, warn });
    for (const f of fel) console.log(`Gick inte att läsa: ${f.fil}. ${f.fel}`);
    for (const v of varningar) console.log(`${v.fil}: ${v.varning}`);
    console.log(inlasta.length ? `${inlasta.length} filer inlästa. Läs igenom texterna i ${path.join(lager.rot, "anonymiserat")}`
      : `Inga filer inlästa. Lägg dem i ${path.join(lager.rot, "original")}`);
  }
  const rader = lista(lager);
  if (rader.length) console.table(rader);
  lager.db.close();
}
