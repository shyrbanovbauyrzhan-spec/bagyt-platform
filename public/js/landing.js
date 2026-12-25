// Бағыт · the public home page. It has its own header, so the usual side menu is hidden while it is open.
import { getLang, tr } from './i18n.js?v=89';
import { CHARACTERS } from './avatar.js?v=89';
import { petSvg } from './pets.js?v=75';

const pic = (name, { alt = '', lazy = true, w = 300, h = 300 } = {}) => `<img src="img/home/${name}.webp" alt="${alt}" width="${w}" height="${h}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
const STAR = 'M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37Z';
const star = (on) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${STAR}" fill="${on ? '#f4c765' : '#cfd9ec'}"/></svg>`;
const LOGO = '<img src="logo.svg" alt="" width="40" height="40">';
const COLORS = ['#a594ff', '#f49a45', '#35b597', '#f0719d', '#5fb0f5'];
const GLYPHS = [
  '<circle cx="8" cy="8" r="3.500"/><circle cx="16" cy="8" r="3.500"/><path d="M2 20c0-4 3-6 6-6s4 1 4 3c0-2 1-3 4-3s6 2 6 6"/>',
  '<path d="M12 12V3a9 9 0 0 1 7.800 4.500zM12 12l7.800-4.500a9 9 0 0 1-2 12zM12 12l5.800 7.500a9 9 0 0 1-12 0zM12 12l-6.200 7.500A9 9 0 0 1 12 3"/>',
  '<path d="M12 2.500l8.300 4.750v9.500L12 21.500l-8.300-4.750v-9.500z"/><path d="M12 7l5 3-1 6-5 1-3-4z"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 3l7.800 13.500H4.200zM5 6.500h14M12 21L5 6.500M12 21l7-14.500"/>',
  '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.200" fill="currentColor"/><circle cx="15" cy="12" r="2.200" fill="currentColor"/><circle cx="7" cy="17" r="2.200" fill="currentColor"/>',
];
const SUNS = [
  '<circle cx="28" cy="34" r="12" fill="#f0793f"/><path d="M6 46h44M28 8v8M10 18l5 5M46 18l-5 5" stroke="#f0793f" stroke-width="4" stroke-linecap="round" fill="none"/>',
  '<circle cx="28" cy="28" r="12" fill="#f4a92b"/><path d="M28 5v6M28 45v6M5 28h6M45 28h6M12 12l4 4M40 40l4 4M44 12l-4 4M16 40l-4 4" stroke="#f4a92b" stroke-width="4" stroke-linecap="round" fill="none"/>',
  '<path d="M36 8a21 21 0 1 0 12 32A18 18 0 0 1 36 8z" fill="#f4c765"/>',
];

