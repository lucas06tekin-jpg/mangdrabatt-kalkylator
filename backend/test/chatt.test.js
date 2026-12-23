// Tester för AI-chatten. Den riktiga SDK:n används mot en låtsasserver, så inget skickas ut
// och inget kostar pengar.

import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import Anthropic from "@anthropic-ai/sdk";
import { kostnadKronor, lasDatabas, MODELL, okandaHanvisningar, tillHistorik, uppskattaKronor } from "../src/chatt.js";
import { skapaApp } from "../src/lokalApp.js";
import { tillHtml } from "../privat/format.js";
import { nastaSteg } from "../privat/granskning.js";
import { escapaHtml } from "../../docs/calc.js";

const anrop = [];
let lage = { typ: "svar", text: "" };
let bas;
let ai;
const servrar = [];

const strom = (text, stop) => [
  { type: "message_start", message: { id: "m", type: "message", role: "assistant", model: MODELL, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 100, cache_creation_input_tokens: 40000, cache_read_input_tokens: 0, output_tokens: 1 } } },
  { type: "content_block_start", index: 0, content_block: { type: "thinking", thinking: "", signature: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "signature_delta", signature: "sig" } },
  { type: "content_block_stop", index: 0 },
  { type: "content_block_start", index: 1, content_block: { type: "text", text: "" } },
  ...text.match(/[\s\S]{1,20}/g).map((t) => ({ type: "content_block_delta", index: 1, delta: { type: "text_delta", text: t } })),
  { type: "content_block_stop", index: 1 },
  { type: "message_delta", delta: { stop_reason: stop, stop_sequence: null }, usage: { output_tokens: 1000 } },
  { type: "message_stop" },
].map((h) => `event: ${h.type}\ndata: ${JSON.stringify(h)}\n\n`).join("");

const lyssna = (s) => new Promise((klar) => { servrar.push(s); s.listen(0, "127.0.0.1", () => klar(`http://127.0.0.1:${s.address().port}`)); });

before(async () => {
  ai = await lyssna(http.createServer((req, res) => {
    let kropp = "";
    req.on("data", (d) => { kropp += d; }).on("end", () => {
      anrop.push({ vag: req.url, beta: req.headers["anthropic-beta"], kropp: JSON.parse(kropp) });
      if (lage.typ === "nyckel") {
        res.writeHead(401, { "Content-Type": "application/json" }).end('{"type":"error","error":{"type":"authentication_error","message":"invalid"}}');
      } else res.writeHead(200, { "Content-Type": "text/event-stream" }).end(strom(lage.text, lage.stop ?? "end_turn"));
    });
  }));
  bas = await lyssna(http.createServer(skapaApp({ skapaKlient: () => new Anthropic({ apiKey: "test", baseURL: ai, maxRetries: 0 }) })));
});
after(() => servrar.forEach((s) => { s.closeAllConnections(); s.close(); }));

const post = (vag, data, huvud = {}) => fetch(bas + vag, { method: "POST", headers: { "Content-Type": "application/json", ...huvud }, body: JSON.stringify(data) });
const fraga = async (data) => (await (await post("/api/chatt", data)).text()).trim().split("\n").map((r) => JSON.parse(r));

test("chatten skickar databasen, strömmar svaret och minns samtalet", async () => {
  anrop.length = 0;
  lage = { typ: "svar", text: "Se [[NJA 2025:67]] och [[NJA 1900 s. 1]]. Jämför NJA 1901 s. 2." };
  const rader = await fraga({ text: "Två stölder" });
  assert.equal(rader.filter((r) => r.typ === "text").map((r) => r.text).join(""), lage.text);
  const klar = rader.at(-1);
  assert.deepEqual([klar.typ, klar.okanda, klar.avklippt], ["klar", ["NJA 1900 s. 1", "NJA 1901 s. 2"], false]);

  const { kropp, beta } = anrop[0];
  assert.match(beta, /server-side-fallback-2026-07-01/);
  assert.deepEqual([kropp.model, kropp.fallbacks, kropp.stream], [MODELL, "default", true]);
  assert.match(kropp.system[0].text, /\[\[NJA 2025:67\]\]/);

  await fraga({ id: klar.id, text: "Varför?" });
  assert.deepEqual(anrop[1].kropp.messages.map((m) => m.role), ["user", "assistant", "user"]);
  assert.equal(anrop[1].kropp.messages[1].content[0].signature, "sig");
  assert.deepEqual(anrop[1].kropp.system, kropp.system);

  assert.equal((await fetch(`${bas}/api/chatt/${klar.id}`, { method: "DELETE" })).status, 204);
  assert.match((await fraga({ id: klar.id, text: "Mer" }))[0].text, /Nytt fall/);
  assert.equal(anrop.length, 2);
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
});

test("uppskattaKronor: följer databasens storlek, textens längd och cachen", () => {
  const k = (v) => uppskattaKronor({ databas: 150000, fraga: 1000, varm: false, ...v });
  // 60 000 tokens till cachen och 4 000 tokens svar: 3 kr + 0,8 kr.
  assert.equal(k({ fraga: 0 }).toFixed(2), "3.80");
  assert.ok(k({ databas: 300000 }) > k({}) + 2.9);
  assert.ok(k({ fraga: 50000 }) > k({}) + 0.9);
  assert.ok(k({ varm: true, historik: 5000 }) < 1);
  assert.ok(k({ historik: 5000 }) > 3); // följdfråga efter en lång paus
});

test("uppskattningen före sändning: första frågan, följdfråga och efter cachetiden", async (t) => {
  lage = { typ: "svar", text: "Svar." };
  const ny = await lyssna(http.createServer(skapaApp({ skapaKlient: () => new Anthropic({ apiKey: "test", baseURL: ai, maxRetries: 0 }) })));
  const skicka = (vag, data) => fetch(ny + vag, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const kronor = async (id) => (await (await skicka("/api/anonymisera", { text: "Två stölder", id })).json()).kronor;
  const forsta = await kronor();
  const vantat = uppskattaKronor({ databas: lasDatabas().text.length, fraga: 11, varm: false });
  assert.ok(forsta >= vantat && forsta < vantat + 0.1, String(forsta));
  const { id } = (await (await skicka("/api/chatt", { text: "Två stölder" })).text()).trim().split("\n").map((r) => JSON.parse(r)).at(-1);
  assert.ok(await kronor(id) < 1);
  const nu = Date.now();
  t.mock.method(Date, "now", () => nu + 6 * 60 * 1000);
  assert.ok(await kronor(id) > 3);
});
