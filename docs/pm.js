// Bygger det PM som skrivs ut i stället för själva hemsidan (se @media print i style.css).
// Ren funktion utan DOM-anrop, så att innehållet kan testas i backend/test/pm.test.js.

import { escapaHtml as esc, formatTal, skalaFor, avrundaMangdrabatt, golvForPlats, LANG_SERIE_ANTAL } from './calc.js';
import { ARGUMENT, RUBRICERING, domarFor } from './argument.js';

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
  if (b.foreReform) return 'före den 1 augusti 2026';
  return b.foreUngdomsreform ? 'mellan den 1 augusti och den 9 september 2026' : 'den 10 september 2026 eller senare';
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

// Beskrivningarna i databasen har ibland en etikett eller en kommentar som bara hör hemma i
// kalkylatorn ("Gränsdragningsmål, INTE ett flerfaldighetsexempel: ...").
export function domText(text) {
  const utan = text
    .replace(/^[^.:]*\bINTE (?:ett |renodlade )?(?:exempel på )?flerfaldighet[^:]*:\s*/, '')
    .replace(/^OLIKA BROTT - /, '')
    .replace(/, INTE (?:ett|renodlade) flerfaldighetsexempel/, '')
    .replace(/OBS: endast domstol\.se[^.]*har lästs här[^.]*\.\s*/, '') // står i källhänvisningen
    .replace(/[^.]*\bkalkylator(?:n|ns)?\b[^.]*\.\s*/g, '')
    .replace(/\bOBS: (\p{L})/gu, (_, b) => `Observera: ${b}`)
    .trim();
  return utan ? utan[0].toUpperCase() + utan.slice(1) : text;
}

const kallkritik = (r) => ({
  manuell_fulltext: '',
  manuell_pressmeddelande: ' Uppgifterna bygger på domstolens pressmeddelande.',
  manuell_nyhetsartikel: ' Uppgifterna bygger på en nyhetsartikel, inte på själva domen.',
}[r.verifieringsstatus] ?? ' Uppgifterna är maskinellt tolkade.');

export function domHtml(r) {
  return `<div class="pm-stycke pm-dom">
    <p><strong>${esc(r.id)}</strong><br><em>${esc(r.domstol)}</em></p>
    <p>${esc(domText(r.brott_sammanfattning))}</p>
    ${r.straffvarde_text ? `<p>${esc(domText(r.straffvarde_text))}</p>` : ''}
    <p class="pm-kalla">Källa: ${esc(r.kalla_url)}${kallkritik(r)}</p>
  </div>`;
}

// Alla domar och principkällor, så att de kan nämnas vid namn: Map id -> { namn, url, domstol }.
export function kallregister(referensdomar, forklarandeKallor) {
  return new Map([
    ...referensdomar.map((r) => [r.id, { namn: r.id, url: r.kalla_url, domstol: r.domstol, kritik: kallkritik(r) }]),
    ...forklarandeKallor.map((k) => [k.id, { namn: /\((NJA [^)]+)\)$/.exec(k.titel)?.[1] ?? k.titel, url: k.kalla_url, domstol: k.kalla }]),
  ]);
}

// Mål utan referatnummer har domstolen i namnet, så där räcker domstolens uppgift.
const kallText = ({ namn, domstol, url, kritik = '' }) =>
  `${/^(NJA|RH) /.test(namn) ? `${esc(namn)}, ` : ''}${esc(domstol)}. ${esc(url)}${kritik}`;

// Brott av samma slag, från samma tid, beskrivs i ett gemensamt stycke.
function brottsstycken(sorterade, straffskalor) {
  const grupper = new Map();
  for (const b of sorterade) {
    const nyckel = [b.typId, begangetText(b), Boolean(b.underMinimum)].join('|');
    grupper.set(nyckel, [...(grupper.get(nyckel) ?? []), b]);
  }
  return [...grupper.values()].map((g) => {
    const skala = skalaFor(straffskalor, g[0].typId);
    const flera = g.length > 1;
    const varden = g.map((b) => b.manader);
    const [min, max] = [Math.min(...varden), Math.max(...varden)];
    const vardeText = !flera ? `Straffvärdet bedöms till ${manaderText(max)}`
      : min === max ? `Straffvärdet bedöms till ${manaderText(max)} för vart och ett`
        : g.length <= 6 ? `Straffvärdena bedöms till ${uppraknat(varden.map(formatTal))} månader`
          : `Straffvärdena bedöms till mellan ${formatTal(min)} och ${formatTal(max)} månader`;
    return stycke(`<strong>${esc(skala.namn)}</strong> (${esc(skala.paragraf)})${flera ? `, ${talord(g.length)} fall` : ''}. ${
      flera ? 'Brotten' : 'Brottet'} begicks ${begangetText(g[0])}. ${vardeText}${g[0].underMinimum ? ', vilket är under minimistraffet' : ''}.`);
  }).join('');
}

