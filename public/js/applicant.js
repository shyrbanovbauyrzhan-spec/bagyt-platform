// The applicant's road from choosing subjects to enrolment. What a grant and the ҰБТ are is explained in grants.js.
import { tr } from './i18n.js?v=84';
import { bars, icon, parts, strip } from './visuals.js?v=86';
import { doubleCard, compareNav } from './university-directory.js?v=86';
import { tests, admission, period, phase, todayBox, datesNote, sourceList, REGISTER, APPLY } from './admission-dates.js?v=86';

const store = {
  get: (key) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key, value) => { try { localStorage.setItem(key, value); } catch { /* The page works without saving. */ } },
};
const testOf = (key) => tests.find((x) => x.key === key);
const more = (title, body) => `<details class="tp-programme"><summary>${tr(title)}</summary><div class="tp-programme-inner">${body}</div></details>`;
const list = (rows) => `<ul class="ag-list">${rows.map((x) => `<li>${tr(x)}</li>`).join('')}</ul>`;

const WHO = [
  { key: '9', name: ['9-сынып', '9 класс', 'Year 9'], tips: [
    ['Саған әзірге құжат тапсырудың керегі жоқ, асықпай қызығатын саланы тап. Тест тапсырып, мамандықтарды оқып көр.', 'Документы подавать ещё рано. Спокойно ищи, что тебе интересно: пройди тесты и почитай о профессиях.', 'No paperwork yet. Find out what interests you: take the tests and read about careers.'],
    ['Мектепте қалсаң, 10-сыныпта бағыт таңдайсың. Ұнаған мамандығыңа қай екі пән керегін қазір қарап қой.', 'Если остаёшься в школе, в 10 классе выберешь направление. Посмотри уже сейчас, какие два предмета нужны для твоей профессии.', 'If you stay at school, you choose a direction in Year 10. Check now which two subjects your career needs.'],
    ['Колледжге барғың келсе, оқуды сонда бастап, кейін университетке түсуге де болады.', 'Можно пойти в колледж, а после него поступить в университет.', 'You can also go to college first and enter university later.'],
  ] },
  { key: '10', name: ['10-сынып', '10 класс', 'Year 10'], tips: [
    ['Екі бейіндік пәніңді осы жылы шешіп ал. Дайындалуға бір жарым жылдай уақытың бар.', 'Определись с двумя профильными предметами в этом году. На подготовку останется около полутора лет.', 'Settle your two profile subjects this year. That leaves about a year and a half to prepare.'],
    ['Ай сайын бір байқау тестін тапсырып, балыңды жазып жүр. Қай пән артта қалғанын сол көрсетеді.', 'Раз в месяц решай пробный тест и записывай баллы. Так видно, какой предмет отстаёт.', 'Take a practice test once a month and write down the scores to see which subject lags.'],
    ['Ұнаған екі-үш университеттің ашық есік күніне барып кел.', 'Сходи на дни открытых дверей двух-трёх вузов.', 'Visit the open days of two or three universities.'],
  ] },
  { key: '11', name: ['11-сынып', '11 класс', 'Year 11'], tips: [
    ['Қаңтарда немесе наурызда ҰБТ тапсырып көр. Нағыз емтиханның қалай өтетінін көресің, ол балмен ақылы оқуға да түсуге болады.', 'Попробуй сдать ЕНТ в январе или марте. Увидишь настоящий экзамен, а с этим баллом можно поступить на платное.', 'Try the UNT in January or March. You see the real exam, and the score is valid for paid study.'],
    ['Грантқа түскің келсе, 10–25 сәуірде негізгі ҰБТ-ға тіркелуді ұмытпа.', 'Если нужен грант, не пропусти регистрацию на основное ЕНТ 10–25 апреля.', 'If you want a grant, do not miss registration for the main UNT on 10–25 April.'],
    ['Маусымда мектептен аттестат аласың, шілдеде грантқа өтініш бересің.', 'В июне получишь аттестат, в июле подашь заявление на грант.', 'In June you get your certificate, in July you apply for a grant.'],
  ] },
  { key: 'college', name: ['Колледж бітіремін', 'После колледжа', 'After college'], tips: [
    ['Мамандығыңды жалғастырсаң, қысқартылған бағдарламаға түсесің. ҰБТ-да екі пән ғана болады: жалпы кәсіптік және арнайы пән.', 'Если продолжаешь свою специальность, поступаешь на сокращённую программу. На ЕНТ только два предмета: общепрофессиональный и специальный.', 'If you continue your specialty, you enter a shortened programme with only two UNT subjects: general professional and special.'],
    ['Ондайда кемінде 25 балл керек, педагогикада 35. Бұл ҰБТ-ға 10–25 сәуірде тіркеледі.', 'Нужно не меньше 25 баллов, в педагогике 35. Регистрация на это ЕНТ идёт 10–25 апреля.', 'You need at least 25 points, 35 for teaching. Registration for this UNT is 10–25 April.'],
    ['Мүлде басқа мамандық таңдасаң, мектеп түлегі сияқты бес пән тапсырасың.', 'Если меняешь специальность, сдаёшь пять предметов, как выпускник школы.', 'If you change fields, you take all five subjects like a school leaver.'],
  ] },
  { key: 'past', name: ['Мектепті бұрын бітіргенмін', 'Окончил школу раньше', 'Left school earlier'], tips: [
    ['Сен төрт ҰБТ-ның кез келгеніне тіркеле аласың. Грантқа негізгісі ғана жарайды.', 'Тебе доступны все четыре ЕНТ в году. Для гранта подходит только основное.', 'You can take any of the four UNTs. Only the main one counts for a grant.'],
    ['ҰБТ сертификаты тапсырған жылыңның 31 желтоқсанына дейін жарамды. Былтырғы балың биыл жүрмейді.', 'Сертификат ЕНТ действует до 31 декабря того же года. Прошлогодний балл уже не подойдёт.', 'A UNT certificate is valid until 31 December of the same year, so last year’s score no longer works.'],
  ] },
];

