// BAĞYT · the career portrait: how the person works, strong and weak sides at work, what suits and what tires, what to do next.
// With ÄLEUET it rests on the places of all 34 talents (career part of its own report and of the combined one), without it on the qualities of the tests.
import { getLang } from '../i18n.js?v=89';
import { TALENTS, DOMAINS } from '../tests/qabilet.js?v=184';
import { say } from './test-sections.js?v=90';

const L = (...parts) => parts, n = (...parts) => say(parts), GROUPS = Object.keys(DOMAINS);
const nameOf = key => say(TALENTS[key].name), quote = key => getLang() === 'en' ? `“${nameOf(key)}”` : `«${nameOf(key)}»`;

// How the person works: by the strongest group of talents, then what the second group adds.
const STYLE = {
  exe: L('Жұмыста сен сөзіңмен емес, бітірген ісіңмен танылатын маман боласың. ==Тапсырманы алсаң, жоспарын құрып, соңына дейін жеткізесің.== Саған міндеті анық, нәтижесі көрінетін жұмыс жақын: не істелгені, не қалғаны белгілі болса, алаңсыз жұмыс істейсің. Жетекшілер мұндай адамға ең жауапты бөлікті тапсырады, өйткені қайта-қайта тексерудің керегі жоқ.', 'На работе тебя узнают не по словам, а по законченным делам. ==Получив задачу, ты составляешь план и доводишь её до конца.== Тебе близка работа с ясной задачей и видимым результатом: когда понятно, что сделано и что осталось, работается спокойно. Таким людям поручают самую ответственную часть, потому что их не надо проверять снова и снова.', 'At work you will be known by finished tasks, not by words. ==Given a task, you make a plan and carry it through.== Work with a clear aim and a visible result suits you: when it is plain what is done and what is left, you work calmly. People like you are given the most responsible part because nobody has to check on them again and again.'),
  inf: L('Жұмыста сен адамдарды қозғайтын маман боласың. ==Ойыңды сендіріп айтасың, шешімді созбайсың, жаңа істі бірінші болып бастайсың.== Саған адамы көп, қарқыны жылдам, нәтижесі тез көрінетін жұмыс жақын. Келіссөз, таныстыру, сату, топты бастап жүру сияқты бөлікті саған берсе, іс алға жылжиды.', 'На работе ты приводишь людей в движение. ==Говоришь убедительно, не тянешь с решением и первым шагом начинаешь новое.== Тебе близка работа, где много людей, высокий темп и быстрый результат. Если тебе поручить переговоры, презентации, продажи или ведение группы, дело сдвинется.', 'At work you are the one who gets people moving. ==You speak convincingly, do not delay decisions and take the first step in new things.== Work with many people, a fast pace and quick results suits you. Give you the talks, the presentations, the sales or the lead of a group, and things move ahead.'),
  rel: L('Жұмыста сен адамдарды біріктіретін маман боласың. ==Сенің қасыңда әріптестерің ашық сөйлейді, клиент те өзін түсінген адамға келгендей болады.== Саған нәтижесі адамның өмірінен көрінетін жұмыс жақын: біреу үйренді, жазылды, көңілі орнына түсті, мәселесі шешілді. Сенім керек жерде сені ешкім алмастыра алмайды.', 'На работе ты объединяешь людей. ==Рядом с тобой коллеги говорят открыто, а клиент чувствует, что его поняли.== Тебе близка работа, результат которой виден в жизни человека: кто-то научился, выздоровел, успокоился, решил свою проблему. Там, где нужно доверие, тебя трудно заменить.', 'At work you bring people together. ==Colleagues speak openly beside you, and a client feels understood.== Work whose result shows in someone\'s life suits you: a person has learned, recovered, calmed down or solved a problem. Where trust is needed, you are hard to replace.'),
  str: L('Жұмыста сен ойымен пайда әкелетін маман боласың. ==Мәселенің себебін іздейсің, деректі салыстырасың, басқалар байқамаған жолды табасың.== Саған ойлануға уақыт беретін, күрделі сұрағы бар жұмыс жақын. Топ шешім қабылдар алдында «сен қалай ойлайсың?» деп сұрайтын адам боласың.', 'На работе ты приносишь пользу мыслью. ==Ищешь причину, сравниваешь данные и находишь путь, который не заметили другие.== Тебе близка работа со сложными вопросами, где дают время подумать. К тебе будут обращаться перед решением: «А что ты думаешь?»', 'At work your thinking is what helps. ==You look for the cause, compare the facts and find a way others missed.== Work with hard questions and time to think suits you. Before a decision the team will turn to you and ask “what do you think?”.'),
};
const ADDS = {
  exe: L('Оған тәртібің мен еңбегің қосылады: айтылған ойды күнге бөліп, іске айналдыра аласың.', 'К этому добавляются порядок и труд: мысль ты раскладываешь по дням и превращаешь в дело.', 'Order and hard work add to this: you can split an idea into days and turn it into a result.'),
  inf: L('Оған батылдығың мен сөзің қосылады: жұмысыңның пайдасын басқаларға көрсетіп, қолдау таба аласың.', 'К этому добавляются смелость и слово: ты умеешь показать пользу своей работы и найти поддержку.', 'Courage and a way with words add to this: you can show why your work is useful and win support.'),
  rel: L('Оған адаммен тіл табысуың қосылады: қиын істі де ренішсіз, бірге бітіре аласың.', 'К этому добавляется умение ладить с людьми: и трудное дело ты закончишь вместе с другими и без обид.', 'Getting on with people adds to this: you can finish even a hard job together and without hurt feelings.'),
  str: L('Оған терең ойлауың қосылады: іске кіріспес бұрын жақсы жолын тауып аласың.', 'К этому добавляется умение думать глубоко: ты находишь хороший путь раньше, чем берёшься за дело.', 'Deep thinking adds to this: you find a good way before you start.'),
};
const PLACE = {
  exe: L('Міндеті, мерзімі, жауапты адамы анық жер. Біткен іс есептелетін орын: өндіріс, клиника, қаржы, жобалау.', 'Там, где ясны задача, срок и ответственный. Где считают сделанное: производство, клиника, финансы, проектирование.', 'Where the task, the date and the person in charge are clear and finished work counts: production, a clinic, finance, engineering.'),
  inf: L('Адамы көп, шешімі тез, бастамаңды қолдайтын жер: сату, медиа, іс-шара, кәсіпкерлік.', 'Где много людей, быстрые решения и поддержка инициативы: продажи, медиа, мероприятия, бизнес.', 'Many people, quick decisions, support for your initiative: sales, media, events, business.'),
  rel: L('Адамдары бірін-бірі сыйлайтын, көмек сұрау ұят емес жер: мектеп, аурухана, әлеуметтік қызмет, шағын ұжым.', 'Где люди уважают друг друга и не стыдно попросить помощи: школа, больница, социальная служба, небольшой коллектив.', 'Where people respect each other and may ask for help: a school, a hospital, social services, a small team.'),
  str: L('Сұрақ қоюға, ойлануға уақыт беретін тыныш жер: зертхана, IT, талдау орталығы, жобалау бөлімі.', 'Спокойное место, где можно задавать вопросы и думать: лаборатория, IT, аналитика, проектный отдел.', 'A quiet place with time for questions and thought: a lab, IT, analysis, a design office.'),
};
const TIRES = {
  exe: L('Күні бойы бір қалыппен жүретін, құжаты мен бақылауы көп жұмыс.', 'Работа с одинаковыми днями, бумагами и постоянным контролем.', 'Work with identical days, many papers and constant checks.'),
  inf: L('Күнде біреуді сендіру, жарысу, көпшіліктің алдына шығу керек жұмыс.', 'Работа, где каждый день надо убеждать, соревноваться и выступать.', 'Work where you must persuade, compete and speak in public every day.'),
  rel: L('Күні бойы біреудің көңіл күйімен, шағымымен жұмыс істейтін орын.', 'Место, где весь день надо работать с чужим настроением и жалобами.', 'A place where you deal with moods and complaints all day.'),
  str: L('Ұзақ мәтін, теория, көп дерек талдайтын, нәтижесі кеш көрінетін жұмыс.', 'Работа с длинными текстами, теорией и данными, где результат виден нескоро.', 'Work with long texts, theory and data, where the result comes late.'),
};
const ROLE = {
  exe: L('Орындаушы тірек. Жоспардың ең маңызды бөлігін өзіңе алып, мерзімінде бітіресің.', 'Опора в деле. Берёшь самую важную часть плана и заканчиваешь в срок.', 'The one who delivers. You take the key part of the plan and finish it on time.'),
  inf: L('Бастаушы. Топты жинайсың, ойды таныстырасың, сыртпен келіссөзді жүргізесің.', 'Инициатор. Собираешь команду, представляешь идею, ведёшь переговоры.', 'The starter. You gather the team, present the idea and do the talking outside.'),
  rel: L('Біріктіруші. Әркімнің сөзін тыңдап, ренішті шешіп, топты бірге ұстайсың.', 'Объединяющий. Слушаешь каждого, снимаешь обиды и держишь команду вместе.', 'The connector. You hear everyone, settle hurt feelings and keep the team together.'),
  str: L('Ойлаушы. Мәселені талдап, нұсқаларын ұсынып, қатені ерте көресің.', 'Мыслитель. Разбираешь вопрос, предлагаешь варианты и рано видишь ошибку.', 'The thinker. You study the question, offer options and see mistakes early.'),
};
const DECIDES = {
  deliberative: L('Асықпай, қаупін өлшеп шешесің. Мерзімін алдын ала белгілеп алсаң, мүмкіндік өтіп кетпейді.', 'Не спеша, взвесив риски. Назначь срок заранее, чтобы не упустить возможность.', 'Without hurry, after weighing the risks. Set a date beforehand so that no chance is lost.'),
  activator: L('Тез шешіп, жолда түзейсің. Ақшаға, оқуға қатысты шешімде ғана бір күн күт.', 'Быстро, поправляя по дороге. Только с деньгами и учёбой подожди день.', 'Fast, correcting on the way. Wait a day only when money or study is involved.'),
  analytical: L('Дерекке қарап шешесің. Дерек жетпесе, қай күні тоқтайтыныңды белгілеп қой.', 'По данным. Если их не хватает, назначь день, когда поиск закончится.', 'By the data. If there is too little, fix the day when you stop looking.'),
  strategic: L('Бірнеше жолды салыстырып, тиімдісін таңдайсың. Себебін топқа да түсіндіріп жүр.', 'Сравниваешь несколько путей и берёшь лучший. Объясняй причину и команде.', 'You compare several ways and take the best. Explain your reason to the team too.'),
  command: L('Жауапкершілікті алып, батыл шешесің. Айтпас бұрын екі адамның ойын тыңдап ал.', 'Смело, беря ответственность. Прежде чем объявить, выслушай двух человек.', 'Boldly, taking responsibility. Hear two people before you announce it.'),
  self_assurance: L('Ішкі сеніміңе сүйеніп шешесің. Қарсы пікір айтатын бір адамнан сұрап алсаң, шешімің берік болады.', 'Опираешься на внутреннюю уверенность. Спроси того, кто возразит, и решение станет крепче.', 'You rely on inner confidence. Ask one person who will disagree and the decision will be stronger.'),
  harmony: L('Бәрі келісетін жолды іздейсің. Уақыт аз болса, «қайсысы маңызды?» деп өзің таңда.', 'Ищешь путь, с которым согласны все. Если времени мало, реши, что важнее.', 'You look for a way everyone accepts. When time is short, choose what matters most yourself.'),
  belief: L('«Дұрыс па?» деген сұрақтан бастайсың. Дұрыс екі жолдың ішінен пайдалысын таңдауды да ұмытпа.', 'Начинаешь с вопроса «Правильно ли это?». Из двух правильных путей выбирай и более полезный.', 'You start with “is it right?”. Of two right ways, remember to take the more useful one.'),
  empathy: L('Шешімнің адамға қалай әсер ететінін ойлайсың. Оған бір дерек қоссаң, шешімің толық болады.', 'Думаешь, как решение скажется на людях. Добавь к этому один факт, и картина будет полной.', 'You think of how it will affect people. Add one hard fact and the picture is complete.'),
  adaptability: L('Жағдайға қарап, керек кезде шешесің. Маңызды мерзімді ғана алдын ала жазып қой.', 'По ситуации, в нужный момент. Заранее запиши только важные сроки.', 'By the situation, when the moment comes. Write down only the important dates beforehand.'),
};
const LEADER = {
  competition: L('Нәтижеңді санмен көрсетіп, биік мақсат қоятын жетекші. Қай деңгейде тұрғаныңды білсең, тез өсесің.', 'Который ставит высокую цель и показывает результат в числах. Зная свой уровень, ты растёшь быстро.', 'One who sets a high goal and shows your result in numbers. Knowing where you stand, you grow fast.'),
  learner: L('Үйретуге уақыт бөліп, жаңа тапсырма беріп тұратын жетекші.', 'Который находит время учить и даёт новые задачи.', 'One who finds time to teach and keeps giving you new tasks.'),
  discipline: L('Талабы анық, айтқанын жиі өзгертпейтін жетекші.', 'С ясными требованиями, который не меняет их каждый день.', 'One with clear demands who does not change them every day.'),
  self_assurance: L('Мақсатын айтып, жолын өзіңе қалдыратын жетекші. Әр қадамыңды тексеретін адаммен қиын болады.', 'Который называет цель, а путь оставляет тебе. С тем, кто проверяет каждый шаг, будет трудно.', 'One who names the goal and leaves the way to you. Someone who checks every step will be hard for you.'),
  ideation: L('Жаңа ойыңды тыңдап, байқап көруге рұқсат беретін жетекші.', 'Который слушает новые идеи и разрешает их пробовать.', 'One who listens to new ideas and lets you try them.'),
  relator: L('Адаммен жылы сөйлесетін, қатеңді оңаша айтатын жетекші.', 'Который говорит по-доброму, а об ошибке скажет наедине.', 'One who speaks kindly and tells you about mistakes in private.'),
  significance: L('Еңбегіңді көріп, дер кезінде айтатын жетекші. Жылы бір сөзі саған көп күш береді.', 'Который замечает твой труд и говорит об этом вовремя. Одно тёплое слово даёт тебе много сил.', 'One who sees your work and says so in time. A kind word gives you a lot of strength.'),
  achiever: L('Тапсырманы нақты беріп, біткен ісіңді бағалайтын жетекші.', 'Который даёт точные задачи и ценит сделанное.', 'One who gives exact tasks and values what you finish.'),
};

