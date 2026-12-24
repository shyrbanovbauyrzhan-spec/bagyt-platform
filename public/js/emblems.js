// BAĞYT · an own emblem for every test and chapter of the report. Each one shows what the test is known for:
// Holland's hexagon, the five sides of character, four letters, nine points. Drawn on a 120 × 120 field, no generated pictures.
const point = (radius, index, count, from = -90) => { const angle = (from + 360 * index / count) * Math.PI / 180; return [60 + radius * Math.cos(angle), 60 + radius * Math.sin(angle)].map(value => +value.toFixed(1)); };
const poly = (points, attributes) => `<polygon points="${points.map(pair => pair.join(',')).join(' ')}" ${attributes}/>`;
const plate = (from, to) => `<rect x="4" y="4" width="112" height="112" rx="30" fill="${from}"/><path d="M4 74C34 52 82 100 116 66V86a30 30 0 0 1-30 30H34A30 30 0 0 1 4 86Z" fill="${to}"/>`;
const HEX = ['#e2793a', '#3f83e0', '#cf5297', '#33ad80', '#e3a91f', '#6476dc'], FIVE = ['#f09a35', '#ea6b92', '#4a8fe8', '#38b588', '#9a6ce2'];
const NINE = ['#ef6f53', '#f0983a', '#f2c23d', '#8cbf4b', '#38b588', '#38a7c4', '#4a86e8', '#8a68dc', '#d8609c'];

