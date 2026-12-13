// BAĞYT · QABILET — 34-talent strengths test (paired statements, 20-second timer, Gallup-style report).
// Talent names follow the widely used 34-theme vocabulary; all descriptions and items are BAĞYT's own.
import { getLang, t } from '../i18n.js?v=28';
import { art, icon } from '../art.js?v=28';
import { L, fillT, lower } from '../profile.js?v=28';
import { EXE } from './qab_exe.js?v=28';
import { INF } from './qab_inf.js?v=28';
import { REL } from './qab_rel.js?v=28';
import { STR } from './qab_str.js?v=28';

const tx = (o) => (o && typeof o === 'object' && 'kk' in o ? o[getLang()] ?? o.kk : o ?? '');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T3 = (a) => L(a[0], a[1], a[2]);

export const DOMAINS = {
  exe: { color: '#7b4fc9', c2: '#3e2386', glyph: 'tools', name: L('Орындау (Executing)', 'Исполнение (Executing)', 'Executing'),
    about: L('Істі бітіру, жоспарды іске асыру, нәтижеге жету таланттары. Бұл домені күшті адамдар «айттым — орындадым» дейтін, сенімді, еңбекқор адамдар.', 'Таланты доводить дело до конца, воплощать планы и добиваться результата. Люди с сильным доменом — надёжные и трудолюбивые: «сказал — сделал».', 'Talents for getting things done and delivering results: reliable, hard-working people.') },
  inf: { color: '#e08a2a', c2: '#9a4a0c', glyph: 'megaphone', name: L('Ықпал ету (Influencing)', 'Влияние (Influencing)', 'Influencing'),
    about: L('Сөзбен, батылдықпен, сеніммен басқаларға әсер ету, идеяны жеткізу және көшбасшы болу таланттары.', 'Таланты влиять на других словом, смелостью и уверенностью, продвигать идеи и вести за собой.', 'Talents for taking charge, speaking up and making sure ideas are heard.') },
  rel: { color: '#2f7fd8', c2: '#174a91', glyph: 'hands', name: L('Қарым-қатынас құру (Relationship Building)', 'Построение отношений (Relationship Building)', 'Relationship Building'),
    about: L('Адамдарды біріктіру, сенім орнату, команданы ұйыстыру және бір-біріне қамқор болу таланттары.', 'Таланты объединять людей, строить доверие, сплачивать команду и заботиться друг о друге.', 'Talents for building trust, uniting people and making teams stronger than the sum of parts.') },
  str: { color: '#2fa77a', c2: '#176048', glyph: 'bulb', name: L('Стратегиялық ойлау (Strategic Thinking)', 'Стратегическое мышление (Strategic Thinking)', 'Strategic Thinking'),
    about: L('Ақпаратты талдау, болашақты көру, идея туғызу және ең дұрыс жолды таңдау таланттары.', 'Таланты анализировать информацию, видеть будущее, рождать идеи и выбирать лучший путь.', 'Talents for absorbing information, analysing and seeing what could be.') },
};

export const TALENTS = {};
const ORDER = [];
[['exe', EXE], ['inf', INF], ['rel', REL], ['str', STR]].forEach(([dom, list]) => list.forEach((r) => {
  const [key, en, kk, ru, glyph, tag, long, plus, blind, tips, fields, low, items] = r;
  TALENTS[key] = { key, dom, en, glyph: key === 'woo' ? 'people' : glyph, name: L(`${kk} (${en})`, `${ru} (${en})`, en), short: L(kk, ru, en),
    tag: T3(tag), long: long.map(T3), plus: plus.map(T3), blind: blind.map(T3), tips: tips.map(T3), fields: T3(fields), low: T3(low), items: items.map(T3) };
  ORDER.push(key);
}));

