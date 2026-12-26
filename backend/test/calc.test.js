// Regressionstester för beräkningsmodellen i docs/calc.js. Körs med Node:s inbyggda
// testrunner: `npm test` (från backend/) eller `node --test test/`.
//
// Testfallet "tre brott med fallande halveringsvikter" är samma scenario som
// hand-verifierades manuellt i webbläsaren när tak/golv-regeln (26 kap. 2 § BrB,
// SFS 2026:1318) implementerades - se git-historiken för det ursprungliga felet detta
// skulle ha fångat automatiskt.

import { test } from "node:test";
import assert from "node:assert/strict";

import { minstaStraffvarde, troligtSpann, berakna, avrundaMangdrabatt, relevansPoang, analyseraTackning, sorteradeBrott, skalaFor, skalaForBrott, ungdomsfraktion, formatManader, giltigaBrott, viktProcent, livstidMojligt, entydigBrottstyp, escapaHtml } from "../../docs/calc.js";
import { STRAFFSKALOR as ALLA_STRAFFSKALOR } from "../src/straffskalor.js";

const ANDELSMODELL = "andelsmodell";

const STRAFFSKALOR = [
  { id: "ringa_stold", namn: "Ringa stöld", paragraf: "8 kap. 2 § BrB", min_manader: 0, max_manader: 6 },
  { id: "stold", namn: "Stöld", paragraf: "8 kap. 1 § BrB", min_manader: 1, max_manader: 24, aldre: { min_manader: 0.5 } },
  { id: "grov_stold", namn: "Grov stöld", paragraf: "8 kap. 4 § BrB", min_manader: 12, max_manader: 72 },
  { id: "inbrottsstold", namn: "Inbrottsstöld", paragraf: "8 kap. 4 a § BrB", min_manader: 12, max_manader: 72 },
  { id: "ringa_bedrageri", namn: "Ringa bedrägeri", paragraf: "9 kap. 2 § BrB", min_manader: 0, max_manader: 6 },
  { id: "bedrageri", namn: "Bedrägeri", paragraf: "9 kap. 1 § BrB", min_manader: 1, max_manader: 24, aldre: { min_manader: 0.5 } },
  { id: "grovt_bedrageri", namn: "Grovt bedrägeri", paragraf: "9 kap. 3 § BrB", min_manader: 12, max_manader: 72 },
];
const TAK_ALLMANT = 216;
const GOLV_ALLMANT = 1;

function brott(typId, manader, instId = 1) {
  return { instId, typId, manader };
}

function berakning(overrides) {
  return berakna({
    brott: [],
    vikter: [],
    golvProcent: 3,
    straffskalor: STRAFFSKALOR,
    takAllmantManader: TAK_ALLMANT,
    allmantGolvManader: GOLV_ALLMANT,
    ...overrides,
  });
}

test("berakna: ett enda brott ger ingen mängdrabatt", () => {
  const res = berakning({ brott: [brott("stold", 10)] });
  assert.equal(res.renKumulation, 10);
  assert.equal(res.halveringssumma, 10);
  assert.equal(res.takManader, 24);
  assert.equal(res.justeratResultat, 10);
  assert.equal(res.mangdrabattManader, 0);
});

test("berakna: tre brott med fallande halveringsvikter (grov stöld 36, stöld 10, ringa stöld 3)", () => {
  const res = berakning({
    brott: [brott("grov_stold", 36, 1), brott("stold", 10, 2), brott("ringa_stold", 3, 3)],
  });
  assert.equal(res.renKumulation, 49);
  assert.equal(res.halveringssumma, 41.75);
  assert.equal(res.svarasteTyp.id, "grov_stold");
  assert.equal(res.takManader, 102); // min(summa maxstraff 6+24+72=102, 2×72=144, 216)
  assert.equal(res.golvManader, 1);
  assert.equal(res.justeratResultat, 41.75);
  assert.equal(res.mangdrabattManader, 7.25);
  assert.ok(Math.abs(res.mangdrabattProcent - (7.25 / 49) * 100) < 1e-9);
});

