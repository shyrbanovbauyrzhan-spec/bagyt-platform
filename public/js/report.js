// BAĞYT · PDF reports. Builds A4 pages from HTML and downloads them as a real .pdf file.
const LIB = 'https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.2/dist/html2pdf.bundle.min.js';
let loading;
function loadLib() {
  if (window.html2pdf) return Promise.resolve();
  loading ||= new Promise((ok, bad) => { const s = document.createElement('script'); s.src = LIB; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  return loading;
}

/** pagesHtml: string of <section class="pdf-page">…</section> blocks */
export async function downloadPdf(pagesHtml, filename, onStatus) {
  onStatus?.(true);
  try {
    await loadLib();
    const host = document.createElement('div');
    host.className = 'pdf-host';
    host.innerHTML = pagesHtml;
    document.body.appendChild(host);
    await new Promise((r) => setTimeout(r, 300));
    await window.html2pdf().set({
      margin: 0, filename,
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: null, logging: false },
      jsPDF: { unit: 'px', format: [794, 1123], orientation: 'portrait', hotfixes: ['px_scaling'] },
      pagebreak: { mode: ['css'], after: '.pdf-page' },
    }).from(host).save();
    host.remove();
  } finally { onStatus?.(false); }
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
