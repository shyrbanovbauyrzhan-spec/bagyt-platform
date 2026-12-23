// BAĞYT · the illustrated result of one test as a list of blocks: its own colour, picture, figure and portrait.
import { ABOUT } from '../tests/about-tests.js?v=68';
import { coverOf } from '../test-stories.js?v=39';
import { say, testBlocks } from './test-sections.js?v=68';
import { PERSONALITY_LEVELS } from './portrait-texts.js?v=68';
import { hexagon, ninePoints, wheel, columns, RIASEC_COLORS } from './figures.js?v=68';

const n = (...parts) => say(parts);
const CHARACTER = { INTJ: 'Eagle', INTP: 'Owl', ENTJ: 'Leopard', ENTP: 'Fox', INFJ: 'Unicorn', INFP: 'Saiga', ENFJ: 'Horse', ENFP: 'Dragon',
  ISTJ: 'Argali', ISFJ: 'Panda', ESTJ: 'Wolf', ESFJ: 'Penguin', ISTP: 'Jerboa', ISFP: 'Kulan', ESTP: 'Lion', ESFP: 'Dolphin' };
export const characterOf = code => CHARACTER[code];
const valid = value => Number.isFinite(value) && value >= 0 && value <= 100;
const FLAT = 8;

const T = {
  who: ['Бұл қандай адам?', 'Что это за человек?', 'What is this person like?'],
  day: ['Күнде осыдан байқалады', 'Это заметно каждый день', 'You can see it every day'],
  good: ['Мықты жерің', 'В чём твоя сила', 'Your strengths'],
  care: ['Қиын тиетіні', 'Что даётся трудно', 'What is harder'],
  study: ['Қалай оқыған дұрыс', 'Как тебе лучше учиться', 'How to study'],
  fits: ['Саған жағатын жұмыс', 'Какая работа понравится', 'Work you would enjoy'],
  hard: ['Қиын тиетін жұмыс', 'Какая работа будет тяжёлой', 'Work that would be hard'],
  about: ['Бұл қандай тест?', 'Что это за тест?', 'What is this test?'],
  score: ['Сан нені білдіреді', 'Что значит число', 'What the number means'],
};
const t = key => say(T[key]);
const two = (good, care) => ({ kind: 'two', left: { heading: t('good'), items: good }, right: { heading: t('care'), items: care } });
const work = item => ({ kind: 'tiles', columns: item.hard ? 2 : 1, items: [{ title: t('fits'), text: item.fits, tone: 'good' }, item.hard && { title: t('hard'), text: item.hard, tone: 'care' }].filter(Boolean) });
const day = items => items?.length ? { kind: 'tiles', heading: t('day'), columns: 2, items: items.map((text, index) => ({ badge: String(index + 1), text })) } : null;
/** Marks the first sentence of a text, so that the main thought is seen at once. */
export const marked = text => text.includes('==') ? text : text.replace(/^(.+?[.!?])(?=\s|$)/s, '==$1==');
const lead = ([first, ...rest]) => [marked(first), ...rest];
const STORY = [
  ['Мектепте және достарыңмен', 'В школе и с друзьями', 'At school and with friends'], ['Қиын кезде', 'Когда трудно', 'When it gets hard'],
  ['Болашақ жұмысыңда', 'В будущей работе', 'In your future work'],
];
/** Running text in short chapters. English has no such texts yet, so the block is left out there. */
const story = (texts, heading = n('Толығырақ айтсақ', 'Расскажем подробнее', 'In more detail')) => texts && { kind: 'story', heading, parts: texts.map((text, index) => ({ title: say(STORY[index]), text })) };
const flatNote = () => ({ kind: 'note', heading: n('Жауаптарың бір-біріне өте жақын', 'Ответы очень близки друг к другу', 'Your answers are very close'),
  text: n('Барлық сұраққа шамамен бірдей жауап бергенсің, сондықтан бұл тест бір жағын анық бөліп көрсете алмады. Төмендегіні болжам деп оқы, ал негізгі қорытындыны басқа тесттермен бірге жаса.', 'Ты отвечал на все вопросы почти одинаково, поэтому тест не смог чётко выделить одну сторону. Читай описание ниже как предположение и смотри на остальные тесты.', 'You answered almost everything the same way, so this test could not single out one side. Read the text below as a guess and look at the other tests.') });

