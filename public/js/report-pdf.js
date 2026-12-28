// Бағыт · draws a report (insight/report.js) as an A4 booklet: cover, contents, chapters, pages to write on. Text stays real text, so it can be searched and copied.
import { tr } from './i18n.js?v=89';
import { loadPdfWriter } from './report.js?v=79';
import { emblem, emblemBody } from './emblems.js?v=78';

const FONTS = [['NotoSans-Regular.ttf', 'normal'], ['NotoSans-Bold.ttf', 'bold']];
let fonts;
function loadFonts() {
  return fonts ||= Promise.all(FONTS.map(async ([name, style]) => {
    const response = await fetch(new URL('../fonts/' + name, import.meta.url));
    if (!response.ok) throw new Error(tr(['PDF қарпі жүктелмеді.', 'Не удалось загрузить шрифт PDF.', 'Could not load the PDF font.']));
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 4096) binary += String.fromCharCode(...bytes.subarray(i, i + 4096));
    return [name, style, btoa(binary)];
  })).catch(error => { fonts = null; throw error; });
}

const W = 210, H = 297, LEFT = 16, WIDTH = 178, BOTTOM = 281, TOP = 20, SIDE = 40;
const INK = '#1d2f42', GREY = '#5d6f80', GOOD = '#1c8a5f', GOOD_SOFT = '#e6f5ee', CARE = '#c76a17', CARE_SOFT = '#fdf0e3', MARK = '#ffe794';
const PT = 0.3528;

// ---------- pictures
const loadImage = src => new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error('image: ' + src.slice(0, 60))); image.src = src; });
function canvasOf(width, height, background) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height }), context = canvas.getContext('2d');
  context.fillStyle = background; context.fillRect(0, 0, width, height);
  return [canvas, context];
}
function clipRound(context, width, height, radius) { context.beginPath(); context.roundRect(0, 0, width, height, radius); context.clip(); }
const svgUrl = text => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(text);
const pictures = new Map();
/** Returns { data, ratio } or null: a missing picture never stops the report. */
function picture(key, make) {
  if (!pictures.has(key)) pictures.set(key, make().catch(error => { console.warn(error); pictures.delete(key); return null; }));
  return pictures.get(key);
}
const figurePicture = (figure, background) => picture(figure.svg + background, async () => {
  const image = await loadImage(svgUrl(figure.svg)), [canvas, context] = canvasOf(figure.width * 3, figure.height * 3, background);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL('image/jpeg', 0.93), ratio: figure.height / figure.width };
});
const emblemPicture = (topic, background) => figurePicture({ svg: emblem(topic.emblem, { code: topic.code }), width: 120, height: 120 }, background);
const framedPicture = (topic, background) => figurePicture({ svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><rect width="120" height="120" rx="33" fill="#fff"/>${emblemBody(topic.emblem, topic.code)}</svg>`, width: 120, height: 120 }, background);
/** The cover: the student's road, with an emblem for every test on the way to the top. */
function coverArt(keys, code) {
  const stops = [[52, 640], [168, 568], [300, 620], [420, 540], [330, 452], [196, 420]].slice(0, Math.max(keys.length, 2));
  return { width: 630, height: 891, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 891" width="630" height="891">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10264f"/><stop offset=".62" stop-color="#28559b"/><stop offset="1" stop-color="#3f7fc4"/></linearGradient></defs>
    <rect width="630" height="891" fill="url(#sky)"/>${Array.from({ length: 34 }, (_, i) => (i * 197) % 630 < 400 && (i * 83) % 330 > 60 && (i * 83) % 330 < 240 ? '' : `<circle cx="${(i * 197) % 630}" cy="${(i * 83) % 330}" r="${1 + (i % 3) * 0.7}" fill="#fff" opacity="${0.35 + (i % 4) * 0.15}"/>`).join('')}
    <path d="M300 470 430 292l58 82 34-42 150 190v380H300Z" fill="#dfe9f7"/><path d="m430 292 33 47-20 18-18-14-26 16-8-13Z" fill="#fff"/><path d="M430 292 488 374l34-42 150 190v380H470Z" fill="#b9cfea" opacity=".7"/>
    <path d="M430 294v-62" stroke="#f4c765" stroke-width="7" stroke-linecap="round"/><path d="M434 232h62l-15 19 15 19h-62Z" fill="#ff7d55"/>
    <path d="M0 560C120 470 250 540 360 500s200-30 270 10v381H0Z" fill="#1f7a63"/><path d="M0 650c150-70 300 10 420-30s150-40 210-20v291H0Z" fill="#17614e"/>
    <path d="M-20 720C80 690 90 600 180 604S300 690 380 640s90-90 20-128S300 440 372 390" fill="none" stroke="#f7e3b0" stroke-width="30" stroke-linecap="round"/><path d="M-20 720C80 690 90 600 180 604S300 690 380 640s90-90 20-128S300 440 372 390" fill="none" stroke="#d8a93d" stroke-width="3" stroke-dasharray="14 14" stroke-linecap="round"/>
    ${keys.slice(0, 6).map((key, i) => `<svg x="${stops[i][0]}" y="${stops[i][1] - 40}" width="92" height="92" viewBox="0 0 120 120"><rect x="0" y="0" width="120" height="120" rx="33" fill="#fff"/>${emblemBody(key, code)}</svg>`).join('')}</svg>` };
}
const photoPicture = (photo, ratio, background = '#ffffff') => photo ? picture([photo.src, photo.tile, ratio, background].join(), async () => {
  const sheet = await loadImage(photo.src), size = sheet.naturalWidth / 4, height = size * ratio;
  const [canvas, context] = canvasOf(480, Math.round(480 * ratio), background);
  clipRound(context, canvas.width, canvas.height, 26);
  context.imageSmoothingQuality = 'high';
  context.drawImage(sheet, (photo.tile % 4) * size + 2, Math.floor(photo.tile / 4) * size + (size - height) / 2 + 1, size - 4, height - 3, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL('image/jpeg', 0.86), ratio };
}) : Promise.resolve(null);

/** Two colours blended: `part` of the first, the rest of the second. */
const blend = (one, two, part) => '#' + [1, 3, 5].map(i => Math.round(parseInt(one.slice(i, i + 2), 16) * part + parseInt(two.slice(i, i + 2), 16) * (1 - part)).toString(16).padStart(2, '0')).join('');
const mix = (hex, part) => '#' + [1, 3, 5].map(i => Math.round(255 - (255 - parseInt(hex.slice(i, i + 2), 16)) * part).toString(16).padStart(2, '0')).join('');