// The photo game. Answer number i of every question leans towards result number i.
const GAME = [
  [['Бос күнің болса, қайсысын істер едің?', 'Свободный день. Чем займёшься?', 'A free day. What would you do?'],
    [['robot', ['Бірдеңе құрастырамын', 'Что-нибудь соберу', 'Build something']], ['it', ['Сурет салып, дизайн жасаймын', 'Порисую, сделаю дизайн', 'Draw and design']], ['talk', ['Адамдармен сөйлесемін', 'Пообщаюсь с людьми', 'Talk to people']], ['laser', ['Тәжірибе жасап көремін', 'Поставлю опыт', 'Run an experiment']]]],
  [['Мектепте концерт болады. Сен не істейсің?', 'В школе концерт. Что берёшь на себя?', 'There is a school concert. What do you do?'],
    [['maket', ['Сахнаны безендіріп, құрастырамын', 'Соберу и украшу сцену', 'Build the stage']], ['singer', ['Өзім сахнаға шығамын', 'Сам выйду на сцену', 'Go on stage']], ['teacher', ['Жұртты жинап, ұйымдастырамын', 'Соберу и организую всех', 'Bring people together']], ['data', ['Бәрін есептеп, жоспарлаймын', 'Всё посчитаю и спланирую', 'Plan and count everything']]]],
  [['Бір күнге қонаққа шақырса, қайда барасың?', 'Куда пойдёшь в гости на один день?', 'Where would you spend a day as a guest?'],
    [['build', ['Құрылыс алаңына', 'На стройку', 'A building site']], ['cam', ['Киностудияға', 'На киностудию', 'A film studio']], ['doc', ['Ауруханаға', 'В больницу', 'A hospital']], ['lab', ['Зертханаға', 'В лабораторию', 'A laboratory']]]],
];
const RESULTS = [
  [['Қолыңнан іс келетін сияқты', 'Похоже, у тебя золотые руки', 'You seem to be good with your hands'], ['Ойлағаныңды өз қолыңмен жасап, нәтижесін бірден көрген саған ұнайды.', 'Тебе нравится делать своими руками и сразу видеть результат.', 'You like making things and seeing the result at once.'],
    [['robot', ['Робот инженері', 'Инженер роботов', 'Robotics engineer']], ['build', ['Құрылыс инженері', 'Инженер-строитель', 'Civil engineer']], ['plane', ['Авиатехник', 'Авиатехник', 'Aircraft technician']]]],
  [['Көзің әдемілікке үйір сияқты', 'Похоже, ты замечаешь красоту', 'You seem to notice beauty'], ['Жұрт байқамаған нәрсені көресің, соны өзіңше көрсеткің келеді.', 'Ты видишь то, мимо чего другие проходят, и хочешь показать это по-своему.', 'You see what others miss and want to show it your way.'],
    [['it', ['Дизайнер', 'Дизайнер', 'Designer']], ['cam', ['Оператор', 'Оператор', 'Camera operator']], ['mural', ['Суретші', 'Художник', 'Artist']]]],
  [['Адамға жақын жансың', 'Тебе близки люди', 'You are a people person'], ['Біреуді тыңдап, көмектесіп, түсіндіріп берген саған оңай тиетін сияқты.', 'Похоже, тебе легко выслушать, помочь и объяснить.', 'Listening, helping and explaining seem to come easily to you.'],
    [['doc', ['Дәрігер', 'Врач', 'Doctor']], ['math', ['Мұғалім', 'Учитель', 'Teacher']], ['law', ['Заңгер', 'Юрист', 'Lawyer']]]],
  [['«Неге?» деген сұрақты жақсы көресің', 'Ты любишь вопрос «почему?»', 'You love asking “why?”'], ['Бір нәрсенің түбіне жетпей тынбайтын сияқтысың.', 'Похоже, ты не успокоишься, пока не дойдёшь до сути.', 'You don’t seem to rest until you get to the bottom of things.'],
    [['lab', ['Зертхана маманы', 'Лаборант-исследователь', 'Lab specialist']], ['data', ['Дерек талдаушы', 'Аналитик данных', 'Data analyst']], ['arch', ['Археолог', 'Археолог', 'Archaeologist']]]],
];
const SAY = [
  ['Мен Барыспын. Үш суретті басып көр, жолды бірге бастаймыз.', 'Я Барс. Выбери три картинки, и начнём путь вместе.', 'I’m the Snow Leopard. Tap three pictures and we’ll set off together.'],
  ['Жақсы бастадың! Тағы екеуі қалды.', 'Хорошее начало! Осталось два.', 'Good start! Two more to go.'],
  ['Соңғы сұрақ. Көп ойланба.', 'Последний вопрос. Долго не думай.', 'Last question. Don’t think too long.'],
  ['Міне, бірінші ізің. Анығын жолда көреміз.', 'Вот твой первый след. Точнее узнаем в пути.', 'Here is your first clue. We’ll learn more on the road.'],
];
const STOPS = [
  [['16 тұлға типі', '16 типов личности', '16 personality types'], ['Мінезің қай кейіпкерге ұқсайды', 'На какого героя похож твой характер', 'Which hero is most like you'], 'pg3', ['16 кейіпкердің қайсысы сенсің, соны білесің. Қалай демаласың, қалай шешім қабылдайсың, адамдармен қалай сөйлесесің, бәрі жазылады.', 'Узнаешь, кто ты из 16 героев: как отдыхаешь, как принимаешь решения, как общаешься с людьми.', 'Find out which of the 16 heroes you are: how you rest, decide and talk to people.']],
  [['Гарднер', 'Гарднер', 'Gardner'], ['Ақылың қай жағынан жүйрік', 'В чём силён твой ум', 'Where your mind is strongest'], 'pg6', ['Ақылдың тоғыз түрі бар. Біреу сөзге, біреу санға, біреу әуенге жүйрік. Сенікі қайсысы екенін дөңгелектен көресің.', 'Есть девять видов ума. Кому-то легко даются слова, кому-то числа, кому-то музыка. Свой увидишь на круге.', 'There are nine kinds of intelligence. Some people are quick with words, some with numbers, some with music. You will see yours on the wheel.']],
  [['Холланд тесті (RIASEC)', 'Тест Холланда (RIASEC)', 'Holland test (RIASEC)'], ['Қандай жұмыс саған ұнайды', 'Какая работа тебе по душе', 'What work you would enjoy'], 'pg9', ['Қолмен жасау, зерттеу, ойлап табу, көмектесу, басқару, ретке келтіру. Алтауының қайсысы саған жақын екенін алтыбұрыш көрсетеді.', 'Мастерить, исследовать, придумывать, помогать, руководить, наводить порядок. Шестиугольник покажет, что из этого твоё.', 'Making, exploring, creating, helping, leading, organising. The hexagon shows which of the six is closest to you.']],
  [['Эннеаграмма', 'Эннеаграмма', 'Enneagram'], ['Сені іштей не қозғайды', 'Что движет тобой изнутри', 'What drives you inside'], 'pg12', ['Біреуді жеңіс, біреуді тыныштық, біреуді әділдік жетелейді. Тоғыз нүктенің қайсысы сенікі екенін табасың.', 'Одним важна победа, другим покой, третьим справедливость. Найдёшь свою из девяти точек.', 'Some people want to win, some want peace, some want fairness. Find yours among the nine points.']],
  [['Мінез қырлары', 'Черты характера', 'Personality traits'], ['Қай жағың мықты', 'Твои сильные стороны', 'Your strong sides'], 'pg14', ['Мінезіңнің бес қыры өлшенеді. Күшті жағың да, көңіл бөлетін жағың да ашық айтылады.', 'Измеряются пять черт характера. Прямо сказано и о сильных сторонах, и о том, чему уделить внимание.', 'Five sides of your personality are measured. You read plainly about your strengths and what needs attention.']],
];
const SPOTS = [[3, 63], [45, 65.5], [82, 74], [24, 59], [44, 20]];
const DAYS = [
  [['Дәрігер', 'Врач', 'Doctor'], 'doc', [['Науқастардың шағымын тыңдап, қарап шығады.', 'Выслушивает и осматривает пациентов.', 'Listens to patients and examines them.'], ['Талдау мен суретке қарап, диагноз қояды.', 'Смотрит анализы и снимки, ставит диагноз.', 'Studies tests and scans, makes a diagnosis.'], ['Емнің нәтижесін тексереді.', 'Проверяет, помогает ли лечение.', 'Checks how the treatment is working.']]],
  [['Дизайнер', 'Дизайнер', 'Designer'], 'it', [['Тапсырыс берушіден не керегін сұрайды.', 'Узнаёт у заказчика, что нужно.', 'Asks the client what they need.'], ['Бірнеше эскиз сызып, түсін таңдайды.', 'Рисует эскизы, подбирает цвета.', 'Draws sketches and picks colours.'], ['Дайын үлгісін шеберге жібереді.', 'Отправляет готовый макет мастеру.', 'Sends the finished layout to production.']]],
  [['Құрылыс инженері', 'Инженер-строитель', 'Civil engineer'], 'build', [['Алаңды аралап, бригадаға жұмыс бөледі.', 'Обходит площадку, раздаёт задачи бригаде.', 'Walks the site and assigns the work.'], ['Сызбаны есептеп, бетон сапасын тексереді.', 'Делает расчёты, проверяет качество бетона.', 'Does calculations and checks the concrete.'], ['Материал мен шығынды санап шығады.', 'Считает материалы и расходы.', 'Counts materials and costs.']]],
  [['Журналист', 'Журналист', 'Journalist'], 'photog', [['Оқиға орнына барып, адамдармен сөйлеседі.', 'Едет на место события, говорит с людьми.', 'Goes to the scene and talks to people.'], ['Деректі екі-үш жерден тексереді.', 'Проверяет факты в двух-трёх источниках.', 'Checks the facts in two or three places.'], ['Материалын жазып, видеосын құрастырады.', 'Пишет материал и монтирует видео.', 'Writes the story and edits the video.']]],
];
const PARTS = [['Таңертең', 'Утром', 'Morning'], ['Түсте', 'Днём', 'Midday'], ['Кешке', 'Вечером', 'Evening']];
const FACES = [['singer', ['Әнші', 'Певица', 'Singer']], ['pilot', ['Ұшқыш', 'Пилот', 'Pilot']], ['sew', ['Сән дизайнері', 'Модельер', 'Fashion designer']], ['agro', ['Агроном', 'Агроном', 'Agronomist']], ['law', ['Заңгер', 'Юрист', 'Lawyer']], ['plane', ['Авиатехник', 'Авиатехник', 'Aircraft technician']], ['mural', ['Суретші', 'Художник', 'Artist']], ['vet', ['Мал дәрігері', 'Ветеринар', 'Vet']], ['arch', ['Археолог', 'Археолог', 'Archaeologist']], ['dombra', ['Музыкант', 'Музыкант', 'Musician']]];
const FLAMES = [
  ['Leopard', 'burn', 0.66, ['Бірінші күн', 'Первый день', 'Day one'], ['Шырақ енді жанды.', 'Огонёк только зажёгся.', 'The flame has just been lit.']],
  ['Fox', 'joy', 1.1, ['Күн сайын келсең', 'Заходишь каждый день', 'You come every day'], ['Шырақ үлкейіп, кейіпкерің қуанады.', 'Огонёк растёт, герой рад.', 'The flame grows, your hero is happy.']],
  ['Bear', 'low', 0.8, ['Бір күн келмесең', 'Пропустишь день', 'You miss a day'], ['Шырақ әлсірейді.', 'Огонёк слабеет.', 'The flame weakens.']],
  ['Wolf', 'cold', 1, ['Ұзақ келмесең', 'Долго не заходишь', 'You are away for long'], ['Жаурап қалады. Қайтып келсең, бірден жылынады.', 'Он замёрзнет. Вернёшься, и сразу согреется.', 'It gets cold, and warms up as soon as you return.']],
];