const step = (at, title, text, link) => ({ at, title, text, link });
const steps = () => [
  step(null, ['Мамандық пен екі пәнді таңда', 'Выбери профессию и два предмета', 'Choose a career and two subjects'],
    ['Бейіндік екі пән мамандығыңа байланысты. Мысалы, медицинаға биология мен химия керек. Екі-үш мамандық белгілеп, қандай пән сұрайтынын салыстыр.', 'Два профильных предмета зависят от специальности: для медицины, например, нужны биология и химия. Отметь две-три профессии и сравни предметы.', 'The two profile subjects depend on your field: medicine, for example, needs biology and chemistry. Pick two or three careers and compare.'],
    ['#/specialties', ['Мамандықтарды қарау', 'Смотреть профессии', 'Browse careers']]),
  step(null, ['Университеттерді салыстыр', 'Сравни университеты', 'Compare universities'],
    ['Қай қалада оқисың, жатақхана бар ма, ақылы болса қанша тұрады, қандай балл сұрайды. Жауабын кемінде үш университеттен тап.', 'В каком городе учиться, есть ли общежитие, сколько стоит платное, какой нужен балл. Узнай это хотя бы о трёх вузах.', 'Which city, is there a dormitory, what does paid study cost, what score is needed? Find out for at least three universities.'],
    ['#/universities', ['Университеттерді қарау', 'Смотреть университеты', 'Browse universities']]),
  step([testOf('january').apply[0], testOf('march').sit[1]], ['Қаңтарда немесе наурызда сынап көр', 'Попробуй в январе или марте', 'Try it in January or March'],
    ['Міндетті емес, бірақ пайдалы: емтиханның ретін көресің. Бұл балл ақылы оқуға ғана жарайды.', 'Это необязательно, зато увидишь, как проходит экзамен. Балл подходит только для платного обучения.', 'Optional but useful: you see how the exam works. The score counts for paid study only.'],
    [REGISTER, ['Тіркелу', 'Регистрация', 'Register']]),
  step(testOf('main').apply, ['Негізгі ҰБТ-ға тіркел', 'Зарегистрируйся на основное ЕНТ', 'Register for the main UNT'],
    ['Сайтта немесе UTO қосымшасында ЖСН-іңді жазып, пәндерді, қаланы, күнді және уақытты таңдайсың. Ыңғайлы күндер тез бітеді, алғашқы күндері тіркелген дұрыс.', 'На сайте или в приложении UTO укажи ИИН, предметы, город, день и время. Удобные дни быстро разбирают, регистрируйся сразу.', 'On the site or in the UTO app enter your IIN, subjects, city, day and time. Good slots go fast, so register early.'],
    [REGISTER, ['Тіркелетін сайт', 'Сайт регистрации', 'Registration site']]),
  step(testOf('main').sit, ['Негізгі ҰБТ-ны тапсыр', 'Сдай основное ЕНТ', 'Take the main UNT'],
    ['Екі рет тапсыруға болады, конкурсқа жоғары балың барады.', 'Можно сдать дважды, в конкурс идёт лучший результат.', 'You can take it twice; the better score counts.'],
    ['#/grants', ['ҰБТ қалай өтеді', 'Как проходит ЕНТ', 'How the UNT works']]),
  step(['2027-06-20', '2027-08-24'], ['Қосымша емтихан керек пе, біл', 'Узнай про дополнительный экзамен', 'Check for an extra exam'],
    ['Болашақ мұғалім мен дәрігер университетте арнайы емтихан тапсырады, онда «рұқсат» немесе «рұқсат жоқ» деген баға қойылады. Дизайн, өнер, спорт сияқты бағыттарда шығармашылық емтихан бар. Грантқа қатыссаң, бұл емтиханды өтініш бергенше тапсырып үлгер. Күнін университеттен сұра.', 'Будущие учителя и врачи сдают в вузе специальный экзамен с оценкой «допуск» или «недопуск». В дизайне, искусстве, спорте есть творческий экзамен. Если идёшь на грант, сдай его до подачи заявления. Дату спроси в вузе.', 'Future teachers and doctors take a special pass-or-fail exam at the university. Design, arts and sport have a creative exam. For a grant, take it before you apply. Ask the university for the date.']),
  step(admission.grant, ['Грантқа өтініш бер', 'Подай на грант', 'Apply for a grant'],
    ['Төртке дейін таңдау жасайсың, ең қалағаныңды бірінші қоясың. Соңғы күнге қалдырма: сайт баяулап қалуы мүмкін.', 'Можно указать до четырёх вариантов, самый желанный первым. Не тяни до последнего дня, сайт может работать медленно.', 'You can list up to four choices, favourite first. Do not wait for the last day, the site may be slow.'],
    [APPLY, ['Өтініш беретін қызмет', 'Услуга подачи', 'Application service']]),
  step(['2027-08-01', '2027-08-10'], ['Нәтижені тексер', 'Проверь результат', 'Check the result'],
    ['2026 жылы грант иелерінің тізімі 7 тамызда шықты. 2027 жылғы күні әлі белгісіз, сондықтан тамыздың басынан бастап қарап жүр. Осы кезде әкімдік грантына да өтініш қабылданады (5–10 тамыз).', 'В 2026 году список вышел 7 августа. Дата на 2027 год пока неизвестна, следи с начала августа. В это же время принимают заявления на грант акимата (5–10 августа).', 'In 2026 the list came out on 7 August. The 2027 date is not known yet, so watch from early August. Local government grants also take applications then (5–10 August).'],
    ['https://grant.testcenter.kz/', ['Грант куәлігі шығатын сайт', 'Сайт со свидетельствами', 'Grant certificates']]),
  step(admission.documents, ['Университетке құжат тапсыр', 'Отнеси документы в вуз', 'Submit documents to the university'],
    ['Қабылдау 20 маусымда ашылып, 25 тамызда жабылады. Грант алсаң да, осы күнге дейін түпнұсқа құжаттарыңды апарып, тіркелуің керек. Ақылы оқитындар да осы кезде тапсырады.', 'Приём открывается 20 июня и закрывается 25 августа. Даже с грантом нужно успеть принести оригиналы. Платники подают в эти же сроки.', 'Admission opens on 20 June and closes on 25 August. Even with a grant you must bring the originals by then. Paid students apply in the same period.']),
];

