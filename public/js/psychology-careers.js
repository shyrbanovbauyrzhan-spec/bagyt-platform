import { tr } from "./i18n.js?v=33";

const psychology = {
  name: "Психология|Психология|Psychology",
  about: [
    "Психология адамның қалай ойлайтынын, не сезінетінін және неге белгілі бір әрекет жасайтынын зерттейді. Оқуда жас ерекшелігі психологиясын, кеңес беру негіздерін, зерттеу әдістерін және статистиканы меңгересің.|Психология изучает мышление, эмоции и поведение. На программе изучают возрастную психологию, основы консультирования, методы исследования и статистику.|Psychology studies thinking, emotions and behaviour. The degree covers development, counselling foundations, research methods and statistics.",
    "Мысалы, жаңа ортаға келген адам көпшілік алдында сөйлеуге қиналса, психолог әңгімеде қай кезде қиындық туатынын анықтап, қолайлы қадамдарды бірге жоспарлайды.|Например, если человеку трудно выступать в новой группе, психолог помогает понять, когда возникает трудность, и вместе с ним намечает посильные шаги.|When someone struggles to speak in a new group, a psychologist helps identify when the difficulty arises and plan manageable steps together.",
    "B041 — әлеуметтік ғылымдар саласындағы психология. B001 «Педагогика және психология» білім беру ортасындағы жұмысқа көбірек бағытталған. Екеуіне де ҰБТ-да биология мен география тапсырады.|B041 относится к социальным наукам. B001 «Педагогика и психология» больше ориентирована на работу в образовании. Для обеих групп профильные предметы ЕНТ — биология и география.|B041 is a social science degree group. B001 focuses more on educational settings. Both use Biology and Geography as UNT profile subjects."
  ],
  roles: [
    ["Кеңес беруші психолог|Психолог-консультант|Counselling psychologist", "Адамды мазалаған жағдайды бірге талқылайды, қолдау жолдарын қарастырады. Лауазымға сай даярлық пен тәжірибе талап етілуі мүмкін.|Разбирает с человеком его ситуацию и варианты поддержки. Должность может требовать профильной подготовки и опыта.|Explores a person's concerns and options for support. The role may require relevant training and experience.", "Психологиялық кеңес беру және отбасын қолдау орталықтары|Центры консультирования и поддержки семьи|Counselling and family support centres"],
    ["Әлеуметтік қызметтегі психолог|Психолог в социальной службе|Social services psychologist", "Қиын жағдайға тап болған адамға немесе отбасына қолдау көрсетеді, қажет болса басқа маманға бағыттайды.|Поддерживает людей и семьи в трудной ситуации и при необходимости направляет к другим специалистам.|Supports people and families in difficult situations and makes referrals as needed.", "Әлеуметтік қызмет ұйымдары, дағдарыс және отбасын қолдау орталықтары|Социальные службы, кризисные центры и центры поддержки семьи|Social services, crisis and family support centres"],
    ["Білім беру ұйымының психологы|Психолог организации образования|Education psychologist", "Оқушының бейімделуіне көмектеседі, ата-анамен және мұғаліммен бірлесіп жұмыс істейді. Құжат тапсырарда лауазымның біліктілік талаптарын тексер.|Помогает учащимся адаптироваться и работает с семьёй и учителями. Перед откликом проверь квалификационные требования к должности.|Helps students adjust and works with families and teachers. Check the role's qualification requirements before applying.", "Мектеп, колледж, білім беру ұйымдарының психологиялық қызметі|Психологические службы школ, колледжей и других организаций образования|Psychological services in schools, colleges and other educational institutions"],
    ["Ұйымдық психология және HR маманы|Специалист по организационной психологии и HR|Organisational psychology and HR specialist", "Қызметкерлердің жұмысқа бейімделуін, команданың қарым-қатынасын және жұмыс ортасын зерттейді. HR міндеттерін атқару үшін еңбек нарығы мен іріктеу әдістерін де білу керек.|Изучает адаптацию сотрудников, взаимодействие в команде и рабочую среду. Для HR нужны также знания рынка труда и методов отбора.|Studies employee onboarding, teamwork and workplace conditions. HR work also requires labour market and recruitment skills.", "Компаниялардың HR және қызметкерлерді дамыту бөлімдері, консалтинг ұйымдары|HR-отделы, отделы развития персонала, консалтинг|HR, people development and consulting teams"],
    ["Психология зерттеуінің ассистенті|Ассистент психологического исследования|Psychology research assistant", "Сауалнама әзірлеуге, дерек жинауға және нәтижені талдауға қатысады. Зерттеуші ретінде өсуге магистратура көмектеседі.|Помогает готовить опросы, собирать и анализировать данные. Магистратура помогает развиваться в исследовательской работе.|Helps prepare surveys, collect data and analyse results. A master's degree supports progression as a researcher.", "Университеттер, зерттеу орталықтары, әлеуметтік жобалар|Университеты, исследовательские центры, социальные проекты|Universities, research centres and social projects"],
    ["Денсаулық сақтау саласындағы психолог|Психолог в здравоохранении|Healthcare psychologist", "Өз біліктілігі аясында пациентке немесе оның отбасына психологиялық қолдау көрсетеді. Нақты қызметке қойылатын талапты кәсіби стандарттан және жұмыс берушіден тексер.|Оказывает психологическую поддержку пациентам и семьям в пределах квалификации. Требования конкретной должности уточняй по профстандарту и у работодателя.|Supports patients and families within their qualifications. Check the professional standard and employer for role-specific requirements.", "Біліктілік талаптары орындалса, медициналық және оңалту ұйымдары|Медицинские и реабилитационные организации при соблюдении требований|Healthcare and rehabilitation organisations if qualified"]
  ],
  does: [
    "Адамды тыңдап, қандай көмек керек екенін бірге анықтайды|Выслушивает человека и вместе с ним уточняет запрос|Listens and clarifies what help is needed",
    "Жағдайға сай сұхбат, бақылау немесе бағалау әдісін қолданады|Подбирает подходящее интервью, наблюдение или метод оценки|Chooses an appropriate interview, observation or assessment method",
    "Байқағанын түсінікті жеткізіп, қолдау қадамдарын бірге жоспарлайды|Понятно объясняет наблюдения и вместе планирует шаги поддержки|Explains observations clearly and plans support together",
    "Құпиялылық тәртібін түсіндіреді және қажет болса тиісті маманға бағыттайды|Объясняет правила конфиденциальности и при необходимости направляет к специалисту|Explains confidentiality and makes referrals when appropriate"
  ],
  not: [
    "Дәрігердің жұмысын атқармайды: дәрі жазбайды және медициналық диагноз қоймайды|Не выполняет работу врача: не назначает лекарства и не ставит медицинские диагнозы|Does not prescribe medication or give medical diagnoses",
    "Бір тестке қарап адам туралы кесімді қорытынды жасамайды|Не делает категоричных выводов по одному тесту|Does not make definitive judgments based on one test"
  ],
  dirs: [
    ["Кеңес беру|Консультирование|Counselling", "Адамның өз жағдайын түсініп, келесі қадамын анықтауына көмектесу.|Помощь в осмыслении ситуации и выборе следующего шага.|Helping people understand their situation and decide what to do next.", "жаңа ортаға бейімделу|адаптация к новой среде|adjusting to a new environment"],
    ["Даму психологиясы|Психология развития|Developmental psychology", "Адамның әр жаста қалай өзгеретінін зерттеу.|Изучение изменений человека в разные периоды жизни.|Studying change across the lifespan.", "жасөспірімнің құрдастарымен қарым-қатынасы|отношения подростка со сверстниками|teenagers' peer relationships"],
    ["Ұйымдық психология|Организационная психология|Organisational psychology", "Адамдардың жұмыста қалай әрекет ететінін зерттеу.|Изучение поведения людей на работе.|Studying human behaviour at work.", "жаңа қызметкердің командаға бейімделуі|адаптация нового сотрудника|new employee onboarding"],
    ["Психологиялық зерттеу|Психологическое исследование|Psychological research", "Сұрақ қойып, оны дерекпен тексеру.|Проверка исследовательских вопросов на данных.|Answering questions using evidence.", "сауалнама нәтижесін талдау|анализ результатов опроса|analysing survey results"],
    ["Денсаулық психологиясы|Психология здоровья|Health psychology", "Мінез-құлық пен денсаулықтың байланысын зерттеу.|Изучение связи поведения и здоровья.|Exploring how behaviour relates to health.", "аурудан кейін күн тәртібіне қайта үйрену|возвращение к распорядку после болезни|returning to routines after illness"]
  ],
  skills: [
    ["Мұқият тыңдау|Внимательное слушание|Active listening",5,"Адамның ойын бөлмей, дұрыс түсінгеніңді тексеру.|Выслушать человека и уточнить, правильно ли понял его мысль.|Listen without interruption and check your understanding.","Әңгімеде естіген ойыңды өз сөзіңмен бір сөйлемде қайталап көр.|Попробуй кратко пересказать услышанную мысль своими словами.|Try restating what you heard in one sentence."],
    ["Дәлелді ойлау|Доказательное мышление|Evidence-based thinking",5,"Байқағаның мен жорамалыңды ажырату.|Отделять наблюдение от предположения.|Separate observations from assumptions.","Мақала оқығанда автор қорытындысын қандай дерекке сүйеніп жасағанын қара.|При чтении статьи найди данные, на которых основан вывод.|Find the data behind a claim when you read an article."],
    ["Этика және құпиялылық|Этика и конфиденциальность|Ethics and confidentiality",5,"Адамның келісімін, жеке дерегін және кәсіби шекараны ескеру.|Учитывать согласие, персональные данные и профессиональные границы.|Respect consent, personal data and professional boundaries.","Топтық жобада қатысушылардың дерегін қалай қорғайтыныңды алдын ала ойла.|В групповом проекте продумай, как защитить данные участников.|Plan how to protect participants’ information in a group project."],
    ["Деректі талдау|Анализ данных|Data analysis",4,"Кесте мен диаграммадан негізделген қорытынды шығару.|Делать обоснованный вывод из таблиц и графиков.|Draw supported conclusions from tables and charts.","Ашық сауалнама нәтижесін диаграммаға түсіріп, одан қандай қорытынды жасауға болатынын жаз.|Построй график по открытому опросу и запиши, какой вывод следует из данных.|Chart a public survey and write what the data supports."]
  ],
  grants: [[2024,99,"—",290],[2025,99,"—",329],[2026,104,"—",263]],
  unis: [
    ["Л.Н. Гумилев атындағы ЕҰУ|ЕНУ им. Л. Н. Гумилёва|L. N. Gumilyov Eurasian National University","6B03103","105","https://fjps.enu.kz/ru/page/department-of-psychology/educational-program/bachelors","https://enu.enu.kz/ru/page/applicants/bachelor","https://www.enu.kz/ru/page/applicants/tuition-fees"],
    ["Әл-Фараби атындағы ҚазҰУ|КазНУ им. аль-Фараби|Al-Farabi Kazakh National University","6B03107","70","https://welcome.kaznu.kz/ru/education_programs/foreign/speciality/1355","https://welcome.kaznu.kz/ru/education_programs/bachelor/","https://welcome.kaznu.kz/ru/admissions/bachelor/stoimost/"],
    ["Ахмет Байтұрсынұлы атындағы Қостанай өңірлік университеті|КРУ им. Ахмет Байтұрсынұлы|Akhmet Baitursynuly Kostanay Regional University","6B03101",null,"https://social.ksu.edu.kz/departments/kafedra-psihologii/obrazovatelnye-programmy/"]
  ],
  sources: [
    ["https://testcenter.kz/wp-content/uploads/2026/05/Бейіндік-пәндері-көрсетілген-білім-беру-бағдарламалары-топтарының-тізбесі-2.pdf","Ұлттық тестілеу орталығы — бейіндік пәндер|НЦТ — профильные предметы|National Testing Center — profile subjects"],
    ["https://www.gov.kz/org/sci/press/news/details/1270585?lang=ru","Министрлік — 2026 жылғы грант иегерлері|Министерство — обладатели грантов 2026 года|Ministry — 2026 grant recipients"],
    ["https://grantkz.com/ru/b041/","GrantKZ — B041 бойынша ресми тізімдерден жасалған жиынтық|GrantKZ — сводка по B041 на основе официальных списков|GrantKZ — B041 summary based on official lists"],
    ["https://www.gov.kz/org/sci/press/news/details/1256968?lang=ru","Министрлік — 2026 жылғы қабылдау шектері мен квоталар|Министерство — пороги и квоты приёма 2026|Ministry — 2026 entry thresholds and quotas"],
    ["https://adilet.zan.kz/rus/docs/V090005750_","Әділет — педагог лауазымдарының біліктілік талаптары|Әділет — квалификационные требования к педагогам|Әділет — education role qualifications"],
    ["https://career.enbek.kz/ru/professionalstandart/401/2939","Career Enbek — медицина ұйымдарындағы психолог стандарты|Career Enbek — профстандарт психолога в медорганизациях|Career Enbek — healthcare psychologist standard"],
    ["https://stat.gov.kz/ru/news/zarabotnaya-plata-za-iii-kvartal-2026-goda/","Ұлттық статистика бюросы — жалақы, 2026 жылғы III тоқсан|БНС — зарплата за III квартал 2026|Bureau of National Statistics — earnings, Q3 2026"]
  ]
};

