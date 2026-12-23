// BAĞYT · draws a report (insight/report.js) as an illustrated A4 PDF. Text stays real text, so it can be searched and copied.
import { tr } from './i18n.js?v=39';
import { loadPdfWriter } from './report.js?v=65';
import { storyImage } from './test-stories.js?v=39';
import { cardCanvas } from './insight/share-card.js?v=72';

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

const W = 210, LEFT = 16, WIDTH = 178, BOTTOM = 281, TOP = 22;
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
const scenePicture = (scene, background) => picture(scene + background, async () => {
  const holder = document.createElement('div');
  holder.innerHTML = storyImage(scene);
  const node = holder.firstElementChild, drawn = node.tagName.toLowerCase() === 'svg';
  if (drawn) { node.setAttribute('width', 800); node.setAttribute('height', 560); }
  const image = await loadImage(drawn ? svgUrl(new XMLSerializer().serializeToString(node)) : node.src);
  const [canvas, context] = canvasOf(560, 560, background), width = image.naturalWidth || 800, height = image.naturalHeight || 560;
  clipRound(context, 560, 560, 42);
  const fit = scene === 'qabilet-mark' ? Math.min(560 / width, 560 / height) : Math.max(560 / width, 560 / height);
  if (scene === 'qabilet-mark') { context.fillStyle = '#ffffff'; context.fillRect(0, 0, 560, 560); }
  context.drawImage(image, (560 - width * fit) / 2, (560 - height * fit) / 2, width * fit, height * fit);
  return { data: canvas.toDataURL('image/jpeg', 0.9), ratio: 1 };
});
const photoPicture = (photo, ratio, background = '#ffffff') => photo ? picture([photo.src, photo.tile, ratio, background].join(), async () => {
  const sheet = await loadImage(photo.src), size = sheet.naturalWidth / 4, height = size * ratio;
  const [canvas, context] = canvasOf(480, Math.round(480 * ratio), background);
  clipRound(context, canvas.width, canvas.height, 26);
  context.imageSmoothingQuality = 'high';
  context.drawImage(sheet, (photo.tile % 4) * size + 2, Math.floor(photo.tile / 4) * size + (size - height) / 2 + 1, size - 4, height - 3, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL('image/jpeg', 0.86), ratio };
}) : Promise.resolve(null);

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
    doc.setFillColor(topic.color); doc.rect(0, 0, W, 12, 'F');
    font(9, '#ffffff', 'bold'); doc.text(topic.kicker, LEFT, 7.8);
    const name = wrap(topic.title, 9, 90)[0]; font(9, '#ffffff'); doc.text(name, LEFT + WIDTH, 7.8, { align: 'right' });
    y = TOP;
  };
  const need = height => { if (y + height > BOTTOM) runningHead(); };

  async function coverPage() {
    nextPage();
    const dark = '#12305a';
    doc.setFillColor(dark); doc.rect(0, 0, W, 297, 'F');
    doc.setFillColor('#1b4279'); doc.circle(182, 40, 62, 'F'); doc.setFillColor('#17396b'); doc.circle(20, 262, 74, 'F');
    font(15, '#f4c765', 'bold'); doc.text('BAĞYT', LEFT, 24);
    const hero = report.sections.find(section => /^[A-Z]/.test(section.scene)) || report.sections[0], image = await scenePicture(hero.scene, '#f4c765');
    if (image) { box(LEFT - 2, 40, 76, 76, '#f4c765', 6.8); place(image, LEFT, 42, 72); }
    const title = wrap(report.title, 34, 90, 'bold');
    write(title, 100, 50, 34, '#ffffff', 'bold');
    write(wrap(report.subtitle, 15, 90), 100, 54 + tall(title, 34), 15, '#cfe0f5');
    doc.setFillColor('#f4c765'); doc.rect(100, 82, 22, 1.4, 'F');
    write(wrap(student, 20, 90, 'bold'), 100, 88, 20, '#ffffff', 'bold');
    write([date], 100, 101, 11, '#cfe0f5');
    font(12, '#ffffff', 'bold'); doc.text(tr(['Ішінде не бар', 'Что внутри', 'What is inside']), LEFT, 134);
    const items = report.sections, half = Math.ceil(items.length / 2), step = Math.min(17, 136 / half);
    items.forEach((section, index) => {
      const x = LEFT + (index >= half ? 91 : 0), top = 140 + (index % half) * step;
      doc.setFillColor(mix(section.color, 1)); doc.roundedRect(x, top, 87, step - 2.6, 3, 3, 'F');
      const lines = wrap(section.id === 'anketa' ? section.kicker : /^\d/.test(section.kicker) || /портрет|Portrait/i.test(section.kicker) ? section.title : section.kicker, 10.5, 70, 'bold').slice(0, 2);
      badge(index + 1, x + 3, top + (step - 2.6 - 7) / 2, section.dark, 7);
      write(lines, x + 13, top + (step - 2.6 - tall(lines, 10.5)) / 2, 10.5, '#ffffff', 'bold');
      contents.push([x, top, 87, step - 2.6]);
    });
  }
  const contents = [], starts = [];

  async function sectionStart() {
    nextPage(); starts.push(pages);
    const image = topic.scene ? await scenePicture(topic.scene, '#ffffff') : null, textWidth = image ? 122 : WIDTH;
    const title = wrap(topic.title, 23, textWidth, 'bold').slice(0, 3), subtitle = wrap(topic.subtitle, 11.5, textWidth).slice(0, 3);
    const height = Math.max(image ? 58 : 40, 27 + tall(title, 23) + tall(subtitle, 11.5));
    doc.setFillColor(topic.color); doc.rect(0, 0, W, height, 'F');
    doc.setFillColor(mix(topic.color, 0.86)); doc.circle(196, 6, 34, 'F'); doc.setFillColor(topic.dark); doc.rect(0, height, W, 1.6, 'F');
    const chip = wrap(topic.kicker, 9.5, textWidth - 8, 'bold')[0];
    font(9.5, '#ffffff', 'bold'); const chipWidth = doc.getTextWidth(chip) + 8;
    box(LEFT, 9, chipWidth, 7, topic.dark, 3.5); font(9.5, '#ffffff', 'bold'); doc.text(chip, LEFT + 4, 13.7);
    write(title, LEFT, 20, 23, '#ffffff', 'bold');
    write(subtitle, LEFT, 21.5 + tall(title, 23), 11.5, '#ffffff');
    if (image) { box(LEFT + WIDTH - 45, 7.5, 45, 45, '#ffffff', 5); place(image, LEFT + WIDTH - 43.5, 9, 42); }
    y = height + 9;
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

  const draw = {
    portrait(block) {
      const paras = paragraph(block.paras, 11.5, WIDTH - 16), head = wrap(block.heading, 14.5, WIDTH - 16, 'bold'), height = 13 + tall(head, 14.5) + parasTall(paras, 11.5, 2.4);
      need(height);
      box(LEFT, y, WIDTH, height, topic.soft, 4.5); doc.setFillColor(topic.color); doc.roundedRect(LEFT, y, 2.6, height, 1.3, 1.3, 'F');
      write(head, LEFT + 9, y + 5, 14.5, topic.dark, 'bold');
      writeParas(paras, LEFT + 9, y + 7.4 + tall(head, 14.5), 11.5, 2.4);
      y += height;
    },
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
      const columns = block.columns || 2, gap = 4, width = (WIDTH - gap * (columns - 1)) / columns, titleSize = 11, textSize = columns > 2 ? 9.8 : 10.4;
      const cells = block.items.map(item => {
        const marked = item.badge != null, inset = marked ? 15.5 : 5, inner = width - inset - 4;
        const title = item.title ? wrap(item.title, titleSize, inner, 'bold') : [], text = item.text ? wrap(item.text, textSize, inner) : [];
        return { item, marked, inset, title, text, height: Math.max(8 + tall(title, titleSize) + tall(text, textSize) + (title.length && text.length ? 0.8 : 0), marked ? 15 : 0) };
      });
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
      const width = (WIDTH - 5) / 2, sides = [[block.left, GOOD, GOOD_SOFT, true], [block.right, CARE, CARE_SOFT, false]]
        .map(([side, color, soft, good]) => ({ side, color, soft, good, lines: side.items.map(item => wrap(item, 10.6, width - 16)) }));
      const height = 17 + Math.max(...sides.map(({ lines }) => lines.reduce((sum, item) => sum + tall(item, 10.6) + 1.4, 0)));
      need(height);
      sides.forEach(({ side, color, soft, good, lines }, index) => {
        const x = LEFT + index * (width + 5); let top = y + 14;
        box(x, y, width, height, soft, 4); box(x, y, width, 10, color, 4); doc.setFillColor(color); doc.rect(x, y + 5, width, 5, 'F');
        font(12, '#ffffff', 'bold'); doc.text(side.heading, x + 5, y + 6.8);
        for (const item of lines) { tick(x + 5, top + 0.2, good); write(item, x + 11, top, 10.6); top += tall(item, 10.6) + 1.4; }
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
      const image = await figurePicture(block.figure, '#ffffff'), wide = 96, step = block.rows.length > 6 ? 10.6 : 13, drawn = image ? wide * image.ratio : 0, note = block.note ? wrap(block.note, 9.8, WIDTH - 10) : [];
      const height = Math.max(drawn, block.rows.length * step) + (note.length ? tall(note, 9.8) + 7 : 0) + 6;
      need(height + headingHeight(block)); heading(block);
      outline(LEFT, y, WIDTH, height, mix(topic.color, 0.3), '#ffffff', 4.5);
      const inner = Math.max(drawn, block.rows.length * step);
      if (image) place(image, LEFT + 2, y + 3 + (inner - drawn) / 2, wide);
      const x = LEFT + wide + 6, width = WIDTH - wide - 12; let top = y + 3 + (inner - block.rows.length * step) / 2;
      for (const row of block.rows) {
        write(wrap(row.name, 10.2, width - 8, 'bold').slice(0, 1), x, top + 1.4, 10.2, INK, 'bold'); write([String(row.score)], x + width, top + 1.4, 10.2, row.color || topic.color, 'bold', 'right');
        box(x, top + 7.2, width, 3, '#e9eef3', 1.5); box(x, top + 7.2, Math.max(width * row.score / 100, 3.2), 3, row.color || topic.color, 1.5);
        top += step;
      }
      if (note.length) write(note, LEFT + 5, y + inner + 6, 9.8, GREY);
      y += height;
    },
    sliders(block) {
      const note = block.note ? wrap(block.note, 9.8, WIDTH) : [];
      need(headingHeight(block) + block.rows.length * 13 + tall(note, 9.8)); heading(block);
      for (const row of block.rows) {
        const first = row.value <= 50;
        write([row.left], LEFT, y, 10.8, first ? topic.dark : GREY, first ? 'bold' : 'normal'); write([row.right], LEFT + WIDTH, y, 10.8, first ? GREY : topic.dark, first ? 'normal' : 'bold', 'right');
        box(LEFT, y + 7, WIDTH, 2.6, mix(topic.color, 0.2), 1.3); doc.setFillColor('#ffffff'); doc.rect(LEFT + WIDTH / 2 - 0.3, y + 7, 0.6, 2.6, 'F');
        const x = LEFT + 3 + (WIDTH - 6) * row.value / 100; doc.setFillColor(topic.color); doc.circle(x, y + 8.3, 3, 'F'); doc.setFillColor('#ffffff'); doc.circle(x, y + 8.3, 1.1, 'F');
        y += 13;
      }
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
      const width = 56, gap = 5, photo = 28, height = 52;
      for (let start = 0; start < block.items.length; start += 3) {
        need(height);
        for (const [index, item] of block.items.slice(start, start + 3).entries()) {
          const x = LEFT + index * (width + gap), image = await photoPicture(item.photo, photo / width);
          outline(x, y, width, height - 3, mix(topic.color, 0.35));
          if (image) place(image, x + 0.6, y + 0.6, width - 1.2, photo - 0.6); else box(x, y, width, photo, mix(topic.color, 0.25));
          badge(item.number, x + 2.4, y + 2.4, topic.color, 8);
          font(10.6, INK, 'bold');
          const size = item.title.split(' ').some(word => doc.getTextWidth(word) > width - 6) ? 9 : 10.6, title = wrap(item.title, size, width - 6, 'bold').slice(0, 2);
          write(title, x + 3, y + photo + 2.6, size, INK, 'bold');
          write(wrap(item.field, 8.4, width - 6).slice(0, 3 - title.length), x + 3, y + photo + 3.2 + tall(title, 10.6), 8.4, GREY);
        }
        y += height + 1;
      }
      y -= 4;
    },
    async about(block) {
      const image = await scenePicture(block.scene, '#ffffff'), side = 44, x = LEFT + side + 7, width = WIDTH - side - 7;
      const items = block.items.map(item => ({ ...item, lines: wrap(item.text, 10.4, width) }));
      const height = Math.max(side, items.reduce((sum, item) => sum + lineHeight(11) + tall(item.lines, 10.4) + 2, 0));
      need(headingHeight(block) + height); heading(block);
      if (image) place(image, LEFT, y, side);
      let top = y;
      for (const item of items) { write([item.title], x, top, 11, topic.color, 'bold'); write(item.lines, x, top + lineHeight(11), 10.4); top += lineHeight(11) + tall(item.lines, 10.4) + 2; }
      y += height;
    },
    career: careerBlock,
  };

  /** One page per profession: long texts get tighter lines until the page is enough. */
  async function careerBlock(block) {
    if (y > TOP + 1) runningHead();
    const usual = leading, real = doc, top = y, page = pages;
    for (const space of block.tasks.length ? [1.33, 1.26, 1.19] : [usual]) {
      doc = draft; leading = space; await careerPage(block);
      const used = pages - page; doc = real; pages = page; y = top;
      if (!used) break;
    }
    await careerPage(block);
    leading = usual;
  }
  async function careerPage(block) {
    const image = await photoPicture(block.photo, 0.72), side = image ? (block.tasks.length ? 54 : 62) : 0, width = WIDTH - side - (side ? 6 : 0), x = LEFT + (side ? side + 6 : 0);
    const title = wrap(block.title, 17, width - 13, 'bold'), group = wrap(`${block.group} · ${block.code}`, 9.4, width - 13), does = paragraph(block.does, 11, width);
    const headTall = Math.max(tall(title, 17) + tall(group, 9.4), 11), textTall = headTall + 3 + lineHeight(11.5) + parasTall(does, 11), first = Math.max(side * 0.72, textTall);
    need(first + 40);
    if (image) place(image, LEFT, y, side);
    badge(block.number, x, y, topic.color, 10);
    write(title, x + 13, y - 0.6, 17, topic.dark, 'bold'); write(group, x + 13, y + tall(title, 17) - 0.4, 9.4, GREY);
    write([block.tasks.length ? block.labels.about : block.labels.does], x, y + headTall + 2.4, 11.5, topic.color, 'bold'); writeParas(does, x, y + headTall + 2.8 + lineHeight(11.5), 11);
    y += first + 5;
    if (block.tasks.length) {
      heading({ heading: block.labels.does });
      const half = (WIDTH - 6) / 2, cells = block.tasks.map(task => wrap(task, 10.4, half - 7));
      for (let start = 0; start < cells.length; start += 2) {
        const row = cells.slice(start, start + 2);
        row.forEach((lines, index) => { tick(LEFT + index * (half + 6), y, true); write(lines, LEFT + 6 + index * (half + 6), y, 10.4); });
        y += Math.max(...row.map(lines => tall(lines, 10.4))) + 1.2;
      }
      y += 3.5;
    }
    if (block.roles.length) {
      draw.tiles({ heading: block.labels.roles, columns: 2, items: block.roles.map(role => ({ title: role.title, text: [role.task, role.place && `${block.labels.place}: ${role.place}`].filter(Boolean).join('\n') })) });
      y += 4;
    }
    draw.two2(block); y += 3.5;
    const facts = [block.uni && { title: block.uni.heading, text: block.uni.text }, block.subjects && { title: block.labels.subjects, text: block.subjects }, { title: block.labels.trial, text: block.trial, tone: 'good' }].filter(Boolean);
    draw.tiles({ columns: facts.length, items: facts });
  }
  // Why it suits and what to think about: one box when there is nothing to warn about.
  draw.two2 = block => {
    if (block.care.length) return draw.two({ left: { heading: block.labels.why, items: block.why }, right: { heading: block.labels.care, items: block.care } });
    const lines = block.why.map(item => wrap(item, 10.6, WIDTH - 16)), height = 17 + lines.reduce((sum, item) => sum + tall(item, 10.6) + 1.4, 0);
    need(height); box(LEFT, y, WIDTH, height, GOOD_SOFT, 4); box(LEFT, y, WIDTH, 10, GOOD, 4); doc.setFillColor(GOOD); doc.rect(LEFT, y + 5, WIDTH, 5, 'F');
    font(12, '#ffffff', 'bold'); doc.text(block.labels.why, LEFT + 5, y + 6.8);
    let top = y + 14;
    for (const item of lines) { tick(LEFT + 5, top + 0.2, true); write(item, LEFT + 11, top, 10.6); top += tall(item, 10.6) + 1.4; }
    y += height;
  };

  async function drawSection(gap) {
    await sectionStart();
    for (const block of topic.blocks) { await draw[block.kind](block); y += gap; }
  }
  /** The free part of the last page of a test becomes a place for the student's own words. */
  function talkLines({ heading: title, text }) {
    const lines = wrap(text, 10.4, WIDTH);
    if (BOTTOM - y < 50) return;
    y += 2; heading({ heading: title }); write(lines, LEFT, y, 10.4, GREY); y += tall(lines, 10.4) + 9;
    doc.setDrawColor(mix(topic.color, 0.45)); doc.setLineWidth(0.3);
    for (let line = 0; line < 6 && y < BOTTOM - 4; line++, y += 10) doc.line(LEFT, y, LEFT + WIDTH, y);
  }

  if (cover) await coverPage();
  const card = cover && report.card && await cardCanvas(report.card).catch(error => { console.warn(error); return null; });
  if (card) { nextPage(); doc.addImage(card.toDataURL('image/jpeg', 0.9), 'JPEG', 29, 12, 152, 270.2, undefined, 'FAST'); }
  for (const section of report.sections) {
    topic = section;
    // Try the section on a draft first: tighter lines are used only when they save a page.
    const count = async (gap, space) => { doc = draft; leading = space; const before = pages; await drawSection(gap); const used = pages - before; pages = before; starts.pop(); return used; };
    const roomy = await count(7, 1.42), tight = roomy > 1 && await count(4.6, 1.34) < roomy;
    doc = final; leading = tight ? 1.34 : 1.42;
    await drawSection(tight ? 4.6 : 7);
    if (section.talk) talkLines(section.talk);
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  const total = doc.getNumberOfPages();
  contents.forEach(([x, top, width, height], index) => { doc.setPage(1); doc.link(x, top, width, height, { pageNumber: starts[index] }); });
  for (let page = cover ? 2 : 1; page <= total; page++) {
    doc.setPage(page); font(8.5, GREY);
    doc.text(`BAĞYT · ${student} · ${date}`, LEFT, 290.5); doc.text(`${page} / ${total}`, LEFT + WIDTH, 290.5, { align: 'right' });
  }
  doc.save(filename);
}
