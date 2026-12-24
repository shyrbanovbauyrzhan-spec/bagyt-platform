// The double-degree page inside the universities section: what it is, how to get in, costs, student voices, all programmes we know of.
// Programmes come from university-facts.js (`dual`); facts in the text come from the pages listed in SOURCES.
import { getLang, tr } from './i18n.js?v=84';
import { diplomas, icon, strip } from './visuals.js?v=85';
import { universityFacts } from './spec/university-facts.js?v=85';
import { universityInfo } from './spec/university-info.js?v=85';

const e = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const list = (rows, tag = 'ul', cls = 'ag-list') => `<${tag} class="${cls}">${rows.map((x) => `<li>${tr(x)}</li>`).join('')}</${tag}>`;
const terms = (rows) => `<dl class="tp-terms">${rows.map(([name, text]) => `<dt>${tr(name)}</dt><dd>${tr(text)}</dd>`).join('')}</dl>`;

const PARTS = [
  ['dd-what', ['Не екені', 'Что это', 'What it is']],
  ['dd-compare', ['Айырмашылығы', 'Отличия', 'Differences']],
  ['dd-enter', ['Қалай түседі', 'Как поступить', 'Getting in']],
  ['dd-study', ['Қалай оқиды', 'Как учатся', 'Studying']],
  ['dd-cost', ['Қанша тұрады', 'Сколько стоит', 'Cost']],
  ['dd-voices', ['Пікірлер', 'Отзывы', 'Voices']],
  ['dd-all', ['Барлық бағдарлама', 'Все программы', 'All programmes']],
];

const COMPARE = [
  [['Кәдімгі бакалавриат', 'Обычный бакалавриат', 'Ordinary bachelor’s'], ['Төрт жыл бір университетте оқып, бір диплом аласың.', 'Четыре года в одном вузе и один диплом.', 'Four years at one university, one diploma.']],
  [['Қос диплом', 'Двойной диплом', 'Double degree'], ['Екі университеттің де бағдарламасын өтесің. Екеуі де өз дипломын береді, сондықтан қолыңда екі бөлек құжат болады.', 'Проходишь программы двух вузов. Каждый выдаёт свой диплом, на руках остаются два отдельных документа.', 'You complete the programmes of two universities. Each gives its own diploma, so you hold two documents.']],
  [['Студент алмасу (академиялық ұтқырлық)', 'Обмен (академическая мобильность)', 'Exchange (academic mobility)'], ['Шетелде бір-екі семестр оқып қайтасың. Ол жақтан баға қойылған анықтама келеді, диплом берілмейді.', 'Учишься за границей один-два семестра и возвращаешься. Оттуда приходит справка с оценками, диплома нет.', 'You study abroad for a semester or two. You get a transcript, not a diploma.']],
  [['Бірлескен бағдарлама', 'Совместная программа', 'Joint programme'], ['Екі университет бірге оқытады, бірақ көбіне бір ғана диплом береді. Кейде серіктестің сертификаты қосылады.', 'Два вуза учат вместе, но диплом чаще один. Иногда к нему добавляют сертификат партнёра.', 'Two universities teach together but usually give one diploma, sometimes with the partner’s certificate.']],
  [['Шетелде толық оқу', 'Полная учёба за границей', 'Full degree abroad'], ['Төрт жыл бойы басқа елде тұрып оқисың. Шығыны ең көп жол, қазақстандық диплом берілмейді.', 'Все годы живёшь и учишься в другой стране. Самый дорогой путь, казахстанского диплома не будет.', 'You live and study in another country throughout. The most expensive path, with no Kazakh diploma.']],
];

const FORMATS = [
  [['2 + 2', '2 + 2', '2 + 2'], ['Екі жыл Қазақстанда, екі жыл серіктес университетте. Сәтбаев университеті мен Гонконг осылай оқытады.', 'Два года в Казахстане, два в вузе-партнёре. Так учат Satbayev University и Гонконг.', 'Two years in Kazakhstan, two at the partner. Satbayev University and Hong Kong work this way.']],
  [['3 + 1', '3 + 1', '3 + 1'], ['Үш жыл осында, соңғы жыл шетелде. Мысалы, ҚазБСҚА мен Пекин құрылыс университетінің келісімі.', 'Три года здесь, последний за границей. Например, соглашение КазГАСА с Пекинским строительным университетом.', 'Three years here, the last one abroad, as in the KazGASA agreement with a Beijing university.']],
  [['3,5 + 1 семестр', '3,5 года + 1 семестр', '3.5 years + 1 semester'], ['Көп уақыт үйде өтеді, шетелге бір семестрге ғана барасың. Қозыбаев университеті мен Аризона университеті осы үлгіні таңдаған.', 'Почти всё время дома, за границей один семестр. Так устроена программа Козыбаев Университета с Аризонским университетом.', 'Mostly at home, one semester abroad: Kozybayev University with the University of Arizona.']],
  [['Толығымен Қазақстанда', 'Полностью в Казахстане', 'Entirely in Kazakhstan'], ['Шетел университетінің кампусы осында жұмыс істейді. Ақтөбедегі Heriot-Watt пен Алматыдағы Анхальт университетінде екі дипломды елден шықпай алуға болады.', 'Кампус зарубежного вуза работает здесь. В Heriot-Watt в Актобе и в университете Анхальт в Алматы оба диплома можно получить, не уезжая.', 'A foreign campus works here. Heriot-Watt in Aktobe and Anhalt in Almaty give both diplomas without leaving the country.']],
];

