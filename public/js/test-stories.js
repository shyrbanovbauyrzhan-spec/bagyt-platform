// BAĞYT · animated emblems for every test (own SVG drawings, no generated pictures).
// storyImage(scene, cls) keeps its old name so every screen that used covers now gets the emblem.
import { GLYPH_PATH } from './art.js?v=39';
import { emblemBody } from './emblems.js?v=78';

const covers = {
  anketa: 'journal', types16: 'compass', gardner: 'planet', klimov: 'map',
  riasec: 'city', egogram: 'masks', enneagram: 'constellation',
  motivation: 'lantern', values: 'crystals', work_prefs: 'workshop',
  abilities: 'watering', psychotype: 'people', personality: 'traits', qabilet: 'qabilet-mark',
};
// The main tests have their own drawn emblem, the same as in the report.
const drawn = { journal: 'anketa', compass: 'types16', planet: 'gardner', city: 'riasec', constellation: 'enneagram', traits: 'personality' };
const workScenes = { N: 'nature', T: 'robot', H: 'people2', S: 'symbols', A: 'studio' };
export const coverOf = (key) => covers[key] || 'map';
export const workScene = (type) => workScenes[type];

// scene → [background top, background bottom, accent, glyph, decoration]
const S = {
  journal: ['#24499a', '#5b8def', '#f4c765', 'map', 'path'],
  compass: ['#2a1f5c', '#6f5bd3', '#f4c765', 'compass', 'needle'],
  planet: ['#0d1440', '#3d4f9c', '#f4c765', 'globe', 'orbit'],
  map: ['#1f6f5a', '#4caf7a', '#f4c765', 'mountain', 'hills'],
  city: ['#123a4a', '#2fa7a0', '#f4c765', 'house', 'windows'],
  masks: ['#3a1030', '#b8436a', '#f4c765', 'mask', 'swing'],
  constellation: ['#070d2b', '#26306e', '#ffe08a', 'star', 'stars'],
  lantern: ['#2a1206', '#9a3a0c', '#ffb347', 'flame', 'flicker'],
  crystals: ['#0c2340', '#1d5f8a', '#7fe0f0', 'diamond', 'sparkle'],
  workshop: ['#1f3550', '#3f8f8a', '#f4c765', 'briefcase', 'clock'],
  watering: ['#123a2a', '#3f9a5a', '#f4e27a', 'plant', 'grow'],
  people: ['#2a1f4a', '#5a3fa0', '#f4c765', 'person', 'rays'],
  armillary: ['#12163d', '#2d2a5e', '#f4c765', 'spark', 'rings'],
  nature: ['#1f6a3a', '#5fb36a', '#f4e27a', 'leaf', 'grow'],
  robot: ['#1d3550', '#4a7fb0', '#9fe0ff', 'gear', 'spin'],
  traits: ['#254264', '#37618a', '#e9c981', 'person', 'pulse'],
  people2: ['#7a2a4b', '#d0607e', '#ffd6a0', 'people', 'pulse'],
  symbols: ['#1d3a6b', '#3b7dd8', '#bfe0ff', 'chart', 'bars'],
  studio: ['#4e2a8a', '#9b5bd6', '#ffd6f0', 'palette', 'sparkle'],
};

