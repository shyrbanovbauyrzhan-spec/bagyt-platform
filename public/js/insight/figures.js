// BAĞYT · figures of the results as plain SVG strings. The same picture goes to the screen and to the PDF.
const esc = value => String(value ?? '').replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
const FONT = 'font-family="Noto Sans, Segoe UI, Roboto, Arial, sans-serif"';
const svg = (width, height, body) => ({ width, height, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" ${FONT}>${body}</svg>` });
const at = (cx, cy, radius, index, count) => { const angle = -Math.PI / 2 + (2 * Math.PI * index) / count; return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]; };
const text = (x, y, value, size, color, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle" ${extra}>${esc(value)}</text>`;

export const RIASEC_COLORS = { R: '#d9783a', I: '#3b7dd8', A: '#c94f91', S: '#2fa77a', E: '#d9a01e', C: '#5b6fd6' };

/** Holland's hexagon: the filled shape is the student's answers. rows: [{ key, name, score }] */
export function hexagon(rows, letters = true) {
  const cx = 230, cy = 205, R = 135, order = ['R', 'I', 'A', 'S', 'E', 'C'];
  const row = key => rows.find(item => item.key === key) || { score: 0, name: '' };
  const first = [...rows].sort((a, b) => b.score - a.score)[0]?.key;
  const big = key => key === first;
  const ring = part => order.map((_, i) => at(cx, cy, R * part, i, 6).join(',')).join(' ');
  return svg(460, 410, `
    ${[1, 0.75, 0.5, 0.25].map((part, i) => `<polygon points="${ring(part)}" fill="${i % 2 ? '#ffffff' : '#f1f6fa'}" stroke="#cbd8e4"/>`).join('')}
    ${order.map((_, i) => { const [x, y] = at(cx, cy, R, i, 6); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#cbd8e4"/>`; }).join('')}
    <polygon points="${order.map((key, i) => at(cx, cy, R * Math.max(row(key).score, 4) / 100, i, 6).join(',')).join(' ')}" fill="#0f8a7e" fill-opacity=".28" stroke="#0f8a7e" stroke-width="3" stroke-linejoin="round"/>
    ${order.map((key, i) => { const [x, y] = at(cx, cy, R * Math.max(row(key).score, 4) / 100, i, 6); return `<circle cx="${x}" cy="${y}" r="6" fill="${RIASEC_COLORS[key]}" stroke="#fff" stroke-width="2"/>`; }).join('')}
    ${order.map((key, i) => { const [x, y] = at(cx, cy, R + 30, i, 6), large = big(key);
      return `<circle cx="${x}" cy="${y}" r="${large ? 25 : 19}" fill="${RIASEC_COLORS[key]}"/>${large ? `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${RIASEC_COLORS[key]}" stroke-width="2.5"/>` : ''}
        ${text(x, y + (letters ? 7 : 6), letters ? key : row(key).score, letters ? 20 : 15, '#fff', 'font-weight="700"')}`; }).join('')}
    ${order.map((key, i) => { const [x, y] = at(cx, cy, R + 30, i, 6), side = i === 1 || i === 2 ? 1 : i === 4 || i === 5 ? -1 : 0;
      const dx = side ? x + side * 6 : x + (i ? -92 : 92), dy = side ? (i === 1 || i === 5 ? y - (big(key) ? 38 : 28) : y + (big(key) ? 48 : 38)) : y + 6;
      return text(dx, dy, `${row(key).name} ${letters ? row(key).score : ''}`.trim(), 14, '#24364a', 'font-weight="700"'); }).join('')}`);
}

/** Nine-pointed figure of the Enneagram with the leading point lit up. */
export function ninePoints(rows, wing) {
  const cx = 230, cy = 205, R = 142, place = key => at(cx, cy, R, Number(key) % 9, 9);
  const path = keys => keys.map(key => place(key).join(',')).join(' ');
  const first = rows[0].key;
  return svg(460, 410, `
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff7fa" stroke="#e3b7c6" stroke-width="3"/>
    <polygon points="${path([3, 6, 9])}" fill="none" stroke="#c43d63" stroke-opacity=".45" stroke-width="2.5"/>
    <polygon points="${path([1, 4, 2, 8, 5, 7])}" fill="none" stroke="#7c1f3a" stroke-opacity=".35" stroke-width="2.5"/>
    ${[...rows].reverse().map(({ key, score }) => { const [x, y] = place(key), top = String(key) === String(first), near = String(key) === String(wing), r = top ? 34 : 15 + score * 0.1;
      const [lx, ly] = at(cx, cy, R + (top ? 0 : 38), Number(key) % 9, 9);
      return `${top ? `<circle cx="${x}" cy="${y}" r="43" fill="#c43d63" fill-opacity=".2"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${top ? '#c43d63' : near ? '#e58ba5' : '#ffffff'}" stroke="#c43d63" stroke-width="${top ? 0 : 2}"/>
        ${text(x, y + (top ? 11 : 6), key, top ? 32 : 17, top || near ? '#fff' : '#7c1f3a', 'font-weight="700"')}${top ? '' : text(lx, ly + 5, score, 13, '#6a5560')}`; }).join('')}
    ${text(cx, cy + 6, rows[0].score, 34, '#c43d63', 'font-weight="700" opacity=".9"')}`);
}

/** Gardner's wheel: nine petals, the longer the petal the closer the ability. */
export function wheel(rows, order) {
  const cx = 230, cy = 215, inner = 34, R = 150, step = (2 * Math.PI) / order.length;
  const petal = (from, to, radius) => { const p = (a, r) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`; return `M${p(from, inner)} L${p(from, radius)} A${radius} ${radius} 0 0 1 ${p(to, radius)} L${p(to, inner)} A${inner} ${inner} 0 0 0 ${p(from, inner)}Z`; };
  return svg(460, 430, `${order.map((key, i) => {
    const row = rows.find(item => item.key === key), from = -Math.PI / 2 + i * step + 0.025, to = from + step - 0.05, middle = (from + to) / 2;
    const radius = inner + (R - inner) * Math.max(row.score, 5) / 100, lx = cx + (R + 34) * Math.cos(middle), ly = cy + (R + 24) * Math.sin(middle);
    const nx = cx + Math.max(radius - 18, inner + 14) * Math.cos(middle), ny = cy + Math.max(radius - 18, inner + 14) * Math.sin(middle);
    return `<path d="${petal(from, to, R)}" fill="#f3f1ec"/><path d="${petal(from, to, radius)}" fill="${row.color}"/>
      ${text(nx, ny + 5, row.score, 14, '#fff', 'font-weight="700"')}${text(lx, ly + 5, row.name, 14, '#33302a', 'font-weight="700"')}`; }).join('')}
    <circle cx="${cx}" cy="${cy}" r="${inner - 5}" fill="#fff"/><path d="M${cx - 11} ${cy + 5}a11 11 0 1 1 22 0c0 5-5 7-5 11h-12c0-4-5-6-5-11Z" fill="#f2b33d"/><rect x="${cx - 5}" y="${cy + 18}" width="10" height="4" rx="2" fill="#8a4708"/>`);
}