// Without ÄLEUET: the same words for the qualities of report.js.
const TRAITS = {
  energy: [L('Адамдармен жұмыс істеуден шаршамайсың, қайта күш аласың.', 'Работа с людьми тебя не утомляет, а заряжает.', 'Working with people gives you energy instead of taking it.'), L('Адамы көп орында тез шаршайсың. Күніне бір сағат оңаша уақыт қалдыр.', 'Среди множества людей быстро устаёшь. Оставляй час в день для тишины.', 'You tire quickly among many people. Keep one quiet hour a day.')],
  order: [L('Жұмысың ретті, мерзімнен кешікпейсің.', 'Работаешь по порядку и укладываешься в сроки.', 'Your work is orderly and on time.'), L('Мерзім мен құжат ұмыт қалуы мүмкін. Телефонға екі ескерту қой.', 'Сроки и бумаги могут забыться. Ставь два напоминания в телефоне.', 'Dates and papers may slip your mind. Set two reminders.')],
  calm: [L('Қысым көп сәтте де сабырмен жұмыс істейсің.', 'Работаешь спокойно и под давлением.', 'You work calmly even under pressure.'), L('Қысым көп жұмыста қатты уайымдайсың. Алдын ала дайындалып, біреумен сөйлесіп жүр.', 'Под давлением сильно волнуешься. Готовься заранее и делись переживаниями.', 'Pressure worries you a lot. Prepare early and talk to someone.')],
  novelty: [L('Жаңа әдісті қорықпай сынап, жұмысқа жаңалық әкелесің.', 'Смело пробуешь новое и вносишь свежие решения.', 'You try new methods without fear and bring fresh solutions.'), L('Әдіс жиі ауысса, мазаң кетеді. Өзгерістің себебін сұрап ал, сонда үйренуің жеңіл.', 'Частая смена способов беспокоит. Узнай причину перемены, так привыкнуть легче.', 'Frequent change unsettles you. Ask the reason for it and it gets easier.')],
  logic: [L('Деректі салыстырып, қатені көріп, дәл қорытынды жасайсың.', 'Сравниваешь данные, видишь ошибку и делаешь точный вывод.', 'You compare facts, see mistakes and draw exact conclusions.'), L('Ұзақ есеп пен кесте сені шаршатады. Дайын үлгі мен қосымшаны қолдан.', 'Долгие расчёты и таблицы утомляют. Пользуйся шаблонами и приложениями.', 'Long calculations tire you. Use templates and apps.')],
  words: [L('Ойыңды анық жазып, түсінікті айтасың.', 'Ясно пишешь и понятно говоришь.', 'You write clearly and speak plainly.'), L('Ұзақ мәтін мен баяндама қиын тиеді. Айтарыңды үш тармаққа бөліп ал.', 'Длинные тексты и доклады даются труднее. Дели мысль на три пункта.', 'Long texts and talks are harder. Split what you want to say into three points.')],
  images: [L('Нәтижені алдын ала көз алдыңа келтіріп, әдемі шешім табасың.', 'Заранее видишь результат и находишь красивое решение.', 'You picture the result in advance and find a beautiful solution.'), L('Ойдан жаңа дизайн шығару қиын көрінеді. Дайын үлгіден баста.', 'Придумать дизайн с нуля трудно. Начни с готового примера.', 'Inventing a design from nothing is hard. Start with a ready example.')],
  practice: [L('Құралмен, техникамен жұмысты тез меңгересің.', 'Быстро осваиваешь инструменты и технику.', 'You master tools and equipment quickly.'), L('Қол еңбегі көп жұмыс саған жақын емес. Маманның қасында бір күн болып көр.', 'Ручная работа тебе не близка. Проведи день рядом со специалистом.', 'Hands-on work is not close to you. Spend a day beside a specialist.')],
  care: [L('Адамның жағдайын түсініп, сеніміне кіресің.', 'Понимаешь людей и вызываешь доверие.', 'You understand people and win their trust.'), L('Біреудің ренжігенін байқамай қалуың мүмкін. Сын айтарда алдымен жақсысын айт.', 'Можно не заметить чужую обиду. Критикуя, сначала назови хорошее.', 'You may miss that someone is hurt. Begin criticism with something good.')],
  influence: [L('Жауапкершілікті алып, топты бастай аласың.', 'Берёшь ответственность и ведёшь группу.', 'You take responsibility and lead a group.'), L('Өз талабың мен ойыңды айтпай қалуың мүмкін. Маңызды сөзді алдын ала жазып ал.', 'Можно промолчать о своём мнении и условиях. Важные слова запиши заранее.', 'You may keep your view and terms to yourself. Write important words down beforehand.')],
  team: [L('Бірге жұмыс істегенде көп іс бітіресің, көмек беруге де, алуға да дайынсың.', 'Вместе с другими успеваешь больше, легко даёшь и принимаешь помощь.', 'You get more done with others and give and take help easily.'), L('Топтағы ұзақ талқылау шаршатады. Өзіңе бөлек, анық бөлік сұрап ал.', 'Долгие обсуждения в группе утомляют. Проси отдельную, ясную часть.', 'Long group discussions tire you. Ask for a separate, clear part.')],
};