export function aboutBlock(key) {
  const about = ABOUT[key];
  return { kind: 'about', heading: t('about'), scene: coverOf(key), items: [
    [['Қайдан шыққан', 'Откуда он', 'Where it comes from'], about.what], [['Нені көрсетеді', 'Что показывает', 'What it shows'], about.finds],
    [['Саған не береді', 'Что даст тебе', 'What you gain'], about.helps], [['Есіңде болсын', 'Помни', 'Keep in mind'], about.limit],
  ].map(([title, text]) => ({ title: say(title), text: say(text) })) };
}

function rowsOf(pct, names, colorOf = () => null) {
  return Object.entries(pct || {}).filter(([key, score]) => names[key] && valid(score))
    .map(([key, score]) => ({ key, score, name: names[key], color: colorOf(key) })).sort((a, b) => b.score - a.score);
}

function types16({ result, plain }) {
  const { code, pct } = result, item = plain.types16[code], name = plain.names.types16[code];
  if (!item) return null;
  const axes = ['EI', 'SN', 'TF', 'JP'].filter(axis => valid(pct?.[axis]));
  const close = axes.filter(axis => Math.abs(pct[axis] - 50) <= 5);
  const other = code.split('').map((letter, index) => close.includes(['EI', 'SN', 'TF', 'JP'][index]) ? ['EI', 'SN', 'TF', 'JP'][index].replace(letter, '') : letter).join('');
  return { title: `${code} · ${name[0]}`, subtitle: name[1], scene: CHARACTER[code], short: `${name[0]} (${code}). ${name[1]}`, lead: item.who[0], blocks: [
    { kind: 'portrait', heading: t('who'), paras: lead(item.who) },
    story(plain.stories?.types16[code]),
    { kind: 'tiles', heading: n('Төрт әріп нені айтады', 'О чём говорят четыре буквы', 'What the four letters say'), columns: 2, items: code.split('').map(letter => ({ badge: letter, title: plain.letters[letter][0], text: plain.letters[letter][1] })) },
    { kind: 'sliders', heading: n('Қай жағың басым', 'Какая сторона сильнее', 'Which side is stronger'), rows: axes.map(axis => ({ left: plain.letters[axis[0]][0], right: plain.letters[axis[1]][0], value: 100 - pct[axis] })),
      note: n('Нүкте ортаға жақын болса, екі жағың да бар деген сөз.', 'Если точка близко к середине, в тебе есть обе стороны.', 'A dot near the middle means you have both sides.') },
    other !== code && plain.types16[other] && { kind: 'note', heading: n(`${other} типіне де ұқсайсың`, `Ты похож и на тип ${other}`, `You also resemble ${other}`), text: n(`«${plain.names.types16[other][0]}: ${plain.names.types16[other][1].toLowerCase()}» сипаттамасы да саған жақын болуы мүмкін: `, `Тебе может подойти и описание «${plain.names.types16[other][0]}: ${plain.names.types16[other][1].toLowerCase()}». `, `“${plain.names.types16[other].join(': ')}” may fit you too. `) + plain.types16[other].who[0] },
    day(item.day), two(item.good, item.care),
    { kind: 'note', heading: t('study'), text: item.study }, work(item),
  ] };
}

