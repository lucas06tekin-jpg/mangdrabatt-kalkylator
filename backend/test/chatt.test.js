// Tester för AI-chatten. Den riktiga SDK:n används mot en låtsasserver, så inget skickas ut
// och inget kostar pengar.

import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import Anthropic from "@anthropic-ai/sdk";
import { kostnadKronor, MODELL, okandaHanvisningar, tillHistorik, uppskattaKronor } from "../src/chatt.js";
import { byggGrupper } from "../src/hanvisningar.js";
import { FASTA, lasDatabas, namndaDomar, ofteTillsammans, tolkaUrval, URVALSMODELL } from "../src/urval.js";
import { skapaApp } from "../src/lokalApp.js";
import { tillHtml } from "../privat/format.js";
import { nastaSteg } from "../privat/granskning.js";
import { escapaHtml } from "../../docs/calc.js";

const anrop = [];
// urval: urvalsmodellens svar. sokningar: så många gånger svarsmodellen först ber om fler domar.
const URVAL = "[[NJA 2025:67]]\n[[NJA 2012 s. 886]]";
let lage = { typ: "svar", text: "" };
let bas;
let ai;
const servrar = [];

const strom = (text, stop, sokning) => [
  { type: "message_start", message: { id: "m", type: "message", role: "assistant", model: MODELL, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 100, cache_creation_input_tokens: 40000, cache_read_input_tokens: 0, output_tokens: 1 } } },
  { type: "content_block_start", index: 0, content_block: { type: "thinking", thinking: "", signature: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "signature_delta", signature: "sig" } },
  { type: "content_block_stop", index: 0 },
  { type: "content_block_start", index: 1, content_block: { type: "text", text: "" } },
  ...text.match(/[\s\S]{1,20}/g).map((t) => ({ type: "content_block_delta", index: 1, delta: { type: "text_delta", text: t } })),
  { type: "content_block_stop", index: 1 },
  ...(sokning ? [
    { type: "content_block_start", index: 2, content_block: { type: "tool_use", id: "s1", name: "sok_databasen", input: {} } },
    { type: "content_block_delta", index: 2, delta: { type: "input_json_delta", partial_json: JSON.stringify(sokning) } },
    { type: "content_block_stop", index: 2 },
  ] : []),
  { type: "message_delta", delta: { stop_reason: stop, stop_sequence: null }, usage: { output_tokens: 1000 } },
  { type: "message_stop" },
].map((h) => `event: ${h.type}\ndata: ${JSON.stringify(h)}\n\n`).join("");

const lyssna = (s) => new Promise((klar) => { servrar.push(s); s.listen(0, "127.0.0.1", () => klar(`http://127.0.0.1:${s.address().port}`)); });

before(async () => {
  ai = await lyssna(http.createServer((req, res) => {
    let kropp = "";
    req.on("data", (d) => { kropp += d; }).on("end", () => {
      kropp = JSON.parse(kropp);
      anrop.push({ beta: req.headers["anthropic-beta"], kropp });
      const sse = (...a) => res.writeHead(200, { "Content-Type": "text/event-stream" }).end(strom(...a));
      if (lage.typ === "nyckel") {
        res.writeHead(401, { "Content-Type": "application/json" }).end('{"type":"error","error":{"type":"authentication_error","message":"invalid"}}');
      } else if (kropp.model === URVALSMODELL) sse(lage.urval ?? URVAL, "end_turn");
      else if (lage.sokningar > 0) {
        lage.sokningar -= 1;
        sse("Jag söker.", "tool_use", lage.sokning ?? { beskrivning: "häleri" });
      } else sse(lage.text, lage.stop ?? "end_turn");
    });
  }));
  bas = await lyssna(http.createServer(skapaApp({ skapaKlient: () => new Anthropic({ apiKey: "test", baseURL: ai, maxRetries: 0 }) })));
});
after(() => servrar.forEach((s) => { s.closeAllConnections(); s.close(); }));

const post = (vag, data, huvud = {}) => fetch(bas + vag, { method: "POST", headers: { "Content-Type": "application/json", ...huvud }, body: JSON.stringify(data) });
const fraga = async (data) => (await (await post("/api/chatt", data)).text()).trim().split("\n").map((r) => JSON.parse(r));

