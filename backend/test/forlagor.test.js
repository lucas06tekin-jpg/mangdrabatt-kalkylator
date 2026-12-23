// Tester för den lokala databasen med skrivförlagor. Alla personer och uppgifter är påhittade.

import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { anonymisera, delaIAvsnitt, dokumenttyp, kontrolleraMapp, lasIn, lista, oppna, taBort } from "../src/forlagor.js";

const HANDLING = `ANSÖKAN OM STÄMNING
Göteborgs tingsrätt
Mål nr B 1234-20    Ärende AM-98765-20
Tilltalad: Exempelsson, Kim Robin, 19900101-1234
Storgatan 12 B, 411 01 Göteborg, tel. 070-123 45 67
Försvarare: advokaten Petra Provdotter, petra@byran.example
1. STÖLD (8 kap. 1 § brottsbalken)
Gärning
Kim Exempelsson har den 3 oktober 2019 olovligen tagit en cykel som tillhörde Anna von Testberg. Det hände på
Exempelplatsen i Göteborg. Kim Exempelssons bil ABC 123 stod parkerad där. Exempelsson begick gärningen med uppsåt.
Lagrum: 8 kap. 1 § brottsbalken
Muntlig bevisning
Förhör med målsäganden Anna von Testberg. Testberg såg Kim på platsen. Enligt vittnet Olle Påhittad var klockan 14.30.
Särskilt yrkande
Åklagaren yrkar att Kim Exempelsson ska betala 800 kr till brottsofferfonden.
Kammaråklagare Eva Fiktiv`;

test("anonymisera: namn, nummer och adresser försvinner men språket är kvar", () => {
  const { text } = anonymisera(HANDLING);
  for (const kvar of ["Exempelsson", "Kim", "Robin", "19900101", "Storgatan", "411 01", "070", "Petra", "byran", "Testberg", "Anna",
    "Exempelplatsen", "Göteborg", "ABC", "Olle", "Påhittad", "Eva", "Fiktiv", "1234", "98765"]) {
    assert.ok(!text.includes(kvar), `${kvar} är kvar:\n${text}`);
  }
  assert.match(text, /\[TILLTALAD 1\] har den 3 oktober 2019 olovligen tagit en cykel som tillhörde \[MÅLSÄGANDE 1\]\./);
  assert.match(text, /\[TILLTALAD 1\] begick gärningen med uppsåt\./);
  assert.match(text, /Åklagaren yrkar att \[TILLTALAD 1\] ska betala 800 kr/);
  assert.match(text, /8 kap\. 1 § brottsbalken/);
});

test("anonymisera: samma person får samma etikett även utan angiven roll", () => {
  const { text, osakra } = anonymisera("Kim Exempel slog Anna Testberg. Kim gick. Enligt Anna Testberg var Kim arg.\nVarför gjorde Kim så?");
  assert.equal(text, "[PERSON 1] slog [PERSON 2]. [PERSON 1] gick. Enligt [PERSON 2] var [PERSON 1] arg.\nVarför gjorde [PERSON 1] så?");
  assert.deepEqual(osakra, []);
});

test("anonymisera: egna ord döljs, och osäkra ord listas", () => {
  const { text, osakra } = anonymisera("Zorro uppger att han var hemma. Klubben brann, sa han om klubben.", ["klubben"]);
  assert.equal(text, "Zorro uppger att han var hemma. [DOLT] brann, sa han om [DOLT].");
  assert.deepEqual(osakra, ["Zorro"]);
});

test("anonymisera: numrerade stycken och vanliga ord först på raden döljs inte", () => {
  const { text } = anonymisera("1 Påföljden ska bestämmas till böter.\n2 Vi mötte Zorro och pratade om påföljden för allt det som hade hänt\nPåföljden blev böter.");
  assert.equal(text, "1 Påföljden ska bestämmas till böter.\n2 Vi mötte [EGENNAMN] och pratade om påföljden för allt det som hade hänt\nPåföljden blev böter.");
});

test("anonymisera: efternamn före förnamn döljs alltid och får samma etikett", () => {
  const { text } = anonymisera("Testberg, Maj hördes. Maj såg Provdotter,\nHans. Hans gick.\nEXEMPELSSON,KIM\nPåhittad , Olle\nFiktiv, E.");
  assert.equal(text, "[PERSON 1] hördes. [PERSON 1] såg [PERSON 2]. [PERSON 2] gick.\n[PERSON 3]\n[PERSON 4]\n[EGENNAMN], E.");
  assert.equal(anonymisera("Bilaga, TESTBERG, KIM").text, "Bilaga, [PERSON 1]");
  assert.equal(anonymisera("von Testberg, Anna och Exempel, Kim kom.").text, "[PERSON 1] och [PERSON 2] kom.");
});

