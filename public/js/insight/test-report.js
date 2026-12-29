// BAĞYT · the result of one test as a list of blocks: figure, psychological portrait, strengths and a short summary.
import { ABOUT } from '../tests/about-tests.js?v=89';
import { hasEmblem } from '../emblems.js?v=78';
import { say, testBlocks } from './test-sections.js?v=90';
import { PERSONALITY_LEVELS } from './portrait-texts.js?v=81';
import { talentSection } from './talent-report.js?v=197';
import { hexagon, ninePoints, wheel, columns, RIASEC_COLORS } from './figures.js?v=78';

const n = (...parts) => say(parts);
const valid = value => Number.isFinite(value) && value >= 0 && value <= 100;
const FLAT = 8;

const T = {
  portrait: ['Психологиялық портретің', 'Твой психологический портрет', 'Your psychological portrait'],
  day: ['Күнде байқалатыны', 'Что видно каждый день', 'What shows every day'],
  good: ['Мықты жақтарың', 'Сильные стороны', 'Your strengths'],
  care: ['Қиын тиетіні', 'Что даётся трудно', 'What is harder'],
  study: ['Қалай оқыған дұрыс', 'Как тебе лучше учиться', 'How to study'],
  fits: ['Саған жағатын жұмыс', 'Какая работа понравится', 'Work you would enjoy'],
  hard: ['Қиын тиетін жұмыс', 'Какая работа будет тяжёлой', 'Work that would be hard'],
  short: ['Қысқаша қорытынды', 'Короткий вывод', 'In short'],
};
const t = key => say(T[key]);
const two = (good, care) => ({ kind: 'two', left: { heading: t('good'), items: good }, right: { heading: t('care'), items: care } });
/** The summary at the end of a test: [title, text, tone]. */
const inShort = items => ({ kind: 'tiles', heading: t('short'), columns: items.filter(item => item?.[1]).length > 2 ? 3 : 2, items: items.filter(item => item?.[1]).map(([title, text, tone]) => ({ title, text, tone })) });
const sentences = items => items.map(item => item.replace(/[.!]?$/, '.')).join(' ');
/** Marks the first sentence of a text, so that the main thought is seen at once. */
export const marked = text => text.includes('==') ? text : text.replace(/^(.+?[.!?])(?=\s|$)/s, '==$1==');
const CHAPTER = [
  ['Мектепте және достарыңмен', 'В школе и с друзьями', 'At school and with friends'], ['Қиын кезде', 'Когда трудно', 'When it gets hard'],
  ['Болашақ жұмысыңда', 'В будущей работе', 'In your future work'],
];
/** The portrait: a few opening paragraphs, then chapters with a side title. English has no long texts yet. */
const portrait = (paras, parts = []) => ({ kind: 'portrait', heading: t('portrait'), paras, parts: parts.filter(part => part && part.text?.length) });
const chapters = texts => (texts || []).map((text, index) => ({ title: say(CHAPTER[index]), text }));
const dayPart = items => items?.length ? { title: t('day'), text: sentences(items) } : null;
const flatNote = () => ({ kind: 'note', heading: n('Жауаптарың бір-біріне өте жақын', 'Ответы очень близки друг к другу', 'Your answers are very close'),
  text: n('Барлық сұраққа шамамен бірдей жауап бергенсің, сондықтан бұл тест бір жағын анық бөліп көрсете алмады. Төмендегіні болжам деп оқы, ал негізгі қорытындыны басқа тесттермен бірге жаса.', 'Ты отвечал на все вопросы почти одинаково, поэтому тест не смог чётко выделить одну сторону. Читай описание ниже как предположение и смотри на остальные тесты.', 'You answered almost everything the same way, so this test could not single out one side. Read the text below as a guess and look at the other tests.') });

// The database returns the keys in its own order, so equal scores follow the order of the names, as in the test itself.
function rowsOf(pct, names, colorOf = () => null) {
  const order = Object.keys(names);
  return Object.entries(pct || {}).filter(([key, score]) => names[key] && valid(score))
    .map(([key, score]) => ({ key, score, name: names[key], color: colorOf(key) })).sort((a, b) => b.score - a.score || order.indexOf(a.key) - order.indexOf(b.key));
}