const DOCS = [
  ['id', ['Жеке куәлік', 'Удостоверение личности', 'ID card']],
  ['school', ['Аттестат немесе колледж дипломы, қосымшасымен', 'Аттестат или диплом колледжа с приложением', 'School certificate or college diploma with transcript']],
  ['unt', ['ҰБТ сертификаты', 'Сертификат ЕНТ', 'UNT certificate']],
  ['photo', ['3×4 фото, бірнеше дана', 'Несколько фото 3×4', 'Several 3×4 photos']],
  ['health', ['Медициналық анықтама. Қандай түрі керегін университеттен сұра', 'Медицинская справка. Какая именно, уточни в вузе', 'Medical certificate; ask the university which one']],
  ['quota', ['Квотаң болса, оны растайтын құжат', 'Документ для квоты, если она есть', 'Proof of your quota, if you have one']],
];

// Profile subject pairs of the ҰБТ and what they lead to; the full list of professions for a pair is in the catalogue.
const PAIRS = [
  [['Математика + физика', 'Математика + физика', 'Maths + physics'], ['инженер, құрылысшы, энергетик, мұнайшы, ұшқыш, физика не математика мұғалімі', 'инженер, строитель, энергетик, нефтяник, пилот, учитель физики или математики', 'engineer, builder, power engineer, oil specialist, pilot, physics or maths teacher']],
  [['Математика + информатика', 'Математика + информатика', 'Maths + informatics'], ['бағдарламашы, киберқауіпсіздік маманы, деректер талдаушысы, информатика мұғалімі', 'программист, специалист по кибербезопасности, аналитик данных, учитель информатики', 'programmer, cybersecurity specialist, data analyst, informatics teacher']],
  [['Математика + география', 'Математика + география', 'Maths + geography'], ['экономист, қаржыгер, есепші, менеджер, маркетолог, жер кадастры маманы', 'экономист, финансист, бухгалтер, менеджер, маркетолог, кадастровый инженер', 'economist, financier, accountant, manager, marketer, land surveyor']],
  [['Биология + химия', 'Биология + химия', 'Biology + chemistry'], ['дәрігер, стоматолог, фармацевт, мейіргер, мал дәрігері, тағам технологы', 'врач, стоматолог, фармацевт, медсестра, ветеринар, технолог пищевого производства', 'doctor, dentist, pharmacist, nurse, vet, food technologist']],
  [['Биология + география', 'Биология + география', 'Biology + geography'], ['психолог, бастауыш сынып мұғалімі, тәрбиеші, дефектолог, эколог, әлеуметтік қызметкер', 'психолог, учитель начальных классов, воспитатель, дефектолог, эколог, социальный работник', 'psychologist, primary teacher, nursery teacher, special needs teacher, ecologist, social worker']],
  [['Дүниежүзі тарихы + шет тілі', 'Всемирная история + иностранный язык', 'World history + foreign language'], ['аудармашы, шет тілі мұғалімі, дипломат, саясаттанушы, шығыстанушы', 'переводчик, учитель иностранного языка, дипломат, политолог, востоковед', 'translator, language teacher, diplomat, political scientist, orientalist']],
  [['Дүниежүзі тарихы + құқық негіздері', 'Всемирная история + основы права', 'World history + law'], ['заңгер, адвокат, прокурор, полиция қызметкері', 'юрист, адвокат, прокурор, сотрудник полиции', 'lawyer, barrister, prosecutor, police officer']],
  [['Дүниежүзі тарихы + география', 'Всемирная история + география', 'World history + geography'], ['тарихшы, археолог, философ, тарих немесе география мұғалімі', 'историк, археолог, философ, учитель истории или географии', 'historian, archaeologist, philosopher, history or geography teacher']],
  [['География + шет тілі', 'География + иностранный язык', 'Geography + foreign language'], ['туризм маманы, қонақүй менеджері, халықаралық экономист', 'специалист по туризму, менеджер отеля, экономист-международник', 'tourism specialist, hotel manager, international economist']],
  [['Қазақ тілі + қазақ әдебиеті немесе орыс тілі + орыс әдебиеті', 'Казахский язык и литература или русский язык и литература', 'Kazakh or Russian language + literature'], ['тіл мұғалімі, филолог, редактор, кітапханашы', 'учитель языка, филолог, редактор, библиотекарь', 'language teacher, philologist, editor, librarian']],
  [['Екі пәннің орнына шығармашылық емтихан', 'Творческий экзамен вместо двух предметов', 'Creative exam instead of two subjects'], ['сәулетші, дизайнер, журналист, әртіс, музыкант, бапкер, дене шынықтыру мұғалімі', 'архитектор, дизайнер, журналист, актёр, музыкант, тренер, учитель физкультуры', 'architect, designer, journalist, actor, musician, coach, PE teacher']],
];

const PLAN = [
  [['Қазір, желтоқсан мен қаңтар', 'Сейчас, декабрь и январь', 'Now, December and January'], ['Екі бейіндік пәнді бекіт. Уақыт қойып, бір толық байқау тестін шеш те, бес пәннің балын бөлек жазып ал. Ең төмен екі пән осы қыстың басты жұмысы болады.', 'Закрепи два профильных предмета. Реши один полный пробный тест на время и запиши баллы по каждому из пяти предметов. Два самых слабых станут главной работой этой зимы.', 'Fix your two profile subjects. Take one full timed practice test and note the score for each of the five subjects. The two weakest are this winter’s main work.']],
  [['Ақпан мен наурыз', 'Февраль и март', 'February and March'], ['Күніне бір жарым сағат жеткілікті: алдымен тақырыпты оқы, сосын сол тақырыптан 15–20 сұрақ шеш. Қателескен сұрақтарыңды бөлек дәптерге жаз. Наурыздағы ҰБТ-ны тапсырып көрсең, қобалжу азаяды.', 'Полутора часов в день достаточно: сначала прочитай тему, потом реши по ней 15–20 вопросов. Ошибки выписывай в отдельную тетрадь. Попробуй мартовское ЕНТ, потом будешь меньше волноваться.', 'An hour and a half a day is enough: read a topic, then solve 15–20 questions on it. Keep a notebook of mistakes. Trying the March UNT makes you less nervous later.']],
  [['Сәуір', 'Апрель', 'April'], ['10–25 сәуірде негізгі ҰБТ-ға тіркел. Аптасына бір рет толық тест шеш. Қателер дәптерін қайта қара, көбіне бір тақырып қайталана береді.', '10–25 апреля зарегистрируйся на основное ЕНТ. Раз в неделю решай полный тест. Перечитай тетрадь с ошибками: обычно повторяется одна и та же тема.', 'Register for the main UNT on 10–25 April. Take a full test once a week. Reread your mistakes: the same topic usually comes back.']],
  [['Мамыр мен маусым', 'Май и июнь', 'May and June'], ['Жаңа тақырып бастама, білетініңді бекіт. Екі тапсыруды араларына екі-үш апта қалатындай жоспарла, сонда бірінші тестте әлсіз шыққан пәнді жөндеп үлгересің. Тест алдындағы түні ұйықта.', 'Не начинай новые темы, закрепляй то, что знаешь. Между двумя попытками оставь две-три недели, чтобы подтянуть предмет, который подвёл в первый раз. Ночью перед тестом спи.', 'Do not start new topics; reinforce what you know. Leave two or three weeks between the two attempts to fix the weak subject. Sleep the night before.']],
];