// Eight semesters of each format above: 0 at home, 1 abroad.
const YEARS = ['00001111', '00000011', '00000001', '00000000'];
const years = (row) => `<div class="dd-years" aria-hidden="true">${[0, 2, 4, 6].map((i, n) => `<span><i class="c${row[i] === '1' ? 5 : 1}"></i><i class="c${row[i + 1] === '1' ? 5 : 1}"></i><small>${n + 1}</small></span>`).join('')}</div>`;

const SHORT = [
  ['search', ['Бағдарлама тап', 'Найди программу', 'Find a programme'], ['Мамандық, ел, университет', 'Специальность, страна, вуз', 'Field, country, university']],
  ['talk', ['Шартын сұра', 'Узнай условия', 'Ask the terms'], ['Қабылдау бар ма, кім төлейді', 'Есть ли набор и кто платит', 'Is there an intake, who pays']],
  ['pen', ['Тіл тапсыр', 'Сдай язык', 'Take a language exam'], ['IELTS, TOEFL не неміс тілі', 'IELTS, TOEFL или немецкий', 'IELTS, TOEFL or German']],
  ['cap', ['ҰБТ-мен түс', 'Поступи с ЕНТ', 'Enter with the UNT'], ['Қазақстандағы университетке', 'В казахстанский вуз', 'To the Kazakh university']],
  ['plane', ['Шетелге бар', 'Поезжай за границу', 'Go abroad'], ['Бір семестрден екі жылға дейін', 'От семестра до двух лет', 'From a semester to two years']],
];

const STEPS = [
  ['Мамандық пен елді таңда. Төмендегі тізімнен мамандығыңды ізде, қай университетте барын көресің.', 'Выбери специальность и страну. Найди свою специальность в списке ниже и посмотри, в каких вузах она есть.', 'Choose a field and a country. Search the list below for universities that offer it.'],
  ['Қабылдау комиссиясына жазып, бағдарламаға биыл адам алатынын біл. Серіктес пен шарт жыл сайын өзгеруі мүмкін.', 'Напиши в приёмную комиссию и узнай, есть ли набор в этом году. Партнёры и условия меняются.', 'Ask the admissions office whether the programme takes students this year; partners and terms change.'],
  ['Қашан іріктейтінін анықта. Кей бағдарламаға бірден 11-сыныптан кейін түсесің, кейбіріне бірінші не екінші курста конкурспен алады.', 'Узнай, когда идёт отбор. На одни программы берут сразу после школы, на другие отбирают на первом или втором курсе.', 'Find out when selection happens: straight after school or by competition in year one or two.'],
  ['ҰБТ тапсыр. Қазақстан жағына түсу тәртібі кәдімгідей: шекті балл, грант конкурсы немесе ақылы бөлім.', 'Сдай ЕНТ. Поступление в казахстанский вуз обычное: порог, конкурс на грант или платное.', 'Take the UNT. Entering the Kazakh university works as usual: threshold, grant contest or paid place.'],
  ['Тіл сертификатын ерте тапсыр. Ағылшынша бағдарламаларға IELTS не TOEFL, неміс университеттеріне неміс тілі керек. Дайындыққа бір жылдай уақыт қалдыр.', 'Заранее сдай языковой экзамен. Для английских программ нужен IELTS или TOEFL, для немецких вузов немецкий. Оставь на подготовку около года.', 'Take a language exam early: IELTS or TOEFL for English programmes, German for German universities. Allow about a year.'],
  ['Бағаңды түсірме. Шетелге шығар алдында орташа балыңды тексереді.', 'Держи хорошие оценки. Перед отъездом проверяют средний балл.', 'Keep your marks up; your average is checked before you leave.'],
  ['Серіктес университеттің өтінімін толтырып, виза, сақтандыру және тұратын жер мәселесін шеш. Бұған халықаралық бөлім көмектеседі.', 'Заполни заявку вуза-партнёра, оформи визу, страховку и жильё. С этим помогает международный отдел.', 'Fill in the partner’s application and arrange visa, insurance and housing with the international office.'],
];