function types16({ result, plain }) {
  const { code, pct } = result, item = plain.types16[code], name = plain.names.types16[code];
  if (!item) return null;
  const axes = ['EI', 'SN', 'TF', 'JP'].filter(axis => valid(pct?.[axis]));
  const close = axes.filter(axis => Math.abs(pct[axis] - 50) <= 5);
  const other = code.split('').map((letter, index) => close.includes(['EI', 'SN', 'TF', 'JP'][index]) ? ['EI', 'SN', 'TF', 'JP'][index].replace(letter, '') : letter).join('');
  return { title: `${code} · ${name[0]}`, subtitle: n(`${name[1]}. Интернетте бұл тип ${name[2]} деп аталады.`, `${name[1]}. В интернете этот тип называют ${name[2]}.`, name[1]), code, short: `${code}, ${name[0]}: ${name[1].toLowerCase()}`, blocks: [
    { kind: 'sliders', heading: n('Төрт әріп нені айтады', 'О чём говорят четыре буквы', 'What the four letters say'), rows: axes.map((axis, index) => ({ left: `${axis[0]} · ${plain.letters[axis[0]][0]}`, right: `${axis[1]} · ${plain.letters[axis[1]][0]}`, value: 100 - pct[axis], text: plain.letters[code[index]]?.[1] })),
      note: other !== code && plain.types16[other] ? n(`Кей жерде екі жағың тең шықты, сондықтан ${other} («${plain.names.types16[other][0]}») сипаттамасы да саған ұқсауы мүмкін.`, `Где-то обе стороны почти равны, поэтому на тебя может быть похоже и описание ${other} («${plain.names.types16[other][0]}»).`, `Some sides are nearly equal, so ${other} may fit you too.`)
        : n('Нүкте ортаға жақын болса, екі жағың да бар деген сөз.', 'Если точка близко к середине, в тебе есть обе стороны.', 'A dot near the middle means you have both sides.') },
    portrait([item.who.slice(0, 2).map((text, at) => at ? text : marked(text)).join(' '), ...item.who.slice(2)], [...chapters(plain.stories?.types16[code]), dayPart(item.day)]),
    two(item.good, item.care),
    inShort([[t('study'), item.study], [t('fits'), item.fits, 'good'], [t('hard'), item.hard, 'care']]),
  ] };
}

function riasec({ result, plain }) {
  const rows = rowsOf(result.pct, plain.names.riasec, key => RIASEC_COLORS[key]);
  if (rows.length < 6) return null;
  const [a, b] = rows, first = plain.riasec[a.key], second = plain.riasec[b.key], last = plain.riasec[rows[5].key], flat = a.score - rows[5].score < FLAT, stories = plain.stories?.riasec;
  const code = rows.slice(0, 3).map(row => row.key).join('');
  return { title: `${a.name} + ${b.name.toLowerCase()}`, subtitle: n(`Қызығушылық кодың: ${code}`, `Твой код интересов: ${code}`, `Your interest code: ${code}`), short: `${a.name}, ${b.name.toLowerCase()} (${code})`, blocks: [
    flat && flatNote(),
    { kind: 'figure', figure: hexagon(rows), rows, note: n('Боялған жер қай бұрышқа созылса, сол іс саған қызық. Сан 100-ге жақындаған сайын қызығуың күшті.', 'Закрашенная фигура тянется к тому, что тебе интересно. Чем ближе число к 100, тем сильнее интерес.', 'The filled shape stretches towards what interests you. The closer to 100, the stronger the interest.') },
    portrait([marked(first.who.join(' ')), n('Екінші жағың', 'Вторая твоя сторона', 'Your second side') + ` — ${b.name.toLowerCase()}. ` + second.who[0]],
      [...chapters(stories?.[a.key]), dayPart(first.day), stories && { title: n(`Екінші жағың: ${b.name.toLowerCase()}`, `Вторая сторона: ${b.name.toLowerCase()}`, ''), text: [stories[b.key][0], stories[b.key][2]].join(' ') }]),
    two([...first.good.slice(0, 3), ...second.good.slice(0, 2)], [...first.care, ...second.care.slice(0, 1)]),
    inShort([[t('study'), first.study], [t('fits'), `${a.name}: ${lower(first.fits)} ${b.name}: ${lower(second.fits)}`, 'good'], [n('Онша қызық емесі', 'Что менее интересно', 'Less interesting'), last.low, 'care']]),
  ] };
}

