// BAĞYT · PDF reports. Builds A4 pages from HTML and downloads them as a real .pdf file.
const LIBS = [new URL('./vendor/jspdf-2.5.1.umd.min.js', import.meta.url).href, 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'];
let loading, pdfWriter;
const load1 = (src) => new Promise((ok, bad) => {
  const script = document.createElement('script');
  script.src = src;
  script.onload = ok;
  script.onerror = () => { script.remove(); bad(new Error('PDF library failed to load')); };
  document.head.appendChild(script);
});
export function loadPdfWriter() {
  if (window.jspdf?.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
  return pdfWriter ||= load1(LIBS[0]).then(() => window.jspdf.jsPDF)
    .catch(error => { pdfWriter = null; throw error; });
}
function loadLib() {
  return Promise.all([loadPdfWriter(), window.html2canvas ? Promise.resolve() :
    (loading ||= load1(LIBS[1]).catch(error => { loading = null; throw error; }))]);
}

/** pagesHtml: string of <section class="pdf-page">…</section> blocks */
export async function downloadPdf(pagesHtml, filename, onStatus) {
  onStatus?.(true);
  try {
    await loadLib();
    // Render pages in a visible (but covered) layer: html2canvas cannot paint off-screen nodes reliably.
    const cover = document.createElement('div');
    cover.className = 'pdf-busy'; cover.innerHTML = '<div><span>📄</span><b>PDF…</b></div>';
    document.body.appendChild(cover);
    const host = document.createElement('div');
    host.className = 'pdf-host';
    host.innerHTML = pagesHtml;
    document.body.appendChild(host);
    if (document.fonts?.ready) await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 400));
    const pages = [...host.querySelectorAll('.pdf-page')];
    const doc = new window.jspdf.jsPDF({ unit: 'px', format: [794, 1123], orientation: 'portrait', hotfixes: ['px_scaling'] });
    for (let i = 0; i < pages.length; i++) {
      const canvas = await window.html2canvas(pages[i], { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false, width: 794, height: 1123, windowWidth: 794 });
      if (i) doc.addPage([794, 1123], 'portrait');
      doc.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 794, 1123);
    }
    host.remove(); cover.remove();
    doc.save(filename);
  } finally { document.querySelectorAll('.pdf-host,.pdf-busy').forEach((x) => x.remove()); onStatus?.(false); }
}

/** Generic report for tests without a custom design: wraps the given HTML into pages. */
export function simplePages(title, who, date, bodyHtml) {
  return `<section class="pdf-page pdf-plain"><header class="pdf-top"><b>BAĞYT</b><span>${title}</span><span>${who} · ${date}</span></header>${bodyHtml}</section>`;
}

/** Radar chart (SVG) for n values 0–100 */
export function radarSvg(items, size = 360) {
  const c = size / 2, R = size / 2 - 46, n = items.length;
  const pt = (i, r) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  const ring = (f) => items.map((_, i) => pt(i, R * f).join(',')).join(' ');
  const poly = items.map((it, i) => pt(i, (R * it.v) / 100).join(',')).join(' ');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    ${[0.25, 0.5, 0.75, 1].map((f) => `<polygon points="${ring(f)}" fill="none" stroke="#c9d6ea" stroke-width="1"/>`).join('')}
    ${items.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#c9d6ea"/>`; }).join('')}
    <polygon points="${poly}" fill="#7b4fd655" stroke="#5b3fc0" stroke-width="2.5"/>
    ${items.map((it, i) => { const [x, y] = pt(i, (R * it.v) / 100); return `<circle cx="${x}" cy="${y}" r="5" fill="${it.color}" stroke="#fff" stroke-width="1.5"/>`; }).join('')}
    ${items.map((it, i) => { const [x, y] = pt(i, R + 26); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="20">${it.icon}</text><text x="${x}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#33456a">${it.v}%</text>`; }).join('')}
  </svg>`;
}
