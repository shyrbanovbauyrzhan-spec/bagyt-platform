// BAĞYT · our own animal characters with a living flame. Pure SVG, animated by css/look.css.
// Between moods the character lives: act() makes it wave, dance, look around, stretch, doze and more.
// petSvg(id, mood): mood is 'burn' (flame alight), 'joy', 'low' (flame fading) or 'cold' (freezing).
const INK = '#17182f';
const HEAD = 'M200 50C288 48 344 98 345 172C346 206 330 236 304 254C276 275 238 284 200 284C162 284 124 275 96 254C70 236 54 206 55 172C56 98 112 48 200 50Z';
const BODY = 'M132 262C106 300 92 352 98 404C102 436 142 446 200 446C258 446 298 436 302 404C308 352 294 300 268 262Z';
const FLAME = 'M0 0C-40 0 -60 -26 -58 -58C-56 -86 -36 -98 -33 -124C-17 -114 -11 -102 -9 -90C4 -108 6 -134 -7 -160C36 -142 62 -102 58 -56C56 -24 38 0 0 0Z';
const STAR = 'M0 -21L6 -7.5L20.5 -6.5L9.5 3L13 17L0 9.5L-13 17L-9.5 3L-20.5 -6.5L-6 -7.5Z';
const ROUND_EAR = 'M70 122C40 104 36 54 68 40C98 28 132 50 134 82Z';
const ROUND_EAR_IN = 'M78 104C62 92 62 66 76 60C92 56 108 68 112 82Z';
const TALL_EAR = 'M72 142C58 96 56 40 74 14C108 26 142 60 156 88Z';
const TALL_EAR_IN = 'M86 118C78 86 78 58 84 42C104 54 124 76 134 92Z';
const LEAF_EAR = 'M92 128C54 122 24 96 20 66C54 58 96 72 116 100Z';
const BUSHY_TAIL = 'M116 418C30 440 -34 372 -4 280C4 250 22 238 30 226C52 250 92 276 100 330C104 356 108 372 122 384Z';
const TUFT = 'M172 60C166 40 182 28 200 26C198 34 202 38 208 38C216 32 226 32 234 38C226 44 228 52 226 60Z';
const TALL_TUFT = 'M168 62C162 36 178 22 196 10C194 24 198 30 206 32C214 22 226 20 238 24C228 32 232 46 230 60Z';
const LONG_TAIL = 'M112 404C40 420 -4 372 14 306C20 280 50 276 58 298C64 318 48 340 66 362C80 378 100 372 118 366Z';
const OWL_FACE = 'M200 128C176 92 118 92 90 128C62 166 78 226 122 242C158 254 188 240 200 214C212 240 242 254 278 242C322 226 338 166 310 128C282 92 224 92 200 128Z';

