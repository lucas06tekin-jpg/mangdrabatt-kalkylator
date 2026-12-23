// Läser in filer (PDF, Word, text) och skapar Word-filer, helt i webbläsaren. Ingen fil
// lämnar datorn: sidans Content-Security-Policy tillåter bara anrop till den egna sajten.

import { escapaHtml as esc } from './calc.js';

const MAX_BYTE = 100 * 1024 * 1024;

// Returnerar { namn, sidor: [text] } och för PDF även utanText: [sidnummer] när sidor saknar text.
// Kastar Error med ett svenskt meddelande när filen inte går att läsa.
export async function lasFil(fil) {
  const slut = fil.name.split('.').pop().toLowerCase();
  if (fil.size > MAX_BYTE) throw new Error('Filen är större än 100 MB.');
  let sidor;
  if (slut === 'pdf') sidor = await lasPdf(new Uint8Array(await fil.arrayBuffer()));
  else if (slut === 'docx') sidor = [await lasDocx(new Uint8Array(await fil.arrayBuffer()))];
  else if (slut === 'txt') sidor = [await fil.text()];
  else if (slut === 'doc') throw new Error('Det gamla Word-formatet .doc går inte att läsa. Spara filen som .docx eller PDF.');
  else throw new Error('Bara PDF, Word (.docx) och textfiler går att läsa.');
  if (!sidor.some((s) => s.trim())) {
    throw new Error('Filen innehåller ingen text, troligen för att den är inskannad. Kör textigenkänning (OCR) på den först.');
  }
  const utanText = slut === 'pdf' ? sidor.flatMap((s, i) => (s.trim() ? [] : [i + 1])) : [];
  return { namn: fil.name, sidor, ...(utanText.length > 0 && { utanText }) };
}

// [1, 2, 3, 5] -> "Sidorna 1–3 och 5 saknar text ...". Tomt när alla sidor har text.
export function saknadTextNotis({ utanText = [] }) {
  if (utanText.length === 0) return '';
  const spann = [];
  for (const nr of utanText) {
    if (spann.at(-1)?.[1] === nr - 1) spann.at(-1)[1] = nr;
    else spann.push([nr, nr]);
  }
  const delar = spann.map(([a, b]) => (a === b ? String(a) : `${a}–${b}`));
  const lista = delar.length < 2 ? delar[0] : `${delar.slice(0, -1).join(', ')} och ${delar.at(-1)}`;
  return utanText.length === 1
    ? `Sidan ${lista} saknar text och är inte genomsökt. Den kan vara inskannad.`
    : `Sidorna ${lista} saknar text och är inte genomsökta. De kan vara inskannade.`;
}

