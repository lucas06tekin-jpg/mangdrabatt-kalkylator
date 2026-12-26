// Bygger hanvisningar.json: vilka av appens domar som svenska domstolar nämner i samma avgörande.
// Källan är den lokala domdatabasen. Filen innehåller bara id, inga namn eller domtexter.
// Kör `npm run hanvisningar` när domar har lagts till i appen.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";

import { lasDatabas } from "./urval.js";

const FRAN_AR = 2000;
const MONSTER = /\b(NJA|RH)\s+(\d{4})\s*(s\.?|:)\s*(\d+)/g;
const nyckel = ([, serie, ar, skilje, nr]) => `${serie} ${ar}${skilje === ":" ? ":" : " s. "}${Number(nr)}`;
const nycklar = (text) => [...new Set([...text.matchAll(MONSTER)].map(nyckel))];

// avgoranden: [{ beteckningar: ["NJA 2016 s. 1143", ...], ar, text }]
export function byggGrupper(avgoranden, poster) {
  const tillId = new Map();
  for (const p of poster) {
    // Förklarande källor har beteckningen inom parentes i titeln.
    const [namn] = nycklar(p.id).concat(nycklar(/\(((?:NJA|RH) [^)]+)\)/.exec(p.text.split("\n")[0])?.[1] ?? ""));
    if (namn) tillId.set(namn, p.id);
  }
  // Samma dom kan ha flera beteckningar, till exempel NJA 2025:67 och NJA 2025 s. 914.
  const egna = avgoranden.map((a) => nycklar(a.beteckningar.join("; ")));
  for (const namn of egna) {
    const id = namn.map((n) => tillId.get(n)).find(Boolean);
    if (id) namn.forEach((n) => tillId.set(n, id));
  }
  return avgoranden.flatMap((a, i) => {
    if (a.ar < FRAN_AR) return [];
    const grupp = new Set([...egna[i], ...nycklar(a.text)].map((n) => tillId.get(n)).filter(Boolean));
    return grupp.size > 1 ? [[...grupp]] : [];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const fil = process.argv[2] ?? path.join(os.homedir(), "domdatabas", "domar.db");
  const db = new DatabaseSync(fil, { readOnly: true });
  const avgoranden = db.prepare("SELECT beteckning, alla_beteckningar, ar, text FROM domar").all()
    .map((r) => ({ beteckningar: [r.beteckning, ...JSON.parse(r.alla_beteckningar || "[]")].filter(Boolean), ar: r.ar, text: r.text ?? "" }));
  const grupper = byggGrupper(avgoranden, lasDatabas().poster);
  fs.writeFileSync(new URL("hanvisningar.json", import.meta.url), `[\n${grupper.map((g) => JSON.stringify(g)).join(",\n")}\n]\n`);
  console.log(`${grupper.length} avgöranden nämner minst två av appens domar.`);
}
