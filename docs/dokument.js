// Panel 4: läs in filer, välj argument och skriv ett utkast. Allt sparas i webbläsarens
// egen databas (IndexedDB) på datorn. Inget skickas någonstans.

import { escapaHtml as esc, skalaFor } from './calc.js';
import { lasFil, saknadTextNotis, skapaDocx } from './filer.js';
import { analysera, forKlient } from './analys.js';
import { GRUPPER } from './argument.js';
import { byggKontext, foreslaArgument, hittaInvandningar, byggUtkast } from './utkast.js';

const el = (id) => document.getElementById(id);
const FALT = { typ: 'dok-typ', installning: 'dok-installning', malnr: 'dok-malnr', domstol: 'dok-domstol', klient: 'dok-klient' };
const TOMT = () => ({ filer: [], val: { typ: 'yttrande', installning: '', malnr: '', domstol: '', klient: '' }, auto: {}, kryss: {}, html: '', redigerat: false });

let lage = TOMT();
let koppling; // { underlag(), valjBrottstyp(id), sattAlder(ar), aterstallPm() } från app.js
let fakta;
let argument = [];

// ---- Regler utan DOM, testas i dokument.test.js ----

// Fyller i det som hittats i filerna. auto säger vilka fält appen har fyllt i. De följer filerna,
// medan det användaren själv har skrivit får stå kvar.
export function fyllFalt(val, auto, fakta) {
  const ut = { val: { ...val }, auto: { ...auto } };
  for (const falt of ['malnr', 'domstol', 'klient']) {
    if (val[falt] && !auto[falt]) continue;
    ut.val[falt] = fakta[falt];
    ut.auto[falt] = Boolean(fakta[falt]);
  }
  return ut;
}

// Frågar bara när användaren har ändrat i utkastet för hand.
export const farErsattaUtkast = (l, fraga) => !l.html || !l.redigerat || fraga();

// Läget som sparats i webbläsaren. Äldre lägen saknar uppgift om utkastet är redigerat.
export const aterstallLage = (sparat) => ({ ...TOMT(), ...sparat, redigerat: sparat?.redigerat ?? Boolean(sparat?.html) });

// ---- Lagring ----

function databas(lagesTyp, gor) {
  return new Promise((klar, fel) => {
    const oppna = indexedDB.open('mangdrabatt-dokument', 1);
    oppna.onupgradeneeded = () => oppna.result.createObjectStore('lage');
    oppna.onerror = () => fel(oppna.error);
    oppna.onsuccess = () => {
      const db = oppna.result;
      const t = db.transaction('lage', lagesTyp);
      const fraga = gor(t.objectStore('lage'));
      t.oncomplete = () => { db.close(); klar(fraga.result); };
      t.onabort = () => { db.close(); fel(t.error); };
    };
  });
}

async function spara() {
  try {
    await databas('readwrite', (s) => s.put(lage, 'aktuellt'));
  } catch {
    visaStatus('Webbläsaren tillåter inte att något sparas, till exempel i privat läge. Spara utkastet som Word-fil.', true);
  }
}

function visaStatus(text, arFel = false) {
  el('dok-status').textContent = text;
  el('dok-status').classList.toggle('dok-fel', arFel);
}

// ---- Filer ----

async function taEmotFiler(filer) {
  const fel = [];
  for (const [i, fil] of [...filer].entries()) {
    visaStatus(`Läser ${fil.name} (${i + 1} av ${filer.length}) …`);
    try {
      const last = await lasFil(fil);
      lage.filer = [...lage.filer.filter((f) => f.namn !== last.namn), last];
    } catch (e) {
      fel.push(`${fil.name}: ${e.message}`);
    }
  }
  el('dok-filer').value = '';
  visaStatus(fel.join(' '), fel.length > 0);
  filernaAndrades();
}

function filernaAndrades() {
  // Text som skrivits i ett fält som ännu har fokus har inte sparats än.
  for (const namn of Object.keys(FALT)) lasFalt(namn);
  analyseraFiler();
  Object.assign(lage, fyllFalt(lage.val, lage.auto, fakta));
  visaFalt();
  uppdateraDokument();
  spara();
}

