// BAĞYT · the full report: questionnaire → every test → what the tests say together → five portraits → professions.
// A report is plain data: sections with blocks. blocks.js draws them on the screen, report-pdf.js in the PDF.
import { TESTS, getLang } from '../i18n.js?v=89';
import { MAIN_TESTS, testName } from '../test-plan.js?v=89';
import { ABOUT } from '../tests/about-tests.js?v=89';
import { specGroups, specUniversityNames } from '../spec/view.js?v=89';
import careerVisuals from '../spec/career-visuals.js?v=58';
import { say } from './test-sections.js?v=90';
import { testSection } from './test-report.js?v=197';
import { splitCombos } from './combo-box.js?v=190';
import { loadPlain } from './plain.js?v=89';
import { loadTalentBook } from './talent-report.js?v=197';
import { directionWeb } from './figures.js?v=78';
import { WHOLE, WHOLE_TITLES, WHOLE_PAIRS } from './whole-texts.js?v=81';
import { UNT_FIELDS, NEAR_WORDS, untDirections, pairsOf } from './unt-fields.js?v=90';
import { PORTRAITS } from './portrait-texts.js?v=81';
import { scale, list } from './evidence.js?v=184';
import { recommend } from './recommend.js?v=185';
import { talentWork, traitWork } from './career-portrait.js?v=187';
import { talentReasons } from './talent-fit.js?v=185';
import { TALENTS } from '../tests/qabilet.js?v=184';
import { typeReasons } from './type-fit.js?v=82';

