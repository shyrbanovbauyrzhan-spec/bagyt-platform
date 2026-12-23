// BAĞYT · the full report: questionnaire → every test → all tests together → four portraits → professions.
// Works in kk / ru / en. Sections are plain data, rendered here for the screen and in consultation-pdf.js for PDF.
import { TESTS, getLang } from '../i18n.js?v=39';
import { MAIN_TESTS, testName } from '../test-plan.js?v=54';
import { specGroups } from '../spec/view.js?v=58';
import { EXTRA } from '../tests/types16more.js?v=39';
import { say, testBlocks } from './test-sections.js?v=65';
import { PORTRAITS, NAMES, DIRECTIONS, LEVEL_WORD } from './portrait-texts.js?v=65';
import { scale, list } from './evidence.js?v=65';
import { recommend } from './recommend.js?v=65';

const L = (kk, ru, en) => [kk, ru, en];
const n = (...parts) => say(parts);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const lowerFirst = text => text.charAt(0).toLowerCase() + text.slice(1);
const section = (title, subtitle, blocks, extra) => ({ title, subtitle, blocks: blocks.filter(Boolean), ...extra });
const nameOf = key => testName(TESTS.find(test => test.key === key));
const orderedTests = [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))];
const HIGH = 58, LOW = 43;

export function latestSessions(sessions) {
  const latest = new Map();
  for (const row of sessions) if (row.status === 'completed' && !latest.has(row.test_key)) latest.set(row.test_key, row);
  return latest;
}

// ---------- questionnaire
const ASKED = ['free_time', 'flow', 'three_words', 'fav_subjects', 'easy_subjects', 'hard_subjects', 'unt_pair', 'dream_jobs', 'top_values', 'strengths', 'help_needed'];
function answersOf(latest, resources) {
  const raw = latest.get('anketa')?.answers;
  const questions = resources.ANKETA.levels.flatMap(level => level.q);
  return new Map(ASKED.flatMap(id => {
    const question = questions.find(item => item.id === id);
    const text = question ? list(raw?.[id]).map(item => say(question.options?.find(option => String(option.v) === item)?.label ?? item)).filter(Boolean).join(', ') : '';
    return text ? [[id, { question: say(question.text), text: text.slice(0, 300) }]] : [];
  }));
}

// ---------- all tests together
function readTrait(trait, latest) {
  // The first two sources measure the quality most directly; talent domains are averages of many items.
  const found = trait.evidence.flatMap(([test, key, inverted], index) => {
    const value = scale(latest, test, key, inverted);
    return value == null ? [] : [{ test, value, weight: key.startsWith('dom:') ? 0.5 : index < 2 ? 2 : 1 }];
  });
  if (!found.length) return null;
  const score = Math.round(found.reduce((sum, item) => sum + item.value * item.weight, 0) / found.reduce((sum, item) => sum + item.weight, 0));
  const spread = Math.max(...found.map(item => item.value)) - Math.min(...found.map(item => item.value));
  return { ...trait, found, score, spread, level: score >= HIGH ? 'high' : score <= LOW ? 'low' : 'mid' };
}
const sourcesText = found => {
  const byTest = new Map();
  for (const item of found) byTest.set(item.test, [...(byTest.get(item.test) || []), item.value]);
  return [...byTest].map(([test, values]) => `${nameOf(test)} ${Math.round(mean(values))}`).join(', ');
};

function pickName(rules, traits) {
  const sign = id => { const trait = traits.find(item => item.id === id); return trait ? (trait.level === 'high' ? 1 : trait.level === 'low' ? -1 : 0) : 0; };
  return rules.find(([, need]) => Object.entries(need).every(([id, value]) => sign(id) === value))?.[0] || NAMES.balanced;
}

function traitBlocks(traits) {
  return traits.map(trait => ({
    heading: `${say(trait.name)}: ${say(LEVEL_WORD[trait.level])}`,
    paras: [say(trait[trait.level]),
      n(`Дәлелі: ${sourcesText(trait.found)}.`, `Основание: ${sourcesText(trait.found)}.`, `Based on: ${sourcesText(trait.found)}.`)
      + (trait.spread >= 45 ? ' ' + n('Тесттер бұл жерде әртүрлі көрсетті, сондықтан бұл қасиет жағдайға қарай өзгеретін сияқты.', 'Тесты здесь расходятся, поэтому это качество, похоже, меняется от ситуации.', 'The tests disagree here, so this quality probably depends on the situation.') : '')],
  }));
}