function enneagram({ result, plain }) {
  const rows = rowsOf(result.pct, plain.names.enneagram);
  if (rows.length < 9) return null;
  const [a] = rows, item = plain.enneagram[a.key], wing = plain.enneagram[result.wing] ? result.wing : rows[1].key, beside = plain.enneagram[wing];
  return { title: `${a.key} · ${a.name}`, subtitle: item.wants, short: `${a.key}, ${a.name.toLowerCase()}`, blocks: [
    a.score - rows[8].score < FLAT && flatNote(),
    { kind: 'figure', figure: ninePoints(rows, wing), rows: rows.map(row => ({ ...row, name: `${row.key} · ${row.name}` })), note: n('Үлкен нүкте — саған ең жақын түр. Қызғылт нүкте — оның қасындағы көршісі, ол да мінезіңе әсер етеді.', 'Большая точка — самый близкий тебе тип. Розовая — его сосед, он тоже влияет на характер.', 'The large point is your closest type. The pink one is its neighbour, which also shapes your character.') },
    portrait([marked(item.who.slice(0, 2).join(' ')), ...item.who.slice(2)], [...chapters(plain.stories?.enneagram[a.key]),
      { title: n('Не қалайсың, неден қашасың', 'Чего хочешь и чего избегаешь', 'What you want and avoid'), text: [item.wants, item.fears].filter(Boolean).join(' ') },
      { title: n(`Көрші түрің: ${plain.names.enneagram[wing].toLowerCase()}`, `Соседний тип: ${plain.names.enneagram[wing].toLowerCase()}`, `Neighbour: ${plain.names.enneagram[wing]}`), text: beside.who[0] }]),
    two(item.good, item.care),
    inShort([[n('Осыны байқап көр', 'Попробуй вот что', 'Try this'), item.tip], [t('fits'), item.fits, 'good']]),
  ] };
}

function gardner({ result, plain, resources }) {
  const rows = rowsOf(result.pct, plain.names.gardner, key => resources.INTEL[key].color);
  if (rows.length < 9) return null;
  const top = rows.slice(0, 3), text = key => plain.gardner[key];
  return { title: top.map((row, index) => index ? row.name.toLowerCase() : row.name).join(' + '), subtitle: n('Сенің ең күшті үш қабілетің', 'Три твои самые сильные способности', 'Your three strongest abilities'), short: top.map(row => row.name.toLowerCase()).join(', '), blocks: [
    rows[0].score - rows[8].score < FLAT && flatNote(),
    { kind: 'figure', figure: wheel(rows, Object.keys(plain.names.gardner)), rows, note: n('Қай жапырақ ұзын болса, сол қабілет саған жақын.', 'Чем длиннее лепесток, тем ближе тебе эта способность.', 'The longer the petal, the closer that ability is to you.') },
    portrait([marked(text(top[0].key).who)], top.map((row, index) => ({ title: `${row.name} · ${row.score}`, color: row.color, text: [index ? text(row.key).who : '', plain.stories?.gardner[row.key], sentences(text(row.key).day)].filter(Boolean).join(' ') }))),
    inShort(top.map(row => [`${t('study')}: ${row.name.toLowerCase()}`, text(row.key).study])),
    { kind: 'tiles', columns: 2, items: [{ title: n('Қайда керек болады', 'Где пригодится', 'Where it helps'), tone: 'good', text: top.map(row => capital(text(row.key).fits)).join('. ') + '.' }, { title: n(`Әзірге әлсіздеуі: ${rows[8].name.toLowerCase()}`, `Пока слабее: ${rows[8].name.toLowerCase()}`, `Weaker for now: ${rows[8].name}`), tone: 'care', text: text(rows[8].key).low }] },
  ] };
}

