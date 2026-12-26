// Sätter ihop ett utkast till yttrande eller plädering av de valda argumenten, uppgifterna ur
// filerna och resultatet i kalkylatorn. Ren funktion utan DOM-anrop (testas i dokument.test.js).

import { escapaHtml as esc, skalaFor, relevansPoang } from './calc.js';
import { manaderText, brottenText, uppraknat, domHtml, HARDA_MELLANSLAG } from './pm.js';
import { ARGUMENT, RUBRICERING, INVANDNINGAR, GRUPPER } from './argument.js';
import { hittaSignal } from './analys.js';

const fyll = (text) => `<mark>[${esc(text)}]</mark>`;
const stycke = (html) => `<p class="pm-stycke">${html}</p>`;
const kalla = (t) => `(${esc(t.fil)}${t.sida ? `, s. ${t.sida}` : ''})`;
const citat = (t) => `”${esc(t.citat)}” ${kalla(t)}`;
const datumText = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' });

// Det argumenten behöver veta om fallet. Kalkylatorn går före det som hittats i filerna.
export function byggKontext({ res, fakta, installning = '', idag = new Date() }) {
  const iKalkylatorn = res.sorterade.map((b) => b.typId);
  const iFilerna = fakta.atalspunkter.length > 0 ? fakta.atalspunkter.map((p) => p.typId) : fakta.brott.slice(0, 5).map((b) => b.typId);
  const typer = iKalkylatorn.length > 0 ? iKalkylatorn : iFilerna;
  const alder = res.alderVidBrott ?? fakta.alder;
  return {
    typer: new Set(typer),
    antalBrott: iKalkylatorn.length || fakta.atalspunkter.length,
    alder,
    ungdomsreduktion: alder != null && (alder < 18 || (iKalkylatorn.length > 0 && res.ungdomsfraktionMin < 1)),
    arSedanBrott: fakta.forstaDatum ? Math.floor((idag - new Date(fakta.forstaDatum)) / (365.25 * 24 * 3600 * 1000)) : 0,
    forstaDatum: fakta.forstaDatum,
    installning,
    andelsmodell: res.modell === 'andelsmodell',
  };
}

// Alla argument som kan passa, med träffar ur filerna. foreslagen = förvalt i listan.
export function foreslaArgument(filer, ctx) {
  return ARGUMENT.filter((a) => a.kraver?.(ctx) ?? true)
    .filter((a) => a.id !== 'rubricering' || a.auto(ctx))
    .filter((a) => a.id !== 'ungdom' || ctx.ungdomsreduktion)
    .map((a) => {
      const traffar = a.signaler ? hittaSignal(filer, a) : [];
      // Den som erkänner ska inte få ett färdigt resonemang om bristande bevisning.
      const passar = !(a.id === 'bevis' && ctx.installning === 'erkanner');
      return { ...a, traffar, foreslagen: passar && (traffar.length > 0 || Boolean(a.auto?.(ctx))) };
    });
}

export function hittaInvandningar(filer) {
  return INVANDNINGAR.map((i) => ({ ...i, traffar: hittaSignal(filer, i, 1) })).filter((i) => i.traffar.length > 0);
}

function domarFor(a, ctx) {
  if (a.id === 'rubricering') return RUBRICERING.filter((r) => r.typer.some((t) => ctx.typer.has(t))).map((r) => [r.id, r.text]);
  return a.domar.filter(([, , typer, villkor]) => (!typer || typer.some((t) => ctx.typer.has(t))) && (villkor?.(ctx) ?? true));
}

function raknaText(a, res, straffskalor) {
  if (res.sorterade.length === 0) return '';
  if (a.id === 'mangdrabatt' && res.sorterade.length > 1) {
    const delar = res.sorterade.map((b) => `${manaderText(b.manader)} för ${esc(skalaFor(straffskalor, b.typId).namn.toLowerCase())}`);
    return stycke(`Straffvärdena är ${uppraknat(delar)}. Hopräknade blir de ${manaderText(res.renKumulation)}. ${res.modell === 'andelsmodell'
      ? `Räknas det svåraste brottet fullt ut och ${res.viktade[1].vikt === 0.5 ? 'hälften' : 'en tredjedel'} av vart och ett av de övriga` : 'Med minskande tillägg'}
      blir det samlade straffvärdet <strong>${manaderText(res.justeratResultat)}</strong>.`);
  }
  if (a.id === 'ungdom' && res.ungdomsfraktionMin < 1 && res.ejStraffbara.length === 0) {
    const [min, max] = [res.straffmatningsvardeMin, res.straffmatningsvarde].map(manaderText);
    return stycke(`Den tilltalade var ${res.alderVidBrott} år vid brottet. Straffvärdet ${manaderText(res.justeratResultat)} motsvarar
      då ungefär <strong>${min === max ? max : `${min} till ${max}`}</strong>. Kvoterna är riktmärken från praxis och förarbeten, inte lagtext.`);
  }
  return '';
}

