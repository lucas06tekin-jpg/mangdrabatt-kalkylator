import {
  formatManader, formatTal, skalaFor, skalaForBrott, giltigaBrott, minstaStraffvarde, viktProcent, berakna, LANG_SERIE_ANTAL, LANG_SERIE_GOLV_PROCENT,
  avrundaMangdrabatt, relevansPoang, analyseraTackning, harAldreUngdomsregler, undantagetFranAldreReduktion,
  escapaHtml as esc, sokBrottstyper, entydigBrottstyp,
} from './calc.js';
import { byggPm, kallregister, uppraknat } from './pm.js';
import { startaDokument, uppdateraDokument } from './dokument.js';

const STORAGE_KEY = 'mangdrabatt-kalkylator:v1';

const state = {
  straffskalor: [],
  takAllmantManader: 216,
  allmantGolvManader: 1,
  brott: [], // { instId, typId, manader, foreReform, foreUngdomsreform, underMinimum }
  golvProcent: 20, // prövat mot domar, se README
  vikter: [], // egna vikter i procent per rangordning, null = automatisk (bara modell "halvering")
  modell: 'halvering', // 'halvering' | 'andelsmodell'
  alderVidBrott: null, // år vid gärningstillfället - 29 kap. 7 § BrB, null = ingen ungdomsreduktion
  referensdomar: [], // laddas en gång, sorteras om vid varje omräkning
  visaAllaRelevanta: false, // om listan över relevanta referensdomar är utfälld
  forklarandeKallor: [], // doktrin/förarbeten (kategori B), laddas en gång
};

let nextInstId = 1;
let senasteResultat = null; // { res, notiser } från senaste renderResultat, används av renderPm

async function hamtaJson(url) {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`${url} svarade ${resp.status}`);
  return resp.json();
}

// ---- Lokal lagring (så inmatade brott överlever en sidladdning) ----

function sparaState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        brott: state.brott, golvProcent: state.golvProcent, vikter: state.vikter,
        modell: state.modell, alderVidBrott: state.alderVidBrott, nextInstId, version: 3,
      })
    );
  } catch (e) {
    // localStorage kan vara blockerat (privat läge m.m.) - inte kritiskt, hoppa bara över.
  }
}

function begransaGolv(procent) {
  return Math.min(50, Math.max(1, procent));
}

function laddaSparadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const sparat = JSON.parse(raw);
    if (Array.isArray(sparat.brott)) state.brott = sparat.brott;
    // Före version 3 var standardgolvet 3 %. Det värdet byts mot det nya; egna val behålls.
    const gammaltStandardgolv = !(sparat.version >= 3) && sparat.golvProcent === 3;
    if (typeof sparat.golvProcent === 'number' && !gammaltStandardgolv) state.golvProcent = begransaGolv(sparat.golvProcent);
    if (Array.isArray(sparat.vikter)) {
      // Före version 2 sparades även de automatiska vikterna som tal. De ska följa golvet
      // och räknas därför om till null - bara vikter användaren själv ändrat behålls.
      state.vikter = sparat.vikter.map((v, i) => {
        const automatisk = !(sparat.version >= 2) && v === Math.max(sparat.golvProcent, Math.pow(0.5, i) * 100);
        return typeof v === 'number' && !automatisk ? v : null;
      });
    }
    if (sparat.modell === 'halvering' || sparat.modell === 'andelsmodell') state.modell = sparat.modell;
    if (typeof sparat.alderVidBrott === 'number') state.alderVidBrott = sparat.alderVidBrott;
    if (typeof sparat.nextInstId === 'number') nextInstId = sparat.nextInstId;
  } catch (e) {
    // Korrupt eller otillgänglig sparad data - fortsätt med tomt state.
  }
}

// ---- Init ----