const firstOf = (rank, texts) => texts[rank.find(key => texts[key])];
const lowerFirst = text => text.charAt(0).toLowerCase() + text.slice(1);
const side = (title, text) => `${title}: ${lowerFirst(text)}`;
const TITLES = {
  strong: L('Мықты тұстарың', 'Сильные стороны', 'Your strong sides'), weak: L('Әлсіз тұстарың', 'Слабые стороны', 'Your weak sides'),
  place: L('Саған жайлы орта', 'Подходящая среда', 'A place that suits you'), tires: L('Сені шаршататын жұмыс', 'Что тебя утомляет', 'Work that tires you'), role: L('Топтағы рөлің', 'Роль в команде', 'Your role in a team'),
  decides: L('Шешімді қалай қабылдайсың', 'Как ты решаешь', 'How you decide'), leader: L('Саған қандай жетекші керек', 'Какой руководитель нужен', 'The manager you need'), tell: L('Сұхбатта не айтасың', 'Что сказать на собеседовании', 'What to say in an interview'),
};
const tile = (id, text, tone) => ({ title: say(TITLES[id]), text, ...(tone ? { tone } : {}) });
const groupOrder = rank => { const mean = group => { const own = rank.map((key, index) => [key, index]).filter(([key]) => TALENTS[key].dom === group); return own.reduce((sum, [, index]) => sum + index, 0) / own.length; }; return [...GROUPS].sort((a, b) => mean(a) - mean(b)); };

