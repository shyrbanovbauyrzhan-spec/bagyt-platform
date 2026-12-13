// Realistic SVG planets: sphere shading, moving surface (rotation), rings, craters, clouds, atmosphere.
// Works on screen (animated) and in PDF (html2canvas renders inline SVG).
const P = {
  ling:   { base: ['#ffb27a', '#d9652b', '#7a2a0c'], bands: [], spots: [['#9c3f16', 22, 62, 9], ['#a8481b', 64, 34, 12], ['#b5531f', 76, 70, 7], ['#8f3612', 40, 28, 5], ['#a54419', 120, 55, 10], ['#9c3f16', 150, 30, 7]], glow: '#ff9a5a' },
  logic:  { base: ['#9fd0ff', '#3b7dd8', '#12346e'], bands: [['#5ea3f0', 18, 8], ['#2f6cc2', 34, 6], ['#7cb6f5', 52, 9], ['#2a5fb0', 70, 5], ['#6aa9ee', 84, 7]], glow: '#6fb0ff' },
  space:  { base: ['#e6cfff', '#9b59d0', '#3e1d6e'], bands: [['#c39be8', 30, 10], ['#8a49c4', 48, 6], ['#b583e0', 62, 9]], ring: '#e8d3ff', glow: '#c08cf0' },
  body:   { base: ['#8fd0ff', '#2f7fd0', '#0d3263'], continents: true, clouds: true, glow: '#7cc4ff' },
  music:  { base: ['#ffd0e2', '#e05a8a', '#6e1a3a'], bands: [['#f4a1c0', 26, 9], ['#c94676', 44, 6], ['#f7b8cf', 60, 10], ['#d4517f', 78, 5]], ring: '#ffd6e6', glow: '#ff8ab4' },
  inter:  { base: ['#fff0c4', '#e3a457', '#7a4a12'], bands: [['#f5d39a', 14, 7], ['#c98a3f', 26, 5], ['#f1c27d', 38, 8], ['#b8742c', 52, 6], ['#f5d39a', 66, 7], ['#c98a3f', 80, 6]], spots: [['#c0612a', 70, 58, 8]], glow: '#ffc56a' },
  intra:  { base: ['#c9d2ff', '#5b6fd6', '#1c2470'], bands: [['#7d8ee6', 40, 14], ['#4a5cc4', 64, 8]], glow: '#8c9cff' },
  nature: { base: ['#c8f0a8', '#4c9a2f', '#173f0c'], continents: true, clouds: true, land: '#2f7020', sea: '#4c9a2f', glow: '#9be07a' },
  exist:  { base: ['#c9f6ff', '#22a6c9', '#06334d'], bands: [['#5cc8e6', 36, 7], ['#178fb0', 58, 9]], sparkles: true, halo: true, glow: '#6fe0ff' },
};
let uid = 0;

export function planetSvg(k, size = 96, animate = true) {
  const p = P[k] || P.intra, id = 'pl' + (++uid);
  const W = 100, surfW = 200; // surface is 2× wide and slides left to fake rotation
  const surf = [];
  (p.bands || []).forEach(([c, y, h]) => surf.push(`<rect x="0" y="${y - h / 2}" width="${surfW}" height="${h}" fill="${c}" opacity=".85"/>`));
  (p.spots || []).forEach(([c, x, y, r]) => { surf.push(`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="${c}" opacity=".9"/>`, `<ellipse cx="${x + 100}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="${c}" opacity=".9"/>`); });
  if (p.continents) {
    const land = p.land || '#3f9a4b';
    const blobs = [[30, 40, 16, 11], [62, 64, 12, 15], [82, 30, 9, 7], [12, 70, 8, 6]];
    blobs.forEach(([x, y, rx, ry]) => [0, 100].forEach((o) => surf.push(`<ellipse cx="${x + o}" cy="${y}" rx="${rx}" ry="${ry}" fill="${land}"/>`)));
  }
  if (p.clouds) [[20, 22, 18, 4], [70, 48, 20, 3.5], [45, 80, 16, 3]].forEach(([x, y, rx, ry]) => [0, 100].forEach((o) => surf.push(`<ellipse cx="${x + o}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".7"/>`)));
  if (p.sparkles) [[25, 30], [70, 22], [55, 70], [85, 60], [35, 82]].forEach(([x, y]) => [0, 100].forEach((o) => surf.push(`<circle cx="${x + o}" cy="${y}" r="1.4" fill="#fff"/>`)));
  const ring = p.ring ? (back) => `<ellipse cx="50" cy="52" rx="${back ? 74 : 74}" ry="16" fill="none" stroke="${p.ring}" stroke-width="5" opacity="${back ? .45 : .9}" ${back ? `clip-path="url(#${id}rb)"` : `clip-path="url(#${id}rf)"`} transform="rotate(-16 50 50)"/>` : () => '';
  const pad = p.ring ? 30 : p.halo ? 14 : 8;
  const vb = `${-pad} ${-pad} ${W + 2 * pad} ${W + 2 * pad}`;
  return `<svg class="psvg" width="${size}" height="${size}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="${id}b" cx="35%" cy="32%" r="75%"><stop offset="0" stop-color="${p.base[0]}"/><stop offset=".55" stop-color="${p.base[1]}"/><stop offset="1" stop-color="${p.base[2]}"/></radialGradient>
    <radialGradient id="${id}s" cx="30%" cy="28%" r="80%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
    <radialGradient id="${id}h" cx="32%" cy="26%" r="30%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}g" r="50%"><stop offset=".62" stop-color="${p.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
    <clipPath id="${id}c"><circle cx="50" cy="50" r="46"/></clipPath>
    <clipPath id="${id}rb"><rect x="-40" y="-40" width="180" height="90"/></clipPath>
    <clipPath id="${id}rf"><rect x="-40" y="50" width="180" height="90"/></clipPath>
  </defs>
  <circle cx="50" cy="50" r="${p.halo ? 62 : 56}" fill="url(#${id}g)"/>
  ${p.halo ? `<circle cx="50" cy="50" r="57" fill="none" stroke="${p.glow}" stroke-width="1" stroke-dasharray="3 4" opacity=".7"/>` : ''}
  ${ring(true)}
  <circle cx="50" cy="50" r="46" fill="url(#${id}b)"/>
  <g clip-path="url(#${id}c)"><g class="${animate ? 'psurf' : ''}" style="--d:${18 + (uid % 7) * 3}s">${surf.join('')}</g></g>
  <circle cx="50" cy="50" r="46" fill="url(#${id}s)"/>
  <circle cx="50" cy="50" r="46" fill="url(#${id}h)"/>
  ${ring(false)}
</svg>`;
}
