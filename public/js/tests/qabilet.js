// Бағыт · ÄLEUET (called QABILET until release 89; the key stays `qabilet`) — talent test (paired statements, 20-second timer).
// Descriptions and items are Бағыт's own; so are the names (qab_names.js), which are shown with the Gallup names in brackets.
import { getLang } from '../i18n.js?v=89';
import { art, icon } from '../art.js?v=39';
import { L } from '../profile.js?v=89';
import { EXE } from './qab_exe.js?v=89';
import { INF } from './qab_inf.js?v=89';
import { REL } from './qab_rel.js?v=89';
import { newItem } from './qab-items2.js?v=184';
import { PAIRS3, fixedItem } from './qab-items3.js?v=198';
import { barScore } from './qab-score3.js?v=198';
import { audienceItem } from './qab-audience.js?v=39';
import { STR } from './qab_str.js?v=89';
import { GROUP_NAMES, TALENT_NAMES } from './qab_names.js?v=90';
import { MORE } from './qab_more.js?v=84';

const tx = (o) => (o && typeof o === 'object' && 'kk' in o ? o[getLang()] ?? o.kk : o ?? '');
const T3 = (a) => L(a[0], a[1], a[2]);

export const DOMAINS = {
  exe: { color: '#7b4fc9', c2: '#3e2386', glyph: 'tools', name: T3(GROUP_NAMES.exe),
    about: L('Істі бітіруге, жоспарды іске асыруға көмектесетін таланттар.', 'Таланты доводить дело до конца, воплощать планы и добиваться результата.', 'Talents for getting things done and delivering results: reliable, hard-working people.') },
  inf: { color: '#e08a2a', c2: '#9a4a0c', glyph: 'megaphone', name: T3(GROUP_NAMES.inf),
    about: L('Ойыңды жеткізуге, адамды сендіруге, топты бастауға көмектесетін таланттар.', 'Таланты влиять на других словом, смелостью и уверенностью, продвигать идеи и вести за собой.', 'Talents for explaining an idea, winning people over and getting a group started.') },
  rel: { color: '#2f7fd8', c2: '#174a91', glyph: 'hands', name: T3(GROUP_NAMES.rel),
    about: L('Адамдарды жақындастыруға, сенім туғызуға, бір-біріне көмектесуге керек таланттар.', 'Таланты объединять людей, строить доверие, сплачивать команду и заботиться друг о друге.', 'Talents for bringing people together, earning trust and helping each other.') },
  str: { color: '#2fa77a', c2: '#176048', glyph: 'bulb', name: T3(GROUP_NAMES.str),
    about: L('Ақпаратты талдауға, алдын ала ойлауға, жаңа ой табуға көмектесетін таланттар.', 'Таланты анализировать информацию, видеть будущее, рождать идеи и выбирать лучший путь.', 'Talents for working with information, planning ahead and finding new ideas.') },
};

