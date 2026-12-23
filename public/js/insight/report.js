// BAĞYT · the full report: questionnaire → every test → what the tests say together → five portraits → professions.
// A report is plain data: sections with blocks. blocks.js draws them on the screen, report-pdf.js in the PDF.
import { TESTS, getLang } from '../i18n.js?v=39';
import { MAIN_TESTS, testName } from '../test-plan.js?v=72';
import { ABOUT } from '../tests/about-tests.js?v=68';
import { specGroups, specUniversityNames } from '../spec/view.js?v=67';
import careerVisuals from '../spec/career-visuals.js?v=58';
import { say } from './test-sections.js?v=68';
import { testSection, aboutBlock, characterOf, marked } from './test-report.js?v=72';
import { loadPlain } from './plain.js?v=72';
import { hexagon } from './figures.js?v=68';
import { PORTRAITS } from './portrait-texts.js?v=68';
import { scale, list } from './evidence.js?v=65';
import { recommend } from './recommend.js?v=65';

const L = (kk, ru, en) => [kk, ru, en];
const n = (...parts) => say(parts);
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const lower = text => text.charAt(0).toLowerCase() + text.slice(1);
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
const nameOf = key => testName(TESTS.find(test => test.key === key));
const orderedTests = [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))];
const HIGH = 58, LOW = 43;
const COLORS = {
  together: { color: '#1f4e8c', dark: '#12315c', soft: '#e7eef8' }, character: { color: '#b45a1c', dark: '#6f3208', soft: '#fcefe5' },
  mind: { color: '#2c6fb5', dark: '#174273', soft: '#e7f0fa' }, people: { color: '#b33f6a', dark: '#6c1f3d', soft: '#fbeaf1' },
  drive: { color: '#7a4bb0', dark: '#472770', soft: '#f2ebfa' }, work: { color: '#0d7a5f', dark: '#064a39', soft: '#e3f4ee' },
  careers: { color: '#1f5f9e', dark: '#12385f', soft: '#e7f0f9' }, next: { color: '#c08a12', dark: '#74520a', soft: '#fcf4df' },
};

export function latestSessions(sessions) {
  const latest = new Map();
  for (const row of sessions) if (row.status === 'completed' && !latest.has(row.test_key)) latest.set(row.test_key, row);
  return latest;
}

// ---------- questionnaire
const questionsOf = resources => resources.ANKETA.levels.flatMap(level => level.q);
/** Labels of the chosen answers of one questionnaire item. */
function answer(latest, resources, id) {
  const question = questionsOf(resources).find(item => item.id === id);
  return list(latest.get('anketa')?.answers?.[id]).map(value => say(question?.options?.find(option => String(option.v) === value)?.label ?? value).slice(0, 200)).filter(Boolean);
}
const ASKED = [
  ['three_words', L('Достарың сені қалай сипаттайды', 'Как тебя описывают друзья', 'How friends describe you')], ['strengths', L('Өзің мықты деп санайтын жағың', 'В чём ты считаешь себя сильным', 'What you think you are good at')],
  ['fav_subjects', L('Ұнайтын пәндерің', 'Любимые предметы', 'Favourite subjects')], ['easy_subjects', L('Оңай берілетін пәндер', 'Лёгкие предметы', 'Easy subjects')],
  ['hard_subjects', L('Қиын немесе қызықсыз пәндер', 'Трудные или скучные предметы', 'Hard or dull subjects')], ['free_time', L('Бос уақытта', 'В свободное время', 'In your free time')],
  ['flow', L('Уақытты ұмытып кететін ісің', 'За чем забываешь о времени', 'What makes you lose track of time')], ['dream_jobs', L('Қызық көрінетін мамандықтар', 'Интересные тебе профессии', 'Careers you find interesting')],
  ['unt_pair', L('ҰБТ пәндерің', 'Предметы ЕНТ', 'UNT subjects')], ['top_values', L('Жұмыста ең керегі', 'Главное в работе', 'What matters most at work')],
  ['after_school', L('Мектептен кейінгі жоспарың', 'План после школы', 'Plan after school')], ['place', L('Елестеткен жұмыс орның', 'Каким видишь рабочее место', 'The workplace you imagine')],
  ['parents_view', L('Ата-анаңның көзқарасы', 'Что думают родители', 'What your parents think')], ['help_needed', L('Қандай көмек керек', 'Какая помощь нужна', 'What help you need')],
];
function questionnaire(latest, resources, name) {
  const items = ASKED.map(([id, title]) => ({ title: say(title), text: capital(answer(latest, resources, id).map(lower).join(', ')) })).filter(item => item.text);
  const who = name || n('Сен', 'Ты', 'You');
  return { id: 'anketa', kicker: n('Анкета', 'Анкета', 'Questionnaire'), title: name ? n(`${name} туралы`, `О себе: ${name}`, `About ${name}`) : n('Өзің туралы', 'О себе', 'About you'), subtitle: n('Бәрі сенің өз сөзіңнен басталады', 'Всё начинается с твоих слов', 'Everything starts with your own words'), ...pick(ABOUT.anketa), scene: 'journal', blocks: items.length ? [
    { kind: 'portrait', heading: n('Қысқаша таныстыру', 'Коротко о тебе', 'In short'), paras: intro(latest, resources, who) },
    { kind: 'tiles', columns: items.length > 10 ? 3 : 2, heading: n('Сенің жауаптарың', 'Твои ответы', 'Your answers'), items },
  ] : [{ kind: 'note', heading: n('Анкета әлі толтырылмаған', 'Анкета ещё не заполнена', 'The questionnaire is not filled in yet'), text: n('Алдымен анкетаны толтыр: одан кейін ғана мамандықтар дұрыс таңдалады.', 'Сначала заполни анкету: без неё профессии подобрать точно не получится.', 'Fill in the questionnaire first; careers cannot be matched well without it.') }] };
}
const pick = ({ color, dark, soft }) => ({ color, dark, soft });
function intro(latest, resources, who) {
  const got = id => answer(latest, resources, id).map(lower).join(', ');
  const sure = Number(latest.get('anketa')?.answers?.sure), scaleMax = questionsOf(resources).find(item => item.id === 'sure')?.max || 5;
  return [
    got('three_words') && n(`${who}, достарың сені «${got('three_words')}» деп айтар еді. Бос уақытыңда көбіне мынамен айналысасың: ${got('free_time') || '—'}.`, `${who}, друзья сказали бы о тебе: «${got('three_words')}». В свободное время тебя чаще всего занимает: ${got('free_time') || '—'}.`, `${who}, friends would call you: “${got('three_words')}”. In your free time: ${got('free_time') || '—'}.`),
    got('fav_subjects') && n(`Мектепте ұнайтыны: ${got('fav_subjects')}.`, `В школе нравится: ${got('fav_subjects')}.`, `At school you like: ${got('fav_subjects')}.`) + (got('hard_subjects') ? ' ' + n(`Қиыны: ${got('hard_subjects')}.`, `Трудно: ${got('hard_subjects')}.`, `Hard: ${got('hard_subjects')}.`) : ''),
    got('dream_jobs') && n(`Қазір ойыңда мына мамандықтар бар: ${got('dream_jobs')}.`, `Сейчас ты думаешь о профессиях: ${got('dream_jobs')}.`, `Careers on your mind now: ${got('dream_jobs')}.`) + (Number.isFinite(sure) ? ' ' + (sure / scaleMax >= 0.7 ? n('Таңдауыңа сенімдісің.', 'В выборе ты уверен.', 'You feel sure about the choice.') : n('Бірақ таңдауыңа әлі толық сенімді емессің, ол қалыпты жағдай.', 'Но полной уверенности пока нет, и это нормально.', 'You are not fully sure yet, and that is normal.')) : ''),
  ].filter(Boolean);
}

