// BAĞYT · the country around the road map: night mountains, a forest lake, the steppe and a city at dawn.
// ground is one drawing that never moves; every moving thing is a small picture of its own, so a phone moves it without redrawing the map.
const INK = '#17182f';
const shape = (d, fill, width = 4, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const plain = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, color = INK, width = 4, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const at = (x, y, art, scale = 1) => `<g transform="translate(${x} ${y})${scale === 1 ? '' : ` scale(${scale})`}">${art}</g>`;

// Things that stand still. Each stands on the point 0 0.
const PEAK = shape('M-96 0L-34 -112L-6 -66L28 -128L104 0Z', '#6f78dd', 5) + plain('M28 -128L104 0H40L52 -44L30 -70Z', '#4f57bd') + shape('M-34 -112L-54 -76L-40 -82L-30 -68L-16 -82ZM28 -128L6 -90L20 -98L30 -82L44 -96L54 -84Z', '#fff');
const FIR = line('M0 0V-14', INK, 9) + shape('M0 -86L22 -52H12L30 -26H16L34 -6H-34L-16 -26H-30L-12 -52H-22Z', '#2fae8c') + plain('M0 -80L20 -54H10L28 -28H13L30 -8H6Z', '#1f8a72');
const TREE = line('M0 0V-26M0 -20L12 -32', INK, 8) + shape('M0 -92C30 -92 40 -64 28 -46C24 -28 -24 -28 -28 -46C-40 -64 -30 -92 0 -92Z', '#7fce6b') + plain('M10 -88C30 -80 36 -62 26 -46C20 -34 2 -34 -8 -36C16 -42 24 -66 10 -88Z', '#55a94e');
const YURT = shape('M-46 0V-32Q0 -74 46 -32V0Z', '#fff6e2', 5) + plain('M-46 -14H46V-28H-46Z', '#e0475f') + line('M-40 -21l7 -5l7 5l7 -5l7 5M12 -21l7 -5l7 5l7 -5l7 5', '#ffe0a0', 2.5) + shape('M-13 0V-29H13V0Z', '#9a5530') + line('M0 -26V-3', '#6d3719', 2) + shape('M-13 -53Q0 -66 13 -53Z', '#e0475f') + line('M-46 -32Q0 -74 46 -32', INK, 5);
const TENT = shape('M-40 0L0 -54L40 0Z', '#ff9a52') + plain('M0 -52L38 -1H14Z', '#dd6c34') + shape('M-13 0L0 -30L13 0Z', '#5a2b3c', 3) + line('M0 -54V-62', INK, 4);
const TOWER = shape('M-22 0L-9 -84H9L22 0Z', '#f7f2ff') + line('M-9 -84L16 -28M9 -84L-16 -28M-17 -20L19 -8', '#b9b0dc', 3) + shape('M-9 -84C-34 -96 -36 -120 -34 -134C-20 -122 20 -122 34 -134C36 -120 34 -96 9 -84Z', '#e7e0fb') + '<circle cx="0" cy="-128" r="21" fill="#ffd45a" stroke="#17182f" stroke-width="4"/><ellipse cx="-7" cy="-136" rx="6" ry="4" fill="#fff" opacity=".8"/>';
const windows = (x, y, cols, rows) => Array.from({ length: cols * rows }, (_, i) => `<rect x="${x + (i % cols) * 13}" y="${y + Math.floor(i / cols) * 16}" width="7" height="9" rx="1.5" fill="${i % 3 === 1 ? '#7d8fd6' : '#ffe08a'}"/>`).join('');
const HOUSES = shape('M-64 0V-62H-24V0Z', '#7f8fe6') + windows(-57, -54, 2, 3) + shape('M-28 0V-96L4 -108V0Z', '#5f6fcb') + windows(-20, -88, 2, 5) + shape('M0 0V-48H44V0Z', '#a18ce8') + windows(7, -40, 3, 2);
const BUSH = shape('M-26 0C-34 -16 -18 -26 -10 -20C-6 -34 14 -32 14 -20C26 -26 34 -10 26 0Z', '#3aa583', 3.5);
const STONE = shape('M-18 0C-20 -14 -6 -20 4 -16C16 -14 20 -6 18 0Z', '#8d96d8', 3.5);
const TULIPS = [[-14, 0, '#ff5a6e'], [0, -7, '#ffce4a'], [14, 1, '#ff7f9c']].map(([x, y, c]) => `${line(`M${x} 2V${y - 20}`, '#2f7d3c', 3.5)}${shape(`M${x - 7} ${y - 32}L${x - 3} ${y - 27}L${x} ${y - 34}L${x + 3} ${y - 27}L${x + 7} ${y - 32}Q${x + 9} ${y - 16} ${x} ${y - 16}Q${x - 9} ${y - 16} ${x - 7} ${y - 32}Z`, c, 3)}`).join('');
const HORSE = shape('M-30 -34C-20 -42 8 -42 16 -38L28 -60C36 -66 46 -58 50 -46L40 -42L32 -26C30 -16 26 -16 26 0H18L14 -18H-14L-16 0H-24L-28 -18C-36 -20 -36 -30 -30 -34Z', '#a5623c') + line('M28 -60C18 -54 16 -46 10 -40M-32 -32C-44 -26 -42 -12 -46 -6', '#5d2f27', 6);

// Things that move: [width, height, picture]. Each picture stands on the middle of its lower edge.
const vb = (w, h, art, box = `${-w / 2} ${-h} ${w} ${h}`) => [w, h, `<svg viewBox="${box}" aria-hidden="true">${art}</svg>`];
const cloud = (color) => plain('M-52 -4C-66 -4 -68 -24 -52 -26C-52 -44 -28 -50 -18 -38C-8 -54 22 -52 24 -32C42 -38 60 -22 50 -8C48 -4 44 -4 40 -4Z', color);
const MOVING = {
  moon: vb(84, 84, '<circle cx="0" cy="-42" r="41" fill="#ffe9a8" opacity=".22"/><circle cx="0" cy="-42" r="28" fill="#ffefc0" stroke="#17182f" stroke-width="4"/><circle cx="-8" cy="-50" r="5" fill="#e9cf8d"/><circle cx="9" cy="-38" r="7" fill="#e9cf8d"/><circle cx="-6" cy="-31" r="3.5" fill="#e9cf8d"/>'),
  star: vb(18, 18, plain('M0 -18L3 -11L9 -9L3 -7L0 0L-3 -7L-9 -9L-3 -11Z', '#fff6cf')),
  fire: vb(44, 56, shape('M0 -4C-20 -4 -24 -22 -12 -34C-8 -28 -4 -30 -4 -50C14 -40 22 -26 16 -14C14 -8 8 -4 0 -4Z', '#ff8a2a') + plain('M0 -6C-9 -6 -11 -15 -4 -24C0 -18 8 -18 7 -12C6 -8 4 -6 0 -6Z', '#ffe07a')),
  smoke: vb(30, 60, '<circle cx="0" cy="-10" r="7" fill="#fff" opacity=".75"/><circle cx="6" cy="-26" r="9" fill="#fff" opacity=".5"/><circle cx="-2" cy="-46" r="11" fill="#fff" opacity=".28"/>'),
  boat: vb(76, 74, shape('M-32 -20H32C28 -4 20 -2 14 -2H-14C-20 -2 -28 -4 -32 -20Z', '#c96a3c') + line('M0 -20V-70', INK, 4) + shape('M4 -68C26 -54 28 -36 26 -26H4Z', '#fff') + shape('M-4 -58C-20 -46 -22 -34 -22 -26H-4Z', '#ffd45a')),
  tulips: vb(48, 46, `<g transform="translate(0 -4)">${TULIPS}</g>`),
  balloon: vb(78, 118, shape('M0 -114C36 -114 46 -78 32 -56C24 -44 14 -36 12 -28H-12C-14 -36 -24 -44 -32 -56C-46 -78 -36 -114 0 -114Z', '#ff6f7d') + plain('M0 -112C14 -100 16 -52 7 -30H-7C-16 -52 -14 -100 0 -112Z', '#ffd45a') + line('M-11 -27L-8 -16M11 -27L8 -16', INK, 3) + shape('M-11 -17H11L8 -3H-8Z', '#a5623c')),
  rotor: vb(80, 80, [0, 120, 240].map((turn) => `<g transform="translate(0 -40) rotate(${turn})">${shape('M-3 0C-9 -14 -5 -30 0 -37C5 -30 5 -14 3 0Z', '#fff', 3)}</g>`).join('') + '<circle cx="0" cy="-40" r="5" fill="#ffd45a" stroke="#17182f" stroke-width="3"/>'),
  rays: vb(260, 260, Array.from({ length: 12 }, (_, i) => `<path transform="translate(0 -130) rotate(${i * 30})" d="M-12 -62L0 -128L12 -62Z" fill="#fff3bf" opacity="${i % 2 ? 0.55 : 0.85}"/>`).join('') + '<circle cx="0" cy="-130" r="58" fill="#fff3bf" opacity=".55"/>'),
  eagle: vb(110, 54, shape('M0 -14C-12 -34 -36 -46 -54 -38C-46 -34 -48 -30 -44 -26C-34 -26 -26 -16 -14 -8C-10 0 10 0 14 -8C26 -16 34 -26 44 -26C48 -30 46 -34 54 -38C36 -46 12 -34 0 -14Z', '#8a5a3c', 4) + shape('M-6 -14C-6 -24 6 -24 6 -14L0 -7Z', '#fff', 3)),
  cloud: vb(124, 56, cloud('#fff')),
  glow: vb(12, 12, '<circle cx="0" cy="-6" r="5.5" fill="#ffe98a"/>'),
};

const wave = (W, y, h, bend) => `M0 ${y + bend}C${W * 0.16} ${y - bend} ${W * 0.3} ${y - bend} ${W * 0.46} ${y + bend * 0.4}S${W * 0.8} ${y + bend} ${W} ${y - bend * 0.6}V${y + h}H0Z`;
const COLORS = { peaks: ['#3d45a8', '#30388f'], lake: ['#23808a', '#1b6877'], steppe: ['#93ad4c', '#739543'], city: ['#f3a06f', '#e6845f'] };

// gaps: free places between the stops; edges: the two sides. y is the line on which things stand, just behind the road.
const TEXTURE = { peaks: ['M0 0l7 -7l7 7', '#4b55b8'], lake: ['M0 0q6 -6 12 0t12 0', '#2f8d98'], steppe: ['M0 0q1 -8 -4 -12M4 0V-15M8 0q-1 -8 4 -12', '#a3bf5e'], city: ['M0 0h16M22 0h5', '#f5a77f'] };
const SCENES = {
  peaks: ({ gaps, edges, y, phone }) => ({
    ground: at(edges[0] + (phone ? 24 : 60), y + 10, PEAK, phone ? 0.75 : 1) + at(gaps[0] + (phone ? 6 : 30), y + 6, PEAK, phone ? 0.95 : 1.3) + (phone ? '' : at(gaps.at(-1) + 40, y + 8, PEAK, 1.05)) + at(gaps.at(-1) - (phone ? 34 : 60), y + 16, FIR, 0.6) + at(gaps.at(-1) + (phone ? 40 : 16), y + 18, TENT, phone ? 0.62 : 0.9),
    moving: [['moon', edges[1] - (phone ? 40 : 90), y - (phone ? 66 : 60)], ['fire', gaps.at(-1) + (phone ? 4 : 72), y + 26, phone ? 0.65 : 1], ['smoke', gaps.at(-1) + (phone ? 4 : 74), y - 12, phone ? 0.65 : 1]],
  }),
  lake: ({ gaps, edges, y, phone }) => ({
    ground: gaps.map((x) => at(x, y + 12, `<ellipse cx="0" cy="0" rx="${phone ? 60 : 104}" ry="${phone ? 15 : 22}" fill="#6fd3e6" stroke="${INK}" stroke-width="4"/>${line('M-50 -4H-26M10 6H40M-14 -10H4', '#d8f6ff', 3)}`)).join('')
      + [-1, 1].map((side) => at(gaps[0] + side * (phone ? 52 : 118), y - 2, FIR, phone ? 0.75 : 1)).join('') + at(edges[0] + 22, y + 4, FIR, 0.8) + at(edges[1] - 24, y + 4, TREE, 0.85) + (phone ? '' : at(gaps.at(-1) + 128, y, TREE) + at(edges[0] + 66, y + 12, BUSH)),
    moving: [['boat', gaps[0], y + 14, phone ? 0.8 : 1], ['glow', edges[0] + 50, y - 20], ['glow', gaps.at(-1) + 60, y - 50], ['glow', edges[1] - 70, y - 36]],
  }),
  steppe: ({ gaps, edges, y, phone, r }) => ({
    ground: (phone && r % 2 ? at(gaps[0] - 4, y + 10, HORSE, 0.85) : at(gaps[0] - (phone ? 4 : 34), y + 8, YURT, phone ? 0.8 : 1.15)) + (phone ? '' : at(gaps[0] + 62, y + 14, YURT, 0.75) + at(gaps.at(-1) + 6, y + 14, HORSE, 1.15) + at(gaps.at(-1) - 74, y + 6, TREE, 0.8)) + at(edges[0] + 20, y + 10, BUSH, 0.8),
    moving: [...(phone && r % 2 ? [] : [['smoke', gaps[0] - (phone ? 4 : 34), y - (phone ? 42 : 62), phone ? 0.7 : 1]]), ['tulips', edges[1] - (phone ? 26 : 40), y + 20], ['tulips', gaps.at(-1) + (phone ? 40 : 84), y + 22, 0.9], ['tulips', edges[0] + (phone ? 24 : 76), y + 116, phone ? 0.8 : 1]],
  }),
  city: ({ gaps, edges, y, phone }) => ({
    ground: at(gaps[0] - (phone ? 26 : 50), y + 8, HOUSES, phone ? 0.68 : 1) + at(gaps[0] + (phone ? 28 : 54), y + 12, TOWER, phone ? 0.72 : 1.05) + (phone ? '' : at(gaps.at(-1) + 20, y + 10, `${line('M0 0V-96', INK, 9)}${line('M0 0V-96', '#fff', 4)}`) + at(gaps.at(-1) - 50, y + 12, TREE, 0.75)) + at(edges[1] - 44, y + 8, TREE, 0.7),
    moving: [...(phone ? [] : [['rotor', gaps.at(-1) + 20, y - 46]]), ['balloon', edges[0] + (phone ? 36 : 60), y - (phone ? 56 : 40), phone ? 0.6 : 0.9]],
  }),
};
const ORDER = ['peaks', 'lake', 'steppe', 'city'];

/** W, H: size of the map; rows: the y of the middle of each row; stops: the x of the places in a full row; end: the place of the last stop. */
export function scenery({ W, H, rows, stops, end, phone }) {
  const gaps = stops.slice(1).map((x, i) => (x + stops[i]) / 2), edges = [0, W];
  const rays = phone ? 0.62 : 0.86, things = [['rays', end[0], end[1] + 130 * rays, rays]];
  let ground = '';
  rows.forEach((middle, r) => {
    const name = rows.length === 1 ? 'city' : ORDER[Math.round((r * 3) / (rows.length - 1))];
    const y = middle - 44, colors = COLORS[name], bottom = (rows[r + 1] ?? H) - y + 60;
    const scene = SCENES[name]({ gaps, edges, y, phone, r });
    ground += plain(wave(W, y - 34, bottom, r % 2 ? -14 : 14), colors[0], 'opacity=".96"') + scene.ground + plain(wave(W, middle + 8, bottom, r % 2 ? 10 : -10), colors[1]);
    for (let i = 0; i < (phone ? 9 : 22); i++) ground += `<g transform="translate(${((i * 0.618 + r * 0.27) % 1) * W} ${middle + 46 + ((i * 41) % 118)})">${line(TEXTURE[name][0], TEXTURE[name][1], 3)}</g>`;
    // Little things in front of the road.
    gaps.forEach((x, i) => { ground += at(x + (i % 2 ? 24 : -20), middle + 82, name === 'peaks' ? STONE : name === 'steppe' ? BUSH : name === 'city' ? BUSH : STONE, 0.75); });
    things.push(...scene.moving);
    if (r) things.push(['cloud', r % 2 ? W * 0.3 : W * 0.72, y - 78, phone ? 0.55 : 0.9]);
  });
  Array.from({ length: phone ? 9 : 16 }, (_, i) => things.push(['star', ((i * 0.618 + 0.05) % 1) * W, 22 + ((i * 53) % 88), 0.6 + (i % 3) * 0.25]));
  things.push(['eagle', 0, phone ? 96 : 92, phone ? 0.5 : 0.8]);
  const moving = things.map(([name, x, y, scale = 1], i) => {
    const [w, h, art] = MOVING[name];
    return `<div class="rs rs-${name}" style="left:${((x - (w * scale) / 2) / W) * 100}%;top:${((y - h * scale) / H) * 100}%;width:${((w * scale) / W) * 100}%;--n:${i % 5}">${art}</div>`;
  }).join('');
  return { ground, moving };
}
