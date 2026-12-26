// Panel 5: fråga AI om ett fall. Laddas bara av den lokala servern (backend/src/lokalApp.js).

import { escapaHtml as esc } from '../calc.js';
import { inlastaFiler } from '../dokument.js';
import { tillHtml } from './format.js';
import { saknadTextNotis } from '../filer.js';
import { nastaSteg } from './granskning.js';

document.getElementById('dok-panel').insertAdjacentHTML('afterend', `
  <section class="panel panel-full" id="ai-panel" aria-labelledby="ai-heading">
    <h2 id="ai-heading">5. Fråga AI om ditt fall <span class="badge">Bara på din dator</span></h2>
    <p class="panel-note">Beskriv fallet, så letar AI:n upp de domar i databasen som liknar mest och förklarar vad som
      talar för och emot. Den kan ha fel. Läs domarna i original innan du använder dem.</p>
    <p class="panel-note"><strong>Det här lämnar datorn.</strong> Texten anonymiseras först och du får granska den.
      När du klickar på Skicka går den till Anthropic, som sparar den i 30 dagar.</p>
    <p id="ai-inloggning" class="panel-note dok-fel" hidden>Du behöver logga in hos Anthropic först. Se avsnittet AI-chatt i README.</p>
    <div id="ai-samtal" role="log" aria-label="Samtal"></div>
    <label for="ai-text" id="ai-etikett">Beskriv fallet</label>
    <textarea id="ai-text" rows="7"></textarea>
    <div id="ai-hela-falt" class="ai-hela">
      <label><input type="checkbox" id="ai-hela" aria-describedby="ai-hela-hint"> Sök i hela databasen</label>
      <p id="ai-hela-hint" class="panel-note">Dyrare. Annars väljer en billigare AI först ut de domar som passar bäst, och kan då missa någon.</p>
    </div>
    <p id="ai-status" class="panel-note" role="status"></p>
    <div class="dok-knappar">
      <button type="button" id="ai-skicka" class="btn-primary">Granska före sändning</button>
      <button type="button" id="ai-filer" class="btn-secondary">Hämta text från filerna i panel 4</button>
      <button type="button" id="ai-ny" class="btn-secondary" hidden>Nytt fall</button>
    </div>
  </section>`);
document.querySelector('.footer > p').textContent = 'Ingen inloggning. Beräkningar och inlästa filer stannar i webbläsaren. Bara det du skickar i panel 5 lämnar datorn.';

const el = (id) => document.getElementById(id);
const EXEMPEL = 'Till exempel: 20-åring, åtalad för två stölder och ett rån under samma vecka. Erkänner stölderna men förnekar rånet. Tidigare ostraffad.';
const kallor = new Map();
let maxTecken = 300000;
let samtalsId = null;
let granskad = null; // den text som användaren har fått granska
let skickat = ''; // det som skickats i samtalet, så att nya namn får nya nummer
let upptagen = false;
let priser = null; // uppskattad kostnad för den granskade texten, med och utan hela databasen
let osakraNamn = [];

const status = (text, arFel = false) => {
  el('ai-status').textContent = text;
  el('ai-status').classList.toggle('dok-fel', arFel);
};

function visaLage() {
  const steg = nastaSteg(el('ai-text').value, granskad);
  el('ai-skicka').textContent = { skicka: 'Skicka till AI', 'granska-igen': 'Granska ändringarna' }[steg]
    ?? (samtalsId ? 'Skicka' : 'Granska före sändning');
  el('ai-text').readOnly = upptagen;
  el('ai-skicka').disabled = upptagen;
  el('ai-ny').hidden = !el('ai-samtal').hasChildNodes();
  el('ai-filer').hidden = samtalsId !== null;
  el('ai-hela-falt').hidden = samtalsId !== null;
  el('ai-hela').disabled = upptagen;
  el('ai-etikett').textContent = samtalsId ? 'Ställ en följdfråga' : 'Beskriv fallet';
  el('ai-text').placeholder = samtalsId ? 'Till exempel: Vilken av domarna talar starkast emot oss?' : EXEMPEL;
  el('ai-text').rows = samtalsId && granskad === null ? 3 : 7;
}

