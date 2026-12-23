// Uppdaterar cachen genom att kontrollera att de manuellt verifierade käll-URL:erna i
// seedSources.js fortfarande är nåbara - och respekterar varje sajts robots.txt.
//
// Detta är INTE en fritt sökande crawler. Varje post i seedSources.js har verifierats
// manuellt (URL öppnad, innehåll läst) innan den lades till. Scraperns jobb är att med
// jämna mellanrum kontrollera att källan fortfarande finns kvar, inte att extrahera och
// lagra fritext - hela källtexter sparas aldrig, bara de korta sammanfattningar som redan
// ligger i seed-listan.
//
// lawline.se nekar uttryckligen "ClaudeBot" i sin robots.txt (verifierat 2026-09-03), trots
// att User-agent: * tillåts. Den här scrapern rör därför ALDRIG lawline.se automatiskt -
// se hanteringen av FORKLARANDE_KALLOR nedan.

import { pathToFileURL } from "node:url";

import {
  getDb,
  upsertReferensdom,
  upsertForklarandeKalla,
  taBortForaldrade,
} from "./db.js";
import { REFERENSDOMAR, FORKLARANDE_KALLOR } from "./seedSources.js";
import { tolkaRobotsSvar, beslutaOmAtkomst } from "./robots.js";

const USER_AGENT =
  "MangdrabattKalkylator/1.0 (enbart cache-uppdatering)";
const TIMEOUT_MS = 10_000;
const FORDROJNING_MS = 2000;
// En källa räknas som otillgänglig först när alla försök har misslyckats. Pauserna gör att ett
// kort avbrott hinner gå över.
const PAUSER_MELLAN_FORSOK_MS = [10_000, 30_000];
// Fallerar fler än så är felet troligen hos oss eller hos en hel sajt, inte hos källorna.
const MAX_ANDEL_OTILLGANGLIGA = 0.1;
const MAX_OMDIRIGERINGAR = 5;
// Domäner vi aldrig hämtar automatiskt ifrån, oavsett vad robots.txt råkar säga för vår
// egen User-Agent-sträng - just nu bara lawline.se, som uttryckligen nekar ClaudeBot.
const MANUELL_ENDAST_DOMANER = ["lawline.se", "www.lawline.se"];
// Namngivna AI-crawlers vi respekterar en uttrycklig nekan från, oavsett vår egen UA.
const NAMNGIVNA_AI_AGENTER = ["claudebot", "gptbot", "ccbot"];
const EGEN_UA_NAMN = "mangdrabattkalkylator";

const robotsCache = new Map();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Kör `forsok` tills det lyckas. Ett svar med `slutgiltigt` provas inte igen.
export async function medFlerForsok(forsok, { pauser = PAUSER_MELLAN_FORSOK_MS, sov = sleep } = {}) {
  let svar = await forsok();
  for (const paus of pauser) {
    if (svar.tillganglig || svar.slutgiltigt) break;
    await sov(paus);
    svar = await forsok();
  }
  return svar;
}

async function hamtaRobots(origin) {
  const svar = await medFlerForsok(async () => {
    try {
      const resp = await fetchMedTimeout(`${origin}/robots.txt`, { redirect: "follow" });
      const groups = tolkaRobotsSvar(resp.status, await resp.text());
      return { tillganglig: groups !== null, groups };
    } catch {
      return { tillganglig: false, groups: null }; // kunde inte läsas -> neka för säkerhets skull
    }
  });
  return svar.groups;
}

async function robotsTillaterFetch(url) {
  const parsed = new URL(url);
  if (MANUELL_ENDAST_DOMANER.includes(parsed.hostname)) return false;

  const origin = parsed.origin;
  if (!robotsCache.has(origin)) robotsCache.set(origin, await hamtaRobots(origin));
  const groups = robotsCache.get(origin);
  if (groups === null) return false;

  return beslutaOmAtkomst(groups, parsed.pathname + parsed.search, {
    namngivnaAgenter: NAMNGIVNA_AI_AGENTER,
    egenUA: EGEN_UA_NAMN,
  });
}

async function fetchMedTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...options,
      headers: { "User-Agent": USER_AGENT, ...(options.headers || {}) },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

// Följer omdirigeringar ett steg i taget, så att robots.txt kontrolleras för varje adress som
// besöks och inte bara för den första. Ger null om någon av dem inte får hämtas.
export async function hamtaMedRobots(url, method, { hamta = fetchMedTimeout, arTillaten = robotsTillaterFetch } = {}) {
  let adress = url;
  for (let i = 0; i <= MAX_OMDIRIGERINGAR; i++) {
    if (!(await arTillaten(adress))) return null;
    const resp = await hamta(adress, { method, redirect: "manual" });
    const nasta = resp.status >= 300 && resp.status < 400 ? resp.headers.get("location") : null;
    if (!nasta) return resp;
    adress = new URL(nasta, adress).href;
  }
  throw new Error(`fler än ${MAX_OMDIRIGERINGAR} omdirigeringar`);
}