// ---------- qualities gathered from several tests
function readTrait(trait, latest, plain) {
  // The first two sources measure the quality most directly; talent domains are averages of many items.
  const found = trait.evidence.flatMap(([test, key, inverted], index) => {
    const value = scale(latest, test, key, inverted);
    return value == null ? [] : [{ test, value, weight: key.startsWith('dom:') ? 0.5 : index < 2 ? 2 : 1 }];
  });
  if (!found.length) return null;
  const score = Math.round(found.reduce((sum, item) => sum + item.value * item.weight, 0) / found.reduce((sum, item) => sum + item.weight, 0));
  const spread = Math.max(...found.map(item => item.value)) - Math.min(...found.map(item => item.value));
  const level = score >= HIGH ? 'high' : score <= LOW ? 'low' : 'mid', texts = plain.traits[trait.id];
  return { id: trait.id, name: texts.name, text: texts[level], score, spread, level, tests: [...new Set(found.map(item => nameOf(item.test)))] };
}

// ---------- what the tests say together
const levelWord = level => ({ high: n('айқын', 'выражено ярко', 'strong'), mid: n('орташа', 'средне', 'medium'), low: n('әлсіз', 'слабо', 'low') })[level];
const traitTile = trait => ({ badge: String(trait.score), title: `${trait.name}: ${levelWord(trait.level)}`, text: trait.text });
const dimensionRows = (model, plain) => model.top.map(key => ({ key, score: model.pct[key], name: plain.names.riasec[key] }));

// Pairs of results that pull in different directions and need a decision from the student.
function tensions(latest, traits) {
  const trait = id => traits.find(item => item.id === id)?.level;
  const at = (test, key) => scale(latest, test, key);
  const over = (a, b, gap = 25) => a != null && b != null && a - b >= gap;
  return [
    trait('influence') === 'high' && trait('energy') === 'low' && n('Басқарғың келеді, бірақ көп адамның ортасында шаршайсың. Шағын топты немесе бір саланы жүргізетін жетекші рөлі екеуін де сақтайды.', 'Тебе хочется руководить, но от большой компании ты устаёшь. Роль лидера небольшой группы или одного направления сохранит и то и другое.', 'You want to lead but tire in big groups. Leading a small team or one area keeps both.'),
    over(at('riasec', 'I'), at('abilities', '0')) && n('Зерттеу саған қызық, ал талдау дағдыңды төмен бағаладың. Қызығушылық бар жерде дағды жаттығумен келеді: айына бір зерттеу жобасын аяқта.', 'Исследовать тебе интересно, а навык анализа ты оценил низко. Где есть интерес, навык приходит с практикой: доводи до конца один мини-проект в месяц.', 'You enjoy research but rated your analysis low. Where there is interest, skill comes with practice: finish one small research project a month.'),
    over(at('riasec', 'A'), at('abilities', '3')) && n('Шығармашылық қызық, бірақ дағдыңа әзірге сенбейсің. Жұмыстарыңды бір қалтаға жинап, үш айдан кейін алғашқысымен салыстыр.', 'Творчество привлекает, но в навыке ты пока не уверен. Собирай работы в одну папку и через три месяца сравни с первыми.', 'Creative work attracts you but you doubt your skill. Keep your works in one folder and compare them with the first in three months.'),
    over(at('riasec', 'S'), at('abilities', '1')) && n('Адамға көмектескің келеді, ал сөйлесу дағдыңды төмен қойдың. Кіші сыныпқа көмек немесе еріктілік осы айырманы тез азайтады.', 'Ты хочешь помогать людям, а навык общения оценил ниже. Помощь младшим или волонтёрство быстро сократят разрыв.', 'You want to help people but rated your communication lower. Helping younger pupils or volunteering closes that gap fast.'),
    over(at('values', '0'), 65, 0) && over(at('work_prefs', '3'), 65, 0) && n('Еркіндік те, анық тәртіп те керек дейсің. Ондай орта бар: мақсаты мен мерзімі нақты, ал тәсілін өзің таңдайтын жоба.', 'Тебе нужны и свобода, и чёткий порядок. Такая среда есть: проект с ясной целью и сроком, где способ выбираешь ты.', 'You want both freedom and clear order. Such places exist: projects with a fixed goal and deadline where you choose the method.'),
    over(at('values', '3'), 65, 0) && over(at('values', '2'), 65, 0) && n('Табыс та, адамға пайда да маңызды. Екеуі түйісетін жолдар: стоматология, IT-өнім, құқық, білім беру бизнесі.', 'Важны и доход, и польза людям. Они сходятся, например, в стоматологии, IT-продуктах, праве, образовательном бизнесе.', 'Income and usefulness both count for you. They meet in dentistry, IT products, law or education business, for example.'),
    trait('novelty') === 'high' && trait('order') === 'low' && n('Идея көп, аяқталғаны аз болуы мүмкін. Бір уақытта екі жобадан артық бастама.', 'Идей много, а законченного может быть мало. Не веди больше двух проектов сразу.', 'You may have many ideas and few finished ones. Do not run more than two projects at once.'),
    trait('care') === 'high' && trait('calm') === 'low' && n('Адамның қайғысын жүрегіңе жақын аласың. Көмек мамандығын таңдасаң, демалу мен қолдау тәртібін қатар үйрен.', 'Чужую боль ты принимаешь близко к сердцу. Выбирая помогающую профессию, сразу учись отдыхать и просить поддержки.', 'You take others’ pain to heart. If you choose a helping profession, learn to rest and ask for support as well.'),
  ].filter(Boolean);
}