// ---- pairing: round-robin (circle method) → 10 rounds × 17 pairs = 170 items ----
function rounds() {
  const n = ORDER.length, list = [...ORDER], out = [];
  // spread domains around the circle so early pairs mix domains
  const mixed = []; for (let k = 0; k < 9; k++) ['exe', 'inf', 'rel', 'str'].forEach((d) => { const x = list.filter((q) => TALENTS[q].dom === d)[k]; if (x) mixed.push(x); });
  let ring = mixed.slice(1); const fixed = mixed[0];
  for (let r = 0; r < 33 && out.length < 10; r++) {
    const arr = [fixed, ...ring], pairs = [];
    for (let k = 0; k < n / 2; k++) pairs.push([arr[k], arr[n - 1 - k]]);
    if (r % 3 === 0) out.push(pairs); // take every third round for more variety
    ring = [ring[ring.length - 1], ...ring.slice(0, -1)];
  }
  return out;
}
const QS = [];
rounds().forEach((pairs, r) => pairs.forEach(([a, b], k) => {
  const [x, y] = (r + k) % 2 ? [b, a] : [a, b];
  QS.push({ id: `q${r}_${k}`, type: 'pair5', ta: x, tb: y, a: TALENTS[x].items[r], b: TALENTS[y].items[r], text: L('Қайсысы саған көбірек сай келеді?', 'Что больше про тебя?', 'Which describes you better?') });
}));
const third = Math.ceil(QS.length / 3);