const EXAMPLES = [
  [['Қозыбаев университеті және Аризона университеті', 'Козыбаев Университет и Аризонский университет', 'Kozybayev University and the University of Arizona'], ['2026 жылы 200 арнайы грант бөлінген. IELTS 5.0, Duolingo 60, TOEFL iBT 42 немесе университеттің ішкі тестінен 70 балл керек. Грантқа 13–20 шілдеде өтініш берген, бірақ оған дейін ағылшын деңгейін растау міндетті болған.', 'В 2026 году выделили 200 целевых грантов. Нужен IELTS 5.0, Duolingo 60, TOEFL iBT 42 или 70 баллов внутреннего теста. На грант подавали 13–20 июля, но сначала надо было подтвердить английский.', '200 targeted grants in 2026. IELTS 5.0, Duolingo 60, TOEFL iBT 42 or 70 in the internal test. Grant applications ran 13–20 July, after proving your English.']],
  [['Сәтбаев университеті және Гонконг қалалық университеті', 'Satbayev University и Городской университет Гонконга', 'Satbayev University and City University of Hong Kong'], ['ҰБТ-дан кемінде 110 балл, IELTS 6.5 немесе TOEFL 79. Екінші курстан кейін орташа балл 3.30-дан төмен болмауы керек.', 'Не меньше 110 баллов ЕНТ, IELTS 6.5 или TOEFL 79. После второго курса средний балл не ниже 3.30.', 'At least 110 on the UNT, IELTS 6.5 or TOEFL 79, and a GPA of 3.30 after year two.']],
  [['Нархоз және Квинс университеті, Белфаст', 'Нархоз и Университет Квинс в Белфасте', 'Narxoz and Queen’s University Belfast'], ['ҰБТ-дан 75 балл, IELTS 5.5–6.5.', '75 баллов ЕНТ, IELTS 5.5–6.5.', '75 on the UNT, IELTS 5.5–6.5.']],
  [['Нархоз және Illinois Tech', 'Нархоз и Illinois Tech', 'Narxoz and Illinois Tech'], ['IELTS 6.5. Екі не үш жылдан кейін Чикагоға барасың.', 'IELTS 6.5. В Чикаго едешь после двух или трёх лет.', 'IELTS 6.5; you go to Chicago after two or three years.']],
  [['Astana IT University және Кассино университеті', 'Astana IT University и Университет Кассино', 'Astana IT University and the University of Cassino'], ['Smart Technology мамандығының 2-курс студенттерін алады, 10-ға дейін орын бар. Италияда кемінде бір жыл оқисың. Тұратын жер мен жолды өзің төлейсің, оқуға тіркелгенде 1000 еуро жарна бар.', 'Берут студентов 2 курса Smart Technology, до 10 мест. В Италии учишься не меньше года. Жильё и дорогу оплачиваешь сам, при зачислении взнос 1000 евро.', 'For year-two Smart Technology students, up to 10 places, at least a year in Italy. You pay housing and travel plus a 1,000 euro enrolment fee.']],
  [['Heriot-Watt, Ақтөбе', 'Heriot-Watt, Актобе', 'Heriot-Watt, Aktobe'], ['ҰБТ-да инженерияға математика мен физика, IT-ге математика мен информатика. IELTS 5.0 немесе ішкі ағылшын емтиханы. Төрт жыл бойы Ақтөбеде ағылшынша оқисың. Грантпен түссең, кейін үш жыл жұмыспен өтейсің.', 'На ЕНТ математика и физика для инженерии, математика и информатика для IT. IELTS 5.0 или внутренний экзамен. Все четыре года в Актобе на английском. После гранта нужно отработать три года.', 'UNT in maths and physics for engineering, maths and computer science for IT; IELTS 5.0 or an internal exam. Four years in Aktobe in English. Grant holders work three years afterwards.']],
  [['Қазақстан-Неміс университеті', 'Казахстанско-Немецкий университет', 'Kazakh-German University'], ['TestDaF неміс тілі сертификаты, неміс тіліндегі түйіндеме мен мотивациялық хат тапсырасың, сосын комиссия іріктейді. Халықаралық қатынастарға IELTS керек. Германияда бір жыл стипендиямен оқисың, қатысу ақысы жоқ.', 'Подаёшь сертификат TestDaF, резюме и мотивационное письмо на немецком, потом отбирает комиссия. Для международных отношений нужен IELTS. В Германии учишься год со стипендией, участие бесплатное.', 'Submit a TestDaF certificate, a CV and a motivation letter in German; a commission selects. IELTS for International Relations. A year in Germany on a scholarship, free to take part.']],
];

const COST = [
  [['Мемлекет төлейтін бағдарламалар', 'Программы, которые оплачивает государство', 'Programmes paid by the state'], ['Қозыбаев университеті мен Аризона университетінің бағдарламасында мемлекет оқу ақысын, тұратын жерді, жолды және стипендияны төлеген. Гонконг бағдарламасында серіктестің оқу ақысын министрлік көтереді, ал тұратын жер мен жол туралы ол жақта айтылмаған, сұрап алған дұрыс.', 'По программе Козыбаев Университета с Аризоной государство оплачивало учёбу, жильё, дорогу и стипендию. На программе с Гонконгом министерство платит за учёбу у партнёра, а про жильё и дорогу там не сказано, лучше уточнить.', 'In the Kozybayev–Arizona programme the state paid tuition, housing, travel and a stipend. For Hong Kong the ministry covers the partner’s tuition; housing and travel are not mentioned, so ask.']],
  [['Ақылы оқу', 'Платное обучение', 'Paid study'], ['Бағасы әртүрлі. Ақтөбедегі Heriot-Watt бағдарламасы жылына 2 700 000 ₸, Q University мен Сеул университетінің компьютерлік ғылымдар бағдарламасы 1 125 000 ₸.', 'Цены разные. Программа Heriot-Watt в Актобе стоит 2 700 000 ₸ в год, компьютерные науки в Q University с Сеулом 1 125 000 ₸.', 'Prices vary: Heriot-Watt in Aktobe is 2,700,000 ₸ a year; computer science at Q University with Seoul 1,125,000 ₸.']],
  [['Қосымша шығын', 'Дополнительные расходы', 'Extra costs'], ['Ұшақ билеті, виза, медициналық сақтандыру, тіл емтиханы, тамақ пен пәтер. Осыны алдын ала есептеп, университеттен қайсысын өтейтінін сұра.', 'Билеты, виза, страховка, языковой экзамен, еда и жильё. Посчитай заранее и спроси, что из этого оплатит вуз.', 'Flights, visa, insurance, language exam, food and rent. Work these out early and ask what the university covers.']],
];