async function init() {
  laddaSparadState();

  const skalorResp = await hamtaJson('data/straffskalor.json');
  state.straffskalor = skalorResp.straffskalor;
  state.takAllmantManader = skalorResp.tak_allmant_manader;
  state.allmantGolvManader = skalorResp.allmant_golv_manader;
  state.brott = giltigaBrott(state.brott, state.straffskalor);
  nextInstId = Math.max(nextInstId, ...state.brott.map((b) => b.instId + 1));

  renderStraffskalorFakta();
  fyllBrottstypDropdown();
  bindForm();

  const golvInput = document.getElementById('golv-procent');
  golvInput.value = state.golvProcent;
  golvInput.addEventListener('input', (e) => {
    if (e.target.value === '') return; // mitt i en ändring - behåll senaste golvet
    state.golvProcent = begransaGolv(Number(e.target.value));
    rakenOmOchRendera();
  });
  golvInput.addEventListener('change', () => { golvInput.value = state.golvProcent; });

  const modellVal = document.getElementById('modell-val');
  modellVal.value = state.modell;
  modellVal.addEventListener('change', (e) => {
    state.modell = e.target.value;
    rakenOmOchRendera();
  });

  const alderInput = document.getElementById('alder-brott');
  alderInput.value = state.alderVidBrott ?? '';
  alderInput.addEventListener('input', (e) => {
    state.alderVidBrott = e.target.value === '' ? null : Number(e.target.value);
    rakenOmOchRendera();
  });

  document.getElementById('rensa-brott').addEventListener('click', rensaAllaBrott);
  document.getElementById('skriv-ut-btn').addEventListener('click', () => window.print());

  laddaReferensdomar();
  laddaForklaringar();

  rakenOmOchRendera();

  startaDokument({
    underlag: () => ({
      res: senasteResultat.res,
      straffskalor: state.straffskalor,
      referensdomar: state.referensdomar || [],
      forklarandeKallor: state.forklarandeKallor || [],
    }),
    valjBrottstyp: (id) => {
      valjBrottstyp(id);
      document.getElementById('brott-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('straffvarde').focus({ preventScroll: true });
    },
    sattAlder: (ar) => {
      state.alderVidBrott = ar;
      alderInput.value = ar;
      rakenOmOchRendera();
    },
    aterstallPm: renderReferensdomar,
  });
}

function renderStraffskalorFakta() {
  const dl = document.getElementById('straffskalor-lista');
  dl.innerHTML = '';
  document.getElementById('straffskalor-summary').textContent =
    `Fasta juridiska fakta – straffskalor (${state.straffskalor.length} brottstyper)`;
  for (const s of state.straffskalor) {
    const dt = document.createElement('dt');
    dt.textContent = `${s.namn} (${s.paragraf})`;
    const dd = document.createElement('dd');
    dd.innerHTML = `
      ${esc(s.skala_text)}${s.aldre && s.aldre.skala_text ? `<br>Före 1 aug 2026: ${esc(s.aldre.skala_text)}` : ''}
      <details class="lagtext-details">
        <summary>Visa lagtext</summary>
        <p>${esc(s.lagtext)}</p>
      </details>
    `;
    dl.appendChild(dt);
    dl.appendChild(dd);
  }
}

// ---- Sökbar brottstyp-combobox ----
// Ersätter en vanlig <select> (som blev otymplig med 30+ brottstyper i nio grupper) med
// ett textfält som filtrerar en egen listbox live. #brottstyp (hidden input) håller det
// faktiska valda id:t och är vad uppdateraSkalaHint()/bindForm() läser - samma kontrakt
// som den gamla <select>s .value, så resten av appen behövde inte ändras.
let brottstypAktivIndex = -1;

function fyllBrottstypDropdown() {
  renderBrottstypLista('');
  if (state.straffskalor.length > 0) {
    valjBrottstyp(state.straffskalor[0].id);
  }

  const sokInput = document.getElementById('brottstyp-sok');
  const lista = document.getElementById('brottstyp-lista');

  // OBS: listan öppnas INTE här på 'focus' - bara markering av texten. Annars skulle
  // den programmatiska .focus() som bindForm() gör efter varje tillagt brott (för att
  // slippa ett extra klick innan nästa sökning) oönskat slänga upp hela listan mitt i
  // arbetsflödet. Listan öppnas i stället bara av faktiska användarinitierade handlingar:
  // klick (nedan), inskrivning eller piltangent.
  sokInput.addEventListener('focus', () => {
    sokInput.select();
  });
  // Fältet innehåller redan namnet på det valda brottet. Därför visas hela listan när den
  // öppnas - filtreras den på det namnet syns bara det brott som redan är valt.
  sokInput.addEventListener('click', () => {
    if (lista.hidden) visaHelaBrottstypListan();
  });
  sokInput.addEventListener('input', () => {
    renderBrottstypLista(sokInput.value);
    oppnaBrottstypLista();
  });
  sokInput.addEventListener('keydown', hanteraBrottstypTangent);
  // Den som skriver ett helt brottsnamn och går vidare utan Enter har också valt brottet.
  // Annars skulle fältet tyst gå tillbaka till den förra brottstypen.
  sokInput.addEventListener('blur', () => {
    const skrivet = sokInput.value.trim().toLowerCase();
    const valtId = document.getElementById('brottstyp').value;
    const exakt = state.straffskalor.find((s) => s.namn.toLowerCase() === skrivet);
    if (exakt && exakt.id !== valtId) valjBrottstyp(exakt.id);
    else aterstallBrottstypText();
    stangBrottstypLista();
  });
  // mousedown (inte click) på listan förhindras från att blur:a sökfältet, så att
  // klicket hinner registreras av click-lyssnaren nedan innan fältet stängs/återställs.
  lista.addEventListener('mousedown', (e) => e.preventDefault());
  lista.addEventListener('click', (e) => {
    const li = e.target.closest('[role="option"]');
    if (!li) return;
    valjBrottstyp(li.dataset.id);
    sokInput.blur();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.brottstyp-combo')) stangBrottstypLista();
  });
}

function aterstallBrottstypText() {
  const vald = skalaFor(state.straffskalor, document.getElementById('brottstyp').value);
  document.getElementById('brottstyp-sok').value = vald ? vald.namn : '';
}

function renderBrottstypLista(filterText) {
  const lista = document.getElementById('brottstyp-lista');
  const traffar = sokBrottstyper(state.straffskalor, filterText);

  lista.innerHTML = '';
  brottstypAktivIndex = -1;

  if (traffar.length === 0) {
    lista.innerHTML = '<li class="brottstyp-tom">Inga brottstyper matchar sökningen.</li>';
    return;
  }

  const valtId = document.getElementById('brottstyp').value;
  const grupper = new Map(); // brottsfamilj -> brottstyper, i den ordning familjerna först syns
  for (const s of traffar) {
    const familj = s.familj || 'Övrigt';
    if (!grupper.has(familj)) grupper.set(familj, []);
    grupper.get(familj).push(s);
  }

  for (const [familj, poster] of grupper) {
    const header = document.createElement('li');
    header.className = 'brottstyp-grupp-header';
    header.setAttribute('role', 'presentation');
    header.textContent = familj;
    lista.appendChild(header);
    for (const s of poster) {
      const li = document.createElement('li');
      li.className = 'brottstyp-option';
      li.id = `brottstyp-opt-${s.id}`;
      li.dataset.id = s.id;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(s.id === valtId));
      li.textContent = s.namn;
      lista.appendChild(li);
    }
  }
}

function oppnaBrottstypLista() {
  document.getElementById('brottstyp-lista').hidden = false;
  document.getElementById('brottstyp-sok').setAttribute('aria-expanded', 'true');
}

function visaHelaBrottstypListan() {
  renderBrottstypLista('');
  oppnaBrottstypLista();
  const lista = document.getElementById('brottstyp-lista');
  const vald = lista.querySelector('[aria-selected="true"]');
  if (vald) lista.scrollTop = vald.offsetTop - lista.clientHeight / 2;
}

function stangBrottstypLista() {
  document.getElementById('brottstyp-lista').hidden = true;
  document.getElementById('brottstyp-sok').setAttribute('aria-expanded', 'false');
  document.getElementById('brottstyp-sok').removeAttribute('aria-activedescendant');
  brottstypAktivIndex = -1;
}

