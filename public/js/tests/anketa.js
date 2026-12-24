// BAĞYT · Анкета  — the first, mandatory step.
// Game format: 6 levels on a road map, XP per answer, a badge per level.
// Every question except the first block can be skipped ("айтқым келмейді").
// Types: single | multi (max) | scale (min..max with labels) | emoji | text | rank (pick top N)

import { art, icon } from '../art.js?v=39';
const L = (kk, ru, en) => ({ kk, ru, en });

const SUBJECTS = [
  ['math', L('Математика', 'Математика', 'Mathematics')], ['physics', L('Физика', 'Физика', 'Physics')],
  ['chem', L('Химия', 'Химия', 'Chemistry')], ['bio', L('Биология', 'Биология', 'Biology')],
  ['geo', L('География', 'География', 'Geography')], ['it', L('Информатика', 'Информатика', 'Computer science')],
  ['hist', L('Тарих', 'История', 'History')], ['law', L('Құқық негіздері', 'Основы права', 'Law basics')],
  ['kaz', L('Қазақ тілі мен әдебиеті', 'Казахский язык и литература', 'Kazakh language & literature')],
  ['rus', L('Орыс тілі мен әдебиеті', 'Русский язык и литература', 'Russian language & literature')],
  ['eng', L('Ағылшын тілі', 'Английский язык', 'English')], ['art', L('Көркем еңбек, сурет', 'Труд, рисование', 'Art & design')],
  ['music', L('Музыка', 'Музыка', 'Music')], ['pe', L('Дене шынықтыру', 'Физкультура', 'Physical education')],
];
const BADGE = (g) => art(g, { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 72 });
const opts = (arr) => arr.map(([v, label]) => ({ v, label }));

