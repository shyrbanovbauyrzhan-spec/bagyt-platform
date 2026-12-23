import { tr } from './i18n.js?v=39';
import { loadPdfWriter } from './report.js?v=65';

const fontFiles = [['NotoSans-Regular.ttf', 'normal'], ['NotoSans-Bold.ttf', 'bold']];
let fonts;
function loadFonts() {
  return fonts ||= Promise.all(fontFiles.map(async ([name, style]) => {
    const response = await fetch(new URL('../fonts/' + name, import.meta.url));
    if (!response.ok) throw new Error(tr(['PDF қарпі жүктелмеді.', 'Не удалось загрузить шрифт PDF.', 'Could not load the PDF font.']));
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 4096) binary += String.fromCharCode(...bytes.subarray(i, i + 4096));
    return [name, style, btoa(binary)];
  })).catch(error => { fonts = null; throw error; });
}

export async function saveConsultationPdf(report, student, date) {
  const [Writer, loadedFonts] = await Promise.all([loadPdfWriter(), loadFonts()]);
  const doc = new Writer({ unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true });
  for (const [name, style, encoded] of loadedFonts) {
    doc.addFileToVFS(name, encoded);
    doc.addFont(name, 'NotoSans', style);
  }

  const left = 18, width = 174, bottom = 278;
  const blue = '#174d77', ink = '#1b3048', grey = '#546879', pale = '#e6edf5', green = '#188a80';
  let currentPage = 0, y = 0, topic;
  const font = (size, color = ink, style = 'normal') => {
    doc.setFont('NotoSans', style);
    doc.setFontSize(size);
    doc.setTextColor(color);
  };
  const linesFor = (text, size, style = 'normal', max = width) => {
    font(size, ink, style);
    return doc.splitTextToSize(String(text ?? ''), max);
  };
  const printTitle = () => {
    font(9, blue, 'bold'); doc.text(topic.subtitle, left, y);
    const title = linesFor(topic.title, 17, 'bold');
    font(17, ink, 'bold'); doc.text(title, left, y + 9, { lineHeightFactor: 1.16 });
    y += 18 + (title.length - 1) * 7;
  };
  const newPage = continuation => {
    if (currentPage++) doc.addPage();
    const slim = currentPage > 1;
    doc.setFillColor(blue);
    doc.rect(0, 0, 210, slim ? 14 : 32, 'F');
    const studentLines = linesFor(`${student} · ${date}`, 9).slice(0, 2);
    if (slim) {
      font(9, '#ffffff', 'bold'); doc.text('BAĞYT', left, 9);
      font(9, '#ffffff'); doc.text(studentLines[0], left + width, 9, { align: 'right' });
    } else {
      font(13, '#ffffff', 'bold'); doc.text('BAĞYT', left, 10);
      font(9, '#ffffff'); doc.text(report.title, left, 17);
      doc.text(studentLines, left, 23, { lineHeightFactor: 1.1 });
    }
    y = slim ? 24 : 42;
    if (continuation) {
      font(9, grey); doc.text(topic.title + tr([' · жалғасы', ' · продолжение', ' · continued']), left, y);
      y += 9;
    } else printTitle();
  };
  const room = required => { if (y + required > bottom) newPage(true); };
  const printHeading = text => {
    const lines = linesFor(text, 11.5, 'bold');
    room(lines.length * 5.7 + 13);
    font(11.5, blue, 'bold');
    lines.forEach(line => { doc.text(line, left, y); y += 5.7; });
    y += 0.6;
  };
  for (const [index, page] of report.sections.entries()) {
    topic = page;
    // Short additional tests continue on the current page when there is enough room.
    if (page.flow && y < 170) {
      doc.setDrawColor(green); doc.line(left, y, left + width, y);
      y += 10; printTitle();
    } else newPage(false);
    for (const block of page.blocks) {
      // A profession starts on a new page when less than a third of the page is left.
      if (block.sub) { if (y > 200) newPage(true); else { doc.setDrawColor(green); doc.line(left, y - 3, left + width, y - 3); y += 5; } }
      printHeading(block.heading);
      if (block.metrics) {
        for (const row of block.metrics) {
          const label = linesFor(row.caption || row.name, 10, 'normal', width - 18);
          room(9 + label.length * 4);
          font(10); doc.text(label, left, y, { lineHeightFactor: 1.15 });
          font(10, blue, 'bold'); doc.text(String(row.score), left + width, y, { align: 'right' });
          y += label.length * 4 - 2;
          doc.setFillColor(pale); doc.roundedRect(left, y, width, 2.2, 0.7, 0.7, 'F');
          if (row.score > 0) {
            doc.setFillColor(green); doc.roundedRect(left, y, width * row.score / 100, 2.2, 0.7, 0.7, 'F');
          }
          y += 7;
        }
      } else if (block.links) {
        for (const item of block.links) {
          const lines = linesFor(item.name, 10);
          const url = new URL(`#/specialties/${encodeURIComponent(item.code)}`, location.href).href;
          room(lines.length * 4.6);
          font(10, blue);
          for (const line of lines) { doc.textWithLink(line, left, y, { url }); y += 4.6; }
        }
      } else {
        // Lists of short phrases are set in two columns.
        if (block.list && !block.plain && block.list.length > 2 && block.list.every(item => linesFor(item, 10.5).length === 1 && doc.getTextWidth(item) < width / 2 - 8)) {
          for (let item = 0; item < block.list.length; item += 2) {
            room(5.2);
            block.list.slice(item, item + 2).forEach((text, column) => {
              const x = left + column * width / 2;
              doc.setFillColor(green); doc.circle(x + 1.4, y - 1.3, 0.7, 'F');
              font(10.5); doc.text(text, x + 5, y);
            });
            y += 5.2;
          }
          y += 3.5;
          continue;
        }
        const indent = block.list && !block.plain ? 5 : 0;
        const parts = block.list || block.paras || [block.text];
        parts.forEach((part, order) => {
          const lines = linesFor(part, 10.5, 'normal', width - indent);
          font(10.5);
          lines.forEach((line, number) => {
            if (y + 5.5 > bottom) { newPage(true); font(10.5); }
            if (indent && !number) { doc.setFillColor(green); doc.circle(left + 1.4, y - 1.3, 0.7, 'F'); }
            doc.text(line, left + indent, y);
            y += 5.1;
          });
          if (order < parts.length - 1) y += block.list ? 0.8 : 1.8;
        });
      }
      y += 3.5;
    }
    if (index % 3 === 2) await new Promise(resolve => setTimeout(resolve, 0));
  }
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page++) {
    doc.setPage(page);
    doc.setDrawColor(pale);
    doc.line(left, 285, left + width, 285);
    font(9, grey);
    doc.text(tr(['BAĞYT · Кәсіби бағдар', 'BAĞYT · Профориентация', 'BAĞYT · Career guidance']), left, 290);
    doc.text(`${page} / ${total}`, left + width, 290, { align: 'right' });
  }
  doc.save('BAGYT-consultation.pdf');
}