function lasFalt(namn) {
  const varde = el(FALT[namn]).value.trim();
  if (varde === lage.val[namn]) return;
  lage.val[namn] = varde;
  lage.auto[namn] = false;
}

function analyseraFiler() {
  fakta = analysera(lage.filer, koppling.underlag().straffskalor);
}

// Används av AI-panelen i den lokala servern (backend/privat).
export const inlastaFiler = () => lage.filer;

// ---- Rendering ----

function visaFalt() {
  for (const [namn, id] of Object.entries(FALT)) el(id).value = lage.val[namn];
}

function renderFiler() {
  el('dok-fillista').innerHTML = lage.filer.map((f, i) => `<li>${esc(f.namn)} <span class="brott-meta">${f.sidor.length} ${f.sidor.length === 1 ? 'sida' : 'sidor'}</span>
    <button type="button" class="btn-secondary" data-ta-bort="${i}" aria-label="Ta bort ${esc(f.namn)}">Ta bort</button>
    ${f.utanText ? `<span class="dok-fel dok-saknas">${esc(saknadTextNotis(f))}</span>` : ''}</li>`).join('');
  el('dok-rensa').hidden = lage.filer.length === 0 && !lage.html;
}

function renderHittat({ straffskalor }) {
  const rader = fakta.atalspunkter.length > 0
    ? fakta.atalspunkter.map((p) => ({ typId: p.typId, text: `Åtalspunkt${p.datum ? ` ${p.datum}` : ''}${p.sida ? `, s. ${p.sida}` : ''}` }))
    : fakta.brott.slice(0, 8).map((b) => ({ typId: b.typId, text: `nämns ${b.antal} ${b.antal === 1 ? 'gång' : 'gånger'}` }));
  el('dok-hittat').hidden = lage.filer.length === 0;
  el('dok-hittat-lista').innerHTML = (rader.map((r) => `<li>${esc(skalaFor(straffskalor, r.typId).namn)} <span class="brott-meta">${esc(r.text)}</span>
      <button type="button" class="btn-secondary" data-valj="${esc(r.typId)}">Välj i kalkylatorn</button></li>`).join('')
    || '<li>Inga av kalkylatorns brottstyper hittades. Välj argument själv nedan.</li>')
    + fakta.tilltalade.filter((t) => t.alder != null).map((t) => `<li>${fakta.tilltalade.length > 1 ? `${esc(t.namn)}, ålder` : 'Ålder'} vid första brottet: ${t.alder} år
      <button type="button" class="btn-secondary" data-alder="${t.alder}">Använd i kalkylatorn</button></li>`).join('')
    + (fakta.tilltalade.length > 1 ? `<li class="brott-meta">Flera tilltalade: ${esc(fakta.tilltalade.map((t) => t.namn).join('; '))}. Skriv din klients namn under Uppgifter, så används rätt ålder i utkastet.</li>` : '');
}

function renderArgument() {
  const rad = (a) => `<li><label><input type="checkbox" data-argument="${a.id}" ${arVald(a) ? 'checked' : ''}>
    <span>${esc(a.rubrik)}${a.lagrum ? ` <span class="brott-meta">· ${esc(a.lagrum)}</span>` : ''}
    ${a.traffar.slice(0, 1).map((t) => `<span class="dok-citat">”${esc(t.citat)}” ${esc(t.fil)}${t.sida ? `, s. ${t.sida}` : ''}</span>`).join('')}</span></label></li>`;
  const lista = (urval) => GRUPPER.map((namn, i) => {
    const delar = urval.filter((a) => a.grupp === i);
    return delar.length > 0 ? `<h4>${namn}</h4><ul>${delar.map(rad).join('')}</ul>` : '';
  }).join('');
  const foreslagna = argument.filter((a) => a.foreslagen);
  const ovriga = argument.filter((a) => !a.foreslagen);
  el('dok-foreslagna').innerHTML = lista(foreslagna)
    || '<p class="panel-note">Inga förslag ännu. Lägg in filer eller brott, eller välj själv under Fler argument.</p>';
  el('dok-ovriga').innerHTML = lista(ovriga);
  el('dok-ovriga-rubrik').textContent = `Fler argument (${ovriga.length})`;
  el('dok-ovriga-details').hidden = ovriga.length === 0;
}