async function lasPdf(data) {
  const pdfjs = await import('./pdfjs/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href;
  const uppgift = pdfjs.getDocument({ data });
  let dok;
  try {
    dok = await uppgift.promise;
  } catch (e) {
    throw new Error(e?.name === 'PasswordException' ? 'PDF-filen är låst med lösenord.' : 'PDF-filen gick inte att läsa.');
  }
  try {
    const sidor = [];
    for (let nr = 1; nr <= dok.numPages; nr++) {
      const innehall = await (await dok.getPage(nr)).getTextContent();
      sidor.push(innehall.items.map((d) => (d.str ?? '') + (d.hasEOL ? '\n' : '')).join(''));
    }
    return sidor;
  } finally {
    uppgift.destroy();
  }
}

// ---- Word: en .docx är en zip-fil med XML ----

export async function lasDocx(data) {
  const xml = await lasUrZip(data, 'word/document.xml');
  if (!xml) throw new Error('Word-filen gick inte att läsa.');
  const avkoda = (t) => t.replace(/&(lt|gt|quot|apos|amp|#\d+|#x[0-9a-f]+);/gi, (_, k) => (
    { lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' }[k.toLowerCase()]
      ?? String.fromCodePoint(k[1].toLowerCase() === 'x' ? parseInt(k.slice(2), 16) : Number(k.slice(1)))));
  // <w:tabs> anger bara var tabbstoppen sitter, inte tecken i texten.
  const text = new TextDecoder().decode(xml).replace(/<w:tabs(?:\s[^>]*)?(?<!\/)>[\s\S]*?<\/w:tabs>/g, '');
  return text.split('</w:p>').map((stycke) => avkoda(
    [...stycke.matchAll(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>|<w:(tab|br|cr)\b[^>]*>/g)]
      .map((m) => m[1] ?? (m[2] === 'tab' ? '\t' : '\n')).join(''))).join('\n');
}

async function lasUrZip(data, namn) {
  const vy = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let slut = data.length - 22;
  while (slut >= 0 && vy.getUint32(slut, true) !== 0x06054b50) slut--;
  if (slut < 0) return null;
  let pos = vy.getUint32(slut + 16, true);
  for (let i = vy.getUint16(slut + 10, true); i > 0; i--) {
    if (vy.getUint32(pos, true) !== 0x02014b50) return null;
    const metod = vy.getUint16(pos + 10, true);
    const storlek = vy.getUint32(pos + 20, true);
    const namnLangd = vy.getUint16(pos + 28, true);
    const lokal = vy.getUint32(pos + 42, true);
    if (new TextDecoder().decode(data.subarray(pos + 46, pos + 46 + namnLangd)) === namn) {
      const start = lokal + 30 + vy.getUint16(lokal + 26, true) + vy.getUint16(lokal + 28, true);
      const ra = data.subarray(start, start + storlek);
      if (metod === 0) return ra;
      const strom = new Blob([ra]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Uint8Array(await new Response(strom).arrayBuffer());
    }
    pos += 46 + namnLangd + vy.getUint16(pos + 30, true) + vy.getUint16(pos + 32, true);
  }
  return null;
}

function crc32(data) {
  let crc = ~0;
  for (const b of data) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return ~crc >>> 0;
}

function skapaZip(filer) {
  const delar = [];
  const register = [];
  let pos = 0;
  for (const [namn, text] of filer) {
    const n = new TextEncoder().encode(namn);
    const d = new TextEncoder().encode(text);
    // Fälten är gemensamma för filhuvudet och registret: version, flaggor, metod (0 = okomprimerad), tid, datum ...
    const falt = new DataView(new ArrayBuffer(26));
    falt.setUint16(0, 20, true); falt.setUint16(2, 0x0800, true); falt.setUint16(8, 0x21, true);
    falt.setUint32(10, crc32(d), true); falt.setUint32(14, d.length, true); falt.setUint32(18, d.length, true);
    falt.setUint16(22, n.length, true);
    const f = new Uint8Array(falt.buffer);
    delar.push(new Uint8Array([0x50, 0x4b, 3, 4]), f, n, d);
    const svans = new DataView(new ArrayBuffer(14));
    svans.setUint32(10, pos, true);
    register.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0]), f, new Uint8Array(svans.buffer), n);
    pos += 30 + n.length + d.length;
  }
  const slut = new DataView(new ArrayBuffer(22));
  slut.setUint32(0, 0x06054b50, true);
  slut.setUint16(8, filer.length, true); slut.setUint16(10, filer.length, true);
  slut.setUint32(12, register.reduce((s, r) => s + r.length, 0), true); slut.setUint32(16, pos, true);
  return new Blob([...delar, ...register, new Uint8Array(slut.buffer)],
    { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

// block: [{ stil: 'h1'|'h2'|'h3'|'num'|'text', nySida, delar: [{ text, fet, kursiv, fyll }] }]
export function skapaDocx(block) {
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const HUVUD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const PAKET = 'http://schemas.openxmlformats.org/package/2006';
  const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const TYP = 'application/vnd.openxmlformats-officedocument.wordprocessingml';
  const EGENSKAPER = {
    h1: '<w:pStyle w:val="Heading1"/>', h2: '<w:pStyle w:val="Heading2"/>', h3: '<w:pStyle w:val="Heading3"/>',
    num: '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>', text: '',
  };
  // XML tillåter inte styrtecken, som kan följa med från en PDF.
  const ren = (t) => esc(t.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, ''));
  const kor = (d) => `<w:r><w:rPr>${d.fet ? '<w:b/>' : ''}${d.kursiv ? '<w:i/>' : ''}${d.fyll ? '<w:highlight w:val="yellow"/>' : ''}</w:rPr>${
    d.text.split('\n').map((t) => `<w:t xml:space="preserve">${ren(t)}</w:t>`).join('<w:br/>')}</w:r>`;
  const stycken = block.map((b) => `<w:p><w:pPr>${EGENSKAPER[b.stil]}${b.nySida ? '<w:pageBreakBefore/>' : ''}</w:pPr>${b.delar.map(kor).join('')}</w:p>`).join('');
  const rubrik = (nr, storlek, extra, fore) => `<w:style w:type="paragraph" w:styleId="Heading${nr}"><w:name w:val="heading ${nr}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="${fore}" w:after="100"/><w:outlineLvl w:val="${nr - 1}"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>${extra}<w:sz w:val="${storlek}"/></w:rPr></w:style>`;
  return skapaZip([
    ['[Content_Types].xml', `${HUVUD}<Types xmlns="${PAKET}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${TYP}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${TYP}.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="${TYP}.numbering+xml"/></Types>`],
    ['_rels/.rels', `${HUVUD}<Relationships xmlns="${PAKET}/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `${HUVUD}<Relationships xmlns="${PAKET}/relationships"><Relationship Id="rId1" Type="${REL}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${REL}/numbering" Target="numbering.xml"/></Relationships>`],
    ['word/styles.xml', `${HUVUD}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:cs="Times New Roman"/><w:sz w:val="21"/><w:lang w:val="sv-SE"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${rubrik(1, 32, '<w:b/>', 0)}${rubrik(2, 26, '', 320)}${rubrik(3, 21, '<w:b/><w:color w:val="444444"/>', 240)}</w:styles>`],
    ['word/numbering.xml', `${HUVUD}<w:numbering ${W}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="0" w:hanging="620"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`],
    ['word/document.xml', `${HUVUD}<w:document ${W}><w:body>${stycken}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1420" w:right="1530" w:bottom="1130" w:left="2040" w:header="700" w:footer="700" w:gutter="0"/></w:sectPr></w:body></w:document>`],
  ]);
}
