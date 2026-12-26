// Ren beräkningslogik - inga DOM-anrop här. Delas mellan appen (via <script type="module">)
// och Node-testerna i backend/test/calc.test.js, så att modellen kan testas utan webbläsare.

export function formatManader(m) {
  return `${formatTal(m)} mån`;
}

// Högst en decimal, med svenskt decimalkomma.
export function formatTal(tal) {
  return String(Math.round(tal * 10) / 10).replace('.', ',');
}

export function skalaFor(straffskalor, typId) {
  return straffskalor.find((s) => s.id === typId);
}

// Skalan som gäller för ett enskilt brott, beroende på om det begåtts före 1 aug 2026
// (SFS 2026:1318). `aldre` innehåller bara de fält som avviker.
export function skalaForBrott(straffskalor, { typId, foreReform }) {
  const skala = skalaFor(straffskalor, typId);
  return foreReform && skala && skala.aldre ? { ...skala, ...skala.aldre } : skala;
}

// Lägsta straffvärde som får anges. Vid försök, förberedelse, medverkan i mindre mån (23 kap. 1,
// 2 och 5 §§ BrB) och förmildrande omständigheter (29 kap. 3 § andra stycket) får straffet bli
// lindrigare än skalan. Ligger skalans minimum på 14 dagar eller böter finns inget att sänka.
export const LAGST_UNDER_MINIMUM_MANADER = 0.5;

export function minstaStraffvarde(skala, underMinimum) {
  return underMinimum ? Math.min(LAGST_UNDER_MINIMUM_MANADER, skala.min_manader) : skala.min_manader;
}

// Sparade brott från en tidigare version av appen kan ha en brottstyp som inte finns längre
// eller ett straffvärde utanför dagens skala. Okända typer sorteras bort, värden begränsas.
export function giltigaBrott(brott, straffskalor) {
  return brott
    .filter((b) => b && Number.isFinite(b.manader) && skalaFor(straffskalor, b.typId))
    .map((b) => {
      const skala = skalaForBrott(straffskalor, b);
      return { ...b, manader: Math.min(skala.max_manader, Math.max(minstaStraffvarde(skala, b.underMinimum), b.manader)) };
    });
}

// 26 kap. 2 § BrB i lydelsen före 1 aug 2026: svåraste maxstraffet + 1, 2 eller 4 år.
function aldreTak(maxManader) {
  if (maxManader < 48) return maxManader + 12;
  if (maxManader < 96) return maxManader + 24;
  return maxManader + 48;
}

