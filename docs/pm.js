// Bygger det PM som skrivs ut i stället för själva hemsidan (se @media print i style.css).
// Ren funktion utan DOM-anrop, så att innehållet kan testas i backend/test/pm.test.js.

import { escapaHtml as esc, formatManader, formatTal, skalaFor, avrundaMangdrabatt, golvForPlats, LANG_SERIE_ANTAL } from './calc.js';

const TALORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
const talord = (n) => TALORD[n] ?? String(n);

export const uppraknat = (delar) => (delar.length < 2 ? delar.join('') : `${delar.slice(0, -1).join(', ')} och ${delar.at(-1)}`);

// 25 -> "25 månader (2 år 1 månad)". Årtalet skrivs bara ut när det går jämnt upp i månader.
export function manaderText(m) {
  const manader = (n) => `${n} ${n === '1' ? 'månad' : 'månader'}`;
  const tal = formatTal(m);
  const hela = Number(tal.replace(',', '.'));
  if (hela < 12 || !Number.isInteger(hela)) return manader(tal);
  const rest = hela % 12;
  return `${manader(tal)} (${Math.floor(hela / 12)} år${rest ? ` ${manader(String(rest))}` : ''})`;
}

export function brottenText(sorterade, straffskalor) {
  const antalPerTyp = new Map();
  for (const b of sorterade) antalPerTyp.set(b.typId, (antalPerTyp.get(b.typId) || 0) + 1);
  return uppraknat([...antalPerTyp].map(([typId, antal]) => {
    const namn = skalaFor(straffskalor, typId).namn.toLowerCase();
    return antal === 1 ? namn : `${talord(antal)} fall av ${namn}`;
  }));
}

function begangetText(b) {
  if (b.foreReform) return 'före 1 aug 2026';
  return b.foreUngdomsreform ? '1 aug–9 sep 2026' : 'från 10 sep 2026';
}

function modellText({ modell, golvProcent, egnaVikter, antal }) {
  if (modell === 'andelsmodell') {
    return `Det svåraste brottet räknas fullt ut. Är dess straffvärde högst 1 år 6 månader läggs hälften av varje
      ytterligare brotts straffvärde till, annars en tredjedel. Modellen beskrivs som etablerad praxis i
      SOU 2023:1 s. 130.`;
  }
  return `Det svåraste brottet räknas fullt ut, det näst svåraste till hälften, nästa till en fjärdedel och så vidare,
    dock minst ${formatTal(golvProcent)} % per brott${antal > LANG_SERIE_ANTAL
      ? ` för de ${LANG_SERIE_ANTAL} svåraste och ${formatTal(golvForPlats(LANG_SERIE_ANTAL, golvProcent))} % för resten` : ''}. Det är en förenklad modell av asperationsprincipen och följer inte
    direkt av lag.${egnaVikter ? ' Andelen för ett eller flera brott har ändrats för hand i den här beräkningen.' : ''}`;
}

// Så att "2 år", "5 %" och "26 kap. 2 § BrB" inte delas mellan två rader.
export const HARDA_MELLANSLAG = (html) => html
  .replace(/(\d) (?=år|månad|mån|%|kap\.|§)/g, '$1\u00a0')
  .replace(/(kap\.|§) (?=\d|BrB)/g, '$1\u00a0');

const stycke = (html) => `<p class="pm-stycke">${html}</p>`;
const rad = (bokstav, text, varde, klass = '') =>
  `<tr${klass ? ` class="${klass}"` : ''}><td>${bokstav})</td><td>${text}</td><td class="pm-tal">${varde}</td></tr>`;

// Beskrivningarna i databasen har ibland en etikett eller en kommentar som bara hör hemma i
// kalkylatorn ("Gränsdragningsmål, INTE ett flerfaldighetsexempel: ...").
export function domText(text) {
  const utan = text
    .replace(/^[^.:]*\bINTE (?:ett |renodlade )?flerfaldighet[^:]*:\s*/, '')
    .replace(/^OLIKA BROTT - /, '')
    .replace(/[^.]*\bkalkylator(?:n|ns)?\b[^.]*\.\s*/g, '')
    .replace(/\bOBS: (\p{L})/gu, (_, b) => `Observera: ${b}`)
    .trim();
  return utan ? utan[0].toUpperCase() + utan.slice(1) : text;
}