// constellation-like progress: 34 dots in four domain colours light up as talents get evidence
function orbit(i, total) {
  const seen = new Set(QS.slice(0, i).flatMap((q) => [q.ta, q.tb]));
  const dots = ORDER.map((k, n) => { const a = (n / 34) * Math.PI * 2 - Math.PI / 2, x = 310 + Math.cos(a) * 260, y = 46 + Math.sin(a) * 34, c = DOMAINS[TALENTS[k].dom].color;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${seen.has(k) ? 6 : 3.5}" fill="${seen.has(k) ? c : '#d0d9e8'}"/>`; }).join('');
  return `<svg viewBox="0 0 620 92" width="100%" height="76" aria-hidden="true"><ellipse cx="310" cy="46" rx="260" ry="34" fill="none" stroke="#e3c46d" stroke-width="1.5" stroke-dasharray="3 6"/>${dots}
    <text x="310" y="51" text-anchor="middle" font-size="15" font-weight="800" fill="#7a5a10">${i}/${total}</text></svg>`;
}

export const QABILET = {
  key: 'qabilet', theme: 'qabilet', timer: 20,
  guideArt: art('spark', { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 110, ring: true }),
  title: L('QABILET · Таланттар картасы', 'QABILET · Карта талантов', 'QABILET · Talent map'),
  intro: L('Әр қадамда екі тұжырым көрсетіледі. Саған қайсысы көбірек сай келетінін бес нүктелі шкаламен белгіле: «Толық осы», «Көбіне осы» немесе «Екеуі тең». Әр сұраққа 20 секунд беріледі — көп ойланба, бірінші ойыңа сен. Екеуі де сай келсе немесе ешқайсысы сай келмесе де, жақынырағын таңда. Тест 170 сұрақтан тұрады, үш кезеңге бөлінген, арасында демалуға болады. Шамамен 35–45 минут.',
    'На каждом шаге — два утверждения. Отметь на пятибалльной шкале, какое больше про тебя: «Полностью это», «Скорее это» или «Поровну». На каждый вопрос 20 секунд — не раздумывай долго, доверься первой мысли. Если подходят оба или ни одно, выбери то, что ближе. Тест из 170 вопросов в три этапа, между ними можно отдохнуть. Примерно 35–45 минут.',
    'Each step shows two statements. Mark on a five-point scale which describes you better. You have 20 seconds per question — trust your first instinct. If both or neither fit, choose the closer one. 170 questions in three stages with breaks, about 35–45 minutes.'),
  progressArt: orbit,
  levels: [0, 1, 2].map((s) => ({ id: 's' + s, icon: icon(['spark', 'sun', 'star'][s], 22), badge: art('star', { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 72 }),
    title: [L('Бірінші орбита', 'Первая орбита', 'First orbit'), L('Екінші орбита', 'Вторая орбита', 'Second orbit'), L('Үшінші орбита', 'Третья орбита', 'Third orbit')][s],
    cheer: L('Керемет! Сәл демалып ал — көзіңді жұмып, терең тыныс ал.', 'Отлично! Немного отдохни — закрой глаза и глубоко вдохни.', 'Great! Take a short break and breathe.'),
    q: QS.slice(s * third, (s + 1) * third) })),
  score(answers) {
    const pts = {}, cnt = {};
    ORDER.forEach((k) => { pts[k] = 0; cnt[k] = 0; });
    QS.forEach((q) => { const v = answers[q.id]; if (typeof v !== 'number') return;
      pts[q.ta] += [2, 1, 0.5, 0, 0][v + 2]; pts[q.tb] += [0, 0, 0.5, 1, 2][v + 2]; cnt[q.ta]++; cnt[q.tb]++; });
    const pct = Object.fromEntries(ORDER.map((k) => [k, cnt[k] ? Math.round((pts[k] / (cnt[k] * 2)) * 100) : 0]));
    const rank = [...ORDER].sort((a, b) => pct[b] - pct[a] || pts[b] - pts[a]);
    return { pct, rank, top: rank.slice(0, 5), answered: QS.filter((q) => typeof answers[q.id] === 'number').length };
  },
};

// ---------------- results ----------------
const U = {
  map: L('Сенің таланттар картаң', 'Твоя карта талантов', 'Your talent map'),
  top5: L('Сенің ең күшті 5 талантың', 'Твои 5 сильнейших талантов', 'Your top 5 talents'),
  hint: L('Талантты бас — толық сипаттамасы ашылады', 'Нажми на талант — откроется описание', 'Tap a talent to read more'),
  domains: L('4 домен бойынша барлық 34 талант', 'Все 34 таланта по 4 доменам', 'All 34 talents in 4 domains'),
  balance: L('Домендер тепе-теңдігі (алғашқы 10 талант)', 'Баланс доменов (первые 10 талантов)', 'Domain balance (top 10)'),
  all: L('34 таланттың толық реті', 'Полный порядок 34 талантов', 'Full order of 34 talents'),
  portrait: L('Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'),
  plus: L('Күшті тұстары', 'Сильные стороны', 'Strengths'), blind: L('Назар аудар', 'Обрати внимание', 'Watch out for'),
  tips: L('Қалай дамытуға болады', 'Как развивать', 'How to use it'), fields: L('Жақын салалар', 'Близкие сферы', 'Related fields'),
  rank: L('орын', 'место', 'place'), careers: L('Саған жақын мамандық салалары', 'Близкие тебе профессиональные сферы', 'Career fields close to you'),
  report: L('Жеке есеп', 'Личный отчёт', 'Personal report'), more: L('Толық сипаттама — PDF есепте.', 'Полное описание — в PDF-отчёте.', 'Full description in the PDF report.'),
};
const BAND = (r) => (r <= 5 ? 0 : r <= 10 ? 1 : r <= 24 ? 2 : 3);
const BANDS = [
  [L('Доминант талант', 'Доминирующий талант', 'Dominant talent'), L('Бұл — сенің ең табиғи, ең жарқын күшің. Сен оны күн сайын, тіпті байқамай-ақ қолданасың.', 'Это твоя самая естественная и яркая сила. Ты используешь её каждый день, даже не замечая.', 'Your most natural, brightest strength — used every day, often without noticing.')],
  [L('Күшті талант', 'Сильный талант', 'Strong talent'), L('Бұл талант сенде жақсы дамыған — доминант таланттарыңды толықтырып, оларға көмектеседі.', 'Этот талант хорошо развит и дополняет твои доминирующие таланты.', 'Well developed; it supports your dominant talents.')],
  [L('Орташа талант', 'Средний талант', 'Moderate talent'), L('Бұл талантты жағдай талап еткенде қолданасың. Оны саналы түрде дамытуға болады.', 'Этот талант ты используешь, когда ситуация требует. Его можно развивать осознанно.', 'Used when needed; it can be developed deliberately.')],
  [L('Сирек қолданылатын талант', 'Редко используемый талант', 'Less used talent'), L('Бұл кемшілік емес — бұл сенің энергияң басқа таланттарға бағытталғанын білдіреді. Бұл қасиетті командадағы басқа адамдар толықтыра алады.', 'Это не недостаток — просто твоя энергия направлена на другие таланты. Это качество могут дополнить другие люди в команде.', 'Not a weakness — your energy flows elsewhere; teammates can complement it.')],
];
const tal = (k) => TALENTS[k];
const med = (k, size) => { const D = DOMAINS[tal(k).dom]; return art(tal(k).glyph, { shape: 'hex', c1: D.color, c2: D.c2, size }); };
const ul = (a) => `<ul class="tips">${a.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>`;

function detail(res, k, full) {
  const T = tal(k), r = res.rank.indexOf(k) + 1, b = BAND(r), D = DOMAINS[T.dom];
  return `<div class="g-detail qb-detail ${full ? 'full' : ''}" style="--c:${D.color}">
    <div class="g-detail-head">${med(k, 64)}<div><h3>${r}. ${esc(tx(T.name))}</h3><span class="tag" style="background:${D.color}22;color:${D.c2}">${esc(tx(BANDS[b][0]))} · ${esc(tx(D.name))}</span></div></div>
    <p class="pf-pct"><b>${esc(tx(T.tag))}</b> ${esc(tx(BANDS[b][1]))}</p>
    ${(full ? T.long : T.long.slice(0, 1)).map((p) => `<p>${esc(tx(p))}</p>`).join('')}
    ${b === 3 ? `<p><b>${esc(tx(T.low))}</b></p>` : ''}
    <div class="g-cols"><div><h4>${icon('bolt', 16)} ${tx(U.plus)}</h4>${ul(full ? T.plus : T.plus.slice(0, 3))}</div>
      <div><h4>${icon('eye', 16)} ${tx(U.blind)}</h4>${ul(full ? T.blind : T.blind.slice(0, 2))}</div>
      <div><h4>${icon('plant', 16)} ${tx(U.tips)}</h4>${ul(full ? T.tips : T.tips.slice(0, 2))}</div></div>
    <h4>${icon('briefcase', 16)} ${tx(U.fields)}</h4><p class="pf-careers">${tx(T.fields).split(', ').map((c) => `<span>${esc(c.charAt(0).toUpperCase() + c.slice(1))}</span>`).join('')}</p></div>`;
}
function domainGrid(res) {
  return `<div class="qb-domains">${Object.entries(DOMAINS).map(([d, D]) => `<div class="qb-dom" style="--c:${D.color};--c2:${D.c2}"><h4>${art(D.glyph, { shape: 'circle', c1: D.color, c2: D.c2, size: 30 })}${esc(tx(D.name))}</h4>
    ${ORDER.filter((k) => tal(k).dom === d).sort((a, b) => res.rank.indexOf(a) - res.rank.indexOf(b)).map((k) => { const r = res.rank.indexOf(k) + 1;
      return `<button class="qb-t b${BAND(r)}" data-k="${k}"><em>${r}</em>${esc(tx(tal(k).short))}</button>`; }).join('')}</div>`).join('')}</div>`;
}
function balance(res) {
  const top10 = res.rank.slice(0, 10), cnt = Object.fromEntries(Object.keys(DOMAINS).map((d) => [d, top10.filter((k) => tal(k).dom === d).length]));
  return `<div class="qb-balance">${Object.entries(DOMAINS).map(([d, D]) => `<div class="qb-bal"><span>${esc(tx(D.name))}</span><span class="hb-track"><i style="width:${cnt[d] * 10}%;background:${D.color}"></i></span><b>${cnt[d]}/10</b></div>`).join('')}</div>`;
}
function allList(res) {
  return `<div class="qb-all">${res.rank.map((k, i) => { const D = DOMAINS[tal(k).dom];
    return `<div class="qb-row b${BAND(i + 1)}"><em style="background:${D.color}">${i + 1}</em><span>${esc(tx(tal(k).name))}</span><span class="hb-track"><i style="width:${Math.max(res.pct[k], 2)}%;background:${D.color}"></i></span></div>`; }).join('')}</div>`;
}
function portrait(res, name) {
  const top = res.top.map(tal), r10 = res.rank.slice(0, 10);
  const cnt = Object.fromEntries(Object.keys(DOMAINS).map((d) => [d, r10.filter((k) => tal(k).dom === d).length]));
  const lead = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]), D1 = DOMAINS[lead[0]], D2 = DOMAINS[lead[1]];
  const freq = {}; top.forEach((T, i) => tx(T.fields).split(', ').map((f) => f.toLowerCase()).forEach((f) => (freq[f] = (freq[f] || 0) + (5 - i) + 1)));
  const fields = Object.keys(freq).sort((a, b) => freq[b] - freq[a]).slice(0, 8).join(', ');
  const low = res.rank.slice(-5).map((k) => tx(tal(k).short)).join(', ');
  const list = top.map((T) => tx(T.name)).join(', ');
  return [
    fillT(L('{n}, сенің ең күшті бес талантың: {l}. Бұл бес талант бірге сенің бірегей «қолтаңбаңды» құрайды — дәл осындай үйлесім өте сирек кездеседі.', '{n}, твои пять сильнейших талантов: {l}. Вместе они образуют твой уникальный «почерк» — такое сочетание встречается очень редко.', '{n}, your top five talents are {l}. Together they form your unique signature — a rare combination.'), { n: name, l: list }),
    fillT(L('Алғашқы он таланттың көбі — {D1} доменінде ({c1}/10), одан кейін — {D2} ({c2}/10). {DA}', 'Большинство из первых десяти талантов — в домене {D1} ({c1}/10), далее — {D2} ({c2}/10). {DA}', 'Most of your top ten are in {D1} ({c1}/10), then {D2} ({c2}/10). {DA}'), { D1: D1.name, c1: cnt[lead[0]], D2: D2.name, c2: cnt[lead[1]], DA: D1.about }),
    fillT(L('Бірінші орындағы талантың — {A}. {AT} {AL}', 'Твой первый талант — {A}. {AT} {AL}', 'Your number one talent is {A}. {AT} {AL}'), { A: top[0].name, AT: top[0].tag, AL: top[0].long[0] }),
    fillT(L('Оны {B} толықтырады: {BT} Бұл екеуі бірге жұмыс істегенде сен әсіресе күштісің.', 'Его дополняет {B}: {BT} Когда эти два таланта работают вместе, ты особенно силён.', '{B} complements it: {BT} Together these two make you especially strong.'), { B: top[1].name, BT: lower(top[1].tag) }),
    fillT(L('Таланттарыңды күнделікті өмірде пайдалану үшін: {t1}; {t2}; {t3}.', 'Чтобы использовать таланты каждый день: {t1}; {t2}; {t3}.', 'To use your talents daily: {t1}; {t2}; {t3}.'), { t1: lower(top[0].tips[0]), t2: lower(top[1].tips[0]), t3: lower(top[2].tips[0]) }),
    fillT(L('Таланттарыңа ең жақын мамандық салалары: {f}. Нақты мамандықты ҰБТ пәндеріңмен, қызығушылығыңмен және профориентологпен бірге таңда.', 'Ближе всего к твоим талантам такие сферы: {f}. Конкретную профессию выбирай вместе с предметами ЕНТ, интересами и профориентологом.', 'Career fields closest to your talents: {f}. Choose a specific career together with your exam subjects, interests and counselor.'), { f: { kk: fields, ru: fields, en: fields } }),
    fillT(L('Соңғы орындағы таланттар — {low}. Бұл әлсіздік емес: сен оларға аз энергия жұмсайсың. Командада бұл қасиеттерді басқалар толықтырады, ал сен өз күшіңе сүйенесің.', 'Последние в списке — {low}. Это не слабости: ты просто тратишь на них меньше энергии. В команде их дополнят другие, а ты опирайся на свои сильные стороны.', 'Your last talents are {low}. Not weaknesses — just less energy; teammates complement them while you lean on your strengths.'), { low: { kk: low, ru: low, en: low } }),
    L('Талант — бұл табиғи ойлау, сезіну және әрекет ету үлгісі. Оны білім мен тәжірибемен ұштастырсаң, ол нағыз күшке айналады.', 'Талант — это природный способ думать, чувствовать и действовать. Соединив его со знаниями и опытом, ты превратишь его в настоящую силу.', 'A talent is a natural way of thinking, feeling and acting; add knowledge and practice and it becomes a true strength.'),
  ];
}