const FIVE = { extraversion: '#e08a2a', agreeableness: '#d9577f', conscientiousness: '#3b7dd8', stability: '#2fa77a', imagination: '#8a5bd6' };
// What each level is good for and what it costs: [high: strength, cost], [low: strength, cost].
const FIVE_SIDES = {
  extraversion: [[['Жаңа адаммен оңай сөйлесесің', 'Легко говоришь с новыми людьми', 'You talk to new people easily'], ['Ұзақ жалғыз отырсаң, тез жалығасың', 'Долго быть в одиночестве скучно', 'Long hours alone bore you']],
    [['Асықпай ойланып, жақсы тыңдайсың', 'Думаешь не спеша и хорошо слушаешь', 'You think calmly and listen well'], ['Ойыңды айтпай қалуың мүмкін', 'Можешь промолчать, когда есть что сказать', 'You may stay silent when you have a point']]],
  agreeableness: [[['Адамның жағдайын түсінесің', 'Понимаешь, каково другому', 'You understand how others feel'], ['«Жоқ» деп айту қиын', 'Трудно говорить «нет»', 'Saying no is hard']],
    [['Шыныңды тура айтасың', 'Говоришь правду прямо', 'You speak honestly'], ['Сөзің кейде қатты естіледі', 'Слова иногда звучат жёстко', 'Your words may sound harsh']]],
  conscientiousness: [[['Айтқан ісіңді уақытында бітіресің', 'Делаешь обещанное в срок', 'You finish on time'], ['Жоспар бұзылса, мазаң кетеді', 'Сорванный план выбивает из колеи', 'Broken plans upset you']],
    [['Өзгеріске тез үйренесің', 'Быстро привыкаешь к переменам', 'You adapt quickly'], ['Мерзім ұмытылып қалады', 'Сроки забываются', 'You lose track of deadlines']]],
  stability: [[['Қысымда да анық ойлайсың', 'Ясно думаешь под давлением', 'You think clearly under pressure'], ['Басқаның уайымын байқамай қалуың мүмкін', 'Можешь не заметить чужой тревоги', 'You may miss the worry of others']],
    [['Қауіпті ерте сезесің', 'Рано чувствуешь риск', 'You sense risks early'], ['Сынды көпке дейін ойлап жүресің', 'Долго думаешь о критике', 'Criticism stays with you']]],
  imagination: [[['Күтпеген шешім табасың', 'Находишь неожиданные решения', 'You find unexpected solutions'], ['Идеяң көп, бітпегені де көп', 'Идей много, незаконченного тоже', 'Many ideas, many unfinished ones']],
    [['Іске нақты кірісесің', 'Берёшься за дело конкретно', 'You are practical'], ['Мысалсыз теория жалықтырады', 'Теория без примеров утомляет', 'Theory without examples tires you']]],
};
function personality({ result, plain }) {
  const rows = rowsOf(result.pct, plain.names.personality, key => FIVE[key]);
  if (rows.length < 5) return null;
  const word = row => row.score >= 62 ? 'high' : row.score <= 42 ? 'low' : 'mid', last = rows.at(-1);
  const label = { high: n('айқын', 'выражено ярко', 'strong'), mid: n('орташа', 'средне', 'medium'), low: n('төмендеу', 'ниже среднего', 'low') };
  const level = row => say(PERSONALITY_LEVELS[row.key][word(row)]), far = [...rows].sort((a, b) => Math.abs(b.score - 52) - Math.abs(a.score - 52));
  // A trait near the middle is neither a strength nor a weakness; two are always shown.
  const clear = far.filter((row, index) => index < 2 || word(row) !== 'mid');
  const side = (row, at) => say(FIVE_SIDES[row.key][row.score >= 52 ? 0 : 1][at]);
  return { title: `${rows[0].name} + ${rows[1].name.toLowerCase()}`, subtitle: n('Мінезіңде ең анық көрінген екі қасиет', 'Две черты, которые видны ярче всего', 'Your two clearest traits'), short: `${rows[0].name}, ${rows[1].name.toLowerCase()}`, blocks: [
    { kind: 'figure', figure: columns(Object.keys(FIVE).map(key => rows.find(row => row.key === key))), rows, note: n('Аз не көп болғаны жаман емес. Әр қасиеттің өз пайдасы бар. Санды досыңның санымен салыстырма: ол тек өз жауабыңнан шықты.', 'Мало или много — не плохо, у каждой черты своя польза. Не сравнивай число с числом друга: оно посчитано только по твоим ответам.', 'Low or high is not bad. Do not compare your numbers with a friend’s.') },
    portrait([marked(level(rows[0]))], rows.map((row, index) => ({ title: `${row.name}: ${label[word(row)]}`, color: row.color, text: [index ? level(row) : '', plain.stories?.personality[row.key][word(row)]].filter(Boolean).join(' ') }))),
    two(clear.slice(0, 4).map(row => side(row, 0)), clear.slice(0, 3).map(row => side(row, 1))),
    { kind: 'note', heading: t('short'), text: n(`Ең мықты екі қасиетің: ${rows[0].name.toLowerCase()} және ${rows[1].name.toLowerCase()}. Мамандық таңдағанда осы екеуі күнде керек болатын жерді қара. Ең төмен шыққаны — ${last.name.toLowerCase()} (${last.score}). Бұл «жаман» деген сөз емес, тек осы қасиет көп керек болатын жұмыс саған қиындау тиеді.`,
      `Две черты, на которые можно опереться: ${rows[0].name.toLowerCase()} и ${rows[1].name.toLowerCase()}. Выбирая профессию, смотри, где они нужны каждый день. Ниже всего ${last.name.toLowerCase()} (${last.score}). Это не «плохо», просто на такую работу уйдёт больше сил.`,
      `Rely on ${rows[0].name.toLowerCase()} and ${rows[1].name.toLowerCase()}: look for work that needs them daily. The lowest is ${last.name.toLowerCase()} (${last.score}); such work simply takes more effort.`) },
  ] };
}