test("berakna: blandad stöld + bedrägeri (verifierat på riktigt i webbläsaren, grovt bedrägeri 30 + bedrägeri 8 + stöld 5)", () => {
  const res = berakning({
    brott: [brott("grovt_bedrageri", 30, 1), brott("bedrageri", 8, 2), brott("stold", 5, 3)],
  });
  assert.equal(res.renKumulation, 43);
  assert.equal(res.halveringssumma, 35.25);
  assert.equal(res.svarasteTyp.id, "grovt_bedrageri");
  assert.equal(res.takManader, 120); // min(summa maxstraff 72+24+24=120, 2×72=144, 216)
  assert.equal(res.justeratResultat, 35.25);
  const { mangdrabattManader } = avrundaMangdrabatt(res.renKumulation, res.justeratResultat);
  assert.equal(mangdrabattManader, 7.7); // matchar "7,7 mån" som visades i webbläsaren
});

test("berakna: vid lika maxstraff mellan brottsfamiljer avgör högst faktiskt straffvärde vem som är 'svåraste'", () => {
  // grov_stold och grovt_bedrageri har samma maxstraff (72 mån) - grov_stold ska vinna
  // här eftersom dess faktiska straffvärde (20) är högre än grovt_bedrageris (15), inte
  // för att den råkar stå tidigare i listan.
  const res = berakning({
    brott: [brott("grovt_bedrageri", 15, 1), brott("grov_stold", 20, 2)],
  });
  assert.equal(res.svarasteTyp.id, "grov_stold");
});

test("berakna: andelsmodellen (SOU 2023:1) ger hälften per ytterligare brott när svåraste straffvärdet är högst 18 mån", () => {
  // grov_stold 15 mån (≤18) är svåraste - de två övriga ska då vardera få 50 %, INTE en
  // avtagande halveringsmodell (50 %, 25 %, ...) som annars vore standardläget.
  const res = berakning({
    brott: [brott("grov_stold", 15, 1), brott("stold", 10, 2), brott("stold", 8, 3)],
    modell: ANDELSMODELL,
  });
  assert.equal(res.modell, "andelsmodell");
  assert.equal(res.viktade[0].vikt, 1);
  assert.equal(res.viktade[1].vikt, 0.5);
  assert.equal(res.viktade[2].vikt, 0.5);
  assert.equal(res.halveringssumma, 15 + 10 * 0.5 + 8 * 0.5); // 24
});

test("berakna: andelsmodellen ger en tredjedel per ytterligare brott när svåraste straffvärdet överstiger 18 mån", () => {
  const res = berakning({
    brott: [brott("grov_stold", 24, 1), brott("stold", 9, 2)],
    modell: ANDELSMODELL,
  });
  assert.equal(res.viktade[0].vikt, 1);
  assert.ok(Math.abs(res.viktade[1].vikt - 1 / 3) < 1e-9);
  assert.ok(Math.abs(res.halveringssumma - (24 + 9 / 3)) < 1e-9); // 27
});

test("berakna: andelsmodellen ignorerar de manuellt satta vikterna helt (de gäller bara halveringsmodellen)", () => {
  const medVikter = berakning({
    brott: [brott("stold", 10, 1), brott("stold", 5, 2)],
    vikter: [100, 100], // skulle ge halveringssumma 15 i halveringsmodellen
    modell: ANDELSMODELL,
  });
  assert.equal(medVikter.halveringssumma, 10 + 5 * 0.5); // fortfarande andelsmodellens 50 %, inte 100 %
});

test("berakna: taket och golvet enligt 26 kap. 2 § BrB gäller oavsett vilken viktningsmodell som används", () => {
  const res = berakning({
    brott: [brott("grov_stold", 15, 1), brott("stold", 10, 2)],
    modell: ANDELSMODELL,
  });
  assert.equal(res.takManader, 96); // min(72+24=96, 2×72=144, 216) - samma takformel som alltid
  assert.equal(res.golvManader, 1);
});

test("berakna: taket enligt 26 kap. 2 § BrB (dubblerat maxstraff) klipper resultatet", () => {
  const tioStolder = Array.from({ length: 10 }, (_, i) => brott("stold", 24, i + 1));
  const res = berakning({ brott: tioStolder, vikter: Array(10).fill(100) });
  assert.equal(res.renKumulation, 240);
  assert.equal(res.halveringssumma, 240);
  assert.equal(res.takManader, 48); // 2 × stöldens maxstraff (24) - lägre än summan 240
  assert.equal(res.justeratResultat, 48);
  assert.equal(res.mangdrabattManader, 192);
  assert.equal(res.mangdrabattProcent, 80);
});