// För text som läggs in med innerHTML, både som innehåll och i attribut som title="...".
export function escapaHtml(text) {
  const tecken = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text ?? "").replace(/[&<>"']/g, (t) => tecken[t]);
}

export function sokBrottstyper(straffskalor, text) {
  const sok = text.trim().toLowerCase();
  return straffskalor.filter((s) => s.namn.toLowerCase().includes(sok));
}

// Brottstypen som texten entydigt pekar ut, annars null. Exakt namn går före delträffar:
// "Rån" ska välja rån även om "Grovt rån" också matchar.
export function entydigBrottstyp(straffskalor, text) {
  const traffar = sokBrottstyper(straffskalor, text);
  const exakt = traffar.find((s) => s.namn.toLowerCase() === text.trim().toLowerCase());
  return exakt ?? (traffar.length === 1 ? traffar[0] : null);
}

// 26 kap. 2 § fjärde stycket BrB (SFS 2026:1318): har mer än ett av brotten 12 års maxstraff
// får det dömas till livstid. Före 1 aug 2026 fanns inget brott med 12 års maxstraff, så äldre
// brott räknas inte (prop. 2025/26:218 s. 172-173). Den som var under 18 år vid brottet kan
// inte få mer än 18 år (29 kap. 7 § andra stycket BrB).
export const LIVSTID_MAXSTRAFF_MANADER = 144;

export function livstidMojligt(brott, straffskalor, alderVidBrott = null) {
  if (alderVidBrott != null && alderVidBrott < 18) return false;
  return brott.filter((b) => !b.foreReform
    && skalaForBrott(straffskalor, b).max_manader >= LIVSTID_MAXSTRAFF_MANADER).length > 1;
}

export function sorteradeBrott(brott) {
  return [...brott].sort((a, b) => b.manader - a.manader);
}

// SOU 2023:1 (s. 130) dokumenterar detta som redan etablerad domstolspraxis, inte ett
// framtida förslag: är det svåraste brottets straffvärde högst 1 år 6 månader läggs
// hälften av varje ytterligare brotts straffvärde till, annars en tredjedel - en fast
// andel per brott, till skillnad från halveringsmodellens avtagande andel per position.
export const ANDELSMODELL_TROSKEL_MANADER = 18; // 1 år 6 månader
export const ANDELSMODELL_ANDEL_UNDER_TROSKEL = 0.5;
export const ANDELSMODELL_ANDEL_OVER_TROSKEL = 1 / 3;

// Halveringsmodellens vikt i procent för brottet på plats i (0 = svåraste). `manuell` är
// användarens egen vikt, null/undefined betyder automatisk halvering. Golvet gäller båda.
export function viktProcent(i, manuell, golvProcent) {
  return Math.min(100, Math.max(golvForPlats(i, golvProcent), manuell ?? Math.pow(0.5, i) * 100));
}

// Med samma golv för alla brott växer summan utan gräns i långa serier: 100 förfalskningar à
// 3 månader gav drygt 5 år, HD stannade vid 1 år 6 månader (NJA 2018 s. 378). Därför räknas
// brotten efter de 25 svåraste nästan inte alls. Gränsen är vald efter fyra domar, se README.
export const LANG_SERIE_ANTAL = 25;
export const LANG_SERIE_GOLV_PROCENT = 2;

export function golvForPlats(i, golvProcent) {
  return i < LANG_SERIE_ANTAL ? golvProcent : Math.min(golvProcent, LANG_SERIE_GOLV_PROCENT);
}

// Hur mycket domstolens samlade straffvärde brukar skilja sig från halveringsmodellens.
// Med de här andelarna hamnar 48 av 53 jämförda beräkningar i domar inom spannet, se README.
const SPANN_ANDEL_FA_BROTT = 0.15; // 2-3 brott
const SPANN_ANDEL_FLERA_BROTT = 0.2; // 4 eller fler

// Troligt spann i månader, avrundat till halva månader under ett år och annars hela. Det är
// aldrig lägre än det svåraste brottets straffvärde eller högre än summan av alla. Null när
// det inte finns något att visa: ett brott, andelsmodellen (inte prövad) eller inget utrymme.
export function troligtSpann({ sorterade, halveringssumma, renKumulation, golvManader, takManader, modell }) {
  if (sorterade.length < 2 || modell !== "halvering") return null;
  const andel = sorterade.length <= 3 ? SPANN_ANDEL_FA_BROTT : SPANN_ANDEL_FLERA_BROTT;
  const avrunda = (m) => (m < 12 ? Math.round(m * 2) / 2 : Math.round(m));
  const lagst = Math.max(golvManader, sorterade[0].manader);
  const hogst = Math.min(takManader, renKumulation);
  const inom = (m) => Math.max(lagst, Math.min(hogst, avrunda(m)));
  const min = inom(halveringssumma * (1 - andel));
  const max = inom(halveringssumma * (1 + andel));
  return min < max ? { min, max } : null;
}

function viktaBrott(sorterade, { modell, vikter, golvProcent }) {
  if (modell === "andelsmodell") {
    const svarasteManader = sorterade.length > 0 ? sorterade[0].manader : 0;
    const andel = svarasteManader <= ANDELSMODELL_TROSKEL_MANADER
      ? ANDELSMODELL_ANDEL_UNDER_TROSKEL
      : ANDELSMODELL_ANDEL_OVER_TROSKEL;
    return sorterade.map((b, i) => {
      const vikt = i === 0 ? 1 : andel;
      return { ...b, vikt, viktatVarde: b.manader * vikt };
    });
  }
  return sorterade.map((b, i) => {
    const vikt = viktProcent(i, vikter[i], golvProcent) / 100;
    return { ...b, vikt, viktatVarde: b.manader * vikt };
  });
}

// 29 kap. 7 § BrB, lydelse efter SFS 2026:1528 (i kraft 10 sep 2026 - se prop. 2025/26:293):
// ungdomsreduktionen gäller numera bara den som begått brottet innan hen fyllt 18 år, INTE
// längre upp till 21 år som tidigare. Ungdomsreduktionen för myndiga (18-20 år) är helt
// avskaffad - Lagrådet hade ingen invändning mot just den delen av reformen.
//
// Före reformen löd paragrafen "ska ... beaktas SÄRSKILT"; nu lyder den "ska ... beaktas i
// SKÄLIG OMFATTNING" - en språklig ändring som enligt författningskommentaren till
// lagrådsremissen är avsedd att ge en AVSEVÄRT MINDRE reduktion än den gamla, väletablerade
// skalan (som byggde på NJA 2000 s. 421 och users omkring en femtedel/fjärdedel/tredjedel
// för 15-17-åringar). Skalan nedan följer författningskommentarens egna angivna kvotdelar
// för 15-17 år - men eftersom lagen bara varit i kraft i några dagar (10 sep 2026) finns
// ÄNNU INGEN fastställd domstolspraxis som bekräftar dessa exakta tal; det enskilda fallets
// omständigheter kan alltid motivera avvikelse uppåt eller nedåt, mer än tidigare.
//
// 14 år: straffbart bara för brott med minst 4 års fängelse i skalan, begångna från den
// 10 sep 2026 (1 kap. 6 § andra stycket BrB, gäller i fem år) - se straffbarVidAlder().
export const UNGDOMSREDUKTION_TABELL = [
  { alder: 14, fraktion: 1 / 5 },
  { alder: 15, fraktion: 2 / 5 },
  { alder: 16, fraktion: 3 / 5 },
  { alder: 17, fraktion: 4 / 5 },
];

// Praxis för brott begångna före den 10 sep 2026 (NJA 2000 s. 421, NJA 2025 s. 233; återges i
// prop. 2025/26:293). De nya, strängare reglerna får inte tillämpas på dem (2 kap. 10 § RF,
// 5 § BrP), så brottsdatumet avgör vilken tabell som gäller.
export const UNGDOMSREDUKTION_TABELL_ALDRE = [
  { alder: 15, fraktion: 1 / 5 },
  { alder: 16, fraktion: 1 / 4 },
  { alder: 17, fraktion: 1 / 3 },
  { alder: 18, fraktion: 1 / 2 },
  { alder: 19, fraktion: 2 / 3 },
  { alder: 20, fraktion: 4 / 5 },
];

export function ungdomsfraktion(alderVidBrott, { aldreRegler = false } = {}) {
  if (alderVidBrott == null) return 1;
  const tabell = aldreRegler ? UNGDOMSREDUKTION_TABELL_ALDRE : UNGDOMSREDUKTION_TABELL;
  const rad = tabell.find((r) => r.alder === Math.floor(alderVidBrott));
  return rad ? rad.fraktion : 1;
}

export function harAldreUngdomsregler(brott) {
  return Boolean(brott.foreReform || brott.foreUngdomsreform);
}

// 29 kap. 7 § tredje stycket BrB i lydelsen 2 jan 2022 - 9 sep 2026 (SFS 2021:1103): ingen
// reduktion för 18-20-åringar vid brott med minst 1 års fängelse i skalan eller i straffvärde.
export function undantagetFranAldreReduktion(alderVidBrott, brott, straffskalor) {
  return alderVidBrott >= 18 && alderVidBrott < 21 && harAldreUngdomsregler(brott)
    && (skalaForBrott(straffskalor, brott).min_manader >= 12 || brott.manader >= 12);
}

export function ungdomsfraktionForBrott(alderVidBrott, brott, straffskalor) {
  if (undantagetFranAldreReduktion(alderVidBrott, brott, straffskalor)) return 1;
  return ungdomsfraktion(alderVidBrott, { aldreRegler: harAldreUngdomsregler(brott) });
}

const LAGSTA_MINIMUM_FOR_14_ARING = 48; // 4 år

// 1 kap. 6 § BrB: 15 år är huvudregeln, 14 år gäller för de allvarligaste brotten.
export function straffbarVidAlder(alderVidBrott, brott, straffskalor) {
  if (alderVidBrott == null || alderVidBrott >= 15) return true;
  if (alderVidBrott < 14 || harAldreUngdomsregler(brott)) return false;
  return skalaForBrott(straffskalor, brott).min_manader >= LAGSTA_MINIMUM_FOR_14_ARING;
}

export function berakna({ brott, vikter, golvProcent, straffskalor, takAllmantManader, allmantGolvManader, modell = "halvering", alderVidBrott = null }) {
  const sorterade = sorteradeBrott(brott);
  const viktade = viktaBrott(sorterade, { modell, vikter, golvProcent });

  const renKumulation = sorterade.reduce((sum, b) => sum + b.manader, 0);
  const halveringssumma = viktade.reduce((sum, b) => sum + b.viktatVarde, 0);

  let golvManader = allmantGolvManader;
  let takManader = takAllmantManader;
  let svarasteTyp = null;
  let takRegel = 'ny';

  if (sorterade.length > 0) {
    const typerMedd = sorterade.map((b) => skalaForBrott(straffskalor, b));
    svarasteTyp = typerMedd.reduce((max, s) => (s.max_manader > max.max_manader ? s : max), typerMedd[0]);
    // Ett brott med straffvärde under minimistraffet kan stanna vid böter och höjer inte golvet.
    const minimum = typerMedd.map((s, i) => (sorterade[i].underMinimum ? 0 : s.min_manader));
    const summaMax = typerMedd.reduce((sum, s) => sum + s.max_manader, 0);
    // 26 kap. 2 § BrB, lydelse efter SFS 2026:1318 (i kraft 1 aug 2026): taket är det
    // högsta maximistraffet bland brotten, dubblerat - men aldrig mer än summan av
    // maximistraffen eller 18 år. För brott begångna före ikraftträdandet gäller den äldre
    // stegvisa tilläggsregeln. Blandas äldre och nya brott styr brottet med högst
    // maximistraff, men dubbleringen av ett nytt brotts maxstraff används om den ger ett
    // längre straff (övergångsbestämmelserna p. 2-3 till SFS 2026:1318).
    const hogstaNya = Math.max(0, ...typerMedd.filter((_, i) => !sorterade[i].foreReform).map((s) => s.max_manader));
    let tak = hogstaNya * 2;
    if (hogstaNya < svarasteTyp.max_manader && aldreTak(svarasteTyp.max_manader) >= tak) {
      tak = aldreTak(svarasteTyp.max_manader);
      takRegel = 'aldre';
    }
    takManader = Math.min(summaMax, tak, takAllmantManader);
    if (sorterade.every((b) => b.foreReform)) {
      takRegel = 'aldre';
      // Äldre golv: 14 dagar, och det svåraste av de lägsta straffen får inte underskridas.
      golvManader = Math.max(0.5, ...minimum);
    }
    // Golvet gäller fängelse. Kan alla brott ge böter kan straffet stanna vid böter,
    // och då ska ett lågt straffvärde inte höjas till en månads fängelse.
    if (minimum.every((m) => m === 0)) golvManader = 0;
  }

  const justeratResultat = sorterade.length > 0
    ? Math.min(takManader, Math.max(golvManader, halveringssumma))
    : 0;

  const mangdrabattManader = renKumulation - justeratResultat;
  const mangdrabattProcent = renKumulation > 0 ? (mangdrabattManader / renKumulation) * 100 : 0;

  // Ungdomsreduktionen (29 kap. 7 § BrB) tillämpas i ett sista steg, på det redan
  // tak/golv-justerade resultatet - inte på de enskilda brottens straffvärden var för sig.
  // Gäller olika kvoter för olika brott (t.ex. brott på båda sidor om den 10 sep 2026) finns
  // ingen given formel för helheten. Då anges ett spann mellan den lägsta och högsta kvoten.
  const fraktioner = sorterade.length > 0
    ? sorterade.map((b) => ungdomsfraktionForBrott(alderVidBrott, b, straffskalor))
    : [ungdomsfraktion(alderVidBrott)];
  const ungdomsfraktionMin = Math.min(...fraktioner);
  const ungdomsfraktionMax = Math.max(...fraktioner);
  const straffmatningsvardeMin = justeratResultat * ungdomsfraktionMin;
  const straffmatningsvarde = justeratResultat * ungdomsfraktionMax;
  const ejStraffbara = sorterade.filter((b) => !straffbarVidAlder(alderVidBrott, b, straffskalor));

  return {
    sorterade, viktade, renKumulation, halveringssumma,
    golvManader, takManader, takRegel, svarasteTyp, justeratResultat,
    spann: troligtSpann({ sorterade, halveringssumma, renKumulation, golvManader, takManader, modell }),
    mangdrabattManader, mangdrabattProcent, modell,
    alderVidBrott, ungdomsfraktion: ungdomsfraktionMax, ungdomsfraktionMin, straffmatningsvarde, straffmatningsvardeMin, ejStraffbara,
    livstidMojligt: livstidMojligt(sorterade, straffskalor, alderVidBrott),
  };
}

// Mängdrabatten i resultatpanelen visas som "a) minus c)" (ren kumulation minus det
// tak/golv-justerade resultatet). Om den siffran räknas ut från de OAVRUNDADE värdena
// stämmer den inte alltid överens med vad man får om man själv drar av de AVRUNDADE
// talen som faktiskt visas för a) och c) - t.ex. kan 4,5 (a) och 3,8 (c, avrundat från
// 3,75) se ut att ge 0,7 i mängdrabatt för den som räknar efter, trots att den exakta
// modellen ger 0,75 → avrundat 0,8. Den här funktionen räknar därför ut mängdrabatten
// från samma avrundade tal som visas, så att siffrorna alltid går ihop för den som
// kontrollräknar.
export function avrundaMangdrabatt(renKumulation, justeratResultat) {
  const renKumulationAvrundad = Math.round(renKumulation * 10) / 10;
  const justeratResultatAvrundat = Math.round(justeratResultat * 10) / 10;
  const mangdrabattManader = Math.round((renKumulationAvrundad - justeratResultatAvrundat) * 10) / 10;
  const mangdrabattProcent = renKumulationAvrundad > 0 ? (mangdrabattManader / renKumulationAvrundad) * 100 : 0;
  return { renKumulationAvrundad, justeratResultatAvrundat, mangdrabattManader, mangdrabattProcent };
}

// Räknar, per straffskala, hur många referensdomar (kategori A) som täcker den - och hur
// många av dem som faktiskt är flerfaldighetsexempel snarare än gränsdragningsmål/enstaka
// brott - samt hur många förklarande källor (kategori B: doktrin/förarbeten) som är
// specifikt knutna till brottstypen. Källor utan brottstyper (t.ex. de som bara förklarar
// asperationsprincipens allmänna mekanik) räknas medvetet INTE hit - annars skulle varje
// brottstyp trivialt se "täckt" ut även när inget brottsspecifikt skrivits om den. Används
// för att synliggöra var det saknas prejudikat/doktrin, i stället för att bara upptäcka
// luckor av en slump när någon råkar leta efter en viss brottstyp.
export function analyseraTackning(referensdomar, straffskalor, forklarandeKallor = []) {
  const perTyp = new Map();
  for (const s of straffskalor) {
    perTyp.set(s.id, {
      id: s.id, namn: s.namn, familj: s.familj,
      totalt: 0, flerfaldighet: 0, gransdragning: 0, doktrin: 0,
    });
  }
  for (const dom of referensdomar) {
    for (const typId of dom.brottstyper || []) {
      const rad = perTyp.get(typId);
      if (!rad) continue; // okänt id - fångas separat av dataintegritetstesterna
      rad.totalt += 1;
      if (dom.flerfaldighetsexempel) rad.flerfaldighet += 1;
      else rad.gransdragning += 1;
    }
  }
  for (const kalla of forklarandeKallor) {
    for (const typId of kalla.brottstyper || []) {
      const rad = perTyp.get(typId);
      if (!rad) continue;
      rad.doktrin += 1;
    }
  }
  return [...perTyp.values()];
}

// svarasteTypId (valfri): domar om det svåraste brottet får ett extra poäng, eftersom det brottet
// räknas fullt ut och därför betyder mest för resultatet.
export function relevansPoang(ref, valdaTyper, svarasteTypId) {
  const brottstyper = ref.brottstyper || [];
  if (brottstyper.length === 0 || valdaTyper.size === 0) return 0;
  const matchade = brottstyper.filter((t) => valdaTyper.has(t));
  if (matchade.length === 0) return 0;
  // Fler matchande typer väger tyngst; en dom där ALLA dess brottstyper matchar
  // (t.ex. en renodlad grov stöld-dom när bara grov stöld är ifyllt) rankas före
  // en dom som bara delvis matchar. Ett litet tillägg ser till att faktiska
  // flerfaldighetsexempel (verkliga avgöranden om flera brott) rankas före
  // gränsdragningsmål/enstaka brott med samma brottstypsträff.
  return matchade.length + matchade.length / brottstyper.length + (ref.flerfaldighetsexempel ? 0.4 : 0)
    + (matchade.includes(svarasteTypId) ? 1 : 0);
}
