// Kazakhstan National Testing Center profile-subject table.
// The grouping below is for browsing. B-codes are groups of degree programs, not occupations.
export const subjectSource = 'https://testcenter.kz/wp-content/uploads/2026/05/Бейіндік-пәндері-көрсетілген-білім-беру-бағдарламалары-топтарының-тізбесі-2.pdf';
export const physicsMathFields = {
  education: ['Педагогика', 'Педагогика', 'Education'],
  science: ['Ғылым және талдау', 'Наука и анализ', 'Science and analysis'],
  energy: ['Энергия және байланыс', 'Энергетика и связь', 'Energy and communications'],
  transport: ['Көлік және авиация', 'Транспорт и авиация', 'Transport and aviation'],
  production: ['Өндіріс және материалдар', 'Производство и материалы', 'Manufacturing and materials'],
  construction: ['Құрылыс және су ресурстары', 'Строительство и водные ресурсы', 'Construction and water resources'],
  land: ['Жер және ауыл шаруашылығы', 'Земля и сельское хозяйство', 'Land and agriculture'],
  safety: ['Қауіпсіздік және стандарттар', 'Безопасность и стандарты', 'Safety and standards'],
};
// [group, sector, RIASEC interest links, translated group title]
export const physicsMathGroups = [
  ['B009','education','SI',['Математика мұғалімдерін даярлау','Подготовка учителей математики','Mathematics teacher education']],
  ['B010','education','SI',['Физика мұғалімдерін даярлау','Подготовка учителей физики','Physics teacher education']],
  ['B120','education','SR',['Кәсіптік оқыту педагогтарын даярлау','Подготовка педагогов профессионального обучения','Vocational teacher education']],
  ['B054','science','IR',['Физика','Физика','Physics']],
  ['B055','science','IC',['Математика және статистика','Математика и статистика','Mathematics and statistics']],
  ['B056','science','IR',['Механика','Механика','Mechanics']],
  ['B059','energy','RI',['Коммуникациялар және коммуникациялық технологиялар','Коммуникации и коммуникационные технологии','Communications technology']],
  ['B062','energy','RI',['Электр техникасы және электроэнергетика','Электротехника и электроэнергетика','Electrical and power engineering']],
  ['B162','energy','RI',['Жылу энергетикасы','Теплоэнергетика','Thermal power engineering']],
  ['B063','energy','RI',['Электр техникасы және автоматтандыру','Электротехника и автоматизация','Electrical engineering and automation']],
  ['B065','transport','RI',['Көлік техникасы және технологиялар','Транспортная техника и технологии','Transport engineering and technology']],
  ['B066','transport','RI',['Теңіз көлігі және технологиялары','Морской транспорт и технологии','Maritime transport technology']],
  ['B067','transport','RI',['Әуе көлігі және технологиялары','Воздушный транспорт и технологии','Air transport technology']],
  ['B167','transport','RC',['Ұшу аппараттары мен қозғалтқыштарды ұшуда пайдалану','Лётная эксплуатация летательных аппаратов и двигателей','Aircraft and engine flight operations']],
  ['B165','transport','RI',['Магистральды желілер және инфрақұрылым','Магистральные сети и инфраструктура','Trunk networks and infrastructure']],
  ['B265','transport','RC',['Темір жол көлігі және технологиялары','Железнодорожный транспорт и технологии','Rail transport technology']],
  ['B166','transport','RI',['Көліктік имараттар','Транспортные сооружения','Transport structures']],
  ['B061','production','IR',['Материалтану және технологиялар','Материаловедение и технологии','Materials science and technology']],
  ['B161','production','IR',['Материалдар инженериясы','Инженерия материалов','Materials engineering']],
  ['B064','production','RI',['Механика және металл өңдеу','Механика и металлообработка','Mechanical engineering and metalworking']],
  ['B069','production','RI',['Материалдар өндірісі','Производство материалов','Materials manufacturing']],
  ['B070','production','RA',['Тоқыма, киім, аяқ киім және былғары бұйымдары','Текстиль, одежда, обувь и кожаные изделия','Textiles, clothing, footwear and leather goods']],
  ['B071','production','RI',['Тау-кен ісі және пайдалы қазбаларды өндіру','Горное дело и добыча полезных ископаемых','Mining and mineral extraction']],
  ['B171','production','RI',['Металлургия','Металлургия','Metallurgy']],
  ['B172','production','RI',['Материалдарды қысыммен өңдеу','Обработка материалов давлением','Material forming']],
  ['B173','construction','RI',['Гидромелиорация','Гидромелиорация','Land drainage and irrigation']],
  ['B175','construction','RI',['Сумен қамтамасыз ету және суды бұру','Водоснабжение и водоотведение','Water supply and wastewater']],
  ['B074','construction','RA',['Қала құрылысы, құрылыс жұмыстары және азаматтық құрылыс','Градостроительство и гражданское строительство','Urban planning and civil engineering']],
  ['B126','construction','RI',['Көлік құрылысы','Транспортное строительство','Transport construction']],
  ['B176','construction','RI',['Гидротехникалық құрылыс және су ресурстарын басқару','Гидротехническое строительство и управление водными ресурсами','Hydraulic engineering and water management']],
  ['B082','construction','RI',['Су ресурстары және суды пайдалану','Водные ресурсы и водопользование','Water resources and use']],
  ['B081','land','RC',['Жерге орналастыру','Землеустройство','Land management']],
  ['B183','land','RI',['Агроинженерия','Агроинженерия','Agricultural engineering']],
  ['B076','safety','CI',['Стандарттау, сертификаттау және метрология','Стандартизация, сертификация и метрология','Standardization, certification and metrology']],
  ['B094','safety','IC',['Санитарлық-профилактикалық іс-шаралар','Санитарно-профилактические мероприятия','Sanitary and preventive services']],
  ['B097','safety','RS',['Өрт қауіпсіздігі','Пожарная безопасность','Fire safety']],
];