const DRAW = {
  anketa: () => `${plate('#2f6bc4', '#255aa9')}<rect x="28" y="22" width="56" height="74" rx="9" fill="#fff"/><circle cx="46" cy="43" r="9" fill="#f4b941"/><path d="M33 64a13 11 0 0 1 26 0Z" fill="#f4b941"/>
    <path d="M65 40h11M65 49h11M36 75h40M36 84h26" stroke="#9db8dd" stroke-width="4" stroke-linecap="round"/><path d="m66 91 25-37 10 7-25 37-12 5Z" fill="#ff7d55"/><path d="m66 91 10 7-12 5Z" fill="#173f7a"/><path d="m91 54 4-6 10 7-4 6Z" fill="#ffd9cc"/>`,
  riasec: () => `${plate('#0f8a7e', '#0c776d')}${HEX.map((color, i) => { const a = point(46, i, 6, -120), b = point(46, i + 1, 6, -120); return poly([a, b, [60, 60]], `fill="${color}" stroke="#fff" stroke-width="3" stroke-linejoin="round"`); }).join('')}
    <circle cx="60" cy="60" r="19" fill="#fff"/><path d="m60 45 5 15-5 15-5-15Z" fill="#0c5f57"/><path d="m60 45 5 15H55Z" fill="#ff7d55"/><circle cx="60" cy="60" r="2.6" fill="#fff"/>`,
  personality: () => `${plate('#2b7fb0', '#246f9b')}${FIVE.map((color, i) => `<g transform="rotate(${i * 72} 60 60)"><path d="M60 58C42 44 44 20 60 14c16 6 18 30 0 44Z" fill="${color}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>`).join('')}
    <circle cx="60" cy="60" r="14" fill="#fff"/><path d="M53 58.5v.1M67 58.5v.1" stroke="#164a6b" stroke-width="4.4" stroke-linecap="round"/><path d="M54 65q6 5 12 0" fill="none" stroke="#164a6b" stroke-width="3" stroke-linecap="round"/>`,
  types16: (code = 'ENFJ') => `${plate('#6d4bc3', '#5d3eae')}${[[20, 20, '#ffd166'], [62, 20, '#ff8fa8'], [20, 62, '#7fd6e8'], [62, 62, '#a6e08c']].map(([x, y, color], i) => `<rect x="${x}" y="${y}" width="38" height="38" rx="11" fill="${color}"/>
    <text x="${x + 19}" y="${y + 28.5}" font-size="27" font-weight="700" text-anchor="middle" fill="#3f2a80" font-family="Noto Sans, Segoe UI, Roboto, Arial, sans-serif">${/^[A-Z]{4}$/.test(code) ? code[i] : 'ENFJ'[i]}</text>`).join('')}`,
  gardner: () => `${plate('#d97a16', '#c56b0e')}${NINE.map((color, i) => `<path transform="rotate(${i * 40} 60 60)" d="M60 40c-9-7-9-20 0-28 9 8 9 21 0 28Z" fill="${color}" stroke="#fff" stroke-width="2.4"/>`).join('')}
    <circle cx="60" cy="60" r="20" fill="#fff"/><path d="M50 57a10 10 0 1 1 20 0c0 5-5 6-5 11H55c0-5-5-6-5-11Z" fill="#f4b941"/><path d="M56 72h8" stroke="#8a4708" stroke-width="3" stroke-linecap="round"/>`,
  enneagram: () => { const at = i => point(40, i, 9); return `${plate('#c43d63', '#ae3154')}<circle cx="60" cy="60" r="40" fill="none" stroke="#fff" stroke-width="3"/>${poly([at(3), at(6), at(0)], 'fill="none" stroke="#ffd166" stroke-width="3.4" stroke-linejoin="round"')}
    ${poly([1, 4, 2, 8, 5, 7].map(at), 'fill="none" stroke="#ffc2d1" stroke-width="2.6" stroke-linejoin="round"')}${Array.from({ length: 9 }, (_, i) => { const [x, y] = at(i); return `<circle cx="${x}" cy="${y}" r="6.4" fill="${i % 3 ? '#fff' : '#ffd166'}"/>`; }).join('')}`; },
  whole: () => `${plate('#1f4e8c', '#19427a')}<circle cx="60" cy="60" r="45" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="2 8" stroke-linecap="round"/>${[...FIVE.slice(0, 4), '#ffd166'].map((color, i) => { const [x, y] = point(45, i, 5); return `<circle cx="${x}" cy="${y}" r="7.5" fill="${color}" stroke="#fff" stroke-width="2.6"/>`; }).join('')}
    <circle cx="60" cy="50" r="13" fill="#ffd166"/><path d="M36 86a24 22 0 0 1 48 0Z" fill="#fff"/>`,
  portrait: () => `${plate('#b45a1c', '#a04e15')}<path d="M60 20c23 0 34 14 34 31 0 10-4 16-9 22v25H52V86H42c-5 0-6-3-6-7V67l-7-4 7-14c1-17 9-29 24-29Z" fill="#fff"/><circle cx="62" cy="52" r="17" fill="#f7d3b8"/><path d="M62 62c-13-8-11-18-5-18 3 0 5 3 5 4 0-1 2-4 5-4 6 0 8 10-5 18Z" fill="#e2603f"/>`,
  career: () => `${plate('#0d7a5f', '#0a6a52')}<path d="M57 22h6v80h-6Z" fill="#ffe7b0"/><path d="M34 28h42l12 11-12 11H34Z" fill="#ffd166"/><path d="M86 55H46L34 66l12 11h40Z" fill="#fff"/><path d="M44 39h26M54 66h22" stroke="#0a5f49" stroke-width="4" stroke-linecap="round"/><path d="M40 102h40" stroke="#ffe7b0" stroke-width="6" stroke-linecap="round"/>`,
  jobs: () => `${plate('#1f5f9e', '#19518a')}<path d="M47 38v-8a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v8" fill="none" stroke="#fff" stroke-width="6"/><rect x="22" y="38" width="76" height="54" rx="11" fill="#ffd166"/><path d="M22 60c24 12 52 12 76 0V49a11 11 0 0 0-11-11H33a11 11 0 0 0-11 11Z" fill="#f4b02c"/><rect x="53" y="59" width="14" height="14" rx="4" fill="#12385f"/>`,
  next: () => `${plate('#c08a12', '#aa790c')}<rect x="25" y="28" width="70" height="66" rx="12" fill="#fff"/><path d="M25 46V40a12 12 0 0 1 12-12h46a12 12 0 0 1 12 12v6Z" fill="#e2603f"/><path d="M42 21v14M78 21v14" stroke="#74520a" stroke-width="6" stroke-linecap="round"/><path d="m43 68 11 11 23-23" fill="none" stroke="#33ad80" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  goals: () => `${plate('#2f7d8c', '#266d7b')}<path d="m14 96 32-46 16 21 11-14 33 39Z" fill="#fff"/><path d="m46 50 9 12-6 6-6-5-5 3Z" fill="#a9d8e0"/><path d="M73 57V22" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/><path d="M75 23h25l-7 9 7 9H75Z" fill="#ff7d55"/>`,
  notes: () => `${plate('#5d6f80', '#50616f')}<rect x="28" y="22" width="60" height="76" rx="9" fill="#fff"/><path d="M40 42h36M40 56h36M40 70h22" stroke="#b9c6d2" stroke-width="4.4" stroke-linecap="round"/><path d="m64 88 28-40 9 6-28 40-12 5Z" fill="#ffd166"/>`,
};

export const hasEmblem = key => key in DRAW;
/** SVG of an emblem. `code` puts the student's own four letters on the emblem of the 16 types. */
export const emblem = (key, { code, className = '' } = {}) => `<svg class="emblem ${className}" viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${DRAW[key]?.(code) || ''}</svg>`;
export const emblemBody = (key, code) => DRAW[key]?.(code) || '';
