// Den lokala servern: samma filer som GitHub Pages plus de privata delarna i backend/privat.

import express from "express";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { anonymisera } from "./forlagor.js";
import { MAX_TECKEN, skapaChatt } from "./chatt.js";

const DOCS = path.join(import.meta.dirname, "..", "..", "docs");
const PRIVAT = path.join(import.meta.dirname, "..", "privat");

// Bara en ledtråd till panelen. Mappen med inloggningen öppnas inte.
function verkarInloggad() {
  const { ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN, ANTHROPIC_CONFIG_DIR, APPDATA } = process.env;
  const mapp = ANTHROPIC_CONFIG_DIR || (APPDATA ? path.join(APPDATA, "Anthropic") : path.join(os.homedir(), ".config", "anthropic"));
  return Boolean(ANTHROPIC_API_KEY || ANTHROPIC_AUTH_TOKEN || fs.existsSync(path.join(mapp, "configs")));
}

// Hindrar andra webbplatser i samma webbläsare från att använda chatten.
function baraEgnaSidan(req, res, next) {
  const vard = req.headers.host ?? "";
  const egen = /^(?:localhost|127\.0\.0\.1):\d+$/.test(vard) && (!req.headers.origin || req.headers.origin === `http://${vard}`);
  if (!egen || (req.method === "POST" && !req.is("application/json"))) return res.status(403).json({ fel: "Otillåten begäran." });
  next();
}

export function skapaApp(val) {
  const app = express();
  const chatt = skapaChatt(val);
  app.disable("x-powered-by");

  app.use("/api", baraEgnaSidan, express.json({ limit: "20mb" }));
  app.get("/api/chatt", (req, res) => res.json({ inloggad: verkarInloggad(), maxTecken: MAX_TECKEN }));
  app.post("/api/anonymisera", (req, res) => {
    if (typeof req.body?.text !== "string") return res.status(400).json({ fel: "Text saknas." });
    const tidigare = typeof req.body.tidigare === "string" ? req.body.tidigare : "";
    const svar = anonymisera(req.body.text.replace(/\r\n?/g, "\n"), [], tidigare);
    res.json({ ...svar, ...chatt.uppskatta({ id: req.body.id, text: svar.text }) });
  });
  app.post("/api/chatt", async (req, res) => {
    const { id, text, hela } = req.body ?? {};
    if (typeof text !== "string" || !text.trim() || (id != null && typeof id !== "string")) return res.status(400).json({ fel: "Text saknas." });
    if (text.length > MAX_TECKEN) return res.status(413).json({ fel: "Texten är för lång." });
    const avbryt = new AbortController();
    res.on("close", () => avbryt.abort());
    res.type("application/x-ndjson").set("Cache-Control", "no-store");
    await chatt.fraga({ id: id ?? undefined, text, hela: hela === true, signal: avbryt.signal, skicka: (rad) => res.write(`${JSON.stringify(rad)}\n`) });
    res.end();
  });
  app.delete("/api/chatt/:id", (req, res) => {
    chatt.glom(req.params.id);
    res.status(204).end();
  });

  // Panelen läggs in här, så att den publika sajten inte innehåller någon kod för chatten.
  app.get(["/", "/index.html"], (req, res) => {
    const sida = fs.readFileSync(path.join(DOCS, "index.html"), "utf8");
    res.type("html").send(sida
      .replace("</head>", '<link rel="stylesheet" href="privat/chatt.css">\n</head>')
      .replace("</body>", '<script type="module" src="privat/chatt.js"></script>\n</body>'));
  });
  app.use("/privat", express.static(PRIVAT));
  app.use(express.static(DOCS, { index: false }));
  return app;
}
