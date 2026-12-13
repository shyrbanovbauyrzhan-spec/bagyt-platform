const careerProfiles = {
  'Software developer': {
    roles: [
      ['Веб интерфейсін әзірлеуші · өнім командасы','Frontend-разработчик · продуктовая команда','Frontend developer · product team'],
      ['Серверлік әзірлеуші · банк немесе IT-компания','Backend-разработчик · банк или IT-компания','Backend developer · bank or tech company'],
      ['Мобильді әзірлеуші · қолданба студиясы','Мобильный разработчик · студия приложений','Mobile developer · app studio'],
      ['Тесті автоматтандыру инженері · өнім және QA командасы','Инженер по автоматизации тестирования · команда продукта и QA','Test automation engineer · product and QA team'],
      ['Деректер инженері · деректерді өңдеу командасы','Инженер данных · команда обработки данных','Data engineer · data platform team'],
      ['Платформа инженері · бұлттық инфрақұрылым командасы','Инженер платформы · команда облачной инфраструктуры','Platform engineer · cloud infrastructure team'],
    ],
    skills: ['Алгоритмдер, кодты тексеру, дерекқор, қате іздеу, командалық құжаттама.','Алгоритмы, чтение кода, базы данных, отладка и документация для команды.','Algorithms, code review, databases, debugging and team documentation.'],
    day: ['Талапты нақтылайды, өзгерісті шағын бөлікке бөледі, код пен тест жазады, басқа маманмен бірге тексереді.','Уточняет требование, делит изменение на части, пишет код и тесты, обсуждает решение на ревью.','Clarifies requirements, breaks a change into pieces, writes code and tests, and reviews the solution with a teammate.'],
    growth: ['Шағын функциялардан жүйе бөлігін жобалауға, кейін техникалық жетекшілікке өтуге болады.','От небольших функций можно перейти к проектированию части системы и техническому руководству.','Progress from small features to designing part of a system and eventually technical leadership.'],
    programs: [['Astana IT University · Computer Science','https://astanait.edu.kz/ru/school-of-ai-and-data-science']],
  },
  'Data analyst': {
    roles: [
      ['Өнім талдаушысы · цифрлық сервис','Продуктовый аналитик · цифровой сервис','Product analyst · digital service'],
      ['BI-талдаушы · компанияның талдау бөлімі','BI-аналитик · отдел аналитики компании','BI analyst · business analytics team'],
      ['Маркетинг талдаушысы · жарнама командасы','Маркетинговый аналитик · рекламная команда','Marketing analyst · advertising team'],
      ['Тәуекел талдаушысы · банк немесе сақтандыру','Аналитик рисков · банк или страховая компания','Risk analyst · bank or insurer'],
      ['Операциялық талдаушы · қойма немесе логистика','Операционный аналитик · склад или логистика','Operations analyst · warehouse or logistics'],
      ['Зерттеу талдаушысы · зерттеу орталығы','Аналитик-исследователь · исследовательский центр','Research analyst · research center'],
    ],
    skills: ['Кестелер, SQL, бастапқы статистика, визуализация және дерек сапасын тексеру.','Таблицы, SQL, базовая статистика, визуализация и проверка качества данных.','Spreadsheets, SQL, basic statistics, visualization and data quality checks.'],
    day: ['Сұрақты нақтылайды, деректі жинайды, қате жазбаларды тексереді, нәтижені диаграммамен түсіндіреді.','Уточняет вопрос, собирает данные, проверяет ошибки и объясняет результат на графике.','Clarifies the question, gathers data, checks errors and explains the result with a chart.'],
    growth: ['Бір есепті жүргізуден тәжірибелерді талдауға, күрделі өнімнің деректеріне жауап беруге өсуге болады.','Можно перейти от отчётов к анализу экспериментов и работе с данными целого продукта.','Progress from routine reports to experiment analysis and ownership of a product’s data.'],
    programs: [['Astana IT University · 6B06103 Big Data Analysis','https://astanait.edu.kz/ru/BigDataAnalysis-bachelor']],
  },
  'Psychologist': {
    roles: [
      ['Мектеп психологы · білім беру ұйымы','Школьный психолог · образовательная организация','School psychologist · education provider'],
      ['Ұйым психологы · кадр немесе персоналды дамыту бөлімі','Организационный психолог · отдел развития персонала','Organizational psychologist · people development team'],
      ['Кеңес беру психологы · психологиялық орталық','Психолог-консультант · психологический центр','Counseling psychologist · counseling center'],
      ['Психология зерттеушісі · университет','Исследователь психологии · университет','Psychology researcher · university'],
      ['Пайдаланушы зерттеушісі · цифрлық өнім командасы','Исследователь пользователей · команда цифрового продукта','User researcher · digital product team'],
      ['Қоғамдық жоба маманы · қолдау орталығы','Специалист социальных проектов · центр поддержки','Social project specialist · community support center'],
    ],
    skills: ['Мұқият тыңдау, сұхбат, зерттеу әдісі, жазбаларды қорғау, кәсіби этика.','Активное слушание, интервью, методы исследования, конфиденциальность и профессиональная этика.','Active listening, interviewing, research methods, confidentiality and professional ethics.'],
    day: ['Сұранысты нақтылайды, әңгіме не зерттеу жүргізеді, қорытындыны түсіндіреді. Міндеті жұмыс орнына және біліктілігіне тәуелді.','Уточняет запрос, проводит беседу или исследование, объясняет выводы. Обязанности зависят от места работы и квалификации.','Clarifies a request, conducts interviews or research, and explains findings. Duties depend on the setting and qualifications.'],
    growth: ['Мектеп, ұйым немесе зерттеу бағытын таңдап, тиісті қосымша даярлық пен супервизия арқылы тереңдеуге болады.','Можно углубиться в школьную, организационную или исследовательскую работу через дополнительную подготовку и супервизию.','Specialize in education, organizational work or research through further training and supervision.'],
    programs: [['ҚазҰУ · 6B03107', 'https://welcome.kaznu.kz/ru/education_programs/bachelor']],
  },
  'Engineer': {
    roles: [
      ['Жобалаушы инженер · жобалау бюросы','Инженер-проектировщик · проектное бюро','Design engineer · engineering consultancy'],
      ['Өндіріс инженері · зауыт','Производственный инженер · завод','Manufacturing engineer · factory'],
      ['Сапа инженері · сынақ зертханасы','Инженер по качеству · испытательная лаборатория','Quality engineer · testing laboratory'],
      ['Автоматтандыру инженері · өндірістік кәсіпорын','Инженер по автоматизации · промышленное предприятие','Automation engineer · industrial company'],
      ['Инженер-механик · жабдық қызметі','Инженер-механик · служба оборудования','Mechanical engineer · equipment team'],
      ['Іске қосу инженері · құрылыс немесе өндіріс нысаны','Инженер по пусконаладке · строительный или производственный объект','Commissioning engineer · construction or production site'],
    ],
    skills: ['Математика, физика, сызбаны оқу, өлшеу, қауіпсіздік және техникалық есеп.','Математика, физика, чтение чертежей, измерения, безопасность и техническая документация.','Mathematics, physics, drawings, measurement, safety and technical documentation.'],
    day: ['Есепті тексереді, құрылғының өлшемін салыстырады, сынақ нәтижесін тіркейді және өзгерісті ұсынады.','Проверяет расчёт, сравнивает измерения, фиксирует результаты испытаний и предлагает изменения.','Checks calculations and measurements, records test results and proposes improvements.'],
    growth: ['Жабдықтың бір торабынан жүйе жобасына немесе өндіріс сапасын басқаруға өсуге болады.','От работы над одним узлом можно перейти к проектированию системы или управлению качеством производства.','Progress from individual components to system design or manufacturing quality oversight.'],
    wage:702000,
    programs: [['Satbayev University · B062', 'https://satbayev.university/ru/specialties/elektronika-i-elektrotekhnika-energetika-2']],
  },
  'Automation engineer': {
    roles: [
      ['PLC бағдарламалаушы · өндірістік автоматтандыру командасы','Программист ПЛК · команда автоматизации производства','PLC programmer · industrial automation team'],
      ['SCADA инженері · диспетчерлік жүйелер','Инженер SCADA · диспетчерские системы','SCADA engineer · operations control systems'],
      ['КИП және автоматика инженері · өндірістік кәсіпорын','Инженер КИПиА · промышленное предприятие','Instrumentation and control engineer · industrial plant'],
      ['Робот жүйелері инженері · роботтандырылған өндіріс','Инженер роботизированных систем · роботизированное производство','Robotics systems engineer · manufacturing facility'],
      ['Іске қосу инженері · жүйелік интегратор','Инженер по пусконаладке · системный интегратор','Commissioning engineer · systems integrator'],
      ['Басқару жүйелерін жобалаушы · жобалау бюросы','Проектировщик систем управления · проектное бюро','Control systems designer · engineering consultancy'],
    ],
    skills: ['Басқару логикасы, датчиктер, электр сызбалары, сынақ хаттамалары және қауіпсіздік.','Логика управления, датчики, электрические схемы, протоколы испытаний и безопасность.','Control logic, sensors, electrical drawings, testing procedures and safety.'],
    day: ['Датчиктің көрсеткішін тексереді, басқару логикасын баптайды және жабдықты қауіпсіз режимде сынайды.','Проверяет сигналы датчиков, настраивает логику и испытывает оборудование в безопасном режиме.','Checks sensor inputs, tunes control logic and tests equipment in a safe mode.'],
    growth: ['Бір өндірістік желіден бірнеше жүйені біріктіру мен жобаны басқаруға өсуге болады.','От одной линии можно перейти к интеграции нескольких систем и руководству проектом.','Progress from one production line to integrating several systems and leading projects.'],
    programs: [['Satbayev University · B063','https://satbayev.university/ru/specialties/avtomatizatsiya-i-robotizatsiya']],
  },
  'Pharmacist': {
    roles: [
      ['Дәріхана фармацевті · бөлшек дәріхана','Фармацевт · розничная аптека','Community pharmacist · retail pharmacy'],
      ['Аурухана дәріханасының маманы · медициналық ұйым','Специалист больничной аптеки · медицинская организация','Hospital pharmacy specialist · healthcare organization'],
      ['Сақтау және логистика маманы · дәрі қоймасы','Специалист хранения и логистики · фармсклад','Pharmacy logistics specialist · distribution center'],
      ['Сапа маманы · фармацевтика өндірісі','Специалист по качеству · фармацевтическое производство','Quality specialist · pharmaceutical manufacturing'],
      ['Тіркеу маманы · фармацевтика компаниясы','Специалист по регистрации · фармацевтическая компания','Regulatory affairs specialist · pharmaceutical company'],
      ['Фармакологиялық қадағалау маманы · дәрілік қауіпсіздік командасы','Специалист по фармаконадзору · команда лекарственной безопасности','Pharmacovigilance specialist · drug safety team'],
    ],
    skills: ['Химия, дәрілік өнімдер туралы мәлімет, құжаттаманың дәлдігі, сақтау тәртібі және түсіндіру.','Химия, информация о препаратах, точная документация, условия хранения и умение объяснять.','Chemistry, drug information, accurate records, storage requirements and communication.'],
    day: ['Мәліметті нұсқаулықтан тексереді, өнімнің сапасы мен сақталуын бақылайды, өз құзыреті аясында кеңес береді.','Сверяет сведения с инструкцией, проверяет хранение и качество, объясняет применение в рамках своей квалификации.','Checks information against product instructions, reviews storage and quality, and advises within their qualifications.'],
    growth: ['Тәжірибеден кейін сақтау сапасына, өндіріс пен тіркеу бағытына немесе дәріхана жұмысын үйлестіруге ауысуға болады.','С опытом можно перейти в управление качеством, производство, регистрацию или координацию работы аптеки.','With experience, move into quality, manufacturing, regulatory work or pharmacy coordination.'],
    wage:347700,
  },
  'Power engineer': { wage:615100,programs:[['Satbayev University · B062','https://satbayev.university/ru/specialties/elektronika-i-elektrotekhnika-energetika-2']] },
};