const lower = text => text.charAt(0).toLowerCase() + text.slice(1);
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
/** The other tests keep their written result and get the same look. */
function written({ key, result, resources, name, brief }) {
  const blocks = testBlocks(key, result, resources, { name, brief });
  if (!blocks.length) return null;
  const metrics = blocks.find(block => block.metrics), rows = metrics?.metrics.map(row => ({ ...row, name: row.caption || row.name })) || [];
  const lead = [...rows].sort((a, b) => b.score - a.score).slice(0, 2).map(row => row.name.replace(/^.+? · /, ''));
  return { title: lead.join(' + '), subtitle: n('Ең жоғары шыққан екі қасиетің', 'Две самые высокие стороны', 'Your two highest sides'), short: lead.join(', ').toLowerCase(), blocks: [
    metrics && { kind: 'bars', heading: metrics.heading, rows },
    ...blocks.filter(block => block !== metrics).map((block, index) => block.list ? { kind: 'list', heading: block.heading, items: block.list }
      : { kind: index === 1 ? 'portrait' : 'text', heading: block.heading, paras: (block.paras || [block.text]).map((text, at) => at ? text : marked(text)) }),
  ] };
}

const BUILDERS = { types16, riasec, enneagram, gardner, personality, qabilet: talentSection };
/** { id, name, title, subtitle, color, dark, soft, scene, blocks } or null when the result has no scores. */
export function testSection(key, result, resources, plain, { name = '', testName, brief = false }) {
  const built = result && (BUILDERS[key] || written)({ key, result, resources, plain, name, brief });
  if (!built) return null;
  const { color, dark, soft, what, finds } = ABOUT[key];
  return { id: key, kicker: testName, color, dark, soft, emblem: hasEmblem(key) ? key : 'whole', about: `${say(what).match(/^.+?[.!?](?=\s|$)/s)?.[0] || say(what)} ${say(finds)}`, talk: { heading: n('Енді өзің жаз', 'Теперь твои мысли', 'Now your own words'), questions: [n('Осының қайсысы дәл мен туралы?', 'Что здесь точно про меня?', 'What here is exactly me?'), n('Қайсысымен келіспеймін?', 'Что здесь не про меня?', 'What do I disagree with?'), n('Профориентологтың пікірі', 'Мнение профориентолога', 'What my counsellor thinks')] }, ...built, blocks: built.blocks.filter(Boolean) };
}
