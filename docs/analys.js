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

// ---- Den tilltalade ----

const NAMN = '\\p{Lu}[\\p{L}-]+,?(?:[ \\t]+\\p{Lu}[\\p{L}-]+){1,3}';
const PNR = '(?<!\\d)((?:19|20)?\\d{6})[-+]\\d{4}(?!\\d)';
const PNR_ORD = '(?:(?:[Pp]ersonnummer|PERSONNUMMER|[Pp]ersonnr|[Pp]ers\\.?\\s?nr|[Pp]nr|[Ff]ödd)\\.?\\s*:?\\s*)?';
const TILLTALAD = '(?:[Tt]illtalad[es]?|TILLTALAD[ES]?|[Mm]isstänkt[aes]?|MISSTÄNKT[AES]?)';
// "Tilltalad 1:" eller "Misstänkt (Efternamn och förnamn)".
const EFTER_ROLL = '[ \\t]*(?:\\d{1,2}(?!\\d))?[ \\t]*(?:\\([^)]{1,60}\\))?[ \\t]*:?\\s*';
const ANNAN_ROLL = /målsägande|vittne|försvarare|advokat|ombud|åklagare|biträde|vårdnadshavare|förhörsledare|anmälare/i;
const INTE_NAMN = /^(?:polis|enhet|brott|förhör|målsäg|vittn|försvar|advokat|åklag|person(?!\p{L})|misstänkt|tilltalad|roll$|adress|telefon|diarie|datum|stöld|rån|häleri|region|tingsrätt|handlägg)/iu;

const namndelar = (namn) => namn.toUpperCase().split(/[,\s]+/).filter(Boolean);
const sammaPerson = (a, b) => {
  const [kort, lang] = [namndelar(a), namndelar(b)].sort((x, y) => x.length - y.length);
  return kort.length > 0 && kort.every((d) => lang.includes(d));
};

// Alla tilltalade och misstänkta: [{ namn, pnr }]. Personnumret måste stå direkt efter personens
// namn, och namnet direkt efter ordet tilltalad eller misstänkt. Annars kan det vara någon annans.
export function hittaTilltalade(text) {
  const ut = [];
  const laggTill = (namn, pnr = null) => {
    if (namndelar(namn).some((d) => INTE_NAMN.test(d))) return;
    const finns = ut.find((p) => sammaPerson(p.namn, namn));
    if (finns) finns.pnr ??= pnr;
    else ut.push({ namn, pnr });
  };
  const putsa = (namn) => namn.replace(/\s+/g, ' ').trim();
  const efterNamn = `(?:[,;(]|\\s)*${PNR_ORD}${PNR}`;

  // Protokoll: "Hörd person ... Personnummer ... Den hörde är Misstänkt".
  for (const m of text.matchAll(new RegExp(`(${NAMN})${efterNamn}\\s*Den hörde är\\s*:?\\s*${TILLTALAD}(?!\\p{L})`, 'gu'))) laggTill(putsa(m[1]), m[2]);
  for (const m of text.matchAll(new RegExp(`(?<!\\p{L})${TILLTALAD}(?!\\p{L})${EFTER_ROLL}(${NAMN})${efterNamn}`, 'gu'))) {
    if (!/^\s*Den hörde är/i.test(text.slice(m.index + m[0].length))) laggTill(putsa(m[1]), m[2]);
  }
  // Rubriken "Tilltalade" följd av en rad per person.
  for (const m of text.matchAll(/^[ \t]*(?:tilltalade|misstänkta)(?: personer)?[ \t]*:?[ \t]*$/gimu)) {
    for (const rad of text.slice(m.index + m[0].length).replace(/^\s*\n/, '').split('\n')) {
      if (!rad.trim() || ANNAN_ROLL.test(rad)) break;
      const person = new RegExp(`^\\s*(?:\\d{1,2}[.)]?\\s+)?(${NAMN})[ \\t]*(?:[,;(]|[ \\t])*${PNR}`, 'u').exec(rad);
      if (person) laggTill(putsa(person[1]), person[2]);
    }
  }
  // Namn utan personnummer räknas också, så att det syns när de tilltalade är flera.
  for (const m of text.matchAll(new RegExp(`^[ \\t]*${TILLTALAD}${EFTER_ROLL}(${NAMN})`, 'gmu'))) laggTill(putsa(m[1]));
  if (ut.length === 0) {
    // "Tilltalad: 19900101-1234" utan namn.
    const m = new RegExp(`^[ \\t]*${TILLTALAD}${EFTER_ROLL}${PNR_ORD}${PNR}`, 'mu').exec(text);
    if (m) ut.push({ namn: '', pnr: m[1] });
  }
  return ut;
}

