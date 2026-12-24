// BAĞYT · the written result of the additional tests, built from the texts that already live in tests/*.js.
import { getLang } from '../i18n.js?v=79';
import { TALENTS, DOMAINS, careersFor } from '../tests/qabilet.js?v=79';
import { notes } from '../consultation-notes.js?v=57';

const LANGS = ['kk', 'ru', 'en'];
/** Text in the current language from [kk, ru, en] or {kk, ru, en}. */
export const say = value => Array.isArray(value) ? value[LANGS.indexOf(getLang())] ?? value[0]
  : value && typeof value === 'object' ? value[getLang()] ?? value.kk ?? '' : String(value ?? '');
const L = (kk, ru, en) => [kk, ru, en];
const valid = value => Number.isFinite(value) && value >= 0 && value <= 100;
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
const unique = items => [...new Map(items.map(item => [item.toLowerCase(), item])).values()];
const jobs = value => unique(say(value).split(', ').map(item => capital(item.trim().replace(/\.$/, ''))).filter(Boolean)).join(', ');

const U = {
  summary: L('Қысқаша қорытынды', 'Главное', 'In short'),
  scores: L('Барлық көрсеткішің', 'Все показатели', 'All your scores'),
  you: L('Сенде қалай көрінеді', 'Как это проявляется у тебя', 'How it shows in you'),
  strengths: L('Күшті жақтарың', 'Сильные стороны', 'Strengths'),
  grow: L('Неге көңіл бөлесің', 'Над чем поработать', 'What to work on'),
  jobs: L('Осы қырың керек кәсіптер', 'Где это нужно', 'Careers that use it'),
  middle: L('Ортаңғы көрсеткіштерің', 'Средние показатели', 'Your middle scores'),
  lowest: L('Ең төмен көрсеткішің', 'Самый низкий показатель', 'Your lowest score'),
  together: L('Нәтижені бірге оқысақ', 'Если прочитать результат целиком', 'Reading the result as a whole'),
  ask: L('Өзіңе қоятын сұрақ', 'Вопрос себе', 'A question for yourself'),
};

/** How far the student's answers separate the scales. */
function shape(rows) {
  if (rows.length < 2) return '';
  const [first, second] = rows, last = rows.at(-1);
  const average = rows.reduce((sum, row) => sum + row.score, 0) / rows.length;
  const spread = first.score - last.score;
  const n = (...parts) => say(L(...parts));
  if (spread < 8) return n('Барлық шкалаң бір деңгейде. Бұл тест әзірге бір бағытты бөліп көрсете алмайды, сондықтан қорытындыны басқа тесттерден ізде.', 'Все шкалы на одном уровне. Этот тест пока не выделяет одно направление, поэтому вывод ищи в других тестах.', 'All your scales are level. This test does not single out one direction yet, so look to your other tests.');
  const lead = first.score - second.score <= 6
    ? n(`«${first.name}» (${first.score}) пен «${second.name}» (${second.score}) қатар тұр, сондықтан екеуін де негізгі деп оқы.`, `«${first.name}» (${first.score}) и «${second.name}» (${second.score}) стоят рядом, поэтому читай оба как главные.`, `“${first.name}” (${first.score}) and “${second.name}” (${second.score}) are side by side, so read both as main results.`)
    : n(`«${first.name}» (${first.score}) анық алда, келесі көрсеткіштен айырмасы ${first.score - second.score} ұпай.`, `«${first.name}» (${first.score}) заметно впереди, отрыв от следующего показателя: ${first.score - second.score}.`, `“${first.name}” (${first.score}) is clearly ahead, ${first.score - second.score} points above the next score.`);
  const range = n(`Ең жоғары мен ең төмен көрсеткіштің арасы ${spread} ұпай, өз орташаң ${Math.round(average)}.`, `Между самым высоким и самым низким показателем ${spread} баллов, твоё среднее ${Math.round(average)}.`, `Your highest and lowest scores are ${spread} points apart; your average is ${Math.round(average)}.`);
  const tone = average >= 80 ? n('Сен сұрақтардың көбіне жоғары баға қойғансың. Сондықтан ұпайдың өзінен гөрі шкалалардың ретіне қара.', 'Ты почти везде ставил высокие оценки. Поэтому смотри на порядок шкал, а не на сами баллы.', 'You rated most items high, so look at the order of the scales more than the scores.')
    : average <= 30 ? n('Сен өзіңді қатаң бағалағансың. Төмен ұпай қабілетің жоқ дегенді білдірмейді, шкалалардың ретіне қара.', 'Ты оценивал себя строго. Низкий балл не означает отсутствия способностей, смотри на порядок шкал.', 'You rated yourself strictly. Low scores do not mean a lack of ability; look at the order of the scales.') : '';
  return [lead, range, tone].filter(Boolean).join(' ');
}

