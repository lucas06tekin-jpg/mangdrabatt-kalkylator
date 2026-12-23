// Tester för källkontrollen i src/scraper.js. Inga riktiga nätverksanrop görs.

import { test } from "node:test";
import assert from "node:assert/strict";

import { medFlerForsok, hamtaMedRobots, kontrolleraEnGang, kontrolleraAlla } from "../src/scraper.js";

const svar = (status, location) => ({
  status, ok: status >= 200 && status < 300, headers: new Headers(location ? { location } : {}),
});
const sov = async () => {};

test("medFlerForsok: ett tillfälligt fel gör inte källan otillgänglig", async () => {
  const kor = async (utfall) => {
    let antal = 0;
    const pauser = [];
    const resultat = await medFlerForsok(async () => utfall[antal++], { pauser: [1, 2], sov: async (ms) => pauser.push(ms) });
    return [resultat.tillganglig, antal, pauser];
  };
  const [fel, ok] = [{ tillganglig: false }, { tillganglig: true }];
  assert.deepEqual(await kor([ok]), [true, 1, []]);
  assert.deepEqual(await kor([fel, fel, ok]), [true, 3, [1, 2]]);
  assert.deepEqual(await kor([fel, fel, fel]), [false, 3, [1, 2]]);
  assert.deepEqual(await kor([{ tillganglig: false, slutgiltigt: true }]), [false, 1, []]);
});

test("hamtaMedRobots: robots.txt kontrolleras för varje adress i en omdirigering", async () => {
  const hamtade = [];
  const hamta = async (url) => {
    hamtade.push(url);
    return url === "https://a.se/1" ? svar(301, "/2") : url === "https://a.se/2" ? svar(302, "https://b.se/3") : svar(200);
  };
  const kontrollerade = [];
  const tillat = async (url) => { kontrollerade.push(url); return true; };
  assert.equal((await hamtaMedRobots("https://a.se/1", "HEAD", { hamta, arTillaten: tillat })).status, 200);
  assert.deepEqual(kontrollerade, ["https://a.se/1", "https://a.se/2", "https://b.se/3"]);

  hamtade.length = 0;
  const nekaB = async (url) => !url.startsWith("https://b.se");
  assert.equal(await hamtaMedRobots("https://a.se/1", "HEAD", { hamta, arTillaten: nekaB }), null);
  assert.deepEqual(hamtade, ["https://a.se/1", "https://a.se/2"]); // den nekade sidan hämtas aldrig
});

test("hamtaMedRobots: en omdirigeringsslinga avbryts", async () => {
  await assert.rejects(hamtaMedRobots("https://a.se/", "GET", { hamta: async () => svar(302, "/"), arTillaten: async () => true }));
});

test("kontrolleraEnGang: provar GET om HEAD misslyckas, och nekad av robots.txt är slutgiltigt", async () => {
  const hamta = async (_url, { method }) => {
    if (method === "HEAD") throw new Error("inget svar");
    return svar(200);
  };
  assert.equal((await kontrolleraEnGang("https://a.se/", { hamta, arTillaten: async () => true })).tillganglig, true);
  const nekad = await kontrolleraEnGang("https://a.se/", { hamta, arTillaten: async () => false });
  assert.deepEqual([nekad.tillganglig, nekad.slutgiltigt], [false, true]);
  const borta = await kontrolleraEnGang("https://a.se/", { hamta: async () => svar(404), arTillaten: async () => true });
  assert.deepEqual([borta.tillganglig, borta.meddelande], [false, "HTTP 404"]);
});

test("kontrolleraAlla: enstaka fel godtas, men fler än 10 % avbryter", async () => {
  const poster = Array.from({ length: 20 }, (_, i) => ({ id: `k${i}`, kalla_url: String(i) }));
  const kor = (antalFel) => {
    let kontrollerade = 0;
    const kontrollera = async (url) => { kontrollerade++; return { tillganglig: Number(url) >= antalFel, meddelande: "HTTP 503" }; };
    return kontrolleraAlla(poster, { kontrollera, sov }).then((r) => ({ ...r, kontrollerade }), (fel) => ({ fel, kontrollerade }));
  };
  const tva = await kor(2);
  assert.deepEqual(tva.otillgangliga.map((o) => o.id), ["k0", "k1"]);
  assert.equal(tva.svar.size, 20);
  const manga = await kor(20);
  assert.match(manga.fel.message, /3 av 20 källor/);
  assert.equal(manga.kontrollerade, 3); // resten provas inte i onödan
});