const arVald = (a) => lage.kryss[a.id] ?? a.foreslagen;

function renderUtkast() {
  el('dok-resultat').hidden = !lage.html;
  el('dok-utkast').innerHTML = lage.html;
  el('dok-skriv').textContent = lage.html ? 'Skriv om utkastet' : 'Skriv utkast';
  el('dok-skriv-notis').hidden = !lage.html;
}

const kontext = (res) => byggKontext({ res, fakta: forKlient(fakta, lage.val.klient), installning: lage.val.installning });
const fragaOmUtkast = (fraga) => farErsattaUtkast(lage, () => window.confirm(fraga));

// Anropas av app.js varje gång beräkningen ändras. Utkastet skrivs inte om av sig självt.
export function uppdateraDokument() {
  if (!koppling || !fakta) return;
  const underlag = koppling.underlag();
  argument = foreslaArgument(lage.filer, kontext(underlag.res));
  renderFiler();
  renderHittat(underlag);
  renderArgument();
}

function skrivUtkast() {
  if (!fragaOmUtkast('Du har ändrat i utkastet. Vill du skriva om det? Dina ändringar försvinner.')) return;
  const { res, straffskalor, referensdomar, forklarandeKallor } = koppling.underlag();
  const kallor = new Map([
    ...referensdomar.map((r) => [r.id, { namn: r.id, url: r.kalla_url }]),
    ...forklarandeKallor.map((k) => [k.id, { namn: /\((NJA [^)]+)\)$/.exec(k.titel)?.[1] ?? k.titel, url: k.kalla_url }]),
  ]);
  lage.html = byggUtkast({
    val: lage.val, fakta, ctx: kontext(res), argument: argument.filter(arVald),
    invandningar: hittaInvandningar(lage.filer), res, straffskalor, referensdomar, kallor,
    datum: new Date().toLocaleDateString('sv-SE', { year: 'numeric', month: 'long', day: 'numeric' }),
  });
  lage.redigerat = false;
  renderUtkast();
  renderFiler();
  spara();
  el('dok-resultat').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---- Utskrift och Word ----

function skrivUt() {
  const pm = el('pm');
  pm.innerHTML = el('dok-utkast').innerHTML;
  pm.classList.add('pm-utkast');
  document.body.classList.add('har-pm');
  window.addEventListener('afterprint', () => { pm.classList.remove('pm-utkast'); koppling.aterstallPm(); }, { once: true });
  window.print();
}

function textdelar(nod, stil = {}) {
  return [...nod.childNodes].flatMap((n) => {
    if (n.nodeType === Node.TEXT_NODE) return [{ ...stil, text: n.data.replace(/[ \t\r\n]+/g, ' ') }];
    if (n.nodeType !== Node.ELEMENT_NODE) return [];
    if (n.tagName === 'BR') return [{ text: '\n' }];
    return textdelar(n, {
      fet: stil.fet || n.tagName === 'STRONG' || n.tagName === 'B',
      kursiv: stil.kursiv || n.tagName === 'EM' || n.tagName === 'I',
      fyll: stil.fyll || n.tagName === 'MARK',
    });
  });
}

// Tar bort mellanslag i början och slutet av stycket, som annars följer med från HTML-koden.
function putsa(delar) {
  const ut = delar.filter((d) => d.text);
  if (ut.length > 0) {
    ut[0].text = ut[0].text.trimStart();
    ut.at(-1).text = ut.at(-1).text.trimEnd();
  }
  return ut.filter((d) => d.text);
}