test("chatten väljer ut domar, strömmar svaret och minns samtalet", async () => {
  anrop.length = 0;
  lage = { typ: "svar", text: "Se [[NJA 2025:67]] och [[NJA 1900 s. 1]]. Jämför NJA 1901 s. 2." };
  const rader = await fraga({ text: "Två stölder" });
  assert.equal(rader.filter((r) => r.typ === "text").map((r) => r.text).join(""), lage.text);
  const klar = rader.at(-1);
  assert.deepEqual([klar.typ, klar.okanda, klar.saknas, klar.avklippt], ["klar", ["NJA 1900 s. 1", "NJA 1901 s. 2"], [], false]);
  const med = ["NJA 2025:67", "nja-2012s886", ...FASTA, ...ofteTillsammans(["NJA 2025:67", "nja-2012s886"])];
  assert.deepEqual([rader[0], klar.antal, klar.av], [{ typ: "steg", antal: med.length }, med.length, lasDatabas().poster.length]);

  const [val, svar] = anrop;
  assert.equal(val.kropp.model, URVALSMODELL);
  assert.equal(val.kropp.fallbacks, undefined);
  assert.match(val.kropp.system[0].text, /\[\[NJA 2016 s\. 1143\]\]/);
  assert.match(svar.beta, /server-side-fallback-2026-07-01/);
  assert.deepEqual([svar.kropp.model, svar.kropp.fallbacks, svar.kropp.stream], [MODELL, "default", true]);
  for (const id of med) assert.ok(svar.kropp.system[0].text.includes(`[[${id}]]`), id);
  assert.doesNotMatch(svar.kropp.system[0].text, /\[\[NJA 2016 s\. 1143\]\]/);

  // Följdfrågan behåller urvalet och behöver inget nytt.
  await fraga({ id: klar.id, text: "Varför?" });
  assert.equal(anrop.length, 3);
  assert.deepEqual(anrop[2].kropp.messages.map((m) => m.role), ["user", "assistant", "user"]);
  assert.equal(anrop[2].kropp.messages[1].content[0].signature, "sig");
  assert.deepEqual(anrop[2].kropp.system, svar.kropp.system);

  assert.equal((await fetch(`${bas}/api/chatt/${klar.id}`, { method: "DELETE" })).status, 204);
  assert.match((await fraga({ id: klar.id, text: "Mer" }))[0].text, /Nytt fall/);
  assert.equal(anrop.length, 3);
});

test("hela databasen: inget urval och inget sökverktyg", async () => {
  anrop.length = 0;
  lage = { typ: "svar", text: "Svar." };
  const klar = (await fraga({ text: "Två stölder", hela: true })).at(-1);
  assert.equal(anrop.length, 1);
  assert.deepEqual([anrop[0].kropp.model, anrop[0].kropp.tools, klar.antal], [MODELL, undefined, klar.av]);
  for (const id of lasDatabas().idn) assert.ok(anrop[0].kropp.system[0].text.includes(`[[${id}]]`), id);
});

test("AI:n kan be om fler domar, men högst två gånger per fråga", async () => {
  anrop.length = 0;
  lage = { typ: "svar", text: "Svar.", sokningar: 3, urval: "[[NJA 2025:67]] [[NJA 2016 s. 1143]]" };
  const rader = await fraga({ text: "Två stölder" });
  const klar = rader.at(-1);
  assert.equal(rader.filter((r) => r.typ === "text").map((r) => r.text).join(""), "Jag söker.\n\n".repeat(3) + "Svar.");
  assert.deepEqual(anrop.map((a) => (a.kropp.model === URVALSMODELL ? "urval" : "svar")), ["urval", "svar", "urval", "svar", "urval", "svar", "svar"]);
  const resultat = anrop.at(-1).kropp.messages.filter((m) => m.content[0].type === "tool_result").map((m) => m.content[0]);
  // Poster som redan finns i underlaget skickas inte en gång till.
  assert.deepEqual(resultat.map((r) => r.content), ["Inga fler poster hittades.", "Inga fler poster hittades.", "Inga fler sökningar för den här frågan. Svara utifrån det du har."]);
  assert.equal(resultat[2].is_error, true);

  lage = { typ: "svar", text: "Mer.", sokningar: 1, urval: "[[NJA 2009 s. 300]]" };
  assert.equal((await fraga({ id: klar.id, text: "Och utpressning?" })).at(-1).antal, klar.antal + 1);
  assert.match(anrop.at(-1).kropp.messages.at(-1).content[0].content, /^\[\[NJA 2009 s\. 300\]\]/);

  lage = { typ: "svar", text: "x", sokningar: 1, sokning: {} };
  assert.equal((await fraga({ text: "Två stölder" })).at(-1).typ, "klar");
  assert.equal(anrop.at(-1).kropp.messages.at(-1).content[0].content, "Beskrivning saknas.");
  lage = { typ: "svar", text: "x", sokningar: 9 };
  assert.match((await fraga({ text: "Två stölder" })).at(-1).text, /fastnade/);
});

