// Small pictures shared by the university, applicant and double-degree pages: line icons, step strips and bars.
// Plain SVG and CSS (css/admissions.css, "Small pictures"), nothing moves.
const ICONS = {
  cap: '<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.500M22 9v6"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M8 8h8M8 11h8M12 11v6"/>',
  house: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 5a3.5 3.5 0 010 6.500M18 14.500c2.2.8 3.5 2.9 3.5 5.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
  doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  pen: '<path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.200L12 17l-5.6 3.1 1.2-6.200L3 9.600l6.3-.8L12 3z"/>',
  plane: '<path d="M21 4L3 11l6 2.500L12 20l3-5 6-11z"/><path d="M9 13.500L21 4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
  talk: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
};
export const icon = (name) => `<svg class="vi" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/** Steps in a row, one under another on a phone: [icon, title, small text]. Texts are ready HTML. */
export const strip = (rows) => `<ol class="v-strip">${rows.map(([name, title, text]) => `<li>${icon(name)}<b>${title}</b><span>${text}</span></li>`).join('')}</ol>`;

/** Bars of different length: [title, value for the length, words shown on the right]. */
export function bars(rows) {
  const top = Math.max(...rows.map(([, value]) => value));
  return `<ul class="v-bars">${rows.map(([title, value, words]) => `<li><span>${title}</span><b>${words}</b><i style="--w:${Math.max(3, Math.round(value / top * 100))}%"></i></li>`).join('')}</ul>`;
}

/** One bar cut into parts: [title, size, colour number 1 to 5, words]. The titles stand under it. */
export const parts = (rows) => `<div class="v-parts"><div aria-hidden="true">${rows.map(([, size, colour]) => `<i class="c${colour}" style="flex:${size}"></i>`).join('')}</div>
  <ul>${rows.map(([title, size, colour, words]) => `<li><i class="c${colour}"></i><span>${title}</span><b>${words ?? size}</b></li>`).join('')}</ul></div>`;

/** Two diplomas, one over the other: the sign of the double-degree pages. */
export const diplomas = `<svg class="v-diplomas" viewBox="0 0 120 92" aria-hidden="true"><g transform="rotate(-9 44 40)"><rect x="8" y="12" width="66" height="50" rx="6" fill="#fff" stroke="#f4c765" stroke-width="3"/><path d="M20 26h42M20 35h42M20 44h24" stroke="#9db6d3" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="50" r="7" fill="#00a7c4"/></g>
  <g transform="rotate(8 78 54)"><rect x="44" y="30" width="66" height="50" rx="6" fill="#fff" stroke="#f4c765" stroke-width="3"/><path d="M56 44h42M56 53h42M56 62h24" stroke="#9db6d3" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="68" r="7" fill="#e4572e"/><path d="M92 74l-2 10 6-3 6 3-2-10" fill="#e4572e"/></g></svg>`;