/** Saves the report. `student` and `date` are printed on every page. */
export async function saveReportPdf(report, { student, date, filename, cover = true }) {
  const [Writer, loadedFonts] = await Promise.all([loadPdfWriter(), loadFonts()]);
  const newDocument = () => {
    const made = new Writer({ unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true });
    for (const [name, style, encoded] of loadedFonts) { made.addFileToVFS(name, encoded); made.addFont(name, 'NotoSans', style); }
    return made;
  };
  const final = newDocument(), draft = newDocument();
  let doc = final, y = 0, topic, pages = 0, leading = 1.42;
  const lineHeight = size => size * PT * leading;
  const font = (size, color = INK, style = 'normal') => { doc.setFont('NotoSans', style); doc.setFontSize(size); doc.setTextColor(color); };
  /** Lines of a text. A ==marked== sentence keeps its marks in every line it runs through, write() paints them. */
  const wrap = (text, size, width, style = 'normal') => {
    font(size, INK, style);
    const parts = String(text ?? '').split('=='), lines = doc.splitTextToSize(parts.join(''), width);
    if (parts.length < 3) return lines;
    const flags = parts.flatMap((part, index) => Array(part.replace(/\s/g, '').length).fill(index % 2 === 1));
    let at = 0;
    return lines.map(line => {
      let made = '', open = false;
      for (const char of line.split('')) {
        if (/\s/.test(char)) { made += char; continue; }
        const on = flags[at++];
        if (on !== open) { made = on ? made + '==' : made.replace(/(\s*)$/, '==$1'); open = on; }
        made += char;
      }
      return open ? made + '==' : made;
    });
  };
  const write = (lines, x, top, size, color = INK, style = 'normal', align = 'left') => {
    font(size, color, style);
    lines.forEach((line, index) => {
      const base = top + size * PT * 1.02 + index * lineHeight(size), parts = line.split('==');
      if (parts.length > 1) {
        let from = x;
        doc.setFillColor(MARK);
        parts.forEach((part, order) => { const width = doc.getTextWidth(part); if (order % 2 && part) doc.roundedRect(from - 0.7, base - size * PT * 0.86, width + 1.4, size * PT * 1.16, 0.8, 0.8, 'F'); from += width; });
      }
      doc.text(parts.join(''), x, base, { align });
    });
  };
  const tall = (lines, size) => lines.length * lineHeight(size);
  const box = (x, top, width, height, fill, radius = 3.2) => { doc.setFillColor(fill); doc.roundedRect(x, top, width, height, radius, radius, 'F'); };
  const outline = (x, top, width, height, stroke, fill = '#ffffff', radius = 3.2) => { doc.setFillColor(fill); doc.setDrawColor(stroke); doc.setLineWidth(0.35); doc.roundedRect(x, top, width, height, radius, radius, 'FD'); };
  const place = (image, x, top, width, height = width * image.ratio) => doc.addImage(image.data, 'JPEG', x, top, width, height, undefined, 'FAST');
  const badge = (value, x, top, color, size = 8) => {
    doc.setFillColor(color); doc.circle(x + size / 2, top + size / 2, size / 2, 'F');
    const text = String(value), points = text.length > 2 ? size * 1.05 : size * 1.35;
    font(points, '#ffffff', 'bold'); doc.text(text, x + size / 2, top + size / 2 + points * PT * 0.36, { align: 'center' });
  };
  const tick = (x, top, good) => {
    doc.setFillColor(good ? GOOD : CARE); doc.circle(x + 1.9, top + 2.3, 1.9, 'F'); doc.setDrawColor('#ffffff'); doc.setLineWidth(0.5);
    if (good) { doc.line(x + 1, top + 2.4, x + 1.7, top + 3.1); doc.line(x + 1.7, top + 3.1, x + 2.9, top + 1.6); }
    else { doc.line(x + 1.9, top + 1.2, x + 1.9, top + 2.6); doc.circle(x + 1.9, top + 3.3, 0.12, 'FD'); }
  };

  // ---------- pages
  const nextPage = () => { if (pages++ || doc === draft) doc.addPage(); };
  const runningHead = () => {
    nextPage();
    font(9, topic.color, 'bold'); doc.text(topic.kicker, LEFT, 10.6);
    font(9, GREY); doc.text(wrap(topic.title, 9, 90)[0], LEFT + WIDTH, 10.6, { align: 'right' });
    doc.setDrawColor(mix(topic.color, 0.5)); doc.setLineWidth(0.4); doc.line(LEFT, 13.4, LEFT + WIDTH, 13.4);
    y = TOP;
  };
  const need = height => { if (y + height > BOTTOM) runningHead(); };

  async function coverPage() {
    nextPage();
    const keys = report.sections.filter(section => !section.print && !['together', 'portrait', 'work', 'careers', 'next'].includes(section.id)).map(section => section.emblem);
    const art = await figurePicture(coverArt(keys, report.sections.find(section => section.code)?.code), '#10264f');
    if (art) doc.addImage(art.data, 'JPEG', 0, 0, W, H, undefined, 'FAST'); else { doc.setFillColor('#17396b'); doc.rect(0, 0, W, H, 'F'); }
    font(14, '#f4c765', 'bold'); doc.text('Бағыт', LEFT + 2, 24);
    const title = wrap(report.title, 46, WIDTH, 'bold');
    write(title, LEFT + 2, 32, 46, '#ffffff', 'bold');
    write(wrap(report.subtitle, 15, 118), LEFT + 2, 36 + tall(title, 46), 15, '#dbe7f8');
    box(LEFT, 243, WIDTH, 38, '#ffffff', 5);
    write([tr(['Бұл кітапшаның иесі', 'Хозяин этой книжки', 'This booklet belongs to'])], LEFT + 8, 247, 10, GREY);
    write(wrap(student, 24, 104, 'bold').slice(0, 1), LEFT + 8, 252, 24, '#17396b', 'bold');
    write([date], LEFT + 8, 269, 10, GREY);
    write([tr(['Лақап атым', 'Моё прозвище', 'My nickname'])], LEFT + 122, 247, 10, GREY);
    doc.setDrawColor('#9fb3cc'); doc.setLineWidth(0.35); doc.line(LEFT + 122, 265, LEFT + WIDTH - 8, 265);
  }
  const starts = [];
  async function contentsPage() {
    const accent = '#1f4e8c';
    write([tr(['Ішінде не бар', 'Что внутри', 'What is inside'])], LEFT, 20, 24, '#12315c', 'bold');
    let top = 38;
    const step = Math.min(13.2, 168 / starts.length);
    for (const [index, section] of sections.slice(0, starts.length).entries()) {
      const image = await emblemPicture(section, '#ffffff'), size = Math.min(step - 2, 10.4), label = section.id === 'anketa' || !['together', 'portrait', 'work', 'careers', 'next', 'goals', 'tracker', 'notes'].includes(section.id) ? `${section.kicker}` : section.title;
      if (image) place(image, LEFT, top, size);
      const text = wrap(label, 12, 140, 'bold')[0], base = top + size / 2 + 1.5, page = String(starts[index]);
      font(12, INK, 'bold'); doc.text(text, LEFT + 15, base);
      const from = LEFT + 18 + doc.getTextWidth(text), to = LEFT + WIDTH - 5 - doc.getTextWidth(page);
      doc.setDrawColor('#b8c6d6'); doc.setLineWidth(0.4); doc.setLineDashPattern([0.4, 1.6], 0); if (to > from) doc.line(from, base - 0.6, to, base - 0.6); doc.setLineDashPattern([], 0);
      font(12, section.color, 'bold'); doc.text(page, LEFT + WIDTH, base, { align: 'right' });
      doc.link(LEFT, top, WIDTH, size, { pageNumber: starts[index] });
      top += step;
    }
    top += 6;
    const steps = tr([['Алдымен өзің туралы бөлімдерді оқы. «Иә, бұл мен» деген жерді белгіле, келіспейтініңді де сызып қой.', 'Кәсіби портретің мен мамандықтарды профориентологпен не ата-анаңмен бірге қара.', 'Соңғы беттерге мақсатыңды жаз да, трекерді ай сайын толтыр.'],
      ['Сначала прочитай о себе. Отметь места «да, это я» и вычеркни то, с чем не согласен.', 'Профессиональный портрет и профессии посмотри вместе с профориентологом или родителями.', 'На последних страницах запиши цель и каждый месяц заполняй трекер.'],
      ['First read about yourself. Mark what sounds like you and cross out what does not.', 'Look at the professional portrait and the professions with your counsellor or parents.', 'Write your goal on the last pages and fill in the tracker every month.']]).map(text => wrap(text, 11, WIDTH - 24));
    const height = 17 + steps.reduce((sum, lines) => sum + Math.max(tall(lines, 11), 7) + 2, 0);
    box(LEFT, top, WIDTH, height, '#e7eef8', 5);
    write([tr(['Осы кітапшаны қалай қолдану керек', 'Как пользоваться этой книжкой', 'How to use this booklet'])], LEFT + 8, top + 5, 13, '#12315c', 'bold');
    let line = top + 14;
    steps.forEach((lines, index) => { badge(index + 1, LEFT + 8, line, accent, 6.4); write(lines, LEFT + 18, line + 0.4, 11); line += Math.max(tall(lines, 11), 7) + 2; });
  }
  async function backCover() {
    nextPage();
    doc.setFillColor('#17396b'); doc.rect(0, 0, W, H, 'F');
    const keys = [...new Set(report.sections.map(section => section.emblem))].slice(0, 8), size = 16, gap = 5, wide = keys.length * size + (keys.length - 1) * gap;
    for (const [index, key] of keys.entries()) { const image = await emblemPicture(report.sections.find(section => section.emblem === key), '#17396b'); if (image) place(image, (W - wide) / 2 + index * (size + gap), 118, size); }
    write(wrap(tr(['Жолды тест көрсетеді, ал онымен өзің жүресің.', 'Тест показывает дорогу, а идёшь по ней ты.', 'A test shows the way, but you are the one who walks it.']), 20, 140, 'bold'), W / 2, 145, 20, '#ffffff', 'bold', 'center');
    font(12, '#f4c765', 'bold'); doc.text('Бағыт', W / 2, 272, { align: 'center' });
  }

  /** A compact band with the emblem; the first words about the test itself take one small line under it. */
  async function sectionStart() {
    nextPage(); starts.push(pages);
    const image = await framedPicture(topic, topic.color), textWidth = WIDTH - 32;
    const title = wrap(topic.title, 19, textWidth, 'bold').slice(0, 2), subtitle = wrap(topic.subtitle, 10.8, textWidth).slice(0, 2);
    const height = Math.max(33, 14 + tall(title, 19) + tall(subtitle, 10.8));
    doc.setFillColor(topic.color); doc.rect(0, 0, W, height, 'F'); doc.setFillColor(topic.dark); doc.rect(0, height, W, 1.1, 'F');
    if (image) place(image, LEFT, (height - 25) / 2, 25);
    const x = LEFT + 31, top = (height - (6 + tall(title, 19) + tall(subtitle, 10.8))) / 2;
    write([topic.kicker], x, top, 9.5, '#ffffff', 'bold'); write(title, x, top + 5, 19, '#ffffff', 'bold'); write(subtitle, x, top + 5.4 + tall(title, 19), 10.8, '#ffffff');
    y = height + 6;
    if (topic.about) { const lines = wrap(topic.about, 9.6, WIDTH); write(lines, LEFT, y, 9.6, GREY); y += tall(lines, 9.6) + 4; }
  }

  // ---------- blocks
  const headingHeight = block => block.heading ? tall(wrap(block.heading, 13.5, WIDTH - 6, 'bold'), 13.5) + 2.4 : 0;
  function heading(block) {
    if (!block.heading) return;
    const lines = wrap(block.heading, 13.5, WIDTH - 6, 'bold');
    doc.setFillColor(topic.color); doc.roundedRect(LEFT, y + 0.6, 2, tall(lines, 13.5) - 1.6, 1, 1, 'F');
    write(lines, LEFT + 5, y, 13.5, topic.dark, 'bold');
    y += tall(lines, 13.5) + 2.4;
  }
  const paragraph = (paras, size, width) => paras.map(text => wrap(text, size, width));
  const parasTall = (paras, size, gap = 1.8) => paras.reduce((sum, lines) => sum + tall(lines, size), 0) + gap * (paras.length - 1);
  function writeParas(paras, x, top, size, gap = 1.8) { for (const lines of paras) { write(lines, x, top, size); top += tall(lines, size) + gap; } }

  /** The ÄLEUET portrait: one connected text that fills a page, in the largest letters that fit. */
  function wholePortrait(block) {
    if (y > TOP + 1) runningHead();
    const usual = leading, inner = WIDTH - 16, room = BOTTOM - TOP;
    const fit = size => { leading = 1.5; const paras = paragraph(block.paras, size, inner), head = wrap(block.heading, 19, inner, 'bold'), note = wrap(block.note || '', 9, inner); return { size, paras, head, note, free: room - 14 - tall(head, 19) - paras.reduce((sum, lines) => sum + tall(lines, size), 0) - (block.note ? tall(note, 9) : 0) }; };
    let page; for (let size = 13; size >= 8.6; size -= 0.2) { page = fit(size); if (page.free >= page.paras.length * 3) break; }
    const { size, paras, head, note } = page, gap = Math.min(page.free / paras.length, 6.5), height = room - page.free + gap * paras.length;
    box(LEFT, y, WIDTH, height, topic.soft, 4); doc.setFillColor(topic.color); doc.roundedRect(LEFT, y, 2.2, height, 1.1, 1.1, 'F');
    let top = y + 6; write(head, LEFT + 8, top, 19, topic.dark, 'bold'); top += tall(head, 19) + 2;
    writeParas(paras, LEFT + 8, top, size, gap); top += paras.reduce((sum, lines) => sum + tall(lines, size) + gap, 0);
    if (block.note) write(note, LEFT + 8, top, 9, GREY);
    y += height; leading = usual;
  }

  const draw = {
    /** Opening paragraphs on a soft field, then chapters with their titles in the side column. */
    portrait(block) {
      if (block.whole) return wholePortrait(block);
      const paras = paragraph(block.paras, 11.2, WIDTH - 14), head = wrap(block.heading, 13.5, WIDTH - 14, 'bold'), parts = block.parts || [], lead = paras.length > 0;
      const chapter = part => ({ title: wrap(part.title, 10.6, SIDE - 4, 'bold'), text: paragraph([part.text].flat(), 10.8, WIDTH - SIDE) });
      const size = ({ title, text }) => Math.max(tall(title, 10.6), parasTall(text, 10.8, 1.2));
      const cells = parts.map(chapter);
      if (lead) {
        const height = 8.6 + (block.heading ? tall(head, 13.5) + 1.6 : 0) + parasTall(paras, 11.2, 1.8);
        need(height + (cells[0] ? Math.min(size(cells[0]), 24) : 0));
        box(LEFT, y, WIDTH, height, topic.soft, 4); doc.setFillColor(topic.color); doc.roundedRect(LEFT, y, 2.2, height, 1.1, 1.1, 'F');
        if (block.heading) write(head, LEFT + 7.5, y + 3.8, 13.5, topic.dark, 'bold');
        writeParas(paras, LEFT + 7.5, y + 4 + (block.heading ? tall(head, 13.5) + 1.6 : 0), 11.2, 1.8);
        y += height + (cells.length ? 4 : 0);
      }
      cells.forEach((cell, index) => {
        const height = size(cell);
        need(height + (index || lead ? 0 : headingHeight(block)));
        if (!index && !lead) heading(block);
        if (index && y > TOP) { doc.setDrawColor(mix(topic.color, 0.28)); doc.setLineWidth(0.25); doc.line(LEFT, y - 1.7, LEFT + WIDTH, y - 1.7); }
        write(cell.title, LEFT, y, 10.6, parts[index].color || topic.color, 'bold'); writeParas(cell.text, LEFT + SIDE, y, 10.8, 1.2);
        y += height + 3.4;
      });
      if (cells.length) y -= 3.4;
    },
    /** ÄLEUET: four groups side by side, every talent with its place. */
    talentmap(block) {
      const gap = 3.4, width = (WIDTH - gap * 3) / 4, head = 13, row = 14.6, rows = Math.max(...block.groups.map(group => group.items.length)), height = head + 2 + rows * row + 1;
      const note = wrap(block.note, 10, WIDTH);
      need(headingHeight(block) + height + 3 + tall(note, 10)); heading(block);
      const usual = leading; leading = 1.2;
      block.groups.forEach((group, index) => {
        const x = LEFT + index * (width + gap), title = wrap(group.name, 12, width - 4, 'bold');
        box(x, y, width, height, mix(group.color, 0.09), 4); box(x, y, width, head, group.dark, 4); doc.setFillColor(group.dark); doc.rect(x, y + head - 4, width, 4, 'F');
        const words = tall(title, 12) + (group.gallup ? lineHeight(8.6) : 0);
        write(title, x + width / 2, y + (head - words) / 2, 12, '#ffffff', 'bold', 'center'); if (group.gallup) write([`(${group.gallup})`], x + width / 2, y + (head - words) / 2 + tall(title, 12), 8.6, '#ffffff', 'normal', 'center');
        group.items.forEach((item, at) => {
          const top = y + head + 2 + at * row, ink = item.top ? '#ffffff' : blend(group.dark, '#000000', 0.88), room = width - 14.6, size = [9.6, 9, 8.4, 7.8].find(points => { font(points, ink, 'bold'); return item.name.split(' ').every(word => doc.getTextWidth(word) <= room); }) || 7.4, name = wrap(item.name, size, room, 'bold').slice(0, 2), all = tall(name, size) + (item.gallup ? lineHeight(8.2) : 0);
          box(x + 1.6, top, width - 3.2, row - 1.6, item.top ? blend(group.color, group.dark, 0.5) : mix(group.color, 0.27), 2.6);
          if (item.top) badge(item.rank, x + 3.2, top + (row - 1.6 - 8) / 2, group.color, 8);
          else { doc.setFillColor('#ffffff'); doc.circle(x + 7.2, top + (row - 1.6) / 2, 4, 'F'); font(10, ink, 'bold'); doc.text(String(item.rank), x + 7.2, top + (row - 1.6) / 2 + 1.3, { align: 'center' }); }
          write(name, x + 12.4, top + (row - 1.6 - all) / 2, size, ink, 'bold'); if (item.gallup) write([`(${item.gallup})`], x + 12.4, top + (row - 1.6 - all) / 2 + tall(name, size), 8.2, ink);
        });
      });
      leading = usual; y += height + 3; write(note, LEFT, y, 10, GREY); y += tall(note, 10);
    },
    /** One talent of ÄLEUET on a whole page: what it is first, strong and weak sides in boxes, how it shows in the person last.
        The letters are the largest that fit, and the free room is shared between the pieces. */
    talent(block) {
      if (y > TOP + 1) runningHead();
      const usual = leading, room = BOTTOM - TOP, half = (WIDTH - 5) / 2, mark = 15, pad = 4.5, titleSize = 20, narrow = half - pad * 2;
      const name = wrap(`${block.name}${block.gallup ? ` (${block.gallup})` : ''}`, titleSize, WIDTH - mark - 5, 'bold'), head = Math.max(tall(name, titleSize) + lineHeight(9.6), mark);
      const fit = size => {
        leading = 1.42;
        const small = size - 0.4, boxTall = lines => pad * 2 - 0.6 + lineHeight(small + 0.4) + lines;
        const tag = block.tag ? wrap(block.tag, size + 1.4, WIDTH - 10, 'bold') : [], lead = paragraph(block.lead, size, WIDTH);
        const parts = block.parts.map(part => ({ title: wrap(part.title, small, SIDE - 4, 'bold'), text: wrap(part.text, size, WIDTH - SIDE) })), heights = parts.map(part => Math.max(tall(part.title, small), tall(part.text, size)));
        const sides = block.sides.map(part => wrap(part.text, small, narrow)), sideTall = boxTall(Math.max(...sides.map(lines => tall(lines, small))));
        const notes = block.notes.map(part => part.items.map(item => wrap(item, small, narrow - 5))), noteTall = boxTall(Math.max(...notes.map(items => items.reduce((sum, lines) => sum + tall(lines, small) + 0.6, 0))));
        const jobs = wrap(`${block.jobs.title}: ${block.jobs.text}`, small, WIDTH - 10), own = paragraph([block.own.text, ...block.own.more], size, WIDTH - 11);
        const tagTall = tag.length ? tall(tag, size + 1.4) + 4.4 : 0, jobsTall = tall(jobs, small) + 4.4, ownTall = pad * 2 + lineHeight(size + 1.4) + 1.2 + parasTall(own, size, 1.4);
        const used = head + tagTall + parasTall(lead, size, 1.6) + heights.reduce((sum, value) => sum + value, 0) + sideTall + noteTall + jobsTall + ownTall;
        return { size, small, tag, lead, parts, heights, sides, sideTall, notes, noteTall, jobs, own, tagTall, jobsTall, ownTall, free: room - used, gaps: parts.length + 5 + (tag.length ? 1 : 0) };
      };
      let page; for (let size = 12.4; size >= 8; size -= 0.1) { page = fit(size); if (page.free >= page.gaps * 2.8) break; }
      const { size, small, tag, lead, parts, heights, sides, sideTall, notes, noteTall, jobs, own, tagTall, jobsTall, ownTall } = page, gap = Math.max(1, Math.min(page.free / page.gaps, 6)), rule = mix(block.color, 0.35);
      badge(block.rank, LEFT, y + (head - mark) / 2, block.dark, mark);
      write(name, LEFT + mark + 5, y - 0.4, titleSize, block.dark, 'bold'); write([block.group], LEFT + mark + 5, y + tall(name, titleSize), 9.6, GREY); y += head + gap;
      if (tag.length) { box(LEFT, y, WIDTH, tagTall, block.color, 3); write(tag, LEFT + 5, y + 2, size + 1.4, '#ffffff', 'bold'); y += tagTall + gap; }
      writeParas(lead, LEFT, y, size, 1.6); y += parasTall(lead, size, 1.6) + gap;
      parts.forEach((part, index) => {
        doc.setDrawColor(rule); doc.setLineWidth(0.25); doc.line(LEFT, y - gap / 2, LEFT + WIDTH, y - gap / 2);
        write(part.title, LEFT, y, small, block.dark, 'bold'); write(part.text, LEFT + SIDE, y, size); y += heights[index] + gap;
      });
      const panel = (index, height, title, color, soft) => {
        const x = LEFT + index * (half + 5); box(x, y, half, height, soft, 3); doc.setFillColor(color); doc.roundedRect(x, y, half, 1.4, 0.7, 0.7, 'F');
        write([title], x + pad, y + pad - 0.6, small + 0.4, color, 'bold'); return { x: x + pad, top: y + pad - 0.6 + lineHeight(small + 0.4) + 0.6 };
      };
      block.sides.forEach((part, index) => { const { x, top } = panel(index, sideTall, part.title, part.good ? GOOD : '#a8560f', part.good ? GOOD_SOFT : CARE_SOFT); write(sides[index], x, top, small); });
      y += sideTall + gap;
      block.notes.forEach((part, index) => {
        let { x, top } = panel(index, noteTall, part.title, block.dark, mix(block.color, 0.09));
        notes[index].forEach((lines, at) => { if (index) write([`${at + 1}.`], x, top, small, block.dark, 'bold'); else { doc.setFillColor(block.color); doc.circle(x + 1.2, top + lineHeight(small) / 2, 0.8, 'F'); } write(lines, x + 5, top, small); top += tall(lines, small) + 0.6; });
      });
      y += noteTall + gap;
      outline(LEFT, y, WIDTH, jobsTall, rule, '#ffffff', 3); write(jobs, LEFT + 5, y + 2, small, block.dark); y += jobsTall + gap;
      box(LEFT, y, WIDTH, ownTall, mix(block.color, 0.16), 3); doc.setFillColor(block.color); doc.roundedRect(LEFT, y, 2, ownTall, 1, 1, 'F');
      write([block.own.title], LEFT + 6, y + pad - 0.4, size + 1.4, block.dark, 'bold'); write([block.own.word], LEFT + WIDTH - 5, y + pad, small, block.dark, 'normal', 'right');
      writeParas(own, LEFT + 6, y + pad + lineHeight(size + 1.4) + 0.8, size, 1.4);
      y += ownTall; leading = usual;
    },
    /** Talents together: the two talents with their places, a name, a description and two notes. */
    combos(block) {
      const size = 10.8, inner = WIDTH - 14;
      block.items.forEach((item, index) => {
        const title = item.title ? wrap(item.title, 13.5, inner, 'bold') : [], text = wrap(item.text, size, inner), notes = item.notes.map(note => ({ note, label: wrap(note.label, 10, 36, 'bold'), text: wrap(note.text, 10.4, inner - 37) }));
        const height = 7 + 8.6 + (title.length ? tall(title, 13.5) + 0.8 : 0) + tall(text, size) + notes.reduce((sum, row) => sum + Math.max(tall(row.label, 10), tall(row.text, 10.4)) + 1.6, 0);
        need(height + (index ? 0 : headingHeight(block))); if (!index) heading(block);
        const [one, two] = item.chips;
        outline(LEFT, y, WIDTH, height, mix(one.color, 0.45), mix(one.color, 0.06), 4);
        doc.setFillColor(one.color); doc.roundedRect(LEFT, y, 2.2, height, 1.1, 1.1, 'F'); doc.setFillColor(two.color); doc.roundedRect(LEFT + WIDTH - 2.2, y, 2.2, height, 1.1, 1.1, 'F');
        let top = y + 3.6, x = LEFT + 7;
        item.chips.forEach((chip, at) => {
          if (at) { write(['+'], x, top + 0.6, 12, GREY, 'bold'); x += 6; }
          font(10, INK, 'bold'); const wide = doc.getTextWidth(chip.name) + 13;
          box(x, top, wide, 6.8, mix(chip.color, 0.2), 3.4); badge(chip.place, x + 0.7, top + 0.7, chip.dark, 5.4); write([chip.name], x + 8, top + 1, 10, chip.dark, 'bold'); x += wide + 3;
        });
        top += 8.6;
        if (title.length) { write(title, LEFT + 7, top, 13.5, INK, 'bold'); top += tall(title, 13.5) + 0.8; }
        write(text, LEFT + 7, top, size); top += tall(text, size) + 1.6;
        for (const row of notes) { write(row.label, LEFT + 7, top, 10, row.note.good ? GOOD : '#a8560f', 'bold'); write(row.text, LEFT + 44, top, 10.4); top += Math.max(tall(row.label, 10), tall(row.text, 10.4)) + 1.6; }
        y += height + 3;
      });
      y -= 3;
    },
    /** One ҰБТ direction: why it is close, which subjects it needs, which suggested professions belong to it. */
    direction(block) {
      const inner = WIDTH - 12, why = block.why.map(text => wrap(text, 10.4, inner - 6)), text = wrap(block.text, 10.8, inner), title = wrap(block.title, 13.5, inner - 14, 'bold');
      const facts = [[block.labels.pairs, block.pairs], [block.labels.jobs, block.jobs]].filter(([, value]) => value).map(([label, value]) => [wrap(label, 10, 46, 'bold'), wrap(value, 10.4, inner - 50, 'bold')]);
      const height = 9 + tall(title, 13.5) + tall(text, 10.8) + 2 + lineHeight(10.6) + why.reduce((sum, lines) => sum + tall(lines, 10.4) + 0.8, 0) + 1.4 + facts.reduce((sum, [a, b]) => sum + Math.max(tall(a, 10), tall(b, 10.4)) + 1, 0);
      need(height); outline(LEFT, y, WIDTH, height, mix(block.color, 0.55), mix(block.color, 0.06), 4); doc.setFillColor(block.color); doc.roundedRect(LEFT, y, WIDTH, 1.8, 0.9, 0.9, 'F');
      let top = y + 5;
      badge(block.number, LEFT + 6, top - 0.6, block.color, 8.4); write(title, LEFT + 18, top, 13.5, INK, 'bold'); top += tall(title, 13.5) + 1.6;
      write(text, LEFT + 6, top, 10.8); top += tall(text, 10.8) + 1.4;
      write([block.labels.why], LEFT + 6, top, 10.6, block.color, 'bold'); top += lineHeight(10.6);
      for (const lines of why) { tick(LEFT + 6, top + 0.1, true); write(lines, LEFT + 12, top, 10.4); top += tall(lines, 10.4) + 0.8; }
      top += 0.8;
      for (const [label, value] of facts) { write(label, LEFT + 6, top, 10, GREY, 'bold'); write(value, LEFT + 56, top, 10.4, INK, 'bold'); top += Math.max(tall(label, 10), tall(value, 10.4)) + 1; }
      y += height;
    },
    /** Small bars in two columns. */
    mini(block) {
      const width = (WIDTH - 10) / 2, half = Math.ceil(block.rows.length / 2);
      need(headingHeight(block) + half * 7.4); heading(block);
      block.rows.forEach((row, index) => {
        const x = LEFT + (index >= half ? width + 10 : 0), top = y + (index % half) * 7.4;
        write([row.name], x, top, 9.8, INK); box(x + 40, top + 1.4, width - 50, 2.8, '#e9eef3', 1.4); box(x + 40, top + 1.4, Math.max((width - 50) * row.score / 100, 3), 2.8, topic.color, 1.4);
        write([String(row.score)], x + width, top, 9.8, topic.dark, 'bold', 'right');
      });
      y += half * 7.4;
    },
    table(block) {
      const columns = block.widths.map(part => part * WIDTH), size = block.form ? 8.8 : 10.4, cells = row => row.map((value, index) => wrap(value, size, columns[index] - 6, index ? 'normal' : 'bold'));
      const head = block.head.map((value, index) => wrap(value, 9.2, columns[index] - 5, 'bold')), headTall = Math.max(...head.map(lines => tall(lines, 9.2))) + 4;
      const rows = block.rows.map(cells), heights = rows.map(row => block.form || Math.max(...row.map(lines => tall(lines, size))) + 4), note = block.note ? wrap(block.note, 9.8, WIDTH) : [];
      const total = headTall + heights.reduce((sum, value) => sum + value, 0);
      need(headingHeight(block) + total + (note.length ? tall(note, 9.8) + 2 : 0)); heading(block);
      box(LEFT, y, WIDTH, headTall, topic.color, 2.4); doc.setFillColor(topic.color); doc.rect(LEFT, y + headTall - 3, WIDTH, 3, 'F');
      let x = LEFT; head.forEach((lines, index) => { write(lines, x + 3, y + (headTall - tall(lines, 9.2)) / 2, 9.2, '#ffffff', 'bold'); x += columns[index]; });
      let top = y + headTall; doc.setDrawColor(mix(topic.color, 0.4)); doc.setLineWidth(0.3);
      rows.forEach((row, at) => {
        if (at % 2) { doc.setFillColor(mix(topic.color, 0.05)); doc.rect(LEFT, top, WIDTH, heights[at], 'F'); }
        let left = LEFT;
        row.forEach((lines, index) => {
          if (block.rows[at][index] === '☐') { doc.setDrawColor(topic.color); doc.roundedRect(left + columns[index] / 2 - 2.6, top + heights[at] / 2 - 2.6, 5.2, 5.2, 1, 1, 'S'); doc.setDrawColor(mix(topic.color, 0.4)); }
          else write(lines, left + 3, top + 2, size, INK, index ? 'normal' : 'bold');
          left += columns[index]; if (index < row.length - 1) doc.line(left, top, left, top + heights[at]);
        });
        top += heights[at]; doc.line(LEFT, top, LEFT + WIDTH, top);
      });
      doc.line(LEFT, y + 3, LEFT, top); doc.line(LEFT + WIDTH, y + 3, LEFT + WIDTH, top);
      y = top;
      if (note.length) { write(note, LEFT, y + 2, 9.8, GREY); y += tall(note, 9.8) + 2; }
    },
    // ---------- pages to write on
    form(block) {
      let half = false;
      for (const item of block.items) {
        const width = item.half ? (WIDTH - 10) / 2 : WIDTH, x = LEFT + (item.half && half ? width + 10 : 0), label = wrap(item.label, 11.4, width, 'bold'), height = tall(label, 11.4) + item.lines * 9.4 + 2.4;
        need(height); write(label, x, y, 11.4, topic.dark, 'bold');
        doc.setDrawColor('#9fb0c0'); doc.setLineWidth(0.3);
        for (let line = 1; line <= item.lines; line++) doc.line(x, y + tall(label, 11.4) + line * 9.4 - 1.6, x + width, y + tall(label, 11.4) + line * 9.4 - 1.6);
        if (item.half && !half) half = true; else { half = false; y += height; }
      }
    },
    habits(block) {
      const label = 44, cell = (WIDTH - label) / 30, row = 9.6;
      need(headingHeight(block) + 6 + block.rows.length * row); heading(block);
      for (let day = 1; day <= 30; day++) { font(7, GREY); doc.text(String(day), LEFT + label + (day - 0.5) * cell, y + 2.6, { align: 'center' }); }
      y += 4;
      for (const text of block.rows) {
        const lines = wrap(text, 9, label - 3).slice(0, 2); write(lines, LEFT, y + (row - tall(lines, 9)) / 2 - 0.4, 9);
        doc.setDrawColor('#9fb0c0'); doc.setLineWidth(0.25); if (!text) doc.line(LEFT, y + row - 2, LEFT + label - 4, y + row - 2);
        doc.setDrawColor(mix(topic.color, 0.7));
        for (let day = 0; day < 30; day++) doc.roundedRect(LEFT + label + day * cell + 0.3, y + 2.4, cell - 0.6, cell - 0.6, 0.7, 0.7, 'S');
        y += row;
      }
    },
    lines() { doc.setDrawColor('#b9c6d2'); doc.setLineWidth(0.3); for (y += 5; y < BOTTOM; y += 10) doc.line(LEFT, y, LEFT + WIDTH, y); },
    text(block) {
      const paras = paragraph(block.paras || [block.text], 11, WIDTH);
      need(headingHeight(block) + tall(paras[0].slice(0, 3), 11)); heading(block);
      for (const lines of paras) { for (const line of lines) { need(lineHeight(11)); write([line], LEFT, y, 11); y += lineHeight(11); } y += 1.8; }
      y -= 1.8;
    },
    /** Running text in short chapters, each with a coloured title. */
    story(block) {
      block.parts.forEach((part, index) => {
        const paras = paragraph([part.text].flat(), 11.2, WIDTH - 5), title = wrap(part.title, 12, WIDTH - 5, 'bold');
        const height = tall(title, 12) + 0.8 + parasTall(paras, 11.2, 1.4);
        need(height + (index ? 0 : headingHeight(block)));
        if (!index) heading(block);
        write(title, LEFT + 5, y, 12, part.color || topic.color, 'bold');
        writeParas(paras, LEFT + 5, y + tall(title, 12) + 0.8, 11.2, 1.4);
        y += height + 3.4;
      });
      y -= 3.4;
    },
    note(block) {
      const lines = wrap(block.text, 10.5, WIDTH - 25), head = block.heading ? wrap(block.heading, 11.5, WIDTH - 25, 'bold') : [], height = 8 + tall(head, 11.5) + tall(lines, 10.5) + (head.length ? 1 : 0);
      need(height); outline(LEFT, y, WIDTH, height, mix(topic.color, 0.45));
      badge('i', LEFT + 4.5, y + 4, topic.color, 8);
      write(head, LEFT + 17, y + 3.8, 11.5, topic.dark, 'bold'); write(lines, LEFT + 17, y + 4.6 + tall(head, 11.5), 10.5);
      y += height;
    },
    tiles(block) {
      const columns = block.columns || 2, gap = 4, width = (WIDTH - gap * (columns - 1)) / columns, titleSize = 11 - (block.small || 0) / 2, textSize = (columns > 2 ? 9.8 : 10.4) - (block.small || 0) * 0.8;
      const cells = block.items.map(item => {
        const marked = item.badge != null, inset = marked ? 15.5 : 5, inner = width - inset - 4;
        const title = item.title ? wrap(item.title, titleSize, inner, 'bold') : [], text = item.text ? wrap(item.text, textSize, inner) : [];
        return { item, marked, inset, title, text, height: Math.max(8 + tall(title, titleSize) + tall(text, textSize) + (title.length && text.length ? 0.8 : 0), marked ? 15 : 0) };
      });
      // A short group stays on one page.
      if (cells.length <= columns * 2) {
        let total = headingHeight(block) - gap;
        for (let start = 0; start < cells.length; start += columns) total += gap + Math.max(...cells.slice(start, start + columns).map(cell => cell.height));
        need(total);
      }
      for (let start = 0; start < cells.length; start += columns) {
        const row = cells.slice(start, start + columns), height = Math.max(...row.map(cell => cell.height));
        need(height + (start ? 0 : headingHeight(block)));
        if (!start) heading(block);
        row.forEach(({ item, marked, inset, title, text }, index) => {
          const x = LEFT + index * (width + gap), color = item.tone === 'good' ? GOOD : item.tone === 'care' ? CARE : item.color || topic.color;
          box(x, y, width, height, item.tone === 'good' ? GOOD_SOFT : item.tone === 'care' ? CARE_SOFT : mix(color, 0.1));
          if (!marked) { doc.setFillColor(color); doc.roundedRect(x, y, width, 1.5, 0.7, 0.7, 'F'); }
          if (marked) badge(item.badge, x + 3.6, title.length && text.length ? y + 3.8 : y + (height - 9) / 2, color, 9);
          const lift = title.length && text.length ? 4 : (height - tall(title, titleSize) - tall(text, textSize)) / 2;
          write(title, x + inset, y + lift, titleSize, INK, 'bold'); write(text, x + inset, y + lift + tall(title, titleSize) + (title.length ? 0.8 : 0), textSize);
        });
        y += height + gap;
      }
      y -= gap;
    },
    two(block) {
      const size = 10.6 - (block.small || 0);
      const width = (WIDTH - 5) / 2, sides = [[block.left, GOOD, GOOD_SOFT, true], [block.right, CARE, CARE_SOFT, false]]
        .map(([side, color, soft, good]) => ({ side, color, soft, good, lines: side.items.map(item => wrap(item, size, width - 16)) }));
      const height = 17 + Math.max(...sides.map(({ lines }) => lines.reduce((sum, item) => sum + tall(item, size) + 1.4, 0)));
      need(height);
      sides.forEach(({ side, color, soft, good, lines }, index) => {
        const x = LEFT + index * (width + 5); let top = y + 14;
        box(x, y, width, height, soft, 4); box(x, y, width, 10, color, 4); doc.setFillColor(color); doc.rect(x, y + 5, width, 5, 'F');
        font(12, '#ffffff', 'bold'); doc.text(side.heading, x + 5, y + 6.8);
        for (const item of lines) { tick(x + 5, top + 0.2, good); write(item, x + 11, top, size); top += tall(item, size) + 1.4; }
      });
      y += height;
    },
    bars(block) {
      const labels = block.rows.map(row => wrap(row.name, 10.8, WIDTH - 20, 'bold')), texts = block.rows.map(row => block.detailed && row.text ? wrap(row.text, 10.4, WIDTH) : []);
      block.rows.forEach((row, index) => {
        const height = tall(labels[index], 10.8) + 6.4 + (texts[index].length ? tall(texts[index], 10.4) + 2.4 : 0);
        need(height + (index ? 0 : headingHeight(block)));
        if (!index) heading(block);
        write(labels[index], LEFT, y, 10.8, INK, 'bold'); write([String(row.score)], LEFT + WIDTH, y, 10.8, row.color || topic.color, 'bold', 'right');
        const top = y + tall(labels[index], 10.8) + 0.4;
        box(LEFT, top, WIDTH, 3.2, '#e9eef3', 1.6); box(LEFT, top, Math.max(WIDTH * row.score / 100, 3.4), 3.2, row.color || topic.color, 1.6);
        write(texts[index], LEFT, top + 4.2, 10.4);
        y += height;
      });
      if (block.note) { const lines = wrap(block.note, 9.8, WIDTH); need(tall(lines, 9.8)); write(lines, LEFT, y, 9.8, GREY); y += tall(lines, 9.8); } else y -= 2;
    },
    async figure(block) {
      const image = await figurePicture(block.figure, '#ffffff'), wide = block.rows[0].word ? 100 : block.rows.length > 6 ? 92 : 84, step = block.rows.length > 6 ? 8.8 : 12, drawn = image ? wide * image.ratio : 0, note = block.note ? wrap(block.note, 9.8, WIDTH - 10) : [];
      const height = Math.max(drawn, block.rows.length * step) + (note.length ? tall(note, 9.8) + 7 : 0) + 6;
      need(height + headingHeight(block)); heading(block);
      outline(LEFT, y, WIDTH, height, mix(topic.color, 0.3), '#ffffff', 4.5);
      const inner = Math.max(drawn, block.rows.length * step);
      if (image) place(image, LEFT + 2, y + 3 + (inner - drawn) / 2, wide);
      const x = LEFT + wide + 6, width = WIDTH - wide - 12; let top = y + 3 + (inner - block.rows.length * step) / 2;
      for (const row of block.rows) {
        write(wrap(row.name, 9.8, width - 8, 'bold').slice(0, 1), x, top, 9.8, INK, 'bold'); write([row.word || String(row.score)], x + width, top, row.word ? 8.8 : 9.8, row.color || topic.color, 'bold', 'right');
        box(x, top + 5.4, width, 2.2, '#e9eef3', 1.1); box(x, top + 5.4, Math.max(width * row.score / 100, 2.4), 2.2, row.color || topic.color, 1.1);
        top += step;
      }
      if (note.length) write(note, LEFT + 5, y + inner + 6, 9.8, GREY);
      y += height;
    },
    sliders(block) {
      const note = block.note ? wrap(block.note, 9.8, WIDTH) : [], left = 100, width = WIDTH - left - 6, texts = block.rows.map(row => wrap(row.text || '', 10.4, width)), rows = texts.map(lines => Math.max(12.4, tall(lines, 10.4) + 2.4));
      need(headingHeight(block) + rows.reduce((sum, value) => sum + value, 0) + tall(note, 9.8)); heading(block);
      block.rows.forEach((row, index) => {
        const first = row.value <= 50;
        write([row.left], LEFT, y, 10.2, first ? topic.dark : GREY, first ? 'bold' : 'normal'); write([row.right], LEFT + left, y, 10.2, first ? GREY : topic.dark, first ? 'normal' : 'bold', 'right');
        box(LEFT, y + 6.4, left, 2.4, mix(topic.color, 0.2), 1.2); doc.setFillColor('#ffffff'); doc.rect(LEFT + left / 2 - 0.3, y + 6.4, 0.6, 2.4, 'F');
        const x = LEFT + 3 + (left - 6) * row.value / 100; doc.setFillColor(topic.color); doc.circle(x, y + 7.6, 2.6, 'F'); doc.setFillColor('#ffffff'); doc.circle(x, y + 7.6, 0.9, 'F');
        write(texts[index], LEFT + left + 6, y + 0.8, 10.4);
        y += rows[index];
      });
      write(note, LEFT, y, 9.8, GREY); y += tall(note, 9.8);
    },
    list(block) {
      block.items.forEach((item, index) => {
        const lines = wrap(item, 10.8, WIDTH - 8), height = tall(lines, 10.8) + 2;
        need(height + (index ? 0 : headingHeight(block)));
        if (!index) heading(block);
        doc.setFillColor(topic.color); doc.circle(LEFT + 2, y + 2.5, 1.3, 'F'); write(lines, LEFT + 7, y, 10.8); y += height;
      });
      y -= 2;
    },
    async cards(block) {
      if (block.heading) heading(block);
      // The overview stays on one page: a fifth row, or the note and the second set of cards that follow, make the cards lower.
      const at = topic.blocks.indexOf(block), next = topic.blocks[at + 1], more = next?.kind === 'note' && topic.blocks[at + 2]?.kind === 'cards' ? topic.blocks[at + 2].items.length : 0;
      const rows = Math.ceil(block.items.length / 3) + Math.ceil(more / 3);
      const after = next?.kind === 'note' ? tall(wrap(next.text, 10.6, WIDTH - 12), 10.6) + 24 : 0;
      const width = 56, gap = 5, height = Math.min(block.heading ? 60 : 52, (BOTTOM - y - after) / rows - 1), photo = Math.min(block.heading ? 38 : 28, height - (block.heading ? 20 : 22));
      for (let start = 0; start < block.items.length; start += 3) {
        need(height);
        for (const [index, item] of block.items.slice(start, start + 3).entries()) {
          const x = LEFT + index * (width + gap), image = await photoPicture(item.photo, photo / width);
          outline(x, y, width, height - 3, mix(topic.color, 0.35));
          if (image) place(image, x + 0.6, y + 0.6, width - 1.2, photo - 0.6); else box(x, y, width, photo, mix(topic.color, 0.25));
          badge(item.number, x + 2.4, y + 2.4, item.color || topic.color, 8);
          font(10.6, INK, 'bold');
          const size = item.title.split(' ').some(word => doc.getTextWidth(word) > width - 6) ? 9 : 10.6, title = wrap(item.title, size, width - 6, 'bold').slice(0, 2);
          write(title, x + 3, y + photo + 2.6, size, INK, 'bold');
          write(wrap(item.field, 8.4, width - 6).slice(0, 3 - title.length), x + 3, y + photo + 3.2 + tall(title, 10.6), 8.4, GREY);
        }
        y += height + 1;
      }
      y -= 4;
    },
    career: careerBlock,
    job: jobBlock,
  };

  /** ÄLEUET: a profession on half a page: picture, reason, talents and the paths inside, with the closest ones marked. */
  async function jobBlock(block) {
    const half = (BOTTOM - TOP - 8) / 2, usual = leading, inner = WIDTH - 12, x = LEFT + 6, side = 46, image = await photoPicture(block.photo, 0.7);
    if (block.slot) y = TOP + half + 8; else if (y > TOP + 1) runningHead();
    const start = y, right = x + side + 6, beside = inner - side - 6, dark = blend(block.color, '#000000', 0.62), names = 50, texts = inner - names - 9;
    const fit = size => {
      leading = 1.26;
      const why = wrap([block.why, block.hard].filter(Boolean).join(' '), size + 0.4, beside), title = wrap(block.title, 15, beside - 12, 'bold'), unt = block.unt ? wrap(block.unt, 8.6, beside - 12) : [];
      const rows = block.paths.map(path => { const name = wrap(path.name, size, names, 'bold'), text = wrap(path.text, size, texts), need = wrap(path.need, size - 1, texts), left = tall(name, size) + (path.mark ? lineHeight(8) + 1.8 : 0), height = Math.max(left, tall(text, size) + tall(need, size - 1)); return { ...path, name, text, need, height }; });
      const head = Math.max(side * 0.7, tall(title, 15) + lineHeight(9) + tall(unt, 8.6) + 2 + tall(why, size + 0.4) + 8.6);
      return { size, why, title, unt, rows, head, free: half - 11 - head - 8 - rows.reduce((sum, row) => sum + row.height, 0) };
    };
    let page; for (const size of [10.2, 9.8, 9.4, 9, 8.6]) { page = fit(size); if (page.free >= 9) break; }
    const { size, rows } = page;
    outline(LEFT, start, WIDTH, half, mix(block.color, 0.5), '#ffffff', 4); doc.setFillColor(block.color); doc.roundedRect(LEFT, start, WIDTH, 2, 1, 1, 'F');
    y = start + 6;
    if (image) place(image, x, y, side); badge(block.number, right, y, block.color, 9);
    write(page.title, right + 12, y - 0.4, 15, dark, 'bold'); let line = y + tall(page.title, 15);
    write([block.field], right + 12, line, 9, block.color, 'bold'); line += lineHeight(9);
    if (page.unt.length) write(page.unt, right + 12, line, 8.6, GREY); line = Math.max(line + tall(page.unt, 8.6), y + 9) + 2;
    write(page.why, right, line, size + 0.4); line += tall(page.why, size + 0.4) + 1.8;
    let at = right;
    for (const item of block.talents) {
      font(8.6, INK, 'bold'); const wide = doc.getTextWidth(item.name) + 11; if (at + wide > x + inner) break;
      box(at, line, wide, 6.2, mix(block.color, 0.16), 3.1); badge(item.rank, at + 0.6, line + 0.6, block.color, 5); write([item.name], at + 7, line + 1.2, 8.6, INK, 'bold'); at += wide + 2;
    }
    y += page.head + 4; write([block.labels.paths], x, y, 11.4, block.color, 'bold'); y += lineHeight(11.4) + 0.6;
    const gap = Math.min(Math.max((page.free - 2) / rows.length, 1.4), 5.4);
    rows.forEach((row, index) => {
      const height = row.height + gap;
      if (row.best) box(x - 3, y, inner + 6, height - 0.6, GOOD_SOFT, 2.6);
      else if (index && !rows[index - 1].best) { doc.setDrawColor(mix(block.color, 0.3)); doc.setLineWidth(0.2); doc.line(x, y, x + inner, y); }
      const top = y + (gap - 0.6) / 2; let under = top;
      write(row.name, x, under, size, row.best ? GOOD : dark, 'bold'); under += tall(row.name, size) + 0.8;
      if (row.mark) { font(8, '#ffffff', 'bold'); const wide = doc.getTextWidth(row.mark) + 5; box(x, under, wide, 4.6, GOOD, 2.3); write([row.mark], x + 2.5, under + 0.6, 8, '#ffffff', 'bold'); }
      write(row.text, x + names + 9, top, size); write(row.need, x + names + 9, top + tall(row.text, size), size - 1, row.best ? GOOD : GREY);
      y += height;
    });
    leading = usual; y = start + half;
  }


  /** One page per profession: long texts get tighter lines, then smaller letters, until the page is enough. */
  async function careerBlock(block) {
    if (y > TOP + 1) runningHead();
    const usual = leading, real = doc, top = y, page = pages;
    let chosen = [1.36, 0];
    for (chosen of [[1.36, 0], [1.28, 0], [1.24, 0.5], [1.2, 0.9], [1.16, 1.2]]) {
      doc = draft; leading = chosen[0]; await careerPage(block, chosen[1]);
      const used = pages - page; doc = real; pages = page; y = top;
      if (!used) break;
    }
    leading = chosen[0]; await careerPage(block, chosen[1]);
    leading = usual;
  }
  async function careerPage(block, less) {
    const size = 10.8 - less, image = await photoPicture(block.photo, 0.74), side = image ? 50 : 0, width = WIDTH - side - (side ? 6 : 0), x = LEFT + (side ? side + 6 : 0);
    const title = wrap(block.title, 17, width - 13, 'bold'), group = wrap(`${block.field} · ${block.group} (${block.code})`, 9.2, width - 13), headTall = Math.max(tall(title, 17) + tall(group, 9.2), 11);
    if (image) place(image, LEFT, y, side);
    badge(block.number, x, y, topic.color, 10);
    write(title, x + 13, y - 0.6, 17, topic.dark, 'bold'); write(group, x + 13, y + tall(title, 17) - 0.4, 9.2, GREY);
    // The text runs beside the photo first and takes the full width under it.
    const beside = side * 0.74, from = y + headTall + 1.6;
    write([block.tasks.length || block.process ? block.labels.about : block.labels.does], x, from, 11.4, topic.color, 'bold');
    let line = from + lineHeight(11.4);
    const words = block.does.join(' ').split(' ');
    while (words.length) {
      const near = line < y + beside, room = near ? width : WIDTH, count = wrap(words.join(' '), size, room)[0].split(' ').length;
      if (!near) line = Math.max(line, y + beside + 1.2);
      write([words.splice(0, count).join(' ')], near ? x : LEFT, line, size); line += lineHeight(size);
    }
    y = Math.max(line, y + beside) + 3;
    if (block.process) { const lines = wrap(block.process, size, WIDTH); heading({ heading: block.labels.process }); write(lines, LEFT, y, size); y += tall(lines, size) + 3; }
    if (block.tasks.length) { draw.list({ heading: block.labels.does, items: block.tasks }); y += 3; }
    if (block.roles.length) {
      draw.tiles({ heading: block.labels.roles, columns: 2, small: less, items: block.roles.map(role => ({ title: role.title, text: [role.task, role.place && `${block.labels.place}: ${role.place}`].filter(Boolean).join('\n') })) });
      y += 3.4;
    }
    draw.two2(block, less); y += 3.4;
    // Subjects, grants and scores on the left; universities and a first try on the right.
    const left = 98, right = WIDTH - left - 5, start = y, at = LEFT + left + 5, subjects = wrap(block.subjects, 10.4, left, 'bold');
    const facts = [block.uni && { title: block.uni.heading, text: block.uni.text }, { title: block.labels.trial, text: block.trial, good: true }].filter(Boolean).map(item => ({ ...item, head: wrap(item.title, 10.6, right - 8, 'bold'), lines: wrap(item.text, 9.8, right - 8) }));
    const note = block.grants?.note ? wrap(block.grants.note, 9, left) : [], rows = block.grants?.rows || [], cells = [0.16, 0.28, 0.28, 0.28].map(part => part * left), head = block.labels.grantHead.map((text, index) => wrap(text, 8.4, cells[index] - 3, 'bold')), headTall2 = Math.max(...head.map(lines => tall(lines, 8.4))) + 2.4;
    const leftTall = (block.subjects ? lineHeight(10.4) + tall(subjects, 10.4) + 1.6 : 0) + lineHeight(10.6) + (rows.length ? headTall2 + rows.length * 6.4 + 1 : 0) + tall(note, 9);
    const rightTall = facts.reduce((sum, item) => sum + 7 + tall(item.head, 10.6) + tall(item.lines, 9.8), 0) + 3 * (facts.length - 1);
    need(Math.max(leftTall, rightTall));
    let top = y;
    if (block.subjects) { write([block.labels.subjects], LEFT, top, 10.6, topic.color, 'bold'); top += lineHeight(10.6); write(subjects, LEFT, top, 10.4, INK, 'bold'); top += tall(subjects, 10.4) + 1.4; }
    write([block.labels.grants], LEFT, top, 10.6, topic.color, 'bold'); top += lineHeight(10.6) + 0.4;
    if (rows.length) {
      box(LEFT, top, left, headTall2, topic.color, 1.6); let cx = LEFT;
      head.forEach((lines, index) => { write(lines, cx + 2, top + (headTall2 - tall(lines, 8.4)) / 2, 8.4, '#ffffff', 'bold'); cx += cells[index]; });
      top += headTall2;
      rows.forEach((row, index) => { if (index % 2 === 0) { doc.setFillColor(mix(topic.color, 0.08)); doc.rect(LEFT, top, left, 6.4, 'F'); } cx = LEFT; row.forEach((value, cell) => { write([String(value)], cx + 2, top + 0.8, 10.2, INK, cell === 2 ? 'bold' : 'normal'); cx += cells[cell]; }); top += 6.4; });
      top += 1;
    }
    write(note, LEFT, top, 9, GREY);
    let other = y;
    const spare = Math.max(leftTall - rightTall, 0) / facts.length;
    for (const item of facts) {
      const height = 7 + tall(item.head, 10.6) + tall(item.lines, 9.8) + spare;
      box(at, other, right, height, item.good ? GOOD_SOFT : mix(topic.color, 0.1), 3); write(item.head, at + 4, other + 2.8, 10.6, item.good ? GOOD : topic.dark, 'bold'); write(item.lines, at + 4, other + 3.4 + tall(item.head, 10.6), 9.8);
      other += height + 3;
    }
    y += Math.max(leftTall, rightTall);
  }
  // Why it suits and what to think about: one box when there is nothing to warn about.
  draw.two2 = (block, small = 0) => {
    const size = 10.6 - small;
    if (block.care.length) return draw.two({ small, left: { heading: block.labels.why, items: block.why }, right: { heading: block.labels.care, items: block.care } });
    const lines = block.why.map(item => wrap(item, size, WIDTH - 16)), height = 17 + lines.reduce((sum, item) => sum + tall(item, size) + 1.4, 0);
    need(height); box(LEFT, y, WIDTH, height, GOOD_SOFT, 4); box(LEFT, y, WIDTH, 10, GOOD, 4); doc.setFillColor(GOOD); doc.rect(LEFT, y + 5, WIDTH, 5, 'F');
    font(12, '#ffffff', 'bold'); doc.text(block.labels.why, LEFT + 5, y + 6.8);
    let top = y + 14;
    for (const item of lines) { tick(LEFT + 5, top + 0.2, true); write(item, LEFT + 11, top, size); top += tall(item, size) + 1.4; }
    y += height;
  };

  async function drawSection(gap) {
    await sectionStart();
    for (const block of topic.blocks) { if (block.start && y > TOP + 1) runningHead(); await draw[block.kind](block); y += gap; }
  }
  /** The free part of the last page becomes a place for the student's and the counsellor's own words. */
  function talkLines({ heading: title, questions }) {
    const free = BOTTOM - y, count = Math.min(questions.length, Math.floor((free - 12) / 27));
    if (count < 1) return;
    y += 2; heading({ heading: title });
    const share = (BOTTOM - y) / count;
    for (const question of questions.slice(0, count)) {
      const top = y, lines = wrap(question, 10.6, WIDTH, 'bold');
      write(lines, LEFT, y, 10.6, INK, 'bold');
      doc.setDrawColor(mix(topic.color, 0.45)); doc.setLineWidth(0.3);
      for (let at = y + tall(lines, 10.6) + 8; at < top + share - 1; at += 9.4) doc.line(LEFT, at, LEFT + WIDTH, at);
      y = top + share;
    }
  }

  const drawNow = async section => {
    topic = section;
    // Try the section on a draft first: tighter lines are used only when they save a page.
    const count = async (gap, space) => { doc = draft; leading = space; const before = pages; await drawSection(gap); const used = pages - before; pages = before; starts.pop(); return { used, end: y }; };
    const roomy = await count(6, 1.4);
    let choice = [6, 1.4];
    if (!section.print) for (const option of [[4.4, 1.33], [3.6, 1.26], ...(section.id === 'combos' ? [[3, 1.22]] : [])]) if (roomy.used > 1 && (await count(...option)).used < roomy.used) { choice = option; break; }
    doc = final; leading = choice[1];
    await drawSection(choice[0]);
    if (section.talk) talkLines(section.talk);
    await new Promise(resolve => setTimeout(resolve, 0));
  };
  const sections = report.sections.filter(section => cover || !section.print);
  if (cover) { await coverPage(); nextPage(); }
  for (const section of sections) {
    // Pages for notes only fill the last printed sheet; a full sheet needs none.
    if (section.id === 'notes' && (pages + 1) % 4 === 0) continue;
    await drawNow(section);
  }
  if (cover) {
    // A booklet is printed on folded sheets, four pages each: more pages for notes fill the last sheet.
    const notes = sections.at(-1);
    while (notes?.id === 'notes' && starts.length === sections.length && (pages + 1) % 4) { topic = notes; leading = 1.4; runningHead(); draw.lines(); }
    await backCover();
    doc.setPage(2); leading = 1.4; await contentsPage();
  }
  const total = doc.getNumberOfPages();
  for (let page = cover ? 2 : 1; page <= total - (cover ? 1 : 0); page++) {
    doc.setPage(page); font(8.5, GREY);
    const outer = cover && page % 2 === 0, name = `${student} · ${date}`;
    doc.text(outer ? String(page) : name, LEFT, 290.5); doc.text(outer ? name : String(page), LEFT + WIDTH, 290.5, { align: 'right' });
  }
  doc.save(filename);
}
