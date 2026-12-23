// Letar efter uppgifter i inlästa filer. Enkel textsökning utan AI: varje träff har ett
// ordagrant citat med fil och sida, så att användaren kan kontrollera den.

const ORDBORJAN = '(?<!\\p{L})';
const ORDSLUT = '(?:en|n|et|t|er|ar|na|arna|erna|erier|erierna|eriet)?s?(?!\\p{L})';
const MANADER = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];

// Sidtext med avstavningar ihopsatta och radbrytningar borttagna.
const lopande = (sida) => sida.replace(/(\p{L})-\s*\n\s*(?=\p{Ll})/gu, '$1').replace(/\s+/g, ' ').trim();

// En kort rad utan skiljetecken före en rad med stor bokstav är en rubrik, inte början på nästa mening.
const meningar = (sida) => sida.replace(/^([^\n]{1,50}[^\s.,:;–-])[ \t]*\n\s*(?=\p{Lu})/gmu, '$1\u0000')
  .split('\u0000').flatMap((del) => lopande(del).split(/(?<=[.!?])\s+(?=[\p{Lu}”"–-])/u))
  // Numret på nästa åtalspunkt hör inte till meningen före.
  .map((m) => m.replace(/(?<=[.!?])\s+\d{1,2}\.$/, ''));

// Rader som avslutar gärningsbeskrivningen. Det som kommer efter är inte åklagarens påstående.
const NYTT_AVSNITT = /^\s*(?:förhör|bevis|muntlig|skriftlig|särskil[dt]|yrkande|enskil|lagrum|övrig|handläggning|bilag|tvångsmedel|frihetsberöv|målsägande|personalia|protokoll|anmälan|polis|domstolens|utredning|förundersökning|promemoria|pm(?!\p{L}))/iu;

function kortaCitat(mening, index, max = 240) {
  if (mening.length <= max) return mening.trim();
  const start = Math.max(0, Math.min(index - 80, mening.length - max));
  const ut = mening.slice(start, start + max);
  return `${start > 0 ? '… ' : ''}${ut.replace(start > 0 ? /^\S*\s/ : /^$/, '').replace(/\s\S*$/, '')} …`;
}

// Första träffarna för en regel { signaler: RegExp, uteslut?: RegExp }, högst en per mening.
export function hittaSignal(filer, { signaler, uteslut }, max = 2) {
  const traffar = [];
  for (const fil of filer) {
    for (const [i, sida] of fil.sidor.entries()) {
      for (const mening of meningar(sida)) {
        const m = signaler.exec(mening);
        if (!m || uteslut?.test(mening)) continue;
        traffar.push({ citat: kortaCitat(mening, m.index), fil: fil.namn, sida: fil.sidor.length > 1 ? i + 1 : null });
        if (traffar.length === max) return traffar;
      }
    }
  }
  return traffar;
}

function brottsmonster(straffskalor) {
  const namn = straffskalor.filter((s) => !s.namn.includes(',')).map((s) => ({ typId: s.id, namn: s.namn.toLowerCase() }));
  namn.push({ typId: 'ringa_stold', namn: 'snatteri' });
  // Längsta namnet först, så att "grov stöld" inte räknas som "stöld".
  return namn.filter((n) => straffskalor.some((s) => s.id === n.typId))
    .sort((a, b) => b.namn.length - a.namn.length)
    .map((n) => ({ ...n, kalla: n.namn.replace(/(^| )grovt?(?= )/, '$1grov[at]?').split(' ').join('\\s+') }));
}

// Brottstyper som nämns, flest omnämnanden först.
export function hittaBrott(filer, straffskalor) {
  const antal = new Map();
  let text = filer.flatMap((f) => f.sidor.map(lopande)).join('\n');
  for (const { typId, kalla } of brottsmonster(straffskalor)) {
    text = text.replace(new RegExp(ORDBORJAN + kalla + ORDSLUT, 'giu'), () => {
      antal.set(typId, (antal.get(typId) || 0) + 1);
      return '#';
    });
  }
  return [...antal].map(([typId, n]) => ({ typId, antal: n })).sort((a, b) => b.antal - a.antal);
}

// Ger en funktion som känner igen en brottsrubrik: en rad som börjar med brottets namn och är
// numrerad eller i versaler.
export function rubriklasare(straffskalor) {
  const monster = brottsmonster(straffskalor).map(({ typId, kalla }) => ({
    typId, re: new RegExp(`^\\s*(?:(?:åtalspunkt\\s*)?(\\d{1,3})(?:\\.\\d{1,3})*[.):]?\\s+)?((?:försök till |medhjälp till )?${kalla})\\s*(?:$|[,(:;–-]|\\d{1,2} kap)`, 'iu'),
  }));
  return (rad) => {
    const traff = rad.length < 110 && monster.map((m) => ({ m, x: m.re.exec(rad) }))
      .find(({ x }) => x && (x[1] || x[2] === x[2].toUpperCase()));
    return traff ? { typId: traff.m.typId, rubrik: traff.x[2].toLowerCase() } : null;
  };
}

// Åtalspunkter: en brottsrubrik följd av gärningsbeskrivningen.
export function hittaAtalspunkter(filer, straffskalor) {
  const brottsrubrik = rubriklasare(straffskalor);
  const punkter = [];
  for (const fil of filer) {
    let aktuell = null;
    fil.sidor.forEach((sida, i) => {
      // Fortsätt bara över en sidbrytning när meningen inte är avslutad.
      if (/[.!?]\s*$/.test(aktuell?.text ?? '')) aktuell = null;
      for (const rad of sida.split('\n')) {
        const traff = brottsrubrik(rad);
        if (traff) {
          aktuell = { ...traff, fil: fil.namn, sida: fil.sidor.length > 1 ? i + 1 : null, text: '' };
          punkter.push(aktuell);
        } else if (rad.length < 80 && NYTT_AVSNITT.test(rad)) aktuell = null;
        else if (aktuell && aktuell.text.length < 900) aktuell.text += `${rad}\n`;
      }
    });
  }
  return punkter.map((p) => {
    const text = lopande(p.text).replace(/^gärning(?:en|sbeskrivning)?:?\s*/i, '');
    const slut = text.length <= 420 ? text.length : Math.max(text.lastIndexOf('. ', 420) + 1, 200);
    return { ...p, text: text.slice(0, slut).trim(), datum: hittaDatum(text)[0] ?? null };
  });
}

// Datum i texten som ÅÅÅÅ-MM-DD, i den ordning de står.
export function hittaDatum(text) {
  const re = new RegExp(`(?<!\\d)(?:((?:19|20)\\d{2})-(\\d{2})-(\\d{2})|(\\d{1,2})\\s+(${MANADER.join('|')})\\s+((?:19|20)\\d{2}))(?!\\d)`, 'gi');
  return [...text.matchAll(re)]
    .map((m) => (m[1] ? [m[1], m[2], m[3]] : [m[6], String(MANADER.indexOf(m[5].toLowerCase()) + 1).padStart(2, '0'), m[4].padStart(2, '0')]))
    .filter(([, m, d]) => m >= '01' && m <= '12' && d >= '01' && d <= '31')
    .map((d) => d.join('-'));
}

const forsta = (text, re) => re.exec(text)?.[1]?.replace(/\s+/g, ' ').trim() ?? '';

function aldersAr(fodd, datum) {
  return Number(datum.slice(0, 4)) - Number(fodd.slice(0, 4)) - (datum.slice(5) < fodd.slice(5) ? 1 : 0);
}

export function analysera(filer, straffskalor, idag = new Date().toISOString().slice(0, 10)) {
  const text = filer.flatMap((f) => f.sidor).join('\n');
  const atalspunkter = hittaAtalspunkter(filer, straffskalor);
  // Bara datum ur åtalspunkterna används: andra datum kan gälla förhör, beslut och liknande.
  const datum = atalspunkter.map((p) => p.datum).filter((d) => d && d <= idag).sort();

  // Personnumret ska stå nära ordet tilltalad eller misstänkt, annars kan det vara någon annans.
  const pnr = /(?:tilltalad|misstänkt)[\s\S]{0,120}?(?<!\d)((?:19|20)?\d{6})[-+]\d{4}(?!\d)/i.exec(text)?.[1];
  let alder = null;
  if (pnr && datum.length > 0) {
    const ar = pnr.length === 8 ? pnr.slice(0, 4) : (Number(pnr.slice(0, 2)) > Number(idag.slice(2, 4)) ? '19' : '20') + pnr.slice(0, 2);
    const ovrigt = pnr.slice(-4);
    const a = aldersAr(`${ar}-${ovrigt.slice(0, 2)}-${ovrigt.slice(2)}`, datum[0]);
    if (a >= 10 && a <= 100) alder = a;
  }

  return {
    brott: hittaBrott(filer, straffskalor),
    atalspunkter,
    alder,
    forstaDatum: datum[0] ?? null,
    malnr: forsta(text, /mål(?:nr|\s*nr|nummer)?\s*[.:]*\s*((?:B|T)\s?\d{1,6}[-–]\d{2})(?!\d)/i),
    domstol: forsta(text, /(?<!\p{L})(\p{Lu}\p{Ll}+(?: \p{Lu}?\p{Ll}+)? (?:tingsrätt|hovrätt))(?!\p{L})/u),
    klient: forsta(text, /(?:^|\n)\s*(?:Tilltalad|Misstänkt)\s*:?\s*(\p{Lu}[\p{L}-]+,?(?:[ \t]+\p{Lu}[\p{L}-]+){1,3})/u),
  };
}