export const powerCareer = {
  group: 'B062',
  name: ['Инженер-энергетик','Инженер-энергетик','Power engineer'],
  work: ['Электр жабдығы мен желілердің жұмысын бақылайды, жүктемені есептейді, ақаулардың алдын алуға қатысады.',
    'Следит за работой электрических сетей и оборудования, рассчитывает нагрузки и помогает предупреждать аварии.',
    'Monitors electrical equipment and networks, calculates loads and helps prevent outages.'],
  skills: ['Физика, электр сұлбаларын оқу, өлшеу, қауіпсіздік ережелері және техникалық есеп.',
    'Физика, чтение электрических схем, измерения, техника безопасности и технические расчёты.',
    'Physics, reading electrical diagrams, measurement, safety and technical calculations.'],
  paths: ['Электр желілері, өнеркәсіп кәсіпорындары, жаңартылатын энергия және қосалқы станцияларды автоматтандыру.',
    'Электросети, промышленные предприятия, возобновляемая энергетика и автоматизация подстанций.',
    'Power grids, industry, renewable energy and substation automation.'],
  sources: {
    wages: 'https://stat.gov.kz/ru/news/pokazateli-zarabotnoy-platy-rabotnikov-po-professiyam-i-dolzhnostyam-v-respublike-kazakhstan/',
    programs: 'https://enu.enu.kz/ru/page/applicants/bachelor',
    tuition: 'https://enu.kz/ru/page/applicants/tuition-fees',
    grants: 'https://grantkz.com/ru/b062/',
    officialGrants: 'https://www.gov.kz/org/sci/press/news/details/1270585?lang=ru',
  },
};

// Derived from published award lists by GrantKZ. Null means no comparable minimum in that series.
export const grantResultsSource = 'https://grantkz.com/ru/2026/';
export const grantResults2026 = {
  B009:[99,82], B010:[85,75], B054:[56,null], B055:[74,null], B056:[50,null],
  B059:[76,65], B061:[74,null], B062:[88,71], B063:[103,null], B064:[65,null],
  B065:[67,60], B066:[55,null], B067:[82,null], B069:[52,50], B070:[50,null],
  B071:[77,null], B074:[86,null], B076:[81,null], B082:[62,58], B094:[74,69],
  B126:[61,54], B161:[58,null], B162:[71,62], B165:[61,null], B166:[57,51],
  B167:[92,null], B171:[58,null], B172:[50,null], B173:[55,50],
  B183:[62,56], B265:[73,null],
};