function yrkanden({ val, argument, ctx, res, straffskalor }) {
  const har = (y) => argument.some((a) => a.yrkande === y);
  const klient = val.klient ? esc(val.klient) : 'Den tilltalade';
  const ut = [{
    fornekar: `${klient} förnekar brott och yrkar att åtalet ogillas.`,
    erkanner: `${klient} erkänner gärningarna.`,
    delvis: `${klient} erkänner en del av gärningarna: ${fyll('Ange vilka åtalspunkter som erkänns och vilka som förnekas.')}`,
  }[val.installning] ?? fyll('Ange om den tilltalade erkänner eller förnekar.')];
  if (har('rubricering')) {
    const byten = new Map(RUBRICERING.flatMap((r) => r.typer.filter((t) => ctx.typer.has(t))
      .map((t) => [skalaFor(straffskalor, t).namn.toLowerCase(), r.till])));
    const delar = [...byten].map(([fran, till], i) => (i === 0 ? `${fran} i stället bedömas som ${till}` : `${fran} som ${till}`));
    // Komma före "och", annars kan "ringa stöld och rån som grov stöld" läsas fel.
    ut.push(`Vid en fällande dom ska ${delar.length < 2 ? delar.join('') : `${delar.slice(0, -1).join(', ')}, och ${delar.at(-1)}`}. ${fyll('Stryk det som inte stämmer.')}`);
  }
  if (res.sorterade.length > 0) ut.push(`Straffvärdet ska inte i något fall bedömas högre än ${manaderText(res.justeratResultat)}.`);
  else if (har('straffvarde')) ut.push(`Straffvärdet ska inte i något fall bedömas högre än ${fyll('antal månader')}.`);
  const under = [...new Set(res.sorterade.filter((b) => b.underMinimum).map((b) => esc(skalaFor(straffskalor, b.typId).namn.toLowerCase())))];
  if (under.length > 0) {
    ut.push(`Straffet för ${uppraknat(under)} ska bestämmas under straffskalans minimum. ${fyll('Ange skälet: försök, förberedelse, medhjälp i mindre mån (23 kap. BrB) eller förmildrande omständigheter (29 kap. 3 § BrB).')}`);
  }
  if (har('straffmatning')) ut.push('Straffet ska sättas lägre än straffvärdet av de skäl som anges nedan.');
  const pafoljder = [har('villkorlig') && 'villkorlig dom, gärna med samhällstjänst', har('skyddstillsyn') && 'skyddstillsyn med behandling'].filter(Boolean);
  if (pafoljder.length > 0) ut.push(`Påföljden ska bestämmas till ${pafoljder.join(', eller ')}.`);
  return ut.map(stycke).join('');
}