test("ett misslyckat urval ger ett fel i stället för en dyr fråga", async () => {
  anrop.length = 0;
  lage = { typ: "svar", text: "Svar.", urval: "Det kan jag inte hjälpa till med." };
  assert.match((await fraga({ text: "Två stölder" })).at(-1).text, /Sök i hela databasen/);
  assert.equal(anrop.length, 1);
});

test("appen kontrollerar domar som användaren nämner", async () => {
  anrop.length = 0;
  lage = { typ: "svar", text: "NJA 2017 s. 842 finns inte. Se [[NJA 2016 s. 1143]]." };
  const klar = (await fraga({ text: "Gäller NJA 2017 s 842 eller NJA 2016 s. 1143?" })).at(-1);
  assert.deepEqual([klar.saknas, klar.okanda], [["NJA 2017 s. 842"], []]);
  assert.ok(anrop[1].kropp.system[0].text.includes("[[NJA 2016 s. 1143]]"));
  assert.equal(anrop[1].kropp.messages[0].content[1].text, "[Appen har kontrollerat: NJA 2017 s. 842 finns inte i databasen.]");
  await fraga({ id: klar.id, text: "Och RH 2012:99?" });
  assert.match(anrop.at(-1).kropp.messages.at(-1).content[1].text, /nämns i frågan.*\[\[RH 2012:99\]\]/s);
});

test("namndaDomar och tolkaUrval: olika skrivsätt", () => {
  const databas = lasDatabas();
  assert.deepEqual(namndaDomar("NJA 2012 s 886, RH 2012: 99, RH 2012:9, B 3736-25 och B 5534-18", databas),
    { hittade: ["nja-2012s886", "RH 2012:99", "HD B 3736-25 (2026-11-04)"], saknas: ["RH 2012:9"] });
  assert.deepEqual(tolkaUrval("[[NJA 2012 s. 886]] [[nja-2012s886]] [[NJA 1900 s. 1]]", databas), ["nja-2012s886"]);
  for (const id of FASTA) assert.ok(databas.idn.has(id), id);
  assert.equal(databas.efterNorm.size, databas.poster.length); // inga id krockar
});

test("ofteTillsammans: domar som nämns ihop med de valda, viktigast först", () => {
  const grupper = [["a", "x", "y"], ["a", "x"], ["b", "z"], ["q", "w"], ["a", FASTA[0]]];
  assert.deepEqual(ofteTillsammans(["a", "b"], 10, grupper), ["x", "z", "y"]);
  assert.deepEqual(ofteTillsammans(["a", "b"], 1, grupper), ["x"]);
  assert.deepEqual(ofteTillsammans(["okänd"], 10, grupper), []);
  // Den riktiga filen: bara domar som finns i databasen, annars ska den byggas om.
  const { idn } = lasDatabas();
  assert.equal(ofteTillsammans(["NJA 2016 s. 1143"]).length, 10);
  assert.deepEqual(ofteTillsammans([...idn], 1000), []);
});