const topOf = (latest, test, resources, count = 2) => {
  const pct = latest.get(test)?.result?.pct, types = resources.DEFS[test]?.profile?.types;
  const rows = Object.entries(pct || {}).filter(([key, value]) => types?.[key] && Number.isFinite(value)).sort((a, b) => b[1] - a[1]);
  return rows.length > 1 && rows[0][1] - rows.at(-1)[1] >= 8 ? rows.slice(0, count).map(([key, value]) => ({ key, value, type: types[key], name: say(types[key].short || types[key].name) })) : [];
};

function portraits(latest, resources, model, careers, studentName) {
  const output = PORTRAITS.map(portrait => ({ portrait, traits: portrait.traits.map(trait => readTrait(trait, latest)).filter(Boolean) }));
  const sections = output.map(({ portrait, traits }) => {
    if (!traits.length) return section(say(portrait.title), say(portrait.subtitle), [{ heading: n('Әзірге дерек жоқ', 'Пока нет данных', 'No data yet'),
      text: n('Бұл портретті ашу үшін 16 тұлға типі, Гарднер немесе Тұлғалық қасиеттер тестін тапсыр.', 'Чтобы открыть этот портрет, пройди тест «16 типов личности», «Гарднер» или «Черты личности».', 'Take the 16 types, Gardner or Personality traits test to open this portrait.') }], { portrait: portrait.id });
    const strongest = [...traits].sort((a, b) => b.score - a.score);
    const title = portrait.id === 'mind' ? (strongest[0].score - strongest.at(-1).score >= 8 || traits.length === 1 ? NAMES.mind[strongest[0].id] : NAMES.balanced) : pickName(NAMES[portrait.id], traits);
    const code = latest.get('types16')?.result?.code, type = EXTRA[code];
    const gardner = Object.entries(latest.get('gardner')?.result?.pct || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([key]) => key).filter(key => resources.DEEP[key]);
    const inner = topOf(latest, 'enneagram', resources, 1)[0], state = topOf(latest, 'egogram', resources, 1)[0];
    const role = answerLabel(latest, resources, 'lead');
    return section(say(portrait.title), say(portrait.subtitle), [
      { heading: say(title), text: summaryLine(studentName, strongest) },
      { heading: n('Көрсеткіштер', 'Показатели', 'Scores'), metrics: traits.map(trait => ({ key: trait.id, name: say(trait.name), score: trait.score })) },
      ...traitBlocks(traits),
      portrait.id === 'character' && inner && { heading: n('Ішкі қозғаушың', 'Внутренний мотив', 'Inner drive'), text: `${inner.name}. ${say(inner.type.long?.[0] || inner.type.about)}` },
      portrait.id === 'mind' && gardner.length && { heading: n('Саған тиімді оқу тәсілдері', 'Подходящие способы учиться', 'Study methods that suit you'), list: gardner.flatMap(key => resources.DEEP[key].study.slice(0, 2).map(say)) },
      portrait.id === 'mind' && type && { heading: n('Тақырыпты қалай бастайсың', 'С чего начинать тему', 'How to start a topic'), text: say(type.study) },
      portrait.id === 'people' && type && { heading: n('Топтағы рөлің', 'Твоя роль в команде', 'Your role in a team'), text: say(type.team) + (role ? ' ' + n(`Анкетада өзіңе жақын рөл деп мынаны белгіледің: «${role}».`, `В анкете ты выбрал роль: «${role}».`, `In the questionnaire you chose this role: “${role}”.`) : '') },
      portrait.id === 'people' && state && { heading: n('Сөйлескенде қай дауысың басым', 'Какой голос звучит в общении', 'Which voice leads when you talk'), text: `${state.name}. ${say(state.type.about)} ${say(state.type.lv?.[state.value >= 67 ? 'high' : state.value >= 34 ? 'mid' : 'low'])}` },
    ], { portrait: portrait.id, label: say(title) });
  });

  // The fourth portrait joins interests, motives, values and conditions.
  const values = topOf(latest, 'values', resources), motives = topOf(latest, 'motivation', resources), place = topOf(latest, 'work_prefs', resources);
  const lead = model.top.slice(0, 2);
  const clear = model.sources.length && model.pct[model.top[0]] - model.pct[model.top[5]] >= 4;
  const describe = rows => rows.map(row => `${row.name} (${row.value}). ${say(row.type.about)} ${say(row.type.long?.[0] || '')}`.trim());
  const jobTitle = clear ? `${say(DIRECTIONS[lead[0]][0])} + ${lowerFirst(say(DIRECTIONS[lead[1]][0]))}` : say(NAMES.balanced);
  sections.push(section(n('4-портрет. Кәсіби бейнең', 'Портрет 4. Профессиональный', 'Portrait 4. You at work'), n('Қызығушылығың, қозғаушы күшің және жұмыс ортаң', 'Интересы, мотивы и рабочая среда', 'Interests, motives and working conditions'), [
    { heading: jobTitle, text: clear ? n(`Барлық тест бірге екі әрекетті алға шығарды: ${say(DIRECTIONS[lead[0]][1])}; ${say(DIRECTIONS[lead[1]][1])}. Екеуі бір жұмыста кездесетін мамандық саған ұзақ уақыт қызық болады.`,
      `Все тесты вместе выдвинули вперёд два занятия: ${say(DIRECTIONS[lead[0]][1])}; ${say(DIRECTIONS[lead[1]][1])}. Профессия, где есть оба, будет интересна тебе дольше.`,
      `All tests together put two activities first: ${say(DIRECTIONS[lead[0]][1])}; ${say(DIRECTIONS[lead[1]][1])}. A profession with both will hold your interest longer.`)
      : n('Қызығушылықтарың әзірге бір деңгейде. Бұл жаста бұл жиі болады: алдымен әр саладан бір істі байқап көр.', 'Интересы пока на одном уровне. В этом возрасте так бывает часто: сначала попробуй по одному делу из разных сфер.', 'Your interests are level for now, which is common at this age. First try one activity from each field.') },
    { heading: n('Алты бағыт бойынша', 'По шести направлениям', 'Across six directions'), metrics: model.top.map(dim => ({ key: dim, name: say(DIRECTIONS[dim][0]), score: model.pct[dim] })) },
    values.length && { heading: n('Жұмыстан не күтесің', 'Чего ты ждёшь от работы', 'What you expect from work'), list: describe(values) },
    motives.length && { heading: n('Сені не қозғайды', 'Что тебя двигает', 'What drives you'), list: describe(motives) },
    place.length && { heading: n('Қай ортада жақсы жұмыс істейсің', 'Где тебе хорошо работается', 'Where you work well'), list: describe(place) },
    !values.length && !motives.length && !place.length && { heading: n('Бұл портретті толықтыру үшін', 'Чтобы дополнить портрет', 'To complete this portrait'), text: n('Мотивация, Құндылықтар және Жұмыс қалаулары тесттері тапсырылмаған немесе жауаптары тең. Олар саған қандай жұмыс орны жайлы екенін көрсетеді.', 'Тесты «Мотивация», «Ценности» и «Рабочие предпочтения» не пройдены или дали равные ответы. Они покажут, какое место работы тебе подойдёт.', 'The Motivation, Values and Work preferences tests are missing or gave equal answers. They show what kind of workplace suits you.') },
    careers.length && { heading: n('Осы бейнеге жақын мамандықтар', 'Близкие профессии', 'Professions close to this portrait'), text: careers.slice(0, 4).map(career => careerName(career.group)).join(', ') + '.' },
  ], { portrait: 'work', label: jobTitle }));
  return { sections, traits: output.flatMap(item => item.traits) };
}