test("berakna: golvet (1 månad, 26 kap. 1 § BrB) höjer ett artificiellt lågt viktat resultat", () => {
  const res = berakning({
    brott: [brott("stold", 1)],
    vikter: [25], // ovanligt låg vikt för ett enda brott, satt manuellt för att pröva golvet
  });
  assert.equal(res.halveringssumma, 0.25);
  assert.equal(res.golvManader, 1);
  assert.equal(res.justeratResultat, 1); // golvet vinner över det viktade värdet 0.25
});

test("berakna: inga brott ger nollresultat", () => {
  const res = berakning({});
  assert.equal(res.renKumulation, 0);
  assert.equal(res.justeratResultat, 0);
  assert.equal(res.svarasteTyp, null);
});

test("ungdomsfraktion: ingen ålder angiven ger ingen reduktion", () => {
  assert.equal(ungdomsfraktion(null), 1);
});

test("ungdomsfraktion: 18 år eller äldre ger ingen reduktion (ungdomsreduktionen för myndiga avskaffad genom SFS 2026:1528)", () => {
  assert.equal(ungdomsfraktion(18), 1);
  assert.equal(ungdomsfraktion(19), 1);
  assert.equal(ungdomsfraktion(20), 1);
  assert.equal(ungdomsfraktion(21), 1);
  assert.equal(ungdomsfraktion(35), 1);
});

test("berakna: bötesbrott höjs inte till en månads fängelse av golvet", () => {
  for (const foreReform of [false, true]) {
    const noll = berakning({ brott: [{ ...brott("ringa_stold", 0), foreReform }] });
    assert.deepEqual([noll.justeratResultat, noll.mangdrabattManader, noll.golvManader], [0, 0, 0]);
  }
  const lagt = berakning({ brott: [brott("ringa_stold", 0.5, 1), brott("ringa_bedrageri", 0, 2)] });
  assert.equal(lagt.justeratResultat, 0.5);
  // Ett brott utan böter i skalan räcker för att golvet ska gälla.
  assert.equal(berakning({ brott: [brott("ringa_stold", 0.5, 1), brott("stold", 1, 2)] }).golvManader, 1);
});

test("viktProcent: automatiska vikter följer golvet, egna vikter hålls mellan golvet och 100", () => {
  assert.deepEqual([0, 1, 2, 3].map((i) => viktProcent(i, null, 3)), [100, 50, 25, 12.5]);
  assert.deepEqual([0, 1, 2, 3].map((i) => viktProcent(i, undefined, 40)), [100, 50, 40, 40]);
  assert.equal(viktProcent(1, 500, 3), 100);
  assert.equal(viktProcent(1, 0, 3), 3);
  assert.equal(viktProcent(1, 70, 3), 70);
});

test("viktProcent: brott efter de 25 svåraste räknas till högst 2 %, om vikten inte ändrats för hand", () => {
  assert.deepEqual([24, 25, 99].map((i) => viktProcent(i, null, 20)), [20, 2, 2]);
  assert.equal(viktProcent(30, null, 1), 1); // ett lägre eget golv gäller fortfarande
  assert.equal(viktProcent(30, 50, 20), 50);
  // NJA 2018 s. 378: minst 100 förfalskningar à 2-4 månader, samlat 18 månader.
  const res = berakning({ brott: Array.from({ length: 100 }, (_, i) => brott("bedrageri", 3, i)), golvProcent: 20 });
  assert.ok(res.justeratResultat > 18 && res.justeratResultat < 24, String(res.justeratResultat));
});

test("troligtSpann: ±15 % vid 2-3 brott, ±20 % vid fler, inget vid ett brott eller andelsmodellen", () => {
  const spann = (varden, extra) => berakning({ brott: varden.map((m, i) => brott("grov_stold", m, i)), golvProcent: 20, ...extra }).spann;
  assert.deepEqual(spann([60, 48]), { min: 71, max: 97 }); // NJA 2011 s. 799, hovrätten: 84
  assert.deepEqual(spann([20, 20, 20, 20]), { min: 31, max: 47 }); // 39 ± 20 %
  assert.equal(spann([20]), null);
  assert.equal(spann([20, 20], { modell: "andelsmodell" }), null);
});