// "Grovt bedrägeri räknas fullt ut, 18 månader. Därtill läggs 3 månader för stöld (50 %) ..."
function viktningstext(viktade, straffskalor) {
  const [forsta, ...ovriga] = viktade;
  const namn = (b) => esc(skalaFor(straffskalor, b.typId).namn.toLowerCase());
  const manader = (m) => `${formatTal(m)} ${formatTal(m) === '1' ? 'månad' : 'månader'}`;
  const procent = (b) => `${Math.round(b.vikt * 100)} %`;
  const start = `Det svåraste brottet, ${namn(forsta)}, räknas ${forsta.vikt === 1 ? 'fullt ut' : `till ${procent(forsta)}`} med ${manader(forsta.viktatVarde)}.`;
  // Skillnaden mellan de avrundade talen, så att summan stämmer för den som räknar efter.
  const avrundat = (m) => Math.round(m * 10) / 10;
  if (ovriga.length > 8) {
    return `${start} För de övriga ${ovriga.length} brotten läggs sammanlagt ${manader(avrundat(viktade.reduce((s, b) => s + b.viktatVarde, 0)) - avrundat(forsta.viktatVarde))} till.`;
  }
  return `${start} Därtill läggs ${uppraknat(ovriga.map((b) => `${manader(b.viktatVarde)} för ${namn(b)} (${procent(b)} av ${formatTal(b.manader)})`))}.`;
}