const educationalPsychology = {
  name: "Педагогика және психология|Педагогика и психология|Pedagogy and Psychology",
  about: [
    "Бұл бағыт балалардың қалай оқитынын, дамитынын және жаңа ортаға қалай бейімделетінін түсінуге көмектеседі. Оқуда педагогика, даму психологиясы және білім беру ұйымындағы психологиялық қолдау әдістері қатар қарастырылады.|Направление помогает понять, как дети учатся, развиваются и привыкают к новой среде. В программе сочетаются педагогика, психология развития и методы психологической поддержки в образовании.|This degree explores how children learn, develop and adapt to new settings. It combines pedagogy, developmental psychology and methods of school-based psychological support.",
    "Мысалы, жаңа сыныпқа келген оқушы сабаққа араласа алмай жүрсе, педагог-психолог онымен сөйлесіп, мұғалім және ата-анамен бірге бейімделу жолын жоспарлайды.|Если ученику трудно освоиться в новом классе, педагог-психолог беседует с ним и планирует поддержку вместе с учителем и родителями.|If a learner struggles to settle into a new class, the educational psychologist talks with them and plans support with the teacher and family."
  ],
  roles: [
    ["Педагог-психолог (мектеп психологы)|Педагог-психолог (школьный психолог)|Educational psychologist (school psychologist)","Оқушының бейімделуіне, сыныптастарымен тіл табысуына көмектеседі. Ата-аналармен және мұғалімдермен бірге алдын алу, кеңес беру және дамыту жұмыстарын жүргізеді.|Помогает ученику адаптироваться и общаться со сверстниками. Проводит профилактическую и развивающую работу, консультирует родителей и учителей.|Helps pupils adjust and get along with peers. Provides preventive and developmental support and advises families and teachers.","Мектеп, лицей, гимназия, колледждің психологиялық қызметі|Школы, лицеи, гимназии, психологические службы колледжей|Schools, lyceums and college psychological services"],
    ["Балабақша психологы|Психолог детского сада|Preschool psychologist","Баланың топқа үйренуін ойын мен бақылау арқылы бағалайды. Тәрбиешімен және ата-анамен бірге қолдау жолдарын табады.|Наблюдает, как ребёнок привыкает к группе, и вместе с воспитателем и семьёй подбирает поддержку.|Observes how children settle in and plans support with educators and families.","Балабақша және мектепке дейінгі дамыту орталығы|Детские сады и центры дошкольного развития|Preschools and early childhood development centres"],
    ["Кәсіби бағдар беруші|Профориентолог|Career guidance specialist","Оқушыға қызығушылығын зерттеуге, мамандықтар мен оқу бағдарламаларын салыстыруға көмектеседі.|Помогает ученику изучить интересы и сравнить профессии и образовательные программы.|Helps students explore their interests and compare careers and programmes.","Мектеп, колледж, кәсіптік бағдар беру орталығы|Школы, колледжи и центры профориентации|Schools, colleges and careers guidance centres"],
    ["Тьютор немесе дамыту маманы|Тьютор или специалист по развитию|Learning support tutor or specialist","Оқушыға оқу дағдысын дамытуға және тапсырманы өз бетімен орындауға көмектеседі. Кей лауазымға арнайы педагогикалық даярлық қажет.|Поддерживает самостоятельность и учебные навыки. Некоторые должности требуют профильной педагогической подготовки.|Supports independence and learning skills. Some roles require specialist pedagogical training.","Инклюзивті білім беру, оқушыны қолдау және дамыту орталықтары|Инклюзивное образование, центры поддержки и развития|Inclusive education and learner support centres"]
  ],
  does: [
    "Оқушының мектепке және сыныпқа бейімделуін бақылайды|Наблюдает, как ребёнок привыкает к школе и классу|Monitors how pupils adjust to school and class",
    "Жеке немесе топтық қолдау ұйымдастырып, мұғалім мен ата-анаға ұсыныс береді|Организует индивидуальную или групповую поддержку и даёт рекомендации учителям и родителям|Organises individual or group support and advises teachers and parents",
    "Мектептегі қиындықтың алдын алу үшін психологиялық қызметпен бірлесіп жұмыс істейді|Работает с психологической службой над профилактикой школьных трудностей|Works with the psychological service to prevent difficulties at school"
  ],
  not: [
    "Дәрі тағайындамайды және медициналық диагноз қоймайды|Не назначает лекарства и не ставит медицинские диагнозы|Does not prescribe medication or make medical diagnoses",
    "Бір тестке сүйеніп оқушы туралы кесімді шешім шығармайды|Не делает окончательных выводов об ученике по одному тесту|Does not make definitive judgments about a pupil from one test"
  ],
  dirs: [
    ["Мектеп психологиясы|Школьная психология|School psychology","Оқу ортасындағы бейімделу мен қарым-қатынас.|Адаптация и общение в учебной среде.|Adjustment and communication in educational settings.","жаңа сыныпқа бейімделу|адаптация в новом классе|settling into a new class"],
    ["Жас ерекшелігі психологиясы|Возрастная психология|Developmental psychology","Баланың оқу мен қарым-қатынас дағдыларының дамуы.|Развитие учебных и коммуникативных навыков ребёнка.|Development of learning and communication skills.","мектепке дайындық|готовность к школе|school readiness"],
    ["Инклюзивті білім беру|Инклюзивное образование|Inclusive education","Оқу ортасын оқушының қажеттілігіне бейімдеу.|Адаптация учебной среды к потребностям ученика.|Adapting learning environments to students’ needs.","қолдау жоспарын әзірлеу|подготовка плана поддержки|preparing a support plan"],
    ["Кәсіби бағдар|Профориентация|Career guidance","Қызығушылық пен оқу жолдарын салыстыру.|Сопоставление интересов и образовательных маршрутов.|Comparing interests and study pathways.","бейіндік пәндерді таңдау|выбор профильных предметов|choosing profile subjects"]
  ],
  skills: psychology.skills,
  grants: [[2024,99,90,394],[2025,98,84,366],[2026,96,87,446]],
  unis: [["Л.Н. Гумилев атындағы ЕҰУ|ЕНУ им. Л. Н. Гумилёва|L. N. Gumilyov Eurasian National University","6B01103","100","https://enu.enu.kz/ru/page/applicants/bachelor","https://enu.enu.kz/ru/page/applicants/bachelor","https://www.enu.kz/ru/page/applicants/tuition-fees"]],
  sources: psychology.sources.map(([url,label], i) => i === 2
    ? ["https://grantkz.com/b001/","GrantKZ — B001 грант қорытындысы|GrantKZ — результаты B001|GrantKZ — B001 grant summary"]
    : [url,label]).filter((_,i)=>i!==5),
};