/** Pieces of the career portrait from the order of 34 talents: { paras, sides, steps, tiles }. The book is loadTalentBook(). */
export function talentWork(rank, book) {
  const order = groupOrder(rank), top = rank.slice(0, 3).map(quote).join(', ');
  return {
    paras: [say(STYLE[order[0]]), say(ADDS[order[1]])],
    sides: { kind: 'two', left: { heading: say(TITLES.strong), items: rank.slice(0, 6).map(key => side(quote(key), book[key].work[0])) }, right: { heading: say(TITLES.weak), items: rank.slice(-5).reverse().map(key => side(quote(key), book[key].work[1])) } },
    // One step from each of the three strongest talents and one for the weakest.
    steps: { kind: 'list', heading: n('Алдағы үш айда істеп көр', 'Что сделать за три месяца', 'Try this in the next three months'), items: [...rank.slice(0, 3), rank.at(-1)].map((key, index) => `${quote(key)}: ${lowerFirst(book[key].steps[index % 3])}.`) },
    tiles: [tile('place', say(PLACE[order[0]]), 'good'), tile('tires', say(TIRES[order.at(-1)]), 'care'), tile('role', say(ROLE[order[0]])), tile('decides', say(firstOf(rank, DECIDES))), tile('leader', say(firstOf(rank, LEADER))),
      tile('tell', n(`Үш талантыңды ата: ${top}. Әрқайсысына өз өміріңнен мысал қос: не болды, не істедің, немен бітті.`, `Назови три таланта: ${top}. К каждому добавь случай из жизни: что было, какой был твой шаг, чем закончилось.`, `Name three talents: ${top}. Add a story from your life to each: what happened, what you did, how it ended.`))],
  };
}