// Argumenten bygger bara på det som finns i kalkylatorn: brottstyperna, siffrorna och åldern. Det
// som beror på omständigheterna i målet formuleras som något att utreda, aldrig som ett faktum.
// `stod` och `jamfor` gör om [id, text] till en mening med hänvisning. Returnerar { rubrik, stycken,
// mot }, där mot är en funktion så att noterna numreras i den ordning de står i texten.
function argumenten({ res, straffskalor, harUngdomsreduktion, stod, jamfor }) {
  const typer = new Set(res.sorterade.map((b) => b.typId));
  const namn = (typId) => esc(skalaFor(straffskalor, typId).namn.toLowerCase());
  const ctx = { typer, alder: res.alderVidBrott, antalBrott: res.sorterade.length, andelsmodell: res.modell === 'andelsmodell' };
  const ur = (id) => ARGUMENT.find((a) => a.id === id);
  const text = (id) => esc(typeof ur(id).text === 'function' ? ur(id).text(ctx) : ur(id).text);
  const domar = (id) => domarFor(ur(id), ctx).map(jamfor).join(' ');
  const flera = res.sorterade.length > 1;
  const svaraste = namn(res.sorterade[0].typId);
  const ut = [];

  if (res.ejStraffbara.length > 0) {
    ut.push({
      rubrik: 'Åldern hindrar påföljd',
      stycken: ['Den som inte har nått straffbarhetsåldern får inte dömas till påföljd (1 kap. 6 § BrB). Den invändningen bör prövas före allt annat.'],
      mot: () => 'Åklagaren kan ha en annan uppgift om när brottet begicks. Tidpunkten och åldern bör därför styrkas.',
    });
  }

  const byten = [...typer].map((typId) => [typId, domarFor(ur('rubricering'), { typer: new Set([typId]) }), RUBRICERING.find((r) => r.typer.includes(typId))?.till])
    .filter(([, d]) => d.length > 0);
  if (byten.length > 0) {
    ut.push({
      rubrik: 'Rubriceringen bör prövas först',
      stycken: [
        `${text('rubricering')} En lägre grad ger en lägre straffskala, och då sjunker även det samlade straffvärdet.`,
        ...byten.map(([typId, d, till]) => `När det gäller ${namn(typId)} bör det prövas om gärningen i stället är ${esc(till)}. ${d.map(jamfor).join(' ')}`),
      ],
      mot: () => esc(ur('rubricering').mot),
    });
  }

  ut.push({
    rubrik: flera ? 'Straffvärdet för det svåraste brottet är avgörande' : 'Straffvärdet bör inte sättas högre',
    stycken: [`Straffvärdet bestäms av skadan, kränkningen eller faran, av vad den tilltalade insåg eller borde ha insett och av avsikten
      (29 kap. 1 § BrB). ${flera && res.viktade[0].vikt === 1
        ? `Straffvärdet för ${svaraste} räknas fullt ut, medan de övriga brotten bara räknas till en del. Det som talar för en lägre bedömning av det brottet betyder därför mest.`
        : 'Omständigheter som talar för en lägre bedömning bör lyftas fram var för sig.'} Även förmildrande omständigheter enligt 29 kap. 3 § BrB ska beaktas.`],
    mot: () => `Åklagaren kan utgå från ett högre straffvärde för ${svaraste}. Bemötandet bör gälla de omständigheter som åklagaren faktiskt åberopar och hur de förhåller sig till jämförbara domar.`,
  });

  const under = [...new Set(res.sorterade.filter((b) => b.underMinimum).map((b) => namn(b.typId)))];
  if (under.length > 0) {
    ut.push({
      rubrik: 'Straffet kan sättas under minimistraffet',
      stycken: [`Beräkningen förutsätter att straffet för ${uppraknat(under)} bestäms under straffskalans minimum. Det kräver ett särskilt skäl,
        till exempel försök, förberedelse, medhjälp i mindre mån (23 kap. BrB) eller förmildrande omständigheter (29 kap. 3 § BrB). Skälet bör anges uttryckligen.`],
      mot: () => 'Åklagaren kan hävda att det inte finns skäl att gå under minimistraffet. Då behöver den omständighet som åberopas vara utredd.',
    });
  }

  if (flera) {
    ut.push({
      rubrik: 'Straffvärdena ska inte läggas ihop fullt ut',
      stycken: [
        `${text('mangdrabatt')} ${res.renKumulation > res.justeratResultat
          ? `En ren sammanläggning skulle ge ${manaderText(res.renKumulation)} och går alltså utöver vad metoden tillåter.` : ''}`,
        domar('mangdrabatt'),
      ],
      mot: () => `Åklagaren kan hävda att rabatten ska vara mindre eftersom brotten hålls samman av systematik och planering. ${
        stod(['nja-2025s1167', 'HD har godtagit att sådana omständigheter ger en mindre rabatt.'])} Har upprepningen redan gjort att brotten bedöms
        som grova bör den däremot inte räknas en gång till. ${stod(['nja-2025s1114', 'Rabatten kan då i stället bli större.'])}`,
    });
    const upprepade = [...typer].filter((t) => res.sorterade.filter((b) => b.typId === t).length >= 3);
    if (upprepade.length > 0) {
      ut.push({
        rubrik: 'Antalet brott ska få ett begränsat genomslag',
        stycken: [`Målet gäller flera likadana fall av ${uppraknat(upprepade.map(namn))}. ${stod(['nja-2018s378',
          'Att brott upprepas gör normalt inte det enskilda brottet grovt. Minst hundra förfalskningar på vardera 2–4 månader gav ett samlat straff på 1 år 6 månader.'])}`],
      });
    }
    ut.push({
      rubrik: 'Samband mellan brotten kan sänka straffvärdet',
      stycken: [
        `${text('samband')} Det bör därför klarläggas hur brotten hänger ihop i tid, plats och syfte.${res.spann
          ? ` Finns ett tydligt samband kan ett straffvärde närmare ${formatTal(res.spann.min)} månader, den nedre delen av spannet, hävdas.` : ''}`,
        domar('samband'),
      ],
      mot: () => `Åklagaren kan hävda att brotten skyddar olika intressen eller riktas mot olika personer. ${
        stod(['nja-2006s510', 'Flera målsägande talar för ett högre samlat straffvärde.'])} Bemötandet bör då ta sikte på det som ändå förenar brotten, till exempel samma tillfälle eller samma transaktioner.`,
    });
  }

  if (harUngdomsreduktion) {
    ut.push({ rubrik: ur('ungdom').rubrik, stycken: [`${text('ungdom')} Bestämmelsen finns i 29 kap. 7 § BrB.`, domar('ungdom')], mot: () => esc(ur('ungdom').mot) });
  }
  return ut;
}