/** The whole picture as connected text: who the student is, what is strong, what needs care. */
function summary({ latest, plain, model, high, low }) {
  const code = latest.get('types16')?.result?.code, type = plain.names.types16[code], inner = plain.enneagram[String(latest.get('enneagram')?.result?.top?.[0] ?? '')];
  const [a, b] = model.top, clear = model.sources.length && model.pct[a] - model.pct[model.top.at(-1)] >= 4, title = key => lower(plain.directions[key][0]);
  const social = scale(latest, 'personality', 'extraversion'), disagree = type && social != null && (code[0] === 'I' ? social >= 62 : social <= 42);
  const named = traits => traits.map(trait => trait.name.toLowerCase()).join(', ');
  const parts = [
    { title: n('Сен қандай адамсың', 'Какой ты человек', ''), text: [[
      type && n(`Мінез тесті бойынша сен «${type[0]}» (${code}) типіне жақынсың. ${type[1]}.`, `По тесту характера тебе близок тип «${type[0]}» (${code}). ${type[1]}.`, ''),
      inner?.wants].filter(Boolean).join(' '),
      disagree && (code[0] === 'I'
        ? n('16 тип тесті сені тыныш адам деді, ал қасиеттер тестінде көпшілдігің жоғары шықты. Бұл қате емес: адаммен оңай сөйлесесің, бірақ демалу үшін оңаша уақыт керек болуы мүмкін.', 'Тест 16 типов назвал тебя тихим человеком, а в тесте черт общительность высокая. Это не ошибка: возможно, с людьми тебе легко, но отдыхать лучше наедине с собой.', '')
        : n('16 тип тесті сені көпшіл деді, ал қасиеттер тестінде көпшілдігің төмен шықты. Бұл қате емес: таныс ортада ашылып, бейтаныс жерде тыныш отыруың мүмкін.', 'Тест 16 типов назвал тебя общительным, а в тесте черт общительность низкая. Это не ошибка: возможно, среди своих ты открыт, а среди незнакомых больше молчишь.', '')),
      clear && n(`==Барлық тест қосылғанда, саған ең жақыны екі бағыт: ${title(a)} және ${title(b)}.== Төмендегі портреттер мен мамандықтар осыған сүйенеді.`, `==Все тесты вместе показывают два самых близких направления: ${title(a)} и ${title(b)}.== На это опираются портреты и профессии ниже.`, '')].filter(Boolean) },
    high.length > 0 && { title: n('Неге сене аласың', 'На что можно опереться', ''), text: n(`Сенде анық көрінгені: ${named(high)}. ==Ең жоғарысы — ${high[0].name.toLowerCase()}.== Оны мынадан көрдік: ${high[0].tests.join(', ')}. ${high[0].text}`, `Ярче всего у тебя видны: ${named(high)}. ==Выше всего — ${high[0].name.toLowerCase()}.== Это видно здесь: ${high[0].tests.join(', ')}. ${high[0].text}`, '') },
    { title: n('Нені ескеру керек', 'Что стоит учесть', ''), text: low.length ? n(`Әзірге төмендеу шыққаны: ${named(low)}. ==Бұл біржола қойылған баға емес: жаттықсаң, өзгереді.== ${low[0].text}`, `Пока ниже остальных: ${named(low)}. ==Это не приговор, а картина на сегодня: с тренировкой она меняется.== ${low[0].text}`, '')
      : n('Анық әлсіз жағың байқалмады. ==Енді ең мықты екі жағыңды таңдап, соларды күнделікті іспен күшейт.==', 'Явно слабых сторон не видно. ==Теперь выбери две самые сильные и развивай их каждый день.==', '') },
  ];
  return { kind: 'story', heading: n('Бәрін қосып айтсақ', 'Если собрать всё вместе', ''), parts: parts.filter(part => part && part.text.length) };
}

function together({ latest, plain, model, traits, tests, missing }) {
  const high = traits.filter(trait => trait.level === 'high').sort((a, b) => b.score - a.score).slice(0, 5);
  const low = traits.filter(trait => trait.level === 'low').sort((a, b) => a.score - b.score).slice(0, 3);
  const pulls = tensions(latest, traits);
  return { id: 'together', kicker: n('Ортақ талдау', 'Общий анализ', 'Combined analysis'), title: n('Тесттер бірге не дейді', 'Что говорят тесты вместе', 'What the tests say together'), subtitle: n('Бір тест қателесуі мүмкін. Бірнешеуі бір жерді көрсетсе, сенуге болады.', 'Один тест может ошибиться. Если несколько указывают на одно, этому можно верить.', 'One test can be wrong. When several point the same way, you can trust it.'), ...COLORS.together, scene: 'map', blocks: [
    { kind: 'tiles', heading: n('Әр тест бір сөзбен', 'Каждый тест в двух словах', 'Each test in a few words'), columns: 2, items: tests.map(test => ({ title: test.kicker, text: capital(test.short), color: test.color })) },
    plain.stories && summary({ latest, plain, model, high, low }),
    missing.length > 0 && { kind: 'note', heading: n('Әлі тапсырылмаған тест', 'Ещё не пройдено', 'Still to take'), text: missing.map(testName).join(', ') + '. ' + n('Осыларды тапсырсаң, қорытынды дәлірек болады.', 'С ними вывод станет точнее.', 'With them the conclusion will be more precise.') },
    model.sources.length > 0 && { kind: 'figure', heading: n('Барлық тест қосылғанда', 'Если сложить все тесты', 'All tests added up'), figure: hexagon(dimensionRows(model, plain)), rows: dimensionRows(model, plain).map(row => ({ ...row, name: plain.directions[row.key][0] })), note: n('50 — сенің өз орташаң. Одан жоғарысы саған басқалардан жақынырақ.', '50 — твоё собственное среднее. Всё, что выше, ближе тебе, чем остальное.', '50 is your own average. Anything above it is closer to you than the rest.') },
    high.length > 0 && { kind: 'bars', heading: high.every(trait => trait.tests.length > 1) ? n('Бірнеше тест растаған мықты жағың', 'Сильные стороны, которые видны в нескольких тестах', 'Strengths seen in several tests') : n('Тесттерде жоғары шыққан жағың', 'Что получилось высоким в тестах', 'What came out high in the tests'), detailed: true, rows: high },
    low.length > 0 && { kind: 'bars', heading: n('Әзірге әлсіздеу жағың', 'Что пока слабее', 'Weaker for now'), detailed: !plain.stories, rows: low },
    pulls.length > 0 && { kind: 'list', heading: n('Осы жерде ойланып ал', 'Здесь стоит подумать', 'Think about this'), items: pulls },
  ] };
}