function answerLabel(latest, resources, id) {
  const value = list(latest.get('anketa')?.answers?.[id])[0];
  const question = resources.ANKETA.levels.flatMap(level => level.q).find(item => item.id === id);
  return value ? say(question?.options?.find(option => String(option.v) === value)?.label || '') : '';
}
function summaryLine(studentName, traits) {
  const first = traits[0], last = traits.at(-1);
  const who = studentName ? studentName + ', ' : '';
  if (traits.length < 2 || first.score - last.score < 8) return n(`${who}бұл портреттегі қырларың бір-біріне жақын. Жағдайға қарай әртүрлі тәсіл қолдана аласың.`, `${who}стороны этого портрета у тебя близки. Ты можешь действовать по-разному в зависимости от ситуации.`, `${who}the sides of this portrait are close in you. You can act differently depending on the situation.`);
  return n(`${who}бұл портретте ең жоғары көрсеткішің «${say(first.name).toLowerCase()}» (${first.score}), ең төмені «${say(last.name).toLowerCase()}» (${last.score}).`, `${who}в этом портрете самый высокий показатель «${say(first.name).toLowerCase()}» (${first.score}), самый низкий «${say(last.name).toLowerCase()}» (${last.score}).`, `${who}your highest score in this portrait is “${say(first.name).toLowerCase()}” (${first.score}) and the lowest is “${say(last.name).toLowerCase()}” (${last.score}).`);
}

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