const GOOD = [
  ['Екі елде де жұмыс іздегенде көрсететін дипломың болады.', 'Есть диплом, который можно показать работодателю в обеих странах.', 'You have a diploma to show employers in both countries.'],
  ['Шетелде толық төрт жыл оқығаннан әлдеқайда арзан шығуы мүмкін, кейде тегін.', 'Может выйти намного дешевле полной учёбы за границей, иногда бесплатно.', 'It can cost far less than a full degree abroad, sometimes nothing.'],
  ['Басқа елге бейімделуге уақыт бар: алғашқы жылдары үйде оқисың.', 'Есть время подготовиться к переезду: первые годы учишься дома.', 'You have time to prepare, as the first years are at home.'],
  ['Магистратураға шетелге түсу жеңілдейді, өйткені ол жақтың оқу тәртібін білесің.', 'Легче поступать в магистратуру за рубежом: ты уже знаешь, как там учатся.', 'A master’s abroad becomes easier because you know how study works there.'],
];
const HARD = [
  ['Екі бағдарламаның талабын қатар орындайсың, жүктеме кәдімгі оқудан көп.', 'Выполняешь требования двух программ, нагрузка выше обычной.', 'You meet the demands of two programmes, so the load is heavier.'],
  ['Тіл жетпесе немесе орташа балл түсіп кетсе, шетелдік бөлігіне жібермеуі мүмкін.', 'Если не хватит языка или упадёт средний балл, за границу могут не отправить.', 'If your language or marks fall short, you may not be sent abroad.'],
  ['Шетел талабынан өте алмай шығып қалу қаупі бар. 2024 жылы Ақтөбедегі Heriot-Watt кампусында бірінші қабылдаудағы 300-ге жуық гранттың 107 иесі оқудан шығарылған. Университет себебін үлгерім мен ағылшын тілі деп түсіндірді, ата-аналар шешімге келіспеді.', 'Можно не выдержать зарубежных требований. В 2024 году из кампуса Heriot-Watt в Актобе отчислили 107 из примерно 300 грантников первого набора. Вуз объяснил это успеваемостью и английским, родители не согласились.', 'You may fail the foreign standards. In 2024 the Heriot-Watt campus in Aktobe expelled 107 of about 300 grant students from its first intake. The university cited marks and English; parents disagreed.'],
  ['Орын аз. Бағдарлама тізімде тұрса да, кей жылы қабылдау болмайды.', 'Мест мало. Программа может быть в списке, но набора в этом году нет.', 'Places are few, and some years there is no intake.'],
  ['Отбасыдан алыс тұруға, тұрмысты өзің реттеуге тура келеді.', 'Придётся жить вдали от семьи и самому решать бытовые вопросы.', 'You will live away from family and manage daily life yourself.'],
];

const FAQ = [
  [['Шетел дипломы толық диплом ба?', 'Второй диплом полноценный?', 'Is the second diploma a full one?'], ['Министрліктің айтуынша, ол шетелде толық оқыған адамға берілетін дипломнан өзгеше емес. Бірақ «қос диплом» деп жарнамаланған бағдарламаның бірі сертификат қана беруі мүмкін, сондықтан не берілетінін жазбаша сұра. Мысалы, Сәтбаев университетінің Пенсильвания және Сонгюнгван университеттерімен бағдарламасында серіктестің сертификаты беріледі.', 'По словам министерства, он не отличается от диплома тех, кто полностью учился за рубежом. Но иногда под «двойным дипломом» дают только сертификат, поэтому попроси письменный ответ. Например, на программах Satbayev University с Пенсильванией и Сонгюнгваном партнёр выдаёт сертификат.', 'The ministry says it equals the diploma of those who studied fully abroad. Some programmes give only a certificate, so ask in writing. Satbayev’s programmes with Penn State and Sungkyunkwan give a partner certificate.']],
  [['Ағылшыншам әлсіз. Мүмкіндігім бар ма?', 'У меня слабый английский. Есть шанс?', 'My English is weak. Do I have a chance?'], ['Бар. Барлық бағдарлама ағылшынша емес, сондықтан оқу тілін университеттен сұра. Ақтөбедегі Heriot-Watt-қа IELTS 5.0 жетеді, сертификат болмаса ішкі емтихан тапсырасың. Ал алғашқы екі жыл үйде оқитын бағдарламада тілді осы аралықта көтеруге болады.', 'Есть. Не все программы на английском, спроси в вузе о языке обучения. Для Heriot-Watt в Актобе хватает IELTS 5.0, а без сертификата можно сдать внутренний экзамен. А там, где первые два года учатся дома, язык можно подтянуть за это время.', 'Yes. Not every programme is in English, so ask about the language. Heriot-Watt in Aktobe accepts IELTS 5.0 or its own exam. Where the first two years are at home, you can improve in that time.']],
  [['Екінші диплом Қазақстанда жарай ма?', 'Второй диплом действует в Казахстане?', 'Is the second diploma valid in Kazakhstan?'], ['Қолыңда қазақстандық диплом болғандықтан, елде жұмысқа тұруға ол жеткілікті. Шетел дипломын ресми таныту керек пе, жұмыс берушіден немесе университеттің халықаралық бөлімінен сұра.', 'Для работы в Казахстане у тебя есть казахстанский диплом. Нужно ли официально признавать зарубежный, спроси у работодателя или в международном отделе вуза.', 'You have a Kazakh diploma for work at home. Ask the employer or the international office whether the foreign one needs recognition.']],
  [['Шетелге бара алмай қалсам ше?', 'А если я не смогу поехать?', 'What if I cannot go?'], ['Көбіне Қазақстандағы бағдарламаңды аяқтап, бір диплом аласың. Осы шарттың келісімшартта жазылғанын түсер алдында тексер.', 'Обычно можно закончить казахстанскую программу и получить один диплом. Проверь до поступления, есть ли это в договоре.', 'Usually you finish the Kazakh programme with one diploma. Check that the contract says so.']],
  [['Осы жаққа түсіп қойғанмын, кейін ауысуға бола ма?', 'Я уже учусь, можно перейти?', 'I am already a student. Can I switch?'], ['Конкурсы бірінші не екінші курста өтетін бағдарламаларға болады. Деканаттан алдағы іріктеудің күнін сұрап қой.', 'Да, если отбор идёт на первом или втором курсе. Узнай в деканате дату ближайшего отбора.', 'Yes, where selection is in year one or two. Ask the dean’s office for the next date.']],
];