/** Five sides of the character as filled columns. */
export function columns(rows) {
  const top = 40, height = 270, width = 54;
  return svg(460, 390, rows.map((row, i) => {
    const x = 20 + i * 84 + 15, filled = Math.max(height * row.score / 100, width), y = top + height - filled;
    return `<rect x="${x}" y="${top}" width="${width}" height="${height}" rx="27" fill="#edf2f6"/><rect x="${x}" y="${y}" width="${width}" height="${filled}" rx="27" fill="${row.color}"/>
      <circle cx="${x + 27}" cy="${y + 27}" r="20" fill="#fff"/>${text(x + 27, y + 33, row.score, 16, row.color, 'font-weight="700"')}${text(x + 27, top + height + 26, row.name, rows.some(item => item.name.length > 11) ? 10 : 12.5, '#24364a', 'font-weight="700"')}`;
  }).join(''));
}

/** Directions of the ҰБТ as a web: the further the shape reaches, the closer the direction. rows: [{ short, near, color, place }] in a fixed order. */
export function directionWeb(rows) {
  const cx = 290, cy = 200, R = 142, count = rows.length, reach = row => 0.24 + 0.76 * row.near;
  const ring = part => rows.map((_, i) => at(cx, cy, R * part, i, count).join(',')).join(' ');
  return svg(580, 400, `
    ${[1, 0.75, 0.5, 0.25].map((part, i) => `<polygon points="${ring(part)}" fill="${i % 2 ? '#ffffff' : '#eef6f3'}" stroke="#c8ddd5"/>`).join('')}
    ${rows.map((_, i) => { const [x, y] = at(cx, cy, R, i, count); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#c8ddd5"/>`; }).join('')}
    <polygon points="${rows.map((row, i) => at(cx, cy, R * reach(row), i, count).join(',')).join(' ')}" fill="#0d7a5f" fill-opacity=".26" stroke="#0d7a5f" stroke-width="3" stroke-linejoin="round"/>
    ${rows.map((row, i) => { const [x, y] = at(cx, cy, R * reach(row), i, count), top = row.place <= 3;
      return `<circle cx="${x}" cy="${y}" r="${top ? 14 : 6}" fill="${row.color}" stroke="#fff" stroke-width="2.5"/>${top ? text(x, y + 6, row.place, 16, '#fff', 'font-weight="700"') : ''}`; }).join('')}
    ${rows.map((row, i) => { const [x, y] = at(cx, cy, R + 22, i, count), side = Math.abs(x - cx) < 12 ? 'middle' : x > cx ? 'start' : 'end', words = row.short.split(' '), lines = row.short.length > 13 && words.length > 1 ? [words.slice(0, -1).join(' '), words.at(-1)] : [row.short];
      return lines.map((line, k) => `<text x="${x}" y="${y + 5 + (k - (lines.length - 1) / 2) * 17}" font-size="17" text-anchor="${side}" fill="#24364a" font-weight="${row.place <= 3 ? 700 : 400}">${esc(line)}</text>`).join(''); }).join('')}`);
}