// `notiser` är färdig HTML från resultatpanelen (samma varningar som på skärmen).
// `kallor` kommer från kallregister(). En dom som saknas där nämns inte alls.
export function byggPm({ res, straffskalor, golvProcent, egnaVikter = false, notiser = [], domar = [], kallor = new Map(), datum }) {
  if (res.sorterade.length === 0) return '';
  const { mangdrabattManader, mangdrabattProcent } = avrundaMangdrabatt(res.renKumulation, res.justeratResultat);
  const antal = res.sorterade.length;
  const flera = antal > 1;
  const harUngdomsreduktion = res.ungdomsfraktionMin !== 1 && res.ejStraffbara.length === 0;
  const arSpann = res.ungdomsfraktionMin !== res.ungdomsfraktion;
  const ungdomstext = arSpann
    ? `${formatTal(res.straffmatningsvardeMin)}–${formatTal(res.straffmatningsvarde)} månader` : manaderText(res.straffmatningsvarde);

  // Källorna samlas som noter i slutet, i den ordning de nämns.
  const noter = [];
  const not = (id, text) => {
    let i = noter.findIndex((n) => n.id === id);
    if (i < 0) i = noter.push({ id, text }) - 1;
    return `<sup>${i + 1}</sup>`;
  };
  const stod = ([id, text]) => {
    const k = kallor.get(id);
    if (!k) return '';
    return `${esc(text.replace(/\.$/, ''))} (${esc(k.namn)}).${not(id, kallText(k))}`;
  };
  // "Jämför NJA 2007 s. 973: varje utbetalning var ..." så att domen inte kan läsas som en uppgift om målet.
  const jamfor = ([id, text]) => {
    const k = kallor.get(id);
    const fortsattning = /^\p{Lu}\p{Ll}/u.test(text) && !/^Stockholm/.test(text) ? text[0].toLowerCase() + text.slice(1) : text;
    return k ? `Jämför ${esc(k.namn)}:${not(id, kallText(k))} ${esc(fortsattning)}` : '';
  };
  const domStycke = (r) => stycke(`<strong>${esc(r.id)}.</strong> ${esc(domText(r.brott_sammanfattning))}${
    r.straffvarde_text ? ` ${esc(domText(r.straffvarde_text))}` : ''}${not(r.id, kallText({ namn: r.id, domstol: r.domstol, url: r.kalla_url, kritik: kallkritik(r) }))}`);
  const domgrupp = (rubrik, urval) => (urval.length > 0 ? `<h3>${rubrik}</h3>${urval.map(domStycke).join('')}` : '');

  const slutsats = [
    `Detta PM behandlar straffvärdet för ${talord(antal)} brott: ${esc(brottenText(res.sorterade, straffskalor))}. Det redovisar beräkningen och de argument som talar för ett lägre straff.`,
    flera
      ? `Det samlade straffvärdet beräknas till <strong>${manaderText(res.justeratResultat)}</strong>${res.spann
          ? `, med ett troligt spann på ${formatTal(res.spann.min)}–${formatTal(res.spann.max)} månader` : ''}. Om straffvärdena
         i stället hade lagts samman hade det blivit ${manaderText(res.renKumulation)}.${mangdrabattManader > 0
          ? ` Mängdrabatten är ${manaderText(mangdrabattManader)}, det vill säga ${formatTal(mangdrabattProcent)} %.` : ''}`
      : `Straffvärdet beräknas till <strong>${manaderText(res.justeratResultat)}</strong>. Med bara ett brott blir det
         ingen mängdrabatt.`,
    [
      harUngdomsreduktion
        ? `Den tilltalade var ${res.alderVidBrott} år vid brottet. Efter ungdomsreduktion blir straffmätningsvärdet <strong>${ungdomstext}</strong>.` : '',
      res.ejStraffbara.length > 0
        ? '<strong>Den tilltalade kan på grund av sin ålder inte dömas till påföljd för alla brott, se nedan.</strong>' : '',
      res.livstidMojligt ? 'Rätten får också döma till fängelse på livstid, se nedan.' : '',
    ].filter(Boolean).join(' '),
  ];

  const takText = res.takRegel === 'aldre'
    ? 'det svåraste maxstraffet plus 1, 2 eller 4 år (26 kap. 2 § BrB, äldre lydelse)'
    : 'det dubbla maxstraffet för det svåraste brottet (26 kap. 2 § BrB)';
  const summaText = formatTal(res.halveringssumma) === formatTal(res.justeratResultat)
    ? (flera ? `Summan ligger inom gränserna, så det samlade straffvärdet blir ${manaderText(res.justeratResultat)}.` : '')
    : `Den viktade summan är ${manaderText(res.halveringssumma)}, men gränserna gör att straffvärdet blir ${manaderText(res.justeratResultat)}.`;
  const procent = (f) => String(Math.round(f * 100));

  const argument = argumenten({ res, straffskalor, harUngdomsreduktion, stod, jamfor });
  const varningar = notiser.filter(Boolean).join('');

  const html = `
    <h1>PM om ${flera ? 'samlat straffvärde' : 'straffvärde'}</h1>
    <dl class="pm-uppgifter">
      <dt>Klient:</dt><dd class="pm-falt"></dd>
      <dt>Mål nr:</dt><dd class="pm-falt"></dd>
      <dt>Upprättad av:</dt><dd class="pm-falt"></dd>
      <dt>Datum:</dt><dd>${esc(datum)}</dd>
      <dt>Saken:</dt><dd>${flera ? 'Mängdrabatt vid flera brott (26 kap. 2 § BrB)' : 'Straffvärdet för ett brott'}</dd>
    </dl>
    <hr>

    <h2>Sammanfattning</h2>
    ${slutsats.filter(Boolean).map(stycke).join('')}

    <h2>${flera ? 'Brotten' : 'Brottet'}</h2>
    ${brottsstycken(res.sorterade, straffskalor)}

    <h2>Beräkningen</h2>
    ${flera ? stycke(modellText({ modell: res.modell, golvProcent, egnaVikter, antal })) + stycke(viktningstext(res.viktade, straffskalor))
      : egnaVikter ? stycke('Andelen för brottet har ändrats för hand i den här beräkningen.') : ''}
    ${stycke(`${flera ? `Straffet får inte överstiga ${takText}, summan av brottens maxstraff eller 18 år. Taket är här
      ${manaderText(res.takManader)}.` : `Brottets maxstraff är ${manaderText(res.takManader)}${res.takRegel === 'aldre' ? ' enligt lagens äldre lydelse' : ''}.`} ${res.golvManader > 0
        ? `Det lägsta straffet är ${res.golvManader === 0.5 ? '14 dagar' : manaderText(res.golvManader)}.`
        : 'Straffet kan stanna vid böter, så det finns inget lägsta fängelsestraff.'} ${summaText}`)}
    ${res.spann ? stycke(`Domstolar bedömer olika. En jämförelse med avgjorda mål ger ett troligt spann på ${formatTal(res.spann.min)}–${formatTal(res.spann.max)} månader.`) : ''}
    ${harUngdomsreduktion ? stycke(`Ungdomsreduktionen (29 kap. 7 § BrB) innebär att ${arSpann ? `${procent(res.ungdomsfraktionMin)}–` : ''}${procent(res.ungdomsfraktion)} %
      av straffvärdet återstår, alltså ${ungdomstext}.`) : ''}
    ${varningar ? `<h3>Att uppmärksamma</h3>${varningar}` : ''}

    <h2>Argument för ett lägre straff</h2>
    ${argument.map((a) => `<h3>${a.rubrik}</h3>${a.stycken.filter((s) => s.trim()).map(stycke).join('')}`).join('')}

    <h2>Invändningar att räkna med</h2>
    ${argument.filter((a) => a.mot).map((a) => stycke(a.mot())).join('')}

    ${domar.length > 0 ? `<h2>Jämförbara avgöranden</h2>
      ${stycke('Domarna är exempel att jämföra med. De kan tala både för och emot den tilltalade.')}
      ${domgrupp('Flera brott', domar.filter((r) => r.flerfaldighetsexempel))}
      ${domgrupp('Gränsdragning och enstaka brott', domar.filter((r) => !r.flerfaldighetsexempel))}` : ''}

    <div class="pm-slut">
      <h2>Om underlaget</h2>
      ${stycke(`Straffvärdet för varje brott är upprättarens egen bedömning. Beräkningen är en uppskattning enligt en förenklad modell och
        ersätter inte en bedömning av det enskilda fallet.${harUngdomsreduktion
          ? ' Ungdomsreduktionen följer riktmärken från praxis och förarbeten, inte lagtext.' : ''}`)}
      ${stycke(`Argumenten bygger på brottstyperna och siffrorna ovan och måste anpassas efter omständigheterna i målet. Uppgifterna om
        lag och domar kan innehålla fel eller vara inaktuella och ska kontrolleras mot originalkällan.`)}
      <div class="pm-underskrift"><span>Ort och datum</span><span>Namn</span></div>
    </div>
    ${noter.length > 0 ? `<div class="pm-noter"><h2>Källor</h2><ol>${noter.map((n) => `<li>${n.text}</li>`).join('')}</ol></div>` : ''}`;
  return HARDA_MELLANSLAG(html)
    .replace(/(\d{4}) s\. (?=\d)/g, '$1\u00a0s.\u00a0').replace(/(NJA|RH) (?=\d)/g, '$1\u00a0')
    .replace(/(\d) (?=kr\b|\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d)–(?=\d)/g, '$1–\u2060');
}
