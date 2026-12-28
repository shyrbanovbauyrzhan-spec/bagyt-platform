// BAĞYT · ÄLEUET: what the student's talents mean together. The three strongest as one, five pairs among the first five,
// and three pairs of a strong talent with a weak one. The texts are in tests/qab-combo-*.js.
import { getLang } from '../i18n.js?v=89';
import { TALENTS, DOMAINS } from '../tests/qabilet.js?v=184';
import { CAREERS } from '../tests/qab_careers.js?v=184';
import { WEIGHTS } from '../tests/qab-weights.js?v=184';
import { needIn } from './talent-fit.js?v=185';
import { say } from './test-sections.js?v=90';

const n = (...parts) => say(parts), nameOf = key => say(TALENTS[key].name), quote = key => getLang() === 'en' ? `“${nameOf(key)}”` : `«${nameOf(key)}»`;
const lower = text => /^[A-ZА-ЯӘҒҚҢӨҰҮҺІЁ]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
const LOAD = { kk: () => import('../tests/qab-combo-kk.js?v=187'), ru: () => import('../tests/qab-combo-ru.js?v=187'), en: () => import('../tests/qab-combo-en.js?v=187') };
export const loadCombos = () => LOAD[getLang()]();

/** Up to three professions that need both talents, those that need them most first. */
const jobsFor = (one, two) => CAREERS.map(career => ({ career, need: needIn(WEIGHTS[career.id], one) * needIn(WEIGHTS[career.id], two) })).filter(row => row.need > 0).sort((a, b) => b.need - a.need).slice(0, 3).map((row, index) => index ? lower(say(row.career.name)) : say(row.career.name)).join(', ');
const chip = (rank, key) => ({ place: rank.indexOf(key) + 1, name: nameOf(key), color: DOMAINS[TALENTS[key].dom].color, dark: DOMAINS[TALENTS[key].dom].c2 });
const CARE = () => n('Абай бол', 'Будь внимательнее', 'Watch out'), JOBS = () => n('Қайда керек', 'Где пригодится', 'Where it helps');

export function comboBlocks(rank, { ONE, PAIRS }) {
  const pair = (a, b) => {
    const [one, two] = [rank[a - 1], rank[b - 1]], [title, text, care] = PAIRS[[one, two].sort().join('+')] || [], jobs = jobsFor(one, two);
    return title && { chips: [chip(rank, one), chip(rank, two)], title, text, notes: [jobs && { good: true, label: JOBS(), text: `${jobs}.` }, { label: CARE(), text: care }].filter(Boolean) };
  };
  const against = (a, b) => {
    const [strong, weak] = [rank[a - 1], rank.at(-b)], push = ONE[strong][3], gap = ONE[weak][4];
    return { chips: [chip(rank, strong), chip(rank, weak)], title: '', text: `${n(`Сен ${push}, ал ${gap}.`, `Ты ${push}, а вот ${gap}.`, `You ${push}, but ${gap}.`)} ${n(`Сондықтан ${ONE[weak][5]}.`, `Поэтому ${ONE[weak][5]}.`, `So ${ONE[weak][5]}.`)}`, notes: [{ good: true, label: n('Не істеуге болады', 'Что делать', 'What to do'), text: ONE[strong][6] }] };
  };
  const [first, second, third] = rank;
  return [
    { kind: 'portrait', start: true, heading: n('Таланттарың бірге қалай жұмыс істейді', 'Как твои таланты работают вместе', 'How your talents work together'), paras: [
      `${n(`Сені алға жетелейтіні ${quote(first)}: ${ONE[first][0]}.`, `Вперёд тебя ведёт ${quote(first)}: ${ONE[first][0]}.`, `What leads you forward is ${quote(first)}: ${ONE[first][0]}.`)} ${n(`Мақсатыңа ${quote(second)} арқылы жетесің: ${ONE[second][1]}.`, `К цели ты идёшь через ${quote(second)}: ${ONE[second][1]}.`, `You reach your goal through ${quote(second)}: ${ONE[second][1]}.`)} ${n(`Ал ${quote(third)} саған тірек: ол ${ONE[third][2]}.`, `А ${quote(third)} поддерживает: этот талант ${ONE[third][2]}.`, `And ${quote(third)} supports you: it ${ONE[third][2]}.`)}`,
      n('==Бір талант сенің не істей алатыныңды көрсетеді, ал екеуі қосылғанда сенің өзіңе ғана тән мінезің шығады.== Төменде солардың бірге қандай болатыны жазылған.', '==Один талант показывает, что ты умеешь, а два вместе дают твой собственный характер.== Ниже написано, какими они бывают вместе.', '==One talent shows what you can do; two together make a character of your own.== Below you can read what they are like together.')], parts: [] },
    { kind: 'combos', items: [pair(1, 2), pair(2, 3), pair(1, 3)].filter(Boolean) },
    { kind: 'note', heading: n('Өзіңнен байқап көр', 'Проверь на себе', 'Check it on yourself'), text: n('Соңғы айда өзіңе ұнаған бір істі есіңе түсір. Жоғарыдағы үш жұптың қайсысы сол жерде көрінді? Саған сол жолмен жұмыс істеу оңай, осы аптада тағы қолданып көр.', 'Вспомни дело, которое понравилось тебе за последний месяц. Какая из трёх пар там проявилась? С ней тебе легче всего, примени её и на этой неделе.', 'Think of something you enjoyed doing last month. Which of the three pairs showed there? That pair is your easiest way to work. Use it on purpose in one task this week.') },
    { kind: 'combos', start: true, heading: n('Тағы екі жұп', 'Ещё две пары', 'Two more pairs'), items: [pair(1, 4), pair(1, 5)].filter(Boolean) },
    { kind: 'combos', heading: n('Күшті талантың мен әлсіз талантың қатар келгенде', 'Когда сильный талант встречается со слабым', 'When a strong talent meets a weak one'), items: [against(1, 1), against(2, 2), against(3, 3)] },
  ].filter(block => block.kind !== 'combos' || block.items.length);
}