export async function kontrolleraEnGang(url, beroenden) {
  const nekad = {
    tillganglig: false,
    slutgiltigt: true,
    meddelande: "robots.txt tillåter inte automatiserad hämtning av denna sida",
  };
  // Vissa servrar (t.ex. domstol.se:s PDF-CDN under /globalassets/) svarar inte alls på
  // HEAD - fetch kastar då ett nätverksfel i stället för att ge en icke-2xx status. Ett
  // sådant kastat fel får INTE tolkas som att sidan är otillgänglig utan att GET har
  // provats också, annars flaggas fullt fungerande källor felaktigt som trasiga.
  let headFel = null;
  try {
    const resp = await hamtaMedRobots(url, "HEAD", beroenden);
    if (resp === null) return nekad;
    if (resp.ok) return { tillganglig: true, meddelande: "ok" };
  } catch (err) {
    headFel = err;
  }
  try {
    const resp = await hamtaMedRobots(url, "GET", beroenden);
    if (resp === null) return nekad;
    return resp.ok
      ? { tillganglig: true, meddelande: "ok" }
      : { tillganglig: false, meddelande: `HTTP ${resp.status}` };
  } catch (err) {
    return { tillganglig: false, meddelande: `kunde inte nås: ${(headFel || err).message}` };
  }
}

const arManuellEndast = (post) => MANUELL_ENDAST_DOMANER.includes(new URL(post.kalla_url).hostname);

// Kontrollerar alla poster och ger en Map från id till svar. Avbryter med ett fel så fort för
// många har fallerat, så att ett driftstopp hos en sajt inte publiceras som trasiga källor.
export async function kontrolleraAlla(poster, {
  kontrollera = (url) => medFlerForsok(() => kontrolleraEnGang(url)),
  sov = sleep,
} = {}) {
  const svar = new Map();
  const otillgangliga = [];
  for (const post of poster) {
    const resultat = await kontrollera(post.kalla_url);
    svar.set(post.id, resultat);
    if (!resultat.tillganglig) otillgangliga.push({ id: post.id, meddelande: resultat.meddelande });
    if (otillgangliga.length > poster.length * MAX_ANDEL_OTILLGANGLIGA) {
      throw new Error(
        `${otillgangliga.length} av ${poster.length} källor gick inte att nå. Kontrollen avbröts och inget har ` +
        `sparats eller exporterats.\n${otillgangliga.map((o) => `- ${o.id}: ${o.meddelande}`).join("\n")}`
      );
    }
    await sov(FORDROJNING_MS);
  }
  return { svar, otillgangliga };
}

export async function uppdateraCache() {
  getDb(); // säkerställ att schema finns
  // Domäner i MANUELL_ENDAST_DOMANER (lawline.se) kontrolleras ALDRIG automatiskt -
  // robots.txt-spärren där betyder "vi väljer att inte fråga", inte "sidan är nere", så de
  // ska inte märkas otillgängliga bara för att vi avstår från att fråga.
  const { svar, otillgangliga } = await kontrolleraAlla(
    [...REFERENSDOMAR, ...FORKLARANDE_KALLOR].filter((p) => !arManuellEndast(p))
  );
  const now = new Date().toISOString();
  const arTillganglig = (post) => (svar.get(post.id)?.tillganglig ?? true ? 1 : 0);

  for (const post of REFERENSDOMAR) {
    upsertReferensdom({
      id: post.id,
      kalla: post.kalla,
      kalla_url: post.kalla_url,
      domstol: post.domstol,
      brott_sammanfattning: post.brott_sammanfattning,
      straffvarde_text: post.straffvarde_text,
      brottstyper: JSON.stringify(post.brottstyper || []),
      flerfaldighetsexempel: post.flerfaldighetsexempel ? 1 : 0,
      verifieringsstatus: post.verifieringsstatus,
      senast_kontrollerad: now,
      tillganglig: arTillganglig(post),
    });
  }

  for (const post of FORKLARANDE_KALLOR) {
    upsertForklarandeKalla({
      id: post.id,
      kalla: post.kalla,
      titel: post.titel,
      kalla_url: post.kalla_url,
      sammanfattning: post.sammanfattning,
      brottstyper: JSON.stringify(post.brottstyper || []),
      granskningsdjup: post.granskningsdjup || "fulltext",
      senast_kontrollerad: now,
      tillganglig: arTillganglig(post),
      auto_uppdateras: arManuellEndast(post) ? 0 : 1,
    });
  }

  return {
    referensdomar: REFERENSDOMAR.length,
    forklarandeKallor: FORKLARANDE_KALLOR.length,
    otillgangliga,
    borttagna: [
      ...taBortForaldrade("referensdomar", REFERENSDOMAR.map((p) => p.id)),
      ...taBortForaldrade("forklarande_kallor", FORKLARANDE_KALLOR.map((p) => p.id)),
    ],
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  uppdateraCache().then((r) => console.log(JSON.stringify(r, null, 2)));
}