export const ANKETA = {
  key: 'anketa',
  title: L('Анкета', 'Анкета', 'Questionnaire'),
  intro: L(
    'Бұл тест емес — дұрыс не бұрыс жауап жоқ. Өзің туралы қысқаша айтып бер: профориентологың сені жақсырақ түсінеді, ал саған лайық мамандықтар дәлірек шығады. 6 деңгей, шамамен 8–10 минут.',
    'Это не тест — правильных и неправильных ответов нет. Расскажи немного о себе: профориентолог лучше тебя поймёт, а подходящие профессии подберутся точнее. 6 уровней, примерно 8–10 минут.',
    'This is not a test — there are no right or wrong answers. Tell us a bit about yourself so your counselor understands you better and your career matches are more accurate. 6 levels, about 8–10 minutes.'),
  guideImg: 'Memo',
  levels: [
    {
      id: 'me', icon: icon('person', 22), badge: BADGE('person'),
      title: L('Мен кіммін', 'Кто я', 'Who I am'),
      cheer: L('Тамаша бастама! Енді мектеп туралы.', 'Отличное начало! Теперь о школе.', 'Great start! Now about school.'),
      q: [
        { id: 'free_time', type: 'multi', max: 3, required: true,
          text: L('Бос уақытыңда көбіне не істейсің?', 'Чем ты чаще всего занимаешься в свободное время?', 'What do you mostly do in your free time?'),
          options: opts([
            ['games', L('Компьютер ойынын ойнау', 'Компьютерные игры', 'Video games')], ['sport', L('Спорт', 'Спорт', 'Sports')],
            ['read', L('Кітап оқу', 'Читаю книги', 'Reading')], ['draw', L('Сурет салу, дизайн', 'Рисую, дизайн', 'Drawing, design')],
            ['music', L('Музыка', 'Музыка', 'Music')], ['code', L('Бағдарламалау, гаджеттер', 'Программирование, гаджеты', 'Coding, gadgets')],
            ['friends', L('Достармен уақыт өткізу', 'Время с друзьями', 'Time with friends')], ['video', L('Видео/блог жасау', 'Снимаю видео, веду блог', 'Making videos, blogging')],
            ['help', L('Үйде көмектесу, кіші бауырларға қарау', 'Помогаю дома, смотрю за младшими', 'Helping at home, with siblings')],
            ['make', L('Қолмен бірдеңе жасау, жөндеу', 'Мастерю, чиню', 'Making or fixing things')], ['nature', L('Табиғат, жануарлар', 'Природа, животные', 'Nature, animals')],
            ['learn', L('Жаңа нәрсе үйрену (курстар, YouTube)', 'Учусь новому (курсы, YouTube)', 'Learning new things (courses, YouTube)')],
          ]) },
        { id: 'flow', type: 'text', max: 160,
          text: L('Қандай іс істегенде уақыттың қалай өткенін байқамай қаласың?', 'Каким делом ты занимаешься так, что не замечаешь времени?', 'What activity makes you lose track of time?'),
          hint: L('Мысалы: «Minecraft-та үй салғанда», «досыма есеп түсіндіргенде»', 'Например: «когда строю дома в Minecraft», «когда объясняю другу задачу»', 'E.g. “building in Minecraft”, “explaining a problem to a friend”') },
        { id: 'three_words', type: 'text', max: 80,
          text: L('Досың сені үш сөзбен қалай сипаттар еді?', 'Какими тремя словами тебя описал бы друг?', 'How would a friend describe you in three words?'),
          hint: L('Мысалы: «қайырымды, күлдіргі, тиянақты»', 'Например: «добрый, весёлый, ответственный»', 'E.g. “kind, funny, reliable”') },
        { id: 'energy', type: 'emoji',
          text: L('Көп адам жиналған жерде (сынып кеші, той) өзіңді қалай сезінесің?', 'Как ты себя чувствуешь в большой компании (классный вечер, той)?', 'How do you feel in a big group (class party, celebration)?'),
          options: [{ v: 1, e: '😶', label: L('Тез шаршаймын', 'Быстро устаю', 'Tired quickly') }, { v: 2, e: '🙂', label: L('Жақсы, бірақ көп сөйлемеймін', 'Нормально, но тихо', 'Fine, but quiet') },
            { v: 3, e: '😊', label: L('Жақсы', 'Хорошо', 'Good') }, { v: 4, e: '🤩', label: L('Керемет, көңілім көтеріледі!', 'Отлично, заряжаюсь!', 'Great, it energizes me!') }] },
      ],
    },
    {
      id: 'school', icon: icon('book', 22), badge: BADGE('book'),
      title: L('Мектеп', 'Школа', 'School'),
      cheer: L('Жарайсың! Енді армандар туралы.', 'Молодец! Теперь о мечтах.', 'Well done! Now about dreams.'),
      q: [
        { id: 'fav_subjects', type: 'multi', max: 3, required: true,
          text: L('Саған қай пәндер ұнайды?', 'Какие предметы тебе нравятся?', 'Which subjects do you enjoy?'), options: opts(SUBJECTS) },
        { id: 'easy_subjects', type: 'multi', max: 3,
          text: L('Қай пәндерді оңай түсінесің?', 'Какие предметы даются тебе легко?', 'Which subjects come easily to you?'), options: opts(SUBJECTS) },
        { id: 'hard_subjects', type: 'multi', max: 3,
          text: L('Қай пәндер саған қиын немесе қызық емес?', 'Какие предметы трудные или неинтересные?', 'Which subjects are hard or boring?'), options: opts(SUBJECTS) },
        { id: 'grades', type: 'single',
          text: L('Соңғы тоқсанда көбіне қандай баға алдың?', 'Какие у тебя в основном оценки за последнюю четверть?', 'What were your grades mostly last term?'),
          options: opts([['5', L('Көбі «5»', 'В основном «5»', 'Mostly top grades')], ['45', L('«4» және «5»', '«4» и «5»', 'Good and top')], ['4', L('Көбі «4»', 'В основном «4»', 'Mostly good')], ['34', L('«3» және «4»', '«3» и «4»', 'Average and good')], ['3', L('Көбі «3»', 'В основном «3»', 'Mostly average')]]) },
        { id: 'unt_pair', type: 'single',
          note: L('Бір жұпты бас. Әлі шешпесең, ең соңғы жауапты бас.', 'Нажми одну пару. Если ещё не знаешь, нажми последний ответ.', 'Tap one pair. If you are not sure yet, tap the last answer.'),
          text: L('ҰБТ-да қай екі пәнді таңдап тапсырғың келеді?', 'Какие профильные предметы ты планируешь сдавать на ЕНТ?', 'Which profile subjects do you plan to take at UNT?'),
          options: opts([
            ['math-phys', L('Математика + Физика', 'Математика + Физика', 'Math + Physics')], ['math-it', L('Математика + Информатика', 'Математика + Информатика', 'Math + Computer science')],
            ['math-geo', L('Математика + География', 'Математика + География', 'Math + Geography')], ['bio-chem', L('Биология + Химия', 'Биология + Химия', 'Biology + Chemistry')],
            ['bio-geo', L('Биология + География', 'Биология + География', 'Biology + Geography')], ['hist-law', L('Дүниежүзі тарихы + Құқық', 'Всемирная история + Право', 'World history + Law')],
            ['hist-geo', L('Дүниежүзі тарихы + География', 'Всемирная история + География', 'World history + Geography')], ['lang-lit', L('Тіл + Әдебиет', 'Язык + Литература', 'Language + Literature')],
            ['eng-hist', L('Шет тілі + Дүниежүзі тарихы', 'Иностранный язык + Всемирная история', 'Foreign language + World history')], ['creative', L('Шығармашылық емтихан', 'Творческий экзамен', 'Creative exam')],
            ['unknown', L('Әлі шешкен жоқпын', 'Ещё не решил(а)', 'Not decided yet')]]) },
      ],
    },
    {
      id: 'dreams', icon: icon('rocket', 22), badge: BADGE('rocket'),
      title: L('Армандар', 'Мечты', 'Dreams'),
      cheer: L('Армандарың керемет! Енді жұмыс стилің.', 'Классные мечты! Теперь твой стиль работы.', 'Great dreams! Now your work style.'),
      q: [
        { id: 'dream_jobs', type: 'text', max: 160,
          text: L('Қазір саған қандай мамандықтар қызық?', 'Какие профессии тебе сейчас интересны?', 'Which careers interest you now?'),
          note: L('Бір не бірнеше мамандықты үтір қойып жаз да, «Әрі қарай» түймесін бас. Әзірге ойыңда жоқ болса, бос қалдыр.', 'Напиши одну или несколько профессий через запятую и нажми «Дальше». Если пока ничего нет, оставь пустым.', 'Write one or more careers separated by commas and press “Next”. If you have none yet, leave it empty.'),
          hint: L('Мысалы: дәрігер, дизайнер', 'Например: врач, дизайнер', 'For example: doctor, designer') },
        { id: 'sure', type: 'scale', min: 1, max: 10,
          text: L('Қандай мамандық таңдайтыныңды қаншалықты анық білесің?', 'Насколько ты уверен(а) в выборе будущей профессии?', 'How sure are you about your future career?'),
          labels: [L('мүлде білмеймін', 'Совсем не знаю', 'No idea at all'), L('нақты білемін', 'Точно знаю', 'I know exactly')] },
        { id: 'influence', type: 'multi', max: 3,
          text: L('Мамандық таңдағанда саған кім немесе не көбірек әсер етеді?', 'Кто или что больше всего влияет на твой выбор?', 'Who or what influences your choice most?'),
          options: opts([['me', L('Өзімнің қызығушылығым', 'Мои интересы', 'My own interests')], ['parents', L('Ата-анам', 'Родители', 'Parents')],
            ['relatives', L('Туыстарым', 'Родственники', 'Relatives')], ['friends', L('Достарым', 'Друзья', 'Friends')], ['teacher', L('Мұғалім', 'Учитель', 'Teacher')],
            ['money', L('Жалақысы', 'Размер зарплаты', 'Salary')], ['grant', L('Грантқа түсу мүмкіндігі', 'Шанс получить грант', 'Chance of a grant')],
            ['internet', L('Интернет, блогерлер', 'Интернет, блогеры', 'Internet, bloggers')], ['prestige', L('Мамандықтың беделі', 'Престиж', 'Prestige')]]) },
        { id: 'parents_view', type: 'single',
          text: L('Ата-анаң сенің мамандық таңдауыңа қалай қарайды?', 'Как родители относятся к твоему выбору?', 'How do your parents feel about your choice?'),
          options: opts([['support', L('Не таңдасам да қолдайды', 'Поддерживают любой мой выбор', 'Support whatever I choose')], ['wish', L('Өздері қалаған мамандық бар', 'Хотят определённую профессию', 'Want a particular career')],
            ['discuss', L('Бірге ақылдасамыз', 'Обсуждаем вместе', 'We discuss together')], ['notyet', L('Бұл туралы әлі сөйлескен жоқпыз', 'Ещё не говорили', 'We haven’t talked yet')]]) },
        { id: 'after_school', type: 'single',
          text: L('Мектеп бітірген соң не істегің келеді?', 'Что ты планируешь после школы?', 'What do you plan after school?'),
          options: opts([['uni_kz', L('Қазақстанда университетте оқу', 'Университет в Казахстане', 'University in Kazakhstan')], ['uni_abroad', L('Шетелде университетте оқу', 'Университет за рубежом', 'University abroad')],
            ['college', L('Колледжде оқу', 'Колледж', 'College')], ['work', L('Жұмыс істеу', 'Работать', 'Work')], ['gap', L('Әлі білмеймін', 'Пока не знаю', 'Not sure yet')]]) },
      ],
    },
    {
      id: 'style', icon: icon('tools', 22), badge: BADGE('tools'),
      title: L('Жұмыс стилім', 'Мой стиль работы', 'My work style'),
      cheer: L('Енді сен үшін ең маңыздысын анықтаймыз!', 'Теперь узнаем, что для тебя важнее всего!', 'Now let’s find what matters most to you!'),
      q: [
        { id: 'object', type: 'single', required: true,
          text: L('Немен жұмыс істеген саған көбірек ұнайды?', 'С чем тебе больше нравится работать?', 'What do you prefer working with?'),
          options: opts([['people', L('Адамдармен: түсіндіру, көмектесу, келісу', 'С людьми: объяснять, помогать, договариваться', 'People: explaining, helping, negotiating')],
            ['tech', L('Техникамен: құрастыру, жөндеу, бағдарламалау', 'С техникой: собирать, чинить, программировать', 'Tech: building, fixing, coding')],
            ['nature', L('Табиғатпен: өсімдік, жануар, экология', 'С природой: растения, животные, экология', 'Nature: plants, animals, ecology')],
            ['signs', L('Сандар мен мәтіндермен: есеп, талдау, құжат', 'С числами и текстами: расчёты, анализ, документы', 'Numbers & texts: calculating, analysing, documents')],
            ['art', L('Өнермен: сурет, дизайн, музыка, видео', 'С образами: рисунок, дизайн, музыка, видео', 'Images: art, design, music, video')]]) },
        { id: 'team', type: 'scale', min: 1, max: 5,
          text: L('Жалғыз жұмыс істеген ұнай ма, әлде командамен бе?', 'Тебе больше нравится работать одному или в команде?', 'Do you prefer working alone or in a team?'),
          labels: [L('жалғыз', 'один', 'alone'), L('командамен', 'в команде', 'in a team')] },
        { id: 'place', type: 'single',
          text: L('Болашақта қандай жерде жұмыс істегің келеді?', 'Как ты представляешь своё будущее рабочее место?', 'How do you picture your future workplace?'),
          options: opts([['office', L('Кеңседе, компьютермен', 'Офис, компьютер', 'Office, computer')], ['outdoor', L('Далада, көп қозғалып', 'На улице, в движении', 'Outdoors, on the move')],
            ['lab', L('Зертханада, цехта', 'Лаборатория, цех', 'Lab, workshop')], ['people', L('Адамдар ортасында: мектеп, аурухана, сахна', 'Среди людей: школа, больница, сцена', 'Among people: school, hospital, stage')],
            ['remote', L('Үйде, онлайн', 'Из дома, онлайн', 'From home, online')], ['travel', L('Жол жүріп, саяхаттап', 'В разъездах', 'Travelling')]]) },
        { id: 'lead', type: 'single',
          text: L('Топпен бірге жоба жасағанда саған қай рөл жақын?', 'Какая роль тебе ближе в групповом проекте?', 'Which role suits you in a group project?'),
          options: opts([['leader', L('Жетекші: жұмысты бөліп беремін', 'Лидер: распределяю, направляю', 'Leader: I organise and direct')], ['ideas', L('Ойлап табушы: идея айтамын', 'Генератор идей', 'Idea generator')],
            ['doer', L('Орындаушы: істі бітіремін', 'Исполнитель: делаю конкретную работу', 'Doer: I get the work done')], ['checker', L('Тексеруші: қатені табамын', 'Контролёр: нахожу ошибки', 'Checker: I find mistakes')],
            ['peace', L('Татуластырушы: топты біріктіремін', 'Миротворец: сплачиваю команду', 'Peacemaker: I unite the team')], ['presenter', L('Сөйлеуші: жобаны қорғаймын', 'Спикер: выступаю, защищаю', 'Presenter: I speak and defend')]]) },
      ],
    },
    {
      id: 'values', icon: icon('diamond', 22), badge: BADGE('diamond'),
      title: L('Маған маңызды', 'Что мне важно', 'What matters to me'),
      cheer: L('Соңғы деңгей қалды!', 'Остался последний уровень!', 'Just one level left!'),
      q: [
        { id: 'top_values', type: 'rank', max: 3, required: true,
          text: L('Болашақ жұмысыңда саған не маңызды?', 'Что для тебя важно в будущей работе?', 'What matters to you in your future job?'),
          options: opts([['money', L('Жоғары жалақы', 'Высокая зарплата', 'High salary')], ['help', L('Адамдарға пайда келтіру', 'Польза людям', 'Helping people')],
            ['creative', L('Шығармашыл жұмыс', 'Творчество', 'Creativity')], ['stable', L('Тұрақты жұмыс', 'Стабильность', 'Stability')], ['growth', L('Қызметте өсу', 'Карьерный рост', 'Career growth')],
            ['free', L('Кестені өзім құру, еркіндік', 'Свобода, свой график', 'Freedom, own schedule')], ['respect', L('Құрмет пен бедел', 'Уважение и авторитет', 'Respect and status')],
            ['team', L('Жақсы ұжым', 'Хороший коллектив', 'Great team')], ['country', L('Елге қызмет ету', 'Служить стране', 'Serving the country')],
            ['learn', L('Үнемі жаңа нәрсе үйрену', 'Постоянно учиться новому', 'Always learning')], ['balance', L('Отбасына уақыт қалуы', 'Время для семьи', 'Time for family')]]) },
        { id: 'city', type: 'single',
          text: L('Қай жерде оқып, жұмыс істегің келеді?', 'Где ты хочешь учиться и работать?', 'Where do you want to study and work?'),
          options: opts([['home', L('Өз қаламда / облысымда', 'В своём городе / области', 'In my own city or region')], ['astana', L('Астанада', 'В Астане', 'In Astana')],
            ['almaty', L('Алматыда', 'В Алматы', 'In Almaty')], ['any_kz', L('Қазақстанның кез келген жерінде', 'В любом городе Казахстана', 'Anywhere in Kazakhstan')], ['abroad', L('Шетелде', 'За рубежом', 'Abroad')]]) },
        { id: 'grant_need', type: 'single',
          text: L('Саған грантпен оқу қаншалықты маңызды?', 'Насколько для тебя важно учиться на гранте?', 'How important is studying on a grant for you?'),
          options: opts([['must', L('Тек грантпен оқи аламын', 'Могу учиться только на гранте', 'Only with a grant')], ['want', L('Грант болса дейім, болмаса ақылы оқимын', 'Хочу грант, но возможно и платно', 'Prefer a grant, paid is possible')],
            ['paid', L('Ақылы оқуға дайынмын', 'Готовы и к платному', 'Paid is fine')], ['unknown', L('Білмеймін', 'Не знаю', 'Don’t know')]]) },
      ],
    },
    {
      id: 'final', icon: icon('key', 22), badge: BADGE('key'),
      title: L('Ашық әңгіме', 'Откровенно', 'Openly'),
      cheer: L('Картаң дайын! Сен кереметсің!', 'Твоя карта готова! Ты молодец!', 'Your map is ready! Well done!'),
      q: [
        { id: 'mood', type: 'emoji',
          text: L('Мамандық таңдау туралы ойласаң, көңіл күйің қандай болады?', 'Когда думаешь о выборе профессии, что ты сейчас чувствуешь?', 'When you think about choosing a career, how do you feel?'),
          options: [{ v: 1, e: '😰', label: L('Алаңдаймын', 'Тревожусь', 'Worried') }, { v: 2, e: '😕', label: L('Шатасып жүрмін', 'Запутался(-ась)', 'Confused') },
            { v: 3, e: '😐', label: L('Бәрібір', 'Нейтрально', 'Neutral') }, { v: 4, e: '🙂', label: L('Қызық', 'Интересно', 'Curious') }, { v: 5, e: '😎', label: L('Сенімдімін', 'Уверен(а)', 'Confident') }] },
        { id: 'strengths', type: 'text', max: 200,
          text: L('Өзіңнің ең күшті жағың деп нені айтар едің?', 'Что ты считаешь своей самой сильной стороной?', 'What do you consider your greatest strength?') },
        { id: 'help_needed', type: 'multi', max: 4,
          text: L('Профориентолог саған немен көмектессін?', 'Какой помощи ты ждёшь от профориентолога?', 'What help do you expect from your counselor?'),
          options: opts([['know_self', L('Өзімді жақсырақ түсіну', 'Лучше понять себя', 'Understand myself better')], ['choose', L('Мамандық таңдау', 'Выбрать профессию', 'Choose a career')],
            ['unt', L('ҰБТ пәндерін таңдау', 'Выбрать предметы ЕНТ', 'Pick UNT subjects')], ['uni', L('Университет таңдау', 'Выбрать университет', 'Choose a university')],
            ['grant', L('Грантқа түсе аламын ба, соны білу', 'Узнать шансы на грант', 'Understand grant chances')], ['parents', L('Ата-анаммен сөйлесу', 'Помочь поговорить с родителями', 'Help talking to parents')],
            ['plan', L('Алдағы жоспарымды құру', 'Составить план развития', 'Make a development plan')]]) },
        { id: 'note', type: 'text', max: 400,
          text: L('Профориентологқа өзің туралы тағы не айтқың келеді?', 'Что ещё ты хочешь рассказать профориентологу?', 'What else would you like to tell your counselor?'),
          note: L('Осы жолға жаз. Айтатының болмаса, бос қалдырып, «Әрі қарай» түймесін бас.', 'Напиши здесь. Если нечего добавить, оставь пустым и нажми «Дальше».', 'Write here. If you have nothing to add, leave it empty and press “Next”.'),
          hint: L('Мұны тек сенің профориентологың көреді.', 'Это увидит только твой профориентолог.', 'Only your counselor will see this.') },
      ],
    },
  ],
};