export const TALENTS = {};
const ORDER = [];
[['exe', EXE], ['inf', INF], ['rel', REL], ['str', STR]].forEach(([dom, list]) => list.forEach((r) => {
  const [key, glyph, tag, long, plus, blind, tips, fields, low, items] = r;
  TALENTS[key] = { key, dom, glyph: key === 'woo' ? 'people' : glyph, name: T3(TALENT_NAMES[key]),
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
  QS.push({ id: `q${r}_${k}`, type: 'pair5', ta: x, tb: y, a: TALENTS[x].items[r], b: TALENTS[y].items[r], text: L('Қайсысы саған көбірек ұқсайды?', 'Что больше про тебя?', 'Which describes you better?') });
}));
// The third version has pairs of its own and, in place of "both equal", two plain answers: both fit, neither fits.
const QS3 = PAIRS3.flatMap((pairs, r) => pairs.map(([x, y], k) => ({ id: `q${r}_${k}`, type: 'pair5', bar: true, ta: x, tb: y, text: QS[0].text })));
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
  key: 'qabilet', theme: 'qabilet', timer: 20, minutes: '45–50',
  guideArt: art('spark', { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 110, ring: true }),
  title: L('ÄLEUET · Бойыңдағы потенциалды таны', 'ÄLEUET · Узнай свой потенциал', 'ÄLEUET · Get to know your potential'),
  intro: L('Экранға екі сөйлем қатар шығады. Екеуінің қайсысы саған көбірек ұқсаса, соған жақын жауапты бас: «Толық осы», «Көбіне осы» немесе «Екеуі тең». Әр сұраққа 20 секунд бар. Көп ойланба, бірінші ойыңа сен. Екеуі де ұқсамаса, жақынырағын таңда. Барлығы 204 сұрақ, үш бөлімге бөлінген, арасында демалуға болады. Шамамен 45–50 минут алады.',
    'На каждом шаге — два утверждения. Отметь на пятибалльной шкале, какое больше про тебя: «Полностью это», «Скорее это» или «Поровну». На каждый вопрос 20 секунд — не раздумывай долго, доверься первой мысли. Если подходят оба или ни одно, выбери то, что ближе. Тест из 204 вопросов в три этапа, между ними можно отдохнуть. Примерно 45–50 минут.',
    'Each step shows two statements. Mark on a five-point scale which describes you better. You have 20 seconds per question — trust your first instinct. If both or neither fit, choose the closer one. 204 questions in three stages with breaks, about 45–50 minutes.'),
  progressArt: orbit,
  levels: [0, 1, 2].map((s) => ({ id: 's' + s, icon: icon(['spark', 'sun', 'star'][s], 22), badge: art('star', { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 72 }),
    title: [L('Бірінші орбита', 'Первая орбита', 'First orbit'), L('Екінші орбита', 'Вторая орбита', 'Second orbit'), L('Үшінші орбита', 'Третья орбита', 'Third orbit')][s],
    cheer: L('Бір бөлім бітті! Сәл демал, көзіңді жұмып, терең тыныс ал.', 'Отлично! Немного отдохни — закрой глаза и глубоко вдохни.', 'Great! Take a short break and breathe.'),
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

/** ÄLEUET scoring revision 3: regularised Bradley–Terry with directional, soft outcomes.
 * Neutral is not evidence for either theme; unanswered/invalid answers are also excluded.
 * 0–100 is a within-person model estimate against the other themes, not a population percentile.
 * Thresholds below are provisional pilot safeguards, not empirically validated cut-offs.
 */
export const ALEUET_SCORE_REVISION = 3;
const PRIOR = 0.4, MIN_THEME_EVIDENCE = 3, CLOSE_POINTS = 1;
export function strengthScore(answers) {
  const valid = new Set([-2, -1, 0, 1, 2]);
  const played = QS.filter(q => valid.has(answers[q.id]));
  const directional = played.filter(q => answers[q.id] !== 0);
  const at = Object.fromEntries(ORDER.map((key, i) => [key, i]));
  const matches = directional.map(q => [at[q.ta], at[q.tb], (2 - answers[q.id]) / 4]);
  const power = ORDER.map(() => 0), met = ORDER.map(() => 0), graph = ORDER.map(() => []);
  matches.forEach(([a, b]) => { met[a]++; met[b]++; graph[a].push(b); graph[b].push(a); });
  const reached = new Set([0]), queue = [0];
  while (queue.length) for (const b of graph[queue.pop()]) if (!reached.has(b)) { reached.add(b); queue.push(b); }
  const quality = {
    decisive: directional.length, neutral: played.length - directional.length, unanswered: QS.length - played.length,
    coverage: Object.fromEntries(ORDER.map((key, i) => [key, met[i]])), connected: reached.size === ORDER.length,
    minEvidence: Math.min(...met), left: directional.filter(q => answers[q.id] < 0).length, right: directional.filter(q => answers[q.id] > 0).length, status: 'estimated',
  };
  const base = { scoreRevision: ALEUET_SCORE_REVISION, answered: played.length, quality };
  const insufficient = reason => ({ ...base, pct: {}, rank: [], top: [], quality: { ...quality, status: 'insufficient', reason } });
  if (!matches.length) return insufficient('no_directional_evidence');
  if (!quality.left || !quality.right) return insufficient('one_sided_response_pattern');
  // A prior alone must not rank disconnected themes or themes with too little data.
  if (!quality.connected || quality.minEvidence < MIN_THEME_EVIDENCE) return insufficient('insufficient_coverage');
  const wins = (a, b) => 1 / (1 + Math.exp(power[b] - power[a]));
  // Coordinate Newton updates maximise the regularised soft-outcome log likelihood.
  // The zero-centred penalty keeps scores finite even for all wins or all losses.
  let converged = false;
  for (let round = 0; round < 400; round++) {
    let moved = 0;
    ORDER.forEach((_, k) => {
      let slope = -PRIOR * power[k], bend = PRIOR;
      matches.forEach(([a, b, share]) => { if (a !== k && b !== k) return;
        const p = wins(a, b); slope += a === k ? share - p : p - share; bend += p * (1 - p); });
      const step = slope / bend;
      power[k] += step; moved = Math.max(moved, Math.abs(step));
    });
    if (moved < 1e-7) { converged = true; break; }
  }
  if (!converged || !power.every(Number.isFinite)) return insufficient('model_not_converged');
  const raw = Object.fromEntries(ORDER.map((key, i) => [key, 100 * ORDER.reduce((sum, _, j) => sum + (j === i ? 0 : wins(i, j)), 0) / (ORDER.length - 1)]));
  const pct = Object.fromEntries(ORDER.map(key => [key, Math.round(raw[key])]));
  const rank = [...ORDER].sort((a, b) => raw[b] - raw[a]);
  if (raw[rank[0]] - raw[rank.at(-1)] <= CLOSE_POINTS) return insufficient('undifferentiated');
  // A one-point band records nearby themes for pilot analysis; valid profiles keep the existing report.
  const closeAt = count => {
    const upper = raw[rank[count - 1]], lower = raw[rank[count]];
    return upper - lower <= CLOSE_POINTS ? rank.filter(key => raw[key] >= lower - CLOSE_POINTS && raw[key] <= upper + CLOSE_POINTS) : [];
  };
  const nearTopFive = closeAt(5), nearTopThree = closeAt(3);
  const top = rank.slice(0, 5); // Point-estimate order; near-boundary information remains in internal quality metadata.
  // Model-based curvature diagnostic for experimental calibration, not a validated confidence interval.
  // H is the information matrix of the penalised soft-outcome likelihood. Solve Hx = e5-e6.
  const size = ORDER.length;
  const h = Array.from({ length: size }, (_, i) => Array.from({ length: size + 1 }, (_, j) => i === j ? PRIOR : 0));
  for (const [a, b] of matches) { const p = wins(a, b), w = p * (1 - p); h[a][a] += w; h[b][b] += w; h[a][b] -= w; h[b][a] -= w; }
  const fifth = at[rank[4]], sixth = at[rank[5]]; h[fifth][size] = 1; h[sixth][size] = -1;
  for (let i = 0; i < size; i++) {
    const pivot = h[i][i];
    for (let j = i; j <= size; j++) h[i][j] /= pivot;
    for (let k = 0; k < size; k++) if (k !== i) { const c = h[k][i]; for (let j = i; j <= size; j++) h[k][j] -= c * h[i][j]; }
  }
  const contrastSE = Math.sqrt(Math.max(0, h[fifth][size] - h[sixth][size]));
  const cutoffGap = raw[rank[4]] - raw[rank[5]];
  const cutoffContrast = contrastSE ? (power[fifth] - power[sixth]) / contrastSE : null;
  return {
    ...base, pct, rank, top,
    estimates: Object.fromEntries(ORDER.map(key => [key, Number(raw[key].toFixed(4))])),
    quality: { ...quality, nearTopFive, nearTopThree, cutoffGap: Number(cutoffGap.toFixed(4)), cutoffContrast: cutoffContrast === null ? null : Number(cutoffContrast.toFixed(4)) },
  };
}

const audienceTitle = {
  student: L('Оқушыларға арналған нұсқа', 'Версия для школьников', 'Student version'),
  adult: L('Ересектерге арналған нұсқа', 'Версия для взрослых', 'Adult version'),
};
const adultName = L('ÄLEUET · Бойыңыздағы потенциалды таныңыз', 'ÄLEUET · Узнайте свой потенциал', 'ÄLEUET · Get to know your potential');
const adultPrompt = L('Сізге қайсысы көбірек ұқсайды?', 'Какое утверждение больше похоже на вас?', 'Which statement is more like you?');

// A grown-up is addressed as "сіз" and "вы". polite: the words about the test (tests/about-tests.js has those for students).
const ADULT = {
  intro: L('Экранға екі сөйлем қатар шығады. Екеуінің қайсысы сізге көбірек ұқсаса, соған жақын жауапты басыңыз: «Толық осы», «Көбіне осы» немесе «Екеуі тең». Әр сұраққа 20 секунд бар. Көп ойланбаңыз, бірінші ойыңызға сеніңіз. Екеуі де ұқсамаса, жақынырағын таңдаңыз. Барлығы 204 сұрақ, үш бөлімге бөлінген, арасында демалуға болады. Шамамен 45–50 минут алады.',
    'На каждом шаге — два утверждения. Отметьте на пятибалльной шкале, какое больше про вас: «Полностью это», «Скорее это» или «Поровну». На каждый вопрос 20 секунд — не раздумывайте долго, доверьтесь первой мысли. Если подходят оба или ни одно, выберите то, что ближе. Тест из 204 вопросов в три этапа, между ними можно отдохнуть. Примерно 45–50 минут.', QABILET.intro.en),
  polite: {
    what: L('Әлеует – адамның бойындағы потенциал. Бұл – сол потенциалды тануға арналған өз тестіміз.', 'Әлеует по-казахски значит «потенциал». Это наш собственный тест, который помогает его узнать.', 'Әлеует is Kazakh for “potential”. This is our own test that helps you get to know it.'),
    finds: L('Қай таланттарыңыз күшті екенін, сізге не оңай келетінін және қай істе мықты бола алатыныңызды көрсетеді.', 'Показывает, какие таланты у вас сильнее, что даётся вам легко и в каком деле вы можете быть сильны.', 'It shows which of your talents are strong, what comes easily to you and what you can be great at.'),
    helps: L('Потенциалыңызды жұмыста және күнделікті өмірде қалай қолдануға болатынын білесіз.', 'Узнаете, как использовать свой потенциал в работе и в обычной жизни.', 'You learn how to use your potential at work and in everyday life.'),
    limit: L('Асықпай, шын жауап берсеңіз ғана нәтиже дұрыс шығады.', 'Результат верен, только если отвечать честно.', 'The result is right only if you answer honestly.'),
  },
};

// How to answer in the third version, where "both" and "neither" have buttons of their own.
const HOW3 = {
  student: L('Экранға екі сөйлем шығады. Саған көбірек ұқсайтынын таңда. Дәл өзің болса, «Толық осы», жақындау болса, «Көбіне осы» деп бас. Екеуі де саған ұқсаса, «Екеуі де мен», екеуі де ұқсамаса, «Екеуі де мен емес» деп бас. Бұл да жауап, нәтижеге есептеледі. Бірақ бірі сәл жақынырақ болса, соны таңда: нәтиже анығырақ шығады. Әр сұраққа 20 секунд бар, бірінші ойыңа сен. Барлығы 204 сұрақ, үш бөлімге бөлінген, арасында демалуға болады. Шамамен 45–50 минут алады.',
    'На экране два утверждения. Выбери то, что больше похоже на тебя: «Полностью это», если это точно о тебе, или «Скорее это», если просто ближе. Если подходят оба, нажми «Оба про меня», если ни одно, нажми «Оба не про меня». Это тоже ответы, они учитываются в результате. Но если одно хоть немного ближе, выбери его: результат будет точнее. На каждый вопрос 20 секунд, доверься первой мысли. Всего 204 вопроса в трёх частях, между ними можно отдохнуть. Примерно 45–50 минут.',
    'You see two statements. Choose the one that is more like you: “Strongly this” if it is exactly you, “Somewhat this” if it is just closer. If both are like you, tap “Both are me”; if neither is, tap “Neither is me”. These are answers too and count in the result. But if one is even a little closer, choose it: the result will be clearer. You have 20 seconds per question, so trust your first thought. There are 204 questions in three parts with breaks, about 45–50 minutes.'),
  adult: L('Экранға екі сөйлем шығады. Сізге көбірек ұқсайтынын таңдаңыз. Дәл өзіңіз болса, «Толық осы», жақындау болса, «Көбіне осы» деп басыңыз. Екеуі де сізге ұқсаса, «Екеуі де мен», екеуі де ұқсамаса, «Екеуі де мен емес» деп басыңыз. Бұл да жауап, нәтижеге есептеледі. Бірақ бірі сәл жақынырақ болса, соны таңдаңыз: нәтиже анығырақ шығады. Әр сұраққа 20 секунд бар, бірінші ойыңызға сеніңіз. Барлығы 204 сұрақ, үш бөлімге бөлінген, арасында демалуға болады. Шамамен 45–50 минут алады.',
    'На экране два утверждения. Выберите то, что больше похоже на вас: «Полностью это», если это точно о вас, или «Скорее это», если просто ближе. Если подходят оба, нажмите «Оба про меня», если ни одно, нажмите «Оба не про меня». Это тоже ответы, они учитываются в результате. Но если одно хоть немного ближе, выберите его: результат будет точнее. На каждый вопрос 20 секунд, доверьтесь первой мысли. Всего 204 вопроса в трёх частях, между ними можно отдохнуть. Примерно 45–50 минут.', ''),
};
HOW3.adult.en = HOW3.student.en;

// Three versions: answers of the first are saved as student-q0_0, those of the second as student2-q0_0, of the third as student3-q0_0.
function audienceForm(audience, version = 1) {
  const prefix = audience + (version > 1 ? version : '') + '-', item = [audienceItem, newItem, fixedItem][version - 1], adult = audience === 'adult';
  const title = Object.fromEntries(['kk','ru','en'].map(lang => [lang, `${(adult ? adultName : QABILET.title)[lang]} · ${audienceTitle[audience][lang]}`]));
  const levels = version === 3 ? QABILET.levels.map((level, n) => ({ ...level, q: QS3.slice(n * third, (n + 1) * third) })) : QABILET.levels;
  return {
    ...QABILET, title, ...(adult ? { intro: ADULT.intro, polite: ADULT.polite } : {}), ...(version === 3 ? { intro: HOW3[audience] } : {}),
    levels: levels.map(level => ({
      ...level,
      q: level.q.map(q => {
        const round = Number(q.id.slice(1, q.id.indexOf('_')));
        return {
          ...q, id: prefix + q.id,
          a: item(q.ta, round, audience, q.a),
          b: item(q.tb, round, audience, q.b),
          text: adult ? adultPrompt : q.text,
        };
      }),
    })),
    score(answers) {
      const original = Object.fromEntries(Object.entries(answers)
        .filter(([id]) => id.startsWith(prefix)).map(([id, value]) => [id.slice(prefix.length), value]));
      if (version === 3) return { ...barScore(QS3, ORDER, original), form: audience, version };
      return version === 2 ? { ...strengthScore(original), form: audience, version } : { ...QABILET.score(original), form: audience };
    },
  };
}

const forms = { student: audienceForm('student'), adult: audienceForm('adult'), student2: audienceForm('student', 2), adult2: audienceForm('adult', 2), student3: audienceForm('student', 3), adult3: audienceForm('adult', 3) };
export function qabiletForSession(role, answers = {}) {
  const first = Object.keys(answers)[0];
  if (first) {
    const prefix = first.split('-')[0];
    return Object.prototype.hasOwnProperty.call(forms, prefix) ? forms[prefix] : QABILET;
  }
  return role === 'student' ? forms.student3 : forms.adult3; // nothing answered yet: the third version
}

// ---------------- results: insight/talent-report.js draws them
export const qabiletShort = res => {
  if (res.quality?.status === 'insufficient') return tx(L('Айқын рейтинг жоқ', 'Нет ясного рейтинга', 'No clear ranking'));
  return res.rank.slice(0, 5).map((k) => tx(TALENTS[k].name)).join(' · ');
};