const FALLBACK = [
  [['Шекті балға жетпедім', 'Не хватило порогового балла', 'I missed the threshold'], ['25 шілде мен 5 тамыз аралығында тамыздағы ҰБТ-ға тіркеліп, қайта тапсыр. Ол балмен ақылы бөлімге түсуге болады.', 'С 25 июля по 5 августа запишись на августовское ЕНТ и пересдай. С этим баллом можно поступить на платное.', 'Register for the August UNT between 25 July and 5 August and retake it. That score works for paid study.']],
  [['Балым бар, бірақ грант тимеді', 'Балл есть, но гранта нет', 'I have the score but no grant'], ['Университеттің өз грантын және облыс әкімдігінің грантын (5–10 тамыз) қара. Ақылы түссең де, жақсы оқысаң, босаған мемлекеттік грантқа ауыса аласың.', 'Узнай о гранте самого вуза и о гранте акимата (5–10 августа). Можно пойти и на платное: если хорошо учиться, есть шанс перейти на освободившийся грант.', 'Look at the university’s own grants and local government grants (5–10 August). You can also start as a paid student and move to a freed grant with good marks.']],
  [['Ақылы оқуға ақша жетпейді', 'Нет денег на платное', 'I cannot afford paid study'], ['Университеттен бөліп төлеу мен жеңілдік туралы сұра. Банктер мемлекет кепілдік беретін оқу несиесін береді. 18-ге толмағандар ата-анасының жазбаша келісімімен өтініш береді, банк отбасының табысын тексереді, қайтаруға тура келетінін ұмытпа.', 'Спроси в вузе о рассрочке и скидках. Банки выдают кредит на учёбу с гарантией государства. До 18 лет нужно письменное согласие родителей, банк проверит доходы семьи, и деньги придётся вернуть.', 'Ask the university about instalments and discounts. Banks give student loans guaranteed by the state. Under 18 you need written parental consent, the bank checks income, and you must repay it.']],
  [['Университетке асықпаймын', 'Пока не хочу в университет', 'I am not in a hurry'], ['11-сыныптан кейін колледжге барып, қолыңа мамандық алуға болады. Кейін сол мамандық бойынша университеттің қысқартылған бағдарламасына екі пәнмен түсесің. Келер жылы ҰБТ-ны қайта тапсыруға да құқығың бар.', 'После 11 класса можно пойти в колледж и получить профессию. Потом по этой же специальности поступают в вуз на сокращённую программу, сдав два предмета. А ЕНТ можно сдать снова на следующий год.', 'After Year 11 you can learn a trade at college, then enter a shortened university programme in the same field with two subjects. You can also retake the UNT next year.']],
];

const ROAD = [
  ['pen', ['Екі пән таңда', 'Выбери два предмета', 'Choose two subjects'], ['Қазірден бастап', 'Уже сейчас', 'From now']],
  ['calendar', ['ҰБТ-ға тіркел', 'Запишись на ЕНТ', 'Register for the UNT'], ['10–25 сәуір', '10–25 апреля', '10–25 April']],
  ['doc', ['ҰБТ тапсыр', 'Сдай ЕНТ', 'Take the UNT'], ['Мамыр мен шілде арасы', 'С мая по июль', 'May to July']],
  ['star', ['Грантқа өтініш бер', 'Подай на грант', 'Apply for a grant'], ['13–20 шілде', '13–20 июля', '13–20 July']],
  ['cap', ['Құжатыңды апар', 'Отнеси документы', 'Submit documents'], ['25 тамызға дейін', 'До 25 августа', 'By 25 August']],
];

const SUBJECT_COLOURS = [
  [['Екі бейіндік пән', 'Два профильных предмета', 'Two profile subjects'], 100, 1],
  [['Қазақстан тарихы', 'История Казахстана', 'History of Kazakhstan'], 20, 2],
  [['Оқу сауаттылығы', 'Грамотность чтения', 'Reading literacy'], 10, 3],
  [['Математикалық сауаттылық', 'Математическая грамотность', 'Mathematical literacy'], 10, 4],
];

