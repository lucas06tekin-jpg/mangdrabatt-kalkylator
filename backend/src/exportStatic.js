// Exporterar cachens innehåll (SQLite) och de hårdkodade straffskalorna till statiska
// JSON-filer under docs/data/. GitHub Pages kan bara servera statiska filer - den här
// exporten gör att docs/ kan publiceras direkt utan någon live-server.
//
// Kör `npm run build` (scraper + denna export) innan du pushar en uppdatering till GitHub.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { getDb, fetchAll } from "./db.js";
import { STRAFFSKALOR, TAK_ALLMANT_MANADER, ALLMANT_GOLV_MANADER } from "./straffskalor.js";
import { REFERENSDOMAR, FORKLARANDE_KALLOR } from "./seedSources.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "..", "docs", "data");

// Raderna i samma ordning som i seedSources.js. Kastar fel om cachen inte stämmer med den:
// cache.db är en lokal fil som lätt blir gammal, och en export från en gammal cache skulle
// skriva över nyare domar på den publicerade sajten.
export function raderEnligtSeed(rader, seed, textfalt) {
  const perId = new Map(rader.map((r) => [r.id, r]));
  const inaktuella = seed.filter((p) => {
    const rad = perId.get(p.id);
    return !rad || textfalt.some((f) => rad[f] !== p[f]);
  });
  if (inaktuella.length > 0 || rader.length !== seed.length) {
    throw new Error(
      `cache.db stämmer inte med seedSources.js (${inaktuella.length} poster saknas eller är ändrade, ` +
      `${rader.length} i cachen mot ${seed.length}). Inget har skrivits. Kör "npm run build" i stället.`
    );
  }
  return seed.map((p) => perId.get(p.id));
}

export function exportStatic() {
  getDb();
  // Kontrollera allt innan något skrivs.
  const domRader = raderEnligtSeed(
    fetchAll("referensdomar"), REFERENSDOMAR, ["kalla_url", "brott_sammanfattning", "straffvarde_text"]
  );
  const kallRader = raderEnligtSeed(
    fetchAll("forklarande_kallor"), FORKLARANDE_KALLOR, ["kalla_url", "titel", "sammanfattning"]
  );
  fs.mkdirSync(OUT_DIR, { recursive: true });

  fs.writeFileSync(
    path.join(OUT_DIR, "straffskalor.json"),
    JSON.stringify(
      {
        straffskalor: STRAFFSKALOR,
        tak_allmant_manader: TAK_ALLMANT_MANADER,
        allmant_golv_manader: ALLMANT_GOLV_MANADER,
      },
      null,
      2
    )
  );

  const referensdomar = domRader.map((r) => ({
    ...r,
    brottstyper: JSON.parse(r.brottstyper || "[]"),
  }));
  fs.writeFileSync(
    path.join(OUT_DIR, "referensdomar.json"),
    JSON.stringify({ referensdomar, antal: referensdomar.length }, null, 2)
  );

  const forklarandeKallor = kallRader.map((f) => ({
    ...f,
    brottstyper: JSON.parse(f.brottstyper || "[]"),
  }));
  fs.writeFileSync(
    path.join(OUT_DIR, "forklarande-kallor.json"),
    JSON.stringify({ forklarande_kallor: forklarandeKallor }, null, 2)
  );

  return { outDir: OUT_DIR, referensdomar: referensdomar.length, forklarandeKallor: forklarandeKallor.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const resultat = exportStatic();
  console.log(JSON.stringify(resultat, null, 2));
}