// ---------- portraits
const PORTRAIT_TITLE = {
  character: [L('Мінезің', 'Характер', 'Your character'), L('Қандай адамсың, қиын кезде не істейсің', 'Какой ты и что делаешь в трудную минуту', 'What you are like and what you do under pressure')],
  mind: [L('Ойлауың мен оқуың', 'Мышление и учёба', 'Thinking and learning'), L('Қалай тез түсінесің, сабақты қалай оқыған дұрыс', 'Как ты быстрее понимаешь и как тебе учиться', 'How you understand faster and how to study')],
  people: [L('Адамдармен қарым-қатынасың', 'Отношения с людьми', 'You and other people'), L('Дос, сыныптас, команда мүшесі ретінде қандайсың', 'Какой ты друг, одноклассник и участник команды', 'You as a friend, classmate and teammate')],
};
function portraitSections({ latest, resources, plain, traitsOf, name }) {
  const code = latest.get('types16')?.result?.code, type = plain.types16[code];
  const talents = Object.entries(latest.get('gardner')?.result?.pct || {}).filter(([key]) => plain.gardner[key]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([key]) => key);
  const role = answer(latest, resources, 'lead')[0];
  return PORTRAITS.map(({ id }, index) => {
    const traits = traitsOf[id];
    if (!traits.length) return null;
    const sorted = [...traits].sort((a, b) => b.score - a.score), last = sorted.at(-1);
    const bright = sorted.filter(trait => trait.level === 'high').slice(0, 2), main = bright.length ? bright : sorted.slice(0, 1);
    const extra = {
      character: type && [{ kind: 'two', left: { heading: n('Сені осы үшін қадірлейді', 'За это тебя ценят', 'People value you for this'), items: type.good }, right: { heading: n('Осыған көңіл бөл', 'Обрати внимание', 'Watch out for this'), items: type.care } }],
      mind: [(type || talents.length > 0) && { kind: 'list', heading: n('Сабақты осылай оқып көр', 'Попробуй учиться так', 'Try studying like this'), items: [type?.study, ...talents.slice(0, type ? 2 : 3).map(key => plain.gardner[key].study)].filter(Boolean) }].filter(Boolean),
      people: [type && { kind: 'portrait', heading: n('Сені жақын танитын адам не айтар еді', 'Что сказал бы тот, кто хорошо тебя знает', 'What someone close would say'), paras: type.who.slice(1) },
        role && { kind: 'note', heading: n('Топтағы орның', 'Твоё место в команде', 'Your place in a team'), text: n(`Анкетада өзіңе жақын рөл деп мынаны таңдадың: «${role}».`, `В анкете ты выбрал роль: «${role}».`, `In the questionnaire you chose this role: “${role}”.`) }].filter(Boolean),
    }[id] || [];
    return { id, kicker: n(`${index + 1}-портрет`, `Портрет ${index + 1}`, `Portrait ${index + 1}`), title: say(PORTRAIT_TITLE[id][0]), subtitle: say(PORTRAIT_TITLE[id][1]), ...COLORS[id], scene: id === 'character' && code ? characterOf(code) : { mind: 'watering', people: 'people2', character: 'traits' }[id], blocks: [
      { kind: 'portrait', heading: n('Қысқаша айтқанда', 'Если коротко', 'In short'), paras: [
        (name ? name + ', ' : '') + (name ? lower : capital)(n(`Бұл жағыңда ең көзге түсетіні — ${main.map(trait => trait.name.toLowerCase()).join(' пен ')}.`, `Здесь у тебя заметнее всего ${main.map(trait => trait.name.toLowerCase()).join(' и ')}.`, `What stands out here: ${main.map(trait => trait.name.toLowerCase()).join(' and ')}.`)) + ' ' + main[0].text,
        !main.includes(last) ? n(`Ал ${last.name.toLowerCase()} сенде ${levelWord(last.level)}.`, `А вот ${last.name.toLowerCase()}: ${levelWord(last.level)}.`, `And ${last.name.toLowerCase()} is ${levelWord(last.level)}.`) + ' ' + last.text : ''].filter(Boolean).map((text, at) => at ? text : marked(text)) },
      { kind: 'bars', rows: sorted },
      plain.stories ? { kind: 'story', heading: n('Әр қырың туралы толығырақ', 'Подробнее о каждой стороне', ''), parts: sorted.map(trait => ({ title: `${trait.name}: ${levelWord(trait.level)}`,
        text: [trait !== main[0] && trait !== last && trait.text, plain.stories.traits[trait.id][trait.level]].filter(Boolean) })) }
      : sorted.length > 1 && { kind: 'tiles', heading: n('Әр қырың туралы', 'О каждой стороне', 'About each side'), columns: 1, items: sorted.filter(trait => trait !== main[0] && trait !== last).map(traitTile) },
      ...extra,
      id === 'mind' && !latest.has('gardner') && !latest.has('abilities') && !latest.has('qabilet') && { kind: 'note', heading: n('Есіңде болсын', 'Помни', 'Keep in mind'), text: n('Бұл бөлім қызығушылық пен мінез тесттеріне сүйенеді. Ол саған не ұнайтынын көрсетеді, ал қолыңнан не келетінін жаттығу мен тәжірибе көрсетеді.', 'Этот раздел опирается на тесты интересов и характера. Он показывает, что тебе нравится, а что получается, покажут практика и опыт.', 'This part relies on the interest and character tests. It shows what you like; practice will show what you do well.') },
    ] };
  }).filter(Boolean);
}

function topOf(latest, test, resources, count = 2) {
  const pct = latest.get(test)?.result?.pct, types = resources.DEFS[test]?.profile?.types;
  const rows = Object.entries(pct || {}).filter(([key, value]) => types?.[key] && Number.isFinite(value)).sort((a, b) => b[1] - a[1]);
  return rows.length > 1 && rows[0][1] - rows.at(-1)[1] >= 8 ? rows.slice(0, count).map(([key, score]) => ({ name: say(types[key].short || types[key].name), score, text: say(types[key].about) })) : [];
}

function driveSection({ latest, resources, plain, number }) {
  const top = String(latest.get('enneagram')?.result?.top?.[0] ?? ''), inner = plain.enneagram[top];
  const wanted = answer(latest, resources, 'top_values');
  const measured = [...topOf(latest, 'motivation', resources), ...topOf(latest, 'values', resources)];
  if (!inner && !wanted.length && !measured.length) return null;
  return { id: 'drive', kicker: n(`${number}-портрет`, `Портрет ${number}`, `Portrait ${number}`), title: n('Саған не күш береді', 'Что даёт тебе силы', 'What gives you strength'), subtitle: n('Не қалайсың, неден қашасың, не үшін еңбек етесің', 'Чего хочешь, чего избегаешь, ради чего стараешься', 'What you want, avoid and work for'), ...COLORS.drive, scene: 'lantern', blocks: [
    inner && { kind: 'portrait', heading: n('Ішіңдегі басты тілек', 'Главное желание внутри', 'Your main inner wish'), paras: [marked([inner.wants, inner.fears].filter(Boolean).join(' ')), inner.who.at(-1)] },
    wanted.length > 0 && { kind: 'tiles', heading: n('Болашақ жұмыстан не күтесің', 'Чего ждёшь от будущей работы', 'What you expect from future work'), columns: 3, items: wanted.slice(0, 3).map((title, index) => ({ badge: String(index + 1), title, text: [n('Мамандық таңдағанда алдымен осыны тексер.', 'Выбирая профессию, проверь это первым.', 'Check this first when choosing a career.'), n('Осы болмаса, жұмысқа тез суып кетуің мүмкін.', 'Без этого интерес к работе быстро остынет.', 'Without it your interest may fade fast.'), n('Бұл болса, қиын күнде де шыдайсың.', 'С этим выдержишь и трудные дни.', 'With it you can get through hard days.')][index] })) },
    measured.length > 0 && { kind: 'tiles', heading: n('Қосымша тесттер не көрсетті', 'Что показали дополнительные тесты', 'What additional tests showed'), columns: 2, items: measured.map(row => ({ badge: String(row.score), title: row.name, text: row.text })) },
    inner && { kind: 'note', heading: n('Күшің азайса', 'Если силы на исходе', 'When you run low'), text: inner.tip },
  ] };
}

