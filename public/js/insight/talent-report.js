// BAĞYT · the ÄLEUET result: a map of 34 talents in four groups, a page for each of the first ten, half a page for the others,
// a psychological portrait, the profession directions and the professions. The texts of the talents are in tests/qab_book_*.js.
import { getLang } from '../i18n.js?v=89';
import { TALENTS, DOMAINS } from '../tests/qabilet.js?v=180';
import { CAREERS } from '../tests/qab_careers.js?v=90';
import { BRANCHES, PICTURES } from '../tests/qab_branches.js?v=92';
import { gallupName } from '../tests/qab_names.js?v=90';
import { careerGroups } from '../career-catalog.js?v=89';
import { UNT_FIELDS, NEAR_WORDS, spreadOf } from './unt-fields.js?v=90';
import { directionWeb } from './figures.js?v=78';
import { say } from './test-sections.js?v=90';

const n = (...parts) => say(parts);
const lower = text => /^[A-ZА-ЯӘҒҚҢӨҰҮҺІЁ]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
const joined = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} ${n('және', 'и', 'and')} ${list.at(-1)}`;
const nameOf = key => say(TALENTS[key].name);
const GROUPS = Object.keys(DOMAINS);

// ---------- texts
/** English has only the shorter texts of the first version. */
function englishBook() {
  const sentences = list => list.map(item => capital(say(item)).replace(/[.!]?$/, '.')).join(' ');
  return Object.fromEntries(Object.entries(TALENTS).map(([key, talent]) => [key, { tag: say(talent.tag), who: talent.long.map(say).join(' '), hard: sentences(talent.blind), grow: sentences(talent.tips), plus: talent.plus.slice(0, 4).map(item => capital(say(item))), about: say(talent.tag), mid: say(talent.mid), low: say(talent.low), line: say(talent.hi), tired: capital(say(talent.blind[0])).replace(/[.!]?$/, '.'), fuel: '' }]));
}
const books = {};
export function loadTalentBook() {
  const lang = getLang();
  return books[lang] ||= (lang === 'en' ? Promise.resolve(englishBook()) : (lang === 'ru' ? import('../tests/qab_book_ru.js?v=90') : import('../tests/qab_book_kk.js?v=90')).then(book => book.default)).catch(error => { delete books[lang]; throw error; });
}

// What two talents give together, by their groups; two wordings, so that neighbouring pages do not repeat each other.
const TOGETHER = {
  'exe exe': [['Екеуі де сені іске итермелейді, сондықтан ауыр тапсырманы адамдар көбіне саған сеніп береді.', 'Оба толкают тебя к делу, поэтому трудное задание чаще доверяют тебе.', 'Both push you to act, so people trust you with hard tasks.'],
    ['Екеуі қосылғанда ісің сирек шала қалады. Тек демалуды да жоспарыңа жазып қой.', 'Вместе они почти не оставляют дел незаконченными. Только и отдых внеси в план.', 'Together they rarely leave work unfinished. Plan your rest too.']],
  'exe inf': [['Бірі істі бітіртеді, екіншісі адамдарды соңыңнан ертеді. Сен бастаған топ нәтижеге жетеді.', 'Один доводит дело до конца, другой ведёт людей. Группа с тобой во главе приходит к результату.', 'One finishes the work, the other brings people along, so your group gets results.'],
    ['Айтқан сөзің мен істеген ісің қатар жүреді, сол үшін адамдар саған сенеді.', 'Слова и дела у тебя идут рядом, поэтому люди тебе верят.', 'Your words and deeds go together, so people trust you.']],
  'exe rel': [['Бірі іске, екіншісі адамға қарайды. Сондықтан жұмыс та бітеді, қасыңдағылардың көңілі де қалмайды.', 'Один смотрит на дело, другой на людей. Работа закончена, и никто не обижен.', 'One looks at the work, the other at people: the job is done and nobody is hurt.'],
    ['Біреуге көмектескенде жылы сөзбен шектелмейсің, нақты бір іс істеп бересің.', 'Помогая, ты не ограничиваешься тёплыми словами, а делаешь что-то конкретное.', 'When you help, you do something real as well as say kind words.']],
  'exe str': [['Алдымен ойланып аласың, содан кейін іске асырасың. Жақсы ойың қағазда қалып қоймайтыны осыдан.', 'Сначала думаешь, потом делаешь. Поэтому хорошая мысль не остаётся на бумаге.', 'You think first and then act, so good ideas do not stay on paper.'],
    ['Бірі жолын көрсетеді, екіншісі сол жолмен соңына дейін жүргізеді.', 'Один показывает дорогу, другой помогает пройти её до конца.', 'One shows the way, the other helps you walk it to the end.']],
  'inf inf': [['Екеуі қосылғанда сені байқамау қиын: сөзің де, батылдығың да көзге түседі. Кейде басқаларға да сөз кезегін беріп қой.', 'Когда они вместе, тебя трудно не заметить: видны и слово, и смелость. Иногда уступай очередь говорить другим.', 'Together they make you hard to miss. Sometimes let others speak too.'],
    ['Адамдар алдында екеуі де саған күш береді. Сахнада, жиналыста, келіссөзде мұны анық сезесің.', 'Перед людьми оба придают тебе сил. На сцене, собрании, переговорах это особенно заметно.', 'Both give you energy in front of people: on stage, in meetings, in talks.']],
  'inf rel': [['Бірі адамды іске көтереді, екіншісі оның жағдайын түсінеді. Сондықтан сенің соңыңнан адамдар өз еркімен ереді.', 'Один зажигает людей, другой понимает их состояние. Поэтому за тобой идут по своей воле.', 'One moves people, the other understands them, so they follow you willingly.'],
    ['Батыл айтасың, бірақ адамның көңілін де ойлайсың. Мұндай сөзді қабылдау оңай.', 'Говоришь смело, но думаешь и о чувствах человека. Такие слова легко принять.', 'You speak boldly but think of feelings too, so your words are easy to accept.']],
  'inf str': [['Бірі ойлап табады, екіншісі оны адамдарға жеткізеді. Жақсы ойың ішіңде қалып қоймайды.', 'Один придумывает, другой доносит это до людей. Хорошая мысль не остаётся внутри.', 'One finds the idea, the other carries it to people.'],
    ['Айтар сөзіңді алдын ала ойлап аласың, сондықтан пікіріңе құлақ асады.', 'Ты заранее обдумываешь, что скажешь, поэтому к твоему мнению прислушиваются.', 'You think before you speak, so people listen.']],
  'rel rel': [['Екеуі де адамға қатысты. Сенің қасыңда адам өзін еркін сезініп, көмек сұраудан қысылмайды.', 'Оба про людей. Рядом с тобой человеку свободно, и попросить о помощи не стыдно.', 'Both are about people. Next to you it is easy to ask for help.'],
    ['Екеуі қосылғанда адамдар саған тез үйренеді. Бірақ бәріне уақыт бөлемін деп, өзіңді ұмытып кетпе.', 'Когда они вместе, люди быстро к тебе привыкают. Но, уделяя время всем, не забывай о себе.', 'Together they draw people to you quickly. Do not forget yourself while caring for everyone.']],
  'rel str': [['Бірі адамды сезеді, екіншісі себебін ойлайды. Сондықтан кеңесің жылы да, орынды да шығады.', 'Один чувствует человека, другой ищет причину. Поэтому твой совет и тёплый, и дельный.', 'One senses the person, the other finds the reason, so your advice is warm and useful.'],
    ['Алдымен адамды тыңдайсың, сосын ойланып барып жауап бересің. Ақыл сұрап келетіндер осыны бағалайды.', 'Сначала слушаешь человека, потом думаешь и лишь затем отвечаешь. Те, кто приходит за советом, это ценят.', 'You listen first, think, and only then answer. People who come for advice value this.']],
  'str str': [['Екеуі де ойлануға қатысты: сұрақты терең қарап, басқалар көрмеген жерін байқайсың. Тек ойланып отырып, бастайтын уақытты өткізіп алма.', 'Оба про размышление: ты смотришь глубоко и замечаешь то, чего не видят другие. Только не пропусти время начинать.', 'Both are about thinking: you look deeply and notice what others miss. Do not miss the time to start.'],
    ['Екеуі қосылғанда күрделі тақырып сені шаршатпайды, қайта қызықтырады. Ойыңды жазып отырсаң, басқаларға да пайдасы тиеді.', 'Вместе они превращают сложную тему в интересную. Записывай мысли, они пригодятся и другим.', 'Together they make a hard topic interesting. Write your thoughts down, others can use them.']],
};

const PORTRAIT = {
  exe: { title: ['Іс үстінде', 'В деле', 'At work'],
    lead: ['Сен сөзден гөрі іспен танылатын адамсың. Біреу жоспарын айтып жатқанда, сен оның біразын істеп те қоясың. Адамдар саған тапсырған ісінің далада қалмайтынын біледі.', 'Тебя узнают не по словам, а по делам. Пока кто-то рассказывает о планах, часть работы у тебя уже готова. Люди знают: порученное тебе не потеряется.', 'People know you by what you do. While others talk about plans, you have already done part of the work.'],
    also: ['Оған қоса сөзің мен ісің сай: айтқаныңды істемей қоймайсың.', 'К тому же слова у тебя не расходятся с делом.', 'You also do what you say.'],
    none: ['Бұл топтан алғашқы ондыққа талант кірмеді. Тәртіп пен мерзімді ұстап тұру көп күшіңді алады. Жоспарды қысқа қылып, істі соңына жеткізетін адаммен жұптассаң, жеңілдейді.', 'Из этой группы в первую десятку ничего не вошло. Порядок и сроки отнимают у тебя много сил. Поможет короткий план и напарник, который доводит дело до конца.', 'None of your first ten talents is from this group. Short plans and a partner who finishes things will help.'],
    place: ['Міндеті анық, мерзімі белгілі, нәтижесі көрініп тұратын жұмыс. Бәрі күнде өзгеріп, ешкім ештеңеге жауап бермейтін жерде тез шаршайсың.', 'Работа с понятной задачей, ясным сроком и видимым результатом. Там, где всё ежедневно меняется и никто ни за что не отвечает, ты быстро устаёшь.', 'Work with a clear task, a deadline and a visible result.'] },
  inf: { title: ['Топ алдында', 'Перед людьми', 'In front of people'],
    lead: ['Сен адамдарды орнынан қозғайтын адамсың. Ойыңды ашық айтасың, бастап кетуден қорықпайсың, сондықтан топ шешім күткенде саған қарайды.', 'Ты умеешь сдвинуть людей с места. Говоришь открыто, не боишься начинать, поэтому, когда группа ждёт решения, смотрят на тебя.', 'You get people moving. You speak openly and are not afraid to start.'],
    also: ['Оған қоса керек кезде алға шығып, сөз бастай аласың.', 'К тому же, если нужно, ты можешь выйти вперёд и заговорить.', 'You can also step forward and speak when needed.'],
    none: ['Бұл топтан алғашқы ондыққа талант кірмеді. Алға шығып, басқаларды бастау саған онша тән емес, оған өзіңді қинамай-ақ қой. Маңызды ойыңды алдын ала жазып алсаң, айту оңай болады.', 'Из этой группы в первую десятку ничего не вошло. Выходить вперёд и вести за собой тебе не так близко, и заставлять себя не нужно. Важную мысль запиши заранее, тогда сказать её легче.', 'None of your first ten talents is from this group. Write an important thought down first; saying it will be easier.'],
    place: ['Сөйлеуге, шешім қабылдауға, адамдармен кездесуге болатын қызу жұмыс. Үнсіз отырып, біреудің айтқанын ғана орындайтын жер саған тар.', 'Живая работа, где можно говорить, решать и встречаться с людьми. Там, где надо молча исполнять чужие указания, тебе тесно.', 'Lively work where you can speak, decide and meet people.'] },
  rel: { title: ['Адамдармен', 'С людьми', 'With people'],
    lead: ['Сен адамдарды жақындататын адамсың. Қасыңдағының көңіл күйін байқап, сөзіңді соған қарай айтасың. Сен бар топта адамдар бір-біріне тез үйренеді.', 'Ты сближаешь людей. Замечаешь настроение того, кто рядом, и подбираешь слова. В группе с тобой люди быстро привыкают друг к другу.', 'You bring people closer. You notice moods and choose your words with care.'],
    also: ['Оған қоса адамдармен тез тіл табысасың.', 'К тому же ты быстро находишь с людьми общий язык.', 'You also get on with people quickly.'],
    none: ['Бұл топтан алғашқы ондыққа талант кірмеді. Адамдармен ұзақ араласу күшіңді алады. Саған аз адаммен, бәрін анық келісіп алып жұмыс істеген ыңғайлы.', 'Из этой группы в первую десятку ничего не вошло. Долгое общение отнимает у тебя силы. Удобнее работать с немногими и обо всём ясно договариваться.', 'None of your first ten talents is from this group. Working with a few people and clear agreements suits you better.'],
    place: ['Бірін-бірі сыйлайтын, көмек сұрауға болатын ұжым. Бәсеке мен айқай көп жерде қолың іске бармайды.', 'Коллектив, где уважают друг друга и можно попросить о помощи. Там, где много соперничества и крика, работать не хочется.', 'A team where people respect each other and can ask for help.'] },
  str: { title: ['Ойланғанда', 'Когда думаешь', 'When you think'],
    lead: ['Сен істің байыбына барғанша тынбайтын адамсың. Көзге бірден түспейтін жерін көріп, шешімді ойланып қабылдайсың. Кеңес керек адам саған келеді.', 'Тебе важно дойти до сути. Ты видишь то, что не бросается в глаза, и решаешь обдуманно. За советом идут к тебе.', 'You like to get to the bottom of things and decide after careful thought.'],
    also: ['Оған қоса әр нәрсенің себебін ойлап жүресің.', 'К тому же ты всегда думаешь о причинах.', 'You also think about the reasons behind things.'],
    none: ['Бұл топтан алғашқы ондыққа талант кірмеді. Ұзақ талқылау мен теория сені тез жалықтырады. Сен іс үстінде үйренесің, сондықтан мысалдан бастаған дұрыс.', 'Из этой группы в первую десятку ничего не вошло. Долгие обсуждения и теория быстро утомляют. Ты учишься на деле, поэтому начинай с примера.', 'None of your first ten talents is from this group. You learn by doing, so start with an example.'],
    place: ['Ойлануға уақыт беретін, қиын сұрағы бар, жаңа ойды тыңдайтын жер. Күні бойы алаңдатып, асықтыра берсе, күшің сарқылады.', 'Место, где есть время подумать, трудные вопросы и готовность слушать новое. Если весь день отвлекают и торопят, силы заканчиваются.', 'A place with time to think, hard questions and openness to new ideas.'] },
};

// Talents that help most in each direction of the ҰБТ.
const FIELD_TALENTS = {
  med: ['empathy', 'responsibility', 'restorative', 'learner', 'deliberative', 'discipline'],
  ped: ['developer', 'communication', 'includer', 'positivity', 'responsibility', 'individualization'],
  soc: ['empathy', 'communication', 'input', 'individualization', 'harmony', 'connectedness'],
  biz: ['strategic', 'command', 'analytical', 'competition', 'activator', 'woo'],
  it: ['analytical', 'learner', 'focus', 'restorative', 'strategic', 'ideation'],
  eng: ['arranger', 'analytical', 'restorative', 'discipline', 'achiever', 'focus'],
  sci: ['intellection', 'input', 'learner', 'analytical', 'context', 'focus'],
  agr: ['connectedness', 'responsibility', 'discipline', 'achiever', 'adaptability', 'deliberative'],
  art: ['ideation', 'maximizer', 'significance', 'input', 'futuristic', 'context'],
  ser: ['adaptability', 'woo', 'positivity', 'arranger', 'includer', 'activator'],
};

// ---------- what suits
/** Directions from the closest to the farthest; the value is how high the talents of the direction stand in the student's list. */
export function talentDirections(rank) {
  const rows = Object.entries(FIELD_TALENTS).map(([key, talents]) => ({ key, field: UNT_FIELDS[key], talents: [...talents].sort((a, b) => rank.indexOf(a) - rank.indexOf(b)),
    value: talents.reduce((sum, talent) => sum + 1 - rank.indexOf(talent) / (rank.length - 1), 0) / talents.length }));
  return spreadOf(rows);
}

/** Up to twelve professions: no more than two of one direction and one creative. */
export function talentCareers(rank, directions = talentDirections(rank)) {
  const place = key => rank.indexOf(key) + 1, weight = key => { const at = place(key); return at <= 5 ? 6 : at <= 10 ? 4 : at <= 15 ? 2 : at <= 24 ? 0.5 : 0; };
  const near = Object.fromEntries(directions.map(row => [row.key, row.near])), used = {};
  let creative = false;
  return CAREERS.map(career => ({ ...career, fit: career.talents.filter(key => place(key) <= 10).sort((a, b) => place(a) - place(b)), score: career.talents.reduce((sum, key) => sum + weight(key), 0) + 5 * near[career.field] }))
    .filter(career => career.fit.length).sort((a, b) => b.score - a.score).filter(career => {
      if ((used[career.field] || 0) >= 2 || (career.creative && creative)) return false;
      used[career.field] = (used[career.field] || 0) + 1; creative ||= career.creative;
      return true;
    }).slice(0, 12);
}

// ---------- blocks
const mapBlock = rank => ({ kind: 'talentmap', heading: n('34 талантыңның картасы', 'Карта твоих 34 талантов', 'The map of your 34 talents'),
  note: n('Таланттар төрт топқа бөлінген, сан оның сендегі орнын көрсетеді. Қанық түспен боялғаны алғашқы он талантың.', 'Таланты разделены на четыре группы, число показывает место каждого у тебя. Яркие плитки: первые десять.', 'The talents are in four groups; the number is the place in your list. The bright ones are your first ten.'),
  hint: n('Талантты басып, толық сипаттамасын оқы.', 'Нажми на талант, чтобы прочитать о нём.', 'Tap a talent to read about it.'),
  groups: GROUPS.map(group => ({ name: say(DOMAINS[group].name), gallup: gallupName(group), color: DOMAINS[group].color, dark: DOMAINS[group].c2,
    items: rank.map((key, index) => ({ key, rank: index + 1, top: index < 10, name: nameOf(key), gallup: gallupName(key) })).filter(item => TALENTS[item.key].dom === group) })) });

function groupsBlock(rank) {
  const count = group => rank.slice(0, 10).filter(key => TALENTS[key].dom === group).length;
  return { kind: 'tiles', heading: n('Төрт топ: алғашқы он талантың қайда жатыр', 'Четыре группы: где твои первые десять', 'Four groups: where your first ten are'), columns: 4, small: 1,
    items: GROUPS.map(group => ({ color: DOMAINS[group].color, title: `${say(DOMAINS[group].name)}: ${count(group)}`, text: say(DOMAINS[group].about) })) };
}

const careersWith = key => CAREERS.filter(career => career.talents.includes(key)).sort((a, b) => a.talents.indexOf(key) - b.talents.indexOf(key)).slice(0, 4).map(career => lower(say(career.name))).join(', ');
const pageBase = (rank, index, book) => {
  const key = rank[index], group = DOMAINS[TALENTS[key].dom];
  return { kind: 'talent', key, rank: index + 1, name: nameOf(key), gallup: gallupName(key), group: say(group.name), color: group.color, dark: group.c2, tag: book[key].tag };
};
const plusBox = (key, book, heading) => ({ heading, items: book[key].plus });
const jobsPart = key => ({ title: n('Қайда керек', 'Где пригодится', 'Where it helps'), text: n(`Бұл қасиет мына мамандықтарда көп керек: ${careersWith(key)}.`, `Это качество особенно нужно в таких профессиях: ${careersWith(key)}.`, `Useful in: ${careersWith(key)}.`) });

function topTalent(rank, index, book) {
  const key = rank[index], text = book[key], mate = rank[index === 9 ? 0 : index + 1];
  const pair = TOGETHER[[TALENTS[key].dom, TALENTS[mate].dom].sort().join(' ')][index % 2];
  return { ...pageBase(rank, index, book), lead: text.who, parts: [
    { title: n('Күнделікті өмірде', 'В обычной жизни', 'Every day'), text: text.life },
    { title: n('Жұмыста', 'В работе', 'At work'), text: text.work },
    { title: n('Қиын тиетіні', 'Что даётся трудно', 'What is hard'), text: text.hard },
    { title: n('Не істеуге болады', 'Что можно сделать', 'What you can do'), text: text.grow },
    { title: n(`Қасындағы талант: ${lower(nameOf(mate))}`, `Рядом талант: ${lower(nameOf(mate))}`, `Together with: ${lower(nameOf(mate))}`), text: `${n('Бұл талант та сенде күшті', 'Этот талант у тебя тоже сильный', 'This talent is strong in you too')}: ${lower(book[mate].tag)} ${say(pair)}` },
    jobsPart(key),
  ].filter(part => part.text), plus: plusBox(key, book, n('Осы талантың беретін күш', 'Что даёт тебе этот талант', 'What this talent gives you')) };
}

/** Half a page: places 11–34, and the first ten in the combined booklet. */
function halfTalent(rank, index, book, slot) {
  const key = rank[index], text = book[key], page = { ...pageBase(rank, index, book), half: true, slot };
  if (index < 10) return { ...page, lead: text.who, parts: [{ title: n('Жұмыста', 'В работе', 'At work'), text: text.work || text.grow }, { title: n('Қиын тиетіні', 'Что даётся трудно', 'What is hard'), text: text.hard }], plus: plusBox(key, book, n('Күшті жағың', 'Сильные стороны', 'Strengths')) };
  const weak = index >= 24, own = rank.slice(0, 10).find(other => TALENTS[other].dom === TALENTS[key].dom) || rank[0];
  return { ...page, tag: '', lead: text.about, parts: [
    { title: n('Сенде қалай', 'Как это у тебя', 'In your case'), text: weak ? text.low : text.mid },
    weak && { title: n('Неге сүйенесің', 'На что опереться', 'What to rely on'), text: n(`Осы қасиет керек болған жерде «${nameOf(own)}» талантың көмектеседі: ${lower(book[own].plus[0])}, ${lower(book[own].plus[1])}.`, `Там, где нужно это качество, поможет твой талант «${nameOf(own)}»: ${lower(book[own].plus[0])}, ${lower(book[own].plus[1])}.`, `Where this is needed, lean on “${nameOf(own)}”: ${lower(book[own].plus[0])}, ${lower(book[own].plus[1])}.`) },
    jobsPart(key),
  ].filter(part => part && part.text), plus: plusBox(key, book, n('Бұл талант күшейсе', 'Если развивать этот талант', 'If you develop it')) };
}

function portraitBlock(rank, book, name) {
  const top = rank.slice(0, 10), own = Object.fromEntries(GROUPS.map(group => [group, top.filter(key => TALENTS[key].dom === group)]));
  const order = [...GROUPS].sort((a, b) => own[b].length - own[a].length || rank.indexOf(own[a][0]) - rank.indexOf(own[b][0])), [first, second] = order;
  const fuel = top.slice(0, 4).map(key => book[key].fuel).filter(Boolean), quoted = keys => joined(keys.map(key => `«${nameOf(key)}»`));
  const opening = n(`${name ? name + ', ең' : 'Ең'} алдыңғы үш талантың: ${quoted(top.slice(0, 3))}. `, `${name ? name + ', три' : 'Три'} главных таланта у тебя: ${quoted(top.slice(0, 3))}. `, `Your first three talents are ${quoted(top.slice(0, 3))}. `);
  return { kind: 'portrait', heading: n('Психологиялық портретің', 'Твой психологический портрет', 'Your psychological portrait'),
    paras: [`${opening}==${say(PORTRAIT[first].lead)}==${own[second].length > 2 ? ' ' + say(PORTRAIT[second].also) : ''}`],
    parts: [...order.map(group => ({ title: say(PORTRAIT[group].title), color: DOMAINS[group].c2, text: own[group].length ? own[group].slice(0, 3).map(key => book[key].line).join(' ') : say(PORTRAIT[group].none) })),
      { title: n('Шаршағанда', 'Когда устаёшь', 'When you are tired'), text: `${top.slice(0, 3).map(key => book[key].tired).join(' ')} ${n('Осыны байқасаң, бір күн тынығып ал немесе жақын адамыңа айт.', 'Заметишь такое, отдохни день или поговори с близким человеком.', 'When you notice this, take a day off or talk to someone close.')}` },
      fuel.length > 0 && { title: n('Не күш береді', 'Что придаёт сил', 'What gives you energy'), text: `${capital(joined(fuel))}. ${n('Аптаңда осының біреуі де болмаса, көңілсіз жүруіңнің себебі сол болуы мүмкін.', 'Если за неделю не случилось ничего из этого, плохое настроение может быть именно поэтому.', '')}` },
      { title: n('Саған жайлы орта', 'Где тебе удобно', 'Where you feel at ease'), text: say(PORTRAIT[first].place) },
      { title: n('Соңғы орында', 'В конце списка', 'At the end of the list'), text: n(`${quoted(rank.slice(-3))} тізімнің соңында тұр. Бұл кемшілік емес, бірақ осы қасиет күнде керек болатын жұмыста көбірек шаршайсың.`, `${quoted(rank.slice(-3))} стоят в конце списка. Это не недостаток, но на работе, где такие качества нужны каждый день, усталости будет больше.`, `${quoted(rank.slice(-3))} are last. This is not a flaw, but work that needs them every day will tire you more.`) },
    ].filter(Boolean) };
}

const catalog = careerGroups();
/** The paths inside a profession, the closest first. Up to two are marked; none when no talent of theirs stands high. */
export function pathsFor(id, rank) {
  const place = key => rank.indexOf(key) + 1, weight = key => { const at = place(key); return at <= 5 ? 6 : at <= 10 ? 4 : at <= 15 ? 2 : at <= 24 ? 0.5 : 0; };
  const rows = BRANCHES[id].map(path => ({ ...path, score: path.talents.reduce((sum, key) => sum + weight(key), 0), places: path.talents.reduce((sum, key) => sum + place(key), 0), fit: path.talents.filter(key => place(key) <= 15).sort((a, b) => place(a) - place(b)) }))
    .sort((a, b) => b.score - a.score || a.places - b.places);
  return rows.map((row, index) => ({ ...row, best: index === 0 && row.score >= 6 ? 1 : index === 1 && row.score >= 8 && rows[0].score - row.score <= 2 ? 2 : 0 }));
}

// A subject teacher or a scientist chooses the group by the subject.
const BY_SUBJECT = {
  teacher: ['ҰБТ тобы пәніңе қарай: B009 математика, B010 физика, B012 химия, B013 биология, B016 қазақ тілі, B018 шет тілі', 'Группа ЕНТ зависит от предмета: B009 математика, B010 физика, B012 химия, B013 биология, B016 казахский язык, B018 иностранный язык', 'The UNT group depends on the subject: B009 mathematics, B010 physics, B012 chemistry, B013 biology, B016 Kazakh, B018 foreign language'],
  research: ['ҰБТ тобы ғылым саласына қарай: B050 биология, B053 химия, B054 физика, B055 математика', 'Группа ЕНТ зависит от науки: B050 биология, B053 химия, B054 физика, B055 математика', 'The UNT group depends on the science: B050 biology, B053 chemistry, B054 physics, B055 mathematics'],
};
function jobBlocks(careers, rank, adult) {
  const placed = key => n(`«${nameOf(key)}» (${rank.indexOf(key) + 1}-орын)`, `«${nameOf(key)}» (${rank.indexOf(key) + 1}-е место)`, `“${nameOf(key)}” (no. ${rank.indexOf(key) + 1})`);
  const reason = fit => fit.length > 1 ? n(`Мұнда ${joined(fit.map(placed))} таланттарың күнде керек болады.`, `Здесь каждый день нужны твои таланты: ${joined(fit.map(placed))}.`, `Your talents ${joined(fit.map(placed))} are needed here every day.`)
    : n(`Мұнда ${placed(fit[0])} талантың күнде керек болады.`, `Здесь каждый день нужен твой талант ${placed(fit[0])}.`, `Your talent ${placed(fit[0])} is needed here every day.`);
  const items = careers.map((career, index) => {
    const [sheet, tile] = PICTURES[career.id], field = UNT_FIELDS[career.field], group = !adult && catalog.get(career.code);
    return { kind: 'job', number: index + 1, slot: index % 2, color: field.color, title: say(career.name), field: say(field.short), photo: { src: `./${sheet}.webp`, tile }, why: getLang() === 'en' ? '' : say(career.why),
      unt: group && BY_SUBJECT[career.id] ? say(BY_SUBJECT[career.id]) : group ? n(`ҰБТ тобы: ${career.code}, ${say(group.title)}`, `Группа ЕНТ: ${career.code}, ${say(group.title)}`, `UNT group: ${career.code}, ${say(group.title)}`) : '', code: BY_SUBJECT[career.id] ? '' : career.code,
      talents: career.fit.slice(0, 4).map(key => ({ name: nameOf(key), rank: rank.indexOf(key) + 1 })),
      labels: { talents: n('Көмектесетін талантың', 'Какие таланты помогут', 'Talents that help'), paths: n('Ішіндегі бағыттар', 'Направления внутри профессии', 'Paths inside'), need: n('Керек таланттар', 'Нужные таланты', 'Talents needed'), open: n('Мамандық бетін ашу', 'Открыть страницу профессии', 'Open the profession page'), all: n('Мамандықтар тізімін ашу', 'Открыть список профессий', 'Open the list of professions') },
      paths: pathsFor(career.id, rank).map(path => ({ name: say(path.name), text: say(path.text), best: path.best, mark: path.best === 1 ? n('Саған ең жақыны', 'Ближе всего тебе', 'Closest to you') : path.best ? n('Бұл да жақын', 'Тоже близко', 'Also close') : '',
        need: path.best ? reason(path.fit) : `${n('Керек таланттар', 'Нужные таланты', 'Talents needed')}: ${path.talents.map(key => lower(nameOf(key))).join(', ')}` })) };
  });
  return [
    { kind: 'note', heading: n('Мамандықтар тізімін қалай оқу керек', 'Как читать список профессий', 'How to read the list of professions'), text: n('Талантыңа ең жақыны бірінші тұр. Әр мамандықтың ішінде бес бағыт бар, өзіңе жақынын жасылмен белгіледік. Талант саған не жеңіл келетінін көрсетеді, ал шешімді өзің қабылдайсың. Екі-үш мамандықты таңдап, сол жұмысты істейтін адаммен сөйлес немесе бір күн жанында болып көр.', 'Первой стоит профессия, самая близкая к твоим талантам. В каждой есть пять направлений, подходящее отмечено зелёным. Таланты показывают, что даётся легко, а решение за тобой. Выбери две-три профессии, поговори с тем, кто так работает, или проведи с ним день.', 'The closest profession comes first. Each has five paths, and the ones close to you are marked green. Talents show what comes easily, but you decide. Pick two or three and talk to people who do this work.') },
    { kind: 'cards', start: true, heading: n('Нәтижеңе сай келетін мамандықтар', 'Профессии, которые подходят к твоему результату', 'Professions that match your result'), items },
    ...items,
  ];
}

function careerBlocks(rank, book, adult) {
  const directions = talentDirections(rank), careers = talentCareers(rank, directions), place = new Map(directions.map((row, index) => [row.key, index + 1]));
  const reasons = row => row.talents.filter(key => rank.indexOf(key) < 15).slice(0, 3).map(key => `«${nameOf(key)}» (${n(`${rank.indexOf(key) + 1}-орын`, `${rank.indexOf(key) + 1}-е место`, `no. ${rank.indexOf(key) + 1}`)}): ${lower(book[key].plus[0])}`);
  return [
    { kind: 'figure', start: true, heading: n('Қай кәсіби бағыт саған жақын', 'Какое профессиональное направление тебе ближе', 'Which professional direction is closest'),
      figure: directionWeb(Object.keys(UNT_FIELDS).map(key => directions.find(row => row.key === key)).map(row => ({ short: say(row.field.short), near: row.near, color: row.field.color, place: place.get(row.key) }))),
      rows: directions.map((row, index) => ({ name: `${index + 1}. ${say(row.field.short)}`, score: Math.round(18 + 82 * row.near), word: say(NEAR_WORDS[row.level]), color: row.field.color })),
      note: n('Әр бағытта көбірек керек болатын алты талантты алып, олардың сендегі орнын салыстырдық. Сызық ұзын болса, сол бағытқа керек таланттарың тізімнің жоғарысында тұр. Бұл бағытты таланттар бойынша ғана көрсетеді, сондықтан қызығушылығың мен ұнайтын пәндеріңді де ескер.', 'Для каждого направления мы взяли шесть самых нужных талантов и посмотрели, на каком месте они у тебя. Чем длиннее линия, тем выше стоят эти таланты. Диаграмма учитывает только таланты, поэтому подумай и о своих интересах, и о любимых предметах.', 'For each direction we took the six talents it needs most and looked at their places in your list. A longer line means they stand higher. It covers talents only, so think of your interests and favourite subjects too.') },
    ...directions.slice(0, 5).map((row, index) => ({ kind: 'direction', number: index + 1, color: row.field.color, title: say(row.field.name), text: say(row.field.what), labels: { why: n('Қай талантың көмектеседі', 'Какие таланты помогут', 'Talents that help here') },
      why: reasons(row).length ? reasons(row) : [n('Бұл бағытқа керек таланттар тізіміңнің ортасында тұр.', 'Нужные здесь таланты стоят в середине твоего списка.', 'The talents it needs are in the middle of your list.')] })),
    ...jobBlocks(careers, rank, adult),
  ];
}

/** { title, subtitle, short, blocks } for insight/test-report.js. The combined booklet has its own career part, so there it is shorter. */
export function talentSection({ result, plain, name, brief }) {
  const rank = (result.rank || []).filter(key => TALENTS[key]), book = plain.talents;
  if (rank.length < 34 || !book) return null;
  const top = rank.slice(0, 3).map(nameOf);
  const few = Number.isFinite(result.answered) && result.answered < 163 && { kind: 'note', heading: n('Жауап аз', 'Ответов мало', 'Few answers'), text: n(`204 сұрақтың ${result.answered} жауабы бар. Қалғанына уақыт жетпеген, сондықтан таланттардың ретін шамамен деп қабылда.`, `Из 204 вопросов есть ответ на ${result.answered}. На остальные не хватило времени, поэтому порядок талантов приблизительный.`, `${result.answered} of 204 questions were answered, so the order is approximate.`) };
  const first = rank.slice(0, 10).map((_, index) => brief ? halfTalent(rank, index, book, index % 2) : topTalent(rank, index, book));
  first[0].heading = n('Алғашқы он талантың', 'Первые десять талантов', 'Your first ten talents');
  const rest = brief ? [] : rank.slice(10).map((_, index) => halfTalent(rank, index + 10, book, index % 2));
  if (rest.length) rest[0].heading = n('Қалған таланттарың: 11–34-орын', 'Остальные таланты: места 11–34', 'Your other talents: places 11–34');
  return { title: top.map((item, index) => index ? lower(item) : item).join(', '), subtitle: n('Ең күшті үш талантың', 'Три самых сильных таланта', 'Your three strongest talents'), short: top.map(lower).join(', '),
    blocks: [mapBlock(rank), groupsBlock(rank), few, ...first, ...rest, { ...portraitBlock(rank, book, name), start: true }, ...(brief ? [] : careerBlocks(rank, book, result.form === 'adult'))] };
}