const ASK = [
  ['Соңында екі диплом беріле ме, әлде бір диплом мен сертификат па?', 'В конце дают два диплома или диплом и сертификат?', 'Do I get two diplomas, or a diploma and a certificate?'],
  ['Шетелдегі оқуды, жолды және жатақхананы кім төлейді?', 'Кто платит за учёбу за границей, дорогу и общежитие?', 'Who pays for study abroad, travel and housing?'],
  ['Былтыр неше адам өтініш беріп, нешеуі барды?', 'Сколько человек подали заявки в прошлом году и сколько уехали?', 'How many applied last year and how many went?'],
  ['Қандай тіл сертификаты, қай мерзімге дейін керек?', 'Какой языковой сертификат нужен и к какому сроку?', 'Which language certificate is needed and by when?'],
  ['Бағдарламаны бітірген студенттің байланысын бере аласыз ба?', 'Можете дать контакт студента, который прошёл программу?', 'Can you put me in touch with a graduate of the programme?'],
];

// Words published by journalists, quoted as printed; `from` says which language the original is in.
const VOICES = [
  { who: ['Әмір Ағзамов, 4-курс', 'Амир Агзамов, 4 курс', 'Amir Agzamov, year 4'],
    where: ['Қозыбаев университеті және Аризона университеті, қолданбалы биотехнология', 'Козыбаев Университет и Аризонский университет, прикладная биотехнология', 'Kozybayev University and the University of Arizona, applied biotechnology'],
    from: 'kk', quotes: [['Оқудың негізінде дербестік пен жауапкершілік жатады.', 'В основе учёбы лежат самостоятельность и ответственность.', 'Study is built on independence and responsibility.'], ['Ең алдымен, тілдік ортаға ену керек.', 'Прежде всего нужно погрузиться в языковую среду.', 'First of all, you need to immerse yourself in the language.']],
    note: ['Ағылшыншасы видео ойын мен фильмнен кейін көтерілгенін, сосын IELTS-ке дайындалғанын айтады. Оқуын, тұратын жерін, жолын мемлекет төлеген.', 'Рассказывает, что английский вырос благодаря играм и фильмам, потом готовился к IELTS. Учёбу, жильё и дорогу оплатило государство.', 'Amir says games and films raised their English, then came IELTS preparation. The state paid tuition, housing and travel.'],
    source: ['Bilim.expert, 2025 жылғы қараша', 'Bilim.expert, ноябрь 2025', 'Bilim.expert, November 2025'], url: 'https://www.bilim.expert/kk/post/kozybayev-university-jane-university-of-arizona-kos-diplomdy-bagdarlamalary-amir-agzamovpen-suhbat' },
  { who: ['Жания Пирмолдаева, 7-семестр', 'Жания Пирмолдаева, 7 семестр', 'Zhaniya Pirmoldayeva, semester 7'],
    where: ['Қазақстан-Неміс университеті, маркетинг', 'Казахстанско-Немецкий университет, маркетинг', 'Kazakh-German University, marketing'],
    from: 'ru', quotes: [['Мен бірнеше пайдалы таныс таптым.', 'Я завязала несколько полезных знакомств.', 'I made several useful contacts.']],
    note: ['Ақтөбеден келген. Бітіргенде неміс және қазақстандық диплом алуы керек болған.', 'Приехала из Актобе. По окончании должна была получить немецкий и казахстанский дипломы.', 'She is from Aktobe and was due to receive both German and Kazakh diplomas.'],
    source: ['Deutschland.de, 2025 жылғы қаңтар', 'Deutschland.de, январь 2025', 'Deutschland.de, January 2025'], url: 'https://www.deutschland.de/ru/topic/znaniya/dku-nemecko-kazakhstanskiy-universitet-ucheba-germaniya' },
  { who: ['Әлішер Сабиров, 2-курс', 'Алишер Сабиров, 2 курс', 'Alisher Sabirov, year 2'],
    where: ['Heriot-Watt, Ақтөбе', 'Heriot-Watt, Актобе', 'Heriot-Watt, Aktobe'],
    from: 'ru', quotes: [['Ақтөбе кампусының профессорлары өз ісінің нағыз шеберлері.', 'Профессора Актюбинского кампуса – настоящие профессионалы своего дела.', 'The professors at the Aktobe campus are real professionals.']],
    note: ['Туған қаласы Ақтөбе. Университетті мұнай инженериясындағы жоғары рейтингі үшін таңдағанын айтады. Бұл сұхбатты министрлік жариялаған.', 'Родной город Актобе. Говорит, что у вуза высокий рейтинг в нефтяной инженерии. Это интервью опубликовало министерство.', 'From Aktobe; points to the university’s high ranking in petroleum engineering. Published by the ministry.'],
    source: ['Ғылым және жоғары білім министрлігі, 2025 жылғы ақпан', 'Министерство науки и высшего образования, февраль 2025', 'Ministry of Science and Higher Education, February 2025'], url: 'https://www.gov.kz/org/sci/press/news/details/931002?lang=ru' },
  { who: ['Іңкәрім Халиқызы', 'Инкарим Халикызы', 'Inkarim Khaliqyzy'],
    where: ['Қорқыт ата университеті және Каннам университеті, Оңтүстік Корея', 'Университет Коркыт Ата и университет Каннам, Южная Корея', 'Korkyt Ata University and Kangnam University, South Korea'],
    from: 'kk', quotes: [['Әр студент сабақ кестесін өзі жасай алады.', 'Каждый студент может сам составить расписание.', 'Every student can make their own timetable.'], ['Шет ел студенттері үшін бұл өте ауыр жүйе деп айта аламын.', 'Могу сказать, что для иностранных студентов это очень тяжёлая система.', 'I can say this is a very hard system for foreign students.']],
    note: ['Соңғы сөзі баға қою туралы: топта «5» алатын адам саны шектеулі. Конкурста бірінші орын алып, Кореяда тегін оқыған, корей тілін білу міндетті болған.', 'Последние слова об оценках: число пятёрок в группе ограничено. Первое место в конкурсе дало бесплатную учёбу в Корее, знание корейского было обязательным.', 'The last quote is about marks: only a few in each group can get the top grade. First place in a contest gave free study in Korea; Korean was required.'],
    source: ['«Ұлан» газеті, 2020 жылғы тамыз', 'Газета «Ұлан», август 2020', 'Ulan newspaper, August 2020'], url: 'https://ulan.kazgazeta.kz/news/article34025-birden-qos-diplom-alamyn' },
];