test("byggGrupper: parallella beteckningar, titlar och egna hänvisningar", () => {
  const poster = [{ id: "NJA 2025:67", text: "x" }, { id: "nja-2014s559", text: "[[nja-2014s559]] Kullagren (NJA 2014 s. 559)\nx" }, { id: "RH 2012:9", text: "x" }];
  const dom = (beteckning, ar, text) => ({ beteckningar: [beteckning], ar, text });
  assert.deepEqual(byggGrupper([
    { beteckningar: ["NJA 2025 s. 914", "NJA 2025:67"], ar: 2025, text: "Se NJA 2014 s 559 och NJA 2025 s. 914." },
    dom("RH 2026:1", 2026, "NJA 2025 s. 914, RH 2012: 9, NJA 1900 s. 1"),
    dom("RH 2026:2", 2026, "bara RH 2012:9"), dom("RH 1999:1", 1999, "RH 2012:9 och NJA 2014 s. 559"),
  ], poster), [["NJA 2025:67", "nja-2014s559"], ["NJA 2025:67", "RH 2012:9"]]);
});

test("fel och avböjda frågor ger begripliga meddelanden", async () => {
  lage = { typ: "nyckel" };
  assert.match((await fraga({ text: "x" }))[0].text, /inte inloggad/);
  lage = { typ: "svar", text: "Nej", stop: "refusal" };
  assert.match((await fraga({ text: "x" })).at(-1).text, /avböjde/);
  lage = { typ: "svar", text: "Lång", stop: "max_tokens" };
  assert.equal((await fraga({ text: "x" })).at(-1).avklippt, true);
});

test("andra webbplatser och felaktiga anrop stoppas", async () => {
  const fore = anrop.length;
  assert.equal((await post("/api/chatt", { text: "x" }, { Origin: "https://ond.example" })).status, 403);
  assert.equal((await fetch(`${bas}/api/chatt`, { method: "POST", body: '{"text":"x"}' })).status, 403);
  const vard = await new Promise((klar) => { http.get(`${bas}/api/chatt`, { headers: { Host: "ond.example:8000" } }, (r) => { r.resume(); klar(r.statusCode); }); });
  assert.equal(vard, 403);
  assert.equal((await post("/api/chatt", { text: "" })).status, 400);
  assert.equal((await post("/api/chatt", { text: "x".repeat(300_001) })).status, 413);
  assert.equal(anrop.length, fore);
});

test("anonymisering och panelen finns i den lokala servern men inte i docs", async () => {
  const { text } = await (await post("/api/anonymisera", { text: "Tilltalad: Kim Exempel, 19900101-1234" })).json();
  assert.equal(text, "Tilltalad: [TILLTALAD 1], [PERSONNUMMER]");
  assert.match(await (await fetch(bas)).text(), /privat\/chatt\.js/);
  for (const fil of ["/privat/chatt.js", "/privat/chatt.css", "/app.js", "/data/referensdomar.json"]) assert.equal((await fetch(bas + fil)).status, 200, fil);
});

test("okandaHanvisningar: alla id och parallella beteckningar i databasen godkänns", () => {
  const databas = lasDatabas();
  assert.deepEqual(okandaHanvisningar([...databas.idn].map((id) => `[[${id}]]`).join(" "), databas), []);
  assert.deepEqual(okandaHanvisningar("NJA 2025 s. 1024 och [[NJA 2025 s. 1024]] men inte NJA 2025 s. 102", databas), ["NJA 2025 s. 102"]);
});

test("tillHistorik: tankeblock före ett modellbyte tas bort, annars behålls allt", () => {
  const t = { type: "thinking" }, x = { type: "text", text: "a" }, f = { type: "fallback" };
  assert.deepEqual(tillHistorik([t, x]), [t, x]);
  assert.deepEqual(tillHistorik([t, x, f, t, x]), [x, f, t, x]);
});

test("kostnadKronor: räknar med cachen", () => {
  assert.equal(kostnadKronor({ input_tokens: 0, cache_creation_input_tokens: 40000, cache_read_input_tokens: 0, output_tokens: 0 }), 2);
  assert.equal(kostnadKronor({ input_tokens: 0, cache_read_input_tokens: 40000, output_tokens: 2000 }).toFixed(2), "0.48");
  // Urvalsmodellen är fem gånger dyrare över 100 000 tokens.
  const liten = kostnadKronor({ input_tokens: 100000, output_tokens: 0 }, URVALSMODELL);
  assert.equal(liten.toFixed(3), "0.100");
  assert.equal(kostnadKronor({ input_tokens: 200000, output_tokens: 0 }, URVALSMODELL).toFixed(3), "1.000");
});