function valjBrottstyp(id) {
  document.getElementById('brottstyp').value = id;
  const skala = skalaFor(state.straffskalor, id);
  document.getElementById('brottstyp-sok').value = skala ? skala.namn : '';
  stangBrottstypLista();
  uppdateraSkalaHint();
}

function hanteraBrottstypTangent(e) {
  const lista = document.getElementById('brottstyp-lista');
  const alternativ = [...lista.querySelectorAll('[role="option"]')];
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (lista.hidden) {
      visaHelaBrottstypListan();
      return;
    }
    brottstypAktivIndex = Math.min(brottstypAktivIndex + 1, alternativ.length - 1);
    markeraAktivtBrottstypAlternativ(alternativ);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (lista.hidden) {
      visaHelaBrottstypListan();
      return;
    }
    brottstypAktivIndex = Math.max(brottstypAktivIndex - 1, 0);
    markeraAktivtBrottstypAlternativ(alternativ);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (lista.hidden) return;
    const sokInput = document.getElementById('brottstyp-sok');
    const valtId = alternativ[brottstypAktivIndex]?.dataset.id
      ?? entydigBrottstyp(state.straffskalor, sokInput.value)?.id;
    if (valtId) {
      valjBrottstyp(valtId);
      sokInput.blur();
    }
  } else if (e.key === 'Escape') {
    aterstallBrottstypText();
    document.getElementById('brottstyp-sok').blur();
  }
}

function markeraAktivtBrottstypAlternativ(alternativ) {
  const sokInput = document.getElementById('brottstyp-sok');
  for (const el of alternativ) el.classList.remove('aktiv');
  const aktiv = alternativ[brottstypAktivIndex];
  if (aktiv) {
    aktiv.classList.add('aktiv');
    aktiv.scrollIntoView({ block: 'nearest' });
    sokInput.setAttribute('aria-activedescendant', aktiv.id);
  } else {
    sokInput.removeAttribute('aria-activedescendant');
  }
}

// Senast automatiskt förifyllda värdet - byts ut vid byte av brottstyp, medan ett värde
// som användaren själv skrivit lämnas orört.
let forifylltStraffvarde = null;

function arForeReform() {
  return document.getElementById('brottsdatum').value === 'aldre';
}

function datumText(b) {
  if (b.foreReform) return ' · före 1 aug 2026';
  return b.foreUngdomsreform ? ' · 1 aug–9 sep 2026' : '';
}

function uppdateraSkalaHint() {
  const typId = document.getElementById('brottstyp').value;
  const skala = skalaForBrott(state.straffskalor, { typId, foreReform: arForeReform() });
  const hint = document.getElementById('skala-hint');
  const input = document.getElementById('straffvarde');
  const kryss = document.getElementById('under-minimum');
  const kanSankas = Boolean(skala) && minstaStraffvarde(skala, true) < skala.min_manader;
  document.getElementById('under-minimum-falt').hidden = !kanSankas;
  if (!kanSankas) kryss.checked = false;
  document.getElementById('under-minimum-hint').hidden = !kryss.checked;
  if (skala) {
    const minst = minstaStraffvarde(skala, kryss.checked);
    hint.textContent = `Tillåtet intervall: ${String(minst).replace('.', ',')}–${skala.max_manader} månader`;
    input.min = minst;
    input.max = skala.max_manader;
    // Ett felmeddelande från den förra brottstypen får inte ligga kvar och spärra formuläret.
    input.setCustomValidity('');
    if (!input.value || input.value === forifylltStraffvarde) {
      input.value = skala.min_manader;
      forifylltStraffvarde = input.value;
    }
  }
}

function bindForm() {
  document.getElementById('brottsdatum').addEventListener('change', uppdateraSkalaHint);
  document.getElementById('under-minimum').addEventListener('change', uppdateraSkalaHint);

  // Webbläsarens inbyggda valideringspopup ("Value must be less than or equal to 6")
  // visas på användarens webbläsarspråk, inte appens - blev engelska mitt i en annars
  // helt svensk sida. Constraint Validation API:ets setCustomValidity() låter oss byta
  // ut texten mot en svensk motsvarighet utan att bygga om hela felhanteringen.
  const straffvardeInput = document.getElementById('straffvarde');
  straffvardeInput.addEventListener('invalid', () => {
    const v = straffvardeInput.validity;
    if (v.rangeOverflow) {
      straffvardeInput.setCustomValidity(`Värdet får vara högst ${straffvardeInput.max} månader för den valda brottstypen.`);
    } else if (v.rangeUnderflow) {
      straffvardeInput.setCustomValidity(`Värdet måste vara minst ${straffvardeInput.min.replace('.', ',')} månader för den valda brottstypen.${
        document.getElementById('under-minimum-falt').hidden || document.getElementById('under-minimum').checked
          ? '' : ' Kryssa i rutan under fältet om straffet kan bli lägre, t.ex. vid försök eller medhjälp.'}`);
    } else if (v.valueMissing) {
      straffvardeInput.setCustomValidity('Ange ett straffvärde i månader.');
    } else if (v.stepMismatch || v.badInput) {
      straffvardeInput.setCustomValidity('Ange ett giltigt tal, t.ex. 4,5.');
    } else {
      straffvardeInput.setCustomValidity('Ogiltigt värde.');
    }
  });
  // setCustomValidity() består mellan valideringsförsök tills den nollställs manuellt -
  // annars förblir fältet "ogiltigt" med gammalt felmeddelande även efter att
  // användaren rättat värdet.
  straffvardeInput.addEventListener('input', () => {
    straffvardeInput.setCustomValidity('');
    forifylltStraffvarde = null;
  });

  document.getElementById('brott-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const typId = document.getElementById('brottstyp').value;
    const foreReform = arForeReform();
    const skala = skalaForBrott(state.straffskalor, { typId, foreReform });
    const input = document.getElementById('straffvarde');
    let manader = Number(input.value);
    if (Number.isNaN(manader)) return;
    const kryss = document.getElementById('under-minimum');
    manader = Math.min(skala.max_manader, Math.max(minstaStraffvarde(skala, kryss.checked), manader));
    const underMinimum = manader < skala.min_manader;
    const foreUngdomsreform = document.getElementById('brottsdatum').value !== 'ny';
    state.brott.push({ instId: nextInstId++, typId, manader, foreReform, foreUngdomsreform, underMinimum });
    input.value = '';
    kryss.checked = false; // gäller bara det brott som just lades till
    uppdateraSkalaHint();
    input.value = '';
    rakenOmOchRendera();
    // Flytta fokus tillbaka till brottstyp-sökningen, redo för nästa brott - annars
    // krävs ett extra klick per tillagt brott, vilket är onödigt friktion i just det
    // arbetsflöde (mata in FLERA brott i rad) som hela appen är byggd för.
    document.getElementById('brottstyp-sok').focus();
  });
}