const SOURCES = [
  ['https://aikyn.kz/280458/student-4-zhyl-k-azak-standa-ok-yp-zhurip--k-os-diplom-aluy-mumkin', ['Aikyn.kz: қос диплом үлгілері, министрлік', 'Aikyn.kz: форматы двойного диплома, министерство', 'Aikyn.kz: double-degree formats, ministry']],
  ['https://el.kz/ru/obrazovanie-bez-granits-ili-chem-privlekaet-programma-dvoynykh-diplomov-molodezh-rk_47414/', ['El.kz: министрлік деректері, 2022', 'El.kz: данные министерства, 2022', 'El.kz: ministry figures, 2022']],
  ['https://sko24.kz/ru/article/start-priemnoj-kampanii-2026-v-kozybayev-university-novye-specialnosti-200-grantov-arizony-i-onlajn-zaselenie-v-obshezhitiya', ['Sko24.kz: Қозыбаев университеті, 2026 жылғы қабылдау', 'Sko24.kz: приём 2026 в Козыбаев Университет', 'Sko24.kz: Kozybayev University admission 2026']],
  ['https://dku.kz/kz/programma-dvojnoj-diplom', ['Қазақстан-Неміс университеті: іріктеу тәртібі', 'Казахстанско-Немецкий университет: как отбирают', 'Kazakh-German University: selection']],
  ['https://satbayev.university/en/cityu', ['Сәтбаев университеті және Гонконг: талаптар', 'Satbayev University и Гонконг: требования', 'Satbayev University and Hong Kong: requirements']],
  ['https://dku.kz/ru/statya/vuzy-partnery-dku-po-programme-dvojnoj-diplom', ['Қазақстан-Неміс университетінің серіктестері', 'Партнёры Казахстанско-Немецкого университета', 'Partners of the Kazakh-German University']],
  ['https://astanait.edu.kz/en/double-degree-program/', ['Astana IT University: Италия бағдарламасы, 2026', 'Astana IT University: программа с Италией, 2026', 'Astana IT University: the Italian programme, 2026']],
  ['https://interstudy.kz/en/university-heriot-watt-aktobe.html', ['Heriot-Watt, Ақтөбе: Interstudy анықтамасы', 'Heriot-Watt, Актобе: справочник Interstudy', 'Heriot-Watt, Aktobe: Interstudy catalogue']],
  ['https://inbusiness.kz/ru/last/srazu-tret-studentov-otchislili-iz-filala-shotlandskogo-vuza-v-aktobe', ['Inbusiness.kz: Ақтөбедегі оқудан шығару, 2024', 'Inbusiness.kz: отчисления в Актобе, 2024', 'Inbusiness.kz: expulsions in Aktobe, 2024']],
  ['https://alfarabius.kz/vuzy/zhubanov/', ['Heriot-Watt бағасы: Alfarabius анықтамасы', 'Стоимость Heriot-Watt: справочник Alfarabius', 'Heriot-Watt fee: Alfarabius catalogue']],
  ['https://kapital.kz/gosudarstvo/151571/kazahstanskie-vuzy-zapustyat-programmy-dvojnyh-diplomov-s-seoul-cyber-university.html', ['Kapital.kz: Q University және Сеул', 'Kapital.kz: Q University и Сеул', 'Kapital.kz: Q University and Seoul']],
  ['https://alfarabius.kz/vuzy/narxoz/', ['Нархоз: Alfarabius анықтамасы', 'Нархоз: справочник Alfarabius', 'Narxoz: Alfarabius catalogue']],
];

const COUNTRIES = [
  [/Китай|Гонконг/, ['Қытай', 'Китай', 'China']], [/Россия|Москва/, ['Ресей', 'Россия', 'Russia']], [/Германи/, ['Германия', 'Германия', 'Germany']],
  [/Южная Корея/, ['Оңтүстік Корея', 'Южная Корея', 'South Korea']], [/США/, ['АҚШ', 'США', 'USA']], [/Великобритани/, ['Ұлыбритания', 'Великобритания', 'United Kingdom']],
  [/Франци|французск/, ['Франция', 'Франция', 'France']], [/Польша/, ['Польша', 'Польша', 'Poland']], [/Узбекистан/, ['Өзбекстан', 'Узбекистан', 'Uzbekistan']],
  [/Литва/, ['Литва', 'Литва', 'Lithuania']], [/Итали/, ['Италия', 'Италия', 'Italy']], [/Швейцари|Женева/, ['Швейцария', 'Швейцария', 'Switzerland']],
];

