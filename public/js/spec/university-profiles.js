// Selected details from institutional admissions pages. Years apply only to the stated metric.
export const universityProfiles = {
  '007': {
    paid: { source: 'https://abiturient.abaiuniversity.edu.kz/uploads/minimum%20scores.pdf', groups: {
      B001: 80, B002: 80, B003: 80, B008: 80, B009: 80, B041: 70, B046: 65, B050: 70, B055: 70, B057: 70,
    } },
    title: ['Абай атындағы Қазақ ұлттық педагогикалық университеті','Казахский национальный педагогический университет имени Абая','Abai Kazakh National Pedagogical University'],
    address: ['Алматы, Достық даңғылы, 13','Алматы, проспект Достык, 13','13 Dostyk Avenue, Almaty'],
    phone: '+7 727 390 60 04',
    contact: 'https://abaiuniversity.edu.kz/kz/2569/page',
    programs: 'https://abaiuniversity.edu.kz/programs',
    study: [
      ['Педагогика және психология','Педагогика и психология','Pedagogy and psychology'],
      ['Мектепке дейінгі және бастауыш білім','Дошкольное и начальное образование','Early years and primary education'],
      ['Пән мұғалімдерін даярлау','Подготовка учителей-предметников','Subject teacher education'],
    ],
    note: ['Педагогикалық бағытты таңдасаң, бағдарлама тобын тексеріп, арнаулы емтихан тәртібін қабылдау комиссиясынан нақтыла.','Для педагогических направлений проверь группу программ и правила специального экзамена.','For teacher education, check the programme group and special exam requirements.'],
    noteSource: 'https://abaiuniversity.edu.kz/ped-test',
  },
  '027': {
    title: ['Әл-Фараби атындағы Қазақ ұлттық университеті','Казахский национальный университет имени аль-Фараби','Al-Farabi Kazakh National University'],
    address: ['Алматы, әл-Фараби даңғылы, 71','Алматы, проспект аль-Фараби, 71','71 Al-Farabi Avenue, Almaty'],
    phone: '+7 727 377 33 30', email: 'welcome@kaznu.kz',
    contact: 'https://welcome.kaznu.kz/kz/19389/page',
    programs: 'https://welcome.kaznu.kz/kz/',
    intake: { year: '2026–2027', total: 6236, source: 'https://www.farabi.university/news/106498?lang=kz' },
    intakeHistory: [{ year: '2025–2026', total: 6625, scope: 'firstYear', source: 'https://farabi.university/news/100280?lang=kz' }],
    paid: {
      year: '2026–2027',
      source: 'https://welcome.kaznu.kz/media/admissions/bachelor/editor/2026-2027-porog-bally_3yzxkra_m4T9Eg9.pdf',
      groups: { B001: 75, B005: 75, B013: 75, B015: 75, B016: 80, B017: 80, B018: 100, B019: 75, B029: 80, B031: 80, B032: 70, B033: 70, B034: 70, B035: 80, B036: 80, B037: 80, B038: 70, B039: 70, B040: 70, B041: 70, B042: 80, B043: 70, B044: 70, B045: 70, B046: 70, B047: 70, B049: 75, B050: 70, B051: 70, B052: 70, B053: 80, B054: 70, B055: 95, B056: 70, B057: 90, B058: 95, B059: 70, B060: 70, B061: 70, B062: 70, B063: 70, B067: 70, B068: 75, B071: 75, B072: 75, B073: 75, B074: 70, B075: 70, B076: 70, B080: 70, B084: 75, B085: 80, B089: 75, B090: 70, B091: 75, B093: 75, B094: 70, B095: 70, B096: 70, B098: 75, B134: 70, B135: 70, B140: 70, B141: 70, B142: 80, B157: 90, B158: 90, B162: 70, B234: 70, BM086: 110, BM087: 90 },
    },
    study: [
      ['Биология және биотехнология','Биология и биотехнология','Biology and biotechnology'],
      ['Филология','Филология','Philology'],
      ['Журналистика және медиа','Журналистика и медиа','Journalism and media'],
    ],
    studySource: 'https://www.farabi.university/news/106498?lang=kz',
    photo: {
      path: './media/universities/kaznu.webp',
      creator: 'Sherhan Farabi',
      source: 'https://commons.wikimedia.org/wiki/File:Әл-Фараби_атындағы_Қазақ_Ұлттық_университеті.jpg',
    },
  },
  '522': {
    paid: { year: '2026–2027', source: 'https://astanait.edu.kz/kz/how-to-apply', groups: {
      B042: 70, B044: 70, B049: 75, B057: 70, B058: 70, B059: 70, B062: 70, B063: 70,
    } },
    address: ['Астана, Мәңгілік Ел даңғылы, 55/1, EXPO, C1 блогы','Астана, проспект Мәңгілік Ел, 55/1, EXPO, блок C1','55/1 Mangilik El Avenue, EXPO Block C1, Astana'],
    phone: '+7 7172 64 57 10', email: 'admission@astanait.edu.kz',
    contact: 'https://astanait.edu.kz/kz/contacts',
    programs: 'https://astanait.edu.kz/kz/bachelor',
    study: [
      ['Компьютерлік ғылым және деректерді талдау','Компьютерные науки и анализ данных','Computer science and data analysis'],
      ['Киберқауіпсіздік','Кибербезопасность','Cybersecurity'],
      ['Электрондық инженерия және өнеркәсіптік IoT','Электронная инженерия и промышленный IoT','Electronic engineering and industrial IoT'],
    ],
    note: ['Қабылдау талаптарынан ҰБТ-мен қатар AITU Excellence Test (AET) шарттарын да қара.','В правилах приёма наряду с ЕНТ проверь условия AITU Excellence Test (AET).','Check the AITU Excellence Test (AET) requirements alongside the UNT.'],
    noteSource: 'https://astanait.edu.kz/kz/how-to-apply',
  },
  '013': {
    intakeHistory: [{ year: '2025–2026', total: 7000, approximate: true, scope: 'all', source: 'https://enu.kz/kz/news/7662' }],
    address: ['Астана, Сәтбаев көшесі, 2','Астана, улица Сатпаева, 2','2 Satpayev Street, Astana'],
    phone: '+7 7172 70 94 50',
    contact: 'https://enu.kz/kz/page/applicants/contacts-of-the-admission-committee',
    programs: 'https://enu.enu.kz/ru/page/applicants/bachelor',
    study: [
      ['Халықаралық қатынастар және өңіртану','Международные отношения и регионоведение','International relations and regional studies'],
      ['Цифрлық медиа және спорт журналистикасы','Цифровые медиа и спортивная журналистика','Digital media and sports journalism'],
      ['Биотехнология және биоинформатика','Биотехнология и биоинформатика','Biotechnology and bioinformatics'],
    ],
    note: ['Медиа қызықтырса, бағдарламалар тізімінен журналистика мен цифрлық медианы салыстыр. Қабылдауға шығармашылық емтихан қарастырылған.','Если интересует медиа, сравни журналистику и цифровые медиа. При поступлении предусмотрен творческий экзамен.','If you are interested in media, compare journalism and digital media. Admission involves a creative examination.'],
    noteSource: 'https://enu.enu.kz/ru/page/applicants/bachelor',
  },
  '024': {
    address: ['Алматы, Абай даңғылы, 8','Алматы, проспект Абая, 8','8 Abay Avenue, Almaty'],
    phone: '+7 747 264 08 54', email: 'info@kaznaru.edu.kz',
    contact: 'https://kaznaru.edu.kz/ru/contacts',
    programs: 'https://www.kaznaru.edu.kz/ru/op',
    study: [
      ['Агрономия, топырақтану және агрохимия','Агрономия, почвоведение и агрохимия','Agronomy, soil science and agrochemistry'],
      ['Ветеринария және зооинженерия','Ветеринария и зооинженерия','Veterinary studies and animal science'],
      ['Аграрлық техника және энергетика','Аграрная техника и энергетика','Agricultural machinery and energy'],
    ],
  },
  '026': {
    address: ['Алматы, Бөгенбай батыр көшесі, 151','Алматы, улица Богенбай батыра, 151','151 Bogenbay Batyr Street, Almaty'],
    phone: '+7 727 338 70 27',
    contact: 'https://kaznmu.edu.kz/Түсушілерге/бакалавриат/',
    programs: 'https://do.kaznmu.edu.kz/bilim-beru-ba-darlamalary/kk-bakalavriat/',
    study: [
      ['Медицина, педиатрия және стоматология','Медицина, педиатрия и стоматология','Medicine, paediatrics and dentistry'],
      ['Фармация және фармацевтикалық өндіріс','Фармация и фармацевтическое производство','Pharmacy and pharmaceutical manufacturing'],
      ['Қоғамдық денсаулық және мейіргер ісі','Общественное здоровье и сестринское дело','Public health and nursing'],
    ],
    note: ['Фармация мен фармацевтикалық өндіріс технологиясын бөлек қара. Екіншісі дәріні өндіру үдерісін ұйымдастыруға көбірек бағытталған.','Сравни фармацию и технологию фармацевтического производства. Вторая программа больше связана с организацией выпуска лекарств.','Compare pharmacy and pharmaceutical manufacturing technology. The latter focuses more on organising medicine production.'],
    noteSource: 'https://do.kaznmu.edu.kz/bilim-beru-ba-darlamalary/kk-bakalavriat/',
  },
  '029': {
    address: ['Алматы, Сәтбаев көшесі, 22А','Алматы, улица Сатпаева, 22А','22A Satpayev Street, Almaty'],
    phone: '+7 700 219 47 29',
    contact: 'https://satbayev.university/kk/contacts',
    programs: 'https://satbayev.university/kk/undergraduate',
    study: [
      ['Геология және пайдалы қазбаларды барлау','Геология и разведка полезных ископаемых','Geology and mineral exploration'],
      ['Тау-кен ісі және металлургия','Горное дело и металлургия','Mining and metallurgy'],
      ['Автоматтандыру және инженерлік жүйелер','Автоматизация и инженерные системы','Automation and engineering systems'],
    ],
    note: ['Алматы мен Астанада ұсынылатын бағдарламалар әртүрлі болуы мүмкін. Өтініш берерде бағдарламаң қай қалада ашылғанын нақтыла.','Перечень программ может различаться в Алматы и Астане. Перед подачей заявки проверь город обучения по выбранной программе.','Programmes can differ between Almaty and Astana. Confirm your programme’s location before applying.'],
    noteSource: 'https://satbayev.university/kk/undergraduate',
  },
  '045': {
    intakeHistory: [{ year: '2026–2027', total: 5876, scope: 'all', source: 'https://auezov.edu.kz/news/15176' }],
    address: ['Шымкент, Тәуке хан даңғылы, 5','Шымкент, проспект Тауке хана, 5','5 Tauke Khan Avenue, Shymkent'],
    phone: '+7 7252 21 01 41',
    contact: 'https://auezov.edu.kz/kaz/contacts.html',
    programs: 'https://auezov.edu.kz/kaz/study-bachelor.html',
    study: [
      ['Химиялық инженерия және биотехнология','Химическая инженерия и биотехнология','Chemical engineering and biotechnology'],
      ['Тоқыма және тағам инженериясы','Текстильная и пищевая инженерия','Textile and food engineering'],
      ['Сәулет, құрылыс және көлік','Архитектура, строительство и транспорт','Architecture, construction and transport'],
    ],
    studySource: 'https://auezov.edu.kz/kaz/contacts.html',
  },
  '421': {
    address: ['Алматы, Төле би көшесі, 59','Алматы, улица Толе би, 59','59 Tole Bi Street, Almaty'],
    phone: '+7 727 357 42 42', email: 'admission@kbtu.kz',
    contact: 'https://kbtu.edu.kz/kz/khbtu-khabyldau-komyssyiasy',
    programs: 'https://kbtu.edu.kz/ru/priemnaya-komissiya-bakalavriat',
    study: [
      ['Ақпараттық технологиялар','Информационные технологии','Information technology'],
      ['Энергетика және мұнай-газ инженериясы','Энергетика и нефтегазовая инженерия','Energy and petroleum engineering'],
      ['Бизнес және қаржы','Бизнес и финансы','Business and finance'],
    ],
    note: ['2026–2027 оқу ақысының кестесі қабылдау бетінде жарияланған. Төлемді жоспарлағанда бағдарлама ақысы мен студенттік жарнаны бірге қара.','Тарифы на 2026–2027 год опубликованы на странице приёма. При планировании расходов учитывай стоимость программы и студенческий взнос.','The admissions page lists 2026–2027 tuition. Budget for both programme fees and the student contribution.'],
    noteSource: 'https://kbtu.edu.kz/kz/khbtu-khabyldau-komyssyiasy',
  },
  '001': {
    address: ['Астана, Абай көшесі, 47','Астана, улица Абая, 47','47 Abay Street, Astana'],
    phone: '+7 7172 53 95 12',
    contact: 'https://amu.edu.kz/ru/infocenter/news/15237/',
    programs: 'https://amu.edu.kz/postupayushchim/abiturientam/statistika-priema-dokumentov-na-konkurs-po-platnomu-obucheniyu-na-2025-2026-uchebnyy-god/',
    study: [
      ['Клиникалық бағыттар — медицина, стоматология және педиатрия','Клинические направления — медицина, стоматология и педиатрия','Clinical tracks in medicine, dentistry and paediatrics'],
      ['Фармация — негізгі және қос дипломды бағдарлама','Pharmacy — standard and dual-degree programmes','Pharmacy through standard and dual-degree programmes'],
      ['Мейіргер ісі және аурулардың алдын алу','Сестринское дело и профилактическая медицина','Nursing and preventive medicine'],
    ],
    paid: { year: '2026–2027', groups: { B084: 70, B085: 70, BM086: 90, BM087: 100, BM088: 70, BM089: 70 } },
  },
  '021': {
    address: ['Алматы, Жандосов көшесі, 55','Алматы, улица Жандосова, 55','55 Zhandosov Street, Almaty'],
    contact: 'https://narxoz.edu.kz/Contacts',
    programs: 'https://narxoz.edu.kz/education/bachelor',
    study: [
      ['Бизнес мектебінде қаржы мен экономиканы салыстыра аласың','В бизнес-школе можно сравнить финансы и экономику','The business school offers both finance and economics'],
      ['Құқық пен мемлекеттік басқару жеке мектепте оқытылады','Право и государственное управление преподают в отдельной школе','Law and public administration have a dedicated school'],
      ['Цифрлық технологиялар бойынша IT бағдарламаларын қара','IT-программы собраны в школе цифровых технологий','Explore IT programmes in the digital technology school'],
    ],
  },
  '036': {
    address: ['Қостанай, Тәуелсіздік көшесі, 118','Костанай, улица Тауелсиздик, 118','118 Tauelsizdik Street, Kostanay'],
    phone: '+7 7142 54 28 49',
    contact: 'https://www.ksu.edu.kz/kz/enrollee/',
    programs: 'https://www.ksu.edu.kz/kz/enrollee/profilnye-predmety-ent/',
    study: [
      ['Пән мұғалімдерін дайындау және педагогика','Подготовка учителей-предметников и педагогика','Subject teacher training and pedagogy'],
      ['Агрономия мен ветеринария — ауыл шаруашылығындағы екі бөлек оқу жолы','Агрономия и ветеринария — разные направления в сельском хозяйстве','Agronomy and veterinary medicine are separate agricultural pathways'],
    ],
    paid: { year: '2026–2027', source: 'https://ksu.edu.kz/kz/rectors-blog/rules/ped-test/?p=10', groups: { B049: 75 } },
  },
  '037': {
    address: ['Түркістан, Бекзат Саттарханов даңғылы, 29','Туркестан, проспект Бекзата Саттарханова, 29','29 Bekzat Sattarkhanov Avenue, Turkistan'],
    contact: 'https://talapker.ayu.edu.kz/?lang=kk',
    programs: 'https://talapker.ayu.edu.kz/?lang=kk',
    study: [
      ['Медицинада клиникалық тәжірибеге көңіл бөлінеді','В медицинской подготовке уделяют внимание клинической практике','Clinical practice is part of medical training'],
      ['Мұғалім даярлау бағдарламаларын пән бойынша салыстыруға болады','Программы подготовки учителей можно сравнить по предмету','Teacher-training programmes can be compared by subject'],
    ],
    studySource: 'https://ayu.edu.kz/birimler/kz/4-tip-fakultesi/hakkimizda',
    intakeHistory: [{ year: '2025–2026', total: 2500, approximate: true, scope: 'firstYear', source: 'https://ayu.edu.kz/ru/haberler/764' }],
  },
  '302': {
    address: ['Қаскелең, Абылай хан көшесі, 1/1','Каскелен, улица Абылай хана, 1/1','1/1 Abylai Khan Street, Kaskelen'],
    phone: '+7 727 307 95 65', email: 'info@sdu.edu.kz',
    contact: 'https://sdu.edu.kz/en/contact-us-4/',
    programs: 'https://sdu.edu.kz/akparattyk-zhueler/',
    study: [
      ['Ақпараттық жүйелерде деректермен жұмыс пен бизнеске арналған бағдарламалар әзірлеу','В информационных системах изучают работу с данными и разработку для бизнеса','Information systems combines data and software for businesses'],
      ['Менеджментте операцияларды ұйымдастыру және команда басқару','В менеджменте изучают организацию операций и управление командами','Management covers operations and leading teams'],
    ],
    paid: { groups: {
      B044: { score: 60, title: ['Менеджмент','Менеджмент','Management'], source: 'https://sdu.edu.kz/aleumettik-gylymdar-business-zhane-kukyk-mektebi/bachelor-bslawkz/management-bakalavriat-kz/' },
      B057: { score: 50, title: ['Ақпараттық жүйелер','Информационные системы','Information systems'], source: 'https://sdu.edu.kz/akparattyk-zhueler/' },
    } },
  },
  '034': {
    address: ['Қызылорда, Назарбаев даңғылы, 15, №5 оқу ғимараты','Кызылорда, проспект Назарбаева, 15, учебный корпус №5','Building 5, 15 Nazarbayev Avenue, Kyzylorda'],
    phone: '+7 7242 71 07 45',
    contact: 'https://korkyt.edu.kz/article/2704',
    programs: 'https://korkyt.edu.kz/departments/8',
    study: [
      ['Биология, география және химия бойынша пән мұғалімдерін даярлау','Подготовка учителей биологии, географии и химии','Teacher education in biology, geography and chemistry'],
      ['Педагогикалық бағытқа түсу үшін арнаулы емтихан өткізіледі','На педагогических направлениях проводится специальный вступительный экзамен','Teacher education requires a special entrance exam'],
    ],
    note: ['Экономика мен басқаруға қызықсаң, университеттің сол бағытқа арналған бағдарламаларын бөлек салыстыр.','Если интересуют экономика и управление, сравни программы этого направления отдельно.','If you are interested in economics and management, compare the programmes in that department.'],
    noteSource: 'https://korkyt.edu.kz/departments/1',
    intakeHistory: [{ year: '2025–2026', total: 4252, scope: 'all', source: 'https://korkyt.edu.kz/ru/article/2053' }],
  },
  '002': {
    phone: '+7 7172 31 75 56',
    contact: 'https://kazatu.edu.kz/ru/pages/abiturientu/kontaktnye-dannye',
    programs: 'https://kazatu.edu.kz/ru/edu-program/agronomia',
    study: [
      ['Агрономияда дақыл өсіру мен шаруашылықтағы өндіріс тәсілдері оқытылады','В агрономии изучают выращивание культур и технологии сельхозпроизводства','Agronomy covers crop production and farm production methods'],
      ['Тағам өндірісін инженерлік бағытта оқуға болады','Для пищевых производств есть отдельное инженерное направление','Food production has its own engineering track'],
    ],
    note: ['ҰБТ шектерін бағдарлама тобы бойынша ресми тізімнен қара.','Сверь порог ЕНТ по группе с официальным перечнем.','Check the official UNT threshold list for your programme group.'],
    noteSource: 'https://kazatu.edu.kz/files/docs/kaz-porogovye-bally-nasego-vuza-na-2026-god-a5e0dcfc6c264cd0a558507d20074689.pdf',
  },
  '005': {
    email: 'admissions@zhubanov.edu.kz',
    contact: 'https://zhubanov.edu.kz/kk/campus_hw/category/21/',
    programs: 'https://zhubanov.edu.kz/kk/campus_hw/category/11/',
    study: [
      ['Ақтөбедегі Heriot-Watt кампусында инженерлік және цифрлық бағыттарды қарауға болады','В кампусе Heriot-Watt в Актобе есть инженерные и цифровые направления','The Heriot-Watt campus in Aktobe offers engineering and digital study options'],
      ['Негізгі университетте жаратылыстану пәндерінің мұғалімдерін және тау-кен ісі мамандарын даярлайды','Основной университет готовит учителей естественных наук и специалистов горного дела','The main university prepares science teachers and mining specialists'],
    ],
    note: ['Heriot-Watt кампусы үшін қабылдау талаптары бөлек берілген.','Для кампуса Heriot-Watt действуют отдельные требования.','The Heriot-Watt campus has separate entry requirements.'],
    noteSource: 'https://zhubanov.edu.kz/kk/campus_hw/category/11/',
    paid: { year: '2026–2027', source: 'https://zhubanov.edu.kz/media/uploads/sagyn_a/2026/11/23/2026-4.pdf', groups: {"B005":100,"B009":85,"B010":85,"B012":80,"B013":80,"B014":80,"B015":80,"B016":100,"B018":100,"B028":100,"B031":100,"B034":75,"B036":75,"B037":75,"B041":70,"B049":90,"B050":70,"B051":70,"B052":70,"B053":70,"B054":75,"B055":75,"B057":70,"B062":70,"B063":70,"B065":70,"B068":70,"B070":70,"B071":70,"B074":70,"B171":70,"B092":70} },
  },
  '012': {
    contact: 'https://www.ektu.kz/divisions/admissionscommittee.aspx?lang=ru',
    programs: 'https://ektu.kz/matriculant/specialitylist.aspx?lang=ru',
    study: [
      ['Тау-кен бағытында кен орнын барлау, өндіру және байыту бағдарламаларын бөлек салыстыруға болады','В горном деле можно сравнить программы разведки, добычи и обогащения','Mining applicants can compare exploration, extraction and mineral processing'],
      ['Тау-кен ісі бағдарламасында зертхана мен кәсіпорын базасында тәжірибе қарастырылған','Программа горного дела предусматривает практику в лабораториях и на предприятиях','Mining engineering includes laboratory and industry practice'],
    ],
    studySource: 'https://ektu.kz/departments/fnoz/eduproglist/undergraduate/mining.aspx?lang=ru',
    note: ['2026 жылғы қабылдау ережесінде толық оқу мерзіміне ақылы қабылдаудың жалпы ҰБТ шегі 50 балл деп көрсетілген.','В правилах приёма 2026 года общий порог ЕНТ для платного поступления на полный срок составляет 50 баллов.','The 2026 admissions rules set a general paid-entry minimum of 50 UNT points for full-length study.'],
    noteSource: 'https://ektu.kz/files/corporategovernance/doc/Pr_NAO_EKTU_051-VI-2026_rus.pdf#page=7',
  },
  '019': {
    contact: 'https://alt.edu.kz/',
    programs: 'https://alt.edu.kz/oqugha-tuesushilerge/bakalavriat/v265-temirzhol-koeligi-zhaene-tehnologiyalary/',
    study: [
      ['Теміржол бағыты инфрақұрылымды, қозғалыс қауіпсіздігін және тасымалды ұйымдастыруды қамтиды','Железнодорожное направление охватывает инфраструктуру, безопасность движения и организацию перевозок','Railway studies cover infrastructure, running safety and transport operations'],
      ['Көлік техникасында машиналар мен тасымалдау жүйелерінің жұмысын оқиды','В транспортной технике изучают работу машин и транспортных систем','Transport engineering covers vehicles and transport systems'],
    ],
  },
  '025': {
    contact: 'https://www.qyzpu.edu.kz/kz/postupit-na-bakalavriat',
    programs: 'https://www.qyzpu.edu.kz/kz/postupit-na-bakalavriat',
    study: [
      ['Мектепке дейінгі бағытта тәрбиеші мен логопедті қатар даярлайтын бағдарлама бар','Дошкольное направление включает программу подготовки воспитателя и логопеда','Early years education includes a combined educator and speech therapist programme'],
      ['Мұғалімдік бағыттарда бастауыш білім, информатика мен робототехника және арнайы педагогика ұсынылады','Среди педагогических вариантов есть начальное образование, информатика с робототехникой и специальная педагогика','Teacher-training options include primary education, informatics with robotics and special education'],
    ],
    intake: { year: '2026–2027', total: 4921, source: 'https://qyzpu.edu.kz/kz/a/news/4791-v-qyzpu-v-etom-godu-zachisleno-okolo-5-tisyach-abiturientov' },
    paid: { year: '2026–2027', groups: {"B001":75,"B002":75,"B003":75,"B005":75,"B006":75,"B007":75,"B008":75,"B009":75,"B010":75,"B011":75,"B012":75,"B013":75,"B014":75,"B015":75,"B016":75,"B017":75,"B018":75,"B019":75,"B020":75,"B028":65,"B034":65,"B036":65,"B037":65,"B038":65,"B043":65,"B050":65,"B053":65,"B054":65,"B057":65,"B090":65,"B092":65,"B091":65} },
    note: ['B041 тобында «Психология» бағдарламасына 65 балл, «Клиникалық психологияға» 70 балл қажет.','В группе B041 для программы «Психология» нужно 65 баллов, для клинической психологии — 70.','In B041, Psychology requires 65 points and Clinical Psychology requires 70.'],
    noteSource: 'https://www.qyzpu.edu.kz/kz/postupit-na-bakalavriat',
  },
  '030': {
    contact: 'https://qmu.edu.kz/ru',
    programs: 'https://qmu.edu.kz/ru/obuchayushchimsya/shkoly-i-kafedry/shkoly/shkola-stomatologii/index.php',
    study: [
      ['Стоматологияда клиникалық ортаға ерте кіріспе беріліп, жоғары курстарда тәжірибе стоматологиялық клиникада өтеді','Знакомство с клиникой начинается на младших курсах стоматологии, старшие курсы проходят практику в стоматологической клинике','Dentistry introduces students to clinical work in the early years and provides later practice in a dental clinic'],
    ],
  },
  '031': {
    address: ['Қарағанды, Университет көшесі, 28','Караганда, улица Университетская, 28','28 Universitetskaya Street, Karaganda'],
    phone: '+7 7212 35 64 05',
    contact: 'https://buketov.edu.kz/kz/page/contacts',
    programs: 'https://talapker.buketov.edu.kz/',
    study: [
      ['Мұғалім даярлауда ағылшын тілі мен қазақ тілі және әдебиеті жеке бағыт есебінде оқытылады','В подготовке учителей английский язык и казахский язык с литературой выделены в отдельные направления','English teaching and Kazakh language and literature teaching are distinct tracks'],
      ['Өндіріс жағына қызыққан талапкер фармацевтикалық өндіріс технологиясын қарай алады','Для тех, кому интересно производство, есть технология фармацевтического производства','Applicants interested in industry can explore pharmaceutical manufacturing technology'],
    ],
    studySource: 'https://buketov.edu.kz/ru/media/otet-rektora-za-20242025-uebniy-god-991',
    intakeHistory: [{ year: '2025–2026', total: 3256, scope: 'undergraduate', source: 'https://up.buketov.edu.kz/buketov/ОТЧЕТ%20Ректора%202024-2025%20РУС.pdf#page=8' }],
  },
  '038': {
    contact: 'https://tou.edu.kz/ru/component/abitur?view=bach',
    programs: 'https://tou.edu.kz/ru/component/abitur?view=bach',
    study: [
      ['Машина жасау бағытында технологиялық жабдық пен өндірістік машиналарды оқуға болады','В машиностроении изучают технологическое оборудование и производственные машины','Mechanical engineering options cover process equipment and industrial machinery'],
      ['Биотехнология және табиғи ресурстарды ұтымды пайдалану бөлек бағыттар ретінде ұсынылады','Биотехнология и рациональное использование природных ресурсов представлены как отдельные направления','Biotechnology and natural resource management are distinct study tracks'],
    ],
  },
  '040': {
    contact: 'https://ku.edu.kz/ru/news/13405',
    programs: 'https://astra.ku.edu.kz/marketing-main?ln=en',
    study: [
      ['Аризона университетімен бірлескен бағытта басқарудағы ақпараттық жүйелерді оқуға болады','С Университетом Аризоны предлагается совместная программа по информационным системам в управлении','The University of Arizona partnership offers information systems in management'],
      ['Серіктестік бағдарламалардың пәндері мен ағылшын тіліне талаптары қабылдау бетінде берілген','Предметы и требования к английскому для партнёрских программ указаны на странице приёма','The admissions page lists subjects and English requirements for partnered degrees'],
    ],
    paid: { year: '2026–2027', source: 'https://ku.edu.kz/ru/blog/6/qaView/15397', groups: { B001: 75, B020: 75 } },
  },
  '041': {
    contact: 'https://smu.edu.kz/ru/',
    programs: 'https://smu.edu.kz/ru/obrazovatelnaya-programma/stomatologiya/',
    study: [
      ['Стоматология бағдарламасында ауыз қуысы ауруларын анықтау, емдеу және клиникалық практика оқытылады','Стоматология охватывает диагностику и лечение заболеваний полости рта и клиническую практику','Dentistry covers oral diagnosis, treatment and clinical practice'],
    ],
  },
  '043': {
    contact: 'https://dulaty.edu.kz/',
    programs: 'https://dulaty.edu.kz/schools/engineering',
    study: [
      ['Жеңіл өнеркәсіп бағытында материалтану, тоқыма және өндіріс сапасын басқару оқытылады','Для лёгкой промышленности есть материаловедение, текстиль и управление качеством','Light industry options include materials science, textiles and quality management'],
      ['Тағам технологиясында өнімді өндіру және өңдеу үдерістерін оқуға болады','Пищевая технология охватывает производство и переработку продуктов','Food technology covers product manufacture and processing'],
    ],
    intakeHistory: [{ year: '2026–2027', total: 3400, approximate: true, scope: 'firstYear', source: 'https://dulaty.edu.kz/storage/pages/blocks/files/01M8XYQKHW0ZQ26D5QC2T0KWN2.pdf#page=3' }],
    paid: { source: 'https://dulaty.edu.kz/images/document/talapker/26-15.pdf', groups: {"B001":75,"B002":75,"B003":75,"B004":75,"B005":75,"B006":75,"B007":75,"B009":75,"B010":75,"B011":75,"B012":75,"B013":75,"B014":75,"B015":75,"B016":75,"B017":75,"B018":75,"B019":75,"B020":75,"B028":50,"B031":50,"B034":50,"B036":50,"B037":50,"B041":50,"B042":50,"B044":50,"B045":50,"B046":50,"B050":50,"B051":50,"B052":50,"B053":50,"B054":50,"B055":50,"B057":50,"B059":50,"B060":50,"B061":50,"B062":50,"B063":50,"B064":50,"B065":50,"B068":50,"B070":50,"B071":50,"B073":50,"B074":50,"B075":50,"B076":50,"B077":50,"B082":50,"B091":50,"B092":50,"B093":50,"B094":50,"B095":50,"B145":50,"B173":50,"B175":50,"B176":50,"B049":75} },
  },
  '044': {
    contact: 'https://www.skma.edu.kz/',
    programs: 'https://www.skma.edu.kz/ru/education-programs/6',
    study: [
      ['Фармация және фармацевтикалық өндіріс технологиясы екі түрлі оқу бағыты ретінде ұсынылады','Фармация и технология фармацевтического производства представлены как разные направления','Pharmacy and pharmaceutical manufacturing technology are distinct study pathways'],
      ['Клиникалық бағыттар арасында медицина, педиатрия және стоматология бар','К клиническим вариантам относятся медицина, педиатрия и стоматология','Clinical pathways include medicine, paediatrics and dentistry'],
    ],
    paid: { source: 'https://www.skma.edu.kz/uploads/Для%20поступающих/Бакалавриат/Пороговые%20баллы%20ЕНТ%20(бакалавриат).pdf', groups: { BM086: 70, BM087: 70, BM088: 70, BM089: 70, B085: 70, B089: 70, B084: 70, B072: 50 } },
  },
  '053': {
    contact: 'https://atu.edu.kz/kk/welcome/bachelor/food-product/',
    programs: 'https://atu.edu.kz/kk/welcome/bachelor/processing-plants/',
    study: [
      ['Тағам өндірісінде өңдеу технологиялары мен өнім сапасына көңіл бөлінеді','На пищевых программах изучают технологии переработки и качество продукции','Food programmes focus on processing technologies and product quality'],
      ['Университетте тағам технологиясымен қатар деректерді талдау бағдарламасы бар','Наряду с пищевой технологией есть программа по анализу данных','Alongside food technology, the university offers data science'],
    ],
  },
  '190': {
    address: ['Алматы, Манас көшесі, 34/1','Алматы, улица Манаса, 34/1','34/1 Manas Street, Almaty'],
    phone: '+7 727 320 00 00',
    contact: 'https://iitu.edu.kz/ru/contacts/',
    programs: 'https://iitu.edu.kz/kk/applicants/bachelor/',
    study: [
      ['Ақпараттық технологиялардан бөлек киберқауіпсіздік пен телекоммуникация бағыттары бар','Помимо IT, есть отдельные направления по кибербезопасности и телекоммуникациям','Beyond IT, the university offers dedicated cybersecurity and telecommunications tracks'],
      ['Деректерге бейім талапкер математикалық және компьютерлік модельдеуді қарай алады','Для работы с данными есть отдельное направление математического и компьютерного моделирования','Mathematical and computer modelling is a separate path for applicants interested in data'],
    ],
    paid: { groups: { B042: 50, B044: 50, B046: 50, B057: 50, B058: 50, B157: 50, B059: 50 } },
  },
  '523': {
    contact: 'https://talapker.iuth.edu.kz/en/',
    programs: 'https://iuth.edu.kz/oku-akysy/',
    study: [
      ['Туризм мен меймандостық бағыттарына маманданған университет. Қонақүй және туристік қызмет бағдарламаларын салыстыруға болады','Университет специализируется на туризме и гостеприимстве. Можно сравнить программы гостиничного и туристского сервиса','A specialised tourism and hospitality university with hotel and tourism service programmes'],
    ],
  },
  '003': {
    contact: 'https://admission.yu.edu.kz/',
    programs: 'https://admission.yu.edu.kz/2026/06/09/6b07118-tengiz-koeligi-zhaene-tehnologiyalary/',
    study: [
      ['Теңіз көлігі бағдарламасы кеме пайдалану мен порттағы тасымалды ұйымдастыруға бағытталады','Морской транспорт включает эксплуатацию судов и организацию портовых перевозок','Marine transport covers vessel operations and the organisation of port logistics'],
      ['Мұнай-газ инжинирингі мен теңіз құқығын да бөлек бағдарлама ретінде оқуға болады','Нефтегазовый инжиниринг и морское право доступны как отдельные программы','Oil and gas engineering and maritime law are separate study options'],
    ],
    note: ['2026 жылы мектептен кейін «Теңіз көлігі және технологиялары» бағдарламасына құжат тапсыру үшін ҰБТ шегі — 50 балл.','Для подачи документов после школы на программу морского транспорта в 2026 году порог ЕНТ — 50 баллов.','The 2026 school-leaver application threshold for Marine Transport and Technology is 50 UNT points.'],
    noteSource: 'https://admission.yu.edu.kz/2026/06/09/6b07118-tengiz-koeligi-zhaene-tehnologiyalary/',
  },
  '015': {
    contact: 'https://zhetysu.edu.kz/оқуға-қабылдау-3/',
    programs: 'https://zhetysu.edu.kz/бакалавриат-2/',
    study: [
      ['Педагогика бағытындағы бағдарламалар пән бойынша бөлінген және арнайы емтихан тәртібі бөлек көрсетілген','Педагогические программы разделены по предметам, требования специального экзамена опубликованы отдельно','Teacher education is organised by subject, with separate special exam requirements'],
      ['Ақпараттық жүйелерде компьютерлік технологиялар бағыты ұсынылады','В информационных системах есть траектория компьютерных технологий','Information systems includes a computer technology pathway'],
    ],
    intakeHistory: [{ year: '2025–2026', total: 1586, scope: 'undergraduate', source: 'https://zhetysu.edu.kz/2025/09/18/freshman-party-%D0%B6%D0%B5%D1%82%D1%96%D1%81%D1%83-style-%D1%81%D1%82%D1%83%D0%B4%D0%B5%D0%BD%D1%82%D1%82%D0%B5%D1%80-%D2%9B%D0%B0%D1%82%D0%B0%D1%80%D1%8B%D0%BD%D0%B0-%D2%9B%D0%B0/' }],
  },
  '016': {
    contact: 'https://wku.edu.kz/ru/',
    programs: 'https://wku.edu.kz/images/2026/report-rektor2025-ru.pdf#page=3',
    study: [
      ['Мұғалім даярлауда химия, биология, физика мен тілді оқыту бағдарламалары бар','В подготовке учителей есть химия, биология, физика и преподавание языков','Teacher education options include chemistry, biology, physics and languages'],
      ['Мектепке дейінгі және бастауыш білім беру бағдарламалары жеке ұсынылады','Дошкольное и начальное образование представлены отдельными программами','Early years and primary education are available as separate programmes'],
    ],
  },
  '032': {
    contact: 'https://www.kstu.kz/2026-2027-o-u-zhylyna-arnal-o-u-ny/',
    programs: 'https://www.kstu.kz/kafedra-dizajn-arhitektura/?lang=ru',
    study: [
      ['Құрылыс бағыты автомобиль жолдарын салу мен пайдалануды қамтиды','Строительное направление охватывает строительство и эксплуатацию автодорог','The construction pathway covers building and operating roads'],
      ['Кеңістік сәулеті мен тау-кен ісін бөлек бағдарлама ретінде қарауға болады','Архитектура средовых пространств и горное дело — отдельные программы','Environmental architecture and mining are separate programmes'],
    ],
    paid: { year: '2026–2027', source: 'https://www.kstu.kz/wp-content/uploads/2023/02/porogovyj-bal-rus.pdf', groups: {"B044":50,"B045":50,"B046":50,"B047":50,"B050":50,"B057":55,"B058":60,"B059":50,"B060":50,"B061":50,"B062":50,"B063":50,"B064":50,"B065":50,"B071":50,"B073":90,"B074":50,"B075":50,"B076":50,"B094":50,"B095":50,"B126":50,"B162":50,"B171":50,"B271":50} },
    note: ['Кестеде университет 2026–2027 оқу жылына ұсынған күндізгі толық оқу шектері берілген.','В таблице указаны предложенные вузом пороги очного полного обучения на 2026–2027 год.','The table gives the university’s proposed 2026–2027 full-time admission thresholds.'],
    noteSource: 'https://www.kstu.kz/wp-content/uploads/2023/02/porogovyj-bal-rus.pdf',
  },
  '035': {
    phone: '+7 7162 72 11 12',
    contact: 'https://shokan.edu.kz/ru/contacts/',
    programs: 'https://shokan.edu.kz/kk/undergraduate/',
    study: [
      ['Медицина мен педагогика бағдарламалары бакалавриат қабылдауында бөлек берілген','Медицинские и педагогические программы выделены отдельно при приёме','Medical and teacher-education programmes have separate admission pathways'],
      ['Медициналық бағытты таңдағанда психометриялық сынаққа қойылатын талапты қара','Для медицинских программ проверь требования психометрического тестирования','For medical pathways, check the psychometric testing requirements'],
    ],
    studySource: 'https://shokan.edu.kz/kk/undergraduate/',
  },
  '042': {
    contact: 'https://shakarim.edu.kz/',
    programs: 'https://shakarim.edu.kz/storage/files/01K96XMB6SMWJD0FAS7A4HHRB4.pdf#page=35',
    study: [
      ['Ветеринария мен ауыл шаруашылығына қатысты бағыттар денсаулық сақтау және өндіріс жағынан бөлек қарастырылады','Ветеринария и сельскохозяйственные направления ведут к разным профессиональным траекториям','Veterinary and agricultural degrees lead to different professional pathways'],
      ['Биология мен биоресурстарға қызығатын талапкер жаратылыстану бағдарламаларын қарай алады','Тем, кому интересны биология и биоресурсы, стоит посмотреть естественно-научные программы','Applicants interested in biology and resources can explore the natural sciences pathways'],
    ],
  },
  '057': {
    contact: 'https://aues.edu.kz/ru',
    programs: 'https://aues.edu.kz/frontend/web/uploads/bachelor-admission-rule/1646308327_EMJ8xB.pdf#page=11',
    study: [
      ['Энергетика бағытына қоса телекоммуникация мен ақпараттық технологиялар оқытылады','Помимо энергетики, доступны телекоммуникации и информационные технологии','Alongside power engineering, the university offers telecommunications and information technology'],
      ['Өнеркәсіптік су дайындау бағдарламасы технологиялық жүйелерге бағытталған','Промышленная водоподготовка ориентирована на технологические системы','Industrial water treatment focuses on process systems'],
    ],
  },
  '083': {
    contact: 'https://almau.edu.kz/en/admission-conditions/',
    programs: 'https://almau.edu.kz/ru/bakalavr-shkoly/?id=77',
    study: [
      ['Логистикада тасымалды жоспарлау, қор мен қойма жұмысын басқару оқытылады','В логистике изучают планирование перевозок, управление запасами и работу склада','Logistics covers transport planning, stock management and warehouse operations'],
      ['Маркетингте бренд, деректерді талдау және цифрлық арналар бойынша жұмысқа дайындалады','Маркетинг включает работу с брендами, аналитикой и цифровыми каналами','Marketing prepares students for brand, analytics and digital channel work'],
    ],
  },
  '174': {
    contact: 'https://mnu.kz/ru/',
    programs: 'https://mnu.kz/ru/educational/law/',
    study: [
      ['Құқық бағдарламасы заң құжаттарын жазу мен оқу сотында іс жүргізуді қамтиды','Юридическая программа включает составление документов и учебные судебные процессы','Law includes legal drafting and simulated court proceedings'],
      ['Студент халықаралық құқық немесе құқық қорғау қызметі бойынша тереңдете оқи алады','Можно выбрать концентрацию по международному праву или правоохранительной деятельности','Students can specialise in international law or law enforcement'],
    ],
  },
};