export function utkastTillBlock(rot) {
  return [...rot.children].flatMap((n) => {
    if (n.matches('h1, h2, h3')) return [{ stil: n.tagName.toLowerCase(), nySida: n.matches('.pm-nysida'), delar: putsa(textdelar(n)) }];
    if (n.matches('hr')) return [];
    if (n.matches('dl')) {
      return [...n.querySelectorAll('dt')].map((dt) => ({
        stil: 'text', delar: [...putsa(textdelar(dt)).map((d) => ({ ...d, text: `${d.text} ` })), ...putsa(textdelar(dt.nextElementSibling ?? dt.cloneNode()))],
      }));
    }
    if (n.matches('.pm-underskrift')) {
      return [...n.children].map((s) => ({ stil: 'text', delar: [{ text: `\n________________________________\n${s.textContent}` }] }));
    }
    const inre = n.matches('.pm-dom') ? [...n.children].map((p) => putsa(textdelar(p))) : [putsa(textdelar(n))];
    return [{ stil: n.matches('.pm-stycke') ? 'num' : 'text', delar: inre.flatMap((d, i) => (i > 0 ? [{ text: '\n' }, ...d] : d)) }];
  }).filter((b) => b.delar.length > 0);
}

function sparaSomWord() {
  const lank = document.createElement('a');
  lank.href = URL.createObjectURL(skapaDocx(utkastTillBlock(el('dok-utkast'))));
  lank.download = `utkast-${new Date().toLocaleDateString('sv-SE')}.docx`;
  lank.click();
  setTimeout(() => URL.revokeObjectURL(lank.href), 10000);
}

// ---- Start ----

export async function startaDokument(k) {
  koppling = k;
  try {
    lage = aterstallLage(await databas('readonly', (s) => s.get('aktuellt')));
  } catch { /* Lagring saknas, t.ex. i privat läge. Panelen fungerar ändå. */ }
  analyseraFiler();
  visaFalt();
  renderUtkast();
  uppdateraDokument();

  const yta = el('dok-slapp');
  el('dok-filer').addEventListener('change', (e) => { if (e.target.files.length > 0) taEmotFiler(e.target.files); });
  for (const typ of ['dragenter', 'dragover']) yta.addEventListener(typ, (e) => { e.preventDefault(); yta.classList.add('dok-over'); });
  for (const typ of ['dragleave', 'drop']) yta.addEventListener(typ, () => yta.classList.remove('dok-over'));
  yta.addEventListener('drop', (e) => { e.preventDefault(); if (e.dataTransfer.files.length > 0) taEmotFiler(e.dataTransfer.files); });

  for (const [namn, id] of Object.entries(FALT)) {
    // Inställningen och klienten påverkar vilka argument som föreslås.
    el(id).addEventListener('change', () => { lasFalt(namn); uppdateraDokument(); spara(); });
  }
  el('dok-panel').addEventListener('click', (e) => {
    const { taBort, valj, alder } = e.target.dataset;
    if (taBort != null) {
      lage.filer.splice(Number(taBort), 1);
      filernaAndrades();
    } else if (valj) koppling.valjBrottstyp(valj);
    else if (alder) koppling.sattAlder(Number(alder));
  });
  el('dok-panel').addEventListener('change', (e) => {
    if (!e.target.dataset.argument) return;
    lage.kryss[e.target.dataset.argument] = e.target.checked;
    spara();
  });
  el('dok-skriv').addEventListener('click', skrivUtkast);
  el('dok-skriv-ut').addEventListener('click', skrivUt);
  el('dok-word').addEventListener('click', sparaSomWord);
  el('dok-rensa').addEventListener('click', () => {
    if (!fragaOmUtkast('Du har ändrat i utkastet. Vill du rensa filerna och utkastet?')) return;
    lage = TOMT();
    databas('readwrite', (s) => s.clear()).catch(() => {});
    visaStatus('');
    analyseraFiler();
    visaFalt();
    renderUtkast();
    uppdateraDokument();
  });
  let vantar;
  el('dok-utkast').addEventListener('input', () => {
    lage.html = el('dok-utkast').innerHTML;
    lage.redigerat = true;
    clearTimeout(vantar);
    vantar = setTimeout(spara, 400);
  });
}