export const psychologyProfiles = { B001: educationalPsychology, B041: psychology };

export const biologyGeographyGroups = [
  ['B001','education','SI', ['Педагогика және психология','Педагогика и психология','Pedagogy and Psychology']],
  ['B002','education','SA', ['Мектепке дейінгі оқыту және тәрбиелеу','Дошкольное обучение и воспитание','Early Childhood Education']],
  ['B003','education','SA', ['Бастауышта оқыту педагогикасы мен әдістемесі','Педагогика и методика начального обучения','Primary Education']],
  ['B019','education','SE', ['Әлеуметтік педагогтарды даярлау','Подготовка социальных педагогов','Social Pedagogy']],
  ['B020','education','SI', ['Арнайы педагогика','Специальная педагогика','Special Education']],
  ['B041','psychology','SI', ['Психология','Психология','Psychology']],
  ['B051','environment','IR', ['Қоршаған орта','Окружающая среда','Environment']],
  ['B079','environment','RI', ['Орман шаруашылығы','Лесное хозяйство','Forestry']],
  ['B090','psychology','SE', ['Әлеуметтік жұмыс','Социальная работа','Social Work']],
];

const local = (text) => tr(text.split('|'));
const list = (items) => '<ul>' + items.map(item => `<li>${local(item)}</li>`).join('') + '</ul>';
const link = (url, label) => `<a class="link" href="${url}">${label}</a>`;