test("troligtSpann: innehåller resultatet och håller sig mellan svåraste brottet, summan och taket", () => {
  for (let a = 0.5; a <= 60; a += 0.5) {
    for (const antal of [2, 3, 4, 30]) {
      const sorterade = Array.from({ length: antal }, () => ({ manader: a }));
      const halveringssumma = sorterade.reduce((s, b, i) => s + a * viktProcent(i, null, 20) / 100, 0);
      const renKumulation = a * antal;
      const s = troligtSpann({ sorterade, halveringssumma, renKumulation, golvManader: 0.5, takManader: 72, modell: "halvering" });
      if (!s) continue;
      assert.ok(s.min >= a && s.max <= Math.min(72, renKumulation), `${a} x ${antal}`);
      const resultat = Math.min(72, halveringssumma);
      assert.ok(s.min <= resultat && resultat <= s.max, `${a} x ${antal}: ${resultat} utanför ${s.min}-${s.max}`);
    }
  }
});

test("berakna: ändrat golv per brott slår igenom på redan tillagda brott", () => {
  const fyra = [1, 2, 3, 4].map((i) => brott("stold", 10, i));
  const vikter = [null, null, null, null];
  assert.equal(berakning({ brott: fyra, vikter }).halveringssumma, 18.75);
  assert.equal(berakning({ brott: fyra, vikter, golvProcent: 40 }).halveringssumma, 23);
});

test("giltigaBrott: okända brottstyper och trasiga värden sorteras bort, värden utanför skalan begränsas", () => {
  const sparade = [brott("borttagen_typ", 10, 1), brott("stold", 99, 2), brott("grov_stold", 12, 3), brott("stold", null, 4), null];
  const kvar = giltigaBrott(sparade, STRAFFSKALOR);
  assert.deepEqual(kvar.map((b) => [b.instId, b.manader]), [[2, 24], [3, 12]]);
  assert.doesNotThrow(() => berakning({ brott: kvar }));
});

test("under minimistraffet: värdet behålls bara när brottet är markerat", () => {
  const sparade = [{ ...brott("grov_stold", 4, 1), underMinimum: true }, brott("grov_stold", 4, 2), { ...brott("grov_stold", 0, 3), underMinimum: true }];
  assert.deepEqual(giltigaBrott(sparade, STRAFFSKALOR).map((b) => b.manader), [4, 12, 0.5]);
  assert.equal(minstaStraffvarde({ min_manader: 0 }, true), 0); // böter i skalan: inget att sänka
});

test("under minimistraffet: golvet höjer inte straffet, taket är oförändrat", () => {
  const under = { ...brott("grov_stold", 4, 1), underMinimum: true };
  const ny = berakning({ brott: [under] });
  assert.deepEqual([ny.justeratResultat, ny.golvManader, ny.takManader], [4, 0, 72]);
  // Äldre regler: det svåraste minimistraffet styr golvet, men inte från det markerade brottet.
  const aldre = berakning({ brott: [{ ...under, foreReform: true }, { ...brott("stold", 1, 2), foreReform: true }] });
  assert.equal(aldre.golvManader, 0.5);
  assert.equal(aldre.justeratResultat, 4.5);
  // Ett omarkerat fängelsebrott har kvar det allmänna golvet på en månad.
  assert.equal(berakning({ brott: [under, brott("stold", 1, 2)] }).golvManader, 1);
});

test("formatManader: svenskt decimalkomma", () => {
  assert.equal(formatManader(41.75), "41,8 mån");
  assert.equal(formatManader(12), "12 mån");
});

test("berakna: 14-åringar kan bara dömas för brott med minst 4 års fängelse från 10 sep 2026", () => {
  const skalor = [...STRAFFSKALOR, { id: "grovt_ran", namn: "Grovt rån", min_manader: 60, max_manader: 120 }];
  const rakna = (alderVidBrott, ...b) => berakning({ straffskalor: skalor, brott: b, alderVidBrott });
  const ran = brott("grovt_ran", 60, 1);
  assert.deepEqual([rakna(14, ran).straffmatningsvarde, rakna(14, ran).ejStraffbara.length], [12, 0]);
  assert.deepEqual(rakna(14, ran, brott("stold", 5, 2)).ejStraffbara.map((b) => b.typId), ["stold"]);
  assert.equal(rakna(14, { ...ran, foreUngdomsreform: true }).ejStraffbara.length, 1);
  assert.equal(rakna(13, ran).ejStraffbara.length, 1);
  assert.equal(rakna(15, brott("stold", 5)).ejStraffbara.length, 0);
  assert.equal(rakna(null, brott("stold", 5)).ejStraffbara.length, 0);
});