export function domHtml(r) {
  const kallkritik = {
    manuell_fulltext: '',
    manuell_pressmeddelande: ' Uppgifterna bygger på domstolens pressmeddelande.',
    manuell_nyhetsartikel: ' Uppgifterna bygger på en nyhetsartikel, inte på själva domen.',
  }[r.verifieringsstatus] ?? ' Uppgifterna är maskinellt tolkade.';
  return `<div class="pm-stycke pm-dom">
    <p><strong>${esc(r.id)}</strong><br><em>${esc(r.domstol)}</em></p>
    <p>${esc(domText(r.brott_sammanfattning))}</p>
    ${r.straffvarde_text ? `<p>${esc(domText(r.straffvarde_text))}</p>` : ''}
    <p class="pm-kalla">Källa: ${esc(r.kalla_url)}${kallkritik}</p>
  </div>`;
}

function domarHtml(domar) {
  const grupp = (rubrik, urval) => (urval.length > 0 ? `<h3>${rubrik}</h3>${urval.map(domHtml).join('')}` : '');
  if (domar.length === 0) return '';
  return `<h2>Jämförbara avgöranden</h2>
    ${stycke('Domarna är exempel att jämföra med. De säger inte vad straffet blir i det här fallet.')}
    ${grupp('Flera brott', domar.filter((r) => r.flerfaldighetsexempel))}
    ${grupp('Gränsdragning och enstaka brott', domar.filter((r) => !r.flerfaldighetsexempel))}`;
}

