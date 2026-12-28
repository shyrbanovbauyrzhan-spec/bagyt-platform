// Бағыт · ÄLEUET (called QABILET until release 89; the key stays `qabilet`) — talent test (paired statements, 20-second timer).
// Descriptions and items are Бағыт's own; so are the names (qab_names.js), which are shown with the Gallup names in brackets.
import { getLang } from '../i18n.js?v=89';
import { art, icon } from '../art.js?v=39';
import { L } from '../profile.js?v=89';
import { EXE } from './qab_exe.js?v=89';
import { INF } from './qab_inf.js?v=89';
import { REL } from './qab_rel.js?v=89';
import { newItem } from './qab-items2.js?v=184';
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

/**
 * The score of the second version. Every pair is a match of two talents: "fully" counts as a whole win, "mostly" as three quarters,
 * "equal" as a draw. A Bradley-Terry fit then gives each talent a strength, so a win over a strong talent is worth more than one over a weak talent.
 * pct is how often the talent would be chosen against the other 33.
 */
export function strengthScore(answers) {
  const played = QS.filter((q) => typeof answers[q.id] === 'number'), at = Object.fromEntries(ORDER.map((k, n) => [k, n]));
  const matches = played.map((q) => [at[q.ta], at[q.tb], (2 - answers[q.id]) / 4]), power = ORDER.map(() => 0), met = ORDER.map(() => 0);
  matches.forEach(([a, b]) => { met[a]++; met[b]++; });
  const wins = (a, b) => 1 / (1 + Math.exp(power[b] - power[a]));
  // One Newton step for each talent in turn; the pull towards zero (0.4) keeps an all-wins talent finite.
  for (let round = 0; round < 400; round++) {
    let moved = 0;
    ORDER.forEach((_, k) => {
      let slope = -0.4 * power[k], bend = 0.4;
      matches.forEach(([a, b, share]) => { if (a !== k && b !== k) return;
        const p = wins(a, b); slope += (a === k ? 1 : -1) * (share - p); bend += p * (1 - p); });
      power[k] += slope / bend; moved = Math.max(moved, Math.abs(slope / bend));
    });
    if (moved < 1e-7) break;
  }
  const pct = Object.fromEntries(ORDER.map((k, n) => [k, met[n] ? Math.round(ORDER.reduce((sum, _, m) => sum + (m === n ? 0 : wins(n, m)), 0) / (ORDER.length - 1) * 100) : 0]));
  const rank = [...ORDER].sort((a, b) => (met[at[b]] > 0) - (met[at[a]] > 0) || power[at[b]] - power[at[a]]);
  // Neighbours with the same number: the answer to their own pair decides, if they met.
  for (let n = 0; n < rank.length - 1; n++) {
    const [first, second] = [rank[n], rank[n + 1]];
    if (pct[first] !== pct[second]) continue;
    const own = played.find((q) => (q.ta === first && q.tb === second) || (q.ta === second && q.tb === first));
    if (own && (own.ta === first ? answers[own.id] > 0 : answers[own.id] < 0)) { rank[n] = second; rank[n + 1] = first; n++; }
  }
  return { pct, rank, top: rank.slice(0, 5), answered: played.length };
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

// Two versions: answers of the first are saved as student-q0_0, those of the second as student2-q0_0.
function audienceForm(audience, second = false) {
  const prefix = audience + (second ? '2-' : '-'), item = second ? newItem : audienceItem;
  const title = Object.fromEntries(['kk','ru','en'].map(lang => [lang, `${(audience === 'adult' ? adultName : QABILET.title)[lang]} · ${audienceTitle[audience][lang]}`]));
  return {
    ...QABILET, title, ...(audience === 'adult' ? { intro: ADULT.intro, polite: ADULT.polite } : {}),
    levels: QABILET.levels.map(level => ({
      ...level,
      q: level.q.map(q => {
        const round = Number(q.id.slice(1, q.id.indexOf('_')));
        return {
          ...q, id: prefix + q.id,
          a: item(q.ta, round, audience, q.a),
          b: item(q.tb, round, audience, q.b),
          text: audience === 'adult' ? adultPrompt : q.text,
        };
      }),
    })),
    score(answers) {
      const original = Object.fromEntries(Object.entries(answers)
        .filter(([id]) => id.startsWith(prefix)).map(([id, value]) => [id.slice(prefix.length), value]));
      return second ? { ...strengthScore(original), form: audience, version: 2 } : { ...QABILET.score(original), form: audience };
    },
  };
}

const forms = { student: audienceForm('student'), adult: audienceForm('adult'), student2: audienceForm('student', true), adult2: audienceForm('adult', true) };
export function qabiletForSession(role, answers = {}) {
  const first = Object.keys(answers)[0];
  if (first) {
    const prefix = first.split('-')[0];
    return Object.prototype.hasOwnProperty.call(forms, prefix) ? forms[prefix] : QABILET;
  }
  return role === 'student' ? forms.student2 : forms.adult2; // nothing answered yet: the second version
}

// ---------------- results: insight/talent-report.js draws them
export const qabiletShort = (res) => res.rank.slice(0, 5).map((k) => tx(TALENTS[k].name)).join(' · ');