test("livstidMojligt: kräver mer än ett brott med 12 års maxstraff, från 1 aug 2026", () => {
  const sgm = (falt = {}) => ({ typId: "synnerligen_grov_misshandel", manader: 100, ...falt });
  const kan = (brott, alder) => livstidMojligt(brott, ALLA_STRAFFSKALOR, alder);
  assert.equal(kan([sgm(), sgm()]), true);
  assert.equal(kan([sgm(), sgm({ foreUngdomsreform: true })]), true); // 1 aug-9 sep 2026
  assert.equal(kan([sgm(), sgm(), { typId: "stold", manader: 5 }]), true);
  assert.equal(kan([sgm()]), false);
  assert.equal(kan([sgm(), { typId: "grovt_ran", manader: 100 }]), false);
  assert.equal(kan([sgm(), sgm({ foreReform: true })]), false); // äldre maxstraff: 10 år
  assert.equal(kan([sgm({ foreReform: true }), sgm({ foreReform: true })]), false);
  assert.equal(kan([]), false);
});

test("livstidMojligt: inte för den som var under 18 år vid brottet", () => {
  const tva = [1, 2].map((instId) => ({ instId, typId: "synnerligen_grov_misshandel", manader: 100 }));
  assert.deepEqual([14, 17, 18, 30, null].map((a) => livstidMojligt(tva, ALLA_STRAFFSKALOR, a)), [false, false, true, true, true]);
  const res = berakning({ brott: tva, straffskalor: ALLA_STRAFFSKALOR });
  assert.equal(res.livstidMojligt, true);
  assert.equal(res.takManader, 216); // taket för tidsbestämda straff är oförändrat
});

test("entydigBrottstyp: varje brottstyp går att välja med sitt eget namn", () => {
  for (const s of ALLA_STRAFFSKALOR) {
    assert.equal(entydigBrottstyp(ALLA_STRAFFSKALOR, ` ${s.namn.toUpperCase()} `)?.id, s.id);
  }
  assert.equal(entydigBrottstyp(ALLA_STRAFFSKALOR, "inbrott")?.id, "inbrottsstold"); // enda delträffen
  assert.equal(entydigBrottstyp(ALLA_STRAFFSKALOR, "grov"), null); // flera delträffar
  assert.equal(entydigBrottstyp(ALLA_STRAFFSKALOR, "finns inte"), null);
});

test("escapaHtml: tecken som kan bryta HTML eller ett attribut ersätts", () => {
  assert.equal(escapaHtml(`Vad är "ocker"? <b> & 'x'`), "Vad är &quot;ocker&quot;? &lt;b&gt; &amp; &#39;x&#39;");
  assert.equal(escapaHtml(null), "");
});

test("ungdomsfraktion: brott före 10 sep 2026 följer de äldre kvoterna för 15-20 år", () => {
  const aldre = (alder) => ungdomsfraktion(alder, { aldreRegler: true });
  assert.deepEqual([15, 16, 17, 18, 19, 20, 21].map(aldre), [1 / 5, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 4 / 5, 1]);
});

test("berakna: brottsdatumet avgör vilka ungdomsregler som används", () => {
  const stold = (manader, instId, falt = {}) => ({ ...brott("stold", manader, instId), ...falt });
  const rakna = (alderVidBrott, ...b) => {
    const r = berakning({ brott: b, alderVidBrott });
    return [r.straffmatningsvardeMin, r.straffmatningsvarde];
  };
  assert.deepEqual(rakna(16, stold(10, 1)), [6, 6]);
  assert.deepEqual(rakna(16, stold(10, 1, { foreUngdomsreform: true })), [2.5, 2.5]);
  assert.deepEqual(rakna(16, stold(10, 1, { foreReform: true })), [2.5, 2.5]); // äldre sparade brott
  // Blandade datum ger ett spann på hela resultatet (10 + 5 = 15).
  assert.deepEqual(rakna(16, stold(10, 1, { foreUngdomsreform: true }), stold(10, 2)), [15 * 0.25, 15 * 0.6]);
});