function combined(latest, model, traits, missing) {
  const tests = model.sources.length;
  const leaders = model.top.slice(0, 3).filter((dim, index) => index === 0 || model.pct[dim] >= 50);
  const evidence = leaders.map(dim => {
    const up = model.support[dim].filter(item => item.shift >= 4).map(item => nameOf(item.test));
    const down = model.support[dim].filter(item => item.shift <= -8).map(item => nameOf(item.test));
    return `${say(DIRECTIONS[dim][0])} (${model.pct[dim]}): ${say(DIRECTIONS[dim][1])}. `
      + (up.length ? n(`Растайтын тесттер: ${up.join(', ')}.`, `Подтверждают: ${up.join(', ')}.`, `Confirmed by: ${up.join(', ')}.`) : n('Бірде-бір тест анық растамады.', 'Ни один тест явно не подтвердил.', 'No test clearly confirms it.'))
      + (down.length ? ' ' + n(`Төмен көрсеткен: ${down.join(', ')}.`, `Ниже показали: ${down.join(', ')}.`, `Lower in: ${down.join(', ')}.`) : '');
  });
  const high = traits.filter(trait => trait.level === 'high').sort((a, b) => b.score - a.score).slice(0, 5);
  const low = traits.filter(trait => trait.level === 'low').sort((a, b) => a.score - b.score).slice(0, 3);
  const pulls = tensions(latest, traits);
  return section(n('Барлық тесттің жалпы талдауы', 'Общий анализ всех тестов', 'All tests together'), n('Тесттер бір-бірін қай жерде растайды', 'Где тесты подтверждают друг друга', 'Where the tests confirm each other'), [
    { heading: n('Қалай есептелді', 'Как посчитано', 'How it was calculated'), text: n(`Бұл бөлім ${tests} дереккөзді біріктіреді. Әр тестте алдымен өз орташаң табылады, сосын әр көрсеткіштің содан қанша жоғары не төмен екені қосылады. Сондықтан 50 — сенің өз орташаң, ал 50-ден жоғарысы басқа бағыттардан гөрі саған жақынырақ. Кәсіби қызығушылық тестінің салмағы ең үлкен.`,
      `Здесь объединено источников: ${tests}. В каждом тесте сначала находится твоё среднее, затем складывается, насколько каждый показатель выше или ниже него. Поэтому 50 — твой собственный средний уровень, а выше 50 — то, что тебе ближе остального. Наибольший вес у теста профессиональных интересов.`,
      `This part joins ${tests} source(s). In each test we find your own average, then add up how far each score is above or below it. So 50 is your own average and anything above it is closer to you than the rest. The career interest test has the greatest weight.`) },
    missing.length && { heading: n('Әлі тапсырылмаған негізгі тест', 'Осталось пройти', 'Core tests still to take'), text: missing.map(testName).join(', ') + '. ' + n('Олар қосылса, қорытынды нақтылана түседі.', 'С ними вывод станет точнее.', 'With them the conclusion will be more precise.') },
    tests && { heading: n('Алты бағыттың қосынды көрсеткіші', 'Сводный показатель по шести направлениям', 'Combined score for six directions'), metrics: model.top.map(dim => ({ key: dim, name: say(DIRECTIONS[dim][0]), score: model.pct[dim] })) },
    tests && { heading: n('Алдыңғы бағыттар неге шықты', 'Почему впереди именно они', 'Why these directions lead'), list: evidence },
    high.length && { heading: n('Бірнеше тест көрсеткен күшті қырларың', 'Сильные стороны по нескольким тестам', 'Strengths across tests'), list: high.map(trait => `${say(trait.name)} (${trait.score}). ${sourcesText(trait.found)}`) },
    low.length && { heading: n('Қолдау керек тұстар', 'Где нужна поддержка', 'Where support helps'), list: low.map(trait => `${say(trait.name)} (${trait.score}). ${sourcesText(trait.found)}`) },
    pulls.length && { heading: n('Нәтижелер екіге тартқан жерлер', 'Где результаты тянут в разные стороны', 'Where results pull apart'), list: pulls },
  ]);
}