let uid = 0;
function deco(kind, acc) {
  switch (kind) {
    case 'path': return `<path class="em-dash" d="M20 110 C60 70 90 120 130 80 S180 40 190 30" fill="none" stroke="${acc}" stroke-width="3" stroke-dasharray="6 8" stroke-linecap="round"/><circle class="em-bob" cx="190" cy="30" r="6" fill="${acc}"/>`;
    case 'needle': return `<g class="em-spin-slow" style="transform-origin:100px 70px"><circle cx="100" cy="70" r="52" fill="none" stroke="#ffffff33" stroke-width="2" stroke-dasharray="2 6"/></g><g class="em-wobble" style="transform-origin:100px 70px"><path d="M100 24 L106 70 L100 116 L94 70Z" fill="${acc}" opacity=".85"/></g>`;
    case 'orbit': return `<ellipse cx="100" cy="70" rx="78" ry="26" fill="none" stroke="#ffffff40" stroke-width="1.5"/><g class="em-spin" style="transform-origin:100px 70px"><circle cx="178" cy="70" r="7" fill="${acc}"/><circle cx="22" cy="70" r="4" fill="#9fd0ff"/></g>`;
    case 'hills': return `<path d="M0 120 Q50 80 100 110 T200 100 V140 H0Z" fill="#ffffff22"/><path class="em-drift" d="M-20 130 Q40 100 90 125 T220 118 V140 H-20Z" fill="#ffffff18"/>`;
    case 'windows': return [30, 60, 140, 170].map((x, i) => `<rect x="${x - 12}" y="${60 + (i % 2) * 15}" width="24" height="${80 - (i % 2) * 15}" rx="3" fill="#ffffff1f"/>${[0, 1, 2].map((j) => `<rect class="em-blink d${(i + j) % 4}" x="${x - 6}" y="${70 + (i % 2) * 15 + j * 18}" width="12" height="9" rx="2" fill="${acc}"/>`).join('')}`).join('');
    case 'swing': return `<g class="em-swing" style="transform-origin:42px 20px"><path transform="translate(24 36) scale(1.5)" d="${GLYPH_PATH.mask}" fill="none" stroke="${acc}" stroke-width="1.6" opacity=".8"/></g><g class="em-swing d2" style="transform-origin:158px 20px"><path transform="translate(140 40) scale(1.5)" d="${GLYPH_PATH.mask}" fill="none" stroke="#ffffffaa" stroke-width="1.6"/></g>`;
    case 'stars': return Array.from({ length: 16 }, (_, i) => `<circle class="em-twinkle d${i % 4}" cx="${(i * 53) % 190 + 5}" cy="${(i * 37) % 120 + 8}" r="${1 + (i % 3)}" fill="#fff"/>`).join('');
    case 'flicker': return `<ellipse class="em-glow" cx="100" cy="70" rx="70" ry="50" fill="${acc}" opacity=".25"/>`;
    case 'sparkle': return [[40, 30], [160, 40], [150, 110], [50, 105]].map(([x, y], i) => `<path class="em-twinkle d${i}" transform="translate(${x} ${y})" d="M0 -8 L2 -2 8 0 2 2 0 8 -2 2 -8 0 -2 -2Z" fill="${acc}"/>`).join('');
    case 'clock': return `<circle cx="160" cy="40" r="22" fill="none" stroke="${acc}" stroke-width="2.5"/><line class="em-spin" style="transform-origin:160px 40px" x1="160" y1="40" x2="160" y2="24" stroke="${acc}" stroke-width="3" stroke-linecap="round"/><line x1="160" y1="40" x2="170" y2="40" stroke="${acc}" stroke-width="2.5" stroke-linecap="round"/>`;
    case 'grow': return `<path class="em-sway" style="transform-origin:40px 130px" d="M40 130 C40 100 30 90 20 80 M40 105 C50 95 60 92 66 84" fill="none" stroke="${acc}" stroke-width="3" stroke-linecap="round"/><path class="em-sway d2" style="transform-origin:165px 130px" d="M165 130 C165 104 172 92 182 84" fill="none" stroke="${acc}" stroke-width="3" stroke-linecap="round"/>`;
    case 'rays': return `<g class="em-spin-slow" style="transform-origin:100px 70px">${['#e0607e', '#3b7dd8', '#6f4fc9', '#2fa77a', '#2b9ab0', '#f0a12e', '#9fb2c9'].map((c, i) => { const a = (i / 7) * Math.PI * 2; return `<line x1="${100 + Math.cos(a) * 48}" y1="${70 + Math.sin(a) * 48}" x2="${100 + Math.cos(a) * 66}" y2="${70 + Math.sin(a) * 66}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`; }).join('')}</g>`;
    case 'rings': return `<g class="em-spin-slow" style="transform-origin:100px 70px"><ellipse cx="100" cy="70" rx="70" ry="22" fill="none" stroke="${acc}" stroke-width="2"/></g><g class="em-spin-rev" style="transform-origin:100px 70px"><ellipse cx="100" cy="70" rx="22" ry="60" fill="none" stroke="#9fd0ff" stroke-width="2"/></g><g class="em-spin" style="transform-origin:100px 70px"><circle cx="170" cy="70" r="5" fill="${acc}"/></g>`;
    case 'spin': return `<g class="em-spin-slow" style="transform-origin:160px 38px"><path transform="translate(146 24) scale(1.2)" d="${GLYPH_PATH.gear}" fill="none" stroke="${acc}" stroke-width="2"/></g>`;
    case 'pulse': return `<circle class="em-pulse" cx="100" cy="70" r="46" fill="none" stroke="${acc}" stroke-width="2"/><circle class="em-pulse d2" cx="100" cy="70" r="46" fill="none" stroke="${acc}" stroke-width="2"/>`;
    case 'bars': return [0, 1, 2, 3].map((i) => `<rect class="em-bar d${i}" style="transform-origin:${150 + i * 12}px 120px" x="${145 + i * 12}" y="70" width="8" height="50" rx="3" fill="${acc}"/>`).join('');
    default: return '';
  }
}

export function storyImage(scene, className = '') {
  if (scene === 'qabilet-mark') return `<img class="story-image qabilet-mark ${className}" src="media/qabilet-mark.webp" alt="" width="246" height="179">`;
  // avatar characters keep their own picture files
  if (!S[scene] && /^[A-Z]/.test(scene || '')) return `<img class="story-image ${className}" src="media/test-stories/${scene}.webp" alt="" width="350" height="350" decoding="async">`;
  const s = S[scene] || S.map, id = 'em' + (++uid);
  const [c1, c2, acc, glyph, kind] = s;
  // A drawn emblem is always shown whole: on a wide, low card only its background is stretched.
  const picture = drawn[scene] && emblemBody(drawn[scene]);
  return `<svg class="story-image story-emblem ${className}" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid ${picture ? 'meet' : 'slice'}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <radialGradient id="${id}m" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient></defs>
    <rect ${picture ? 'x="-900" width="2000"' : 'width="200"'} height="140" fill="url(#${id})"/>${picture ? `<rect x="40" y="10" width="120" height="120" rx="33" fill="#fff"/><g transform="translate(43 13) scale(.95)">${picture}</g>` : `${deco(kind, acc)}
    <g class="em-bob" style="transform-origin:100px 70px"><circle cx="100" cy="70" r="34" fill="${acc}"/><circle cx="100" cy="70" r="34" fill="url(#${id}m)"/>
      <path transform="translate(80 50) scale(1.667)" d="${GLYPH_PATH[glyph] || GLYPH_PATH.star}" fill="none" stroke="${c1}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`}</svg>`;
}