/** The largest portrait: who this student can be at work, why, what fits and what may not. */
function workSections({ latest, resources, plain, model, traits, careers, name, number }) {
  const [a, b, c] = model.top, bottom = model.top.slice(-2).reverse(), clear = model.pct[a] - model.pct[bottom[0]] >= 4;
  const direction = key => plain.directions[key], code = latest.get('types16')?.result?.code, type = plain.types16[code];
  const base = { kicker: n(`${number}-портрет · ең бастысы`, `Портрет ${number} · главный`, `Portrait ${number} · the main one`), ...COLORS.work };
  if (!clear) return [{ ...base, id: 'work', title: n('Кәсіби портретің', 'Профессиональный портрет', 'You at work'), subtitle: '', scene: 'workshop', blocks: [{ kind: 'note', heading: n('Бағытың әлі анық емес', 'Направление пока не ясно', 'Your direction is not clear yet'), text: n('Жауаптарың барлық бағытта бірдей шықты. Бұл жаста жиі болады. Әр саладан бір істі байқап көр де, қызығушылық тестін қайта тапсыр.', 'Ответы по всем направлениям одинаковы. В этом возрасте так бывает часто. Попробуй по одному делу из каждой сферы и пройди тест интересов ещё раз.', 'Your answers are the same for all directions, which is common at this age. Try one activity from each field and retake the interests test.') }] }];
  const confirmed = key => model.support[key].filter(item => item.shift >= 4).map(item => nameOf(item.test));
  const trait = id => traits.find(item => item.id === id);
  const subjects = [...new Set([...answer(latest, resources, 'fav_subjects'), ...answer(latest, resources, 'easy_subjects')])], hard = answer(latest, resources, 'hard_subjects');
  const why = [
    ...[a, b].filter(key => confirmed(key).length).map(key => n(`«${direction(key)[0]}» бағытын мына тесттер растады: ${confirmed(key).join(', ')}.`, `Направление «${direction(key)[0]}» подтвердили: ${confirmed(key).join(', ')}.`, `“${direction(key)[0]}” is confirmed by: ${confirmed(key).join(', ')}.`)),
    subjects.length && n(`Ұнайтын не оңай пәндерің: ${lowerAll(subjects)}. Таңдауда соларға сүйендік.`, `Любимые или лёгкие предметы: ${lowerAll(subjects)}. Мы опирались на них.`, `Subjects you like or find easy: ${lowerAll(subjects)}. We relied on them.`),
    answer(latest, resources, 'strengths').length && n(`Өзіңнің мықты жағың деп мынаны жаздың: ${lowerAll(answer(latest, resources, 'strengths'))}.`, `Своей сильной стороной ты назвал: ${lowerAll(answer(latest, resources, 'strengths'))}.`, `You named as your strengths: ${lowerAll(answer(latest, resources, 'strengths'))}.`),
    answer(latest, resources, 'dream_jobs').length && n(`Анкетада «${answer(latest, resources, 'dream_jobs').join(', ')}» деп жаздың, оны да ескердік.`, `В анкете ты написал: «${answer(latest, resources, 'dream_jobs').join(', ')}». Мы это учли.`, `In the questionnaire you wrote “${answer(latest, resources, 'dream_jobs').join(', ')}”, and we took it into account.`),
  ].filter(Boolean);
  const pace = { energy: { high: n('Күн сайын көп адаммен сөйлесетін жер.', 'Там, где каждый день много общения.', 'A place with many people every day.'), mid: n('Күннің бір бөлігі адаммен, бір бөлігі оңаша өтетін жер.', 'Часть дня с людьми, часть — наедине с делом.', 'Part of the day with people, part on your own.'), low: n('Тыныш жер, аз ғана таныс адаммен.', 'Тихое место и немного знакомых людей.', 'A quiet place with a few people you know.') },
    order: { high: n('Міндеті мен мерзімі алдын ала анық жұмыс.', 'Работа с понятными задачами и сроками.', 'Clear tasks and deadlines.'), mid: n('Негізгі жоспары бар, бірақ өзің шешетін жері де бар жұмыс.', 'Есть общий план, но есть и свобода решать самому.', 'A general plan with room for your own decisions.'), low: n('Кестесі еркін, күн сайын басқа іс болатын жұмыс.', 'Свободный график и разные дела каждый день.', 'A free schedule with something different each day.') } };
  const conditions = [
    trait('energy') && { title: n('Қандай ортада', 'В каком окружении', 'Surroundings'), text: pace.energy[trait('energy').level] },
    trait('order') && { title: n('Қандай тәртіпте', 'В каком режиме', 'Routine'), text: pace.order[trait('order').level] },
    answer(latest, resources, 'place')[0] && { title: n('Қай жерде', 'Где', 'Where'), text: n('Өзің таңдағаның: ', 'Ты выбрал: ', 'You chose: ') + lower(answer(latest, resources, 'place')[0]) + '.' },
    answer(latest, resources, 'top_values').length && { title: n('Не маңызды', 'Что важно', 'What matters'), text: capital(lowerAll(answer(latest, resources, 'top_values'))) + '.' },
  ].filter(Boolean);
  const weak = [...traits].sort((x, y) => x.score - y.score)[0];
  return [{ ...base, id: 'work', title: n('Кәсіби портретің', 'Профессиональный портрет', 'You at work'), subtitle: `${direction(a)[0]} + ${lower(direction(b)[0])}`, scene: 'workshop', blocks: [
    { kind: 'portrait', heading: n('Сен қандай маман бола аласың', 'Каким специалистом ты можешь стать', 'What kind of professional you can be'), paras: [
      (name ? name + ', ' : '') + (name ? lower : capital)(n(`Барлық жауабыңды қосқанда, саған ең жақыны екі іс болып шықты. Біріншісі — ${lower(direction(a)[0])}: ${direction(a)[1]}. Екіншісі — ${lower(direction(b)[0])}: ${direction(b)[1]}.`, `Если сложить все ответы, ближе всего тебе два дела. Первое — ${lower(direction(a)[0])}: ${direction(a)[1]}. Второе — ${lower(direction(b)[0])}: ${direction(b)[1]}.`, `All your answers together put two activities first. One is ${lower(direction(a)[0])}: ${direction(a)[1]}. The other is ${lower(direction(b)[0])}: ${direction(b)[1]}.`)),
      marked(plain.riasec[a].who[0]), ...plain.riasec[a].who.slice(1),
      n('Осы екеуі бір жұмыста кездессе, ол саған ұзақ уақыт қызық болады.', 'Если в работе есть и то и другое, она долго будет тебе интересна.', 'A job that has both will stay interesting for a long time.') + (type ? ' ' + n(`Мінезіңе де қарайық: ${lower(type.fits)}`, `Посмотрим и на характер: ${lower(type.fits)}`, `Your character points to: ${lower(type.fits)}`) : ''),
    ] },
    { kind: 'figure', heading: n('Саған қай іс жақын', 'Какое дело тебе ближе', 'Which work is closest'), figure: hexagon(dimensionRows(model, plain)), rows: dimensionRows(model, plain).map(row => ({ ...row, name: direction(row.key)[0] })) },
    plain.stories && { kind: 'story', heading: n('Көз алдыңа елестет: бір жұмыс күні', 'Представь: один рабочий день', ''), parts: [a, b].map(key => ({ title: direction(key)[0], text: plain.stories.workday[key] })) },
    why.length > 0 && { kind: 'list', heading: n('Неге бұлай деп отырмыз', 'Почему мы так решили', 'Why we think so'), items: why },
    conditions.length > 0 && { kind: 'tiles', heading: n('Саған қандай жұмыс күні жайлы', 'Какой рабочий день тебе подойдёт', 'The working day that suits you'), columns: 2, items: conditions },
    { kind: 'tiles', heading: n('Саған келетін бағыттар', 'Направления, которые тебе подходят', 'Directions that suit you'), columns: 1, items: [a, b, c].filter((key, index) => index < 2 || model.pct[key] >= 50).map((key, index) => ({ badge: String(index + 1), tone: 'good', title: direction(key)[0], text: `${capital(direction(key)[1])}. ${n('Мысалы', 'Например', 'For example')}: ${lower(plain.riasec[key].fits)} ${plain.riasec[key].study}`.trim() })) },
    { kind: 'tiles', heading: n('Келмеуі мүмкін бағыттар', 'Направления, которые могут не подойти', 'Directions that may not suit you'), columns: 1, items: [
      ...bottom.map(key => ({ badge: '!', tone: 'care', title: direction(key)[0], text: plain.riasec[key].low })),
      type?.hard && { badge: '!', tone: 'care', title: n('Мінезіңе ауыр тиетін жұмыс', 'Работа, тяжёлая для твоего характера', 'Work that is hard for your character'), text: type.hard }].filter(Boolean) },
    { kind: 'note', heading: n('Бұл «болмайды» деген сөз емес', 'Это не запрет', 'This is not a ban'), text: n('Мұндай жұмысты да үйренуге болады, тек көбірек күш кетеді. Қатты қызықсаң, алдымен бір апта байқап көр.', 'Такой работе тоже можно научиться, просто уйдёт больше сил. Если очень хочется, сначала попробуй неделю.', 'You can learn such work too, it will just take more effort. If you really want it, try it for a week first.') },
    { kind: 'list', heading: n('Қазірден бастап не істеуге болады', 'Что можно начать уже сейчас', 'What you can start now'), items: [
      ...careers.slice(0, 2).map(career => say(career.family.trial)),
      weak && weak.level === 'low' && `${weak.name}: ${lower(weak.text)}`,
      hard.length > 0 && n(`${hard.join(', ')} қиын болса, керек мамандықтың талабын алдымен қарап ал: ол пән міндетті болмауы мүмкін.`, `Если трудно даётся «${hard.join(', ')}», сначала посмотри требования профессии: предмет может быть и не нужен.`, `If ${hard.join(', ')} is hard, check the requirements first: you may not need it.`)].filter(Boolean) },
  ].filter(Boolean) }];
}