function rowsOf(pct, types, nameOf = type => say(type.short || type.name)) {
  return Object.entries(pct || {}).filter(([key, score]) => types && Object.hasOwn(types, key) && valid(score))
    .map(([key, score]) => ({ key, score, name: nameOf(types[key]), type: types[key] })).sort((a, b) => b.score - a.score);
}
const metrics = rows => ({ heading: say(U.scores), metrics: rows.map(({ key, name, score }) => ({ key, name, score })) });
const together = (lines, skip) => skip || !lines?.length ? null : { heading: say(U.together), paras: lines.map(say) };
const ask = key => getLang() === 'kk' && notes[key]?.[2] ? { heading: say(U.ask), text: notes[key][2] } : null;
const join = (...parts) => parts.filter(Boolean).join(' ');
const items = (list, count = 99) => (list || []).slice(0, count).map(say);

function profileTest(key, result, resources, options) {
  const profile = resources.DEFS[key]?.profile;
  const rows = rowsOf(result.pct, profile?.types);
  if (!rows.length) return [];
  const count = options.brief ? 1 : rows.length > 5 ? 3 : 2;
  const level = (row, name) => say(row.type.lv?.[name || (row.score >= 67 ? 'high' : row.score >= 34 ? 'mid' : 'low')]);
  const main = rows.slice(0, count), rest = rows.slice(count, -1), last = rows.at(-1);
  return [
    { heading: say(U.summary), text: shape(rows) }, metrics(rows),
    ...main.flatMap((row, index) => [
      { heading: `${index + 1}. ${row.name} · ${row.score}`, paras: [say(row.type.about), ...items(row.type.long), level(row)].filter(Boolean) },
      row.type.plus && { heading: say(U.strengths), list: items(row.type.plus) },
      row.type.grow && { heading: say(U.grow), list: items(row.type.grow) },
      (row.type.careers || row.type.fields) && { heading: say(U.jobs), text: jobs(row.type.careers || row.type.fields) },
    ]),
    rest.length && { heading: say(U.middle), list: rest.map(row => `${row.name} (${row.score}). ${join(say(row.type.about), level(row))}`) },
    rows.length > count && { heading: `${say(U.lowest)}: ${last.name} · ${last.score}`, text: join(say(last.type.about), level(last), say(last.type.grow?.[0]) && `${say(L('Байқап көр', 'Попробуй', 'Try this'))}: ${say(last.type.grow[0])}.`) },
    together(profile.portrait?.(result, options.name), options.brief), ask(key),
  ];
}

function klimovTest(key, result, resources, options) {
  const rows = rowsOf(result.pct, resources.KTYPES, type => say(type.name));
  if (!rows.length) return [];
  const level = row => say(resources.K_LEVEL_TEXT[resources.K_LEVEL(result.count?.[row.key] ?? row.score * 0.16)]);
  return [
    { heading: say(U.summary), text: shape(rows) }, metrics(rows),
    ...rows.slice(0, 2).flatMap((row, index) => [
      { heading: `${index + 1}. ${row.name} · ${row.score}`, paras: [say(row.type.about), level(row)] },
      { heading: say(L('Керек қасиеттер', 'Нужные качества', 'Qualities it needs')), list: items(row.type.qualities) },
      { heading: say(U.jobs), text: jobs(row.type.fields) },
    ]),
    { heading: say(L('Қалған бағыттар', 'Остальные направления', 'Other fields')), list: rows.slice(2).map(row => `${row.name} (${row.score}). ${say(row.type.about)} ${level(row)}`) },
    together(resources.kPortrait(result, options.name)), ask(key),
  ];
}

