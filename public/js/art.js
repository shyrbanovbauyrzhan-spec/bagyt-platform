// BAĞYT · own SVG illustrations (no emoji). Glyphs are drawn on a 24×24 grid with round strokes,
// then placed inside a test-specific medallion shape with a soft gradient.
const G = {
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 20a2 2 0 0 0 4 0',
  drop: 'M12 3c4 5 6 8.5 6 11a6 6 0 0 1-12 0c0-2.5 2-6 6-11z M9.5 15a2.5 2.5 0 0 0 2.5 2.5',
  recycle: 'M7 19H4.5l2.5-4.3 M17 19h2.5L17 14.7 M12 4.5l1.3 2.2 M7 19l5-8.7L17 19z M9.5 8.5L12 4l2.5 4.5',
  code: 'M8 7l-5 5 5 5 M16 7l5 5-5 5 M13.5 5l-3 14',
  server: 'M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01 M12 7h5 M12 17h5',
  bug: 'M12 8a4 4 0 0 1 4 4v3a4 4 0 0 1-8 0v-3a4 4 0 0 1 4-4z M12 8V6 M9.5 6.5l-1.5-2 M14.5 6.5l1.5-2 M8 12H4 M20 12h-4 M8 16l-3 2 M16 16l3 2 M12 11v8',
  robot: 'M6 8h12v10H6z M12 8V4 M10 4h4 M9.5 12.5h.01 M14.5 12.5h.01 M9.5 15.5h5 M3 12v3 M21 12v3',
  star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  shield: 'M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z M9 12l2 2 4-4',
  compass: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M15.5 8.5l-2 5-5 2 2-5z',
  book: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z M12 6v13',
  gear: 'M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z M12 2.5v3 M12 18.5v3 M2.5 12h3 M18.5 12h3 M5.3 5.3l2.1 2.1 M16.6 16.6l2.1 2.1 M5.3 18.7l2.1-2.1 M16.6 7.4l2.1-2.1',
  flame: 'M12 21c-3.9 0-6.5-2.7-6.5-6.2 0-3.6 3-5.6 3.5-9.3 2.2 1.4 3 3.3 3 5 1-.8 1.6-2 1.7-3.3 2.6 2 4.8 4.6 4.8 7.6 0 3.5-2.6 6.2-6.5 6.2z M12 21c-1.6 0-2.7-1.2-2.7-2.7 0-1.8 1.6-2.6 2.7-4.3 1.1 1.7 2.7 2.5 2.7 4.3 0 1.5-1.1 2.7-2.7 2.7z',
  leaf: 'M5 19c0-8 5-13 14-14-1 9-6 14-14 14z M5 19l8-8',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z M5 21h14',
  eye: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
  wave: 'M2 9c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5-1 M2 15c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5-1',
  mountain: 'M2 20l7-12 4 6 2.5-3.5L22 20z M7.5 10.5l1.5 1.5 1.3-1.6',
  key: 'M8 10a4 4 0 1 0 0 .1z M11.5 12H21 M18 12v3 M15 12v2',
  bolt: 'M13 2L4.5 13.5H11L10 22l8.5-11.5H12z',
  puzzle: 'M5 5h5a2 2 0 1 1 4 0h5v5a2 2 0 1 0 0 4v5h-5a2 2 0 1 0-4 0H5v-5a2 2 0 1 1 0-4z',
  scale: 'M12 3v18 M7 21h10 M5 7h14 M5 7l-3 6a3 3 0 0 0 6 0z M19 7l-3 6a3 3 0 0 0 6 0z',
  rocket: 'M12 2.5c3.5 2.5 5 6.2 5 10l-2.2 3.5H9.2L7 12.5c0-3.8 1.5-7.5 5-10z M12 8a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 1 0 12 8z M9.2 16l-2.7 3.5 M14.8 16l2.7 3.5 M12 17v4.5',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 1 3.6 10.8c-.8.6-1.1 1.4-1.1 2.2H9.5c0-.8-.3-1.6-1.1-2.2A6 6 0 0 1 12 3z',
  hands: 'M2 12l4-4 4 2 3-2 3 2 4-2 2 3-6 6-2-1-2 2-3-1-2 1z M9 15l2-2 M12 16l2-2',
  note: 'M9 18V5l11-2v13 M6 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0z M17 16a3 3 0 1 0 6 0a3 3 0 1 0-6 0z',
  brush: 'M20 3l-9 9 M14 9l1 1 M10.5 12.5a3 3 0 0 0-4 2.8c0 1.8-1.5 3.2-3.5 3.7 3.7 1.8 9 .8 9-3.5z',
  chart: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  target: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9z M12 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2z',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M3 12h18 M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z',
  house: 'M3 11l9-7 9 7 M5.5 9.5V20h13V9.5 M10 20v-5h4v5',
  tree: 'M12 22v-6 M12 2l6 8h-3l4 6H5l4-6H6z',
  sun: 'M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9z M12 1.5v2.5 M12 20v2.5 M1.5 12H4 M20 12h2.5 M4.6 4.6l1.8 1.8 M17.6 17.6l1.8 1.8 M4.6 19.4l1.8-1.8 M17.6 6.4l1.8-1.8',
  moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  mask: 'M3 6c6-2 12-2 18 0 0 7-3.5 13-9 13S3 13 3 6z M7.5 10.5c1-.8 2.2-.8 3 0 M13.5 10.5c1-.8 2.2-.8 3 0 M9 15c2 1.3 4 1.3 6 0',
  people: 'M8 7a3 3 0 1 0 0 6a3 3 0 1 0 0-6z M16.5 8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M2.5 20c.5-3.5 2.8-5.5 5.5-5.5s5 2 5.5 5.5 M13.5 15.2c1-.7 2-1 3-1 2.4 0 4.3 1.8 4.8 4.8',
  person: 'M12 3.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M4.5 21c.8-4.3 3.7-7 7.5-7s6.7 2.7 7.5 7',
  medal: 'M8 2l2.5 6 M16 2l-2.5 6 M12 8.5a6 6 0 1 0 0 12a6 6 0 1 0 0-12z M12 12l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5L11 14z',
  coin: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M14.8 8.8c-.6-.9-1.6-1.3-2.8-1.3-1.7 0-2.8.9-2.8 2.1 0 2.9 5.8 1.6 5.8 4.6 0 1.3-1.2 2.3-3 2.3-1.4 0-2.5-.5-3.1-1.5 M12 5.5v2 M12 16.5v2',
  anchor: 'M12 3a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M12 7v14 M8 10h8 M4 14c0 4 3.6 7 8 7s8-3 8-7 M4 14l-1.5 1.5 M20 14l1.5 1.5',
  feather: 'M20 4c-8 0-14 5-14 13v3 M6 20l7-7 M20 4c0 7-4 11-10 11 M17 8h-5',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7v5l3.5 2',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14',
  flag: 'M5 21V4 M5 4c3-1.5 6 1.5 9 0s4-.5 5 0v9c-1-.5-2-1-5 0s-6-1.5-9 0',
  chat: 'M4 5h16v11H9l-5 4z M8 9.5h8 M8 12.5h5',
  check: 'M4 12.5l5 5L20 6.5',
  cross: 'M6 6l12 12 M18 6L6 18',
  question: 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.3-1.5 2.4 M12 18h.01',
  plant: 'M12 21v-9 M12 12c0-4 3-7 7-7 0 4-3 7-7 7z M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z M8 21h8',
  tools: 'M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z M4 4l4 4 M3 7l4-4',
  flask: 'M9 3h6 M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3 M7.5 15h9',
  briefcase: 'M3 8h18v12H3z M8 8V5h8v3 M3 13h18',
  palette: 'M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z M7.5 11a1 1 0 1 0 0 .1z M10 7a1 1 0 1 0 0 .1z M15 7.5a1 1 0 1 0 0 .1z',
  megaphone: 'M3 10v4h3l9 5V5L6 10z M18 9a4 4 0 0 1 0 6 M7 14l1.5 5h2.5l-1-4.5',
  folder: 'M3 6h6l2 2h10v11H3z M7 13h10 M7 16h6',
  laptop: 'M5 5h14v10H5z M2 19h20l-2-4H4z',
  stethoscope: 'M6 3v6a4 4 0 0 0 8 0V3 M10 13v2a5 5 0 0 0 10 0v-2 M20 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z',
  diamond: 'M7 3h10l4 6-9 12L3 9z M3 9h18 M9.5 3L8 9l4 12 4-12-1.5-6',
  hourglass: 'M6 2h12 M6 22h12 M7 2c0 6 5 7 5 10s-5 4-5 10 M17 2c0 6-5 7-5 10s5 4 5 10',
  smile: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8.5 14c2 2.2 5 2.2 7 0 M9 9.5h.01 M15 9.5h.01',
  meh: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8.5 15h7 M9 9.5h.01 M15 9.5h.01',
  frown: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8.5 16c2-2 5-2 7 0 M9 9.5h.01 M15 9.5h.01',
  thumbup: 'M7 11v9H3v-9z M7 11l4-8c1.7 0 2.5 1 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7',
  thumbdown: 'M7 13V4H3v9z M7 13l4 8c1.7 0 2.5-1 2.2-2.6L12.6 15H19a2 2 0 0 0 2-2.3l-1.3-7A2 2 0 0 0 17.7 4H7',
  spark: 'M12 2v6 M12 16v6 M2 12h6 M16 12h6 M5 5l3.5 3.5 M15.5 15.5L19 19 M5 19l3.5-3.5 M15.5 8.5L19 5',
  battery: 'M3 7h16v10H3z M21 10v4 M6 10v4',
  battery3: 'M3 7h16v10H3z M21 10v4 M6 10v4 M9.5 10v4 M13 10v4 M16 10v4',
  lock: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4 M12 15v2',
  family: 'M7 4.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M17 4.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M12 11a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M2.5 20c0-4 2-6.5 4.5-6.5 M21.5 20c0-4-2-6.5-4.5-6.5 M9 20c.3-2 1.5-3.2 3-3.2s2.7 1.2 3 3.2',
  yurt: 'M3 12c3-5 15-5 18 0v8H3z M3 12h18 M12 6.5V3 M10 20v-5h4v5 M7 12v8 M17 12v8',
  cloud: 'M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4.3 4.3 0 0 1-.5 8.5z',
  road: 'M8 21L11 3 M16 21L13 3 M12 7v2 M12 12v2 M12 17v2',
};
export const GLYPHS = Object.keys(G);
export const GLYPH_PATH = G;