// ---------- professions
const groups = new Map(specGroups().map(group => [group.code, group]));
const SUBJECT = { math: L('математика', 'математика', 'maths'), physics: L('физика', 'физика', 'physics'), chem: L('химия', 'химия', 'chemistry'), bio: L('биология', 'биология', 'biology'), geo: L('география', 'география', 'geography'), it: L('информатика', 'информатика', 'informatics'), hist: L('тарих', 'история', 'history'), law: L('құқық негіздері', 'основы права', 'law'), kaz: L('қазақ тілі мен әдебиеті', 'казахский язык и литература', 'Kazakh'), rus: L('орыс тілі мен әдебиеті', 'русский язык и литература', 'Russian'), eng: L('ағылшын тілі', 'английский язык', 'English'), art: L('көркем еңбек', 'рисование', 'art'), music: L('музыка', 'музыка', 'music'), pe: L('дене шынықтыру', 'физкультура', 'PE') };
const lowerAll = list => list.map(lower).join(', ');
const names = keys => keys.map(key => say(SUBJECT[key])).join(', ');
// Short names that people use every day: [kk, ru].
const SHORT_UNI = { '013': ['ЕҰУ', 'ЕНУ'], '027': ['ҚазҰУ', 'КазНУ'], '007': ['ҚазҰПУ (Абай)', 'КазНПУ (Абая)'], '025': ['ҚазҰлтҚызПУ', 'КазНацЖенПУ'], '002': ['С. Сейфуллин ат. ҚАТЗУ', 'КАТИУ им. Сейфуллина'], '185': ['Астана халықаралық ун.', 'Международный ун. Астана'], '021': ['Нархоз', 'Нархоз'],
  '029': ['Satbayev University', 'Satbayev University'], '045': ['М. Әуезов ат. ОҚУ', 'ЮКУ им. Ауэзова'], '174': ['KAZGUU', 'KAZGUU'], '024': ['ҚазҰАЗУ', 'КазНАИУ'], '421': ['ҚБТУ', 'КБТУ'], '019': ['ALT университеті', 'Университет ALT'], '022': ['ХБК', 'МБК'],
  '057': ['АЭжБУ', 'АУЭС'], '037': ['Ясауи университеті', 'Университет Ясави'], '032': ['Қарағанды техникалық ун.', 'КарТУ'], '026': ['ҚазҰМУ', 'КазНМУ'], '302': ['SDU', 'SDU'], '031': ['Е. Бөкетов ат. Қарағанды ун.', 'Карагандинский ун. им. Букетова'], '030': ['Қарағанды медицина ун.', 'Медицинский ун. Караганды'], '036': ['Қостанай өңірлік ун.', 'Костанайский ун.'], '040': ['Солтүстік Қазақстан ун.', 'Северо-Казахстанский ун.'], '005': ['Ақтөбе өңірлік ун.', 'Актюбинский ун.'], '042': ['Шәкәрім университеті', 'Университет Шакарима'],
  '035': ['Көкшетау ун.', 'Кокшетауский ун.'], '016': ['Батыс Қазақстан ун.', 'Западно-Казахстанский ун.'], '011': ['Шығыс Қазақстан ун.', 'Восточно-Казахстанский ун.'], '010': ['Атырау ун.', 'Атырауский ун.'], '003': ['Yessenov University', 'Yessenov University'], '527': ['Қазақ ұлттық спорт ун.', 'Казахский нац. ун. спорта'], '020': ['Қазақ спорт академиясы', 'Казахская академия спорта'], '041': ['Семей медицина ун.', 'Медицинский ун. Семей'],
  '190': ['IITU', 'МУИТ'], '196': ['Ө. Жәнібеков ат. ОҚПУ', 'ЮКПУ им. Жанибекова'], '522': ['Astana IT University', 'Astana IT University'], '001': ['Астана медицина ун.', 'Медицинский ун. Астана'], '053': ['Алматы технологиялық ун.', 'АТУ'], '083': ['AlmaU', 'AlmaU'], '093': ['Тұран', 'Туран'],
  '004': ['М. Оспанов ат. БҚМУ', 'ЗКМУ им. Оспанова'], '080': ['ҚРМУ', 'КРМУ'], '044': ['Оңтүстік Қазақстан медицина академиясы', 'Южно-Казахстанская медакадемия'], '034': ['Қорқыт Ата ун.', 'Университет Коркыт Ата'], '038': ['Торайғыров ун.', 'Торайгыров ун.'], '043': ['М. Дулати ат. Тараз ун.', 'Таразский ун. им. Дулати'] };
function universities(group, evidence) {
  const index = getLang() === 'kk' ? 0 : 1, known = specUniversityNames();
  const label = id => SHORT_UNI[id]?.[index] || known[id]?.[0] || '';
  const byGrants = [...(group?.uni || [])].filter(row => Number(row[1]) > 0 && label(row[0])).sort((a, b) => b[1] - a[1]).slice(0, 3).map(row => label(row[0]));
  if (byGrants.length) return { heading: n('Қайда оқуға болады', 'Где учиться', 'Where to study'), text: byGrants.join(', ') + n(' (2026 жылы гранты ең көп)', ' (больше всего грантов в 2026)', ' (most grants in 2026)') };
  const listed = Object.entries(evidence?.universities || {}).map(([id, row]) => SHORT_UNI[id]?.[index] || (getLang() === 'kk' && known[id]?.[0]) || row[0]).slice(0, 3);
  return listed.length ? { heading: n('Қайда оқытады', 'Где учат', 'Where it is taught'), text: listed.join(', ') } : null;
}
const photoOf = code => { const index = careerVisuals[code]?.[0]; return index == null ? null : { src: `./media/career-work/${index >> 4}.webp`, tile: index % 16 }; };