async function anropa(vag, data) {
  const svar = await fetch(vag, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!svar.ok) throw new Error((await svar.json().catch(() => ({}))).fel ?? 'Den lokala servern svarar inte.');
  return svar;
}

const kostnadText = (kronor) => (kronor < 1 ? 'under 1 kr' : `ca ${Math.round(kronor)} kr`);
const visaGranskning = () => status(`Läs igenom texten och ta bort allt som kan peka ut någon.${osakraNamn.length > 0 ? ` Kan vara namn: ${osakraNamn.join(', ')}.` : ''} Uppskattad kostnad: ${kostnadText(el('ai-hela').checked ? priser.kronorHela : priser.kronor)}.`);

// Anonymiserar texten och visar den. Följdfrågor där inget behövde ändras skickas direkt.
async function granska() {
  const fore = el('ai-text').value;
  const { text, osakra, ...pris } = await (await anropa('api/anonymisera', { text: fore, tidigare: skickat, id: samtalsId })).json();
  const oandrad = text === fore && osakra.length === 0;
  el('ai-text').value = text;
  // Läses tillbaka ur rutan, eftersom webbläsaren kan ändra radbrytningar.
  granskad = el('ai-text').value;
  if (samtalsId && oandrad) return skicka();
  priser = pris;
  osakraNamn = osakra;
  visaGranskning();
  el('ai-text').focus();
}

function laggTill(klass, html) {
  const ruta = document.createElement('div');
  ruta.className = `ai-rad ${klass}`;
  ruta.innerHTML = html;
  el('ai-samtal').append(ruta);
  return ruta;
}

async function skicka() {
  const text = granskad.trim();
  const fraga = laggTill('ai-fraga', text.length > 600
    ? `<details><summary>${esc(text.slice(0, 200))} …</summary><p>${esc(text)}</p></details>` : `<p>${esc(text)}</p>`);
  const ruta = laggTill('ai-svar', `<p class="ai-vantar">${samtalsId ? 'AI:n läser frågan' : el('ai-hela').checked ? 'AI:n läser fallet och databasen' : 'Väljer ut domar som passar fallet'} …</p>`);
  status('');
  let svar = '';
  let klar = null;
  let rader = '';
  try {
    const strom = (await anropa('api/chatt', { id: samtalsId, text, hela: el('ai-hela').checked })).body.pipeThrough(new TextDecoderStream()).getReader();
    for (let del = await strom.read(); !del.done; del = await strom.read()) {
      rader += del.value;
      const hela = rader.split('\n');
      rader = hela.pop();
      for (const rad of hela.filter(Boolean).map((r) => JSON.parse(r))) {
        if (rad.typ === 'fel') throw new Error(rad.text);
        if (rad.typ === 'steg' && !svar.trim()) {
          ruta.innerHTML = `<p class="ai-vantar">${rad.sokning ? 'Söker efter fler domar' : `AI:n läser ${rad.antal} utvalda domar och källor`} …</p>`;
        }
        if (rad.typ === 'text') svar += rad.text;
        if (rad.typ === 'klar') klar = rad;
      }
      if (svar) ruta.innerHTML = tillHtml(svar, kallor, esc);
    }
    if (!klar) throw new Error('Svaret avbröts. Försök igen.');
  } catch (e) {
    // Frågan ligger kvar i rutan, så att den kan skickas igen.
    fraga.remove();
    ruta.remove();
    throw e;
  }
  samtalsId = klar.id;
  granskad = null;
  skickat += `${text}\n`;
  el('ai-text').value = '';
  if (klar.avklippt) laggTill('ai-varning', '<p>Svaret blev för långt och klipptes av. Be om fortsättningen.</p>');
  if (klar.saknas.length > 0) laggTill('ai-varning', `<p><strong>Obs:</strong> ${esc(klar.saknas.join(', '))}, som du nämnde, finns inte i databasen. Läs domen själv.</p>`);
  if (klar.okanda.length > 0) laggTill('ai-varning', `<p><strong>Kontrollera:</strong> ${esc(klar.okanda.join(', '))} finns inte i databasen och kan vara påhittat.</p>`);
  status(`Svaret kostade ca ${klar.kronor.toFixed(1).replace('.', ',')} kr och bygger på ${klar.antal} av databasens ${klar.av} domar och källor.`);
}

