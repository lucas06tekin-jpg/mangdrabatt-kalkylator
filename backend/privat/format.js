// Gör om AI:ns svar (##-rubriker, punktlistor, fetstil och [[id]]) till HTML. All text escapas
// först med esc (escapaHtml i docs/calc.js).

export function tillHtml(text, kallor, esc) {
  const inre = (rad) => esc(rad)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[\[(.+?)\]\]/g, (_, id) => {
      const k = [...kallor].find(([nyckel]) => esc(nyckel) === id.trim())?.[1];
      return k ? `<a href="${esc(k.url)}" target="_blank" rel="noopener noreferrer">${esc(k.namn)}</a>` : `<span class="ai-okand">${id}</span>`;
    });
  let html = '';
  let iLista = false;
  for (const rad of text.split('\n')) {
    const punkt = /^\s*(?:[-*]|\d+\.)\s+(.*)$/.exec(rad);
    if (Boolean(punkt) !== iLista && (punkt || rad.trim())) {
      html += punkt ? '<ul>' : '</ul>';
      iLista = Boolean(punkt);
    }
    const rubrik = /^#{1,4}\s+(.*)$/.exec(rad);
    if (punkt) html += `<li>${inre(punkt[1])}</li>`;
    else if (rubrik) html += `<h3>${inre(rubrik[1])}</h3>`;
    else if (rad.trim()) html += `<p>${inre(rad)}</p>`;
  }
  return html + (iLista ? '</ul>' : '');
}