// argument: de valda, från foreslaArgument(). kallor: Map id -> { namn, url }.
export function byggUtkast({ val, fakta, ctx, argument, invandningar, res, straffskalor, referensdomar, kallor, datum }) {
  const citerade = new Set();
  const dom = ([id, text]) => {
    citerade.add(id);
    const k = kallor.get(id);
    return stycke(`<strong>${esc(k?.namn ?? id)}.</strong> ${esc(text)} <small>${esc(k?.url ?? '')}</small>`);
  };
  const argumentHtml = (a) => {
    const text = typeof a.text === 'function' ? a.text(ctx) : a.text;
    const tid = a.id === 'tid' && ctx.arSedanBrott >= 2
      ? `Den första gärningen ska ha begåtts den ${datumText(ctx.forstaDatum)}, alltså för mer än ${ctx.arSedanBrott} år sedan. ` : '';
    const ur = a.traffar.length > 0 ? `I handlingarna står: ${a.traffar.map(citat).join(' och ')}. ` : '';
    return `<h3>${esc(a.rubrik)}</h3>
      ${tid || ur || a.fakta ? stycke(`${tid}${ur}${a.fakta ? fyll(a.fakta) : ''}`) : ''}
      ${stycke(`${esc(text)}${a.lagrum ? ` Lagrum: ${esc(a.lagrum)}.` : ''}`)}
      ${raknaText(a, res, straffskalor)}
      ${domarFor(a, ctx).map(dom).join('')}`;
  };
  const grunder = GRUPPER.map((namn, i) => {
    const valda = argument.filter((a) => a.grupp === i);
    return valda.length > 0 ? `<h2>${namn}</h2>${valda.map(argumentHtml).join('')}` : '';
  }).join('');

  const jamforbara = referensdomar
    .map((r) => ({ r, poang: relevansPoang(r, ctx.typer) }))
    .filter(({ r, poang }) => poang > 0 && !citerade.has(r.id))
    .sort((a, b) => b.poang - a.poang).slice(0, 5).map(({ r }) => r);

  const punkter = fakta.atalspunkter.slice(0, 20);
  const bakgrund = punkter.length > 0
    ? punkter.map((p) => stycke(`<strong>${esc(p.rubrik[0].toUpperCase() + p.rubrik.slice(1))}${p.datum ? `, den ${datumText(p.datum)}` : ''}.</strong>
        ${p.text ? `Enligt åklagaren: ${citat({ ...p, citat: p.text })}` : kalla(p)}`)).join('')
    : stycke(fyll('Beskriv kort vad åtalet gäller och vad som har hänt.'));

  const sakenText = res.sorterade.length > 0 ? brottenText(res.sorterade, straffskalor)
    : ctx.typer.size > 0 ? uppraknat([...ctx.typer].map((t) => skalaFor(straffskalor, t).namn.toLowerCase())) : '';
  const saken = sakenText && sakenText[0].toUpperCase() + sakenText.slice(1);
  const falt = (v) => (v ? esc(v) : fyll('fyll i'));

  const html = `
    <p class="pm-utkastrad">${fyll('Utkast. Granska, komplettera och skriv om innan det används.')}</p>
    <h1>${val.typ === 'pladering' ? 'Plädering' : 'Yttrande'}</h1>
    <dl class="pm-uppgifter">
      <dt>Mål nr:</dt><dd>${falt(val.malnr)}</dd>
      <dt>Domstol:</dt><dd>${falt(val.domstol)}</dd>
      <dt>Tilltalad:</dt><dd>${falt(val.klient)}</dd>
      <dt>Motpart:</dt><dd>Åklagaren</dd>
      <dt>Saken:</dt><dd>${falt(saken)}</dd>
      <dt>Datum:</dt><dd>${esc(datum)}</dd>
    </dl>
    <hr>
    <h2>Inställning och yrkanden</h2>
    ${yrkanden({ val, argument, ctx, res, straffskalor })}
    <h2>Bakgrund</h2>
    ${bakgrund}
    ${grunder}
    <h2>Avslutning</h2>
    ${stycke(`${val.klient ? esc(val.klient) : 'Den tilltalade'} vidhåller sin inställning och begär att rätten dömer i enlighet med yrkandena ovan.`)}
    <div class="pm-underskrift"><span>Ort och datum</span><span>Namn</span></div>

    <h1 class="pm-nysida">Arbetsblad</h1>
    <p>${fyll('Bara för dig. Ta bort den här delen innan dokumentet lämnas in.')}</p>
    <h2>Invändningar att räkna med</h2>
    ${invandningar.map((i) => stycke(`<strong>${esc(i.rubrik)}</strong> (${esc(i.lagrum)}). I handlingarna står: ${i.traffar.map(citat).join(' ')}. ${esc(i.svar)}`)).join('')}
    ${argument.map((a) => stycke(`<strong>${esc(a.rubrik)}.</strong> ${esc(a.mot)}`)).join('')}
    ${jamforbara.length > 0 ? `<h2>Fler domar om samma brott</h2><p>De kan tala både för och emot den tilltalade.</p>${jamforbara.map(domHtml).join('')}` : ''}
    <h2>Kontrollera</h2>
    ${stycke('Att citaten gäller din klient och inte någon annan i målet. Texten är hämtad automatiskt.')}
    ${stycke('Att varje dom stöder argumentet. Läs den i original innan du åberopar den.')}
    ${stycke('Vilken lag som gällde när brottet begicks. Straffskalor och straffmätningsregler ändrades flera gånger under 2026.')}
    ${stycke('Att alla gula fält är ifyllda eller borttagna.')}`;
  return HARDA_MELLANSLAG(html).replace(/ s\. (?=\d)/g, ' s.\u00a0');
}