function taBortBrott(instId) {
  state.brott = state.brott.filter((b) => b.instId !== instId);
  rakenOmOchRendera();
}

function rensaAllaBrott() {
  state.brott = [];
  state.vikter = [];
  rakenOmOchRendera();
}

// ---- Rendering ----

function rakenOmOchRendera() {
  sparaState();
  renderModellVal();
  renderVikter();
  const res = berakna({
    brott: state.brott,
    vikter: state.vikter,
    golvProcent: state.golvProcent,
    straffskalor: state.straffskalor,
    takAllmantManader: state.takAllmantManader,
    allmantGolvManader: state.allmantGolvManader,
    modell: state.modell,
    alderVidBrott: state.alderVidBrott,
  });
  renderBrottLista(res);
  renderTrappa(res);
  renderResultat(res);
  renderReferensdomar();
  uppdateraDokument();
}

function renderModellVal() {
  const arAndelsmodell = state.modell === 'andelsmodell';
  document.getElementById('golv-procent-wrap').hidden = arAndelsmodell;
  document.getElementById('vikt-lista-details').hidden = arAndelsmodell;
  document.getElementById('modell-beskrivning').textContent = arAndelsmodell
    ? 'Enligt SOU 2023:1 (s. 130), som beskriver detta som redan etablerad domstolspraxis: ' +
      'hälften av varje ytterligare brotts straffvärde läggs till om det svåraste brottets ' +
      'straffvärde är högst 1 år 6 månader, annars en tredjedel. Vikterna går inte att ' +
      'justera för hand i detta läge - de följer regeln automatiskt. Tänk på gränsen vid 18 ' +
      'månader: när det svåraste brottet passerar den minskar tillägget för de andra brotten, ' +
      'så summan kan bli lägre trots att ett brott är grövre.'
    : 'Det svåraste brottet räknas fullt, nästa till hälften, nästa till en fjärdedel. Övriga räknas ' +
      `till minst golvet nedan, men brott efter de ${LANG_SERIE_ANTAL} svåraste bara till ${LANG_SERIE_GOLV_PROCENT} %. ` +
      '20 % är valt efter jämförelse med riktiga domar. Det är ingen ' +
      'lagfäst formel, och resultatet är osäkrare vid fyra eller fler brott.';
}