let uid = 0;
const SHAPES = {
  circle: '<circle cx="50" cy="50" r="46"/>',
  hex: '<path d="M50 4l40 23v46L50 96 10 73V27z"/>',
  shield: '<path d="M50 4l40 14v28c0 24-17 42-40 50C27 88 10 70 10 46V18z"/>',
  gem: '<path d="M26 8h48l22 28-46 58L4 36z"/>',
  drop: '<path d="M50 4c20 26 38 42 38 60a38 38 0 0 1-76 0C12 46 30 30 50 4z"/>',
  square: '<rect x="6" y="6" width="88" height="88" rx="24"/>',
  star: '<path d="M50 3l13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 34l30-4z"/>',
  ticket: '<path d="M8 18h84v22a10 10 0 0 0 0 20v22H8V60a10 10 0 0 0 0-20z"/>',
};

/** medallion: glyph in a shape. opts: {shape, c1, c2, fg, size, ring} */
export function art(glyph, { shape = 'circle', c1 = '#4c7fd9', c2 = '#203f7a', fg = '#fff', size = 64, cls = '', ring = false } = {}) {
  const id = 'ar' + (++uid);
  const sh = (SHAPES[shape] || SHAPES.circle);
  return `<svg class="art ${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <radialGradient id="${id}h" cx="30%" cy="22%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <g fill="url(#${id})">${sh}</g><g fill="url(#${id}h)">${sh}</g>
  ${ring ? `<g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" transform="translate(50 50) scale(.9) translate(-50 -50)">${sh}</g>` : ''}
  <g transform="translate(24 24) scale(2.17)" fill="none" stroke="${fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${G[glyph] || G.star}"/></g></svg>`;
}
/** bare glyph icon (inherits currentColor) */
export const icon = (glyph, size = 20, cls = '') => `<svg class="ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${G[glyph] || G.star}"/></svg>`;
