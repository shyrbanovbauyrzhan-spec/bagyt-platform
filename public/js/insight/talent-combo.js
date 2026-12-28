// BAĞYT · ÄLEUET: what the student's talents mean together. The three strongest as one, nine pairs among the first five,
// the first six in learning, in a team and in hard times, four pairs of a strong talent with a weak one, and whom to keep near. The texts are in tests/qab-combo-*.js.
import { getLang } from '../i18n.js?v=89';
import { TALENTS, DOMAINS } from '../tests/qabilet.js?v=184';
import { CAREERS } from '../tests/qab_careers.js?v=184';
import { WEIGHTS } from '../tests/qab-weights.js?v=184';
import { needIn } from './talent-fit.js?v=185';
import { say } from './test-sections.js?v=90';

const n = (...parts) => say(parts), nameOf = key => say(TALENTS[key].name), quote = key => getLang() === 'en' ? `“${nameOf(key)}”` : `«${nameOf(key)}»`;
const lower = text => /^[A-ZА-ЯӘҒҚҢӨҰҮҺІЁ]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
const LOAD = { kk: () => import('../tests/qab-combo-kk.js?v=196'), ru: () => import('../tests/qab-combo-ru.js?v=196'), en: () => import('../tests/qab-combo-en.js?v=196') };
export const loadCombos = () => LOAD[getLang()]();

/** Up to three professions that need both talents, those that need them most first. */
const jobsFor = (one, two) => CAREERS.map(career => ({ career, need: needIn(WEIGHTS[career.id], one) * needIn(WEIGHTS[career.id], two) })).filter(row => row.need > 0).sort((a, b) => b.need - a.need).slice(0, 3).map((row, index) => index ? lower(say(row.career.name)) : say(row.career.name)).join(', ');
const chip = (rank, key) => ({ place: rank.indexOf(key) + 1, name: nameOf(key), color: DOMAINS[TALENTS[key].dom].color, dark: DOMAINS[TALENTS[key].dom].c2 });
const CARE = () => n('Абай бол', 'Осторожно', 'Watch out'), JOBS = () => n('Қайда керек', 'Где пригодится', 'Where it helps');