test("berakna: 18-20-åringar får äldre reduktion bara för mindre allvarliga brott", () => {
  const f = (alderVidBrott, ...b) => {
    const r = berakning({ brott: b.map(([typ, m], i) => ({ ...brott(typ, m, i + 1), foreUngdomsreform: true })), alderVidBrott });
    return [r.ungdomsfraktionMin, r.ungdomsfraktion];
  };
  assert.deepEqual(f(18, ["stold", 10]), [0.5, 0.5]);
  assert.deepEqual(f(18, ["stold", 12]), [1, 1]); // straffvärde 1 år
  assert.deepEqual(f(18, ["grov_stold", 12]), [1, 1]); // minst 1 år i skalan
  assert.deepEqual(f(18, ["grov_stold", 12], ["stold", 5]), [0.5, 1]);
  assert.deepEqual(f(17, ["grov_stold", 12]), [1 / 3, 1 / 3]); // undantaget gäller inte under 18
});

test("ungdomsfraktion: 14-17 år följer författningskommentarens kvotdelar (29 kap. 7 § BrB efter SFS 2026:1528)", () => {
  assert.equal(ungdomsfraktion(14), 1 / 5);
  assert.equal(ungdomsfraktion(15), 2 / 5);
  assert.equal(ungdomsfraktion(16), 3 / 5);
  assert.equal(ungdomsfraktion(17), 4 / 5);
});

test("berakna: ungdomsreduktionen tillämpas på det tak/golv-justerade resultatet, inte på ren kumulation", () => {
  const res = berakning({
    brott: [brott("grov_stold", 36, 1), brott("stold", 10, 2), brott("ringa_stold", 3, 3)],
    alderVidBrott: 16,
  });
  assert.equal(res.justeratResultat, 41.75); // samma som utan ungdomsreduktion
  assert.equal(res.ungdomsfraktion, 0.6);
  assert.equal(res.straffmatningsvarde, 41.75 * 0.6);
});

test("berakna: utan angiven ålder är straffmätningsvärdet samma som det justerade resultatet", () => {
  const res = berakning({ brott: [brott("stold", 10)] });
  assert.equal(res.ungdomsfraktion, 1);
  assert.equal(res.straffmatningsvarde, res.justeratResultat);
});

test("avrundaMangdrabatt: mängdrabatten stämmer med a) minus c) räknat på de avrundade talen", () => {
  // Regressionstest: två ringa stöld på 3 och 1,5 månader ger halveringssumma 3,75, som
  // visas avrundat som "3,8". Räknar man 4,5 - 3,8 för hand ska man få samma svar som
  // appen visar för mängdrabatten - inte 4,5 - 3,75 = 0,75 (som råkar avrunda till samma
  // "0,8" här, men inte alltid gör det).
  const res = avrundaMangdrabatt(4.5, 3.75);
  assert.equal(res.renKumulationAvrundad, 4.5);
  assert.equal(res.justeratResultatAvrundat, 3.8);
  assert.equal(res.mangdrabattManader, 0.7); // 4.5 - 3.8, INTE 4.5 - 3.75 (=0.75 → hade blivit 0.8)
});

test("avrundaMangdrabatt: procenten räknas på samma avrundade tal som månaderna", () => {
  const res = avrundaMangdrabatt(4.5, 3.75);
  assert.ok(Math.abs(res.mangdrabattProcent - (0.7 / 4.5) * 100) < 1e-9);
});

test("avrundaMangdrabatt: ingen brott/nollresultat ger 0 % utan att dela med noll", () => {
  const res = avrundaMangdrabatt(0, 0);
  assert.equal(res.mangdrabattManader, 0);
  assert.equal(res.mangdrabattProcent, 0);
});

test("relevansPoang: inga valda brottstyper ger alltid 0", () => {
  const ref = { brottstyper: ["grov_stold"], flerfaldighetsexempel: true };
  assert.equal(relevansPoang(ref, new Set()), 0);
});

test("relevansPoang: ingen överlappning ger 0", () => {
  const ref = { brottstyper: ["grov_stold"], flerfaldighetsexempel: true };
  assert.equal(relevansPoang(ref, new Set(["stold"])), 0);
});

test("relevansPoang: fullständig brottstypsträff rankas högre än delvis träff", () => {
  const heltMatchande = { brottstyper: ["grov_stold"], flerfaldighetsexempel: false };
  const delvisMatchande = { brottstyper: ["grov_stold", "stold", "ringa_stold"], flerfaldighetsexempel: false };
  const valda = new Set(["grov_stold"]);
  assert.ok(relevansPoang(heltMatchande, valda) > relevansPoang(delvisMatchande, valda));
});