async function korNar(gor) {
  if (upptagen) return;
  const text = el('ai-text').value;
  if (!text.trim()) { status('Skriv något först.', true); return; }
  if (text.length > maxTecken) {
    status(`Texten är för lång: ${text.length.toLocaleString('sv-SE')} tecken av högst ${maxTecken.toLocaleString('sv-SE')}. Behåll det viktigaste.`, true);
    return;
  }
  upptagen = true;
  visaLage();
  try {
    await gor();
  } catch (e) {
    status(e instanceof TypeError ? 'Den lokala servern svarar inte. Starta den igen.' : e.message, true);
  }
  upptagen = false;
  visaLage();
}

el('ai-skicka').addEventListener('click', () => korNar(() => (nastaSteg(el('ai-text').value, granskad) === 'skicka' ? skicka() : granska())));
// Ändras texten efter granskningen måste den anonymiseras och granskas igen.
el('ai-text').addEventListener('input', () => {
  if (nastaSteg(el('ai-text').value, granskad) === 'granska-igen') status('Du har ändrat texten. Den måste granskas igen innan den kan skickas.');
  visaLage();
});
el('ai-hela').addEventListener('change', () => { if (nastaSteg(el('ai-text').value, granskad) === 'skicka') visaGranskning(); });
el('ai-filer').addEventListener('click', () => {
  const filer = inlastaFiler();
  if (filer.length === 0) { status('Inga filer är inlästa. Lägg in dem i panel 4 först.', true); return; }
  // Filnamn kan innehålla namn på personer och tas därför inte med.
  el('ai-text').value = filer.map((f, i) => `--- Dokument ${i + 1} ---\n${f.sidor.join('\n')}`).join('\n\n');
  granskad = null;
  status(['Texten är hämtad men inte skickad. Ta gärna bort delar som inte behövs.',
    ...filer.map((f, i) => (f.utanText ? `Dokument ${i + 1}: ${saknadTextNotis(f)}` : ''))].filter(Boolean).join(' '));
  visaLage();
});
el('ai-ny').addEventListener('click', () => {
  if (upptagen) return;
  if (samtalsId) fetch(`api/chatt/${samtalsId}`, { method: 'DELETE' }).catch(() => {});
  samtalsId = null;
  granskad = null;
  skickat = '';
  el('ai-samtal').replaceChildren();
  el('ai-text').value = '';
  status('');
  visaLage();
});

visaLage();
const [lage, domar, forklarande] = await Promise.all(['api/chatt', 'data/referensdomar.json', 'data/forklarande-kallor.json'].map((v) => fetch(v).then((r) => r.json())));
maxTecken = lage.maxTecken;
el('ai-inloggning').hidden = lage.inloggad;
for (const d of domar.referensdomar) kallor.set(d.id, { namn: d.id, url: d.kalla_url });
for (const k of forklarande.forklarande_kallor) {
  const kalla = { namn: /\((NJA [^)]+)\)$/.exec(k.titel)?.[1] ?? k.titel, url: k.kalla_url };
  kallor.set(k.id, kalla);
  // AI:n skriver ibland domens namn i stället för id:t.
  if (!kallor.has(kalla.namn)) kallor.set(kalla.namn, kalla);
}