export function doubleDegree(root, nav) {
  const kk = getLang() === 'kk', name = (id) => universityInfo[id]?.[kk ? 0 : 1] || id;
  const rows = Object.entries(universityFacts).filter(([, x]) => x.dual).sort(([a], [b]) => a - b)
    .flatMap(([id, x]) => x.dual.map(([pk, pr, sk, sr]) => ({ id, partner: kk ? pk : pr, what: kk ? sk : sr, ru: pr, find: `${name(id)} ${pk} ${pr} ${sk} ${sr} ${id}`.toLocaleLowerCase(getLang()) })));
  const universities = new Set(rows.map((x) => x.id)).size;
  const countries = COUNTRIES.map(([re, title]) => [re, tr(title), rows.filter((x) => re.test(x.ru)).length]).filter(([, , n]) => n).sort((a, b) => b[2] - a[2]);
  const translated = (from) => (from === (kk ? 'kk' : getLang()) ? '' : ` · ${tr(['аударма', 'перевод', 'translation'])}`);

  root.innerHTML = `<div class="tp-wrap ag">${nav}<a href="#/universities" class="tp-back">← ${tr(['Барлық университет', 'Список вузов', 'University list'])}</a>
    <header class="surface pad tp-hero dd-hero">${diplomas}<div><h1>${tr(['Қос дипломды бағдарлама', 'Программы двойного диплома', 'Double-degree programmes'])}</h1>
      <p>${tr([`Бір уақытта екі университетте оқып, екі диплом алу жолы. Қазақстандағы ${universities} университеттің бағдарламаларын тауып, бәрін осында жинадық.`, `Как учиться сразу в двух вузах и получить два диплома. Мы нашли программы в вузах Казахстана (${universities}) и собрали их здесь.`, `How to study at two universities and earn two diplomas. We found programmes at ${universities} universities in Kazakhstan.`])}</p>
      <div class="tp-quick">${PARTS.map(([id, title]) => `<button type="button" class="btn ghost" data-go="${id}">${tr(title)}</button>`).join('')}</div></div></header>
    <section class="surface pad" id="dd-what"><h2>${tr(['Қос диплом деген не?', 'Что такое двойной диплом?', 'What is a double degree?'])}</h2>
      <p>${tr(['Қазақстандағы университет пен шетелдік университет бір мамандықтың оқу жоспарын бірге жасайды. Сен сол жоспармен оқып, екеуінің де талабын орындайсың. Соңында екі университеттің әрқайсысы саған өз дипломын береді.', 'Казахстанский и зарубежный вузы вместе составляют учебный план по одной специальности. Ты учишься по нему и выполняешь требования обоих. В конце каждый вуз выдаёт свой диплом.', 'A Kazakh and a foreign university build one study plan together. You follow it and meet the requirements of both. At the end each gives you its own diploma.'])}</p>
      <p>${tr(['Мұндай оқу Қазақстанның ережесіне 2011 жылы енген. 2022 жылғы дерек бойынша 41 университетте 207 бағдарлама болған, оған магистратура да кіреді. Біз төменде бакалавриатқа қатыстысын, яғни мектептен кейін түсуге болатынын жинадық.', 'Такая учёба появилась в правилах Казахстана в 2011 году. В 2022 году программ было 207 в 41 вузе, вместе с магистратурой. Ниже мы собрали бакалавриат, то есть то, куда можно поступить после школы.', 'Kazakhstan’s rules have allowed this since 2011. In 2022 there were 207 programmes at 41 universities, including master’s. Below we list bachelor’s programmes, open to school leavers.'])}</p>
      <h3>${tr(['Кімге керек?', 'Кому это нужно?', 'Who is it for?'])}</h3>
      <p>${tr(['Шетелде оқығың келеді, бірақ төрт жылға бірден кетуге дайын болмасаң, осы жол қолайлы. Кейін басқа елде магистратура оқимын немесе халықаралық компанияда жұмыс істеймін десең де, пайдасы бар. Ал туған қалаңнан шыққың келмесе, кәдімгі бағдарлама жеткілікті.', 'Подойдёт, если хочется учиться за границей, но уезжать сразу на четыре года ты не готов. Пригодится и тем, кто думает о зарубежной магистратуре или работе в международной компании. Если уезжать из родного города не хочется, хватит обычной программы.', 'It suits you if you want to study abroad but are not ready to leave for four years, or plan a master’s abroad or a job in an international company. If you prefer to stay in your home town, an ordinary programme is enough.'])}</p></section>
    <section class="surface pad" id="dd-compare"><h2>${tr(['Басқа жолдардан айырмашылығы', 'Чем отличается от других вариантов', 'How it differs from other options'])}</h2><div class="dd-compare">${COMPARE.map(([title, text], i) => `<article class="${i === 1 ? 'main' : ''}"><div aria-hidden="true">${icon('doc').repeat([1, 2, 0, 1, 1][i]) || icon('plane')}</div><h3>${tr(title)}</h3><p>${tr(text)}</p></article>`).join('')}</div></section>
    <section class="surface pad" id="dd-enter"><h2>${tr(['Қалай түсемін?', 'Как поступить?', 'How do I get in?'])}</h2>${strip(SHORT.map(([name, title, text]) => [name, tr(title), tr(text)]))}
      <h3>${tr(['Толығырақ', 'Подробнее', 'In detail'])}</h3>${list(STEPS, 'ol', 'ag-steps')}
      <h3>${tr(['Нақты талаптар: мысалдар', 'Примеры требований', 'Example requirements'])}</h3>${terms(EXAMPLES)}
      <p class="ag-note">${tr(['Талаптар жыл сайын өзгеруі мүмкін, өтініш берер алдында университеттен тексер.', 'Требования могут меняться каждый год, проверь их в вузе перед подачей.', 'Requirements may change every year; check with the university.'])}</p></section>
    <section class="surface pad" id="dd-study"><h2>${tr(['Қалай оқисың?', 'Как проходит учёба?', 'How does study work?'])}</h2>
      <p>${tr(['Бірнеше үлгі бар. Қайсысы екенін екі университет өзара келісіп шешеді.', 'Форматов несколько. Какой выбрать, решают сами вузы.', 'There are several formats; the two universities agree on one.'])}</p><div class="dd-formats">${FORMATS.map(([title, text], i) => `<article>${years(YEARS[i])}<h3>${tr(title)}</h3><p>${tr(text)}</p></article>`).join('')}</div>
      <p class="dd-key"><i class="c1"></i>${tr(['Қазақстанда', 'в Казахстане', 'in Kazakhstan'])} <i class="c5"></i>${tr(['шетелде', 'за границей', 'abroad'])}</p>
      <p>${tr(['Шетелге шықпай тұрып-ақ серіктес университеттің кей пәнін онлайн оқуың мүмкін. Аризона бағдарламасында студенттер өз университетінің сабағымен қатар американдық порталдағы курстарды өтеді.', 'Часть предметов партнёра можно проходить онлайн ещё до отъезда. На программе с Аризоной студенты проходят курсы на американском портале параллельно с занятиями в своём вузе.', 'You may take some partner courses online before leaving, as Arizona students do on the American portal.'])}</p>
      <div class="tp-columns"><div><h3>${tr(['Артық жағы', 'Плюсы', 'Advantages'])}</h3>${list(GOOD)}</div><div><h3>${tr(['Қиын жағы', 'Сложности', 'Difficulties'])}</h3>${list(HARD)}</div></div></section>
    <section class="surface pad" id="dd-cost"><h2>${tr(['Қанша тұрады?', 'Сколько это стоит?', 'What does it cost?'])}</h2>${terms(COST)}</section>
    <section class="surface pad" id="dd-voices"><h2>${tr(['Оқыған студенттер не дейді?', 'Что говорят студенты?', 'What do students say?'])}</h2>
      <p>${tr(['Мұнда баспасөзде шыққан сөздерін ғана келтірдік.', 'Здесь только слова, опубликованные в прессе.', 'Only words published in the press are quoted here.'])}</p>
      <div class="dd-voices">${VOICES.map((v) => `<figure><blockquote>${v.quotes.map((q) => `<p>«${tr(q)}»</p>`).join('')}</blockquote>
        <figcaption><b>${tr(v.who)}</b><span>${tr(v.where)}</span><p>${tr(v.note)}</p><a href="${v.url}" target="_blank" rel="noopener noreferrer">${tr(v.source)} ↗</a><small>${translated(v.from)}</small></figcaption></figure>`).join('')}</div></section>
    <section class="surface pad"><h2>${tr(['Жиі сұрайды', 'Частые вопросы', 'Common questions'])}</h2>
      ${FAQ.map(([q, a]) => `<details class="tp-programme"><summary>${tr(q)}</summary><div class="tp-programme-inner"><p>${tr(a)}</p></div></details>`).join('')}
      <h3>${tr(['Университеттен осыны сұра', 'Спроси в вузе', 'Ask the university'])}</h3>${list(ASK)}</section>
    <section class="surface pad" id="dd-all"><h2>${tr(['Біз тапқан барлық бағдарлама', 'Все найденные программы', 'All programmes we found'])}</h2>
      <div class="tp-cities" id="dd-countries"><button type="button" class="btn ghost" data-country="">${tr(['Барлық ел', 'Все страны', 'All countries'])} <small>${rows.length}</small></button>${countries.map(([, title, n], i) => `<button type="button" class="btn ghost" data-country="${i}">${title} <small>${n}</small></button>`).join('')}</div>
      <div class="tp-filters dd-find"><label>${tr(['Мамандық, университет немесе ел', 'Специальность, вуз или страна', 'Field, university or country'])}<input type="search" id="dd-query" autocomplete="off"></label></div>
      <p class="muted" id="dd-count" role="status"></p><ul class="un-dual" id="dd-rows"></ul></section>
    <details class="sp-sources"><summary>${tr(['Дереккөздер', 'Источники', 'Sources'])}</summary><ul>${SOURCES.map(([url, title]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${tr(title)} ↗</a></li>`).join('')}<li>${tr(['Әр бағдарламаның дереккөзі өз университетінің бетінде тұр.', 'Источник каждой программы указан на странице её вуза.', 'Each programme’s source is on its university’s page.'])}</li></ul></details></div>`;

  for (const b of root.querySelectorAll('[data-go]')) b.onclick = () => root.querySelector('#' + b.dataset.go).scrollIntoView({ behavior: 'smooth' });
  const query = root.querySelector('#dd-query'), buttons = [...root.querySelectorAll('[data-country]')];
  let country = '';
  const refresh = () => {
    const q = query.value.trim().toLocaleLowerCase(getLang());
    const found = rows.filter((x) => x.find.includes(q) && (country === '' || countries[country][0].test(x.ru)));
    for (const b of buttons) { b.classList.toggle('tp-active', b.dataset.country === country); b.setAttribute('aria-pressed', b.dataset.country === country); }
    root.querySelector('#dd-count').textContent = found.length ? tr([`${found.length} бағдарлама`, `Программ: ${found.length}`, `${found.length} programmes`]) : tr(['Ештеңе табылмады. Басқа сөзбен іздеп көр.', 'Ничего не нашлось. Попробуй другое слово.', 'Nothing found. Try another word.']);
    root.querySelector('#dd-rows').innerHTML = found.map((x) => `<li><a href="#/universities/${x.id}">${e(name(x.id))} · ${x.id}</a><b>${e(x.partner)}</b><span>${x.what ? e(x.what) : tr(['Қай мамандыққа арналғанын университеттен сұра.', 'На каких специальностях, уточни в вузе.', 'Ask the university which fields it covers.'])}</span></li>`).join('');
  };
  query.oninput = refresh;
  for (const b of buttons) b.onclick = () => { country = b.dataset.country; refresh(); };
  refresh();
}