export function comboBlocks(rank, { ONE, PAIRS, LIFE }) {
  const pair = (a, b) => {
    const [one, two] = [rank[a - 1], rank[b - 1]], [title, text, care] = PAIRS[[one, two].sort().join('+')] || [], jobs = jobsFor(one, two);
    return title && { chips: [chip(rank, one), chip(rank, two)], title, text, notes: [jobs && { good: true, label: JOBS(), text: `${jobs}.` }, { label: CARE(), text: care }].filter(Boolean) };
  };
  const against = (a, b) => {
    const [strong, weak] = [rank[a - 1], rank.at(-b)], push = ONE[strong][3], gap = ONE[weak][4];
    return { chips: [chip(rank, strong), chip(rank, weak)], title: '', text: `${n(`Сен ${push}, ал ${gap}.`, `Ты ${push}, а вот ${gap}.`, `You ${push}, but ${gap}.`)} ${n(`Сондықтан ${ONE[weak][5]}.`, `Поэтому ${ONE[weak][5]}.`, `So ${ONE[weak][5]}.`)}`, notes: [{ good: true, label: n('Не істеуге болады', 'Что делать', 'What to do'), text: ONE[strong][6] }] };
  };
  const life = (index, heading) => ({ kind: 'tiles', heading, columns: 2, items: rank.slice(0, 6).map((key, at) => ({ badge: at + 1, title: nameOf(key), text: LIFE[key][index] })) });
  const [first, second, third] = rank;
  return [
    { kind: 'portrait', start: true, heading: n('Таланттарың бірге қалай жұмыс істейді', 'Как твои таланты работают вместе', 'How your talents work together'), paras: [
      `${n(`Сені алға жетелейтіні ${quote(first)}: ${ONE[first][0]}.`, `Вперёд тебя ведёт ${quote(first)}: ${ONE[first][0]}.`, `What leads you forward is ${quote(first)}: ${ONE[first][0]}.`)} ${n(`Мақсатыңа ${quote(second)} арқылы жетесің: ${ONE[second][1]}.`, `К цели ты идёшь через ${quote(second)}: ${ONE[second][1]}.`, `You reach your goal through ${quote(second)}: ${ONE[second][1]}.`)} ${n(`Ал ${quote(third)} саған тірек: ол ${ONE[third][2]}.`, `А ${quote(third)} поддерживает: этот талант ${ONE[third][2]}.`, `And ${quote(third)} supports you: it ${ONE[third][2]}.`)}`,
      n('==Бір талант сенің не істей алатыныңды көрсетеді, ал екеуі қосылғанда сенің өзіңе ғана тән мінезің шығады.== Төменде солардың бірге қандай болатыны жазылған.', '==Один талант показывает, что ты умеешь, а два вместе дают твой собственный характер.== Ниже написано, какими они бывают вместе.', '==One talent shows what you can do; two together make a character of your own.== Below you can read what they are like together.')], parts: [] },
    { kind: 'combos', items: [pair(1, 2), pair(2, 3), pair(1, 3)].filter(Boolean) },
    { kind: 'note', heading: n('Өзіңнен байқап көр', 'Проверь на себе', 'Check it on yourself'), text: n('Соңғы айда өзіңе ұнаған бір істі есіңе түсір. Жоғарыдағы үш жұптың қайсысы сол жерде көрінді? Саған сол жолмен жұмыс істеу оңай, осы аптада тағы қолданып көр.', 'Вспомни дело, которое понравилось тебе за последний месяц. Какая из трёх пар там проявилась? С ней тебе легче всего, примени её и на этой неделе.', 'Think of something you enjoyed doing last month. Which of the three pairs showed there? That pair is your easiest way to work. Use it on purpose in one task this week.') },
    { kind: 'combos', start: true, heading: n('Күшті таланттарыңның тағы алты жұбы', 'Ещё шесть пар сильных талантов', 'Six more pairs of your strong talents'), items: [pair(1, 4), pair(1, 5), pair(2, 4), pair(2, 5)].filter(Boolean) },
    { kind: 'combos', start: true, items: [pair(3, 4), pair(3, 5)].filter(Boolean) },
    life(0, n('Үйренгенде: алты талантың қалай көмектеседі', 'В учёбе: как помогают шесть твоих талантов', 'Learning: how your six talents help')),
    { ...life(1, n('Топта: сен не қосасың', 'В команде: что даёшь ты', 'In a team: what you give')), start: true },
    life(2, n('Қиын кезде: не болады және не көмектеседі', 'В трудное время: что происходит и что помогает', 'In hard times: what happens and what helps')),
    { kind: 'note', heading: n('Осы аптада байқап көр', 'Попробуй на этой неделе', 'Try it this week'), text: n('Жоғарыдағы кеңестердің ішінен біреуін ғана таңда да, жеті күн қолдан. Апта соңында не өзгергенін екі сөйлеммен жазып қой: көмектессе, қалдыр, көмектеспесе, келесісін байқап көр.', 'Выбери из этих советов только один и применяй его семь дней. В конце недели запиши в двух предложениях, что изменилось: помогло, оставь, не помогло, попробуй следующий.', 'Choose just one of these tips and use it for seven days. At the end of the week write in two sentences what changed: keep it if it helped, try the next one if it did not.') },
    { kind: 'combos', start: true, heading: n('Күшті талантың мен әлсіз талантың қатар келгенде', 'Когда сильный талант встречается со слабым', 'When a strong talent meets a weak one'), items: [1, 2, 3, 4].map(at => against(at, at)) },
    { kind: 'tiles', heading: n('Кіммен бірге істесең, жеңіл болады', 'С кем вместе будет легче', 'Who makes it easier'), columns: 2, items: rank.slice(-4).reverse().map(key => ({ badge: rank.indexOf(key) + 1, title: nameOf(key), text: LIFE[key][3] })) },
  ].filter(block => block.kind !== 'combos' || block.items.length);
}
