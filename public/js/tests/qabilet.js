import { coverOf, storyImage } from '../test-stories.js?v=78';
// BAĞYT · QABILET — 34-talent strengths test (paired statements, 20-second timer, Gallup-style report).
// Talent names follow the widely used 34-theme vocabulary; all descriptions and items are BAĞYT's own.
import { getLang, t } from '../i18n.js?v=39';
import { art, icon } from '../art.js?v=39';
import { L, fillT } from '../profile.js?v=78';
import { EXE } from './qab_exe.js?v=39';
import { INF } from './qab_inf.js?v=39';
import { REL } from './qab_rel.js?v=39';
import { audienceItem } from './qab-audience.js?v=39';
import { STR } from './qab_str.js?v=39';
import { MORE } from './qab_more.js?v=39';
import { CAREERS, DEMAND } from './qab_careers.js?v=39';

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
    tag: T3(tag), long: long.map(T3), plus: plus.map(T3), blind: blind.map(T3), tips: tips.map(T3), fields: T3(fields), low: T3(low), hi: T3(MORE[key].hi), mid: T3(MORE[key].mid), items: [...items, ...MORE[key].items].map(T3) };
  ORDER.push(key);
}));

// ---- pairing: round-robin (circle method) → 12 rounds × 17 pairs = 204 items ----
function rounds() {
  const n = ORDER.length, list = [...ORDER], out = [];
  // spread domains around the circle so early pairs mix domains
  const mixed = []; for (let k = 0; k < 9; k++) ['exe', 'inf', 'rel', 'str'].forEach((d) => { const x = list.filter((q) => TALENTS[q].dom === d)[k]; if (x) mixed.push(x); });
  let ring = mixed.slice(1); const fixed = mixed[0];
  for (let r = 0; r < 33 && out.length < 12; r++) {
    const arr = [fixed, ...ring], pairs = [];
    for (let k = 0; k < n / 2; k++) pairs.push([arr[k], arr[n - 1 - k]]);
    if (r % 2 === 0) out.push(pairs); // every second round of the circle method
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
  intro: L('Әр қадамда екі тұжырым көрсетіледі. Саған қайсысы көбірек сай келетінін бес нүктелі шкаламен белгіле: «Толық осы», «Көбіне осы» немесе «Екеуі тең». Әр сұраққа 20 секунд беріледі — көп ойланба, бірінші ойыңа сен. Екеуі де сай келсе немесе ешқайсысы сай келмесе де, жақынырағын таңда. Тест 204 сұрақтан тұрады, үш кезеңге бөлінген, арасында демалуға болады. Шамамен 45–50 минут.',
    'На каждом шаге — два утверждения. Отметь на пятибалльной шкале, какое больше про тебя: «Полностью это», «Скорее это» или «Поровну». На каждый вопрос 20 секунд — не раздумывай долго, доверься первой мысли. Если подходят оба или ни одно, выбери то, что ближе. Тест из 204 вопросов в три этапа, между ними можно отдохнуть. Примерно 45–50 минут.',
    'Each step shows two statements. Mark on a five-point scale which describes you better. You have 20 seconds per question — trust your first instinct. If both or neither fit, choose the closer one. 204 questions in three stages with breaks, about 45–50 minutes.'),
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

const audienceTitle = {
  student: L('Оқушыларға арналған нұсқа', 'Версия для школьников', 'Student version'),
  adult: L('Ересектерге арналған нұсқа', 'Версия для взрослых', 'Adult version'),
};
const adultPrompt = L('Сізге қай тұжырым көбірек жақын?', 'Какое утверждение больше похоже на вас?', 'Which statement is more like you?');

function audienceForm(audience) {
  const prefix = audience + '-';
  const title = Object.fromEntries(['kk','ru','en'].map(lang => [lang, `${QABILET.title[lang]} · ${audienceTitle[audience][lang]}`]));
  return {
    ...QABILET, title,
    levels: QABILET.levels.map(level => ({
      ...level,
      q: level.q.map(q => {
        const round = Number(q.id.slice(1, q.id.indexOf('_')));
        return {
          ...q, id: prefix + q.id,
          a: audienceItem(q.ta, round, audience, q.a),
          b: audienceItem(q.tb, round, audience, q.b),
          text: audience === 'adult' ? adultPrompt : q.text,
        };
      }),
    })),
    score(answers) {
      const original = Object.fromEntries(Object.entries(answers)
        .filter(([id]) => id.startsWith(prefix)).map(([id, value]) => [id.slice(prefix.length), value]));
      return { ...QABILET.score(original), form: audience };
    },
  };
}

const forms = { student: audienceForm('student'), adult: audienceForm('adult') };
export function qabiletForSession(role, answers = {}) {
  const first = Object.keys(answers)[0];
  if (first) {
    const prefix = first.split('-')[0];
    return Object.prototype.hasOwnProperty.call(forms, prefix) ? forms[prefix] : QABILET;
  }
  return role === 'student' ? forms.student : forms.adult;
}

// ---------------- results ----------------
const U = {
  map: L('Сенің таланттар картаң', 'Твоя карта талантов', 'Your talent map'),
  hint: L('Кез келген талантты бас — оның толық сипаттамасы және сенің нәтижең бойынша түсіндірме ашылады. Алғашқы 10 талант жарқын көрсетілген.', 'Нажми на любой талант — откроется полное описание и разбор по твоему результату. Первые 10 талантов выделены.', 'Tap any talent for its full description and what your position means. Your top 10 are highlighted.'),
  top10: L('Сенің ең күшті 10 талантың', 'Твои 10 сильнейших талантов', 'Your top 10 talents'),
  balance: L('Домендер тепе-теңдігі (алғашқы 10 талант)', 'Баланс доменов (первые 10 талантов)', 'Domain balance (top 10)'),
  general: L('Талант туралы', 'О таланте', 'About the talent'),
  personal: L('Сенің нәтижең бойынша', 'По твоему результату', 'In your result'),
  portrait: L('Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'),
  plus: L('Күшті тұстары', 'Сильные стороны', 'Strengths'), blind: L('Әлсіз тұстары / назар аудар', 'Слабые стороны / обрати внимание', 'Blind spots'),
  tips: L('Қалай дамытуға болады', 'Как развивать', 'How to develop it'), fields: L('Жақын салалар', 'Близкие сферы', 'Related fields'),
  careers: L('Саған лайық мамандықтар', 'Подходящие тебе профессии', 'Careers that fit you'),
  careersHint: L('Таланттарыңа ең көп сай келетін және қазір Қазақстанда сұранысы жоғары мамандықтар. Әрқайсысының қасында — неге саған лайық екені.', 'Профессии, которые больше всего подходят твоим талантам и сейчас востребованы в Казахстане. Рядом — почему они тебе подходят.', 'Careers that best match your talents and are in demand in Kazakhstan now, with the reasons.'),
  why: L('Неге саған', 'Почему тебе', 'Why you'), report: L('Жеке есеп', 'Личный отчёт', 'Personal report'),
  all: L('34 таланттың толық реті', 'Полный порядок 34 талантов', 'Full order of 34 talents'),
  other: L('Қалған таланттар', 'Остальные таланты', 'Other talents'),
};
const tal = (k) => TALENTS[k];
const rankOf = (res, k) => res.rank.indexOf(k) + 1;
const med = (k, size, dim) => { const D = DOMAINS[tal(k).dom]; return art(tal(k).glyph, { shape: 'hex', c1: dim ? '#b9c4d4' : D.color, c2: dim ? '#8c9bb0' : D.c2, size }); };
const ul = (a) => `<ul class="tips">${a.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>`;
const dropDot = (s) => s.replace(/[.!]+$/, '');
const lc = (v) => v.charAt(0).toLowerCase() + v.slice(1);
const per = (fn) => ({ kk: fn('kk'), ru: fn('ru'), en: fn('en') });

/** individual text: depends on the place, the neighbouring talents and the domain */
function personal(res, k) {
  const T = tal(k), r = rankOf(res, k), D = DOMAINS[T.dom];
  const inTop = res.rank.slice(0, 10).filter((x) => tal(x).dom === T.dom).length;
  const out = [];
  out.push(fillT(L('Бұл талант сенде 34 таланттың ішінде {r}-орында.', 'У тебя этот талант на {r}-м месте из 34.', 'This talent is number {r} of 34 for you.'), { r }));
  if (r <= 10) {
    out.push(T.hi);
    const partner = res.rank.slice(0, 5).find((x) => x !== k);
    out.push(fillT(L('Ол {P} талантыңмен қатар жұмыс істейді. {PT} Бұл екеуінің үйлесімі саған екі күшті бірге береді: «{a}» және «{b}».', 'Он работает рядом с твоим талантом {P}. {PT} Вместе они дают тебе две силы сразу: «{a}» и «{b}».', 'It works alongside your {P}. {PT} Together they give you two strengths at once: “{a}” and “{b}”.'),
      { P: tal(partner).name, PT: tal(partner).tag, a: T.plus[0], b: tal(partner).plus[0] }));
    out.push(r <= 5 ? L('Бұл — доминант талант: оны күн сайын саналы түрде қолдансаң, ол сенің кәсіби «визит карточкаңа» айналады.', 'Это доминирующий талант: если осознанно использовать его каждый день, он станет твоей профессиональной «визитной карточкой».', 'A dominant talent: use it deliberately every day and it becomes your professional calling card.')
      : L('Бұл талант доминант таланттарыңды толықтырады: оны көбіне қолдасқан сайын, ол басты күшіңе айналуы мүмкін.', 'Этот талант дополняет доминирующие: чем чаще им пользуешься, тем вероятнее он станет главной силой.', 'It supports your dominant talents and can grow into a main strength with use.'));
  } else if (r <= 24) {
    out.push(T.mid);
    out.push(fillT(L('Оны дамыту үшін: {t}. Әсіресе {D} доменіндегі мықты таланттарың ({n}/10) оған тірек бола алады.', 'Чтобы развить его: {t}. Опорой могут стать твои сильные таланты домена {D} ({n}/10).', 'To develop it: {t}. Your strong {D} talents ({n}/10) can support it.'), { t: per((l) => lc(T.tips[0][l])), D: D.name, n: inTop }));
  } else {
    out.push(T.low);
    const top1 = tal(res.rank[0]);
    out.push(fillT(L('Бұл қасиетті сен басқа жолмен өтейсің: сенің ең күшті талантың — {A}. {AT} Сондықтан бұл талант талап ететін жағдайда өз күшіңе сүйен немесе осы таланты мықты адаммен серіктес бол.', 'Это качество ты компенсируешь иначе: твой сильнейший талант — {A}. {AT} Поэтому там, где нужен этот талант, опирайся на свою силу или объединяйся с человеком, у которого он сильный.', 'You compensate differently: your strongest talent is {A}. {AT} Where this talent is needed, lean on your strength or partner with someone strong in it.'), { A: top1.name, AT: top1.tag }));
    out.push(fillT(L('Байқа: {b}.', 'Обрати внимание: {b}.', 'Watch out: {b}.'), { b: per((l) => lc(T.blind[0][l])) }));
  }
  return out;
}

function detail(res, k, full = true) {
  const T = tal(k), r = rankOf(res, k), D = DOMAINS[T.dom], top = r <= 10;
  return `<div class="g-detail qb-detail" style="--c:${D.color}">
    <div class="g-detail-head">${med(k, 64, !top)}<div><h3>${r}. ${esc(tx(T.name))}</h3><span class="tag" style="background:${D.color}22;color:${D.c2}">${esc(tx(D.name))}</span></div></div>
    <div class="qb-two"><div class="qb-gen"><h4>${icon('book', 16)} ${tx(U.general)}</h4><p><b>${esc(tx(T.tag))}</b></p>${T.long.map((p) => `<p>${esc(tx(p))}</p>`).join('')}</div>
      <div class="qb-pers"><h4>${icon('person', 16)} ${tx(U.personal)}</h4>${personal(res, k).map((p) => `<p>${esc(tx(p))}</p>`).join('')}</div></div>
    <div class="g-cols"><div><h4>${icon('bolt', 16)} ${tx(U.plus)}</h4>${ul(full ? T.plus : T.plus.slice(0, 3))}</div>
      <div><h4>${icon('eye', 16)} ${tx(U.blind)}</h4>${ul(T.blind)}</div>
      <div><h4>${icon('plant', 16)} ${tx(U.tips)}</h4>${ul(full ? T.tips : T.tips.slice(0, 2))}</div></div>
    <h4>${icon('briefcase', 16)} ${tx(U.fields)}</h4><p class="pf-careers">${tx(T.fields).split(', ').map((c) => `<span>${esc(c.charAt(0).toUpperCase() + c.slice(1))}</span>`).join('')}</p></div>`;
}

function domainGrid(res, cls = '') {
  return `<div class="qb-domains ${cls}">${Object.entries(DOMAINS).map(([d, D]) => `<div class="qb-dom" style="--c:${D.color};--c2:${D.c2}"><h4>${art(D.glyph, { shape: 'circle', c1: D.color, c2: D.c2, size: 30 })}${esc(tx(D.name))}</h4>
    ${ORDER.filter((k) => tal(k).dom === d).sort((a, b) => rankOf(res, a) - rankOf(res, b)).map((k) => { const r = rankOf(res, k);
      return `<button class="qb-t ${r <= 10 ? 'top' : 'rest'}" data-k="${k}"><em>${r}</em><span>${esc(tx(tal(k).short))}<small>${esc(tal(k).en)}</small></span></button>`; }).join('')}</div>`).join('')}</div>`;
}
function top10(res) {
  return `<div class="qb-top10">${res.rank.slice(0, 10).map((k, i) => { const D = DOMAINS[tal(k).dom];
    return `<button class="qb-chip" data-k="${k}" style="--c:${D.color}"><em>${i + 1}</em>${med(k, 34)}<span>${esc(tx(tal(k).short))}<small>${esc(tal(k).en)}</small></span></button>`; }).join('')}</div>`;
}
function balance(res) {
  const top = res.rank.slice(0, 10), cnt = Object.fromEntries(Object.keys(DOMAINS).map((d) => [d, top.filter((k) => tal(k).dom === d).length]));
  return `<div class="qb-balance">${Object.entries(DOMAINS).map(([d, D]) => `<div class="qb-bal"><span>${esc(tx(D.name))}</span><span class="hb-track"><i style="width:${cnt[d] * 10}%;background:${D.color}"></i></span><b>${cnt[d]}/10</b></div>`).join('')}</div>`;
}
function allList(res) {
  return `<div class="qb-all">${res.rank.map((k, i) => { const D = DOMAINS[tal(k).dom];
    return `<div class="qb-row ${i < 10 ? 'top' : 'rest'}"><em style="background:${i < 10 ? D.color : '#9fb2c9'}">${i + 1}</em><span>${esc(tx(tal(k).name))}</span><span class="hb-track"><i style="width:${Math.max(res.pct[k], 2)}%;background:${i < 10 ? D.color : '#b9c4d4'}"></i></span></div>`; }).join('')}</div>`;
}

export function careersFor(res) {
  const w = (k) => { const r = rankOf(res, k); return r <= 5 ? 6 : r <= 10 ? 4 : r <= 15 ? 2 : r <= 24 ? 0.5 : 0; };
  return CAREERS.map((c) => { const fit = c.talents.filter((k) => rankOf(res, k) <= 10).sort((a, b) => rankOf(res, a) - rankOf(res, b));
    return { ...c, score: c.talents.reduce((a, k) => a + w(k), 0), fit }; }).filter((c) => c.fit.length).sort((a, b) => b.score - a.score).slice(0, 12);
}
function careersHtml(res) {
  return `<div class="qb-careers">${careersFor(res).map((c, i) => `<div class="qb-car"><em>${i + 1}</em><div><b>${esc(tx(c.name))}</b>
    <p>${tx(U.why)}: ${c.fit.slice(0, 3).map((k) => `<span style="color:${DOMAINS[tal(k).dom].c2}">${esc(tx(tal(k).short))}</span>`).join(', ')}</p><small>${esc(tx(DEMAND[c.demand]))}</small></div></div>`).join('')}</div>`;
}

const DOM_PORTRAIT = {
  exe: [L('Іс-әрекетте сен — істі аяғына дейін жеткізетін адамсың. Сен үшін сөзден гөрі нәтиже маңызды: тапсырманы алсаң, оны уақытында әрі сапалы орындайсың. Айналаңдағылар саған сенеді, өйткені сен уәдеңнен таймайсың.', 'В деле ты — человек, который доводит начатое до конца. Для тебя результат важнее слов: взявшись за задачу, ты выполняешь её вовремя и качественно. Тебе доверяют, потому что ты держишь слово.', 'In action you see things through: results matter more than words, and people trust you because you keep your word.'),
    L('Саған анық мақсат, түсінікті міндет және нәтижесі көрінетін жұмыс жайлы.', 'Тебе комфортно, когда есть ясная цель, понятные задачи и видимый результат.', 'You thrive with clear goals, defined tasks and visible results.')],
  inf: [L('Адамдар арасында сен — басқаларды соңынан ерте алатын, ойын батыл айтатын адамсың. Сен идеяны жай ғана ұсынбайсың, оны басқаларға жеткізіп, іске қозғау саласың.', 'Среди людей ты — тот, кто умеет вести за собой и смело говорить. Ты не просто предлагаешь идею, а доносишь её и приводишь людей в движение.', 'Among people you lead and speak up boldly, carrying ideas to others and getting them moving.'),
    L('Саған сөйлеуге, шешім қабылдауға, көпшілік алдына шығуға мүмкіндік беретін, қарқынды орта жайлы.', 'Тебе комфортно в динамичной среде, где можно выступать, принимать решения и быть на виду.', 'You thrive in dynamic settings where you can speak, decide and be visible.')],
  rel: [L('Адамдармен қарым-қатынаста сен — жылулық пен сенімнің көзісің. Сен адамдардың сезімін түсінесің, оларды біріктіресің және командада бәрі өзін қажетті сезінуіне көмектесесің.', 'В отношениях ты — источник тепла и доверия. Ты понимаешь чувства людей, объединяешь их и помогаешь каждому чувствовать себя нужным в команде.', 'With people you bring warmth and trust, uniting them and helping everyone feel needed.'),
    L('Саған адамдармен тығыз жұмыс істейтін, көмек пен қолдау бағаланатын орта жайлы.', 'Тебе комфортно там, где много работы с людьми и ценятся помощь и поддержка.', 'You thrive where you work closely with people and support is valued.')],
  str: [L('Ойлау тәсілінде сен — алысты көретін, талдайтын, жаңа идея табатын адамсың. Сен ақпаратты жинап, оның ішінен басқалар байқамаған байланыс пен мүмкіндікті көресің.', 'По складу мышления ты — человек, который видит далеко, анализирует и находит новые идеи. Ты собираешь информацию и видишь в ней связи и возможности, которых не замечают другие.', 'In thinking you see far, analyse and find new ideas, spotting links others miss.'),
    L('Саған ойлануға уақыт берілетін, күрделі тапсырмалары бар, жаңалыққа ашық орта жайлы.', 'Тебе комфортно в среде, где есть время подумать, сложные задачи и открытость новому.', 'You thrive with time to think, complex problems and openness to new ideas.')],
};
/** a portrait that describes the person (no talent names) */
function portrait(res, name) {
  const top = res.rank.slice(0, 10).map(tal), r10 = res.rank.slice(0, 10);
  const cnt = Object.fromEntries(Object.keys(DOMAINS).map((d) => [d, r10.filter((k) => tal(k).dom === d).length]));
  const lead = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
  const lows = res.rank.slice(-3).map(tal);
  return [
    fillT(L('{n}, сен — {a} Сонымен қатар сен — {b}', '{n}, ты — {a} А ещё ты — {b}', '{n}, you are {a} You are also {b}'), { n: name, a: per((l) => lc(top[0].tag[l])), b: per((l) => lc(top[1].tag[l])) }),
    DOM_PORTRAIT[lead[0]][0],
    cnt[lead[1]] >= 2 ? DOM_PORTRAIT[lead[1]][0] : fillT(L('Сенің бойыңда тағы бір қасиет бар: сен {c}', 'В тебе есть ещё одна черта: ты {c}', 'There is one more side to you: you are {c}'), { c: per((l) => lc(top[2].tag[l])) }),
    fillT(L('Айналаңдағылар сенің бойыңнан мына қасиеттерді жиі байқайды: {p}.', 'Окружающие чаще всего замечают в тебе: {p}.', 'People most often notice in you: {p}.'), { p: per((l) => [top[0].plus[0], top[0].plus[1], top[1].plus[0], top[2].plus[0], top[3].plus[0]].map((x) => lc(x[l])).join(', ')) }),
    fillT(L('Шаршаған не қысым көп болған кезде сенде мынадай қиындықтар туындауы мүмкін: {b}. Мұны білу — оны басқарудың алғашқы қадамы.', 'Когда ты устаёшь или давление растёт, могут появляться трудности: {b}. Знать о них — первый шаг к тому, чтобы ими управлять.', 'When tired or pressured, you may face: {b}. Knowing this is the first step to managing it.'), { b: per((l) => [top[0], top[1], top[2]].map((T) => dropDot(lc(T.blind[0][l]))).join('; ')) }),
    DOM_PORTRAIT[lead[0]][1],
    fillT(L('Сенің табиғатыңа онша жақын емес бейнелер: {l}. Мұндай істерде өз күшті жақтарыңа сүйену немесе басқаша ойлайтын адаммен серіктес болу тиімді.', 'Менее близкие твоей природе образы: {l}. В таких делах полезно опираться на свои сильные стороны или работать в паре с человеком другого склада.', 'Less natural to you: {l}. In such tasks lean on your strengths or pair with someone different.'), { l: per((l) => lows.map((T) => dropDot(lc(T.tag[l]))).join('; ')) }),
    fillT(L('Дамуың үшін ең тиімді қадамдар: {t}.', 'Самые полезные шаги для твоего роста: {t}.', 'Your most useful next steps: {t}.'), { t: per((l) => [top[0], top[1], top[2]].map((T) => lc(T.tips[0][l])).join('; ')) }),
    L('Есіңде болсын: талант — бұл табиғи бастау ғана. Оны білім, тәжірибе және күнделікті жаттығумен ұштастырғанда ғана нағыз күшке айналады.', 'Помни: талант — лишь природное начало. Настоящей силой он становится, когда к нему добавляются знания, опыт и ежедневная практика.', 'Remember: talent is only a starting point; with knowledge, practice and effort it becomes real strength.'),
  ];
}

export function qabiletView(res, name) {
  return `<section class="pf-hero theme-qabilet qb-hero"><h1>${storyImage(coverOf('qabilet'), 'qb-title-mark')} ${tx(U.map)}</h1><p class="g-hint">${tx(U.hint)}</p>
      ${top10(res)}${domainGrid(res, 'hero')}</section>
    <section class="surface pad" id="qb-detail">${detail(res, res.rank[0])}</section>
    <section class="surface pad"><h2>${icon('chart', 26)} ${tx(U.balance)}</h2>${balance(res)}</section>
    <section class="surface pad portrait"><h2>${icon('sun', 26)} ${tx(U.portrait)}</h2>${portrait(res, name).map((p) => `<p>${esc(tx(p))}</p>`).join('')}</section>
    <section class="surface pad"><h2>${icon('briefcase', 26)} ${tx(U.careers)}</h2><p class="muted">${tx(U.careersHint)}</p>${careersHtml(res)}</section>`;
}
export function bindQabilet(res) {
  document.querySelectorAll('.qb-chip, .qb-t').forEach((c) => (c.onclick = () => {
    document.querySelectorAll('.qb-chip, .qb-t').forEach((x) => x.classList.toggle('active', x.dataset.k === c.dataset.k));
    const box = document.getElementById('qb-detail');
    box.innerHTML = detail(res, c.dataset.k);
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}
export const qabiletShort = (res) => res.rank.slice(0, 5).map((k) => tal(k).en).join(' · ');

export function qabiletPdf(res, { who, date, name }) {
  const head = (n) => `<header class="pdf-top"><b>BAĞYT</b><span>QABILET</span><span>${n}</span></header>`;
  const pages = [];
  pages.push(`<section class="pdf-page pdf-cover theme-qabilet"><div class="pdf-brand">BAĞYT<small>${t('brand_sub')}</small></div>
    <h1>QABILET</h1><p class="pdf-sub">${tx(U.map)} · ${tx(U.report)}</p><p class="pdf-who">${esc(who)} · ${date}</p>
    <div class="qb-cover-top">${top10(res)}</div>
    <p class="pdf-intro">${tx(L('Бұл есепте сенің 34 талантың табиғи күші бойынша ретке келтірілген. Алғашқы он талант — сенің ең күшті жақтарың: дәл солар сенің ойлау, сезіну және әрекет ету стиліңді анықтайды.', 'В этом отчёте твои 34 таланта расположены по силе. Первые десять — твои самые сильные стороны: именно они определяют стиль мышления, чувств и действий.', 'Your 34 talents ranked by strength; the top ten shape how you think, feel and act.'))}</p></section>`);
  pages.push(`<section class="pdf-page">${head(2)}<h2>${icon('puzzle', 26)} ${tx(U.map)}</h2>${domainGrid(res)}<h2 style="margin-top:20px">${icon('chart', 26)} ${tx(U.balance)}</h2>${balance(res)}
    <div class="pdf-summary" style="grid-template-columns:1fr 1fr;margin-top:16px">${Object.values(DOMAINS).map((D) => `<div class="ps" style="border-top:4px solid ${D.color}"><h3>${esc(tx(D.name))}</h3><p>${esc(tx(D.about))}</p></div>`).join('')}</div></section>`);
  pages.push(`<section class="pdf-page">${head(3)}<h2>${icon('chart', 26)} ${tx(U.all)}</h2>${allList(res)}</section>`);
  res.rank.slice(0, 10).forEach((k, i) => pages.push(`<section class="pdf-page">${head(pages.length + 1)}${i ? '' : `<h2>${icon('star', 26)} ${tx(U.top10)}</h2>`}<article class="pdf-intel pf-pdf big qb-pdf">${detail(res, k)}</article></section>`));
  const rest = res.rank.slice(10);
  for (let i = 0; i < rest.length; i += 2) pages.push(`<section class="pdf-page">${head(pages.length + 1)}${i ? '' : `<h2>${icon('book', 26)} ${tx(U.other)}</h2>`}${rest.slice(i, i + 2).map((k) => `<article class="pdf-intel pf-pdf qb-pdf small">${detail(res, k, false)}</article>`).join('')}</section>`);
  pages.push(`<section class="pdf-page pdf-portrait">${head(pages.length + 1)}<h2>${icon('sun', 26)} ${tx(U.portrait)}</h2>${portrait(res, name).map((p) => `<p>${esc(tx(p))}</p>`).join('')}</section>`);
  pages.push(`<section class="pdf-page">${head(pages.length + 1)}<h2>${icon('briefcase', 26)} ${tx(U.careers)}</h2><p class="muted">${tx(U.careersHint)}</p>${careersHtml(res)}
    <blockquote class="t16-quote">${tx(L('«Талап, еңбек, терең ой, қанағат, рақым — ойлап қой».', '«Стремление, труд, глубокая мысль, умеренность, милосердие — помни об этом».', '“Aspiration, work, deep thought, contentment, mercy — remember them.”'))}<cite>${tx(L('— Абай', '— Абай', '— Abai'))}</cite></blockquote>
    <p class="pdf-foot">BAĞYT · ${t('brand_sub')} · ${date}</p></section>`);
  return pages.join('');
}