function riasec({ result, plain }) {
  const rows = rowsOf(result.pct, plain.names.riasec, key => RIASEC_COLORS[key]);
  if (rows.length < 6) return null;
  const [a, b] = rows, first = plain.riasec[a.key], second = plain.riasec[b.key], flat = a.score - rows[5].score < FLAT;
  return { title: `${a.name} + ${b.name.toLowerCase()}`, subtitle: n(`Сенің кодың: ${rows.slice(0, 3).map(row => row.key).join('')}`, `Твой код: ${rows.slice(0, 3).map(row => row.key).join('')}`, `Your code: ${rows.slice(0, 3).map(row => row.key).join('')}`),
    short: `${a.name}, ${b.name.toLowerCase()}`, lead: first.who[0], blocks: [
      flat && flatNote(),
      { kind: 'figure', heading: n('Алтыбұрышта қай жаққа тартасың', 'Куда тебя тянет на шестиугольнике', 'Where you lean on the hexagon'), figure: hexagon(rows), rows, note: n('Боялған жер қай бұрышқа созылса, сол іс саған қызық. Сан 100-ге жақындаған сайын қызығуың күшті.', 'Закрашенная фигура тянется к тому, что тебе интересно. Чем ближе число к 100, тем сильнее интерес.', 'The filled shape stretches towards what interests you. The closer to 100, the stronger the interest.') },
      { kind: 'portrait', heading: t('who'), paras: [...lead(first.who), ...second.who.slice(0, 1).map(text => n(`Екінші жағың — ${b.name.toLowerCase()}. ${text}`, `Вторая твоя сторона — ${b.name.toLowerCase()}. ${text}`, `Your second side is ${b.name.toLowerCase()}. ${text}`))] },
      story(plain.stories?.riasec[a.key]),
      plain.stories && { kind: 'story', heading: n(`Екінші жағың: ${b.name.toLowerCase()}`, `Вторая сторона: ${b.name.toLowerCase()}`, ''), parts: [0, 2].map(index => ({ title: say(STORY[index]), text: plain.stories.riasec[b.key][index] })) },
      day([...first.day.slice(0, 3), ...second.day.slice(0, 3)]),
      two([...first.good.slice(0, 3), ...second.good.slice(0, 2)], [...first.care, ...second.care.slice(0, 1)]),
      { kind: 'tiles', columns: 2, items: [{ badge: a.key, color: a.color, title: `${t('fits')}: ${a.name.toLowerCase()}`, text: first.fits }, { badge: b.key, color: b.color, title: `${t('fits')}: ${b.name.toLowerCase()}`, text: second.fits }] },
      { kind: 'tiles', heading: n('Саған онша қызық емес жақтар', 'Что тебе не очень интересно', 'What interests you less'), columns: 2, items: rows.slice(-2).map(row => ({ badge: row.key, color: row.color, title: `${row.name} · ${row.score}`, text: plain.riasec[row.key].low })) },
      first.study && { kind: 'note', heading: t('study'), text: first.study },
    ] };
}

function enneagram({ result, plain }) {
  const rows = rowsOf(result.pct, plain.names.enneagram);
  if (rows.length < 9) return null;
  const [a] = rows, item = plain.enneagram[a.key], wing = plain.enneagram[result.wing] ? result.wing : rows[1].key, beside = plain.enneagram[wing];
  return { title: `${a.key} · ${a.name}`, subtitle: item.wants, short: `${a.name} (${a.key})`, lead: item.who[0], blocks: [
    a.score - rows[8].score < FLAT && flatNote(),
    { kind: 'figure', heading: n('Тоғыз нүктенің қайсысы жанды', 'Какая из девяти точек зажглась', 'Which of nine points lit up'), figure: ninePoints(rows, wing), rows: rows.map(row => ({ ...row, name: `${row.key} · ${row.name}` })), note: n('Үлкен нүкте — саған ең жақын түр. Қызғылт нүкте — оның қасындағы көршісі, ол да мінезіңе әсер етеді.', 'Большая точка — самый близкий тебе тип. Розовая — его сосед, он тоже влияет на характер.', 'The large point is your closest type. The pink one is its neighbour, which also shapes your character.') },
    { kind: 'portrait', heading: t('who'), paras: lead(item.who) },
    story(plain.stories?.enneagram[a.key]),
    { kind: 'tiles', columns: 2, items: [{ title: n('Не қалайсың', 'Чего ты хочешь', 'What you want'), text: item.wants, tone: 'good' }, item.fears && { title: n('Неден қорқасың', 'Чего боишься', 'What you fear'), text: item.fears, tone: 'care' }].filter(Boolean) },
    two(item.good, item.care),
    { kind: 'portrait', heading: n(`Көрші түрің: ${plain.names.enneagram[wing].toLowerCase()} (${wing})`, `Соседний тип: ${plain.names.enneagram[wing].toLowerCase()} (${wing})`, `Neighbouring type: ${plain.names.enneagram[wing]} (${wing})`), paras: beside.who.slice(0, 2) },
    { kind: 'note', heading: n('Осыны байқап көр', 'Попробуй вот что', 'Try this'), text: item.tip }, work(item),
  ] };
}