test("relevansPoang: flerfaldighetsexempel rankas före gränsdragningsmål vid samma brottstypsträff", () => {
  // Regressionstest för buggen där NJA 2006 s. 524 (ett verkligt flerfaldighetsexempel)
  // rankades under gränsdragningsmålen NJA 2019 s. 951 / NJA 2025:67 trots samma träff.
  const flerfaldighetsexempel = { brottstyper: ["ringa_stold", "stold"], flerfaldighetsexempel: true };
  const gransdragningsmal = { brottstyper: ["ringa_stold", "stold"], flerfaldighetsexempel: false };
  const valda = new Set(["ringa_stold", "stold"]);
  assert.ok(relevansPoang(flerfaldighetsexempel, valda) > relevansPoang(gransdragningsmal, valda));
});

test("relevansPoang: flerfaldighetsbonusen kan aldrig slå ut en bättre brottstypsträff", () => {
  const delvisMedBonus = { brottstyper: ["ringa_stold"], flerfaldighetsexempel: true }; // matchar 1 av 1
  const heltUtanBonus = { brottstyper: ["ringa_stold", "stold"], flerfaldighetsexempel: false }; // matchar 2 av 2
  const valda = new Set(["ringa_stold", "stold"]);
  assert.ok(relevansPoang(heltUtanBonus, valda) > relevansPoang(delvisMedBonus, valda));
});

test("sorteradeBrott: sorterar brotten fallande efter straffvärde", () => {
  const sorterat = sorteradeBrott([brott("stold", 5, 1), brott("grov_stold", 20, 2), brott("ringa_stold", 1, 3)]);
  assert.deepEqual(sorterat.map((b) => b.instId), [2, 1, 3]);
});

test("skalaFor: hittar rätt straffskala via id, annars undefined", () => {
  assert.equal(skalaFor(STRAFFSKALOR, "grov_stold").namn, "Grov stöld");
  assert.equal(skalaFor(STRAFFSKALOR, "okand_typ"), undefined);
});

test("analyseraTackning: räknar flerfaldighetsexempel och gränsdragningsmål separat per brottstyp", () => {
  const referensdomar = [
    { brottstyper: ["stold", "grov_stold"], flerfaldighetsexempel: true },
    { brottstyper: ["stold"], flerfaldighetsexempel: false },
    { brottstyper: ["grov_stold"], flerfaldighetsexempel: true },
  ];
  const rader = analyseraTackning(referensdomar, STRAFFSKALOR);

  const stold = rader.find((r) => r.id === "stold");
  assert.equal(stold.totalt, 2);
  assert.equal(stold.flerfaldighet, 1);
  assert.equal(stold.gransdragning, 1);

  const grovStold = rader.find((r) => r.id === "grov_stold");
  assert.equal(grovStold.totalt, 2);
  assert.equal(grovStold.flerfaldighet, 2);
  assert.equal(grovStold.gransdragning, 0);
});

test("analyseraTackning: en straffskala utan någon referensdom visas ändå, med nollor (så luckan syns)", () => {
  const rader = analyseraTackning([], STRAFFSKALOR);
  assert.equal(rader.length, STRAFFSKALOR.length);
  for (const rad of rader) {
    assert.equal(rad.totalt, 0);
    assert.equal(rad.flerfaldighet, 0);
    assert.equal(rad.gransdragning, 0);
    assert.equal(rad.doktrin, 0);
  }
});

test("analyseraTackning: brottstyper-id:n som saknas i straffskalorna ignoreras tyst (inte appens jobb att kasta fel här)", () => {
  const referensdomar = [{ brottstyper: ["okand_typ"], flerfaldighetsexempel: true }];
  const rader = analyseraTackning(referensdomar, STRAFFSKALOR);
  assert.equal(rader.every((r) => r.totalt === 0), true);
});

test("analyseraTackning: räknar förklarande källor (doktrin/förarbeten) separat per brottstyp", () => {
  const forklarandeKallor = [
    { brottstyper: ["stold", "grov_stold"] },
    { brottstyper: ["stold"] },
  ];
  const rader = analyseraTackning([], STRAFFSKALOR, forklarandeKallor);
  assert.equal(rader.find((r) => r.id === "stold").doktrin, 2);
  assert.equal(rader.find((r) => r.id === "grov_stold").doktrin, 1);
  assert.equal(rader.find((r) => r.id === "ringa_stold").doktrin, 0);
});