// `notiser` är färdig HTML från resultatpanelen (samma varningar som på skärmen).
export function byggPm({ res, straffskalor, golvProcent, egnaVikter = false, notiser = [], domar = [], datum }) {
  if (res.sorterade.length === 0) return '';
  const { mangdrabattManader, mangdrabattProcent } = avrundaMangdrabatt(res.renKumulation, res.justeratResultat);
  const antal = res.sorterade.length;
  const flera = antal > 1;
  const arSpann = res.ungdomsfraktionMin !== res.ungdomsfraktion;
  const harUngdomsreduktion = res.ungdomsfraktionMin !== 1 && res.ejStraffbara.length === 0;
  const spann = (min, max) => (arSpann ? `${min}–${max}` : max);
  const procent = (f) => String(Math.round(f * 100));

  const sammanfattning = [
    `Beräkningen gäller ${talord(antal)} brott: ${esc(brottenText(res.sorterade, straffskalor))}.`,
    flera
      ? `Det samlade straffvärdet beräknas till <strong>${manaderText(res.justeratResultat)}</strong>${res.spann
          ? `, med ett troligt spann på ${formatTal(res.spann.min)}–${formatTal(res.spann.max)} månader` : ''}. Om straffvärdena
         i stället hade lagts samman hade det blivit ${manaderText(res.renKumulation)}.`
      : `Straffvärdet beräknas till <strong>${manaderText(res.justeratResultat)}</strong>. Med bara ett brott blir det
         ingen mängdrabatt.`,
    flera && mangdrabattManader > 0
      ? `Mängdrabatten är ${manaderText(mangdrabattManader)}, det vill säga ${formatTal(mangdrabattProcent)} %.` : '',
  ];
  const foljder = [
    harUngdomsreduktion
      ? `Den tilltalade var ${res.alderVidBrott} år vid brottet. Efter ungdomsreduktion blir straffmätningsvärdet
         <strong>${arSpann
           ? `${formatTal(res.straffmatningsvardeMin)}–${formatTal(res.straffmatningsvarde)} månader`
           : manaderText(res.straffmatningsvarde)}</strong>.` : '',
    res.ejStraffbara.length > 0
      ? '<strong>Den tilltalade kan på grund av sin ålder inte dömas till påföljd för alla brott, se nedan.</strong>' : '',
    res.livstidMojligt ? 'Rätten får också döma till fängelse på livstid, se nedan.' : '',
  ].filter(Boolean);

  const brottsrader = res.viktade.map((b, i) => {
    const skala = skalaFor(straffskalor, b.typId);
    return `<tr><td>${i + 1}</td><td>${esc(skala.namn)}<br><small>${esc(skala.paragraf)}${b.underMinimum ? ', under minimistraffet' : ''}</small></td>
      <td>${begangetText(b)}</td><td class="pm-tal">${formatManader(b.manader)}</td>
      <td class="pm-tal">${formatManader(b.viktatVarde)}<br><small>${procent(b.vikt)} %</small></td></tr>`;
  }).join('');

  const takText = res.takRegel === 'aldre'
    ? 'det svåraste maxstraffet plus 1, 2 eller 4 år (26 kap. 2 § BrB, äldre lydelse)'
    : 'det dubbla maxstraffet för det svåraste brottet (26 kap. 2 § BrB)';

  const html = `
    <h1>Beräkning av mängdrabatt</h1>
    <dl class="pm-uppgifter">
      <dt>Klient:</dt><dd class="pm-falt"></dd>
      <dt>Mål nr:</dt><dd class="pm-falt"></dd>
      <dt>Upprättad av:</dt><dd class="pm-falt"></dd>
      <dt>Datum:</dt><dd>${esc(datum)}</dd>
      <dt>Saken:</dt><dd>Samlat straffvärde vid ${flera ? 'flera brott' : 'ett brott'}</dd>
    </dl>
    <hr>

    <h2>Sammanfattning</h2>
    ${stycke(sammanfattning.filter(Boolean).join(' '))}
    ${foljder.length > 0 ? stycke(foljder.join(' ')) : ''}
    ${stycke('Detta är en uppskattning enligt en förenklad modell. Den ersätter inte en bedömning av det enskilda fallet.')}

    <h2>Brotten</h2>
    <table class="pm-tabell">
      <thead><tr><th></th><th>Brott</th><th>Begånget</th><th class="pm-tal">Straffvärde</th><th class="pm-tal">Räknas med</th></tr></thead>
      <tbody>${brottsrader}</tbody>
    </table>

    <h2>Beräkningen</h2>
    ${stycke(modellText({ modell: res.modell, golvProcent, egnaVikter, antal }))}
    ${stycke(`Straffet får inte överstiga ${takText}, summan av brottens maxstraff eller 18 år. Taket är här
      ${manaderText(res.takManader)}. ${res.golvManader > 0
        ? `Det lägsta straffet är ${res.golvManader === 0.5 ? '14 dagar' : manaderText(res.golvManader)}.`
        : 'Straffet kan stanna vid böter, så det finns inget lägsta fängelsestraff.'}`)}
    <table class="pm-tabell pm-resultat">
      <tbody>
        ${rad('a', 'Summan av alla straffvärden', formatManader(res.renKumulation))}
        ${rad('b', 'Viktad summa', formatManader(res.halveringssumma))}
        ${rad('c', 'Straffvärde inom tak och golv', formatManader(res.justeratResultat), 'pm-viktig')}
        ${res.spann ? `<tr><td></td><td>Troligt spann för c, efter jämförelse med domar</td><td class="pm-tal">${formatTal(res.spann.min)}–${formatManader(res.spann.max)}</td></tr>` : ''}
        ${rad('d', 'Mängdrabatt (a minus c)', `${formatManader(mangdrabattManader)} (${formatTal(mangdrabattProcent)} %)`)}
        ${harUngdomsreduktion ? rad('e', `Efter ungdomsreduktion (29 kap. 7 § BrB), ${spann(procent(res.ungdomsfraktionMin), procent(res.ungdomsfraktion))} % av c`,
          spann(formatTal(res.straffmatningsvardeMin), formatManader(res.straffmatningsvarde)), 'pm-viktig') : ''}
      </tbody>
    </table>
    ${notiser.join('')}

    ${domarHtml(domar)}

    <div class="pm-slut">
      <h2>Om underlaget</h2>
      ${stycke(`Straffvärdet för varje brott är upprättarens egen bedömning.${harUngdomsreduktion
        ? ' Ungdomsreduktionen följer riktmärken från praxis och förarbeten, inte lagtext.' : ''} Uppgifterna om
        lag och domar kan innehålla fel eller vara inaktuella och ska kontrolleras mot originalkällan.`)}
      <div class="pm-underskrift"><span>Ort och datum</span><span>Namn</span></div>
    </div>`;
  return HARDA_MELLANSLAG(html);
}