export function landing(root, { onLang }) {
  const start = (cls = '') => `<a class="ld-btn ${cls}" href="#/auth">${tr(['Жолға шығу', 'В путь', 'Set off'])}</a>`;
  const langs = [['kk', 'Қаз'], ['ru', 'Рус'], ['en', 'Eng']];
  root.innerHTML = `<div class="ld">
  <section class="ld-hero">
    <header class="ld-head"><a class="ld-brand" href="#/">${LOGO}<span>Бағыт<small>${tr(['кәсіби бағдар', 'профориентация', 'career guidance'])}</small></span></a>
      <nav>${[['#/specialties', ['Мамандықтар', 'Специальности', 'Careers']], ['#/universities', ['Университеттер', 'Университеты', 'Universities']], ['#/grants', ['Гранттар', 'Гранты', 'Grants']]].map(([h, n]) => `<a href="${h}">${tr(n)}</a>`).join('')}<a href="https://bagyt-sim.workspace-172585.chatgpt.site/#catalog" target="_blank" rel="noopener">${tr(['Бағыт Симс', 'Бағыт Симс', 'BAĞYT SIM'])}</a></nav>
      <div class="ld-lang">${langs.map(([code, name]) => `<button type="button" data-l="${code}" aria-pressed="${getLang() === code}">${name}</button>`).join('')}</div>
      <a class="ld-in" href="#/auth">${tr(['Кіру', 'Войти', 'Sign in'])}</a></header>
    <div class="ld-w ld-first">
      <div class="ld-left"><div><h1>${tr(['Кім болам?', 'Кем я буду?', 'Who will I be?'])}</h1><p class="ld-lead">${tr(['Жауабын бірге іздейік.', 'Давай искать ответ вместе.', 'Let’s find the answer together.'])}</p>
        <p class="ld-code"><a class="ld-btn ghost" href="#/auth">${tr(['Промокодым бар', 'У меня есть промокод', 'I have a promo code'])}</a></p></div>
        <div class="ld-guide"><div class="ld-pet"></div><p class="ld-say" aria-live="polite"></p></div></div>
      <div class="ld-game" aria-live="polite"></div>
    </div>
  </section>
  <section class="ld-doubt"><div class="ld-w"><h2>${tr(['Басыңда осындай ой жүр ме?', 'Знакомые мысли?', 'Do these thoughts sound familiar?'])}</h2>
    <ul>${[['Анам дәрігер бол дейді', 'Мама говорит: иди на врача', 'Mum says I should be a doctor'], ['Балым қайда жетсе, сонда барам', 'Пойду, куда хватит баллов', 'I’ll go wherever my score lets me'], ['Маған бәрі ұнайды', 'Мне нравится всё', 'I like everything'], ['Маған ештеңе ұнамайды', 'Мне ничего не нравится', 'I don’t like anything'], ['Досым IT-ге барады, мен де сонда шығармын', 'Друг идёт в IT, наверное, и я туда', 'My friend is going into IT, so maybe I will too']].map((x) => `<li>${tr(x)}</li>`).join('')}</ul>
    <p>${tr(['Мұндай ой көп адамда болады. Алдымен өзіңді танып ал, мамандықты содан кейін таңдаған оңай.', 'Так думают многие. Сначала узнай себя, тогда и профессию выбрать легче.', 'Many people think like this. Get to know yourself first, and choosing a career becomes easier.'])}</p></div></section>
  <section class="ld-cast"><div class="ld-w"><h2>${tr(['Жолға өз кейіпкеріңмен шығасың', 'В путь отправишься со своим героем', 'You travel with your own hero'])}</h2>
    <p>${tr(['Он екі кейіпкердің бірін таңдайсың. Ол тест тапсырғанда қасыңда жүреді.', 'Выбираешь одного из двенадцати. Он рядом, пока ты проходишь тесты.', 'Choose one of twelve. It stays by your side while you take the tests.'])}</p>
    <ul>${CHARACTERS.map((c) => `<li><button type="button" data-c="${c.id}">${petSvg(c.id, 'burn', { still: true })}<b>${tr([c.name.kk, c.name.ru, c.name.en])}</b><small>${tr([c.trait.kk, c.trait.ru, c.trait.en])}</small></button></li>`).join('')}</ul></div></section>
  <section class="ld-flames"><div class="ld-w"><h2>${tr(['Сен келсең, шырағы жанады', 'Ты приходишь, и огонёк горит', 'When you come, the flame burns'])}</h2>
    <ul>${FLAMES.map(([id, mood, size, title, text]) => `<li>${petSvg(id, mood, { size })}<h3>${tr(title)}</h3><p>${tr(text)}</p></li>`).join('')}</ul></div></section>
  <section class="ld-road"><div class="ld-w"><h2>${tr(['Бес аялдама, бір жол', 'Пять остановок, один путь', 'Five stops, one road'])}</h2>
    <p>${tr(['Анкетадан шығасың да, жұлдызға жетесің. Аялдаманы басып, ішіне қарап көр.', 'Начинаешь с анкеты и доходишь до звезды. Нажми на остановку и загляни внутрь.', 'Start with the questionnaire and reach the star. Tap a stop to look inside.'])}</p></div>
    <div class="ld-map"><img src="img/home/road.svg" alt="" width="1280" height="820" loading="lazy">
      <ol>${STOPS.map(([name, lead], i) => `<li style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%"><button type="button" data-s="${i}" aria-pressed="false"><i style="background:${COLORS[i]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${GLYPHS[i]}</svg></i><span><b>${tr(name)}</b>${tr(lead)}</span></button></li>`).join('')}</ol></div>
    <div class="ld-peek"></div></section>
  <section class="ld-book"><div class="ld-w"><div><h2>${tr(['Соңында өзің туралы кітап аласың', 'В конце получишь книгу о себе', 'In the end you get a book about yourself'])}</h2>
    <p>${tr(['Кейіпкерің, мықты жағың, саған сай мамандықтар және алдағы 30 күнде не істейтінің. Бәрі бір PDF-те, ата-анаңа да көрсете аласың.', 'Твой герой, сильные стороны, подходящие профессии и план на 30 дней. Всё в одном PDF, его можно показать родителям.', 'Your hero, your strengths, careers that suit you and a plan for the next 30 days. All in one PDF you can show your parents.'])}</p>${start('dark')}</div>
    <div class="ld-pages">${['pg14', 'pg12', 'pg9', 'pg3', 'pg1'].map((p) => pic(p, { w: 600, h: 848, alt: p === 'pg1' ? tr(['Есептің мұқабасы', 'Обложка отчёта', 'Report cover']) : '' })).join('')}</div></div></section>
  <section class="ld-day"><div class="ld-w"><h2>${tr(['Бір күнге басқа адам болып көр', 'Побудь кем-то другим один день', 'Be someone else for a day'])}</h2>
    <div class="ld-tabs">${DAYS.map(([name], i) => `<button type="button" data-d="${i}" aria-pressed="false">${tr(name)}</button>`).join('')}</div><div class="ld-one"></div>
    <div class="ld-more"><p>${tr(['Әр мамандықта не істейтіні, қай университетте оқытатыны және грант балы жазылған.', 'О каждой специальности написано, чем занимаются, где учат и какие баллы нужны для гранта.', 'For each career you can read what people do, where to study and the grant scores.'])}</p><a class="ld-btn dark" href="#/specialties">${tr(['Бәрін аралау', 'Смотреть все', 'See them all'])}</a></div></div>
    <ul class="ld-faces">${FACES.map(([p, n]) => `<li>${pic(p)}<b>${tr(n)}</b></li>`).join('')}</ul></section>
  <section class="ld-parents"><div class="ld-w"><h2>${tr(['Ата-анаға екі ауыз сөз', 'Пара слов родителям', 'A word to parents'])}</h2><dl>${[
    [['Тест баламның болашағын шешіп қоя ма?', 'Тест решит будущее моего ребёнка?', 'Does a test decide my child’s future?'], ['Жоқ. Тест бағытты көрсетеді, ал шешімді балаңызбен бірге қабылдайсыз.', 'Нет. Тест показывает направление, а решение вы принимаете вместе с ребёнком.', 'No. A test points in a direction; you and your child make the decision.']],
    [['Есепті өзім түсінем бе?', 'Я сам пойму отчёт?', 'Will I understand the report?'], ['Түсінесіз. Есеп қарапайым тілмен жазылған, психологиядан хабарыңыз болмаса да оқи бересіз.', 'Да. Он написан простым языком, знать психологию не нужно.', 'Yes. It is written in plain language; no knowledge of psychology is needed.']],
    [['Баламның жауабын кім көреді?', 'Кто увидит ответы ребёнка?', 'Who can see my child’s answers?'], ['Балаңыз, оның профориентологы және платформа әкімшісі.', 'Ребёнок, его профориентолог и администратор платформы.', 'Your child, their career counsellor and the platform administrator.']],
  ].map(([q, a]) => `<div><dt>${tr(q)}</dt><dd>${tr(a)}</dd></div>`).join('')}</dl></div></section>
  <section class="ld-end"><div class="ld-w"><div class="ld-crew">${['Owl', 'Fox', 'Leopard', 'Eagle', 'Wolf'].map((id) => petSvg(id)).join('')}</div><h2>${tr(['Жолға бірге шығамыз', 'Отправимся вместе', 'Let’s set off together'])}</h2>${start()}
    <p class="ld-foot">${[['mamandyq/', ['Барлық мамандық', 'Все профессии', 'All careers']], ['universitet/', ['Барлық университет', 'Все университеты', 'All universities']], ['grant/', ['Грант және ҰБТ', 'Грант и ЕНТ', 'Grants and UNT']]].map(([page, name]) => `<a href="${getLang() === 'ru' ? 'ru/' : ''}${page}">${tr(name)}</a> · `).join('')}<a href="https://bagyt-sim.workspace-172585.chatgpt.site/#catalog" target="_blank" rel="noopener">${tr(['Бағыт Симс', 'Бағыт Симс', 'BAĞYT SIM'])}</a> · <a href="privacy.html">${tr(['Құпиялылық саясаты', 'Политика конфиденциальности', 'Privacy policy'])}</a></p></div></section>
  </div>`;

  const $ = (s) => root.querySelector(s);
  const press = (selector, chosen) => root.querySelectorAll(selector).forEach((b) => b.setAttribute('aria-pressed', String(b === chosen)));

  // Guide and game
  const answers = [];
  let calm;
  const guide = (mood) => { $('.ld-pet').innerHTML = petSvg('Leopard', mood, { size: 0.7 + answers.length * 0.13 }); };
  const game = () => {
    const n = answers.length;
    $('.ld-say').textContent = tr(SAY[n]);
    const stars = `<div class="ld-stars">${[0, 1, 2].map((i) => star(i < n)).join('')}<span>${n < 3 ? `${n + 1} / 3` : tr(['Үш жұлдыз жанды', 'Все три звезды горят', 'All three stars are lit'])}</span></div>`;
    if (n < 3) {
      const [question, options] = GAME[n];
      $('.ld-game').innerHTML = `${stars}<h2>${tr(question)}</h2><div class="ld-options">${options.map(([p, label], i) => `<button type="button" data-a="${i}">${pic(p, { lazy: false })}<span>${tr(label)}</span></button>`).join('')}</div>`;
    } else {
      const [title, text, jobs] = RESULTS[answers[1] === answers[2] ? answers[1] : answers[0]];
      $('.ld-game').innerHTML = `${stars}<h2>${tr(title)}</h2><p>${tr(text)}</p><ul class="ld-jobs">${jobs.map(([p, name]) => `<li>${pic(p, { lazy: false })}<b>${tr(name)}</b></li>`).join('')}</ul>
        <p class="ld-note">${tr(['Бұл жай ойын, тест емес. Нағыз жауапты бес тест береді.', 'Это просто игра, а не тест. Настоящий ответ дадут пять тестов.', 'This is just a game, not a test. The five tests give the real answer.'])}</p><div class="ld-act">${start()}<button type="button" class="ld-btn line" data-again>${tr(['Қайта ойнау', 'Ещё раз', 'Play again'])}</button></div>`;
    }
  };
  $('.ld-game').onclick = (event) => {
    const option = event.target.closest('[data-a]');
    if (option) answers.push(Number(option.dataset.a));
    else if (event.target.closest('[data-again]')) answers.length = 0;
    else return;
    game();
    clearTimeout(calm);
    guide('joy');
    calm = setTimeout(() => { if (root.contains($('.ld-pet'))) guide('burn'); }, answers.length === 3 ? 2400 : 1100);
  };
  guide('burn');
  game();

  // Characters: only the chosen one moves, so the row stays light on phones
  $('.ld-cast ul').onclick = (event) => {
    const button = event.target.closest('[data-c]');
    if (!button) return;
    root.querySelectorAll('.ld-cast .pet:not(.still)').forEach((pet) => { pet.outerHTML = petSvg(pet.closest('[data-c]').dataset.c, 'burn', { still: true }); });
    button.querySelector('.pet').outerHTML = petSvg(button.dataset.c, 'joy');
    press('.ld-cast button', button);
  };

  // Road
  const stop = (i) => {
    const [name, , page, text] = STOPS[i];
    $('.ld-peek').innerHTML = `<div class="ld-w"><div><span style="background:${COLORS[i]}">${tr([`${i + 1}-аялдама`, `Остановка ${i + 1}`, `Stop ${i + 1}`])}</span><h3>${tr(name)}</h3><p>${tr(text)}</p></div><div class="ld-page">${pic(page, { w: 600, h: 848, alt: tr(['Есептің үлгі беті', 'Пример страницы отчёта', 'Sample report page']) })}</div></div>`;
    press('.ld-map button', $(`[data-s="${i}"]`));
  };
  $('.ld-map ol').onclick = (event) => { const b = event.target.closest('[data-s]'); if (b) stop(Number(b.dataset.s)); };
  stop(0);

  // One day in a job
  const day = (i) => {
    const [name, photo, parts] = DAYS[i];
    $('.ld-one').innerHTML = `${pic(photo, { alt: tr(name) })}<ol>${parts.map((text, k) => `<li><svg viewBox="0 0 56 56" aria-hidden="true">${SUNS[k]}</svg><h3>${tr(PARTS[k])}</h3>${tr(text)}</li>`).join('')}</ol>`;
    press('.ld-tabs button', $(`[data-d="${i}"]`));
  };
  $('.ld-tabs').onclick = (event) => { const b = event.target.closest('[data-d]'); if (b) day(Number(b.dataset.d)); };
  day(0);

  $('.ld-lang').onclick = (event) => { const b = event.target.closest('[data-l]'); if (b) onLang(b.dataset.l); };

  // Animations run only for the parts that are on the screen
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('ld-off', !e.isIntersecting)));
    root.querySelectorAll('.ld > section').forEach((section) => watch.observe(section));
  }
}
