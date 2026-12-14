// Own hero illustrations for specialty pages (drawn SVG, light motion via CSS classes sc-*)
const W = 'rgba(255,255,255,.95)', W2 = 'rgba(255,255,255,.55)', W3 = 'rgba(255,255,255,.18)';
const wrap = (inner) => `<svg class="sp-scene" viewBox="0 0 420 260" role="img" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const it = () => wrap(`
  <g class="sc-float"><rect x="70" y="60" width="210" height="135" rx="12" fill="${W3}" stroke="${W}" stroke-width="3"/>
  <rect x="84" y="74" width="182" height="107" rx="6" fill="rgba(10,20,50,.35)"/>
  <g stroke-width="5"><path d="M98 92h40" stroke="#ffd36e"/><path d="M146 92h60" stroke="${W2}"/><path d="M110 110h70" stroke="#8fe3c9"/><path d="M186 110h30" stroke="${W2}"/>
  <path d="M110 128h44" stroke="#ff9fb0"/><path d="M160 128h56" stroke="${W2}"/><path d="M98 146h30" stroke="#ffd36e"/><path d="M98 164h80" stroke="${W2}"/></g>
  <rect class="sc-blink" x="184" y="160" width="10" height="9" fill="${W}"/>
  <path d="M50 205h250l-14 16H64z" fill="${W3}" stroke="${W}" stroke-width="3"/></g>
  <g class="sc-float2"><rect x="300" y="84" width="62" height="112" rx="12" fill="${W3}" stroke="${W}" stroke-width="3"/>
  <rect x="310" y="100" width="42" height="18" rx="4" fill="${W2}"/><rect x="310" y="124" width="42" height="18" rx="4" fill="rgba(143,227,201,.8)"/><rect x="310" y="148" width="42" height="18" rx="4" fill="${W2}"/><circle cx="331" cy="182" r="5" fill="${W}"/></g>
  <g class="sc-float3"><path d="M300 50a22 22 0 0 1 42-6 18 18 0 0 1 14 34h-52a16 16 0 0 1-4-28z" fill="${W3}" stroke="${W}" stroke-width="3"/></g>
  <g class="sc-spin" style="transform-origin:40px 70px"><circle cx="40" cy="70" r="14" stroke="${W2}" stroke-width="3"/><path d="M40 50v6M40 84v6M20 70h6M54 70h6" stroke="${W2}" stroke-width="3"/></g>`);

const sec = () => wrap(`
  <g stroke="${W2}" stroke-width="2.5"><path d="M210 130L80 60M210 130L60 170M210 130L120 230M210 130L340 50M210 130L370 160M210 130L300 235"/></g>
  <g fill="${W3}" stroke="${W}" stroke-width="3"><circle cx="80" cy="60" r="12"/><circle cx="60" cy="170" r="12"/><circle cx="120" cy="230" r="10"/><circle cx="340" cy="50" r="12"/><circle cx="370" cy="160" r="12"/><circle cx="300" cy="235" r="10"/></g>
  <g class="sc-pulse"><circle cx="210" cy="130" r="95" stroke="${W3}" stroke-width="3"/></g>
  <g class="sc-float"><path d="M210 46l70 26v50c0 46-32 76-70 92-38-16-70-46-70-92V72z" fill="rgba(255,255,255,.22)" stroke="${W}" stroke-width="4"/>
  <rect x="182" y="118" width="56" height="44" rx="8" fill="${W}"/><path d="M192 118v-12a18 18 0 0 1 36 0v12" stroke="${W}" stroke-width="6"/><circle cx="210" cy="138" r="6" fill="rgba(20,60,60,.7)"/><path d="M210 144v8" stroke="rgba(20,60,60,.7)" stroke-width="4"/></g>
  <path class="sc-scan" d="M140 96h140" stroke="#8fe3c9" stroke-width="3"/>`);

const teach = () => wrap(`
  <g class="sc-float"><rect x="40" y="36" width="250" height="150" rx="10" fill="rgba(20,50,40,.45)" stroke="${W}" stroke-width="4"/>
  <text x="60" y="78" font-family="monospace" font-size="17" fill="#ffd36e">for i in range(3):</text>
  <text x="84" y="104" font-family="monospace" font-size="17" fill="${W}">print("Сәлем!")</text>
  <text x="60" y="140" font-family="monospace" font-size="15" fill="#8fe3c9">&gt;&gt;&gt; Сәлем! Сәлем! Сәлем!</text>
  <path d="M40 186h250" stroke="${W}" stroke-width="4"/><path d="M90 186v40M240 186v40" stroke="${W2}" stroke-width="4"/></g>
  <g class="sc-float2"><rect x="316" y="120" width="64" height="58" rx="12" fill="${W3}" stroke="${W}" stroke-width="3"/>
  <circle cx="336" cy="146" r="6" fill="${W}"/><circle cx="360" cy="146" r="6" fill="${W}"/><path d="M336 164h24" stroke="${W}" stroke-width="3"/>
  <path d="M348 120v-16" stroke="${W}" stroke-width="3"/><circle class="sc-blink" cx="348" cy="100" r="6" fill="#ffd36e"/>
  <rect x="324" y="178" width="48" height="36" rx="8" fill="${W3}" stroke="${W}" stroke-width="3"/><path d="M324 190h-14M372 190h14" stroke="${W}" stroke-width="3"/></g>
  <g class="sc-float3"><path d="M330 40l30-14 30 14-30 14z" fill="${W}"/><path d="M342 46v14c0 6 36 6 36 0V46" stroke="${W}" stroke-width="3"/></g>`);

const model = () => wrap(`
  <g stroke="${W3}" stroke-width="2">${[0, 1, 2, 3, 4].map((i) => `<path d="M60 ${50 + i * 40}h300"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${60 + i * 50} 50v160"/>`).join('')}</g>
  <path d="M60 210h310M60 210V40" stroke="${W}" stroke-width="4"/>
  <path class="sc-draw" d="M60 190C100 180 120 120 160 130S220 170 250 120 300 70 310 80" stroke="${W}" stroke-width="5"/>
  <path class="sc-dash" d="M310 80C330 90 350 60 370 50" stroke="#ffd36e" stroke-width="5" stroke-dasharray="8 8"/>
  <g fill="${W}">${[[100, 178], [160, 130], [210, 150], [250, 120], [310, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
  <circle class="sc-pulse" cx="370" cy="50" r="10" fill="#ffd36e"/>
  <g class="sc-spin" style="transform-origin:360px 200px"><circle cx="360" cy="200" r="18" stroke="${W2}" stroke-width="4"/><path d="M360 174v8M360 218v8M334 200h8M378 200h8" stroke="${W2}" stroke-width="4"/></g>
  <text x="70" y="40" font-family="serif" font-style="italic" font-size="22" fill="${W2}">f(x)</text>`);

const crypto = () => wrap(`
  <g font-family="monospace" font-size="16" fill="${W2}">${['A7 F3 0C 9E', '5B 21 D8 44', 'E0 7A 13 C6', '9F 3D 62 B1'].map((t, i) => `<text class="sc-fade" style="animation-delay:${i * 0.6}s" x="250" y="${70 + i * 36}">${t}</text>`).join('')}</g>
  <g class="sc-float"><circle cx="120" cy="130" r="46" fill="${W3}" stroke="${W}" stroke-width="5"/><circle cx="120" cy="130" r="18" stroke="${W}" stroke-width="5"/>
  <path d="M166 130h70M206 130v24M226 130v16" stroke="${W}" stroke-width="7"/></g>
  <g stroke="${W2}" stroke-width="3"><path d="M40 210h340"/><rect x="60" y="196" width="28" height="28" rx="6"/><rect x="110" y="196" width="28" height="28" rx="6" fill="${W3}"/><rect x="160" y="196" width="28" height="28" rx="6"/><rect x="210" y="196" width="28" height="28" rx="6" fill="${W3}"/><rect x="260" y="196" width="28" height="28" rx="6"/></g>`);

const MAP = { it, sec, teach, model, crypto };
export const scene = (key) => (MAP[key] || it)();