const OTHER_GRANTS = [
  [['Университеттің ректор гранты', 'Грант ректора вуза', 'Rector’s grant'], ['2026 жылы университеттер мұндай 2 000-нан астам грант бөлген. Шартын әр университет өзі қояды: ҰБТ балы, олимпиада, спорт не отбасы жағдайы. Қабылдау комиссиясынан шілденің басында сұра.', 'В 2026 году вузы выделили больше 2 000 таких грантов. Условия у каждого свои: балл ЕНТ, олимпиады, спорт или положение семьи. Спроси в приёмной комиссии в начале июля.', 'In 2026 universities gave over 2,000 of these. Each sets its own rules. Ask the admissions office in early July.']],
  [['Әкімдік гранты', 'Грант акимата', 'Local government grant'], ['2026 жылы 2 392 орын болған. Өңірге жетіспейтін мамандықтарға беріледі, бітірген соң сол өңірде жұмыс істеуің керек болуы мүмкін. Облысың не қалаң әкімдігінің білім басқармасынан сұра.', 'В 2026 году было 2 392 места. Их дают на специальности, которых не хватает региону, после учёбы может понадобиться там отработать. Узнавай в управлении образования своего акимата.', 'There were 2,392 places in 2026, for fields the region lacks; you may have to work there afterwards. Ask your regional education department.']],
  [['«Қазақстан халқына» қоры', 'Фонд «Қазақстан халқына»', 'Qazaqstan Khalqyna fund'], ['Ауыл, шағын қала және моноқала мектептерінің түлектеріне арналған 350 грант. Оқу ақысымен бірге айына 60 000 ₸-ге дейін стипендия төлейді.', '350 грантов для выпускников школ из сёл, малых и моногородов. Кроме учёбы фонд платит стипендию до 60 000 ₸ в месяц.', '350 grants for graduates of schools in villages and small or single-industry towns, with a stipend of up to 60,000 ₸ a month.']],
  [['Компаниялар', 'Компании', 'Companies'], ['KAZENERGY қауымдастығы мен Қазатомөнеркәсіп мұнай, энергетика және атом саласында оқитындарға қолдау көрсетеді. Конкурс уақытын олардың сайтынан қара.', 'Ассоциация KAZENERGY и Казатомпром поддерживают тех, кто учится на нефтяных, энергетических и атомных специальностях. Сроки конкурсов смотри на их сайтах.', 'KAZENERGY and Kazatomprom support students in oil, energy and nuclear fields. Check their sites for dates.']],
  [['Колледждегі тегін орын', 'Бесплатное место в колледже', 'Free college place'], ['2026 жылы колледждерге 140 000 грант бөлінген, құжат 25 маусымнан бастап қабылданған. Колледжге ҰБТ керек емес, 9-сыныптан кейін де, 11-сыныптан кейін де барасың.', 'В 2026 году колледжам выделили 140 000 грантов, документы принимали с 25 июня. ЕНТ для колледжа не нужно, поступают и после 9, и после 11 класса.', 'In 2026 colleges had 140,000 grants and took documents from 25 June. No UNT is needed; you can enter after Year 9 or Year 11.']],
];

const FIRST_MONTH = [
  ['Жатақханаға өтінішті құжат тапсырған күні бер. Көп жерде орын бірінші аптада бітеді.', 'Заявление на общежитие подай в день сдачи документов. Во многих вузах места заканчиваются в первую неделю.', 'Apply for a dormitory place the day you submit documents. Many universities run out in the first week.'],
  ['Университет порталының логині мен құпиясөзін ал. Сабақ кестесі, баға және төлем сол жерде тұрады.', 'Получи логин и пароль от портала вуза. Там расписание, оценки и оплата.', 'Get your login for the university portal: timetable, marks and payments are there.'],
  ['Эдвайзеріңмен таныс. Ол пән таңдауға көмектесетін адам, сұрақ туса, алдымен соған бар.', 'Познакомься с эдвайзером. Он помогает выбирать предметы, с вопросами сначала иди к нему.', 'Meet your adviser, who helps you choose courses; go there first with questions.'],
  ['Грантпен оқысаң, стипендия түсетін карта ашып, деректемесін деканатқа апар.', 'Если ты на гранте, открой карту для стипендии и отнеси реквизиты в деканат.', 'If you have a grant, open a card for the stipend and give its details to the dean’s office.'],
  ['Бірінші сессияға дейін бірде-бір аралық бақылауды жіберме. Грант үлгерімге байланысты сақталады.', 'До первой сессии не пропускай ни одного рубежного контроля. От успеваемости зависит и грант.', 'Do not miss any midterm before the first exams. Your grant depends on your marks.'],
];
const pairs = (rows) => `<dl class="tp-terms">${rows.map(([name, text]) => `<dt>${tr(name)}</dt><dd>${tr(text)}</dd>`).join('')}</dl>`;

const PARTS = [
  ['ap-road', ['Айлар бойынша', 'По месяцам', 'By month']],
  ['ap-pairs', ['Пән таңдау', 'Выбор предметов', 'Subjects']],
  ['ap-plan', ['Дайындық', 'Подготовка', 'Preparing']],
  ['ap-choices', ['Төрт таңдау', 'Четыре варианта', 'Four choices']],
  ['ap-money', ['Ақша', 'Деньги', 'Money']],
  ['ap-else', ['Балым жетпесе', 'Если не хватило', 'If you miss out']],
];

const stepHtml = ({ at, title, text, link }) => {
  const now = at ? phase(at) : '';
  const badge = { open: ['Қазір', 'Сейчас', 'Now'], over: ['Өтті', 'Прошло', 'Over'] }[now];
  const outside = link?.[0].startsWith('http');
  return `<li class="${now}"><span class="tp-time">${at ? period(at) : tr(['Қазірден бастап', 'Уже сейчас', 'From now'])}${badge ? ` <em>${tr(badge)}</em>` : ''}</span><h3>${tr(title)}</h3><p>${tr(text)}</p>${link ? `<p><a href="${link[0]}"${outside ? ' target="_blank" rel="noopener noreferrer"' : ''}>${tr(link[1])} ${outside ? '↗' : '→'}</a></p>` : ''}</li>`;
};