// ---- game layer: a guide speaks a line on every card; choices get pictures ----
const C = { me: ['#5b8def', '#24499a'], school: ['#2fa7a0', '#175e6a'], dreams: ['#9b7ad8', '#3b2a6b'], style: ['#f08a3a', '#9a3a0c'], values: ['#3bb0c9', '#1d5f8a'], final: ['#e0607e', '#7a2a4b'] };
const pic = (g, lv, size = 50) => art(g, { shape: 'circle', c1: C[lv][0], c2: C[lv][1], size });
const SCENE = {
  free_time: ['spark', L('Жол серігің Бағыт: «Сәлем! Алдымен сені танып алайын. Бос уақытың қалай өтеді?»', 'Твой проводник Багыт: «Привет! Сначала давай познакомимся. Как проходит твоё свободное время?»', 'Your guide Bagyt: “Hi! Let’s get to know you. How do you spend free time?”')],
  flow: ['hourglass', L('«Уақытты ұмытып кететін іс — сенің жасырын қазынаң болуы мүмкін»', '«Дело, в котором забываешь о времени, — может быть, твоё скрытое сокровище»', '“The activity that makes you forget time may be your hidden treasure”')],
  three_words: ['people', L('«Достарың сені қалай көреді? Ең жақын үшеуін таңда»', '«Как тебя видят друзья? Выбери три самых точных»', '“How do your friends see you? Pick the three closest”')],
  energy: ['flame', L('«Көп адамның ортасы сенің қуатыңды қалай өзгертеді?»', '«Как шумная компания меняет твою энергию?»', '“How does a big crowd change your energy?”')],
  fav_subjects: ['book', L('«Мектеп аралына келдік! Қай пәндер сені қуантады?»', '«Мы на острове Школы! Какие предметы тебя радуют?»', '“Welcome to School Island! Which subjects make you happy?”')],
  easy_subjects: ['check', L('«Ал қайсысы саған оңай беріледі?»', '«А какие даются тебе легко?»', '“And which come easily?”')],
  hard_subjects: ['mountain', L('«Әркімнің өз асуы бар. Сен үшін қай пән қиын?»', '«У каждого свой перевал. Какой предмет трудный для тебя?»', '“Everyone has a mountain pass. Which subject is hard for you?”')],
  grades: ['medal', L('«Шынайы жауап — ең жақсы жауап»', '«Честный ответ — лучший ответ»', '“An honest answer is the best answer”')],
  unt_pair: ['target', L('«ҰБТ — болашаққа апаратын көпір. Қай пәндерді таңдайсың?»', '«ЕНТ — мост в будущее. Какие предметы выберешь?»', '“The UNT is a bridge to the future. Which subjects?”')],
  dream_jobs: ['rocket', L('«Армандар аралы! Қазір қай мамандықтар көзіңе түсіп жүр?»', '«Остров мечты! Какие профессии тебя сейчас манят?»', '“Dream Island! Which careers catch your eye?”')],
  sure: ['compass', L('«Компасың бағытты қаншалықты нақты көрсетіп тұр?»', '«Насколько точно твой компас показывает направление?»', '“How clearly is your compass pointing?”')],
  influence: ['chat', L('«Таңдауыңа кімнің дауысы көбірек әсер етеді?»', '«Чей голос сильнее влияет на твой выбор?»', '“Whose voice influences your choice most?”')],
  parents_view: ['family', L('«Отбасыңның пікірі де маңызды»', '«Мнение семьи тоже важно»', '“Your family’s view matters too”')],
  after_school: ['road', L('«Мектептің соңғы қоңырауынан кейін жол қайда бұрылады?»', '«Куда повернёт дорога после последнего звонка?»', '“Where does the road turn after the last bell?”')],
  object: ['tools', L('«Шеберхана аралы! Қандай «материалмен» жұмыс істеу саған ұнайды?»', '«Остров мастерской! С каким «материалом» тебе нравится работать?»', '“Workshop Island! What do you like working with?”')],
  team: ['people', L('«Жалғыз жүйрік пе, әлде команда ойыншысы ма?»', '«Одиночка или командный игрок?»', '“Solo runner or team player?”')],
  place: ['house', L('«Көзіңді жұмып, болашақ жұмыс күніңді елестет»', '«Закрой глаза и представь свой будущий рабочий день»', '“Close your eyes and picture your future workday”')],
  lead: ['flag', L('«Командада сен қай рөлде жарқырайсың?»', '«В какой роли ты сияешь в команде?»', '“Which role makes you shine in a team?”')],
  top_values: ['diamond', L('«Қазына аралы! Сандықтан ең құнды үш асылды рет-ретімен ал»', '«Остров сокровищ! Возьми из сундука три самых ценных сокровища по порядку»', '“Treasure Island! Take the three most precious gems in order”')],
  city: ['map', L('«Картадан өз нүктеңді белгіле»', '«Отметь свою точку на карте»', '“Mark your spot on the map”')],
  grant_need: ['coin', L('«Бұл сұрақ грант талдауы үшін керек»', '«Этот вопрос нужен для анализа грантов»', '“This helps with grant analysis”')],
  mood: ['moon', L('«Соңғы арал — ашық әңгіме. Мұнда тек шын көңілмен»', '«Последний остров — откровенный разговор. Только искренне»', '“The last island is an open talk. Just be honest”')],
  strengths: ['bolt', L('«Әр адамның өз күші бар. Сенікі қандай?»', '«У каждого есть своя сила. Какая у тебя?»', '“Everyone has a strength. What’s yours?”')],
  help_needed: ['hands', L('«Профориентолог саған қалай көмектессін?»', '«Как профориентолог может тебе помочь?»', '“How can your counselor help?”')],
  note: ['feather', L('«Қаласаң, бірнеше сөз қалдыр. Мұны тек профориентологың оқиды»', '«Если хочешь, оставь пару слов. Это прочитает только твой профориентолог»', '“Leave a few words if you like. Only your counselor reads this”')],
};
const OPT_G = {
  energy: ['battery', 'battery3', 'sun', 'bolt'], mood: ['cloud', 'question', 'scale', 'eye', 'sun'],
  object: ['people', 'gear', 'leaf', 'chart', 'palette'],
  place: ['laptop', 'mountain', 'flask', 'people', 'house', 'globe'],
  lead: ['flag', 'bulb', 'tools', 'eye', 'hands', 'megaphone'],
  after_school: ['book', 'globe', 'tools', 'briefcase', 'question'],
  parents_view: ['heart', 'target', 'chat', 'clock'],
  city: ['house', 'star', 'mountain', 'map', 'globe'],
  grant_need: ['lock', 'medal', 'coin', 'question'],
  grades: ['star', 'medal', 'check', 'plant', 'leaf'],
};
// three words → pick 3 traits (less typing); strengths → pick up to 3
const TRAITS = [['kind', L('Мейірімді', 'Добрый', 'Kind')], ['funny', L('Көңілді', 'Весёлый', 'Funny')], ['reliable', L('Сенімді', 'Надёжный', 'Reliable')], ['smart', L('Ақылды', 'Умный', 'Smart')], ['calm', L('Сабырлы', 'Спокойный', 'Calm')], ['brave', L('Батыл', 'Смелый', 'Brave')], ['creative', L('Шығармашыл', 'Творческий', 'Creative')], ['active', L('Белсенді', 'Активный', 'Active')], ['careful', L('Ұқыпты', 'Аккуратный', 'Careful')], ['curious', L('Ізденімпаз', 'Любознательный', 'Curious')], ['leader', L('Көшбасшы', 'Лидер', 'Leader')], ['honest', L('Шыншыл', 'Справедливый', 'Fair')]];
const STRENGTHS = [['logic', L('Логика, есеп', 'Логика, задачи', 'Logic, problem-solving')], ['words', L('Сөйлеу, жазу', 'Говорить, писать', 'Speaking, writing')], ['hands', L('Қолмен жасау', 'Делать руками', 'Making things')], ['people', L('Адамдармен тіл табысу', 'Ладить с людьми', 'Getting on with people')], ['art', L('Сурет, дизайн, музыка', 'Рисунок, дизайн, музыка', 'Art, design, music')], ['sport', L('Спорт, төзімділік', 'Спорт, выносливость', 'Sport, stamina')], ['order', L('Тәртіп, жоспар', 'Порядок, план', 'Order, planning')], ['ideas', L('Жаңа идеялар', 'Новые идеи', 'New ideas')], ['help', L('Қамқорлық, көмек', 'Забота, помощь', 'Caring, helping')], ['tech', L('Техника, гаджет', 'Техника, гаджеты', 'Tech, gadgets')], ['memory', L('Жақсы есте сақтау', 'Хорошая память', 'Good memory')], ['lead', L('Ұйымдастыру', 'Организовать', 'Organising')]];
ANKETA.levels.forEach((lv) => lv.q.forEach((q) => {
  const sc = SCENE[q.id]; if (sc) { q.art = pic(sc[0], lv.id, 58); q.scene = sc[1]; }
  if (q.id === 'three_words') Object.assign(q, { type: 'multi', max: 3, required: true, options: opts(TRAITS), text: L('Досыңнан «ол қандай адам?» деп сұраса, сен туралы не дер еді?', 'Если спросить друга, какой ты человек, что он скажет?', 'What would a friend say about you?') });
  if (q.id === 'strengths') Object.assign(q, { type: 'multi', max: 3, required: true, options: opts(STRENGTHS), text: L('Сенің ең мықты жақтарың қандай?', 'Какие твои самые сильные стороны?', 'What are your strongest sides?') });
  const g = OPT_G[q.id];
  if (g && q.options) { q.type = 'pics'; q.options.forEach((o, k) => { o.art = pic(g[k] || 'star', lv.id, 46); delete o.e; }); }
}));
ANKETA.theme = 'map';
ANKETA.guideArt = art('map', { shape: 'ticket', c1: '#5b8def', c2: '#24499a', size: 120, ring: true });
// treasure-map progress: six islands joined by a dotted path; a boat sails along
ANKETA.progressArt = (i, total) => {
  const isl = [[40, 56], [140, 30], [250, 58], [360, 28], [470, 56], [575, 32]];
  const per = ANKETA.levels.map((l) => l.q.length), bounds = per.reduce((a, n) => [...a, a[a.length - 1] + n], [0]);
  const li = Math.min(5, bounds.findIndex((b, k) => i < bounds[k + 1]));
  const f = (i - bounds[li]) / per[li];
  const [x1, y1] = isl[li], [x2, y2] = isl[Math.min(5, li + 1)];
  const bx = li === 5 ? x1 : x1 + (x2 - x1) * f, by = li === 5 ? y1 : y1 + (y2 - y1) * f;
  return `<svg viewBox="0 0 620 90" width="100%" height="80" aria-hidden="true">
    <path d="M${isl.map((p) => p.join(' ')).join(' L')}" fill="none" stroke="#9fb6dc" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>
    ${isl.map(([x, y], k) => `<g transform="translate(${x} ${y})"><ellipse rx="26" ry="11" fill="${k < li ? '#f4c765' : k === li ? '#7fc8a9' : '#cfe0f5'}"/><path d="M-6 -4 q6 -14 12 0" fill="none" stroke="${k <= li ? '#2f8f6a' : '#9fb6dc'}" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
    <g transform="translate(${bx} ${by - 16})"><path d="M-12 6h24l-5 7h-14z" fill="#d9652b"/><path d="M0 6V-12l10 12z" fill="#fff" stroke="#24499a" stroke-width="1.5"/><circle class="q-now" r="18" fill="none" stroke="#f0a12e" stroke-opacity=".5" stroke-width="2"/></g></svg>`;
};