const occupationalWageSource = 'https://stat.gov.kz/ru/news/pokazateli-zarabotnoy-platy-rabotnikov-po-professiyam-i-dolzhnostyam-v-respublike-kazakhstan/';
const occupationalWageTable = 'https://stat.gov.kz/ru/industries/labor-and-income/stat-wags/spreadsheets/?name=352980&year=2026';

function careerProfileMarkup(career) {
  const profile = careerProfiles[career.names[2]] ?? {};
  const number = new Intl.NumberFormat(['kk-KZ','ru-KZ','en-KZ'][L]);
  const info = Object.entries({
    day:t('Күнделікті міндеттер','Что делает в течение дня','Day-to-day responsibilities'),
    skills:t('Қандай дағдылар керек','Какие навыки нужны','Skills to build'),
    growth:t('Мансапта өсу','Карьерный рост','Career progression'),
  }).filter(([key]) => profile[key]).map(([key,title]) =>
    `<h3>${title}</h3><p>${esc(profile[key][L])}</p>`).join('');
  return `${profile.roles ? `<section class="card admission-intro">
    <h2>${t('Кім болып және қайда жұмыс істеуге болады','Кем можно работать и где','Roles and places to work')}</h2>
    <ul>${profile.roles.map(role => `<li>${esc(role[L])}</li>`).join('')}</ul>${info}</section>` : ''}
    ${profile.programs ? `<section class="card admission-intro">
      <h2>${t('Нақты оқу бағдарламалары','Конкретные программы вузов','Example university degrees')}</h2>
      <ul>${profile.programs.map(([name,url])=>`<li>${admissionsLink(url,name)}</li>`).join('')}</ul></section>` : ''}
    <section class="card admission-intro"><h2>${t('Жалақы және жұмыс','Зарплата и трудоустройство','Pay and employment')}</h2>
    ${profile.wage ? `<p><strong>${number.format(profile.wage)} ₸</strong> · ${t(
      'Қазақстандағы осы кәсіптің орташа есептелген айлық жалақысы · 2026 жылғы сәуір',
      'Средняя начисленная зарплата по этой профессии в Казахстане · апрель 2026',
      'Average gross monthly pay for this occupation in Kazakhstan · April 2026')}. ${admissionsLink(occupationalWageSource,t(
      'Ұлттық статистика бюросы','Бюро национальной статистики','Bureau of National Statistics'))}</p>` : `<p>${admissionsLink(
      occupationalWageTable,t('ҰСБ · Кәсіптер бойынша еңбек ақы кестесі','БНС · Зарплаты по профессиям','BNS · Pay tables by occupation'))}</p>`}
    <p>${admissionsLink('https://www.enbek.kz/',t('Enbek.kz · Қала бойынша бос орындар','Enbek.kz · Вакансии по городам','Enbek.kz · Vacancies by city'))}</p></section>`;
}