export function showApplicant(root) {
  root.innerHTML = `<div class="tp-wrap ag">${compareNav('#/applicant')}
    <header class="surface pad tp-hero"><h1>${tr(['Түлек пен талапкерге', 'Выпускнику и абитуриенту', 'School leavers and applicants'])}</h1>
      <p>${tr(['Мектепті бітіріп, студент болғанға дейін не істеу керек? Пән таңдаудан бастап алғашқы студенттік айға дейін ретімен жаздық.', 'Что делать от окончания школы до студенческого билета? Рассказываем по порядку: от выбора предметов до первого месяца учёбы.', 'What to do between school and university, in order: from choosing subjects to the first month of study.'])}</p>
      <div class="tp-quick">${PARTS.map(([id, name]) => `<button type="button" class="btn ghost" data-go="${id}">${tr(name)}</button>`).join('')}</div></header>
    ${todayBox()}
    <section class="surface pad"><h2>${tr(['Мектептен университетке дейінгі бес қадам', 'Пять шагов от школы до вуза', 'Five steps from school to university'])}</h2>
      ${strip(ROAD.map(([name, title, text]) => [name, tr(title), tr(text)]))}</section>
    <section class="surface pad"><h2>${tr(['Сен қай кезеңдесің?', 'На каком ты этапе?', 'Where are you now?'])}</h2>
      <div class="tp-quick" id="ap-who">${WHO.map((x) => `<button type="button" class="btn ghost" data-who="${x.key}">${tr(x.name)}</button>`).join('')}</div>
      <div id="ap-tips" aria-live="polite"></div></section>
    <section class="surface pad" id="ap-road"><h2>${tr(['2027 жылы түсетіндерге жол', 'Путь поступающих в 2027 году', 'The road for 2027 entrants'])}</h2>
      <ol class="tp-timeline">${steps().map(stepHtml).join('')}</ol>${datesNote()}</section>
    <div class="tp-columns">
      <section class="surface pad"><h2>${tr(['Құжаттарым дайын ба?', 'Все ли документы готовы?', 'Are my documents ready?'])}</h2>
        <p id="ap-count" role="status"></p>
        <ul class="tp-checklist">${DOCS.map(([key, name]) => `<li><label><input type="checkbox" data-doc="${key}"> <span>${tr(name)}</span></label></li>`).join('')}</ul>
        <p class="ag-note">${tr(['Белгілерің осы құрылғыда сақталады. Толық тізімді өз университетіңнен сұра.', 'Отметки хранятся на этом устройстве. Полный список уточни в своём вузе.', 'Your ticks are saved on this device. Ask your university for the full list.'])}</p></section>
      <section class="surface pad"><h2>${tr(['Үш балды шатастырма', 'Не путай три балла', 'Three different scores'])}</h2>
        <dl class="tp-terms"><dt>${tr(['Шекті балл', 'Пороговый балл', 'Threshold'])}</dt><dd>${tr(['Бұдан төмен болса, құжатыңды алмайды. Көп университетте 50, ұлттық университеттерде 65.', 'Ниже него документы не примут. В большинстве вузов 50, в национальных 65.', 'Below it you cannot apply: 50 at most universities, 65 at national ones.'])}</dd>
          <dt>${tr(['Грантқа өткен балл', 'Проходной балл на грант', 'Grant score'])}</dt><dd>${tr(['Осы мамандыққа грантпен түскендердің ең төменгі балы. Жыл сайын өзгереді, алдын ала ешкім білмейді.', 'Самый низкий балл среди получивших грант на эту специальность. Каждый год он новый, заранее его никто не знает.', 'The lowest score that won a grant in this field. It changes every year and nobody knows it in advance.'])}</dd>
          <dt>${tr(['Университеттің өз балы', 'Балл самого вуза', 'The university’s own score'])}</dt><dd>${tr(['Кей университет ақылы оқуға да, грантқа да шекті балдан жоғары талап қояды.', 'Некоторые вузы требуют больше порогового балла и на грант, и на платное.', 'Some universities ask for more than the threshold, for grants and paid places alike.'])}</dd></dl>
        <p><a class="btn ghost" href="#/grants">${tr(['Балымды тексеру', 'Проверить мой балл', 'Check my score'])}</a></p></section></div>
    <section class="surface pad" id="ap-pairs"><h2>${tr(['Қай екі пән қайда апарады?', 'Куда ведут два предмета?', 'Where do two subjects lead?'])}</h2>
      <p>${tr(['Міндетті үш пән бәріне бірдей. Мамандығыңды өзің таңдайтын екі пән шешеді, сондықтан алдымен мамандықты, сосын пәнді таңда. Екеуі де ұнаса, жақсы. Бірі қиын болса, дайындыққа уақыт қалдыр.', 'Три обязательных предмета у всех одинаковые. Профессию определяют два, которые выбираешь сам, поэтому сначала выбери профессию, потом предметы. Если один из них даётся трудно, оставь время на подготовку.', 'The three compulsory subjects are the same for all. The two you choose decide your field, so choose the career first and the subjects second. If one is hard, leave time to prepare.'])}</p>
      ${pairs(PAIRS)}
      <p class="ag-note">${tr(['Кей мамандыққа екі түрлі жұп жарайды, ережесі жыл сайын аздап өзгереді. Тіркелер алдында өз мамандығыңның бетінен тексер.', 'На некоторые специальности подходят две разные пары, и правила немного меняются. Перед регистрацией проверь страницу своей профессии.', 'Some fields accept two different pairs, and rules change slightly. Check your profession’s page before registering.'])}</p>
      <p><a class="btn ghost" href="#/specialties">${tr(['Мамандықтарды пән бойынша қарау', 'Профессии по предметам', 'Professions by subject'])}</a></p></section>
    <section class="surface pad" id="ap-plan"><h2>${tr(['ҰБТ-ға қалай дайындаламын?', 'Как готовиться к ЕНТ?', 'How do I prepare for the UNT?'])}</h2>
      <p>${tr(['11-сынып оқушысына арналған жоспар. Бұл біздің кеңесіміз, өз кестеңе қарай өзгерте бер.', 'План для 11 класса. Это наш совет, подстрой его под своё расписание.', 'A plan for Year 11. This is our advice; fit it to your own timetable.'])}</p>
      <h3>${tr(['140 балл қайдан жиналады?', 'Из чего складываются 140 баллов?', 'Where do the 140 points come from?'])}</h3>
      ${parts(SUBJECT_COLOURS.map(([title, size, colour]) => [tr(title), size, colour]))}
      <p>${tr(['Балдың көбі екі бейіндік пәнде, сондықтан уақытыңның да көбін соларға бер. Қалған үш пәннен де шекті балл жинау керек.', 'Больше всего баллов дают два профильных предмета, поэтому им и отдай больше времени. По остальным трём тоже нужно набрать порог.', 'Most points come from the two profile subjects, so give them most of your time. You must also reach the minimum in the other three.'])}</p>
      ${pairs(PLAN)}</section>
    <section class="surface pad" id="ap-choices"><h2>${tr(['Төрт таңдауды қалай толтырамын?', 'Как заполнить четыре варианта?', 'How do I fill in four choices?'])}</h2>
      <p>${tr(['Грант өтінішінде төрт орын бар, бәрінің бейіндік пәндері бірдей болуы керек. Біз былай толтыруға кеңес береміз:', 'В заявлении на грант четыре места, профильные предметы у всех вариантов должны совпадать. Мы советуем заполнять так:', 'A grant application has four places, all with the same profile subjects. We suggest this:'])}</p>
      <ol class="ag-steps">${[
        ['Арманың. Балың былтырғы ең төменгі балдан сәл төмен болса да, бірінші орынға осыны жаз.', 'Мечта. Ставь первой, даже если твой балл чуть ниже прошлогоднего минимума.', 'Your dream. Put it first even if your score is slightly below last year’s minimum.'],
        ['Дәл сол мамандық, басқа университет. Балың былтырғы ең төменгі балға тең не одан сәл жоғары болсын.', 'Та же специальность в другом вузе, где твой балл равен прошлогоднему минимуму или чуть выше.', 'The same field at another university where you meet last year’s minimum.'],
        ['Жақын мамандық. Мысалы, IT-ге жетпесең, байланыс немесе автоматтандыру.', 'Близкая специальность. Например, связь или автоматизация, если не хватает на IT.', 'A related field, for example communications or automation if IT is out of reach.'],
        ['Сенімді орын. Былтырғы балдан кемінде 10 балл артық болатын, бірақ шынымен оқығың келетін жер.', 'Надёжный вариант: у тебя хотя бы на 10 баллов больше прошлогоднего минимума, и ты правда готов там учиться.', 'A safe choice where you have at least 10 points to spare and would really be happy to study.'],
      ].map((x) => `<li>${tr(x)}</li>`).join('')}</ol>
      <p>${tr(['Оқығың келмейтін мамандықты бос орын толтыру үшін жазба. Грант тисе, кейін сол салада үш жыл жұмыс істеуің керек болады.', 'Не вписывай специальность, на которой не хочешь учиться, только ради заполнения. Если грант достанется, потом его придётся отработать, обычно три года.', 'Do not add a field you dislike just to fill the space. If you win the grant, you will have to work it off, usually for three years.'])}</p>
      <p><a class="btn ghost" href="#/universities">${tr(['Университеттердің 2026 жылғы балдары', 'Баллы вузов за 2026 год', 'University scores for 2026'])}</a></p></section>
    <section class="surface pad" id="ap-money"><h2>${tr(['Оқуға қанша ақша керек?', 'Сколько денег нужно на учёбу?', 'What does studying cost?'])}</h2>
      <p>${tr(['Грант алсаң, оқу тегін. Жатақхана, тамақ пен жол өз қалтаңнан шығады, стипендия соның бір бөлігін жабады.', 'С грантом учёба бесплатная. Общежитие, еду и дорогу оплачиваешь сам, часть расходов покроет стипендия.', 'With a grant tuition is free. You pay for the dormitory, food and travel; the stipend covers part of it.'])}</p>
      <h3>${icon('coin')}${tr(['Бір жылдық ақылы оқу', 'Год платной учёбы', 'A year of paid study'])}</h3>
      ${bars([[tr(['Ең арзаны', 'Самая низкая цена', 'The lowest price']), 450, '≈ 450 000 ₸'], [tr(['Өңірдегі көп университет', 'Многие вузы в регионах', 'Many regional universities']), 900, '600 000 – 900 000 ₸'], [tr(['Алматы мен Астанадағы кей жекеменшік университет', 'Некоторые частные вузы Алматы и Астаны', 'Some private universities in Almaty and Astana']), 3000, tr(['3 миллионнан көп', 'больше 3 миллионов', 'over 3 million'])]])}
      <ul class="ag-list">${[
        ['Ақылы оқу. Біз жинаған бағаларда ең арзаны жылына 450 000 ₸ шамасы, өңірдегі университеттердің көбінде 600 000 – 900 000 ₸, Алматы мен Астанадағы жекеменшік университеттерде 3 миллионнан асады.', 'Платная учёба. Среди собранных нами цен самые низкие около 450 000 ₸ в год, во многих региональных вузах 600 000 – 900 000 ₸, в некоторых частных вузах Алматы и Астаны больше 3 миллионов.', 'Paid study. In the prices we collected, the lowest is about 450,000 ₸ a year, many regional universities ask 600,000 – 900,000 ₸, and some private ones in Almaty and Astana over 3 million.'],
        ['Стипендия. 2027 жылы грантта оқитын студентке айына 52 372 ₸, болашақ мұғалім мен дәрігерге 84 000 ₸. Сессияны бірыңғай «беске» жапсаң, 15 % қосылады. Бір «үш» алсаң, келесі семестрде стипендия төленбейді, кейін бағаң түзелсе қайта беріледі.', 'Стипендия. В 2027 году студент на гранте получает 52 372 ₸ в месяц, будущие учителя и врачи 84 000 ₸. За сессию на одни пятёрки добавляют 15 %. Из-за одной тройки стипендию в следующем семестре не платят, потом её можно вернуть хорошими оценками.', 'Stipend. In 2027 grant students get 52,372 ₸ a month, future teachers and doctors 84,000 ₸. All top grades add 15%. A single “3” stops it for the next semester until your marks improve.'],
        ['Жатақхана. Мемлекеттік университеттерде айына шамамен 13 500 – 35 000 ₸, жекеменшіктерде 30 000 – 70 000 ₸. Орын бәріне жете бермейді.', 'Общежитие. В государственных вузах примерно 13 500 – 35 000 ₸ в месяц, в частных 30 000 – 70 000 ₸. Мест хватает не всем.', 'Dormitory. Roughly 13,500 – 35,000 ₸ a month at state universities and 30,000 – 70,000 ₸ at private ones. There are not enough places for everyone.'],
        ['Ақыны көп университет бөліп төлеуге рұқсат береді. Келісімшартқа қол қоймас бұрын бағаның келесі курста өсетін-өспейтінін сұра.', 'Многие вузы разрешают платить частями. Перед подписанием договора спроси, вырастет ли цена на следующих курсах.', 'Many universities allow instalments. Before signing, ask whether the price rises in later years.'],
      ].map((x) => `<li>${tr(x)}</li>`).join('')}</ul></section>
    <section class="surface pad" id="ap-else"><h2>${tr(['Балым жетпесе не істеймін?', 'Что делать, если не хватило баллов?', 'What if my score is not enough?'])}</h2>
      <p>${tr(['Бір тест өміріңді шешпейді. Қай жағдайда тұрсаң да, келесі қадам бар.', 'Один тест не решает всю жизнь. В любой ситуации есть следующий шаг.', 'One test does not decide your life. There is a next step in every case.'])}</p>
      ${pairs(FALLBACK)}
      <h3>${tr(['Мемлекеттік гранттан бөлек тегін жолдар', 'Как учиться бесплатно без госгранта', 'Free study without the state grant'])}</h3>
      ${pairs(OTHER_GRANTS)}</section>
    ${doubleCard()}
    <section class="surface pad"><h2>${tr(['Студент болдың. Бірінші айда не істейсің?', 'Ты студент. Что сделать в первый месяц?', 'You are a student. What to do in the first month?'])}</h2>${list(FIRST_MONTH)}</section>
    <section class="surface pad"><h2>${tr(['Жиі сұрайды', 'Частые вопросы', 'Common questions'])}</h2>
      ${more(['Университетке барғанда не сұраймын?', 'Что спросить в университете?', 'What should I ask a university?'], list([
        ['Менің мамандығыма биыл қандай балл керек? Қосымша емтихан бар ма, қай күні?', 'Какой балл нужен на мою специальность в этом году? Есть ли дополнительный экзамен и когда?', 'What score does my field need this year? Is there an extra exam, and when?'],
        ['Жылдық ақысы қанша, бөліп төлеуге бола ма, жеңілдік кімге беріледі?', 'Сколько стоит год, можно ли платить частями, кому дают скидку?', 'What is the yearly fee, can I pay in parts, who gets a discount?'],
        ['Жатақхана бірінші курстың бәріне жете ме, айына қанша?', 'Хватает ли общежития всем первокурсникам, сколько стоит месяц?', 'Is there a dormitory place for every first-year, and what does it cost a month?'],
        ['Студенттер практиканы қайда өтеді, түлектер қайда жұмыс істеп жүр?', 'Где студенты проходят практику и где работают выпускники?', 'Where do students do placements, and where do graduates work?'],
      ]))}
      ${more(['Көп адам қай жерде қателеседі?', 'Где чаще всего ошибаются?', 'What are the common mistakes?'], list([
        ['Қаңтардағы балмен грантқа тапсырам деп ойлайды. Грантқа негізгі ҰБТ ғана жарайды.', 'Думают, что с январским баллом можно подать на грант. Для гранта нужно основное ЕНТ.', 'They think the January score works for a grant. Only the main UNT does.'],
        ['Бейіндік пәнді мамандыққа қарамай таңдайды, кейін құжат тапсыра алмай қалады.', 'Выбирают предметы, не глядя на специальность, и потом не могут подать документы.', 'They choose subjects without checking the field and then cannot apply.'],
        ['ҰБТ тапсырған соң грантқа бөлек өтініш беру керегін ұмытады.', 'Забывают, что после ЕНТ на грант нужно подать отдельное заявление.', 'They forget that a grant needs a separate application after the UNT.'],
        ['Грант тиген соң құжатты 25 тамызға дейін апармайды.', 'Получают грант, но не приносят документы до 25 августа.', 'They win a grant but do not bring documents by 25 August.'],
      ]))}
      ${more(['Ата-ана мен мұғалім қалай көмектеседі?', 'Как помочь родителям и учителям?', 'How can parents and teachers help?'], list([
        ['Оқушымен бірге екі бейіндік пәнін мамандығының талабымен салыстырыңыз.', 'Сверьте вместе с учеником два профильных предмета с требованиями специальности.', 'Check the two profile subjects against the field’s requirements together.'],
        ['Тіркелу және өтініш күндерін күнтізбеге белгілеп, бір апта бұрын еске салыңыз.', 'Отметьте даты регистрации и подачи в календаре и напомните за неделю.', 'Mark the registration and application dates and remind the student a week before.'],
        ['Квотаға құқығы бар-жоғын ерте анықтап, анықтамаларды жинауға көмектесіңіз.', 'Заранее выясните, есть ли право на квоту, и помогите собрать справки.', 'Find out early whether a quota applies and help collect the papers.'],
        ['Оқушы 16-ға толмаса, тестке жеке куәліктің орнына не апару керегін тестілеу орталығынан алдын ала сұраңыз.', 'Если ученику нет 16 лет, заранее узнайте в центре тестирования, какие документы взять на тест.', 'If the student is under 16, ask the testing centre in advance which documents to bring.'],
      ]))}</section>
    ${sourceList(['untRules', 'grantRules', 'admissionRules', 'january', 'admission2026', 'grants2026', 'winners2026', 'choices', 'fee', 'attempts2026', 'loan', 'stipend2027', 'otherGrants', 'fundGrants', 'college2026'])}</div>`;
  for (const b of root.querySelectorAll('[data-go]')) b.onclick = () => root.querySelector('#' + b.dataset.go).scrollIntoView({ behavior: 'smooth' });

  const tips = root.querySelector('#ap-tips');
  const choose = (key) => {
    const who = WHO.find((x) => x.key === key);
    if (!who) return;
    for (const b of root.querySelectorAll('[data-who]')) { b.classList.toggle('tp-active', b.dataset.who === key); b.setAttribute('aria-pressed', b.dataset.who === key); }
    tips.innerHTML = list(who.tips);
    store.set('bagyt-applicant-who', key);
  };
  for (const b of root.querySelectorAll('[data-who]')) b.onclick = () => choose(b.dataset.who);
  choose(store.get('bagyt-applicant-who') || '11');

  const boxes = [...root.querySelectorAll('[data-doc]')];
  const count = () => { const n = boxes.filter((x) => x.checked).length; root.querySelector('#ap-count').textContent = tr([`Дайыны: ${boxes.length} құжаттың ішінен ${n}`, `Готово: ${n} из ${boxes.length}`, `${n} of ${boxes.length} ready`]); };
  for (const box of boxes) {
    const key = 'bagyt-applicant-doc-' + box.dataset.doc;
    box.checked = store.get(key) === 'yes';
    box.onchange = () => { store.set(key, box.checked ? 'yes' : 'no'); count(); };
  }
  count();
}