test("anonymisera: kommatecken mellan olika personer slår inte ihop dem", () => {
  assert.equal(anonymisera("Där var Kim Exempel, Anna Testberg och Olle Prov.").text, "Där var [PERSON 1], [PERSON 2] och [PERSON 3].");
  assert.equal(anonymisera("Kim, Anna och Olle åkte.").text, "[EGENNAMN] och [EGENNAMN] åkte.");
  assert.equal(anonymisera("Exempel, Kim, målsägande\nTestberg, Maj, vittne").text, "[PERSON 1], målsägande\n[PERSON 2], vittne");
});

test("anonymisera: Maj och Hans döljs som namn men inte som månad eller pronomen", () => {
  assert.equal(anonymisera("Enligt Maj var det sent. Maj ringde.").text, "Enligt [EGENNAMN] var det sent. [EGENNAMN] ringde.");
  assert.equal(anonymisera("Maj Testberg kom. Majs son gick.").text, "[PERSON 1] kom. [PERSON 1] son gick.");
  for (const t of ["Den 4 Maj 2020 och i maj–juni 2021.", "Maj 2020 var kall.", "Hans bil stod där.", "STÖLD, GROV", "Bilaga, Personbevis"]) {
    assert.equal(anonymisera(t).text, t);
  }
});

test("anonymisera: namn i bara versaler listas för kontroll", () => {
  assert.deepEqual(anonymisera("KIM EXEMPELSSON slog henne.").osakra, ["EXEMPELSSON", "KIM"]);
});

test("delaIAvsnitt och dokumenttyp: avsnitten får typ och brott", () => {
  const { text } = anonymisera(HANDLING);
  assert.equal(dokumenttyp(text), "stamningsansokan");
  const avsnitt = delaIAvsnitt(text).map((a) => [a.typ, a.brottstyp]);
  assert.deepEqual(avsnitt.slice(-4), [["garning", "stold"], ["lagrum", "stold"], ["bevisning", "stold"], ["yrkanden", "stold"]]);
});

test("kontrolleraMapp: projektmappen och molnmappar stoppas", () => {
  assert.throws(() => kontrolleraMapp(path.join(import.meta.dirname, "forlagor")), /projektmappen/);
  assert.throws(() => kontrolleraMapp(path.join(os.tmpdir(), "OneDrive", "forlagor")), /molnet/);
});

test("lasIn: samma fil läggs inte in två gånger, och bara anonymiserad text sparas", async () => {
  const mapp = fs.mkdtempSync(path.join(os.tmpdir(), "forlagor-"));
  const lager = oppna(mapp);
  try {
    fs.writeFileSync(path.join(mapp, "original", "a.txt"), HANDLING);
    fs.writeFileSync(path.join(mapp, "original", "b.png"), "x");
    const forst = await lasIn(lager);
    assert.deepEqual([forst.inlasta, forst.fel.map((f) => f.fil)], [[1], ["b.png"]]);
    assert.deepEqual((await lasIn(lager)).inlasta, [1]);
    const [rad, ...fler] = lista(lager);
    assert.equal(fler.length, 0);
    assert.deepEqual([rad.dokumenttyp, rad.ar, rad.brottstyper], ["stamningsansokan", 2019, '["stold"]']);
    const allt = JSON.stringify([lager.db.prepare("SELECT * FROM forlagor").all(), lager.db.prepare("SELECT * FROM avsnitt").all()]);
    assert.ok(!/Exempelsson|Testberg|a\.txt/.test(allt));
    assert.ok(taBort(lager, 1));
    assert.equal(lager.db.prepare("SELECT COUNT(*) AS n FROM avsnitt").get().n, 0);
    assert.deepEqual(fs.readdirSync(path.join(mapp, "anonymiserat")), []);
  } finally {
    lager.db.close();
    fs.rmSync(mapp, { recursive: true, force: true });
  }
});

test("--ta-bort: säger att originalfilen ligger kvar och läses in igen", async () => {
  const mapp = fs.mkdtempSync(path.join(os.tmpdir(), "forlagor-"));
  const taBortFran = (id) => execFileSync(process.execPath, [path.join(import.meta.dirname, "..", "src", "forlagor.js"), "--ta-bort", String(id)],
    { env: { ...process.env, MANGDRABATT_FORLAGOR: mapp }, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  const lagg = async () => {
    const lager = oppna(mapp);
    const { inlasta } = await lasIn(lager);
    lager.db.close();
    return inlasta[0];
  };
  try {
    const original = path.join(mapp, "original", "a.txt");
    fs.mkdirSync(path.dirname(original));
    fs.writeFileSync(original, HANDLING);
    const ut = taBortFran(await lagg());
    assert.match(ut, /borttagen ur databasen\. Originalfilen ligger kvar och läses in igen nästa gång/);
    assert.ok(ut.includes(original));
    assert.ok(fs.existsSync(original));
    const id = await lagg();
    fs.rmSync(original);
    assert.match(taBortFran(id), /Originalfilen finns inte kvar/);
    assert.match(taBortFran(id), /ingen förlaga med det numret/);
  } finally {
    fs.rmSync(mapp, { recursive: true, force: true });
  }
});