function gardner({ result, plain, resources }) {
  const rows = rowsOf(result.pct, plain.names.gardner, key => resources.INTEL[key].color);
  if (rows.length < 9) return null;
  const top = rows.slice(0, 3), names = top.map(row => row.name.toLowerCase());
  return { title: top.map((row, index) => index ? row.name.toLowerCase() : row.name).join(' + '), subtitle: n('Сенің ең күшті үш қабілетің', 'Три твои самые сильные способности', 'Your three strongest abilities'), short: names.join(', '), lead: plain.gardner[top[0].key].who, blocks: [
    rows[0].score - rows[8].score < FLAT && flatNote(),
    { kind: 'figure', heading: n('Ақылыңның тоғыз түрі', 'Девять видов твоего ума', 'Nine kinds of your intelligence'), figure: wheel(rows, Object.keys(plain.names.gardner)), rows, note: n('Қай жапырақ ұзын болса, сол қабілет саған жақын.', 'Чем длиннее лепесток, тем ближе тебе эта способность.', 'The longer the petal, the closer that ability is to you.') },
    { kind: 'portrait', heading: t('who'), paras: top.map(row => marked(plain.gardner[row.key].who)) },
    plain.stories && { kind: 'story', heading: n('Осы үш қабілет өмірде қалай көрінеді', 'Как эти три способности видны в жизни', ''), parts: top.map(row => ({ title: row.name, color: row.color, text: plain.stories.gardner[row.key] })) },
    ...top.map((row, index) => ({ kind: 'tiles', heading: `${index + 1}. ${row.name} · ${row.score}`, columns: 3, items: [
      { title: t('day'), text: plain.gardner[row.key].day.join('. ') + '.', color: row.color }, { title: t('study'), text: plain.gardner[row.key].study, color: row.color },
      { title: n('Қайда керек', 'Где пригодится', 'Where it helps'), text: capital(plain.gardner[row.key].fits) + '.', color: row.color }] })),
    { kind: 'tiles', heading: n('Әзірге әлсіз жақтарың', 'Что пока слабее', 'What is weaker for now'), columns: 2, items: rows.slice(-2).map(row => ({ badge: String(row.score), color: row.color, title: row.name, text: plain.gardner[row.key].low })) },
  ] };
}

