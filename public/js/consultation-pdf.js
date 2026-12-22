import { loadPdfWriter } from './report.js?v=57';

const fontFiles = [['NotoSans-Regular.ttf', 'normal'], ['NotoSans-Bold.ttf', 'bold']];
let fonts;
function loadFonts() {
  return fonts ||= Promise.all(fontFiles.map(async ([name, style]) => {
    const response = await fetch(new URL('../fonts/' + name, import.meta.url));
    if (!response.ok) throw new Error('PDF қарпі жүктелмеді.');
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
  const newPage = continuation => {
    if (currentPage++) doc.addPage();
    doc.setFillColor(blue);
    doc.rect(0, 0, 210, 32, 'F');
    font(13, '#ffffff', 'bold'); doc.text('BAĞYT', left, 10);
    const studentLines = linesFor(`${student} · ${date}`, 9).slice(0, 2);
    font(9, '#ffffff'); doc.text(report.title, left, 17);
    doc.text(studentLines, left, 23, { lineHeightFactor: 1.1 });
    font(9, blue, 'bold'); doc.text(topic.subtitle + (continuation ? ' · жалғасы' : ''), left, 42);
    const title = linesFor(topic.title, 18, 'bold');
    font(18, ink, 'bold'); doc.text(title, left, 54, { lineHeightFactor: 1.16 });
    y = 61 + (title.length - 1) * 7.4;
  };
  const room = required => { if (y + required > bottom) newPage(true); };
  const printHeading = text => {
    const lines = linesFor(text, 12, 'bold');
    room(lines.length * 5.7 + 13);
    font(12, blue, 'bold');
    lines.forEach(line => { doc.text(line, left, y); y += 5.7; });
    y += 1.8;
  };
  for (const [index, page] of report.sections.entries()) {
    topic = page;
    newPage(false);
    for (const block of page.blocks) {
      printHeading(block.heading);
      if (block.metrics) {
        for (const row of block.metrics) {
          const label = linesFor(row.caption || row.name, 10, 'normal', width - 18);
          room(8 + label.length * 4);
          font(10); doc.text(label, left, y, { lineHeightFactor: 1.15 });
          font(10, blue, 'bold'); doc.text(String(row.score), left + width, y, { align: 'right' });
          y += label.length * 4;
          doc.setFillColor(pale); doc.roundedRect(left, y, width, 2.2, 0.7, 0.7, 'F');
          if (row.score > 0) {
            doc.setFillColor(green); doc.roundedRect(left, y, width * row.score / 100, 2.2, 0.7, 0.7, 'F');
          }
          y += 5;
        }
      } else if (block.links) {
        for (const item of block.links) {
          const lines = linesFor(item.name + ' ↗', 10);
          const url = new URL(`#/specialties/${encodeURIComponent(item.code)}`, location.href).href;
          room(lines.length * 4.6);
          font(10, blue);
          for (const line of lines) { doc.textWithLink(line, left, y, { url }); y += 4.6; }
        }
      } else {
        const lines = linesFor(block.text, 12.5);
        font(12.5);
        for (const line of lines) {
          if (y + 6 > bottom) { newPage(true); font(12.5); }
          doc.text(line, left, y);
          y += 6.1;
        }
      }
      y += 5;
    }
    if (index % 3 === 2) await new Promise(resolve => setTimeout(resolve, 0));
  }
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page++) {
    doc.setPage(page);
    doc.setDrawColor(pale);
    doc.line(left, 285, left + width, 285);
    font(9, grey);
    doc.text('BAĞYT · Кәсіби бағдар', left, 290);
    doc.text(`${page} / ${total}`, left + width, 290, { align: 'right' });
  }
  doc.save('BAGYT-consultation.pdf');
}