const path = (d, fill, width = 6, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const line = (d, color = INK, width = 6, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const plain = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const mirror = (shape) => `${shape}<g transform="matrix(-1 0 0 1 400 0)">${shape}</g>`;
const pair = (left, right) => `${left}<g transform="matrix(-1 0 0 1 400 0)">${right}</g>`;
const spots = (list, fill) => list.map(([x, y, rx, ry, turn]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${turn} ${x} ${y})" fill="${fill}"/>`).join('');

// a, b: light and dark fur; belly; iris; muzzle; nose; paw; scarf. Shapes are drawn on a 400 × 470 field.
const LOOKS = {
  Leopard: {
    a: '#f3f3fb', b: '#b7bbd8', belly: '#fff', ear: ROUND_EAR, earIn: ROUND_EAR_IN, earInColor: '#ffb9c4', iris: '#4fd0c0', muzzle: '#fff', nose: '#4a4668', paw: '#fff', arm: '#e6e7f6', scarf: '#3f6bff', lid: '#c9cce6',
    earTip: plain('M44 78C44 58 54 44 68 40C82 36 98 40 110 48C92 46 86 56 74 56C60 58 52 66 44 78Z', '#34355a'),
    tail: LONG_TAIL, tailMarks: spots([[24, 300, 10, 13, 20], [28, 340, 7, 12, -10], [48, 378, 12, 8, 40], [84, 394, 10, 7, 10]], '#34355a'),
    face: spots([[200, 76, 8, 13, 0], [174, 86, 7, 11, -20], [226, 86, 7, 11, 20], [200, 108, 6, 8, 0], [150, 72, 10, 7, -28], [250, 72, 10, 7, 28], [120, 100, 12, 8, -46], [280, 100, 12, 8, 46], [88, 146, 8, 12, 12], [312, 146, 8, 12, -12], [76, 186, 6, 10, 0], [324, 186, 6, 10, 0], [92, 222, 8, 6, 38], [308, 222, 8, 6, -38]], '#34355a'),
    chest: spots([[118, 330, 7, 10, 10], [282, 330, 7, 10, -10], [112, 372, 6, 9, 0], [288, 372, 6, 9, 0]], '#34355a'),
    tuft: 'M176 58C176 34 190 20 210 14C206 24 208 30 214 32C222 26 230 24 238 26C230 34 228 46 226 58Z',
  },
  Eagle: {
    bird: true, stern: true, a: '#a8673a', b: '#6a3a2c', belly: '#f1cf9b', iris: '#ffca3a', paw: '#ffb52e', scarf: '#7a5cff',
    beak: 'M200 190C228 190 242 206 236 224C230 238 214 238 210 250C208 262 204 268 200 272C196 268 192 262 190 250C186 238 170 238 164 224C158 206 172 190 200 190Z',
    tail: 'M112 398C70 420 34 424 18 408C34 402 40 396 44 388C30 388 20 380 16 368C46 372 82 362 116 350Z',
    face: plain('M200 62C130 60 70 98 60 170C74 156 82 160 88 176C96 164 108 164 112 182C124 146 160 136 186 156Q200 168 214 156C240 136 276 146 288 182C292 164 304 164 312 176C318 160 326 156 340 170C330 98 270 60 200 62Z', '#e8b36a'),
    chest: line('M150 330q10 14 20 0q10 14 20 0q10 14 20 0q10 14 20 0q10 14 20 0', '#c98d55', 5),
    tuft: 'M156 64C138 42 146 22 162 6C166 22 174 28 182 28C184 12 196 0 212 -6C208 10 214 20 222 24C230 14 240 10 252 12C240 26 246 44 240 64Z',
  },
  Fox: {
    a: '#ff9a3d', b: '#e2601c', belly: '#fff3e4', ear: TALL_EAR, earIn: TALL_EAR_IN, earInColor: '#4b2c3a', iris: '#ffc23d', muzzle: '#fff', nose: '#2f2540', paw: '#5a3040', scarf: '#16b39a',
    earTip: plain('M62 60C60 38 64 22 74 14C92 20 108 32 120 44C104 42 100 56 88 50C80 58 70 62 62 60Z', '#33243c'),
    tail: BUSHY_TAIL, tailMarks: plain('M-4 280C4 250 22 238 30 226C46 244 68 260 84 286C66 280 58 296 44 288C32 300 14 288 -4 280Z', '#fff6ea'),
    face: plain('M55 172C54 214 92 284 200 284C308 284 346 214 345 172C322 164 296 178 272 206C250 230 226 214 214 176C208 158 192 158 186 176C174 214 150 230 128 206C104 178 78 164 55 172Z', '#fff6ea'),
    tuft: TALL_TUFT,
  },
  Bear: {
    a: '#a9694a', b: '#6f3d33', belly: '#e9b98a', ear: ROUND_EAR, earIn: ROUND_EAR_IN, earInColor: '#e9a987', iris: '#ffb347', muzzle: '#f3cda0', nose: '#33202c', paw: '#7d4838', scarf: '#ff5a4e',
    face: plain('M200 60C214 92 214 122 204 150Q200 158 196 150C186 122 186 92 200 60Z', '#c98a62', 'opacity=".55"'), tuft: TUFT,
  },
  Wolf: {
    a: '#8e9ccb', b: '#55629c', belly: '#f1f4ff', ear: TALL_EAR, earIn: TALL_EAR_IN, earInColor: '#39406e', iris: '#ffd34d', muzzle: '#fff', nose: '#22243f', paw: '#f1f4ff', arm: '#8492c6', scarf: '#ffb52e',
    tail: 'M116 418C40 436 -22 380 2 296C8 268 18 252 22 238C52 254 90 288 98 334C102 356 108 372 122 384Z',
    tailMarks: plain('M2 296C8 268 18 252 22 238C40 248 60 264 74 284C60 284 54 300 40 294C28 306 12 300 2 296Z', '#39406e'),
    face: plain('M55 176C58 232 104 284 200 284C296 284 342 232 345 176C326 196 306 172 288 150C268 126 232 132 220 170C212 192 188 192 180 170C168 132 132 126 112 150C94 172 74 196 55 176Z', '#f1f4ff') + plain('M200 58C212 86 212 116 200 142C188 116 188 86 200 58Z', '#454f85'),
    tuft: 'M166 62C154 40 168 26 182 14C184 28 190 32 198 32C202 20 212 12 226 8C220 24 226 30 238 32C230 40 234 50 232 62Z',
  },
  Owl: {
    bird: true, a: '#8f86d8', b: '#5a4fae', belly: '#efe9ff', ear: 'M66 132C44 88 48 40 60 8C92 26 128 48 150 74Z', iris: '#ffa93a', paw: '#ffb52e', scarf: '#ff7fa8', lid: '#c9cce6',
    face: plain(OWL_FACE, '#efe9ff'), chest: line('M140 322q12 14 24 0q12 14 24 0q12 14 24 0q12 14 24 0q12 14 24 0', '#a79be6', 5),
  },
  Lion: {
    a: '#ffcb68', b: '#e2932f', belly: '#fff0cf', ear: ROUND_EAR, earIn: ROUND_EAR_IN, earInColor: '#b9612f', iris: '#5fc98a', muzzle: '#fff4dc', nose: '#4a2734', paw: '#ffd98c', arm: '#f7bd56', scarf: '#2f7cf6',
    behind: path('M200 12C230 -8 262 4 276 26C310 20 336 44 340 74C372 88 386 122 374 152C396 180 390 214 364 232C366 264 340 288 310 286C292 312 256 320 230 306C212 320 188 320 170 306C144 320 108 312 90 286C60 288 34 264 36 232C10 214 4 180 26 152C14 122 28 88 60 74C64 44 90 20 124 26C138 4 170 -8 200 12Z', '#a94d2c', 17),
    behindTop: plain('M200 12C230 -8 262 4 276 26C310 20 336 44 340 74C372 88 386 122 374 152C396 180 390 214 364 232C366 264 340 288 310 286C292 312 256 320 230 306C212 320 188 320 170 306C144 320 108 312 90 286C60 288 34 264 36 232C10 214 4 180 26 152C14 122 28 88 60 74C64 44 90 20 124 26C138 4 170 -8 200 12Z', '#b9582f'),
    tail: LONG_TAIL, tailMarks: plain('M14 306C20 280 50 276 58 298C62 312 52 328 56 340C40 346 20 340 8 344C6 330 10 318 14 306Z', '#a94d2c'),
    face: '', tuft: 'M160 64C146 40 166 20 190 8C188 20 194 26 202 26C214 14 232 14 246 24C236 32 240 48 238 64Z', tuftColor: '#b9582f',
  },
  Panda: {
    a: '#fbfbff', b: '#c9cde4', belly: '#fff', ear: ROUND_EAR, earColor: '#2d2f4a', earIn: ROUND_EAR_IN, earInColor: '#4a4d70', iris: '#7fd6ff', muzzle: '#fff', nose: '#2d2f4a', paw: '#2d2f4a', arm: '#34375a', scarf: '#ff8a3d', lid: '#4a4d70',
    face: mirror(plain('M104 150C122 126 164 126 176 152C186 182 172 216 144 224C112 232 88 214 90 188C92 174 96 160 104 150Z', '#34375a')), tuft: TUFT,
  },
  Horse: {
    a: '#a8653f', b: '#6b3a2b', belly: '#d9a273', ear: 'M92 116C66 84 66 40 80 10C110 26 138 58 146 88Z', earIn: 'M98 92C84 70 84 46 90 32C106 44 120 62 126 78Z', earInColor: '#e9b48f', iris: '#8fd0ff', muzzle: '#f1cfa8', nose: '', paw: '#3b2530', arm: '#8d5237', scarf: '#ffc53a', wide: true,
    behind: path('M250 40C330 30 392 92 380 170C374 214 392 238 376 272C352 262 342 268 326 290C318 262 300 262 288 262Z', '#3b2530', 17), behindTop: plain('M250 40C330 30 392 92 380 170C374 214 392 238 376 272C352 262 342 268 326 290C318 262 300 262 288 262Z', '#4b2f3a'),
    tail: BUSHY_TAIL, tailColor: '#4b2f3a', face: plain('M200 96C218 118 222 160 214 200H186C178 160 182 118 200 96Z', '#fff3e4'),
    tuft: 'M150 60C150 30 178 8 214 4C206 16 210 22 220 24C240 18 258 28 268 44C250 46 244 60 236 84C228 74 220 76 214 92C206 80 198 82 190 96C184 78 166 74 150 60Z', tuftColor: '#4b2f3a',
  },
  Saiga: {
    a: '#ecc48d', b: '#c08a50', belly: '#fff3df', ear: LEAF_EAR, earIn: 'M88 116C64 110 46 94 38 78C62 78 86 88 100 102Z', earInColor: '#f5b9a0', iris: '#ffb84a', muzzle: '#fbe2bd', nose: '', paw: '#5a3a34', arm: '#dcae72', scarf: '#16a9c9', wide: true,
    behind: mirror(path('M132 76C108 40 116 -4 142 -30C146 -18 142 -8 146 2C158 26 166 44 172 66Z', '#e8d6bd', 8) + line('M124 44Q140 40 152 30M122 18Q134 16 146 6', '#a98c6c', 6)),
    tail: '', face: plain('M200 60C240 60 262 84 252 112C238 134 220 128 200 128C180 128 162 134 148 112C138 84 160 60 200 60Z', '#d9a765', 'opacity=".6"'), tuft: TUFT,
  },
  Penguin: {
    bird: true, a: '#46559c', b: '#27305f', belly: '#fff', iris: '#6fd0ff', paw: '#ffb52e', scarf: '#ff5a4e', lid: '#c9d2f2',
    face: plain('M200 140C184 104 128 100 100 134C72 172 84 236 134 262C172 282 228 282 266 262C316 236 328 172 300 134C272 100 216 104 200 140Z', '#fff'), tuft: TUFT,
  },
  Dragon: {
    a: '#4fc79a', b: '#1f8573', belly: '#fff0b8', ear: LEAF_EAR, earIn: 'M88 116C64 110 46 94 38 78C62 78 86 88 100 102Z', earInColor: '#ffd36b', iris: '#ff9a4a', muzzle: '#a8ecc9', nose: '', paw: '#3aa884', arm: '#3fb48b', scarf: '#b05cff', wide: true,
    behind: mirror(path('M122 84C104 62 98 34 108 6C124 22 146 40 160 64Z', '#ffd36b', 8)),
    tail: 'M116 420C44 436 -8 400 -2 340C2 306 -8 292 -26 274C2 268 40 276 46 312C50 340 74 366 120 376Z', tailMarks: plain('M-2 326C0 304 -10 290 -26 274C-4 268 24 272 38 292C24 296 14 306 -2 326Z', '#ffd36b'),
    face: spots([[112, 108, 9, 6, -30], [130, 92, 6, 4, -30], [288, 108, 9, 6, 30], [270, 92, 6, 4, 30]], '#8be6bf'),
    chest: line('M156 344Q200 354 244 344M150 376Q200 388 250 376M154 408Q200 420 246 408', '#e4b956', 5),
    tuft: 'M172 62C168 40 184 22 200 0C216 22 232 40 228 62Z', tuftColor: '#ffd36b',
  },
};

export const PET_IDS = Object.keys(LOOKS);

// Things a character can wear, drawn on the same field. Slots: head, face, back (behind the body) and pin (on the scarf).
const DOME = 'M130 90C128 44 160 20 200 20C240 20 272 44 270 90C224 72 176 72 130 90Z';
const badge = (inner, color) => `<circle cx="290" cy="316" r="25" fill="${color}" stroke="${INK}" stroke-width="6"/>${inner}`;
const ITEMS = {
  bag: { slot: 'back', art: path('M258 286C258 262 282 252 312 256C340 260 352 280 352 306V384C352 402 340 410 322 410H258Z', '#ff8a3d', 9) + path('M286 340H340V386C340 394 334 398 326 398H286Z', '#ffb36b', 5) + line('M300 258C300 236 328 236 328 260', INK, 9) + line('M306 354H322', INK, 5) },
  shapan: { slot: 'back', art: path('M140 262C92 292 58 380 52 440C70 456 100 458 128 452H272C300 458 330 456 348 440C342 380 308 292 260 262Z', '#c4314b', 9) + line('M128 280C96 316 78 376 72 438M272 280C304 316 322 376 328 438', '#f4c765', 7) + mirror(line('M84 408q14 -14 26 0q-12 14 -26 0', '#f4c765', 4)) },
  wings: { slot: 'back', art: mirror(path('M132 292C104 226 40 192 -26 206C-30 226 -18 242 -2 248C-22 254 -26 270 -14 284C-2 294 12 296 24 292C12 304 14 320 30 328C66 340 112 332 138 316Z', '#fff', 8) + line('M8 244C44 238 78 252 104 278M28 288C56 282 84 290 108 300', '#b9cbff', 6)) },
  star: { slot: 'pin', art: badge(plain(STAR, '#fff7d6', 'transform="translate(290 317) scale(.85)"'), '#ff9a2e') },
  compass: { slot: 'pin', art: badge(plain('M290 298L297 316L290 334L283 316Z', '#ff5a4e') + plain('M290 316L297 316L290 334L283 316Z', '#33406e'), '#e8f0ff') },
  glasses: { slot: 'face', art: mirror('<circle cx="142" cy="178" r="41" fill="#dff0ff" fill-opacity=".18" stroke="#17182f" stroke-width="9"/><path d="M103 166L64 154" stroke="#17182f" stroke-width="9" stroke-linecap="round"/>') + line('M182 172Q200 160 218 172', INK, 9) },
  shades: { slot: 'face', art: mirror(path('M98 150H184C188 190 172 212 142 212C112 212 96 190 98 150Z', '#26284a', 7) + line('M114 164L106 184M132 162L118 194', '#8fa2ff', 6) + line('M98 156L62 148', INK, 9)) + line('M182 156H218', INK, 10) },
  taqiya: { slot: 'head', cover: true, art: path(DOME, '#1f8f7a', 8) + line('M136 78C178 60 222 60 264 78', '#f4c765', 7) + line('M168 50q10 -16 20 0q-10 14 -20 0M212 50q10 -16 20 0q-10 14 -20 0', '#f4c765', 5) },
  cap: { slot: 'head', cover: true, art: path(DOME, '#ff5a4e', 8) + line('M200 22V64', '#c93440', 5) + path('M128 88C164 64 236 64 272 88C296 100 292 116 268 112C222 98 178 98 132 112C108 116 104 100 128 88Z', '#c93440', 7) + '<circle cx="200" cy="20" r="7" fill="#c93440"/>' },
  phones: { slot: 'head', art: line('M58 178C46 66 122 14 200 14C278 14 354 66 342 178', INK, 24) + line('M58 178C46 66 122 14 200 14C278 14 354 66 342 178', '#7a5cff', 12) + mirror(path('M40 158C62 146 82 156 82 188C82 220 62 230 40 218C24 208 24 168 40 158Z', '#7a5cff', 8) + line('M58 172V204', '#c9bcff', 7)) },
  mortar: { slot: 'head', cover: true, art: path('M142 50V88C176 72 224 72 258 88V50Z', '#2b356f', 7) + path('M200 2L314 40L200 74L86 40Z', '#3a478f', 8) + line('M200 38L290 52V92', '#f4c765', 6) + '<circle cx="290" cy="96" r="9" fill="#f4c765" stroke="#17182f" stroke-width="4"/>' },
  crown: { slot: 'head', art: path('M138 86L122 22L164 48L200 4L236 48L278 22L262 86C224 70 176 70 138 86Z', '#ffc93a', 8) + '<circle cx="200" cy="54" r="8" fill="#ff5a7c"/><circle cx="160" cy="62" r="6" fill="#4fd0c0"/><circle cx="240" cy="62" r="6" fill="#4fd0c0"/>' },
};
export const slotOf = (item) => ITEMS[item]?.slot;
const VIEWS = { face: '50 60 300 220', back: '-40 180 480 300', pin: '258 284 64 64' };
/** One thing on its own, for the bag. */
export const itemSvg = (item) => `<svg viewBox="${item === 'bag' ? '236 226 136 200' : item === 'phones' ? '16 -10 368 260' : ITEMS[item].slot === 'head' ? '76 -16 248 142' : VIEWS[ITEMS[item].slot]}" aria-hidden="true">${ITEMS[item].art}</svg>`;

const flame = (id) => `<g class="pt-flame">${[[-34, 4], [30, 5], [6, 3.5]].map(([x, r], i) => `<circle class="pt-spark s${i}" cx="${x}" cy="-120" r="${r}" fill="#ffd45a"/>`).join('')}
  <g class="pt-f1"><path d="${FLAME}" fill="url(#${id}o)" stroke="#fff1c2" stroke-width="7" stroke-linejoin="round"/></g>
  <g class="pt-f2"><path d="${FLAME}" transform="translate(2 -7) scale(.66)" fill="url(#${id}m)"/></g>
  <g class="pt-f3"><path d="${STAR}" transform="translate(0 -37)" fill="#fffbe6"/></g></g>`;
const flameDefs = (id) => `<radialGradient id="${id}o" gradientUnits="userSpaceOnUse" cx="0" cy="-30" r="135"><stop offset="0" stop-color="#ffb52e"/><stop offset=".55" stop-color="#ff8a1c"/><stop offset="1" stop-color="#ff5a2a"/></radialGradient>
  <linearGradient id="${id}m" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe98a"/><stop offset="1" stop-color="#ffc02e"/></linearGradient>`;

// Every drawing gets its own gradient names: a hidden copy must not switch off the gradients of a visible one.
let drawings = 0;

export function flameSvg(cls = '') {
  const id = `fl${++drawings}`;
  return `<svg class="flame-icon ${cls}" viewBox="-66 -168 132 174" aria-hidden="true"><defs>${flameDefs(id)}</defs>${flame(id)}</svg>`;
}

/** still: no animation, for small pictures in lists. size: how big the flame is (about 0.6 to 1.1). wear: { slot: item }. */
export function petSvg(name, mood = 'burn', { still = false, size = 1, cls = '', wear = {} } = {}) {
  const p = LOOKS[name] || LOOKS.Leopard;
  const id = `pt${++drawings}`;
  const fur = `url(#${id}h)`, furBody = `url(#${id}b)`, warm = `url(#${id}w)`;
  const arm = p.bird ? furBody : p.arm || p.paw;
  const cool = (d) => plain(d, '#5b7dff', 'class="pt-cool"');
  const tuftFill = p.tuftColor || fur;
  const cold = mood === 'cold';
  // Only a moving, burning character carries the spare arms, eyes and mouths for its acts.
  const alive = !still && mood === 'burn';
  const worn = (slot) => ITEMS[wear?.[slot]]?.slot === slot ? ITEMS[wear[slot]].art : '';
  const tuft = ITEMS[wear?.head]?.cover ? '' : p.tuft;

  const defs = `<defs>${flameDefs(id)}
    <radialGradient id="${id}h" gradientUnits="userSpaceOnUse" cx="178" cy="112" r="205"><stop offset="0" stop-color="${p.a}"/><stop offset=".62" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></radialGradient>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.b}"/><stop offset=".35" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient>
    <radialGradient id="${id}e" cx=".5" cy=".78" r=".75"><stop offset="0" stop-color="${p.iris}"/><stop offset=".55" stop-color="#33264d"/><stop offset="1" stop-color="#1a1530"/></radialGradient>
    <radialGradient id="${id}g"><stop offset="0" stop-color="#ffb84a" stop-opacity=".85"/><stop offset=".45" stop-color="#ff9a30" stop-opacity=".32"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}w" gradientUnits="userSpaceOnUse" cx="200" cy="372" r="190"><stop offset="0" stop-color="#ffb13d" stop-opacity=".78"/><stop offset=".5" stop-color="#ff9a3a" stop-opacity=".3"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
    <clipPath id="${id}c"><path d="${HEAD}"/></clipPath></defs>`;

  const tail = p.tail ? `<g class="pt-tail"><path d="${p.tail}" fill="${INK}" stroke="${INK}" stroke-width="17" stroke-linejoin="round"/>${path(p.tail, p.tailColor || furBody, 3)}${p.tailMarks || ''}${cool(p.tail)}</g>` : '';
  const body = `<g class="pt-body"><path d="${BODY}" fill="${INK}" stroke="${INK}" stroke-width="17"/>${plain(BODY, furBody)}
    ${plain('M200 300C160 300 138 340 140 390C142 430 166 442 200 442C234 442 258 430 260 390C262 340 240 300 200 300Z', p.belly)}${p.chest || ''}${plain(BODY, warm, 'class="pt-warm"')}${cool(BODY)}</g>`;
  const foot = (n) => `<g class="pt-foot f${n}"><path d="M92 430C86 404 112 394 136 398C164 402 172 424 162 444C150 456 98 456 92 430Z"/><path d="M116 440v-12M136 442v-12" fill="none" stroke-width="5" stroke-linecap="round"/></g>`;
  const feet = `<g fill="${p.paw}" stroke="${INK}" stroke-width="7" stroke-linejoin="round">${pair(foot(1), foot(2))}</g>`;
  const scarf = `${path('M118 272C150 300 250 300 282 272C296 284 292 304 276 312C236 328 164 328 124 312C108 304 104 284 118 272Z', p.scarf)}${line('M126 290Q200 322 274 290', '#fff', 4, 'stroke-dasharray="2 13" opacity=".8"')}`;
  const ears = p.ear ? mirror(`<g class="pt-ear">${path(p.ear, INK, 17)}${plain(p.ear, p.earColor || fur)}${p.earIn ? plain(p.earIn, p.earInColor) : ''}${p.earTip || ''}${cool(p.ear)}</g>`) : '';

  const eye = (x) => `<g class="pt-eye"><ellipse cx="${x}" cy="176" rx="29" ry="35" fill="url(#${id}e)" stroke="${INK}" stroke-width="5"/><ellipse cx="${x}" cy="194" rx="17" ry="11" fill="${p.iris}" opacity=".55"/>
    <g class="pt-look"><circle cx="${x - 8}" cy="161" r="11" fill="#fff"/><circle cx="${x + 11}" cy="185" r="5.5" fill="#fff" opacity=".9"/><circle cx="${x - 2}" cy="201" r="4" fill="#ffd27a"/></g></g>`;
  const arc = line('M114 186Q142 146 170 186', name === 'Panda' ? '#fff' : INK, 10);
  const other = (shape) => `<g transform="matrix(-1 0 0 1 400 0)">${shape}</g>`;
  const restEyes = mood === 'joy'
    ? mirror(arc)
    : `${eye(142)}${eye(258)}${mood === 'low' ? mirror(path('M106 172C108 136 176 130 178 168C160 156 126 158 106 172Z', p.lid || p.b, 5)) : ''}`;
  const starEye = (x) => `<g><ellipse cx="${x}" cy="176" rx="33" ry="39" fill="url(#${id}e)" stroke="${INK}" stroke-width="5"/>${plain(STAR, '#fff', `transform="translate(${x} 172) scale(1.05)"`)}<circle cx="${x + 12}" cy="198" r="5" fill="#fff"/></g>`;
  const eyes = !alive ? restEyes : `<g class="v e-rest">${restEyes}</g><g class="v e-shut">${mirror(arc)}</g><g class="v e-wink">${eye(142)}${other(arc)}</g><g class="v e-star">${starEye(142)}${starEye(258)}</g>
    <g class="v e-sleep">${mirror(line('M114 176Q142 204 170 176', name === 'Panda' ? '#fff' : INK, 9))}</g>`;
  const brows = mirror(line(p.stern ? 'M118 126Q138 118 166 142' : p.bird ? 'M118 126Q138 118 162 126' : 'M118 128Q138 116 162 126', INK, 8, `class="pt-brow" opacity="${name === 'Owl' || name === 'Penguin' ? '.7' : '.9'}"`));

  const snoutOf = (mood) => {
    let snout;
      if (p.bird) {
      snout = `${mood === 'joy' ? path('M176 232Q200 244 224 232C220 256 212 268 200 268C188 268 180 256 176 232Z', '#c93a55', 5) : ''}
        ${path(p.beak || 'M200 196C222 196 234 208 230 222C224 240 210 246 200 262C190 246 176 240 170 222C166 208 178 196 200 196Z', '#ffb52e', 6, mood === 'joy' ? 'transform="translate(0 32) scale(1 .84)"' : '')}${line('M184 210Q200 200 216 210', '#fff0b8')}
        ${mood !== 'burn' && mood !== 'low' && mood !== 'cold' ? '' : line('M174 226Q200 238 226 226', INK, 5)}`;
    } else {
      snout = plain(p.wide ? 'M200 190C142 186 128 216 136 238C146 262 178 266 200 260C222 266 254 262 264 238C272 216 258 186 200 190Z' : 'M200 198C160 192 146 214 152 232C158 250 184 254 200 246C216 254 242 250 248 232C254 214 240 192 200 198Z', p.muzzle)
        + (p.wide ? mirror(spots([[178, 212, 7, 10, 18]], INK)) : plain('M182 200Q200 190 218 200C222 210 208 222 200 222C192 222 178 210 182 200Z', p.nose) + line('M190 203Q197 199 204 202', '#fff', 4, 'opacity=".65"'));
      if (mood === 'none') return snout;
      if (mood === 'joy') snout += path('M172 230Q200 240 228 230C230 256 216 270 200 270C184 270 170 256 172 230Z', '#8e2446', 5) + plain('M184 258Q200 246 216 258Q210 268 200 268Q190 268 184 258Z', '#ff7d92');
      else if (cold) snout += line('M176 240L184 233L192 240L200 233L208 240L216 233L224 240', INK, 5.5);
      else snout += line(p.wide ? 'M174 234Q200 250 226 234' : 'M200 222V232M172 232Q186 248 200 233Q214 248 228 232');
    }
    return snout;
  };
  const round = `${p.bird ? '' : line('M200 222V232')}${path('M200 236C214 236 220 246 218 256C216 268 208 272 200 272C192 272 184 268 182 256C180 246 186 236 200 236Z', '#8e2446', 5)}`;
  const snout = alive ? `<g class="v m-rest">${snoutOf('burn')}</g><g class="v m-open">${snoutOf('joy')}</g><g class="v m-o">${snoutOf('none')}${round}</g>` : snoutOf(mood);
  const snow = cold ? path('M112 78C120 50 160 34 200 34C244 34 282 50 290 80C276 92 266 78 250 84C236 98 222 80 204 88C188 100 172 80 156 88C140 96 126 90 112 78Z', '#fff', 5) : '';
  const head = `<g class="pt-head">${p.behind ? p.behind + (p.behindTop || '') : ''}<path d="${HEAD}" fill="${INK}" stroke="${INK}" stroke-width="17"/>${ears}${tuft ? path(tuft, tuftFill, 8) : ''}${plain(HEAD, fur)}${tuft ? plain(tuft, tuftFill) : ''}
    <g clip-path="url(#${id}c)"><g class="pt-face">${p.face || ''}</g><ellipse cx="140" cy="92" rx="46" ry="20" transform="rotate(-24 140 92)" fill="#fff" opacity=".22"/>${mirror('<ellipse cx="98" cy="222" rx="22" ry="13" fill="#ff7f9c" opacity=".42"/>')}${plain(HEAD, warm, 'class="pt-warm"')}${cool(HEAD)}</g>
    <g class="pt-face">${snout}${eyes}${brows}${worn('face')}</g>${worn('head') || snow}</g>`;

  const toes = p.bird ? '' : line('M122 382v10M138 388v10', INK, 5);
  const down = path(p.bird
    ? 'M110 296C70 326 58 380 78 414C92 408 96 404 102 396C108 408 116 408 122 398C132 404 142 398 144 386C162 372 158 340 136 306Z'
    : 'M112 306C84 326 76 372 98 392C116 408 156 404 164 384C170 366 156 356 144 352C140 336 138 322 134 308Z', arm) + toes;
  const up = path(p.bird
    ? 'M138 292C104 280 76 242 40 206C28 216 28 230 36 240C22 240 18 254 28 266C18 274 24 290 40 296C62 328 104 348 142 348Z'
    : 'M138 296C112 292 94 270 88 238C82 212 48 208 38 230C28 254 42 290 64 312C86 332 112 342 140 346Z', arm);
  const armOf = (n) => (alive ? `<g class="v pt-arm a-down${n}">${down}</g><g class="v pt-up a-up${n}">${up}</g>` : `<g class="pt-arm">${down}</g>`);
  const hold = `<g transform="translate(200 452)"><g class="pt-size" style="--fs:${mood === 'low' ? size * 0.55 : size}"><g class="pt-flare">${flame(id)}</g></g></g>${pair(armOf(1), armOf(2))}`;
  const freeze = `${path('M276 304C312 330 306 372 270 378C230 384 176 372 158 354C146 338 160 324 178 330C210 340 240 338 252 330Z', arm)}${path('M124 304C88 330 94 376 130 384C172 390 224 380 244 362C256 346 242 330 224 336C192 346 162 344 148 334Z', arm)}
    <g transform="translate(200 452) scale(.36)">${flame(id)}</g>${line('M200 392q-12 -14 0 -28t0 -28', '#a9b7dd', 6, 'class="pt-smoke"')}`;
  const breath = cold ? [0, 1, 2].map((i) => `<circle class="pt-breath b${i}" cx="${252 + i * 4}" cy="244" r="${9 + i * 2}" fill="#dff0ff"/>`).join('') : '';

  const extras = alive ? `<g class="v x-toss">${path(STAR, '#ffe07a', 4, 'transform="translate(200 300) scale(1.7)"')}</g>
    <g class="v x-notes">${[[40, 120, '#ffd45a'], [352, 90, '#ff9ec2'], [372, 190, '#8fd0ff']].map(([x, y, c], i) => `<g class="n${i}"><path d="M${x} ${y}v-44l26 -8v42" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="${x - 7}" cy="${y}" rx="11" ry="8" fill="${c}"/><ellipse cx="${x + 19}" cy="${y - 10}" rx="11" ry="8" fill="${c}"/></g>`).join('')}</g>
    <g class="v x-zzz">${[[316, 90, 1], [346, 48, 1.4], [384, -4, 1.8]].map(([x, y, k], i) => `<path class="n${i}" d="M${x} ${y}h${18 * k}l${-18 * k} ${20 * k}h${18 * k}" fill="none" stroke="#cfe0ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>
    <g class="v x-spark">${[[20, 90], [376, 70], [350, 250], [36, 250]].map(([x, y], i) => plain(STAR, '#ffe07a', `class="n${i % 3}" transform="translate(${x} ${y})"`)).join('')}</g>` : '';

  return `<svg class="pet ${mood} ${still ? 'still' : ''} ${cls}" viewBox="-40 -40 480 520" aria-hidden="true">${defs}${still || cold ? '' : `<circle class="pt-glow" cx="200" cy="370" r="235" fill="url(#${id}g)"/>`}
    <ellipse cx="200" cy="452" rx="150" ry="17" fill="#050a22" opacity=".35"/><g class="pt-all">${tail}${worn('back')}${body}${feet}${scarf}${head}${cold ? freeze : hold}${worn('pin')}</g>${extras}${breath}</svg>`;
}

// ---------- acts: name -> how long it lasts, ms. css/look.css holds the movement of each.
const ACTS = { wave: 2400, look: 3200, hop: 1500, dance: 3600, stretch: 2800, wow: 2200, toss: 2200, spin: 1300, giggle: 1500, cheer: 1800, doze: 5200 };
const IDLE = ['look', 'wave', 'hop', 'toss', 'dance', 'look', 'stretch', 'spin', 'wow'];
const calmMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Plays one act on a character drawn by petSvg; a newer act replaces the running one. */
export function act(pet, name) {
  if (!pet?.classList.contains('burn') || pet.classList.contains('still') || calmMotion.matches) return;
  clearTimeout(pet.actEnd);
  delete pet.dataset.act;
  void pet.getBoundingClientRect(); // the same act starts again from its beginning
  pet.dataset.act = name;
  pet.actEnd = setTimeout(() => { delete pet.dataset.act; }, ACTS[name]);
}

// One slow clock for the whole page: every few seconds one character in view does something by itself.
let quiet = 0, last = '';
function live() {
  const pets = document.hidden ? [] : [...document.querySelectorAll('.pet.burn:not(.still):not([data-act])')].filter((pet) => {
    const box = pet.getBoundingClientRect();
    return box.width > 0 && box.bottom > 0 && box.top < innerHeight && !pet.closest('.walk');
  });
  if (pets.length) {
    const choice = ++quiet > 14 ? ['doze'] : IDLE.filter((name) => name !== last);
    last = choice[Math.floor(Math.random() * choice.length)];
    act(pets[Math.floor(Math.random() * pets.length)], last);
  }
  setTimeout(live, pets.length > 1 ? 1500 + Math.random() * 1200 : 3800 + Math.random() * 2600);
}
setTimeout(live, 1800);
document.addEventListener('pointerdown', ({ target }) => {
  quiet = 0;
  const pet = target.closest?.('.pet.burn:not(.still)');
  if (pet && !pet.closest('[aria-pressed]')) act(pet, ['giggle', 'cheer', 'spin', 'wow'][Math.floor(Math.random() * 4)]);
}, { passive: true });
document.addEventListener('keydown', () => { quiet = 0; }, { passive: true });
