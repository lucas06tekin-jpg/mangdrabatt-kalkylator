// Tester för PM:et som skrivs ut (docs/pm.js).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { byggPm, kallregister, manaderText } from "../../docs/pm.js";
import { berakna } from "../../docs/calc.js";
import { STRAFFSKALOR } from "../src/straffskalor.js";

const las = (namn) => JSON.parse(readFileSync(new URL(`../../docs/data/${namn}.json`, import.meta.url)));
const KALLOR = kallregister(las("referensdomar").referensdomar, las("forklarande-kallor").forklarande_kallor);

function pm(brott, extra = {}, falt = {}) {
  const res = berakna({
    brott: brott.map(([typId, manader, f = {}], i) => ({ instId: i + 1, typId, manader, ...f })),
    vikter: [], golvProcent: 3, straffskalor: STRAFFSKALOR, takAllmantManader: 216, allmantGolvManader: 1, ...extra,
  });
  return byggPm({ res, straffskalor: STRAFFSKALOR, golvProcent: 3, datum: "23 december 2026", kallor: KALLOR, ...falt })
    .replaceAll("\u2060", "").replace(/\s+/g, " ");
}

test("manaderText: skriver ut år och månader", () => {
  assert.deepEqual([1, 6.25, 12, 25, 24.5].map(manaderText),
    ["1 månad", "6,3 månader", "12 månader (1 år)", "25 månader (2 år 1 månad)", "24,5 månader"]);
});

test("byggPm: sammanfattningen har samma siffror som beräkningen", () => {
  const html = pm([["ran", 20], ["stold", 10]]);
  assert.match(html, /två brott: rån och stöld\./);
  assert.match(html, /beräknas till <strong>25 månader \(2 år 1 månad\)<\/strong>/);
  assert.match(html, /Mängdrabatten är 5 månader, det vill säga 16,7 %/);
  assert.doesNotMatch(html, /ungdomsreduktion|livstid/);
  assert.equal(pm([]), "");
});

test("byggPm: spannet och regeln för långa serier framgår", () => {
  assert.match(pm([["ran", 20], ["stold", 10]]), /med ett troligt spann på 21–29 månader\./);
  assert.doesNotMatch(pm([["ran", 20]]), /spann/);
  assert.doesNotMatch(pm([["ran", 20], ["stold", 10]]), /för resten/);
  const lang = pm(Array.from({ length: 26 }, () => ["stold", 3]), {}, { golvProcent: 20 }).replaceAll("\u00a0", " ");
  assert.match(lang, /minst 20 % per brott för de 25 svåraste och 2 % för resten\./);
});

test("byggPm: brott under minimistraffet märks ut", () => {
  assert.match(pm([["ran", 8, { underMinimum: true }]]), /under minimistraffet.*Straffet kan stanna vid böter/);
  assert.doesNotMatch(pm([["ran", 20]]), /under minimistraffet/);
});

test("byggPm: ett brott, flera av samma typ, och livstid", () => {
  assert.match(pm([["stold", 5]]), /ett brott: stöld\..*Med bara ett brott blir det ingen mängdrabatt/);
  const html = pm([["synnerligen_grov_misshandel", 100], ["synnerligen_grov_misshandel", 90], ["stold", 5]]);
  assert.match(html, /tre brott: två fall av synnerligen grov misshandel och stöld\./);
  assert.match(html, /får också döma till fängelse på livstid/);
});

test("byggPm: ungdomsreduktion visas som spann, och en för ung tilltalad påpekas direkt", () => {
  const html = pm([["ran", 20, { foreUngdomsreform: true }], ["stold", 10]], { alderVidBrott: 16 });
  assert.match(html, /<strong>6,3–15 månader<\/strong>/);
  assert.match(html, /att 25–60 % av straffvärdet återstår/);
  assert.match(html, /<h3>Den tilltalades ungdom ska sänka straffet<\/h3>/);
  assert.match(pm([["stold", 5]], { alderVidBrott: 14 }), /kan på grund av sin ålder inte dömas/);
});

test("byggPm: domar grupperas, escapas och får källkritik", () => {
  const dom = { id: "NJA 1", domstol: 'HD - "X" <b>', brott_sammanfattning: "S", kalla_url: "https://a.se/?a=1&b=2", verifieringsstatus: "manuell_nyhetsartikel", flerfaldighetsexempel: 1 };
  const html = pm([["stold", 5]], {}, { domar: [dom] });
  assert.match(html, /HD - &quot;X&quot; &lt;b&gt;/);
  assert.match(html, /<h3>Flera brott<\/h3>/);
  assert.doesNotMatch(html, /<h3>Gränsdragning/);
  assert.match(html, /nyhetsartikel, inte på själva domen/);
});

test("byggPm: egna vikter och äldre tak framgår", () => {
  assert.match(pm([["stold", 5]], {}, { egnaVikter: true }), /har ändrats för hand/);
  assert.match(pm([["stold", 5, { foreReform: true }]]), /äldre lydelse.*Det lägsta straffet är 14 dagar/);
});

test("byggPm: löpande text utan tabeller, med brott av samma slag i ett stycke", () => {
  const html = pm([["stold", 6], ["stold", 4], ["haleri", 3]]);
  assert.doesNotMatch(html, /<table|undefined|NaN|\[object/);
  assert.match(html, /<strong>Stöld<\/strong> \(8 kap\. 1 § BrB\), två fall\. .*?Straffvärdena bedöms till 6 och 4 månader\./);
  assert.match(html, /räknas fullt ut med 6 månader\. Därtill läggs 2 månader för stöld \(50 % av 4\)/);
  assert.match(pm(Array.from({ length: 26 }, () => ["stold", 3])), /För de övriga 25 brotten läggs sammanlagt/);
});

test("byggPm: argumenten följer brotten och beräkningen", () => {
  const ett = pm([["haleri", 5]]);
  assert.match(ett, /<h2>Argument för ett lägre straff<\/h2>/);
  assert.doesNotMatch(ett, /läggas ihop fullt ut|Samband mellan brotten|Antalet brott/);
  const flera = pm([["grovt_bedrageri", 18], ["stold", 6]]);
  assert.match(flera, /Straffvärdena ska inte läggas ihop fullt ut/);
  assert.match(flera, /bedrägeri av normalgraden\. Jämför NJA 2007 s\. 973:/);
  assert.doesNotMatch(flera, /Antalet brott|<h3>Den tilltalades ungdom|under minimistraffet/);
  assert.match(pm([["stold", 5], ["stold", 4], ["stold", 3]]), /Antalet brott ska få ett begränsat genomslag/);
  assert.match(pm([["ran", 8, { underMinimum: true }]]), /Straffet kan sättas under minimistraffet/);
  assert.match(pm([["stold", 5]], { alderVidBrott: 13 }), /Åldern hindrar påföljd/);
});

test("byggPm: källorna numreras i läsordning och alla noter finns i listan", () => {
  const html = pm([["grovt_bedrageri", 18], ["stold", 6], ["stold", 5], ["stold", 4]]);
  const nummer = [...html.matchAll(/<sup>(\d+)<\/sup>/g)].map((m) => Number(m[1]));
  const nya = nummer.filter((n, i) => nummer.indexOf(n) === i);
  assert.deepEqual(nya, nya.map((_, i) => i + 1));
  assert.equal(html.match(/<li>/g).length, nya.length);
  assert.doesNotMatch(pm([["stold", 6], ["stold", 5]], {}, { kallor: new Map() }), /<sup>|>Källor</);
});