const L = (kk, ru, en) => [kk, ru, en];
const n = (...parts) => say(parts);
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const lower = text => /^\p{Lu}{2}/u.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
const nameOf = key => testName(TESTS.find(test => test.key === key));
const orderedTests = [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))];
const HIGH = 58, LOW = 43;
const COLORS = {
  together: { color: '#1f4e8c', dark: '#12315c', soft: '#e7eef8' }, character: { color: '#b45a1c', dark: '#6f3208', soft: '#fcefe5' },
  mind: { color: '#2c6fb5', dark: '#174273', soft: '#e7f0fa' }, people: { color: '#b33f6a', dark: '#6c1f3d', soft: '#fbeaf1' },
  drive: { color: '#7a4bb0', dark: '#472770', soft: '#f2ebfa' }, work: { color: '#0d7a5f', dark: '#064a39', soft: '#e3f4ee' },
  careers: { color: '#1f5f9e', dark: '#12385f', soft: '#e7f0f9' }, next: { color: '#b07d0e', dark: '#6d4d08', soft: '#fcf4df' },
  goals: { color: '#2f7d8c', dark: '#174b55', soft: '#e6f3f5' }, notes: { color: '#5d6f80', dark: '#33424f', soft: '#eef2f5' },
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
  ['flow', L('Уақыт қалай өткенін байқамайтын ісің', 'За чем забываешь о времени', 'What makes you lose track of time')], ['dream_jobs', L('Қызық көрінетін мамандықтар', 'Интересные тебе профессии', 'Careers you find interesting')],
  ['unt_pair', L('ҰБТ пәндерің', 'Предметы ЕНТ', 'UNT subjects')], ['top_values', L('Жұмыста ең керегі', 'Главное в работе', 'What matters most at work')],
  ['after_school', L('Мектептен кейінгі жоспарың', 'План после школы', 'Plan after school')], ['place', L('Қайда жұмыс істегің келеді', 'Каким видишь рабочее место', 'The workplace you imagine')],
  ['parents_view', L('Ата-анаң не дейді', 'Что думают родители', 'What your parents think')], ['help_needed', L('Қандай көмек керек', 'Какая помощь нужна', 'What help you need')],
];
function questionnaire(latest, resources, name) {
  const items = ASKED.map(([id, title]) => ({ title: say(title), text: capital(answer(latest, resources, id).map(lower).join(', ')) })).filter(item => item.text);
  const who = name || n('Сен', 'Ты', 'You');
  return { id: 'anketa', kicker: n('Анкета', 'Анкета', 'Questionnaire'), title: name ? n(`${name} туралы`, `О себе: ${name}`, `About ${name}`) : n('Өзің туралы', 'О себе', 'About you'), subtitle: n('Өзің туралы не айттың', 'Всё начинается с твоих слов', 'Everything starts with your own words'), ...pick(ABOUT.anketa), emblem: 'anketa', blocks: items.length ? [
    { kind: 'portrait', paras: intro(latest, resources, who) },
    { kind: 'tiles', plainText: true, columns: items.length > 8 ? 3 : 2, heading: n('Сенің жауаптарың', 'Твои ответы', 'Your answers'), items },
  ] : [{ kind: 'note', heading: n('Анкета әлі толтырылмаған', 'Анкета ещё не заполнена', 'The questionnaire is not filled in yet'), text: n('Алдымен анкетаны толтыр: одан кейін ғана мамандықтар дұрыс таңдалады.', 'Сначала заполни анкету: без неё профессии подобрать точно не получится.', 'Fill in the questionnaire first; careers cannot be matched well without it.') }] };
}
const pick = ({ color, dark, soft }) => ({ color, dark, soft });
function intro(latest, resources, who) {
  const got = id => answer(latest, resources, id).map(lower).join(', ');
  const sure = Number(latest.get('anketa')?.answers?.sure), scaleMax = questionsOf(resources).find(item => item.id === 'sure')?.max || 5;
  return [
    got('three_words') && n(`${who}, достарың сені «${got('three_words')}» деп айтар еді. Бос уақытыңда көбіне мынамен айналысасың: ${got('free_time') || '—'}.`, `${who}, друзья сказали бы о тебе: «${got('three_words')}». В свободное время тебя чаще всего занимает: ${got('free_time') || '—'}.`, `${who}, friends would call you: “${got('three_words')}”. In your free time: ${got('free_time') || '—'}.`),
    got('fav_subjects') && n(`Мектепте ұнайтыны: ${got('fav_subjects')}.`, `В школе нравится: ${got('fav_subjects')}.`, `At school you like: ${got('fav_subjects')}.`) + (got('hard_subjects') ? ' ' + n(`Қиыны: ${got('hard_subjects')}.`, `Трудно: ${got('hard_subjects')}.`, `Hard: ${got('hard_subjects')}.`) : ''),
    got('dream_jobs') && n(`Қазір ойыңда мына мамандықтар бар: ${got('dream_jobs')}.`, `Сейчас ты думаешь о профессиях: ${got('dream_jobs')}.`, `Careers on your mind now: ${got('dream_jobs')}.`) + (Number.isFinite(sure) ? ' ' + (sure / scaleMax >= 0.7 ? n('Таңдауыңа сенімдісің.', 'В выборе ты уверен.', 'You feel sure about the choice.') : n('Бірақ таңдауыңа әлі толық сенімді емессің. Оқасы жоқ, көп адам осындай.', 'Но полной уверенности пока нет, и это нормально.', 'You are not fully sure yet, and that is normal.')) : ''),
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
const levelWord = level => ({ high: n('айқын', 'выражено ярко', 'strong'), mid: n('орташа', 'средне', 'medium'), low: n('төмендеу', 'ниже среднего', 'low') })[level];

// Pairs of results that pull in different directions and need a decision from the student.
function tensions(latest, traits) {
  const trait = id => traits.find(item => item.id === id)?.level;
  const at = (test, key) => scale(latest, test, key);
  const over = (a, b, gap = 25) => a != null && b != null && a - b >= gap;
  return [
    trait('influence') === 'high' && trait('energy') === 'low' && n('Басқарғың келеді, бірақ көп адамның ортасында шаршайсың. Шағын топты басқарсаң, екеуіне де ыңғайлы болады.', 'Тебе хочется руководить, но от большой компании ты устаёшь. Роль лидера небольшой группы или одного направления сохранит и то и другое.', 'You want to lead but tire in big groups. Leading a small team or one area keeps both.'),
    over(at('riasec', 'I'), at('abilities', '0')) && n('Зерттеу саған қызық, ал талдау дағдыңды төмен бағаладың. Қызығушылық бар жерде дағды жаттығумен келеді: айына бір зерттеу жобасын аяқта.', 'Исследовать тебе интересно, а навык анализа ты оценил низко. Где есть интерес, навык приходит с практикой: доводи до конца один мини-проект в месяц.', 'You enjoy research but rated your analysis low. Where there is interest, skill comes with practice: finish one small research project a month.'),
    over(at('riasec', 'A'), at('abilities', '3')) && n('Шығармашылық қызық, бірақ дағдыңа әзірге сенбейсің. Жұмыстарыңды бір қалтаға жинап, үш айдан кейін алғашқысымен салыстыр.', 'Творчество привлекает, но в навыке ты пока не уверен. Собирай работы в одну папку и через три месяца сравни с первыми.', 'Creative work attracts you but you doubt your skill. Keep your works in one folder and compare them with the first in three months.'),
    over(at('riasec', 'S'), at('abilities', '1')) && n('Адамға көмектескің келеді, ал сөйлесу дағдыңды төмен қойдың. Кіші сыныпқа көмектессең немесе ерікті болсаң, бұған тез үйренесің.', 'Ты хочешь помогать людям, а навык общения оценил ниже. Помощь младшим или волонтёрство быстро сократят разрыв.', 'You want to help people but rated your communication lower. Helping younger pupils or volunteering closes that gap fast.'),
    over(at('values', '0'), 65, 0) && over(at('work_prefs', '3'), 65, 0) && n('Еркіндік те, анық тәртіп те керек дейсің. Ондай орта бар: мақсаты мен мерзімі нақты, ал тәсілін өзің таңдайтын жоба.', 'Тебе нужны и свобода, и чёткий порядок. Такая среда есть: проект с ясной целью и сроком, где способ выбираешь ты.', 'You want both freedom and clear order. Such places exist: projects with a fixed goal and deadline where you choose the method.'),
    over(at('values', '3'), 65, 0) && over(at('values', '2'), 65, 0) && n('Табыс та, адамға пайда да маңызды. Екеуін де беретін салалар бар: стоматология, IT-өнім, құқық, білім беру бизнесі.', 'Важны и доход, и польза людям. Они сходятся, например, в стоматологии, IT-продуктах, праве, образовательном бизнесе.', 'Income and usefulness both count for you. They meet in dentistry, IT products, law or education business, for example.'),
    trait('novelty') === 'high' && trait('order') === 'low' && n('Идея көп, аяқталғаны аз болуы мүмкін. Бір уақытта екі жобадан артық бастама.', 'Идей много, а законченного может быть мало. Не веди больше двух проектов сразу.', 'You may have many ideas and few finished ones. Do not run more than two projects at once.'),
    trait('care') === 'high' && trait('calm') === 'low' && n('Адамның қайғысын жүрегіңе жақын аласың. Көмек мамандығын таңдасаң, демалу мен қолдау тәртібін қатар үйрен.', 'Чужую боль ты принимаешь близко к сердцу. Выбирая помогающую профессию, сразу учись отдыхать и просить поддержки.', 'You take others’ pain to heart. If you choose a helping profession, learn to rest and ask for support as well.'),
  ].filter(Boolean);
}


// ---------- all tests in one analysis
const LETTER = { high: 'h', mid: 'm', low: 'l' };
const VOWEL = 'аәоөұүыіеэяюуийрл';
/** «мейірім мен сабыр», «есеп пен талдау»: the Kazakh "and" follows the last sound of the first word. */
const withAnd = (first, second) => getLang() === 'ru' ? `${first} и ${second}` : getLang() === 'en' ? `${first} and ${second}`
  : `${first} ${VOWEL.includes(first.at(-1)) ? 'мен' : 'мнңзж'.includes(first.at(-1)) ? 'бен' : 'пен'} ${second}`;
// Phrases that already hold an "and" (есеп пен талдау) are joined with «және», not with one more «пен».
const joined = names => getLang() === 'kk' && names.length > 1 && names.some(name => / [пбм]ен /.test(name)) ? `${names.slice(0, -1).join(', ')} және ${names.at(-1)}` : names.length < 2 ? names[0] || '' : names.length === 2 ? withAnd(...names) : `${names.slice(0, -2).join(', ')}, ${withAnd(...names.slice(-2))}`;

function wholeSection({ latest, resources, plain, traits, tests, missing, directions, name }) {
  const texts = WHOLE[getLang()], find = id => traits.find(trait => trait.id === id), code = latest.get('types16')?.result?.code, type = plain.names.types16[code];
  const words = answer(latest, resources, 'three_words').map(lower), values = answer(latest, resources, 'top_values').map(lower), flow = answer(latest, resources, 'flow')[0];
  // Equal scores follow the order of the names, as on the page of the test itself.
  const topTwo = (test, names) => Object.keys(names).filter(key => Number.isFinite(latest.get(test)?.result?.pct?.[key])).sort((a, b) => latest.get(test).result.pct[b] - latest.get(test).result.pct[a]).slice(0, 2);
  const five = topTwo('personality', plain.names.personality).map(key => plain.names.personality[key].toLowerCase());
  const interest = topTwo('riasec', plain.names.riasec).map(key => lower(plain.directions[key][0]));
  const social = scale(latest, 'personality', 'extraversion'), differs = type && social != null && (code[0] === 'I' ? social >= 62 : social <= 42);
  const sorted = [...traits].sort((a, b) => b.score - a.score), best = sorted.slice(0, 2), low = sorted.filter(trait => !['energy', 'images', 'practice'].includes(trait.id)).at(-1);
  const opening = [
    words.length > 0 && n(`${name ? name + ', достарың' : 'Достарың'} сені «${words.join(', ')}» деп сипаттайды.`, `${name ? name + ', друзья' : 'Друзья'} говорят о тебе: «${words.join(', ')}».`, `Friends describe you as “${words.join(', ')}”.`),
    type && n(`16 тип тестінде сен «${type[0]}» (${code}) болып шықтың.`, `По тесту 16 типов ты «${type[0]}» (${code}).`, `The 16 types test calls you ${type[0]} (${code}).`),
    five.length > 1 && n(`Мінез тестінде ең жоғары шыққаны — ${joined(five)}.`, `В тесте характера выше всего ${joined(five)}.`, `In the character test ${joined(five)} came out highest.`),
    interest.length > 1 && n(`Ал саған ең қызық екі іс: ${joined(interest)}.`, `А интересует тебя больше всего вот что: ${joined(interest)}.`, `Your interests lean to ${joined(interest)}.`),
  ].filter(Boolean).join(' ');
  const parts = texts ? Object.entries(WHOLE_PAIRS).map(([key, [first, second]]) => {
    const a = find(first), b = find(second);
    if (!a || !b) return null;
    const text = texts[key][LETTER[a.level] + (key === 'hard' ? b.level === 'high' ? 'h' : 'l' : LETTER[b.level])];
    const note = key === 'self' && differs && (code[0] === 'I'
      ? n('Бір тест сені тыныш, екіншісі көпшіл деді. Екеуі де дұрыс болуы мүмкін: адаммен оңай сөйлесесің, ал демалу үшін оңаша уақыт керек.', 'Один тест назвал тебя тихим человеком, другой общительным. Верно может быть и то и другое: с людьми тебе легко, а отдыхаешь наедине с собой.', '')
      : n('Бір тест сені көпшіл, екіншісі тыныш деді. Екеуі де дұрыс болуы мүмкін: таныс ортада ашыласың, бейтаныс жерде бақылап отырасың.', 'Один тест назвал тебя общительным человеком, другой тихим. Верно может быть и то и другое: среди своих ты открыт, среди незнакомых больше наблюдаешь.', ''));
    return { title: say(WHOLE_TITLES[key]), text: [text, note].filter(Boolean).join(' ') };
  }).filter(Boolean) : [];
  const matters = [
    values.length && n(`Болашақ жұмыстан ең алдымен мынаны күтесің: ${joined(values)}.`, `От будущей работы ты прежде всего ждёшь: ${joined(values)}.`, `From future work you expect first of all: ${joined(values)}.`),
    flow && n(`Уақыттың қалай өткенін қашан байқамай қаласың деген сұраққа «${lower(flow)}» деп жауап бердің.`, `В анкете ты пишешь, что забываешь о времени за таким делом: «${lower(flow)}».`, `You lose track of time doing this: “${lower(flow)}”.`),
    values.length > 0 && n('Таңдаған жұмысыңда осының бәрі болса, қиын күнде де тастап кетпейсің.', 'Если в работе будет всё это, ты не бросишь её и в трудный день.', 'Work that has both will hold you on hard days too.'),
  ].filter(Boolean);
  if (matters.length > 1) parts.push({ title: n('Саған не маңызды', 'Что для тебя важно', 'What matters to you'), text: (values.length && flow ? matters : matters.slice(0, 2)).join(' ') });
  if (best.length > 1) parts.push({ title: n('Осының бәрін қоссақ', 'Если сложить всё вместе', 'All together'), text: [
    n(`==Ең мықты жағың — ${joined(best.map(trait => trait.name.toLowerCase()))}.==`, `==Твоя главная опора: ${joined(best.map(trait => trait.name.toLowerCase()))}.==`, `==You can rely most on ${joined(best.map(trait => trait.name.toLowerCase()))}.==`),
    low && !best.includes(low) && low.score < 50 && n(`Әлі де жаттығу керек жағың — ${low.name.toLowerCase()}. Күнде аз-аздан жаттықсаң, өседі.`, `Больше тренировки требует ${low.name.toLowerCase()}: это растёт от маленьких ежедневных дел.`, `Practise ${low.name.toLowerCase()} a little every day.`),
    directions.length > 1 && n(`Мамандық таңдағанда алдымен мына екі саланы қара: ${joined(directions.slice(0, 2).map(row => lower(say(row.field.short))))}. Неге осылай екенін кәсіби портретіңнен оқисың.`, `Выбирая профессию, сначала посмотри в две стороны: ${joined(directions.slice(0, 2).map(row => lower(say(row.field.short))))}. Почему именно туда, читай в профессиональном портрете.`, `When choosing a profession, look first at ${joined(directions.slice(0, 2).map(row => lower(say(row.field.short))))}.`),
  ].filter(Boolean).join(' ') });
  return { id: 'together', kicker: n('Барлық тест бірге', 'Все тесты вместе', 'All tests together'), title: name ? n(`${name} қандай адам`, `${name}: какой это человек`, `Who ${name} is`) : n('Сен қандай адамсың', 'Какой ты человек', 'Who you are'), subtitle: n('Анкета мен барлық тесттің ортақ қорытындысы', 'Общий вывод анкеты и всех тестов', 'One conclusion from the questionnaire and all tests'), ...COLORS.together, emblem: 'whole', blocks: [
    { kind: 'portrait', paras: opening ? [opening] : [], parts },
    { kind: 'mini', heading: n('Барлық тест бойынша қасиеттерің', 'Твои качества по всем тестам', 'Your qualities across all tests'), rows: sorted.map(trait => ({ name: trait.name, score: trait.score })) },
    missing.length > 0 && { kind: 'note', heading: n('Әлі тапсырылмаған тест', 'Ещё не пройдено', 'Still to take'), text: missing.map(testName).join(', ') + '. ' + n('Осыны тапсырсаң, қорытынды дәлірек болады.', 'С ними вывод станет точнее.', 'With them the conclusion will be more precise.') },
  ] };
}

// ---------- the psychological portrait in detail
const PORTRAIT_TITLE = { character: L('Мінезің', 'Характер', 'Your character'), mind: L('Ойлауың мен оқуың', 'Мышление и учёба', 'Thinking and learning'), people: L('Адамдармен қарым-қатынасың', 'Отношения с людьми', 'You and other people') };
function topOf(latest, test, resources, count = 2) {
  const pct = latest.get(test)?.result?.pct, types = resources.DEFS[test]?.profile?.types;
  const rows = Object.entries(pct || {}).filter(([key, value]) => types?.[key] && Number.isFinite(value)).sort((a, b) => b[1] - a[1]);
  return rows.length > 1 && rows[0][1] - rows.at(-1)[1] >= 8 ? rows.slice(0, count).map(([key, score]) => ({ name: say(types[key].short || types[key].name), score, text: say(types[key].about) })) : [];
}
function portraitSection({ latest, resources, plain, traits, traitsOf }) {
  const inner = plain.enneagram[String(latest.get('enneagram')?.result?.top?.[0] ?? '')], role = answer(latest, resources, 'lead')[0];
  const measured = [...topOf(latest, 'motivation', resources), ...topOf(latest, 'values', resources)], pulls = tensions(latest, traits);
  const blocks = PORTRAITS.filter(({ id }) => traitsOf[id].length).map(({ id }) => ({ kind: 'portrait', heading: say(PORTRAIT_TITLE[id]), paras: [], parts: [
    ...[...traitsOf[id]].sort((a, b) => b.score - a.score).map(trait => ({ title: `${trait.name}: ${levelWord(trait.level)}`, text: [trait.text, plain.stories?.traits[trait.id][trait.level]].filter(Boolean).join(' ') })),
    id === 'people' && role && { title: n('Топтағы орның', 'Твоё место в команде', 'Your place in a team'), text: n(`Анкетада өзіңе жақын рөл деп мынаны таңдадың: «${lower(role)}». Топтық жобада алдымен осы рөлді ал, сонда өзіңді сенімді сезінесің.`, `В анкете ближе всего тебе роль «${lower(role)}». В групповом проекте начни с неё, так будет увереннее.`, `In the questionnaire you chose this role: “${lower(role)}”.`) },
  ].filter(Boolean) }));
  if (!blocks.length) return null;
  if (inner || measured.length) blocks.push({ kind: 'portrait', heading: n('Саған не күш береді', 'Что даёт тебе силы', 'What gives you strength'), paras: [], parts: [
    inner && { title: n('Ең қатты қалайтының', 'Главное желание', 'Your main wish'), text: [inner.wants, inner.fears, inner.who.at(-1)].filter(Boolean).join(' ') },
    inner && { title: n('Күшің азайса', 'Если силы на исходе', 'When you run low'), text: inner.tip },
    ...measured.map(row => ({ title: row.name, text: row.text })) ].filter(Boolean) });
  return { id: 'portrait', kicker: n('Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'), title: n('Қасиеттерің жеке-жеке', 'Каждая черта подробнее', 'Each quality in detail'), subtitle: n('Әр қасиет өмірде қалай көрінеді және онымен не істеуге болады', 'Как каждая черта видна в жизни и что с ней делать', 'How each quality shows in life and what to do with it'), ...COLORS.character, emblem: 'portrait', talk: { heading: n('Өзіңе үш сұрақ', 'Три вопроса себе', 'Three questions for yourself'), questions: [n('Осы қасиеттердің қайсысы маған бұрын көмектесті?', 'Какая из этих черт мне уже помогала?', 'Which of these has helped me before?'), n('Қайсысын биыл өсіргім келеді?', 'Какую хочу развить в этом году?', 'Which one do I want to grow this year?'), n('Ең жақын адамым мені қалай сипаттар еді?', 'Как меня описал бы самый близкий человек?', 'How would the person closest to me describe me?')] }, blocks: [
    ...blocks, pulls.length > 0 && { kind: 'list', heading: n('Осы жерде ойланып ал', 'Здесь стоит подумать', 'Think about this'), items: pulls }] };
}

// ---------- the professional portrait: which ҰБТ directions the student leans to
function reasonsFor(row, { latest, ranked, model, plain }) {
  const inside = ranked.filter(item => item.all.some(([code]) => row.field.codes.includes(code)));
  const own = inside.filter(item => row.field.codes.includes(item.group.code));
  const liked = [...new Set(own.flatMap(item => item.liked))], hard = [...new Set(own.slice(0, 1).flatMap(item => item.hard))];
  const dims = [...new Set(own.slice(0, 2).flatMap(item => item.group.profile))].filter(key => model.pct[key] >= 52);
  const character = own.length ? typeReasons(latest, own[0].key).near : [];
  const traits = row.field.qualities.filter(key => scale(latest, 'personality', key) >= 62).map(key => plain.names.personality[key].toLowerCase());
  return [
    own.some(item => item.dream) && n('Анкетада осы саланың мамандығын өзің атадың.', 'В анкете ты называешь профессию из этой сферы.', 'You named a job from this field in the questionnaire.'),
    liked.length > 0 && n(`Ұнайтын не оңай пәнің осында керек: ${names(liked)}.`, `Здесь нужны предметы, которые тебе нравятся или легко даются: ${names(liked)}.`, `It uses subjects you like: ${names(liked)}.`),
    dims.length > 0 && n(`Күнделікті ісі саған қызық: ${dims.map(key => plain.directions[key][1]).join('; ')}.`, `Ежедневные дела здесь тебе интересны: ${dims.map(key => plain.directions[key][1]).join('; ')}.`, `The daily work interests you: ${dims.map(key => plain.directions[key][1]).join('; ')}.`),
    character.length > 0 && n(`Мінезіңе сай: мұнда ${character.map(say).join('; ')}.`, `Подходит твоему характеру: здесь ${character.map(say).join('; ')}.`, `It suits your character: here ${character.map(say).join('; ')}.`),
    traits.length > 0 && n(`Мұнда күнде керек қасиет сенде бар: ${joined(traits)}.`, `У тебя есть то, что здесь нужно каждый день: ${joined(traits)}.`, `You have what it needs daily: ${joined(traits)}.`),
    hard.length > 0 && n(`Ескеретін жері: ${names(hard)} саған қиын, ал бұл жақта ол керек болады.`, `Но учти: ${names(hard)} даётся тебе трудно, а здесь это понадобится.`, `Mind that ${names(hard)} is hard for you but needed here.`),
  ].filter(Boolean);
}
function workSections(context) {
  const { latest, resources, plain, model, traits, careers, details, directions, name } = context, clear = careers.length > 0;
  const base = { id: 'work', kicker: n('Ең маңызды бөлім', 'Самая важная часть', 'The most important part'), title: n('Кәсіби портретің', 'Профессиональный портрет', 'Your professional portrait'), ...COLORS.work, emblem: 'career', talk: { heading: n('Енді өзің жаз', 'Теперь твои мысли', 'Now your own words'), questions: [n('Қай бағыт маған ұнады және неге?', 'Какое направление мне понравилось и почему?', 'Which direction do I like and why?'), n('Қайсысы күмән тудырды?', 'Что вызывает сомнения?', 'What do I doubt?'), n('Профориентологтың кеңесі', 'Совет профориентолога', 'Advice from my counsellor')] } };
  if (!clear) return [{ ...base, subtitle: '', blocks: [{ kind: 'note', heading: n('Бағытың әлі анық емес', 'Направление пока не ясно', 'Your direction is not clear yet'), text: n('Жауаптарың барлық бағытта бірдей шықты немесе тест әлі аз. Бұл жаста жиі болады. Әр саладан бір істі байқап көр де, Холланд тестін қайта тапсыр.', 'Ответы по всем направлениям почти одинаковы или тестов пока мало. В этом возрасте так бывает часто. Попробуй по одному делу из каждой сферы и пройди тест Холланда ещё раз.', 'Your answers are almost the same for all directions or there are too few tests. Try one activity from each field and retake the interests test.') }] }];
  const trait = id => traits.find(item => item.id === id), top = directions.slice(0, 3), far = [...directions].reverse().filter(row => !careers.some(career => row.field.codes.includes(career.group.code))).slice(0, 2), title = row => say(row.field.name);
  const inField = row => careers.filter(career => row.field.codes.includes(career.group.code)).map(career => details[career.group.code].title);
  const strong = [...traits].filter(item => item.level === 'high').sort((a, b) => b.score - a.score).slice(0, 3).map(item => item.name.toLowerCase());
  const tests = [...new Set([...model.sources, ...(latest.has('anketa') ? ['anketa'] : [])])];
  const has = test => latest.get(test)?.result?.pct, second = has('types16') ? 'types16' : 'klimov', main = latest.get('qabilet')?.result?.version === 2 && latest.get('qabilet')?.result?.rank?.length === 34, equal = !main && has('riasec') && has(second);
  const mine = latest.get('anketa')?.answers?.unt_pair, subjects = answer(latest, resources, 'unt_pair')[0];
  const paras = [n(`${name ? name + ', барлық' : 'Барлық'} жауабыңды қосқанда, саған ең жақыны мына екі бағыт болып шықты: ${lower(title(top[0]))}, одан кейін ${lower(title(top[1]))}. ==Ұнайтын пәндерің де, мінезің де, қызығушылығың да осы екеуіне келеді.==`, `${name ? name + ', если' : 'Если'} сложить все ответы, впереди два направления: ${lower(title(top[0]))}, а следом ${lower(title(top[1]))}. ==В них сходятся любимые предметы, характер и интересы.==`, `All your answers together put two directions first: ${lower(title(top[0]))} and ${lower(title(top[1]))}.`)];
  if (strong.length) paras.push(n(`Жұмыста саған көмектесетін қасиеттерің: ${joined(strong)}. Мұны бірнеше тест көрсетті. Осы қасиеттер күнде керек болатын жерде тез өсесің, ал керек болмаса, жұмыс жақсы болса да, тез жалығасың.`, `На работу ты придёшь с такими качествами: ${joined(strong)}. Это показали несколько тестов. Там, где они нужны каждый день, ты будешь расти быстро, а там, где не нужны, заскучаешь даже на хорошем месте.`, `You bring ${joined(strong)} to work, as several tests show.`));
  const pace = { energy: { high: n('Күн сайын көп адаммен сөйлесетін жер.', 'Там, где каждый день много общения.', 'A place with many people every day.'), mid: n('Күннің бір бөлігі адамдармен, бір бөлігі оңаша өтетін жер.', 'Часть дня с людьми, часть наедине с делом.', 'Part of the day with people, part on your own.'), low: n('Тыныш жер, аз ғана таныс адаммен.', 'Тихое место и немного знакомых людей.', 'A quiet place with a few people you know.') },
    order: { high: n('Міндеті мен мерзімі алдын ала анық жұмыс.', 'Работа с понятными задачами и сроками.', 'Clear tasks and deadlines.'), mid: n('Негізгі жоспары бар, бірақ өзің шешетін жері де бар жұмыс.', 'Есть общий план, но есть и свобода решать.', 'A general plan with room for your own decisions.'), low: n('Кестесі еркін, күн сайын басқа іс болатын жұмыс.', 'Свободный график и разные дела каждый день.', 'A free schedule with something different each day.') } };
  const conditions = [
    trait('energy') && { title: n('Қандай ортада', 'В каком окружении', 'Surroundings'), text: pace.energy[trait('energy').level] },
    trait('order') && { title: n('Қандай тәртіпте', 'В каком режиме', 'Routine'), text: pace.order[trait('order').level] },
    answer(latest, resources, 'place')[0] && { title: n('Қай жерде', 'Где', 'Where'), text: n('Анкетада таңдағаның: ', 'Твой выбор в анкете: ', 'You chose: ') + lower(answer(latest, resources, 'place')[0]) + '.' },
    answer(latest, resources, 'top_values').length > 0 && { title: n('Не маңызды', 'Что важно', 'What matters'), text: capital(lowerAll(answer(latest, resources, 'top_values'))) + '.' },
  ].filter(Boolean);
  // ÄLEUET gives the working portrait by all 34 talents; without it the qualities of the tests do.
  const rank = latest.get('qabilet')?.result?.rank?.filter(key => TALENTS[key]) || [], work = rank.length === 34 && plain.talents ? talentWork(rank, plain.talents) : traitWork(traits);
  // One source for the place and the routine, so that two tests never contradict each other here.
  if (work.paras.length) conditions.splice(0, ['energy', 'order'].filter(trait).length);
  conditions.push(...work.tiles);
  // Which subject pair opens which of the recommended professions.
  const pairs = new Map();
  for (const career of careers) for (const pair of career.group.pairTitles || []) { const key = say(pair), item = pairs.get(key) || { key, jobs: [] }; item.jobs.push(details[career.group.code].title); pairs.set(key, item); }
  const table = [...pairs.values()].sort((a, b) => b.jobs.length - a.jobs.length), hard = answer(latest, resources, 'hard_subjects');
  const order = Object.keys(UNT_FIELDS), place = new Map(directions.map((row, index) => [row.key, index + 1]));
  return [{ ...base, subtitle: n(`${title(top[0])}. Одан кейін: ${lower(title(top[1]))}`, `${title(top[0])}. Затем: ${lower(title(top[1]))}`, `${title(top[0])}, then ${lower(title(top[1]))}`), blocks: [
    { kind: 'portrait', heading: n('Сен қандай маман бола аласың', 'Каким специалистом ты можешь стать', 'What kind of professional you can be'), paras: [paras[0], ...work.paras.length ? [work.paras.join(' ')] : paras.slice(1)] },
    work.sides,
    conditions.length > 0 && { kind: 'tiles', heading: n('Саған қандай жұмыс күні жайлы', 'Какой рабочий день тебе подойдёт', 'The working day that suits you'), columns: 2, items: conditions },
    { kind: 'figure', heading: n('ҰБТ-дағы мамандық бағыттарының қайсысы саған жақын', 'Какое направление профессий ЕНТ тебе ближе', 'Which UNT direction is closest'), figure: directionWeb(order.map(key => directions.find(row => row.key === key)).map(row => ({ short: say(row.field.short), near: row.near, color: row.field.color, place: place.get(row.key) }))),
      rows: directions.map((row, index) => ({ name: `${index + 1}. ${say(row.field.short)}`, score: Math.round(18 + 82 * row.near), word: say(NEAR_WORDS[row.level]), color: row.field.color })),
      note: n(`Мұны бір тесттен емес, бәрінен бірге шығардық: ${tests.map(nameOf).join(', ')}.${equal ? ' Ішінде ең көп әсер еткен екеуі: «' + nameOf('riasec') + '» және «' + nameOf(second) + '». Олардың үлесі тең.' : main && tests.length > 1 ? ' Ішінде ең көп әсер еткені: «' + nameOf('qabilet') + '».' : ''} Сызық ұзын болса, сол бағыт саған басқаларынан жақын. Бұл түсу мүмкіндігі емес, тек сенің жауаптарыңның реті.`, `Мы считали не по одному тесту, а по всем сразу: ${tests.map(nameOf).join(', ')}.${equal ? ' Больше всего влияют два теста: «' + nameOf('riasec') + '» и «' + nameOf(second) + '». Их доли равны.' : main && tests.length > 1 ? ' Больше всего влияет «' + nameOf('qabilet') + '».' : ''} Чем длиннее линия, тем ближе направление по сравнению с остальными. Это не шанс поступить, а порядок по твоим ответам.`, `This comes from all your answers together: ${tests.map(nameOf).join(', ')}.${equal ? ' Two tests count most, in equal shares: “' + nameOf('riasec') + '” and “' + nameOf(second) + '”.' : main && tests.length > 1 ? ' The one that counts most is “' + nameOf('qabilet') + '”.' : ''} A longer line means closer than your other directions. It is not a chance of admission.`) },
    ...top.map((row, index) => ({ kind: 'direction', number: index + 1, color: row.field.color, title: title(row), text: `${say(row.field.what)} ${say(row.field.suits)}`, labels: { why: n('Неге саған жақын', 'Почему тебе близко', 'Why it is close to you'), pairs: n('ҰБТ-да таңдайтын пәндер', 'Предметы ЕНТ', 'UNT subjects'), jobs: n('Саған ұсынатын мамандықтар', 'Что мы предлагаем отсюда', 'What we suggest here') },
      why: reasonsFor(row, context).slice(0, 4), pairs: pairsOf(row.key).slice(0, 4).map(item => say(item.title)).join('; '), jobs: inField(row).join(', ') })),
    getLang() !== 'en' && { kind: 'portrait', heading: n('Көз алдыңа елестет: бір жұмыс күні', 'Представь: один рабочий день', ''), paras: [], parts: top.slice(0, 2).map(row => ({ title: title(row), color: row.field.color, text: say(row.field.day) })) },
    table.length > 0 && { kind: 'table', heading: n('Қай пәнді таңдасаң, қай мамандыққа жол ашылады', 'Какие предметы открывают какие профессии', 'Which subjects open which professions'), widths: [0.36, 0.64], head: [n('ҰБТ-дағы екі бейіндік пән', 'Два профильных предмета ЕНТ', 'Two UNT profile subjects'), n('Саған ұсынылған мамандықтар', 'Предложенные тебе профессии', 'Professions suggested to you')], rows: table.map(row => [row.key, row.jobs.join(', ')]),
      note: mine && mine !== 'unknown' && subjects ? n(`Анкетада сен «${subjects}» деп таңдадың. Басқа жолдағы мамандық ұнаса, пәнді 11-сыныпқа дейін ауыстырып үлгеруге болады.`, `В анкете у тебя выбрано «${subjects}». Если понравится профессия из другой строки, успей поменять предмет до 11 класса.`, `You chose “${subjects}” in the questionnaire.`) : n('Пәніңді әлі таңдамасаң, алдымен ең көп мамандық тұрған жолға қара.', 'Если предметы ещё не выбраны, сначала посмотри на строку, где профессий больше всего.', 'If you have not chosen yet, look first at the row with the most professions.') },
    far.length > 0 && { kind: 'tiles', heading: n('Саған қиынырақ болуы мүмкін бағыттар', 'Направления, где может быть труднее', 'Directions that may be harder'), columns: 2, items: far.map(row => ({ tone: 'care', title: title(row), text: say(row.field.suits) + ' ' + n('Жауаптарыңа қарағанда, бұл бағыттар саған онша келмейді. Қатты қызықсаң, алдымен бір апта байқап көр.', 'Сейчас твои ответы от этого далеко. Если очень хочется, сначала попробуй неделю.', 'Your answers are far from it now. If you really want it, try it for a week first.') })) },
    work.steps,
    { kind: 'list', heading: n('Қазірден бастап не істеуге болады', 'Что можно начать уже сейчас', 'What you can start now'), items: [
      ...careers.slice(0, 3).map(career => say(career.family.trial)),
      hard.length > 0 && n(`${capital(lowerAll(hard))} саған қиын екен. Кесте бойынша ол пән керек болмайтын жолды таңдасаң да болады, ал керек болса, қазірден аптасына екі рет айналыс.`, `Трудно даётся: ${lowerAll(hard)}. Можно выбрать строку таблицы, где этот предмет не нужен, а если нужен, начни заниматься дважды в неделю уже сейчас.`, `${capital(lowerAll(hard))} is hard for you: choose a row without it or start practising twice a week now.`)].filter(Boolean) },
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
const YEARS = ['2024', '2025', '2026'];
/** Grants given and the lowest score that won one, for the last three years. Missing numbers stay missing. */
function grantRows(evidence, counts) {
  const none = '—', general = evidence?.scores?.GENERAL || {}, rural = evidence?.scores?.RURAL || {}, has = values => YEARS.some(year => Number.isFinite(values?.[year]));
  if (!has(general) && !has(rural) && !has(counts)) return { rows: [], note: n('Бұл топтың гранты мен балы ашық жарияланбаған. Өткен жылғы санды таңдаған университетіңнің қабылдау комиссиясынан сұра.', 'Гранты и баллы этой группы открыто не опубликованы. Спроси прошлогодние числа в приёмной комиссии вуза.', 'Grants and scores of this group are not published. Ask the admissions office.') };
  const rows = YEARS.map(year => [year, counts?.[year] ?? none, general[year] ?? none, rural[year] ?? none]);
  return { rows, note: rows.flat().includes(none) ? n('Сызықша — ол жылға ашық дерек жоқ.', 'Прочерк: за этот год открытых данных нет.', 'A dash means no published data for that year.') : '' };
}
/** Texts of the profession pages, so that the site and the report say the same. */
async function careerDetails(careers) {
  const lang = getLang();
  const counts = careers.length ? await readJson('./js/spec/grant-counts.json?v=75') : null;
  const old = lang === 'kk' && careers.length ? (await import('../spec/graduate-careers.js?v=56')).default : {};
  return Object.fromEntries(await Promise.all(careers.map(async ({ group }) => {
    const code = group.code, catalogue = groups.get(code);
    const [profile, evidence] = await Promise.all([lang === 'en' ? null : readJson(`./js/spec/profiles/${code}.json?v=77`), readJson(`./js/spec/eduser/${code}.json?v=75`)]);
    const page = profile?.[lang], roles = page?.roles || old[code]?.roles?.map(role => ({ title: role.title, task: role.task, place: role.workplace }))
      || (catalogue?.roles || []).map(role => ({ title: say(role[1]), task: say(role[2]), place: say(role[3]) }));
    const does = page ? [page.about[0], page.explain || page.about[1]].filter(Boolean) : [old[code]?.task || roles[0]?.task].filter(Boolean);
    const main = catalogue?.roles?.[0]?.[1];
    const shown = page?.roles.find(role => role.photo)?.photo;
    return [code, { photo: photoOf(code) || (shown && { src: `./${shown[0]}.webp`, tile: shown[1] }), title: ((page && roles[0]?.title) || (main && say(main)) || say(catalogue?.title || '')).replace(' (backend)', ''), roles: roles.slice(0, 4), does, process: page?.process || '', tasks: page && !page.process ? [page.does].flat().slice(0, 4) : [], grants: grantRows(evidence, counts?.[code]), uni: universities(catalogue, evidence) }];
  })));
}

const OBJECT = { N: L('табиғат', 'природа', 'nature'), T: L('техника', 'техника', 'technology'), H: L('адам', 'люди', 'people'), S: L('сан, мәтін, құжат', 'числа, тексты, документы', 'numbers, texts, documents'), A: L('өнер', 'искусство', 'art') };
const careerLabels = () => ({ about: n('Бұл қандай жұмыс', 'Что это за работа', 'What the job is'), does: n('Не істейді', 'Чем занимается', 'What they do'), roles: n('Ішіндегі бағыттар', 'Направления внутри', 'Paths inside this field'), place: n('Қайда жұмыс істейді', 'Где работает', 'Where they work'),
  why: n('Неге саған сай', 'Почему тебе подходит', 'Why it suits you'), care: n('Нені ескеру керек', 'О чём подумать', 'What to think about'), subjects: n('ҰБТ пәндері', 'Предметы ЕНТ', 'UNT subjects'), trial: n('Байқап көр', 'Попробуй', 'Try it'), process: n('Жұмыс қалай жүреді', 'Как идёт работа', 'How the work goes'),
  grants: n('Соңғы үш жылдың гранты', 'Гранты за три года', 'Grants in the last three years'), grantHead: [n('Жыл', 'Год', 'Year'), n('Берілген грант', 'Выдано грантов', 'Grants given'), n('Ең төмен балл', 'Минимальный балл', 'Lowest score'), n('Ауыл квотасымен', 'По сельской квоте', 'Rural quota')] });
function careerItem(career, index, { latest, model, resources, plain, details }) {
  const { group, family } = career, { photo, title, roles, does, tasks, process, grants, uni } = details[group.code];
  const pct = (test, key) => scale(latest, test, key);
  // Only scales above the student's own average count as a reason.
  const above = (test, keys) => { const all = Object.values(latest.get(test)?.result?.pct || {}).filter(Number.isFinite); return [...new Set(keys)].filter(key => pct(test, key) > mean(all)); };
  const minds = above('gardner', family.minds), character = typeReasons(latest, career.key), talents = talentReasons(latest, career.key);
  const talentNames = keys => keys.map(key => getLang() === 'en' ? `“${say(TALENTS[key].name)}”` : `«${say(TALENTS[key].name)}»`).join(', ');
  // One page holds one profession: a long list of reasons gets a shorter line about character.
  const suits = character.near.slice(0, career.dream || career.liked.length ? 1 : 2).map(say).join('; ');
  const strong = [...group.profile].filter(dim => model.pct[dim] >= 52), weak = [...group.profile].filter(dim => model.pct[dim] < 45);
  const why = [
    career.dream && n('Бұл саланы анкетада өзің атадың.', 'Эту сферу ты называешь в анкете.', 'You named this field in the questionnaire.'),
    talents.near.length > 0 && n(`Күшті талантың керек болады: ${talentNames(talents.near)}.`, `Пригодятся твои сильные таланты: ${talentNames(talents.near)}.`, `It uses your strong talents: ${talentNames(talents.near)}.`),
    strong.length && n(`Күнделікті ісі саған қызық: ${strong.map(dim => plain.directions[dim][1]).join('; ')}.`, `Ежедневные дела тебе интересны: ${strong.map(dim => plain.directions[dim][1]).join('; ')}.`, `It has plenty of what interests you: ${strong.map(dim => plain.directions[dim][1]).join('; ')}.`),
    minds.length && n(`Керек қабілетің бар: ${minds.map(key => plain.names.gardner[key].toLowerCase()).join(', ')}.`, `У тебя есть нужные способности: ${minds.map(key => plain.names.gardner[key].toLowerCase()).join(', ')}.`, `You have the abilities it needs: ${minds.map(key => plain.names.gardner[key].toLowerCase()).join(', ')}.`),
    above('klimov', [family.object]).length > 0 && n(`Немен жұмыс істегің келетініне сай: ${say(OBJECT[family.object])}.`, `Подходит тому, с чем тебе хочется работать: ${say(OBJECT[family.object])}.`, `It fits what you want to work with: ${say(OBJECT[family.object])}.`),
    character.near.length > 0 && n(`Мінезіңе сай: мұнда ${suits}.`, `Подходит твоему характеру: здесь ${suits}.`, `It suits your character: here ${suits}.`),
    career.liked.length && n(`Ұнайтын не оңай пәнің керек болады: ${names(career.liked)}.`, `Пригодится любимый или лёгкий предмет: ${names(career.liked)}.`, `It uses a subject you like or find easy: ${names(career.liked)}.`),
  ].filter(Boolean);
  const care = [
    weak.length && n(`Мына бөлігі саған онша қызық болмауы мүмкін: ${weak.map(dim => plain.directions[dim][1]).join('; ')}.`, `Часть работы тебе не очень интересна: ${weak.map(dim => plain.directions[dim][1]).join('; ')}.`, `Part of the work interests you less: ${weak.map(dim => plain.directions[dim][1]).join('; ')}.`),
    talents.far.length > 0 && n(`Мына талант сенде төменірек, ал мұнда жиі керек: ${talentNames(talents.far)}.`, `Этот талант у тебя ниже, а здесь он нужен часто: ${talentNames(talents.far)}.`, `This talent is lower in your list but often needed here: ${talentNames(talents.far)}.`),
    character.far.length > 0 && n(`Мінезіңе қиындау болуы мүмкін: мұнда ${character.far.map(say).join('; ')}.`, `Для твоего характера это может быть непросто: здесь ${character.far.map(say).join('; ')}.`, `This may be harder for your character: here ${character.far.map(say).join('; ')}.`),
    career.hard.length && n(`Анкетада қиын деген пәнің керек болады: ${names(career.hard)}.`, `Нужен предмет, который даётся тебе трудно: ${names(career.hard)}.`, `It needs a subject you find hard: ${names(career.hard)}.`),
    group.subjectMatch === false && n(`Анкетадағы ҰБТ пәндерің бұған сай емес. Керегі: ${group.pairTitles.map(say).join(' немесе ')}.`, `Выбранные предметы ЕНТ не подходят. Нужны: ${group.pairTitles.map(say).join(' или ')}.`, `Your UNT subjects do not fit. Needed: ${group.pairTitles.map(say).join(' or ')}.`),
  ].filter(Boolean);
  return { kind: 'career', labels: careerLabels(), number: index + 1, code: group.code, title, group: say(group.title), field: say(career.fieldName), photo, does, tasks, process, grants, roles,
    why: why.length ? why.slice(0, 4) : [n('Бұл саладан сенің жауаптарыңа ең жақыны осы.', 'Из этой сферы твоим ответам ближе всего именно она.', 'In this field it is the closest to your answers.')], care,
    subjects: group.pairTitles?.length ? group.pairTitles.map(say).join(n(' немесе ', ' или ', ' or ')) : '', uni, trial: say(family.trial) };
}

function careerSection(result, context) {
  const { careers, reason, weak } = result;
  const base = { id: 'careers', kicker: n('Мамандықтар', 'Профессии', 'Professions'), ...COLORS.careers, emblem: 'jobs' };
  if (!careers.length) return { ...base, title: n('Тізім әлі дайын емес', 'Список пока не готов', 'No list yet'), subtitle: '', blocks: [{ kind: 'note', heading: n('Не жетіспейді', 'Чего не хватает', 'What is missing'), text: reason === 'flat'
    ? n('Жауаптарың барлық бағытта бірдей шықты, сондықтан сенімді тізім жасай алмадық. Профориентологпен бірге қай іс ұнайтынын талқыла.', 'Ответы по всем направлениям одинаковы, поэтому надёжного списка не получилось. Обсуди с профориентологом, какие дела тебе нравятся.', 'Your answers are the same for all directions, so a reliable list is not possible. Discuss with your counsellor what you enjoy.')
    : n('Мамандықтар шығуы үшін Холланд тестін немесе «16 тұлға типі» тестін аяқта.', 'Чтобы появились профессии, закончи тест Холланда или «16 типов личности».', 'To see professions, finish the Holland test or the 16 personality types test.') }] };
  const items = careers.map((career, index) => careerItem(career, index, context));
  const fields = new Set(items.map(item => item.field)).size;
  return { ...base, title: n(`Саған лайық ${items.length} мамандық`, `Профессии для тебя: ${items.length}`, `${items.length} professions for you`), subtitle: n(`${fields} түрлі саладан алдық. Қызығушылығыңа, мінезіңе, ұнайтын пәніңе және арманыңа қарадық. Ең жақыны бірінші тұр.`, `Из разных сфер: ${fields}. Смотрели на интересы, характер, любимые предметы и мечты. Самая близкая стоит первой.`, `From ${fields} fields, based on your interests, character, favourite subjects and dreams. The closest comes first.`), blocks: [
    { kind: 'cards', items },
    weak && { kind: 'note', heading: n('Бұл танысу тізімі', 'Это список для знакомства', 'This is a list to explore'), text: n('Жауаптарың бір-біріне жақын шықты, сондықтан бір бағыт анық бөлінбеді. Тізімнен өзіңе қызық көрінгенін таңдап, жақынырақ таныс.', 'Ответы близки друг к другу, и одно направление не выделилось. Выбери из списка то, что интересно, и познакомься поближе.', 'Your answers are close, so no single direction stands out. Pick what looks interesting and learn more.') },
    ...items,
  ] };
}

function nextSteps(careers, details) {
  const top = careers.slice(0, 3).map(career => details[career.group.code].title).join(', ');
  return { id: 'next', kicker: n('Келесі қадам', 'Следующий шаг', 'Next step'), title: n('Алдағы төрт аптада не істейсің', 'Что делать ближайшие четыре недели', 'What to do in the next four weeks'), subtitle: n('Тест жол көрсетеді, ал шешімді өзің қабылдайсың', 'Тест подсказывает путь, а решаешь ты', 'Tests point the way, you decide'), ...COLORS.next, emblem: 'next', talk: { heading: n('Төрт аптадан кейін толтыр', 'Заполни через четыре недели', 'Fill in after four weeks'), questions: [n('Кіммен сөйлестім, ол не айтты?', 'С кем у меня был разговор и что я узнаю?', 'Who did I talk to and what did they say?'), n('Не байқап көрдім, ұнады ма?', 'Что из попробованного мне понравилось?', 'What did I try and did I like it?'), n('Ойым қалай өзгерді?', 'Как изменилось моё мнение?', 'How has my opinion changed?')] }, blocks: [
    { kind: 'tiles', columns: 2, items: [
      { badge: '1', title: n('1-апта: оқы', 'Неделя 1: прочитай', 'Week 1: read'), text: n(`Алғашқы үш мамандықтың бетін сайттан аш${top ? `: ${top}` : ''}. Ұнаған және ұнамаған жерін жазып ал.`, `Открой на сайте первые три профессии${top ? `: ${top}` : ''}. Запиши, что понравилось и что нет.`, `Read the pages of the first three professions${top ? `: ${top}` : ''}. Note what you liked and disliked.`) },
      { badge: '2', title: n('2-апта: байқап көр', 'Неделя 2: попробуй', 'Week 2: try'), text: n('Екі мамандықтың «Байқап көр» тапсырмасын жаса. Уақыт тез өтіп кетті ме, әлде сағатқа қарай бердің бе?', 'Выполни задание «Попробуй» для двух профессий. Время летело или ты смотришь на часы?', 'Do the “Try it” task for two professions. Notice whether time flew.') },
      { badge: '3', title: n('3-апта: сұра', 'Неделя 3: спроси', 'Week 3: ask'), text: n('Сол жұмысты істейтін бір адаммен сөйлес: күні қалай өтеді, несі қиын, қайда оқыған.', 'Поговори с человеком этой профессии: как проходит день, что трудно, где учился.', 'Talk to someone who does the job: the day, the hard parts, where they studied.') },
      { badge: '4', title: n('4-апта: таңда', 'Неделя 4: выбери', 'Week 4: choose'), text: n('Профориентологпен бірге екі бағыт қалдыр. ҰБТ пәндерін, грант балын және университеттерді салыстыр.', 'Вместе с профориентологом оставь два направления. Сравни предметы ЕНТ, баллы на грант и университеты.', 'With your counsellor keep two directions and compare UNT subjects, grant scores and universities.') }] },
    { kind: 'note', heading: n('Ата-анаға', 'Родителям', 'For parents'), text: n('Бұл кітапшаны балаңызбен бірге оқыңыз. «Мынау саған ұқсай ма?» деп сұраңыз. Келіспейтін жеріңіз болса, белгілеп, профориентологқа айтыңыз. Нәтиже баланың өз жауабынан шықты, сондықтан бір жылдан кейін өзгеруі мүмкін.', 'Прочитайте эту книжку вместе с ребёнком. Спросите: «Это на тебя похоже?» Отметьте, с чем не согласны, и расскажите профориентологу. Результат построен на ответах самого ребёнка и через год может измениться.', 'Read this booklet together with your child. Ask: “Does this sound like you?” Mark what you disagree with and tell the counsellor. The result comes from the child’s own answers and may change in a year.') },
  ] };
}

/** Pages to write on. They exist only in the printed booklet. */
function writingPages(careers, details) {
  const best = careers.map(career => ({ title: details[career.group.code].title, score: details[career.group.code].grants.rows.find(row => row[0] === '2026')?.[2] })).filter(item => Number.isFinite(item.score)).slice(0, 4);
  return [{ id: 'goals', print: true, kicker: n('Өзің толтыратын бет', 'Страница для тебя', 'Your own page'), title: n('Менің мақсатым', 'Моя цель', 'My goal'), subtitle: n('Қарындашпен жаз: ойың өзгерсе, түзете аласың', 'Пиши карандашом: передумаешь, исправишь', 'Use a pencil so that you can change it'), ...COLORS.goals, emblem: 'goals', blocks: [
    { kind: 'form', items: [
      { label: n('Мен таңдаған мамандық', 'Профессия, которую я выбираю', 'The profession I choose'), lines: 1 }, { label: n('Екінші нұсқам', 'Мой запасной вариант', 'My second option'), lines: 1 },
      { label: n('Түскім келетін университет', 'Университет, куда хочу поступить', 'The university I want'), lines: 1 }, { label: n('ҰБТ-дағы екі бейіндік пәнім', 'Мои два профильных предмета', 'My two UNT subjects'), lines: 1 },
      { label: n('Қазіргі балым', 'Мой балл сейчас', 'My score now'), lines: 1, half: true }, { label: n('Мақсат балым', 'Балл, который мне нужен', 'My target score'), lines: 1, half: true },
      { label: n('Неге дәл осы мамандық? Үш себебім', 'Почему именно она? Три причины', 'Why this one? Three reasons'), lines: 3 },
      { label: n('Маған не кедергі болуы мүмкін және оны қалай шешемін', 'Что может помешать и как я это решу', 'What may get in the way and how I will solve it'), lines: 2 },
      { label: n('Маған кім көмектесе алады', 'Кто может мне помочь', 'Who can help me'), lines: 1 } ] },
    best.length > 0 && { kind: 'note', heading: n('Салыстыруға', 'Для сравнения', 'To compare'), text: n(`2026 жылы грантқа түскен ең төмен балл: ${best.map(item => `${item.title} — ${item.score}`).join('; ')}. Бұл жалпы конкурстың балы, әр жылы өзгереді.`, `Минимальный балл на грант в 2026 году: ${best.map(item => `${item.title} — ${item.score}`).join('; ')}. Это общий конкурс, каждый год число меняется.`, `Lowest grant score in 2026: ${best.map(item => `${item.title} — ${item.score}`).join('; ')}. It changes every year.`) } ].filter(Boolean) },
  { id: 'tracker', print: true, kicker: n('Өзің толтыратын бет', 'Страница для тебя', 'Your own page'), title: n('Мақсат трекері', 'Трекер цели', 'Goal tracker'), subtitle: n('Әр айдың соңында бес минут бөліп толтыр', 'Заполняй в конце каждого месяца, это пять минут', 'Fill it in at the end of every month'), ...COLORS.goals, emblem: 'goals', blocks: [
    { kind: 'table', form: 11, heading: n('Ай сайынғы қадам', 'Шаг на каждый месяц', 'A step for every month'), widths: [0.16, 0.42, 0.3, 0.12], head: [n('Ай', 'Месяц', 'Month'), n('Осы айда не істеймін', 'Что сделаю', 'What I will do'), n('Не шықты', 'Что получилось', 'Result'), n('Бітті', 'Готово', 'Done')], rows: Array.from({ length: 6 }, () => ['', '', '', '☐']) },
    { kind: 'table', form: 9, heading: n('Сынақ ҰБТ-дағы балым', 'Мои баллы на пробном ЕНТ', 'My practice UNT scores'), widths: [0.16, 0.14, 0.14, 0.14, 0.14, 0.14, 0.14], head: [n('Күні', 'Дата', 'Date'), n('Қазақстан тарихы (20)', 'История Казахстана (20)', 'History (20)'), n('Оқу сауат. (10)', 'Грамотн. чтения (10)', 'Reading (10)'), n('Мат. сауат. (10)', 'Мат. грамотн. (10)', 'Maths (10)'), n('1-пән (50)', '1-й предмет (50)', 'Subject 1 (50)'), n('2-пән (50)', '2-й предмет (50)', 'Subject 2 (50)'), n('Барлығы (140)', 'Всего (140)', 'Total (140)')], rows: Array.from({ length: 6 }, () => Array(7).fill('')) },
    { kind: 'habits', heading: n('30 күндік әдет: істеген күніңді боя', '30 дней привычки: закрашивай каждый день', '30-day habits: colour the days you did it'), rows: [n('Бейіндік пәнге 40 минут', '40 минут профильному предмету', '40 minutes of my subject'), n('Мамандық туралы бір нәрсе оқу', 'Прочитать что-то о профессии', 'Read about the profession'), '', ''] },
  ] },
  { id: 'notes', print: true, kicker: n('Өзің толтыратын бет', 'Страница для тебя', 'Your own page'), title: n('Жазбаларым', 'Мои заметки', 'My notes'), subtitle: n('Сұрақ, ой, кездесуде естігенің', 'Вопросы, мысли, что прозвучало на встрече', 'Questions, thoughts, what I heard'), ...COLORS.notes, emblem: 'notes', blocks: [{ kind: 'lines' }] }];
}

function cardOf({ latest, plain, traits, careers, directions, name, details }) {
  const code = latest.get('types16')?.result?.code, type = plain.names.types16[code];
  const strong = [...traits].sort((x, y) => y.score - x.score).slice(0, 3).map(trait => trait.name), near = directions.slice(0, 2).map(row => say(row.field.name));
  return { name, title: type ? type[0] : say(directions[0]?.field.short || []) || n('Менің жолым', 'Мой путь', 'My way'), tagline: type ? `${code} · ${type[1]}` : near[1] || '', emblem: type ? 'types16' : 'whole', code, groups: [
    { heading: n('Менде айқын көрінгені', 'Что во мне заметно', 'What stands out in me'), items: strong, color: '#c2571a' },
    { heading: n('Маған жақын бағыт', 'Мне близко', 'Close to me'), items: near, color: '#0d7a5f' },
    { heading: n('Қызық мамандықтар', 'Интересные профессии', 'Careers to explore'), items: careers.slice(0, 3).map(career => details[career.group.code].title), color: '#5b3fa8' },
  ].filter(group => group.items.length) };
}

/** The texts of the current language; the long ÄLEUET texts are fetched only when that test is in the report. */
const textsFor = async (resources, talents) => {
  const [plain, book] = await Promise.all([loadPlain(resources), talents ? loadTalentBook() : null]);
  return book ? { ...plain, talents: book } : plain;
};

// opened: keys of the tests this student has access to; null means all of them.
export async function fullReport(sessions, resources, student = {}, opened = null) {
  const latest = latestSessions(sessions), name = student.first_name || '', plain = await textsFor(resources, latest.has('qabilet'));
  const result = recommend(latest), { model, careers, ranked = [], groups: scores } = result, details = await careerDetails(careers);
  const missing = MAIN_TESTS.filter(test => !latest.has(test.key) && (!opened || opened.includes(test.key)));
  const taken = orderedTests.filter(test => test.key !== 'anketa'), tests = taken.map(test => testSection(test.key, latest.get(test.key)?.result, resources, plain, { name, testName: testName(test), brief: !MAIN_TESTS.includes(test) })).filter(Boolean);
  const traitsOf = Object.fromEntries(PORTRAITS.map(portrait => [portrait.id, portrait.traits.map(trait => readTrait(trait, latest, plain)).filter(Boolean)]));
  const traits = Object.values(traitsOf).flat(), directions = scores ? untDirections(scores) : [];
  const context = { latest, resources, plain, model, ranked, traits, traitsOf, tests, missing, careers, directions, name, details };
  const sections = [questionnaire(latest, resources, name), ...tests,
    ...(tests.length ? [wholeSection(context), portraitSection(context), ...workSections(context)] : []),
    careerSection(result, context), nextSteps(careers, details), ...writingPages(careers, details)]
    .filter(Boolean).map(section => ({ ...section, blocks: section.blocks.filter(Boolean) }));
  return { card: tests.length > 1 ? cardOf(context) : null, title: n('Менің жолым', 'Мой путь', 'My way'), subtitle: n('Өзімді тану және мамандық таңдау кітапшасы', 'Книжка о том, кто я и какую профессию выбрать', 'A booklet about me and my future profession'), sections, hasResults: latest.size > 0, careers };
}

/** The result of a single test in the same shape as the full report. */
export async function testReport(key, session, resources, student = {}) {
  const plain = await textsFor(resources, key === 'qabilet'), testTitle = nameOf(key);
  if (key === 'anketa') {
    const section = questionnaire(new Map([['anketa', session]]), resources, student.first_name);
    return { title: testTitle, subtitle: '', sections: [section], hasResults: true, careers: [] };
  }
  const section = testSection(key, session?.result, resources, plain, { name: student.first_name || '', testName: testTitle });
  return section && { title: testTitle, subtitle: n('Тест нәтижесі', 'Результат теста', 'Test result'), sections: [section], hasResults: true, careers: [], ...splitCombos(section) };
}