const readJson = url => fetch(url).then(response => response.ok ? response.json() : null).catch(() => null);
/** Texts of the profession pages, so that the site and the report say the same. */
async function careerDetails(careers) {
  const lang = getLang();
  const old = lang === 'kk' && careers.length ? (await import('../spec/graduate-careers.js?v=56')).default : {};
  return Object.fromEntries(await Promise.all(careers.map(async ({ group }) => {
    const code = group.code, catalogue = groups.get(code);
    const [profile, evidence] = await Promise.all([lang === 'en' ? null : readJson(`./js/spec/profiles/${code}.json?v=67`), catalogue?.uni?.length ? null : readJson(`./js/spec/eduser/${code}.json?v=55`)]);
    const page = profile?.[lang], roles = page?.roles || old[code]?.roles?.map(role => ({ title: role.title, task: role.task, place: role.workplace }))
      || (catalogue?.roles || []).map(role => ({ title: say(role[1]), task: say(role[2]), place: say(role[3]) }));
    const does = page ? page.about.slice(0, 1) : [old[code]?.task || roles[0]?.task].filter(Boolean);
    const main = catalogue?.roles?.[0]?.[1];
    const shown = page?.roles.find(role => role.photo)?.photo;
    return [code, { photo: photoOf(code) || (shown && { src: `./${shown[0]}.webp`, tile: shown[1] }), title: ((page && roles[0]?.title) || (main && say(main)) || say(catalogue?.title || '')).replace(' (backend)', ''), roles: roles.slice(0, 4), does, tasks: page ? [page.does].flat().slice(0, 4) : [], uni: universities(catalogue, evidence) }];
  })));
}

const careerLabels = () => ({ about: n('Бұл қандай жұмыс', 'Что это за работа', 'What the job is'), does: n('Не істейді', 'Чем занимается', 'What they do'), roles: n('Ішіндегі бағыттар', 'Направления внутри', 'Paths inside this field'), place: n('Қайда жұмыс істейді', 'Где работает', 'Where they work'),
  why: n('Неге саған сай', 'Почему тебе подходит', 'Why it suits you'), care: n('Нені ойлану керек', 'О чём подумать', 'What to think about'), subjects: n('ҰБТ пәндері', 'Предметы ЕНТ', 'UNT subjects'), trial: n('Байқап көр', 'Попробуй', 'Try it') });
function careerItem(career, index, { latest, model, resources, plain, details }) {
  const { group, family } = career, { photo, title, roles, does, tasks, uni } = details[group.code];
  const pct = (test, key) => scale(latest, test, key);
  // Only scales above the student's own average count as a reason.
  const above = (test, keys) => { const all = Object.values(latest.get(test)?.result?.pct || {}).filter(Number.isFinite); return [...new Set(keys)].filter(key => pct(test, key) > mean(all)); };
  const minds = above('gardner', family.minds);
  const strong = [...group.profile].filter(dim => model.pct[dim] >= 52), weak = [...group.profile].filter(dim => model.pct[dim] < 45);
  const why = [
    career.dream && n('Бұл саланы анкетада өзің атадың.', 'Эту сферу ты сам назвал в анкете.', 'You named this field in the questionnaire.'),
    strong.length && n(`Мұнда саған қызық іс көп: ${strong.map(dim => plain.directions[dim][1]).join('; ')}.`, `Здесь много того, что тебе интересно: ${strong.map(dim => plain.directions[dim][1]).join('; ')}.`, `It has plenty of what interests you: ${strong.map(dim => plain.directions[dim][1]).join('; ')}.`),
    minds.length && n(`Керек қабілетің бар: ${minds.map(key => plain.names.gardner[key].toLowerCase()).join(', ')}.`, `У тебя есть нужные способности: ${minds.map(key => plain.names.gardner[key].toLowerCase()).join(', ')}.`, `You have the abilities it needs: ${minds.map(key => plain.names.gardner[key].toLowerCase()).join(', ')}.`),
    career.liked.length && n(`Ұнайтын не оңай пәнің керек болады: ${names(career.liked)}.`, `Пригодится любимый или лёгкий предмет: ${names(career.liked)}.`, `It uses a subject you like or find easy: ${names(career.liked)}.`),
  ].filter(Boolean);
  const care = [
    weak.length && n(`Жұмыстың бір бөлігі саған онша қызық емес: ${weak.map(dim => plain.directions[dim][1]).join('; ')}.`, `Часть работы тебе не очень интересна: ${weak.map(dim => plain.directions[dim][1]).join('; ')}.`, `Part of the work interests you less: ${weak.map(dim => plain.directions[dim][1]).join('; ')}.`),
    career.hard.length && n(`Қиын деген пәнің керек: ${names(career.hard)}.`, `Нужен предмет, который ты назвал трудным: ${names(career.hard)}.`, `It needs a subject you find hard: ${names(career.hard)}.`),
    group.subjectMatch === false && n(`Анкетадағы ҰБТ пәндерің бұған сай емес. Керегі: ${group.pairTitles.map(say).join(' немесе ')}.`, `Выбранные предметы ЕНТ не подходят. Нужны: ${group.pairTitles.map(say).join(' или ')}.`, `Your UNT subjects do not fit. Needed: ${group.pairTitles.map(say).join(' or ')}.`),
  ].filter(Boolean);
  return { kind: 'career', labels: careerLabels(), number: index + 1, code: group.code, title, group: say(group.title), field: say(career.fieldName), photo, does, tasks, roles,
    why: why.length ? why : [n('Бұл саладан сенің жауаптарыңа ең жақыны осы.', 'Из этой сферы твоим ответам ближе всего именно она.', 'In this field it is the closest to your answers.')], care,
    subjects: group.pairTitles?.length ? group.pairTitles.map(say).join(n(' немесе ', ' или ', ' or ')) : '', uni, trial: say(family.trial) };
}

function careerSection(result, context) {
  const { careers, reason, weak } = result;
  const base = { id: 'careers', kicker: n('Мамандықтар', 'Профессии', 'Professions'), ...COLORS.careers, scene: 'city' };
  if (!careers.length) return { ...base, title: n('Тізім әлі дайын емес', 'Список пока не готов', 'No list yet'), subtitle: '', blocks: [{ kind: 'note', heading: n('Не жетіспейді', 'Чего не хватает', 'What is missing'), text: reason === 'flat'
    ? n('Жауаптарың барлық бағытта бірдей шықты, сондықтан сенімді тізім жасай алмадық. Профориентологпен бірге қай іс ұнайтынын талқыла.', 'Ответы по всем направлениям одинаковы, поэтому надёжного списка не получилось. Обсуди с профориентологом, какие дела тебе нравятся.', 'Your answers are the same for all directions, so a reliable list is not possible. Discuss with your counsellor what you enjoy.')
    : n('Мамандықтар шығуы үшін RIASEC тестін немесе басқа екі тестті аяқта.', 'Чтобы появились профессии, закончи тест RIASEC или два других.', 'To see professions, finish the RIASEC test or two others.') }] };
  const items = careers.map((career, index) => careerItem(career, index, context));
  const fields = new Set(items.map(item => item.field)).size;
  return { ...base, title: n(`Саған лайық ${items.length} мамандық`, `Профессии для тебя: ${items.length}`, `${items.length} professions for you`), subtitle: n(`${fields} түрлі саладан алдық. Тест нәтижеңе, ұнайтын пәніңе және арманыңа қарадық. Ең жақыны бірінші тұр.`, `Из разных сфер: ${fields}. Смотрели на тесты, любимые предметы и мечты. Самая близкая стоит первой.`, `From ${fields} fields, based on your tests, favourite subjects and dreams. The closest comes first.`), blocks: [
    { kind: 'cards', items },
    weak && { kind: 'note', heading: n('Бұл танысу тізімі', 'Это список для знакомства', 'This is a list to explore'), text: n('Жауаптарың бір-біріне жақын шықты, сондықтан бір бағыт анық бөлінбеді. Тізімнен өзіңе қызық көрінгенін таңдап, жақынырақ таныс.', 'Ответы близки друг к другу, и одно направление не выделилось. Выбери из списка то, что интересно, и познакомься поближе.', 'Your answers are close, so no single direction stands out. Pick what looks interesting and learn more.') },
    ...items,
  ] };
}