function talentTest(key, result, resources, options) {
  const ranked = (result.rank || []).filter(id => TALENTS[id]);
  if (!ranked.length) return [];
  const pct = result.pct || {}, best = ranked.slice(0, 5);
  // The combined report describes three talents in full and lists the rest of the top ten.
  const shown = options.brief ? 3 : 5, top = ranked.slice(0, shown), next = ranked.slice(shown, 10);
  const domains = Object.entries(DOMAINS).map(([id, domain]) => {
    const own = ranked.filter(talent => TALENTS[talent].dom === id);
    return { key: id, name: say(domain.name), about: say(domain.about), score: Math.round(own.reduce((sum, talent) => sum + (pct[talent] || 0), 0) / own.length) };
  }).sort((a, b) => b.score - a.score);
  return [
    { heading: say(U.summary), text: say(L(`Ең жиі таңдаған бес талантың: ${best.map(id => say(TALENTS[id].short)).join(', ')}. Төрт саланың ішінде «${domains[0].name}» жоғары шықты. ${domains[0].about}`,
      `Пять талантов, которые ты выбирал чаще всего: ${best.map(id => say(TALENTS[id].short)).join(', ')}. Из четырёх областей выше всего «${domains[0].name}». ${domains[0].about}`,
      `The five talents you chose most: ${best.map(id => say(TALENTS[id].short)).join(', ')}. Of the four domains, “${domains[0].name}” is highest. ${domains[0].about}`)) },
    { heading: say(L('Төрт сала', 'Четыре области', 'Four domains')), metrics: domains.map(({ key: id, name, score }) => ({ key: id, name, score })) },
    ...top.flatMap((id, index) => [
      { heading: `${index + 1}. ${say(TALENTS[id].name)}`, paras: [say(TALENTS[id].tag), ...items(TALENTS[id].long)] },
      { heading: say(U.strengths), text: items(TALENTS[id].plus).join(', ') + '.' },
      { heading: say(U.grow), list: [...items(TALENTS[id].blind, 2), ...items(TALENTS[id].tips, 3)] },
    ]),
    { heading: say(L(`${shown + 1}–10-орындағы таланттар`, `Таланты с ${shown + 1} по 10 место`, `Talents ranked ${shown + 1}–10`)), list: next.map(id => `${say(TALENTS[id].short)}. ${say(TALENTS[id].tag)}`) },
    { heading: say(U.jobs), text: careersFor(result).slice(0, 10).map(career => say(career.name)).join(', ') },
    Number.isFinite(result.answered) && result.answered < 163 && { heading: say(L('Жауап саны', 'Количество ответов', 'Number of answers')), text: say(L(`204 сұрақтың ${result.answered} жауабы тіркелген. Уақыт жетпеген сұрақ көп болғандықтан, реті шамамен алынды.`, `Из 204 вопросов есть ответ на ${result.answered}. Пропусков много, поэтому порядок приблизительный.`, `${result.answered} of 204 items were answered. With this many skipped, the order is approximate.`)) },
    ask(key),
  ];
}

const BUILDERS = { klimov: klimovTest, qabilet: talentTest };

/** Blocks of the written result. */
export function testBlocks(key, result, resources, options = {}) {
  if (!result || key === 'anketa') return [];
  return (BUILDERS[key] || profileTest)(key, result, resources, { name: '', ...options }).filter(block =>
    block && (block.text || block.paras?.length || block.list?.length || block.metrics?.length));
}