export function qabiletView(res, name) {
  return `<section class="pf-hero theme-qabilet qb-hero"><h1>${art('spark', { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 44 })} ${tx(U.map)}</h1><p class="g-hint">${tx(U.hint)}</p>
      <div class="qb-top5">${res.top.map((k, i) => { const D = DOMAINS[tal(k).dom];
        return `<button class="pf-node qb-top ${i === 0 ? 'active' : ''}" data-k="${k}" style="--c:${D.color}"><em>${i + 1}</em>${med(k, i === 0 ? 76 : 60)}<b>${esc(tx(tal(k).short))}</b><small>${esc(tal(k).en)}</small></button>`; }).join('')}</div></section>
    <section class="surface pad" id="qb-detail">${detail(res, res.top[0], false)}<p class="muted small">${tx(U.more)}</p></section>
    <section class="surface pad"><h2>${icon('puzzle', 26)} ${tx(U.domains)}</h2>${domainGrid(res)}</section>
    <section class="surface pad"><h2>${icon('chart', 26)} ${tx(U.balance)}</h2>${balance(res)}</section>
    <section class="surface pad portrait"><h2>${icon('sun', 26)} ${tx(U.portrait)}</h2>${portrait(res, name).map((p) => `<p>${esc(tx(p))}</p>`).join('')}</section>`;
}
export function bindQabilet(res) {
  document.querySelectorAll('.qb-top, .qb-t').forEach((c) => (c.onclick = () => {
    document.querySelectorAll('.qb-top').forEach((x) => x.classList.toggle('active', x.dataset.k === c.dataset.k));
    const box = document.getElementById('qb-detail');
    box.innerHTML = detail(res, c.dataset.k, false) + `<p class="muted small">${tx(U.more)}</p>`;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
}
export const qabiletShort = (res) => res.top.slice(0, 5).map((k) => tal(k).en).join(' · ');

export function qabiletPdf(res, { who, date, name }) {
  const head = (n) => `<header class="pdf-top"><b>BAĞYT</b><span>QABILET</span><span>${n}</span></header>`;
  const pages = [];
  pages.push(`<section class="pdf-page pdf-cover theme-qabilet"><div class="pdf-brand">BAĞYT<small>${t('brand_sub')}</small></div>
    <h1>QABILET</h1><p class="pdf-sub">${tx(U.map)} · ${tx(U.report)}</p><p class="pdf-who">${esc(who)} · ${date}</p>
    <div class="qb-top5 pdf">${res.top.map((k, i) => `<div class="qb-top" style="--c:${DOMAINS[tal(k).dom].color}"><em>${i + 1}</em>${med(k, i === 0 ? 86 : 66)}<b>${esc(tx(tal(k).short))}</b><small>${esc(tal(k).en)}</small></div>`).join('')}</div>
    <p class="pdf-intro">${tx(L('Бұл есепте сенің 34 талантың табиғи күші бойынша ретке келтірілген. Алғашқы бес талант — сенің доминант таланттарың: дәл солар сенің ойлау, сезіну және әрекет ету стиліңді анықтайды.', 'В этом отчёте твои 34 таланта расположены по силе. Первые пять — доминирующие: именно они определяют твой стиль мышления, чувств и действий.', 'Your 34 talents are ranked by strength; the first five are dominant and shape how you think, feel and act.'))}</p></section>`);
  pages.push(`<section class="pdf-page">${head(2)}<h2>${icon('puzzle', 26)} ${tx(U.domains)}</h2>${domainGrid(res)}<h2 style="margin-top:22px">${icon('chart', 26)} ${tx(U.balance)}</h2>${balance(res)}
    <div class="pdf-summary" style="grid-template-columns:1fr 1fr;margin-top:18px">${Object.values(DOMAINS).map((D) => `<div class="ps" style="border-top:4px solid ${D.color}"><h3>${esc(tx(D.name))}</h3><p>${esc(tx(D.about))}</p></div>`).join('')}</div></section>`);
  pages.push(`<section class="pdf-page">${head(3)}<h2>${icon('chart', 26)} ${tx(U.all)}</h2>${allList(res)}</section>`);
  res.top.forEach((k, i) => pages.push(`<section class="pdf-page">${head(pages.length + 1)}${i ? '' : `<h2>${icon('star', 26)} ${tx(U.top5)}</h2>`}<article class="pdf-intel pf-pdf big qb-pdf">${detail(res, k, true)}</article></section>`));
  const mid = res.rank.slice(5, 10);
  for (let i = 0; i < mid.length; i += 2) pages.push(`<section class="pdf-page">${head(pages.length + 1)}${mid.slice(i, i + 2).map((k) => `<article class="pdf-intel pf-pdf qb-pdf">${detail(res, k, false)}</article>`).join('')}</section>`);
  const rest = res.rank.slice(10);
  for (let i = 0; i < rest.length; i += 6) pages.push(`<section class="pdf-page">${head(pages.length + 1)}<div class="qb-mini">${rest.slice(i, i + 6).map((k) => { const r = res.rank.indexOf(k) + 1, T = tal(k), D = DOMAINS[T.dom];
    return `<div class="qb-mcard" style="--c:${D.color}">${med(k, 40)}<div><h4>${r}. ${esc(tx(T.name))}</h4><p><b>${esc(tx(T.tag))}</b> ${esc(tx(BAND(r) === 3 ? T.low : BANDS[BAND(r)][1]))}</p><p class="muted">${esc(tx(T.tips[0]))}</p></div></div>`; }).join('')}</div></section>`);
  pages.push(`<section class="pdf-page pdf-portrait">${head(pages.length + 1)}<h2>${icon('sun', 26)} ${tx(U.portrait)}</h2>${portrait(res, name).map((p) => `<p>${esc(tx(p))}</p>`).join('')}
    <blockquote class="t16-quote">${tx(L('«Талап, еңбек, терең ой, қанағат, рақым — ойлап қой».', '«Стремление, труд, глубокая мысль, умеренность, милосердие — помни об этом».', '“Aspiration, work, deep thought, contentment, mercy — remember them.”'))}<cite>${tx(L('— Абай', '— Абай', '— Abai'))}</cite></blockquote>
    <p class="pdf-foot">BAĞYT · ${t('brand_sub')} · ${date}</p></section>`);
  return pages.join('');
}