function alderVid(pnr, datum, idag) {
  if (!pnr || !datum) return null;
  const ar = pnr.length === 8 ? pnr.slice(0, 4) : (Number(pnr.slice(0, 2)) > Number(idag.slice(2, 4)) ? '19' : '20') + pnr.slice(0, 2);
  const alder = aldersAr(`${ar}-${pnr.slice(-4, -2)}-${pnr.slice(-2)}`, datum);
  return alder >= 10 && alder <= 100 ? alder : null;
}

// Är de tilltalade flera gäller ålder och första brottsdatum den som användaren har angett som
// klient. Går det inte att avgöra vem det är lämnas uppgifterna tomma.
export function forKlient(fakta, klient) {
  if (fakta.tilltalade.length < 2) return fakta;
  const traffar = klient ? fakta.tilltalade.filter((t) => sammaPerson(t.namn, klient)) : [];
  const vald = traffar.length === 1 ? traffar[0] : { alder: null, forstaDatum: null };
  return { ...fakta, alder: vald.alder, forstaDatum: vald.forstaDatum };
}

export function analysera(filer, straffskalor, idag = new Date().toISOString().slice(0, 10)) {
  const text = filer.flatMap((f) => f.sidor).join('\n');
  const atalspunkter = hittaAtalspunkter(filer, straffskalor);
  // Bara datum ur åtalspunkterna används: andra datum kan gälla förhör, beslut och liknande.
  const tidigast = (punkter) => punkter.map((p) => p.datum).filter((d) => d && d <= idag).sort()[0] ?? null;
  const personer = hittaTilltalade(text);
  // Med flera tilltalade räknas bara de åtalspunkter där personen nämns med ett namn som ingen annan har.
  const namnsI = (person) => {
    const egna = namndelar(person.namn).filter((d) => !personer.some((p) => p !== person && namndelar(p.namn).includes(d)));
    return (p) => egna.some((d) => new RegExp(`(?<!\\p{L})${d}S?(?!\\p{L})`, 'u').test(p.text.toUpperCase()));
  };
  const tilltalade = personer.map((person) => {
    const datum = tidigast(personer.length > 1 ? atalspunkter.filter(namnsI(person)) : atalspunkter);
    return { namn: person.namn, alder: alderVid(person.pnr, datum, idag), forstaDatum: datum };
  });
  const ensam = tilltalade.length === 1 ? tilltalade[0] : null;

  return {
    brott: hittaBrott(filer, straffskalor),
    atalspunkter,
    tilltalade,
    alder: ensam?.alder ?? null,
    forstaDatum: tidigast(atalspunkter),
    malnr: forsta(text, /mål(?:nr|\s*nr|nummer)?\s*[.:]*\s*((?:B|T)\s?\d{1,6}[-–]\d{2})(?!\d)/i),
    domstol: forsta(text, /(?<!\p{L})(\p{Lu}\p{Ll}+(?: \p{Lu}?\p{Ll}+)? (?:tingsrätt|hovrätt))(?!\p{L})/u),
    klient: ensam?.namn ?? '',
  };
}
