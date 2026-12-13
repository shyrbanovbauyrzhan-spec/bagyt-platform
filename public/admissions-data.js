const admissionsSources = {
  ministry: 'https://www.gov.kz/org/sci/press/news/details/1256968?lang=ru',
  results: 'https://www.gov.kz/org/sci/press/news/details/1270880?lang=ru',
  unt: 'https://www.gov.kz/org/sci/press/news/details/1217215?lang=ru',
  ntc: 'https://testcenter.kz/?page_id=15638&lang=ru',
  subjects: 'https://prod.testcenter.kz/?lang=ru&page_id=15562',
  application: 'https://www.gov.kz/services/3070?lang=ru',
  certificate: 'https://grant.testcenter.kz/',
  quotas: 'https://adilet.zan.kz/rus/docs/V2300033174',
};

const admissionCities = {
  almaty: ['Алматы','Алматы','Almaty'],
  astana: ['Астана','Астана','Astana'],
  karaganda: ['Қарағанды','Караганда','Karaganda'],
  kokshetau: ['Көкшетау','Кокшетау','Kokshetau'],
  pavlodar: ['Павлодар','Павлодар','Pavlodar'],
  shymkent: ['Шымкент','Шымкент','Shymkent'],
  kaskelen: ['Қаскелең','Каскелен','Kaskelen'],
};

const admissionSubjects = {
  math: ['Математика','Математика','Mathematics'],
  informatics: ['Информатика','Информатика','Informatics'],
  physics: ['Физика','Физика','Physics'],
  biology: ['Биология','Биология','Biology'],
  chemistry: ['Химия','Химия','Chemistry'],
  geography: ['География','География','Geography'],
  history: ['Дүниежүзі тарихы','Всемирная история','World history'],
  law: ['Құқық негіздері','Основы права','Foundations of law'],
  foreign: ['Шет тілі','Иностранный язык','Foreign language'],
  creative: ['Шығармашылық емтихандар','Творческие экзамены','Creative entrance exams'],
};

const programGroups = Object.fromEntries(`
B001|Педагогика және психология|Педагогика и психология|Pedagogy and psychology|biology geography|special
B003|Бастауыш оқыту|Начальное образование|Primary education|biology geography|special
B009|Математика мұғалімдері|Подготовка учителей математики|Mathematics teacher training|math physics|special
B011|Информатика мұғалімдері|Подготовка учителей информатики|Informatics teacher training|math informatics|special
B031|Сән және дизайн|Мода и дизайн|Fashion and design|creative|creative
B036|Аударма ісі|Переводческое дело|Translation studies|foreign history
B041|Психология|Психология|Psychology|biology geography
B042|Журналистика|Журналистика и репортёрское дело|Journalism and reporting|creative|creative
B044|Менеджмент|Менеджмент и управление|Management|math geography
B045|Аудит және салық салу|Аудит и налогообложение|Audit and taxation|math geography
B046|Қаржы және экономика|Финансы и экономика|Finance and economics|math geography
B047|Маркетинг және жарнама|Маркетинг и реклама|Marketing and advertising|math geography
B049|Құқық|Право|Law|history law
B051|Қоршаған орта|Окружающая среда|Environment|biology geography
B055|Математика және статистика|Математика и статистика|Mathematics and statistics|math physics
B057|Ақпараттық технологиялар|Информационные технологии|Information technology|math informatics
B058|Ақпараттық қауіпсіздік|Информационная безопасность|Information security|math informatics
B062|Электротехника және энергетика|Электротехника и энергетика|Electrical and power engineering|math physics
B063|Электротехника және автоматтандыру|Электротехника и автоматизация|Electrical engineering and automation|math physics
B064|Механика және металл өңдеу|Механика и металлообработка|Mechanics and metalworking|math physics
B073|Сәулет|Архитектура|Architecture|creative|creative
B074|Қала құрылысы және азаматтық құрылыс|Градостроительство и гражданское строительство|Urban planning and civil engineering|math physics
B077|Өсімдік шаруашылығы|Растениеводство|Crop production|biology chemistry
B083|Ветеринария|Ветеринария|Veterinary science|biology chemistry
B084|Мейіргер ісі|Сестринское дело|Nursing|biology chemistry|special
B085|Фармация|Фармация|Pharmacy|biology chemistry|special
BM086|Медицина|Медицина|Medicine|biology chemistry|special
B090|Әлеуметтік жұмыс|Социальная работа|Social work|biology geography
B091|Туризм|Туризм|Tourism|geography foreign
B095|Көлік қызметтері|Транспортные услуги|Transport services|math geography
`.trim().split('\n').map(line => {
  const [id,kk,ru,en,subjects,exam] = line.split('|');
  return [id,{id,label:[kk,ru,en],subjects:subjects.split(' '),exam}];
}));

const admissionUniversities = `
27|almaty|әл-Фараби атындағы ҚазҰУ|КазНУ имени аль-Фараби|Al-Farabi Kazakh National University|https://welcome.kaznu.kz/ru/welcome/bachelor
13|astana|Л.Н. Гумилев атындағы ЕҰУ|ЕНУ имени Л.Н. Гумилёва|L.N. Gumilyov Eurasian National University|https://enu.enu.kz/ru/page/applicants/bachelor
29|almaty|Satbayev University|Satbayev University|Satbayev University|https://satbayev.university/ru/entrant-guide
522|astana|Astana IT University|Astana IT University|Astana IT University|https://astanait.edu.kz/ru/how-to-apply|ait
7|almaty|Абай атындағы ҚазҰПУ|КазНПУ имени Абая|Abai University|https://abiturient.abaiuniversity.edu.kz/
421|almaty|Қазақстан-Британ техникалық университеті|Казахстанско-Британский технический университет|Kazakh-British Technical University|https://kbtu.edu.kz/ru/shkoly/shkola-informatsionnykh-tekhnologij-i-inzhenerii/bakalavriat-shkoly-informatsionnykh-tekhnologij
31|karaganda|Академик Е.А. Бөкетов атындағы Қарағанды университеті|Карагандинский университет имени Е.А. Букетова|Buketov Karaganda University|https://buketov.edu.kz/ru/page/main/bakalavr
45|shymkent|М. Әуезов атындағы Оңтүстік Қазақстан университеті|Южно-Казахстанский университет имени М. Ауэзова|Mukhtar Auezov South Kazakhstan University|https://priem.auezov.edu.kz/ru
1|astana|Медициналық университет Астана|Медицинский университет Астана|Astana Medical University|https://amu.edu.kz/ru/postupayushchim/abiturientam/
35|kokshetau|Ш. Уәлиханов атындағы Көкшетау университеті|Кокшетауский университет имени Ш. Уалиханова|Ualikhanov University|https://www.shokan.edu.kz/ru/undergraduate/
38|pavlodar|Торайғыров университеті|Торайгыров университет|Toraighyrov University|https://tou.edu.kz/ru/abiturient/bakalavriat
302|kaskelen|SDU University|SDU University|SDU University|https://admissions.sdu.edu.kz/
nu|astana|Nazarbayev University|Nazarbayev University|Nazarbayev University|https://nu.edu.kz/admissions/how-to-apply/foundation-undergraduate/regular-admissions/|independent
`.trim().split('\n').map(line => {
  const [id,city,kk,ru,en,url,route] = line.split('|');
  return {id,city,label:[kk,ru,en],url,route,thresholds:admissionThresholds[id] ?? {}};
});