test("tillHtml: rubriker, listor och länkar, och HTML escapas", () => {
  const kallor = new Map([["NJA 1", { namn: "NJA 1", url: "https://lagen.nu/x" }]]);
  assert.equal(tillHtml("## Svar\n- **A** [[NJA 1]]\n\n- <img> [[NJA 2]]\nSlut", kallor, escapaHtml),
    '<h3>Svar</h3><ul><li><strong>A</strong> <a href="https://lagen.nu/x" target="_blank" rel="noopener noreferrer">NJA 1</a></li>'
    + '<li>&lt;img&gt; <span class="ai-okand">NJA 2</span></li></ul><p>Slut</p>');
});

test("nastaSteg: text som ändrats efter granskningen måste granskas igen", () => {
  assert.equal(nastaSteg("Kim", null), "granska");
  assert.equal(nastaSteg("[PERSON 1] slog", "[PERSON 1] slog"), "skicka");
  assert.equal(nastaSteg("[PERSON 1] slog Anna Testberg", "[PERSON 1] slog"), "granska-igen");
  assert.equal(nastaSteg("[PERSON 1]", "[PERSON 1] slog"), "granska-igen");
  assert.equal(nastaSteg("", ""), "skicka"); // tom text stoppas av korNar
});

test("nya namn i en redan granskad text får nya nummer", async () => {
  const anon = async (data) => (await (await post("/api/anonymisera", data)).json()).text;
  const forst = await anon({ text: "Kim Exempel slog Olle Prov." });
  assert.equal(forst, "[PERSON 1] slog [PERSON 2].");
  assert.equal(await anon({ text: forst }), forst);
  assert.equal(await anon({ text: `${forst} Anna Testberg såg det.` }), `${forst} [PERSON 3] såg det.`);
  assert.equal(await anon({ text: "Vad sa Anna Testberg?", tidigare: forst }), "Vad sa [PERSON 3]?");
  const dom = await (await post("/api/anonymisera", { text: "Gäller NJA 2012 s. 886 eller RH 2012:99 här?" })).json();
  assert.deepEqual([dom.text, dom.osakra], ["Gäller NJA 2012 s. 886 eller RH 2012:99 här?", []]);
});

test("uppskattaKronor: följer underlagets storlek, textens längd och cachen", () => {
  const k = (v) => uppskattaKronor({ underlag: 120000, fraga: 1000, varm: false, ...v });
  // 60 000 tokens till cachen och 4 000 tokens svar: 3 kr + 0,8 kr.
  assert.equal(k({ fraga: 0 }).toFixed(2), "3.80");
  assert.ok(k({ underlag: 240000 }) > k({}) + 2.9);
  assert.ok(k({ fraga: 50000 }) > k({}) + 1.1);
  assert.ok(k({ varm: true, historik: 5000 }) < 1);
  assert.ok(k({ historik: 5000 }) > 3); // följdfråga efter en lång paus
});

test("uppskattningen före sändning: urval, hela databasen, följdfråga och efter cachetiden", async (t) => {
  lage = { typ: "svar", text: "Svar." };
  const ny = await lyssna(http.createServer(skapaApp({ skapaKlient: () => new Anthropic({ apiKey: "test", baseURL: ai, maxRetries: 0 }) })));
  const skicka = (vag, data) => fetch(ny + vag, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const pris = async (id) => (await skicka("/api/anonymisera", { text: "Två stölder", id })).json();
  // Uppmätt med de riktiga modellerna i december 2026: 1,25-1,60 kr utan extra
  // sökningar, 2,00 och 2,23 kr med två sökningar, och 5,30 kr för hela databasen.
  const forsta = await pris();
  assert.ok(forsta.kronor > 2 && forsta.kronor < 2.4, String(forsta.kronor));
  assert.ok(forsta.kronorHela > 4.8 && forsta.kronorHela < 6.5, String(forsta.kronorHela));
  const { id } = (await (await skicka("/api/chatt", { text: "Två stölder", hela: true })).text()).trim().split("\n").map((r) => JSON.parse(r)).at(-1);
  assert.ok((await pris(id)).kronor < 1);
  const nu = Date.now();
  t.mock.method(Date, "now", () => nu + 6 * 60 * 1000);
  assert.ok((await pris(id)).kronor > 3);
});