/** The same without ÄLEUET, from the qualities that the tests measured. */
export function traitWork(traits) {
  const by = Object.fromEntries(traits.map(item => [item.id, item])), high = id => by[id]?.level === 'high', sorted = [...traits].sort((a, b) => b.score - a.score);
  // Strong and weak are relative to the person's own answers; when all qualities are equal nothing is said.
  const good = sorted.filter(item => item.level !== 'low').slice(0, 4), weak = sorted.filter(item => item.level !== 'high' && !good.includes(item)).reverse().slice(0, 3), clear = sorted.length > 5 && sorted[0].score - sorted.at(-1).score >= 12;
  const role = high('influence') ? 'inf' : high('logic') ? 'str' : high('care') || high('team') ? 'rel' : high('order') ? 'exe' : '';
  const decides = high('logic') ? 'analytical' : high('care') ? 'empathy' : high('novelty') ? 'activator' : high('order') ? 'deliberative' : '';
  return {
    paras: [],
    sides: clear && good.length > 1 && weak.length > 1 ? { kind: 'two', left: { heading: say(TITLES.strong), items: good.map(item => side(item.name, say(TRAITS[item.id][0]))) }, right: { heading: say(TITLES.weak), items: weak.map(item => side(item.name, say(TRAITS[item.id][1]))) } } : null,
    tiles: [role && tile('role', say(ROLE[role])), decides && tile('decides', say(DECIDES[decides]))].filter(Boolean),
  };
}