// ---------- professions
const groups = new Map(specGroups().map(group => [group.code, group]));
const TIERS = [L('Саған ең жақыны', 'Ближе всего', 'Closest to you'), L('Жақсы сәйкес келеді', 'Хорошо подходит', 'A good match'), L('Салыстырып көруге', 'Для сравнения', 'Worth comparing')];
const SUBJECT = { math: L('математика', 'математика', 'maths'), physics: L('физика', 'физика', 'physics'), chem: L('химия', 'химия', 'chemistry'), bio: L('биология', 'биология', 'biology'), geo: L('география', 'география', 'geography'), it: L('информатика', 'информатика', 'informatics'), hist: L('тарих', 'история', 'history'), law: L('құқық негіздері', 'основы права', 'law'), kaz: L('қазақ тілі мен әдебиеті', 'казахский язык и литература', 'Kazakh'), rus: L('орыс тілі мен әдебиеті', 'русский язык и литература', 'Russian'), eng: L('ағылшын тілі', 'английский язык', 'English'), art: L('көркем еңбек', 'рисование', 'art'), music: L('музыка', 'музыка', 'music'), pe: L('дене шынықтыру', 'физкультура', 'PE') };
/** The job a pupil will recognise, followed by the official programme group. */
const careerName = group => {
  const job = say(groups.get(group.code)?.roles?.[0]?.[1] || ''), title = say(group.title);
  return job && job.toLowerCase() !== title.toLowerCase() ? `${job} (${title}, ${group.code})` : `${title} (${group.code})`;
};
const names = keys => keys.map(key => say(SUBJECT[key])).join(', ');