test("analyseraTackning: en förklarande källa utan brottstyper (generell doktrin) räknas inte som täckning för någon brottstyp", () => {
  const forklarandeKallor = [{ brottstyper: [] }, { }];
  const rader = analyseraTackning([], STRAFFSKALOR, forklarandeKallor);
  assert.equal(rader.every((r) => r.doktrin === 0), true);
});

const MED_ALDRE = [
  ...STRAFFSKALOR.filter((s) => s.id !== "grov_stold"),
  { id: "grov_stold", namn: "Grov stöld", min_manader: 12, max_manader: 72, aldre: { min_manader: 6 } },
  { id: "sgm", namn: "Synnerligen grov misshandel", min_manader: 72, max_manader: 144, aldre: { min_manader: 60, max_manader: 120 } },
];
const datum = (typId, manader, foreReform) => ({ instId: 1, typId, manader, foreReform });
const tak = (...b) => { const r = berakning({ straffskalor: MED_ALDRE, brott: b }); return [r.takManader, r.takRegel, r.golvManader]; };

test("skalaForBrott: äldre brott får äldre skala, nya brott och brott utan uppgift får dagens", () => {
  assert.equal(skalaForBrott(MED_ALDRE, datum("grov_stold", 6, true)).min_manader, 6);
  assert.equal(skalaForBrott(MED_ALDRE, datum("grov_stold", 6, false)).min_manader, 12);
  assert.equal(skalaForBrott(MED_ALDRE, { typId: "grov_stold" }).min_manader, 12);
  assert.equal(skalaForBrott(MED_ALDRE, datum("sgm", 60, true)).max_manader, 120);
});

test("berakna: enbart äldre brott ger det äldre taket (+1/+2/+4 år) och det äldre golvet", () => {
  assert.deepEqual(tak(datum("stold", 5, true), datum("stold", 5, true)), [36, "aldre", 0.5]);
  assert.deepEqual(tak(datum("grov_stold", 9, true), datum("grov_stold", 9, true)), [96, "aldre", 6]);
  assert.deepEqual(tak(datum("sgm", 60, true), datum("sgm", 60, true)), [168, "aldre", 60]);
  assert.deepEqual(tak(datum("stold", 5, true)), [24, "aldre", 0.5]); // aldrig över summan
});

test("berakna: blandade brott följer övergångsbestämmelserna till SFS 2026:1318", () => {
  // Nytt brott har högst maxstraff: ny regel.
  assert.deepEqual(tak(datum("grov_stold", 12, false), datum("grov_stold", 9, true), datum("stold", 5, true)), [144, "ny", 1]);
  // Äldre brott har högst maxstraff och dubbleringen (48) ger inte längre straff: äldre regel.
  assert.deepEqual(tak(datum("grov_stold", 9, true), datum("stold", 5, false), datum("stold", 5, false)), [96, "aldre", 1]);
  // Nytt brott har högst maxstraff (144): dubblering, men högst 18 år.
  assert.deepEqual(tak(datum("sgm", 60, true), datum("sgm", 72, false)), [216, "ny", 1]);
});

test("berakna: dubblering av nytt brott används när den ger längre straff än den äldre regeln", () => {
  const skalor = [{ id: "a", max_manader: 72, min_manader: 6 }, { id: "b", max_manader: 60, min_manader: 1 }];
  const r = berakning({ straffskalor: skalor, brott: [datum("a", 10, true), datum("b", 5, false)] });
  assert.deepEqual([r.takManader, r.takRegel], [120, "ny"]); // 2x60=120 > 72+24=96
});

test("relevansPoang: domar om det svåraste brottet går före lika bra träffar om andra brott", () => {
  const valda = new Set(["grovt_bedrageri", "stold"]);
  const omSvaraste = { brottstyper: ["grovt_bedrageri"], flerfaldighetsexempel: false };
  const omStold = { brottstyper: ["stold"], flerfaldighetsexempel: true };
  assert.ok(relevansPoang(omSvaraste, valda, "grovt_bedrageri") > relevansPoang(omStold, valda, "grovt_bedrageri"));
  assert.ok(relevansPoang(omSvaraste, valda) < relevansPoang(omStold, valda));
});