function renderBrottLista({ viktade }) {
  const ul = document.getElementById('brott-lista');
  ul.innerHTML = '';
  document.getElementById('rensa-brott').hidden = viktade.length === 0;
  if (viktade.length === 0) {
    const li = document.createElement('li');
    li.className = 'brott-tom';
    li.textContent = 'Inga brott tillagda ännu.';
    ul.appendChild(li);
    return;
  }
  viktade.forEach((b, i) => {
    const skala = skalaFor(state.straffskalor, b.typId);
    const li = document.createElement('li');
    li.innerHTML = `
      <span><span class="brott-rank">${i + 1}</span>
        <span class="brott-namn">${esc(skala.namn)}</span>
        <span class="brott-meta"> — ${formatManader(b.manader)} (${esc(skala.paragraf)})${datumText(b)}${b.underMinimum ? ' · under minimistraffet' : ''}</span>
        ${b.vikt < 1 ? `<span class="brott-meta"> · räknas med ${formatManader(b.viktatVarde)} (${Math.round(b.vikt * 100)} %)</span>` : ''}
      </span>
    `;
    const btn = document.createElement('button');
    btn.className = 'btn-secondary';
    btn.textContent = 'Ta bort';
    btn.addEventListener('click', () => taBortBrott(b.instId));
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function renderVikter() {
  if (state.modell === 'andelsmodell') return; // vikterna styrs automatiskt i detta läge
  const container = document.getElementById('vikt-lista');
  const antal = Math.max(state.brott.length, 1);
  document.getElementById('vikt-lista-summary').textContent =
    `Justera vikter manuellt (avancerat) — ${antal} brott`;
  while (state.vikter.length < antal) state.vikter.push(null);
  state.vikter.length = antal;

  // Fälten byggs bara om när antalet ändras. Annars försvinner fokus efter varje siffra.
  if (container.children.length !== antal) {
    container.innerHTML = '';
    for (let i = 0; i < antal; i++) container.appendChild(byggViktfalt(i));
  }
  container.querySelectorAll('input').forEach((input, i) => {
    if (input !== document.activeElement) input.value = visadVikt(i);
  });
}

function visadVikt(i) {
  return Math.round(viktProcent(i, state.vikter[i], state.golvProcent) * 10) / 10;
}

function byggViktfalt(i) {
  const item = document.createElement('div');
  item.className = 'vikt-item';
  const label = document.createElement('label');
  label.textContent = `Brott #${i + 1}`;
  label.htmlFor = `vikt-${i}`;
  const input = document.createElement('input');
  input.id = `vikt-${i}`;
  input.type = 'number';
  input.min = '0';
  input.max = '100';
  input.step = '0.5';
  input.addEventListener('input', () => {
    // Tomt fält = tillbaka till automatisk vikt.
    state.vikter[i] = input.value === '' ? null : Math.min(100, Math.max(0, Number(input.value)));
    rakenOmOchRendera();
  });
  input.addEventListener('change', () => { input.value = visadVikt(i); });
  item.appendChild(label);
  item.appendChild(input);
  return item;
}

function renderTrappa(res) {
  const container = document.getElementById('trappa');
  container.innerHTML = '';
  if (res.viktade.length === 0) {
    container.innerHTML = '<span class="trappa-tom">Lägg till brott för att se trappan.</span>';
    return;
  }
  const maxVarde = Math.max(...res.viktade.map((b) => b.manader), 1);
  res.viktade.forEach((b, i) => {
    const skala = skalaFor(state.straffskalor, b.typId);
    const stapel = document.createElement('div');
    stapel.className = 'trappa-stapel';
    const hojdProcentUrsprung = (b.manader / maxVarde) * 100;
    stapel.style.height = `${Math.max(hojdProcentUrsprung, 6)}%`;
    stapel.title = `${skala.namn}: ${formatManader(b.manader)} × ${formatTal(b.vikt * 100)} % = ${formatManader(b.viktatVarde)}`;
    stapel.innerHTML = `
      <span>${formatTal(b.vikt * 100)} %</span>
      <span class="stapel-label">#${i + 1} ${formatManader(b.viktatVarde)}</span>
    `;
    container.appendChild(stapel);
  });
}

// Bygger om det dolda PM:et. Domarna är de som visas direkt i listan över relevanta domar.
function renderPm(domar) {
  if (!senasteResultat) return;
  const html = byggPm({
    ...senasteResultat,
    straffskalor: state.straffskalor,
    golvProcent: state.golvProcent,
    egnaVikter: state.modell === 'halvering' && state.vikter.slice(0, state.brott.length).some((v) => v != null),
    domar,
    kallor: kallregister(state.referensdomar || [], state.forklarandeKallor || []),
    datum: new Date().toLocaleDateString('sv-SE', { year: 'numeric', month: 'long', day: 'numeric' }),
  });
  document.getElementById('pm').innerHTML = html;
  document.body.classList.toggle('har-pm', html !== '');
}

function renderResultat(res) {
  const container = document.getElementById('resultat');
  senasteResultat = { res, notiser: [] };
  document.getElementById('skriv-ut-btn').hidden = res.sorterade.length === 0;
  if (res.sorterade.length === 0) {
    container.innerHTML = '<p class="tom-lista">Lägg till minst ett brott för att se resultat.</p>';
    return;
  }
  // Mängdrabatten (d) räknas ut från samma avrundade tal som visas för a) och c), så att
  // "a minus c" alltid stämmer med d) för den som kontrollräknar - se avrundaMangdrabatt().
  const { mangdrabattManader, mangdrabattProcent } = avrundaMangdrabatt(res.renKumulation, res.justeratResultat);
  const golvNotis = mangdrabattManader < 0
    ? `<p class="resultat-notis-golv"><strong>Observera:</strong> mängdrabatten är negativ eftersom golvet
        (${formatManader(res.golvManader)}, ${res.takRegel === 'aldre' ? '26 kap. 1–2 §§ BrB, äldre lydelse' : '26 kap. 1 § BrB'}) höjer det justerade resultatet över den
        ursprungliga straffvärdessumman. Det inträffar bara vid ovanligt låga, manuellt inställda vikter
        för ett enstaka lågt straffvärde – inte en straffskärpning i sig, bara golvets nedre gräns som
        slår igenom.</p>`
    : '';
  const arAndelsmodell = res.modell === 'andelsmodell';
  const modellLabel = arAndelsmodell ? 'Andelsmodell (SOU 2023:1)' : 'Halveringsmodell';
  const modellLabelGenitiv = arAndelsmodell ? 'andelsmodellens' : 'halveringsmodellens';
  // Ungdomsreduktionen (29 kap. 7 § BrB) visas bara som en extra rad när den faktiskt slår
  // till (rätt ålder för de regler som gällde vid brottet) - annars är faktorn 1 och raden
  // vore bara brus.
  const visaUngdomsRad = res.ungdomsfraktionMin !== 1 && res.ejStraffbara.length === 0;
  const arSpann = res.ungdomsfraktionMin !== res.ungdomsfraktion;
  const antalAldre = res.sorterade.filter(harAldreUngdomsregler).length;
  const blandadeDatum = antalAldre > 0 && antalAldre < res.sorterade.length;
  const regelText = blandadeDatum ? 'äldre och nya regler'
    : antalAldre > 0 ? 'regler före 10 sep 2026' : 'regler från 10 sep 2026';
  const ungdomsRad = visaUngdomsRad
    ? `<div class="resultat-rad highlight ungdom">
        <span class="label">e) Straffmätningsvärde efter ungdomsreduktion (29 kap. 7 § BrB,
          ${res.alderVidBrott} år vid gärningstillfället, ${regelText} — faktor ${arSpann ? `${Math.round(res.ungdomsfraktionMin * 100)}–` : ''}${Math.round(res.ungdomsfraktion * 100)} %)</span>
        <span class="varde">${arSpann ? `${formatTal(res.straffmatningsvardeMin)}–` : ''}${formatManader(res.straffmatningsvarde)}</span>
      </div>`
    : '';
  const bara14 = res.alderVidBrott >= 14;
  const alderNotis = res.ejStraffbara.length > 0
    ? `<p class="resultat-notis-golv"><strong>Observera:</strong> ${bara14
        ? `en 14-åring kan inte dömas till påföljd för ${[...new Set(res.ejStraffbara.map((b) =>
            esc(skalaFor(state.straffskalor, b.typId).namn.toLowerCase()) + datumText(b)))].join(', ')}. 14 år räcker bara
          för brott med minst 4 års fängelse i straffskalan, begångna från den 10 september 2026
          (1 kap. 6 § BrB).${res.ejStraffbara.length < res.sorterade.length ? ' Beräkningen stämmer först när de brotten har tagits bort.' : ''}`
        : 'den som var under 14 år vid brottet kan inte dömas till påföljd (1 kap. 6 § BrB). Beräkningen gäller en vuxen.'}</p>`
    : '';
  const botesNotis = res.golvManader === 0 && res.justeratResultat < state.allmantGolvManader
    ? `<p class="resultat-notis-golv"><strong>Bötesnivå:</strong> straffvärdet är under en månad. Fängelse kan inte
        dömas ut på kortare tid än så, så det motsvarar böter.</p>`
    : visaUngdomsRad && res.straffmatningsvarde < state.allmantGolvManader
    ? `<p class="resultat-notis-golv"><strong>Bötesnivå:</strong> efter ungdomsreduktionen är straffet under en månad.
        Det motsvarar böter eller en ungdomspåföljd.</p>`
    : '';
  // Skrivs ut bara när schablonen sannolikt är för mild: prop. 2025/26:293 s. 268.
  const grovtBrottNotis = visaUngdomsRad && res.sorterade.some((b) => !harAldreUngdomsregler(b) && skalaForBrott(state.straffskalor, b).max_manader >= 144)
    ? `<p class="resultat-notis-golv"><strong>Observera:</strong> för brott med minst 12 års fängelse som maxstraff ska
        ungdomsreduktionen ofta vara mindre än schablonen. Straffet kan därför bli längre än beräkningen visar.</p>`
    : '';
  const livstidNotis = res.livstidMojligt
    ? `<p class="resultat-notis-golv"><strong>Livstid kan dömas ut:</strong> mer än ett av brotten har 12 års fängelse som
        maxstraff. Rätten får då döma till livstid (26 kap. 2 § fjärde stycket BrB). Taket i beräkningen gäller bara
        tidsbestämda straff. För livstid krävs att brotten tillsammans är lika allvarliga som ett enskilt brott
        som ger livstid.</p>`
    : '';
  // Förklarar spannet i rad e, och varför en 18-20-åring kan sakna reduktion för vissa brott.
  const undantagna = res.sorterade.filter((b) => undantagetFranAldreReduktion(res.alderVidBrott, b, state.straffskalor));
  const ungdomsNotiser = [];
  if (visaUngdomsRad && arSpann && blandadeDatum) {
    ungdomsNotiser.push(`brotten har begåtts både före och efter den 10 september 2026, då ungdomsreduktionen blev
      mindre. Det lägre värdet efter ungdomsreduktion gäller om allt bedöms enligt de äldre reglerna, det högre om allt bedöms enligt de nya.
      Det finns ingen fast formel för hur de vägs samman. Ju mer av straffvärdet som kommer från de nyare brotten,
      desto närmare det högre värdet.`);
  }
  if (undantagna.length > 0) {
    ungdomsNotiser.push(`18–20-åringar får ingen ungdomsreduktion för brott med minst 1 års fängelse i straffskalan
      eller ett straffvärde på minst 1 år. Det gäller här ${[...new Set(undantagna.map((b) =>
        esc(skalaFor(state.straffskalor, b.typId).namn.toLowerCase())))].join(', ')}.${visaUngdomsRad && arSpann && !blandadeDatum
        ? ' Resultatet visas därför som ett spann. Ju mer av straffvärdet som kommer från de brotten, desto närmare det högre värdet.' : ''}`);
  }
  const ungdomsNotis = ungdomsNotiser
    .map((text) => `<p class="resultat-notis-golv"><strong>Observera:</strong> ${text}</p>`).join('');
  const langSerieNotis = !arAndelsmodell && res.sorterade.length > LANG_SERIE_ANTAL
    ? `<p class="resultat-notis-golv"><strong>Osäkert resultat:</strong> här finns fler än ${LANG_SERIE_ANTAL} brott. Det
        finns få domar att jämföra med vid så många brott, så resultatet är en grov uppskattning. Jämför med
        liknande domar.</p>`
    : '';
  const under = res.sorterade.filter((b) => b.underMinimum);
  // 23 kap. 1 § tredje stycket BrB: försök kan inte ge böter om minimistraffet är minst två år.
  const minstTvaAr = under.some((b) => skalaForBrott(state.straffskalor, b).min_manader >= 24);
  const underNotis = under.length > 0
    ? `<p class="resultat-notis-golv"><strong>Under minimistraffet:</strong> straffvärdet för ${uppraknat([...new Set(under.map((b) =>
        esc(skalaFor(state.straffskalor, b.typId).namn.toLowerCase())))])} är lägre än straffskalan. Det
        förutsätter till exempel försök, medhjälp i mindre mån eller förmildrande omständigheter (23 kap. och
        29 kap. 3 § BrB).${minstTvaAr ? ' Försök till brott med minst 2 års minimistraff kan inte ge böter.' : ''}</p>`
    : '';
  const spannRad = res.spann
    ? `<div class="resultat-rad">
        <span class="label">Troligt spann för c${visaUngdomsRad ? ', före ungdomsreduktion' : ''} — domstolar bedömer olika</span>
        <span class="varde">${formatTal(res.spann.min)}–${formatManader(res.spann.max)}</span>
      </div>`
    : '';
  const notiser = [underNotis, langSerieNotis, livstidNotis, botesNotis, alderNotis, ungdomsNotis, grovtBrottNotis, golvNotis];
  senasteResultat.notiser = notiser;
  container.innerHTML = `
    <div class="resultat-rad">
      <span class="label">a) Ren kumulation (summa av alla straffvärden)</span>
      <span class="varde">${formatManader(res.renKumulation)}</span>
    </div>
    <div class="resultat-rad">
      <span class="label">b) ${modellLabel} (viktad summa, före tak/golv)</span>
      <span class="varde">${formatManader(res.halveringssumma)}</span>
    </div>
    <div class="resultat-rad warn">
      <span class="label">c) Tak enligt 26 kap. 2 § BrB (${res.takRegel === 'aldre'
        ? 'äldre lydelse: svåraste maxstraffet plus 1, 2 eller 4 år'
        : 'dubblerat maxstraff'}, dock högst summan av maxstraffen/18 år) — tak ${formatManader(res.takManader)}, ${res.golvManader > 0 ? `golv ${formatManader(res.golvManader)}` : 'inget golv eftersom straffet kan stanna vid böter'}
        (svåraste brott: ${res.svarasteTyp ? esc(res.svarasteTyp.namn) : '–'})</span>
      <span class="varde">${formatManader(res.justeratResultat)}</span>
    </div>
    ${spannRad}
    <div class="resultat-rad highlight">
      <span class="label">d) Mängdrabatt (ren kumulation → justerat resultat)</span>
      <span class="varde">${formatManader(mangdrabattManader)} (${mangdrabattProcent.toFixed(1).replace('.', ',')} %)</span>
    </div>
    ${ungdomsRad}
    ${notiser.join('')}
    <p class="resultat-not">Justerat resultat = ${modellLabelGenitiv} summa, begränsat till intervallet [golv, tak].
      Mängdrabatten (d) är a) minus c) räknat på de avrundade talen ovan, så att siffrorna går ihop
      vid kontrollräkning. Förenklad modell — den faktiska straffmätningen görs av domstolen utifrån
      samtliga omständigheter i det enskilda fallet.${res.spann
        ? ' Spannet bygger på en jämförelse med riktiga domar, där domstolens straffvärde hamnade inom spannet i ungefär nio av tio jämförelser (med 20&nbsp;% golv).'
        : ''}${visaUngdomsRad
        ? ' Ungdomsreduktionen (e) är en vägledande praxis-skala, inte en lagfäst tabell — det enskilda fallet kan motivera avvikelse.'
        : ''}</p>
  `;
}

// ---- Referensdomar & förklaringar ----

async function laddaReferensdomar() {
  const statusEl = document.getElementById('refs-status');
  try {
    const data = await hamtaJson('data/referensdomar.json');
    state.referensdomar = data.referensdomar || [];
    const antalRefs = state.referensdomar.length;
    statusEl.textContent = antalRefs > 0
      ? `${antalRefs} ${antalRefs === 1 ? 'referensdom hittad och sparad' : 'referensdomar hittade och sparade'} i cachen.`
      : 'Inga referensdomar har hittats och verifierats ännu. Sök manuellt via länkarna i den förklarande sektionen tills vidare.';
    renderTackning();
    renderReferensdomar();
  } catch (e) {
    statusEl.textContent = 'Kunde inte hämta referensdomar från backend.';
  }
}

function renderTackning() {
  const container = document.getElementById('tackning-lista');
  if (!container) return;
  const rader = analyseraTackning(state.referensdomar, state.straffskalor, state.forklarandeKallor);
  container.innerHTML = rader.map((r) => {
    const brist = r.flerfaldighet === 0 && r.doktrin === 0;
    const delar = [];
    if (r.totalt > 0) {
      delar.push(`${r.flerfaldighet} flerfaldighetsexempel${r.gransdragning > 0 ? `, ${r.gransdragning} gränsdragningsmål` : ''}`);
    }
    // Länkar direkt till doktrinkällorna här, i stället för att bara visa ett antal och
    // låta läsaren leta upp dem själv i "Bakgrundskällor"-panelen längre ner.
    const doktrinKallor = state.forklarandeKallor.filter((f) => (f.brottstyper || []).includes(r.id));
    if (doktrinKallor.length > 0) {
      const lankar = doktrinKallor.map((f, i) => {
        const text = doktrinKallor.length > 1 ? `[${i + 1}]` : esc(f.kalla);
        return `<a href="${esc(f.kalla_url)}" target="_blank" rel="noopener" class="tackning-doktrinlank" title="${esc(`${f.kalla}: ${f.titel}`)}">${text}</a>`;
      }).join(' ');
      delar.push(`${r.doktrin} doktrin-/förarbets${r.doktrin > 1 ? 'källor' : 'källa'} (${lankar})`);
    }
    const detaljer = delar.length > 0 ? delar.join(' · ') : 'inga referensdomar eller doktrinkällor ännu';
    return `
      <div class="tackning-rad${brist ? ' tackning-brist' : ''}">
        <span class="tackning-namn">${esc(r.namn)}</span>
        <span class="tackning-siffror">${detaljer}</span>
      </div>
    `;
  }).join('');
}

function byggReferensdomLi(r, poang) {
  const li = document.createElement('li');
  if (!r.tillganglig) li.classList.add('otillganglig');
  const verifText = {
    manuell_fulltext: 'Manuellt verifierad (fulltext läst)',
    manuell_pressmeddelande: 'Manuellt verifierad (pressmeddelande)',
    manuell_nyhetsartikel: 'Manuellt verifierad (nyhetsartikel, ej primärkälla)',
  }[r.verifieringsstatus] || 'Maskinellt tolkad';
  const verifClass = r.verifieringsstatus.startsWith('manuell') ? 'verif-manuell' : 'verif-maskin';
  const flerfaldighetTagg = r.flerfaldighetsexempel
    ? '<span class="verif-badge tagg-flerfaldighet">Flerfaldighetsexempel</span>'
    : '<span class="verif-badge tagg-gransdragning">Gränsdragning/enstaka brott</span>';
  li.innerHTML = `
    <div class="ref-id">${esc(r.id)}
      <span class="verif-badge ${verifClass}">${verifText}</span>
      ${flerfaldighetTagg}
      ${poang > 0 ? '<span class="verif-badge verif-relevant">Relevant för dina brott</span>' : ''}
      ${!r.tillganglig ? '<span class="otillganglig-tagg"> · källan ej nåbar just nu</span>' : ''}
    </div>
    <div class="ref-meta">${esc(r.domstol)} · Källa: ${esc(r.kalla)}</div>
    <p class="ref-sammanfattning">${esc(r.brott_sammanfattning)}${r.straffvarde_text ? ' — ' + esc(r.straffvarde_text) : ''}</p>
    <a class="ref-link" href="${esc(r.kalla_url)}" target="_blank" rel="noopener">Läs originalkällan ↗</a>
  `;
  return li;
}

const MAX_RELEVANTA_DOMAR = 5;

function renderReferensdomar() {
  const ul = document.getElementById('refs-lista');
  const ulOvriga = document.getElementById('refs-lista-ovriga');
  const detaljerOvriga = document.getElementById('refs-ovriga-details');
  const summaryOvriga = document.getElementById('refs-ovriga-summary');
  const bristNotis = document.getElementById('refs-brist-notis');
  const tomNotis = document.getElementById('refs-tom-notis');
  ul.innerHTML = '';
  ulOvriga.innerHTML = '';

  if (state.referensdomar.length === 0) {
    bristNotis.hidden = true;
    tomNotis.hidden = true;
    detaljerOvriga.hidden = true;
    document.getElementById('refs-visa-fler').hidden = true;
    renderPm([]);
    return;
  }

  const valdaTyper = new Set(state.brott.map((b) => b.typId));
  const svaraste = senasteResultat?.res.sorterade[0]?.typId;
  const rader = state.referensdomar
    .map((r, ursprungsindex) => ({ r, ursprungsindex, poang: relevansPoang(r, valdaTyper, svaraste) }))
    .sort((a, b) => b.poang - a.poang || a.ursprungsindex - b.ursprungsindex);

  // Bara de faktiskt relevanta domarna visas direkt - resten (eller allihop, om inget
  // brott är tillagt ännu) hamnar i en utfällbar lista i stället för att alla ~30
  // referensdomar alltid skulle behöva skrollas igenom.
  const relevanta = rader.filter((rad) => rad.poang > 0);
  const ovriga = rader.filter((rad) => rad.poang === 0);
  const ingaBrottAnnu = valdaTyper.size === 0;

  if (ingaBrottAnnu) {
    tomNotis.hidden = false;
    bristNotis.hidden = true;
  } else if (relevanta.length === 0) {
    tomNotis.hidden = true;
    bristNotis.hidden = false;
    bristNotis.innerHTML = '<strong>Inga referensdomar täcker dina tillagda brottstyper ännu.</strong> ' +
      'Fäll ut listan nedan för att se samtliga referensdomar som jämförelsematerial.';
  } else {
    tomNotis.hidden = true;
    bristNotis.hidden = true;
  }

  // Med över 90 domar kan ett enda brott ge tio träffar eller fler. De bäst matchande visas
  // direkt, resten med ett klick, så att sidan inte blir lång.
  const synliga = state.visaAllaRelevanta ? relevanta : relevanta.slice(0, MAX_RELEVANTA_DOMAR);
  for (const { r, poang } of synliga) ul.appendChild(byggReferensdomLi(r, poang));
  renderPm(synliga.map(({ r }) => r));
  const visaFler = document.getElementById('refs-visa-fler');
  visaFler.hidden = relevanta.length <= MAX_RELEVANTA_DOMAR;
  visaFler.textContent = state.visaAllaRelevanta
    ? 'Visa färre'
    : `Visa alla ${relevanta.length} relevanta domar`;
  visaFler.onclick = () => {
    state.visaAllaRelevanta = !state.visaAllaRelevanta;
    renderReferensdomar();
  };
  for (const { r, poang } of ovriga) ulOvriga.appendChild(byggReferensdomLi(r, poang));

  detaljerOvriga.hidden = ovriga.length === 0;
  if (ovriga.length > 0) {
    summaryOvriga.textContent = relevanta.length > 0
      ? `Visa ${ovriga.length} ytterligare referensdomar (mindre relevanta för dina brott)`
      : `Visa alla ${ovriga.length} referensdomar`;
  }
}

async function laddaForklaringar() {
  const container = document.getElementById('forklaring-lista');
  try {
    const data = await hamtaJson('data/forklarande-kallor.json');
    const rader = data.forklarande_kallor || [];
    state.forklarandeKallor = rader;
    renderTackning();
    renderReferensdomar(); // utskriften hänvisar till principdomarna
    container.innerHTML = '';
    if (rader.length === 0) {
      container.innerHTML = '<p class="tom-lista">Inga förklarande källor cachade ännu.</p>';
      return;
    }
    // HD-domar är primärkällor och visas därför vid referensdomarna, inte bland Lawline-svaren.
    const arPrincipdom = (f) => f.kalla === 'Högsta domstolen';
    const principLista = document.getElementById('principdomar-lista');
    principLista.innerHTML = '';
    const antalPrincip = rader.filter(arPrincipdom).length;
    document.getElementById('principdomar-details').hidden = antalPrincip === 0;
    document.getElementById('principdomar-summary').textContent =
      `HD om mängdrabatt, påföljd och uppsåt: ${antalPrincip} vägledande domar`;
    for (const f of rader) {
      const div = document.createElement('div');
      div.className = 'forklaring-item';
      if (!f.tillganglig) div.classList.add('otillganglig');
      const granskningTagg = f.granskningsdjup === 'snippet'
        ? '<span class="verif-badge verif-maskin">Endast sökmotorutdrag, ej öppnad</span>'
        : '<span class="verif-badge verif-manuell">Fulltext läst</span>';
      div.innerHTML = `
        <h4>${esc(f.titel)} ${granskningTagg}${!f.tillganglig ? '<span class="otillganglig-tagg"> · källan ej nåbar just nu</span>' : ''}</h4>
        <p>${esc(f.sammanfattning)}</p>
        <a class="ref-link" href="${esc(f.kalla_url)}" target="_blank" rel="noopener">${esc(f.kalla)} ↗</a>
      `;
      (arPrincipdom(f) ? principLista : container).appendChild(div);
    }
  } catch (e) {
    container.innerHTML = '<p class="tom-lista">Kunde inte hämta förklarande källor.</p>';
  }
}

init().catch((e) => {
  console.error(e);
  document.getElementById('resultat').innerHTML =
    '<p class="tom-lista">Kalkylatorn kunde inte laddas. Kontrollera anslutningen och ladda om sidan.</p>';
});

// Litet felsökningsfönster för manuell testning i webbläsarkonsolen - type="module" gör att
// dessa symboler annars inte skulle vara nåbara utanför modulen.
window.__debug = { state, rakenOmOchRendera };