function careerBlocks(career, index, latest, model, resources, details) {
  const { group, family } = career, catalogue = groups.get(group.code), extra = getLang() === 'kk' ? details?.[group.code] : null;
  const roles = (catalogue?.roles || []).slice(0, 6);
  const titles = [...new Set([...roles.map(role => say(role[1])), ...(extra?.roles || []).map(role => role.title)])].filter(Boolean);
  const daily = extra?.task || say(roles[0]?.[2] || '');
  const pct = (test, key) => scale(latest, test, key);
  // Only scales above the student's own average count as a reason.
  const above = (test, keys) => { const all = Object.values(latest.get(test)?.result?.pct || {}).filter(Number.isFinite); return [...new Set(keys)].filter(key => pct(test, key) > mean(all)); };
  const minds = above('gardner', family.minds), wanted = above('values', family.values);
  const abilities = minds.map(key => `${say(resources.INTEL[key].name)} ${pct('gardner', key)}`).join(', ');
  const valued = wanted.map(key => say(resources.DEFS.values.profile.types[key].name)).join(', ').toLowerCase();
  const why = [
    career.dream && n('бұл бағытты анкетада өзің атадың', 'это направление ты сам назвал в анкете', 'you named this field in the questionnaire'),
    ...[...group.profile].filter(dim => model.pct[dim] >= 52).map(dim => {
      const own = pct('riasec', dim);
      return `${say(DIRECTIONS[dim][0]).toLowerCase()}: ${own == null ? n(`жалпы талдауда ${model.pct[dim]}`, `в общем анализе ${model.pct[dim]}`, `${model.pct[dim]} in the combined analysis`) : n(`қызығушылық тестінде ${own}, жалпы талдауда ${model.pct[dim]}`, `${own} в тесте интересов, ${model.pct[dim]} в общем анализе`, `${own} in the interest test, ${model.pct[dim]} combined`)}`;
    }),
    career.minds >= 5 && minds.length > 0 && n(`Гарднер тестінде осы кәсіпке керек қабілет жоғары: ${abilities}`, `в тесте Гарднера выше среднего нужные способности: ${abilities}`, `the Gardner test shows the abilities it needs: ${abilities}`),
    career.object >= 6 && n(`жұмыс нысаны саған жақын: ${say(resources.KTYPES[family.object].name)}`, `близок предмет труда: ${say(resources.KTYPES[family.object].name)}`, `the object of work suits you: ${say(resources.KTYPES[family.object].name)}`),
    career.liked.length && n(`ұнайтын не оңай пәнің керек: ${names(career.liked)}`, `пригодятся любимые или лёгкие предметы: ${names(career.liked)}`, `it uses subjects you like or find easy: ${names(career.liked)}`),
    career.values >= 6 && wanted.length > 0 && n(`маңызды деген құндылығыңа сай: ${valued}`, `отвечает твоим ценностям: ${valued}`, `it matches your values: ${valued}`),
  ].filter(Boolean);
  const weak = [...group.profile].filter(dim => model.pct[dim] < 45);
  const care = [
    weak.length && n(`күнделікті жұмыстың бір бөлігі (${weak.map(dim => say(DIRECTIONS[dim][1])).join('; ')}) саған әзірге онша қызық емес`, `часть ежедневной работы (${weak.map(dim => say(DIRECTIONS[dim][1])).join('; ')}) пока не очень тебе интересна`, `part of the daily work (${weak.map(dim => say(DIRECTIONS[dim][1])).join('; ')}) does not interest you much yet`),
    career.hard.length && n(`қиын деген пәнің керек: ${names(career.hard)}`, `нужен предмет, который ты назвал трудным: ${names(career.hard)}`, `it needs a subject you find hard: ${names(career.hard)}`),
    career.work <= -8 && n('жұмыс ортасы сен таңдаған жағдайдан өзгеше болуы мүмкін', 'рабочая среда может отличаться от той, что ты выбрал', 'the working environment may differ from what you prefer'),
    group.subjectMatch === false && n(`анкетада таңдаған ҰБТ жұбың бұл топқа келмейді, керегі: ${group.pairTitles.map(say).join(' немесе ')}`, `выбранная пара ЕНТ не подходит, нужна: ${group.pairTitles.map(say).join(' или ')}`, `your chosen UNT pair does not fit; it needs: ${group.pairTitles.map(say).join(' or ')}`),
  ].filter(Boolean);
  const points = (heading, items) => ({ heading, list: items.map(item => item.charAt(0).toUpperCase() + item.slice(1) + '.') });
  return [
    { sub: true, heading: `${index + 1}. ${careerName(group)}`, text: `${say(career.fieldName)} · ${say(TIERS[career.tier])}` },
    titles.length && { heading: n('Кім болып жұмыс істейсің', 'Кем можно работать', 'What you can become'), text: titles.slice(0, 7).join(', ') + '.' },
    daily && { heading: n('Күнделікті іс', 'Обычный день', 'Daily work'), text: daily },
    why.length ? points(n('Неге саған ұсынылды', 'Почему тебе', 'Why it is suggested'), why) : { heading: n('Неге саған ұсынылды', 'Почему тебе', 'Why it is suggested'), text: n('Бұл салада сенің жауаптарыңа ең жақын мамандық осы. Кең таңдау үшін берілді.', 'Это самая близкая к твоим ответам профессия своей сферы. Дана, чтобы расширить выбор.', 'This is the profession in its field closest to your answers, included to widen the choice.') },
    care.length && points(n('Алдымен нені ойлан', 'О чём подумать заранее', 'Think about this first'), care),
    { heading: n('Байқап көр', 'Попробуй', 'Try it'), text: say(family.trial) },
    { heading: n('Толығырақ', 'Подробнее', 'More'), links: [group, ...career.near.slice(0, 2)].map(item => ({ name: say(item.title), code: item.code })) },
  ].filter(Boolean);
}