function nextSteps(careers, details) {
  const top = careers.slice(0, 3).map(career => details[career.group.code].title).join(', ');
  return { id: 'next', kicker: n('Келесі қадам', 'Следующий шаг', 'Next step'), title: n('Алдағы 30 күнде не істейсің', 'Что делать ближайшие 30 дней', 'What to do in the next 30 days'), subtitle: n('Тест жол көрсетеді, ал шешімді өзің қабылдайсың', 'Тест подсказывает путь, а решаешь ты', 'Tests point the way, you decide'), ...COLORS.next, scene: 'compass', blocks: [
    { kind: 'tiles', columns: 2, items: [
      { badge: '1', title: n('1-апта: оқы', 'Неделя 1: прочитай', 'Week 1: read'), text: n(`Алғашқы үш мамандықтың бетін сайттан оқы${top ? `: ${top}` : ''}. Ұнаған және ұнамаған жерін жаз.`, `Открой на сайте первые три профессии${top ? `: ${top}` : ''}. Запиши, что понравилось и что нет.`, `Read the pages of the first three professions${top ? `: ${top}` : ''}. Note what you liked and disliked.`) },
      { badge: '2', title: n('2-апта: байқап көр', 'Неделя 2: попробуй', 'Week 2: try'), text: n('Екі мамандықтың «Байқап көр» тапсырмасын жаса. Уақыт тез өтті ме, соған қара.', 'Выполни задание «Попробуй» для двух профессий. Заметь, быстро ли летело время.', 'Do the “Try it” task for two professions. Notice whether time flew.') },
      { badge: '3', title: n('3-апта: сұра', 'Неделя 3: спроси', 'Week 3: ask'), text: n('Сол жұмысты істейтін бір адаммен сөйлес: күні қалай өтеді, несі қиын, қайда оқыған.', 'Поговори с человеком этой профессии: как проходит день, что трудно, где учился.', 'Talk to someone who does the job: the day, the hard parts, where they studied.') },
      { badge: '4', title: n('4-апта: таңда', 'Неделя 4: выбери', 'Week 4: choose'), text: n('Профориентологпен бірге екі бағыт қалдыр. ҰБТ пәндері мен университеттерді салыстыр.', 'Вместе с профориентологом оставь два направления. Сравни предметы ЕНТ и университеты.', 'With your counsellor keep two directions and compare UNT subjects and universities.') }] },
    { kind: 'note', heading: n('Ата-анаға', 'Родителям', 'For parents'), text: n('Бұл есепті балаңызбен бірге оқыңыз. «Мынау саған ұқсай ма?» деп сұраңыз. Келіспейтін жерін белгілеп, профориентологқа айтыңыз. Нәтиже баланың өз жауабынан шықты, бір жылдан кейін өзгеруі мүмкін.', 'Прочитайте отчёт вместе с ребёнком. Спросите: «Это на тебя похоже?» Отметьте, с чем не согласны, и расскажите профориентологу. Результат построен на ответах самого ребёнка и через год может измениться.', 'Read this report together with your child. Ask: “Does this sound like you?” Mark what you disagree with and tell the counsellor. The result comes from the child’s own answers and may change in a year.') },
  ] };
}

// opened: keys of the tests this student has access to; null means all of them.
function cardOf({ latest, plain, model, traits, careers, name, details }) {
  const code = latest.get('types16')?.result?.code, type = plain.names.types16[code], [a] = model.top;
  const clear = model.sources.length > 0 && model.pct[a] - model.pct[model.top.at(-1)] >= 4;
  const strong = [...traits].sort((x, y) => y.score - x.score).slice(0, 3).map(trait => trait.name);
  const near = clear ? model.top.slice(0, 3).filter((key, index) => index < 2 || model.pct[key] >= 50).map(key => plain.directions[key][0]) : [];
  return { name, title: type ? type[0] : near[0] || n('Менің жолым', 'Мой путь', 'My way'), tagline: type ? `${code} · ${type[1]}` : near[1] || '', scene: characterOf(code) || 'map', groups: [
    { heading: n('Менде айқын көрінгені', 'Что во мне заметно', 'What stands out in me'), items: strong, color: '#c2571a' },
    { heading: n('Маған жақын бағыт', 'Мне близко', 'Close to me'), items: near, color: '#0d7a5f' },
    { heading: n('Қызық мамандықтар', 'Интересные профессии', 'Careers to explore'), items: careers.slice(0, 3).map(career => details[career.group.code].title), color: '#5b3fa8' },
  ].filter(group => group.items.length) };
}

export async function fullReport(sessions, resources, student = {}, opened = null) {
  const latest = latestSessions(sessions), name = student.first_name || '', plain = await loadPlain(resources);
  const result = recommend(latest), { model, careers } = result, details = await careerDetails(careers);
  const missing = MAIN_TESTS.filter(test => !latest.has(test.key) && (!opened || opened.includes(test.key)));
  const tests = orderedTests.filter(test => test.key !== 'anketa').map(test => testSection(test.key, latest.get(test.key)?.result, resources, plain, { name, testName: testName(test), brief: !MAIN_TESTS.includes(test) })).filter(Boolean);
  const traitsOf = Object.fromEntries(PORTRAITS.map(portrait => [portrait.id, portrait.traits.map(trait => readTrait(trait, latest, plain)).filter(Boolean)]));
  const traits = Object.values(traitsOf).flat(), context = { latest, resources, plain, model, traits, traitsOf, tests, missing, careers, name, details };
  const drawn = portraitSections(context), drive = tests.length ? driveSection({ ...context, number: drawn.length + 1 }) : null;
  const sections = [questionnaire(latest, resources, name), ...tests,
    ...(tests.length ? [together(context), ...drawn, drive, ...(model.sources.length ? workSections({ ...context, number: drawn.length + (drive ? 2 : 1) }) : [])] : []),
    careerSection(result, context), nextSteps(careers, details)]
    .filter(Boolean).map(section => ({ ...section, blocks: section.blocks.filter(Boolean) }));
  return { card: tests.length > 1 ? cardOf(context) : null, title: n('Менің жолым', 'Мой путь', 'My way'), subtitle: n('Кәсіби бағдар есебі', 'Отчёт по профориентации', 'Career guidance report'), sections, hasResults: latest.size > 0, careers };
}

/** The result of a single test in the same shape as the full report. */
export async function testReport(key, session, resources, student = {}) {
  const plain = await loadPlain(resources), testTitle = nameOf(key);
  if (key === 'anketa') {
    const section = questionnaire(new Map([['anketa', session]]), resources, student.first_name);
    return { title: testTitle, subtitle: '', sections: [{ ...section, blocks: [...section.blocks, aboutBlock('anketa')] }], hasResults: true, careers: [] };
  }
  const section = testSection(key, session?.result, resources, plain, { name: student.first_name || '', testName: testTitle });
  return section && { title: testTitle, subtitle: n('Тест нәтижесі', 'Результат теста', 'Test result'), sections: [section], hasResults: true, careers: [] };
}