export function psychologyCareerPage(code, returnTo) {
  const profile = psychologyProfiles[code];
  const education = code === 'B001';
  return `<div class="page-head"><h1>${local(profile.name)}</h1></div>
    <p><a class="btn ghost" href="${returnTo}">← ${local('Мамандықтар|Профессии|Careers')}</a></p>
    <section class="surface pad">
      <span class="tag">${code}</span> <span class="tag">${local('Биология + география|Биология + география|Biology + geography')}</span>
      <h2>${local('Бұл қандай мамандық?|Что это за специальность?|What is this field?')}</h2>
      ${profile.about.map(text => `<p>${local(text)}</p>`).join('')}
      <p><a class="link" href="#/specialties/biology-geography/${education ? 'B041' : 'B001'}">${local(education ? 'B041 · Психология|B041 · Психология|B041 · Psychology' : 'B001 · Педагогика және психология|B001 · Педагогика и психология|B001 · Pedagogy and Psychology')}</a></p>
    </section>
    <section class="surface pad">
      <h2>${local('Кім болады және қайда жұмыс істейді?|Кем и где можно работать?|What jobs can you do and where?')}</h2>
      <div class="career-groups">${profile.roles.map(([name,work,where]) => `<article class="career-group">
        <h3>${local(name)}</h3><p>${local(work)}</p><small>${local(where)}</small></article>`).join('')}</div>
    </section>
    <section class="surface pad"><h2>${local('Күнделікті жұмысы|Что делает специалист|Day-to-day work')}</h2>${list(profile.does)}
      <h3>${local('Кәсіби шекарасы|Профессиональные границы|Professional boundaries')}</h3>${list(profile.not)}</section>
    <section class="surface pad"><h2>${local('Ішкі бағыттар|Направления|Specialisations')}</h2>
      <dl class="career-facts">${profile.dirs.map(([name,summary,example]) => `<div><dt>${local(name)}</dt><dd>${local(summary)} <small>${local('Мысал|Пример|Example')} · ${local(example)}</small></dd></div>`).join('')}</dl></section>
    <section class="surface pad"><h2>${local('Қандай дағдылар керек?|Какие навыки нужны?|Skills')}</h2>
      <dl class="career-facts">${profile.skills.map(([name,,summary,practice]) => `<div><dt>${local(name)}</dt><dd>${local(summary)} ${local(practice)}</dd></div>`).join('')}</dl></section>
    <section class="surface pad"><h2>${local('Болашағы және айлық|Перспективы и зарплата|Outlook and pay')}</h2>
      <p>${local(education ? 'Білім беру ұйымдарындағы жұмысқа оқушымен, отбасымен және мұғаліммен бірлесіп әрекет ету дағдысы қажет.|В образовании важна способность работать с учеником, семьёй и учителями.|In education, working with learners, families and teachers is important.' : 'Психология білімі кеңес беруде, әлеуметтік қолдауда, ұйымдарда және зерттеуде қолданылады. Қажет мамандану жұмыс түріне байланысты.|Психология применяется в консультировании, социальной поддержке, организациях и исследованиях. Специализация зависит от работы.|Psychology is used in counselling, social support, organisations and research. The specialisation depends on the role.')}</p>
      <p>${local('Жалақы жұмыс орнына, өңірге және жүктемеге байланысты. Бағдар үшін Қазақстан бойынша барлық саладағы медианалық айлық 2026 жылғы III тоқсанда 332 259 ₸ болды. Өз қалаңдағы бос орындардың жалақысын салыстыр.|Оплата зависит от организации, региона и нагрузки. Для ориентира: медианная зарплата по всем отраслям Казахстана в III квартале 2026 года — 332 259 ₸. Сравни зарплаты в вакансиях своего города.|Pay depends on employer, region and workload. For context, the median across all sectors in Kazakhstan was ₸332,259 in Q3 2026. Compare vacancies in your city.')}</p>
      <p>${link('https://www.enbek.kz/', 'Enbek')}</p>
    </section>
    <section class="surface pad"><h2>${local('Грант, балл және квота|Гранты, баллы и квоты|Grants, scores and quotas')}</h2>
      <dl class="career-facts">${profile.grants.map(([year,general,rural,count]) => `<div><dt>${year}</dt><dd>
        ${local('Жалпы конкурс|Общий конкурс|General competition')} · ${general} ·
        ${local('Ауыл квотасы|Сельская квота|Rural quota')} · ${rural} ·
        ${local('Грант иегері|Обладателей гранта|Grant recipients')} · ${count}</dd></div>`).join('')}</dl>
      <p>${local('Өткен жылдардағы грант нәтижелері GrantKZ жиынтығынан алынды. «—» дерек жарияланбағанын білдіреді.|Результаты прошлых лет взяты из сводки GrantKZ. «—» означает, что показатель не опубликован.|Historic awards are from the GrantKZ summary. A dash means the figure has not been published.')}</p>
      <p>${local(education ? '2026 жылы педагогикалық бағытқа өтініш берудің мемлекеттік шегі 75 балл болды. ЖОО жоғары шек қоя алады. Арнаулы емтихан мен квота шартын қабылдау комиссиясынан нақтыла.|В 2026 году государственный порог для педагогических направлений составлял 75 баллов. Вуз может установить более высокий порог. Уточни специальный экзамен и квоты в приёмной комиссии.|In 2026 the national threshold for education was 75. Universities may set higher thresholds. Confirm the special exam and quotas with admissions.' : '2026 жылы B041 бойынша мемлекеттік шек ұлттық ЖОО-ға 65, басқа ЖОО-ға 50 балл болды. ЖОО жоғары шек қоя алады. Квотаның қолданылуын қабылдау комиссиясынан нақтыла.|В 2026 году порог для B041 составлял 65 в национальных вузах и 50 в остальных. Вуз может установить более высокий порог. Уточни применимость квоты в приёмной комиссии.|In 2026 the national threshold for B041 was 65 at national universities and 50 elsewhere. Universities may set higher thresholds. Confirm quota eligibility with admissions.')}</p>
    </section>
    <section class="surface pad"><h2>${local('Қайда оқуға болады?|Где учиться?|Where can you study?')}</h2>
      <dl class="career-facts">${profile.unis.map(([name,id,score,program,admissions,fees,price]) => `<div><dt>${local(name)} · ${id}</dt>
        <dd>${link(program,local('Бағдарлама|Программа|Programme'))}
        ${score ? ' · '+link(admissions,local('2026 жылғы қабылдау шегі|Порог приёма 2026|2026 admission threshold')+' '+score) : ''}
        ${fees ? ' · '+link(fees,local('Оқу ақысы|Стоимость обучения|Tuition')+(price ? ' · '+price+' ₸' : '')) : ''}</dd></div>`).join('')}</dl>
      <p>${local('Оқу ақысы көрсетілсе, ол бір оқу жылына есептелген. Қос диплом мүмкіндігін және бағдарламаға қабылдау шартын ЖОО-дан нақтыла.|Если указана сумма, она приведена за учебный год. Возможность двойного диплома и условия приёма уточняй в вузе.|Where shown, tuition is per academic year. Confirm admission requirements and any dual-degree options with the university.')}</p>
    </section>
    <section class="surface pad"><h2>${local('Дереккөздер|Источники|Sources')}</h2>
      <ul>${profile.sources.map(([url,label]) => `<li>${link(url,local(label))}</li>`).join('')}</ul>
    </section>`;
}