function careerSection(result, latest, resources, details) {
  const { careers, model, reason, weak } = result;
  const title = n('Саған ұсынылатын мамандықтар', 'Рекомендуемые профессии', 'Recommended professions');
  if (!careers.length) return section(title, n('Әзірге тізім жасалмады', 'Список пока не составлен', 'No list yet'), [{ heading: n('Не жетіспейді', 'Чего не хватает', 'What is missing'), text: reason === 'flat'
    ? n('Жауаптарың барлық бағытта бірдей шықты, сондықтан сенімді тізім жасау мүмкін болмады. Профориентологпен бірге қай іс ұнайтынын нақты мысалмен талқыла және басқа тесттерді тапсыр.', 'Ответы одинаковы по всем направлениям, поэтому надёжный список составить нельзя. Обсуди с профориентологом конкретные дела, которые нравятся, и пройди другие тесты.', 'Your answers are equal across all directions, so a reliable list is not possible. Discuss concrete activities you enjoy with your counsellor and take other tests.')
    : n('Тізім үшін «Кәсіби қызығушылықтар (RIASEC)» тестін немесе кемінде екі басқа тестті аяқта.', 'Для списка пройди тест «Профинтересы (RIASEC)» или хотя бы два других.', 'To get a list, finish the Career interests (RIASEC) test or at least two others.') }]);
  const fields = [...new Set(careers.map(career => say(career.fieldName)))];
  return section(title, n(`${careers.length} мамандық, ${fields.length} сала`, `Профессий: ${careers.length}, сфер: ${fields.length}`, `${careers.length} professions from ${fields.length} fields`), [
    { heading: n('Тізім қалай жасалды', 'Как составлен список', 'How the list was made'), paras: [
      n('Реті барлық аяқталған тестке, ұнайтын пәндеріңе, ҰБТ жұбына және анкетада өзің атаған мамандыққа қарай шықты. Әр саладан бір, кейде екі мамандық алынды. Өнер мен дизайннан тек біреуі, саған ең жақыны берілді.', 'Порядок зависит от всех пройденных тестов, любимых предметов, пары ЕНТ и профессии, названной в анкете. Из каждой сферы взята одна, иногда две профессии. Из искусства и дизайна только одна, самая близкая.', 'The order depends on all completed tests, your favourite subjects, UNT pair and the profession you named. One or sometimes two come from each field; arts and design give only the closest one.'),
      weak && n('Жауаптарыңның айырмасы аз, сондықтан бұл тізімді шешім емес, танысу жоспары деп қара.', 'Различия в ответах невелики, поэтому считай список планом знакомства, а не решением.', 'The differences in your answers are small, so treat this list as an exploration plan.'),
    ].filter(Boolean) },
    { heading: n('Тізім', 'Список', 'The list'), list: careers.map((career, index) => `${index + 1}. ${careerName(career.group)} · ${say(career.fieldName)}`), plain: true },
    ...careers.flatMap((career, index) => careerBlocks(career, index, latest, model, resources, details)),
  ]);
}

function nextSteps(careers) {
  const top = careers.slice(0, 3).map(career => careerName(career.group)).join(', ');
  return section(n('Бағыт-бағдар: келесі 30 күн', 'Маршрут: ближайшие 30 дней', 'Your route: the next 30 days'), n('Тест бағыт береді, шешімді тәжірибе бекітеді', 'Тест даёт направление, решение проверяет опыт', 'Tests point the way, experience confirms it'), [
    { heading: n('Қадамдар', 'Шаги', 'Steps'), list: [
      careers.length ? n(`1-апта. Алғашқы үш мамандықтың бетін оқы: ${top}. Әрқайсысынан ұнаған және ұнамаған бір нәрсені жаз.`, `Неделя 1. Прочитай страницы первых трёх профессий: ${top}. По каждой запиши, что понравилось и что нет.`, `Week 1. Read the pages of the first three professions: ${top}. Note one thing you like and one you do not for each.`) : n('1-апта. Тапсырылмаған тесттерді аяқта.', 'Неделя 1. Заверши оставшиеся тесты.', 'Week 1. Finish the remaining tests.'),
      n('2-апта. Екі мамандықтың «Байқап көр» тапсырмасын орында. Уақыт қалай өткенін және қайта істегің келетінін белгіле.', 'Неделя 2. Выполни задания «Попробуй» для двух профессий. Отметь, как шло время и хочется ли повторить.', 'Week 2. Do the “Try it” tasks for two professions. Note how time passed and whether you want to repeat it.'),
      n('3-апта. Сол салада жұмыс істейтін бір адаммен сөйлес: күні қалай өтеді, не қиын, қалай оқыған.', 'Неделя 3. Поговори с человеком из этой сферы: как проходит день, что трудно, где учился.', 'Week 3. Talk to someone in that field: what a day looks like, what is hard, how they studied.'),
      n('4-апта. Профориентологпен екі бағытты қалдырып, ҰБТ пәндері мен университеттерді салыстыр.', 'Неделя 4. С профориентологом оставь два направления и сравни предметы ЕНТ и вузы.', 'Week 4. With your counsellor keep two directions and compare UNT subjects and universities.')] },
    { heading: n('Нәтижені қалай ұғу керек', 'Как понимать результат', 'How to read this'), text: n('Ұпай өз жауаптарыңнан шығады, ол қабілетіңнің шегі емес. Қызығушылық бір жылда өзгеруі мүмкін. Ата-анаңмен осы есепті бірге оқып, келіспейтін жеріңді белгіле.', 'Баллы получены из твоих ответов и не показывают предел способностей. Интересы могут измениться за год. Прочитай отчёт вместе с родителями и отметь, с чем не согласен.', 'Scores come from your own answers and do not mark the limit of your ability. Interests may change within a year. Read this with your parents and mark what you disagree with.') },
  ]);
}