const FIVE = { extraversion: '#e08a2a', agreeableness: '#d9577f', conscientiousness: '#3b7dd8', stability: '#2fa77a', imagination: '#8a5bd6' };
function personality({ result, plain }) {
  const rows = rowsOf(result.pct, plain.names.personality, key => FIVE[key]);
  if (rows.length < 5) return null;
  const word = row => row.score >= 62 ? 'high' : row.score <= 42 ? 'low' : 'mid', last = rows.at(-1);
  const label = { high: n('айқын', 'выражено ярко', 'strong'), mid: n('орташа', 'средне', 'medium'), low: n('әлсіз', 'слабо', 'low') };
  return { title: `${rows[0].name} + ${rows[1].name.toLowerCase()}`, subtitle: n('Ең айқын екі қырың', 'Две самые яркие черты', 'Your two clearest traits'), short: `${rows[0].name}, ${rows[1].name.toLowerCase()}`, lead: say(PERSONALITY_LEVELS[rows[0].key][word(rows[0])]), blocks: [
    { kind: 'figure', heading: n('Мінезіңнің бес қыры', 'Пять сторон характера', 'Five sides of your character'), figure: columns(Object.keys(FIVE).map(key => rows.find(row => row.key === key))), rows, note: n('Аз не көп болғаны жаман емес. Әр қырдың өз пайдасы бар.', 'Мало или много — не плохо. У каждой стороны есть своя польза.', 'Low or high is not bad. Each side is useful in its own way.') },
    { kind: 'portrait', heading: t('who'), paras: rows.slice(0, 2).map(row => marked(say(PERSONALITY_LEVELS[row.key][word(row)]))) },
    plain.stories ? { kind: 'story', heading: n('Әр қырың туралы толығырақ', 'Подробнее о каждой стороне', ''), parts: rows.map((row, index) => ({ title: `${row.name}: ${label[word(row)]} (${row.score})`, color: row.color,
      text: [index > 1 && say(PERSONALITY_LEVELS[row.key][word(row)]), plain.stories.personality[row.key][word(row)]].filter(Boolean) })) }
    : { kind: 'tiles', columns: 1, items: rows.slice(2).map(row => ({ badge: String(row.score), color: row.color, title: `${row.name}: ${label[word(row)]}`, text: say(PERSONALITY_LEVELS[row.key][word(row)]) })) },
    { kind: 'note', heading: n('Қай жеріңе көңіл бөлесің', 'На что обратить внимание', 'What to work on'), text: n(`Ең төмен шыққаны — ${last.name.toLowerCase()} (${last.score}). `, `Ниже всего — ${last.name.toLowerCase()} (${last.score}). `, `Lowest: ${last.name.toLowerCase()} (${last.score}). `) + n('Ең төмені «жаман» деген сөз емес. Бұл сан тек өз жауабыңнан шықты, оны досыңның санымен салыстырма.', 'Низкое число не значит «плохо». Оно посчитано только по твоим ответам, не сравнивай его с числом друга.', 'A low number is not “bad”. It comes only from your own answers, so do not compare it with a friend’s.') },
  ] };
}

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
/** The other tests keep their written result and get the same look. */
function written({ key, result, resources, name, brief }) {
  const blocks = testBlocks(key, result, resources, { name, brief });
  if (!blocks.length) return null;
  const metrics = blocks.find(block => block.metrics), rows = metrics?.metrics.map(row => ({ ...row, name: row.caption || row.name })) || [];
  const lead = [...rows].sort((a, b) => b.score - a.score).slice(0, 2).map(row => row.name.replace(/^.+? · /, ''));
  return { title: lead.join(' + '), subtitle: n('Ең жоғары шыққан екі қырың', 'Две самые высокие стороны', 'Your two highest sides'), short: lead.join(', ').toLowerCase(), lead: '', blocks: [
    metrics && { kind: 'bars', heading: metrics.heading, rows },
    ...blocks.filter(block => block !== metrics).map((block, index) => block.list ? { kind: 'list', heading: block.heading, items: block.list }
      : { kind: index === 1 ? 'portrait' : 'text', heading: block.heading, paras: (block.paras || [block.text]).map((text, at) => at ? text : marked(text)) }),
  ] };
}

const BUILDERS = { types16, riasec, enneagram, gardner, personality };
/** { id, name, title, subtitle, color, dark, soft, scene, blocks } or null when the result has no scores. */
export function testSection(key, result, resources, plain, { name = '', testName, brief = false }) {
  const built = result && (BUILDERS[key] || written)({ key, result, resources, plain, name, brief });
  if (!built) return null;
  const { color, dark, soft } = ABOUT[key];
  return { id: key, kicker: testName, color, dark, soft, scene: coverOf(key), talk: { heading: n('Енді өзің айт', 'А теперь скажи сам', 'Now your turn'), text: n('Осының қайсысы саған ұқсайды, қайсысы ұқсамайды? Екі-үш сөйлем жаз да, профориентологқа көрсет.', 'Что здесь похоже на тебя, а что нет? Напиши два-три предложения и покажи профориентологу.', 'What here sounds like you and what does not? Write two or three sentences and show your counsellor.') }, ...built, blocks: [...built.blocks.filter(Boolean), aboutBlock(key)] };
}