// ---------- rendering
export function renderBlock(block) {
  const heading = block.sub ? `<h3 class="consult-sub">${esc(block.heading)}</h3>` : `<h3>${esc(block.heading)}</h3>`;
  const body = block.metrics ? `<ul class="consult-bars">${block.metrics.map(row => `<li><span>${esc(row.caption || row.name)}</span><b>${row.score}</b>
      <meter aria-label="${esc(row.name)}" min="0" max="100" value="${row.score}"></meter></li>`).join('')}</ul>`
    : block.links ? `<p class="consult-links">${block.links.map(({ name, code }) => `<a href="#/specialties/${encodeURIComponent(code)}">${esc(name)} ↗</a>`).join('')}</p>`
    : block.list ? `<ul class="consult-list${block.plain ? ' plain' : ''}">${block.list.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
    : (block.paras || [block.text]).map(text => `<p>${esc(text)}</p>`).join('');
  return `<div class="consult-block${block.sub ? ' starts' : ''}">${heading}${body}</div>`;
}

/** Full written result shown under the picture result of a single test. */
export function testResultHtml(key, result, resources, name) {
  const blocks = testBlocks(key, result, resources, { name, screen: true });
  return blocks.length ? `<section class="surface pad consultation"><h2>${esc(n('Толық талдау', 'Подробный разбор', 'Full analysis'))}</h2>${blocks.map(renderBlock).join('')}</section>` : '';
}

export async function fullReport(sessions, resources, student = {}) {
  const details = getLang() === 'kk' ? (await import('../spec/graduate-careers.js?v=56')).default : null;
  const latest = latestSessions(sessions);
  const name = student.first_name || '';
  const answers = answersOf(latest, resources);
  const missing = MAIN_TESTS.filter(test => !latest.has(test.key));
  const done = orderedTests.filter(test => test.key !== 'anketa' && latest.get(test.key)?.result);
  const result = recommend(latest);
  const drawn = portraits(latest, resources, result.model, result.careers, name);
  const start = section(n('Анкета', 'Анкета', 'Questionnaire'), n(`Негізгі тесттер: ${MAIN_TESTS.length - missing.length} / ${MAIN_TESTS.length}`, `Основные тесты: ${MAIN_TESTS.length - missing.length} / ${MAIN_TESTS.length}`, `Core tests: ${MAIN_TESTS.length - missing.length} / ${MAIN_TESTS.length}`),
    answers.size ? [...answers.values()].map(({ question, text }) => ({ heading: question, text })) : [{ heading: n('Анкета', 'Анкета', 'Questionnaire'), text: n('Анкета әлі толтырылмаған.', 'Анкета ещё не заполнена.', 'The questionnaire is not filled in yet.') }]);
  const sections = [
    start,
    ...done.map((test, index) => section(testName(test), n(`${index + 1}-тест`, `Тест ${index + 1}`, `Test ${index + 1}`), testBlocks(test.key, latest.get(test.key).result, resources, { name, brief: !MAIN_TESTS.includes(test) }), { flow: !MAIN_TESTS.includes(test) })).filter(item => item.blocks.length),
    ...(done.length ? [combined(latest, result.model, drawn.traits, missing), ...drawn.sections] : []),
    careerSection(result, latest, resources, details), nextSteps(result.careers),
  ];
  return {
    title: n('Толық кәсіби бағдар есебі', 'Полный отчёт по профориентации', 'Full career guidance report'),
    sections, hasResults: latest.size > 0, careers: result.careers,
    body: `<nav class="consult-index" aria-label="${esc(n('Есеп мазмұны', 'Содержание отчёта', 'Report contents'))}">${sections.map((item, index) =>
      `<button class="btn ghost small" type="button" data-consult-jump="${index}">${esc(item.title)}</button>`).join('')}</nav>`
      + sections.map((item, index) => `<section class="consult-page" id="consult-page-${index}"><p class="consult-kicker">${esc(item.subtitle)}</p><h2>${esc(item.title)}</h2>${item.blocks.map(renderBlock).join('')}</section>`).join(''),
  };
}
