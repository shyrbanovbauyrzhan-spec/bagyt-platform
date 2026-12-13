// BAĞYT · «Еңбек нысаны» — based on E. A. Klimov's five types of work (Nature, Technology, People, Signs, Artistic image).
// Own wording. 30 forced-choice pairs; every type appears 12 times. Theme: a map of five lands.

const L = (kk, ru, en) => ({ kk, ru, en });

export const KTYPES = {
  N: { icon: '🌿', color: '#4c9a2f', land: L('Табиғат аңғары', 'Долина природы', 'Valley of Nature'), name: L('Адам — Табиғат', 'Человек — Природа', 'Person — Nature'),
    about: L('Тірі табиғатпен жұмыс: өсімдік, жануар, микроорганизм, экология. Мұндай адам шыдамды, бақылағыш, тірі жанға қамқор.', 'Работа с живой природой: растения, животные, микроорганизмы, экология. Такой человек терпелив, наблюдателен и заботлив ко всему живому.', 'Working with living nature: plants, animals, microorganisms, ecology. Such a person is patient, observant and caring towards living things.'),
    fields: L('Агроном, ветеринар, эколог, биолог, кинолог, орман шаруашылығы маманы, фермер, микробиолог', 'Агроном, ветеринар, эколог, биолог, кинолог, лесовод, фермер, микробиолог', 'Agronomist, vet, ecologist, biologist, dog handler, forester, farmer, microbiologist'),
    qualities: [L('Бақылағыштық', 'Наблюдательность', 'Observation'), L('Шыдамдылық', 'Терпение', 'Patience'), L('Тірі табиғатқа қамқорлық', 'Забота о живом', 'Care for living things')] },
  T: { icon: '⚙️', color: '#3b7dd8', land: L('Техника қаласы', 'Город техники', 'City of Technology'), name: L('Адам — Техника', 'Человек — Техника', 'Person — Technology'),
    about: L('Машина, механизм, құрылғы, энергиямен жұмыс: құрастыру, басқару, жөндеу. Мұндай адамның қолы епті, техникалық ойы жүйрік.', 'Работа с машинами, механизмами, приборами и энергией: сборка, управление, ремонт. У такого человека ловкие руки и техническое мышление.', 'Working with machines, devices and energy: building, operating, repairing. Such a person has skilled hands and technical thinking.'),
    fields: L('Инженер, механик, электрик, робототехник, ұшқыш, құрылысшы, IT-жүйе әкімшісі, автомеханик', 'Инженер, механик, электрик, робототехник, пилот, строитель, системный администратор, автомеханик', 'Engineer, mechanic, electrician, robotics engineer, pilot, builder, systems admin, car mechanic'),
    qualities: [L('Техникалық ойлау', 'Техническое мышление', 'Technical thinking'), L('Дәлдік', 'Точность', 'Precision'), L('Епті қол', 'Ловкость рук', 'Skilled hands')] },
  H: { icon: '🤝', color: '#f0a12e', land: L('Адамдар алаңы', 'Площадь людей', 'Square of People'), name: L('Адам — Адам', 'Человек — Человек', 'Person — Person'),
    about: L('Адамдармен жұмыс: оқыту, емдеу, кеңес беру, қызмет көрсету, басқару. Мұндай адам ашық, жанашыр, тез тіл табысады.', 'Работа с людьми: обучение, лечение, консультирование, обслуживание, управление. Такой человек открыт, отзывчив и легко находит общий язык.', 'Working with people: teaching, healing, advising, serving, leading. Such a person is open, caring and easy to talk to.'),
    fields: L('Мұғалім, дәрігер, психолог, менеджер, заңгер, журналист, HR-маман, тур-гид', 'Учитель, врач, психолог, менеджер, юрист, журналист, HR-специалист, гид', 'Teacher, doctor, psychologist, manager, lawyer, journalist, HR specialist, guide'),
    qualities: [L('Қарым-қатынас', 'Общительность', 'Sociability'), L('Эмпатия', 'Эмпатия', 'Empathy'), L('Сабырлылық', 'Выдержка', 'Composure')] },
  S: { icon: '🔢', color: '#5b6fd6', land: L('Белгілер мұнарасы', 'Башня знаков', 'Tower of Signs'), name: L('Адам — Белгі жүйесі', 'Человек — Знаковая система', 'Person — Sign system'),
    about: L('Сан, формула, мәтін, код, сызба, құжатпен жұмыс. Мұндай адам ұқыпты, зейінді, абстракт ойлай алады.', 'Работа с числами, формулами, текстами, кодом, чертежами и документами. Такой человек аккуратен, внимателен и умеет мыслить абстрактно.', 'Working with numbers, formulas, texts, code, drawings and documents. Such a person is careful, attentive and thinks abstractly.'),
    fields: L('Бағдарламашы, бухгалтер, экономист, аудармашы, деректер талдаушысы, картограф, редактор, математик', 'Программист, бухгалтер, экономист, переводчик, аналитик данных, картограф, редактор, математик', 'Programmer, accountant, economist, translator, data analyst, cartographer, editor, mathematician'),
    qualities: [L('Зейінділік', 'Внимательность', 'Attentiveness'), L('Абстракт ойлау', 'Абстрактное мышление', 'Abstract thinking'), L('Табандылық', 'Усидчивость', 'Perseverance')] },
  A: { icon: '🎨', color: '#e05a8a', land: L('Өнер сарайы', 'Дворец искусства', 'Palace of Art'), name: L('Адам — Көркем бейне', 'Человек — Художественный образ', 'Person — Artistic image'),
    about: L('Көркем бейне жасау: сурет, музыка, сахна, дизайн, сөз өнері. Мұндай адамның қиялы бай, эстетикалық талғамы жоғары.', 'Создание художественных образов: рисунок, музыка, сцена, дизайн, слово. У такого человека богатое воображение и развитый вкус.', 'Creating artistic images: art, music, stage, design, words. Such a person has rich imagination and refined taste.'),
    fields: L('Дизайнер, суретші, актер, музыкант, фотограф, сәулетші, жазушы, аниматор', 'Дизайнер, художник, актёр, музыкант, фотограф, архитектор, писатель, аниматор', 'Designer, artist, actor, musician, photographer, architect, writer, animator'),
    qualities: [L('Қиял', 'Воображение', 'Imagination'), L('Эстетикалық талғам', 'Эстетический вкус', 'Aesthetic taste'), L('Шығармашылық', 'Креативность', 'Creativity')] },
};

const ACTS = {
  N: [['Үйдегі өсімдіктерді күтіп-баптау', 'Ухаживать за комнатными растениями', 'Look after house plants'], ['Жабайы жануарлардың өмірін бақылау', 'Наблюдать за жизнью диких животных', 'Observe wild animals'], ['Өзен суының тазалығын зерттеу', 'Исследовать чистоту воды в реке', 'Test how clean river water is'], ['Жылыжайда жаңа сорт көкөніс өсіру', 'Выращивать новый сорт овощей в теплице', 'Grow a new vegetable variety in a greenhouse'], ['Ауырған мысыққа көмек көрсету', 'Помочь заболевшей кошке', 'Help a sick cat'], ['Саябақтағы ағаштарды күту', 'Ухаживать за деревьями в парке', 'Care for trees in a park'], ['Тауға экологиялық экспедицияға бару', 'Поехать в экологическую экспедицию в горы', 'Go on an eco-expedition to the mountains'], ['Құстардың қоныс аударуын зерттеу', 'Изучать миграцию птиц', 'Study bird migration'], ['Микроскоппен бактерияларды зерттеу', 'Изучать бактерии под микроскопом', 'Study bacteria under a microscope'], ['Мектеп бақшасын жоспарлау', 'Спланировать школьный сад', 'Plan a school garden'], ['Сирек кездесетін аңдарды қорғау жобасы', 'Проект по защите редких животных', 'A project to protect rare animals'], ['Ауа райы станциясында бақылау жүргізу', 'Вести наблюдения на метеостанции', 'Keep records at a weather station'], ['Иттерді жаттықтырып, тәрбиелеу', 'Дрессировать и воспитывать собак', 'Train dogs'], ['Көбелектер мен жәндіктер коллекциясын жинау', 'Собирать коллекцию бабочек и насекомых', 'Collect butterflies and insects'], ['Зертханада өсімдік генетикасын зерттеу', 'Изучать генетику растений в лаборатории', 'Study plant genetics in a lab'], ['Хайуанаттар бағында жануарларды күту', 'Ухаживать за животными в зоопарке', 'Care for animals at a zoo']],
  T: [['Робот құрастырып, бағдарламалау', 'Собрать и запрограммировать робота', 'Build and program a robot'], ['Бұзылған ноутбукты жөндеу', 'Починить сломанный ноутбук', 'Repair a broken laptop'], ['Шеберханада станокпен жұмыс істеу', 'Работать на станке в мастерской', 'Work a machine in a workshop'], ['Көлік қозғалтқышының ақауын табу', 'Найти неисправность в двигателе машины', 'Find a fault in a car engine'], ['Электр тізбегін құрастыру', 'Собрать электрическую цепь', 'Assemble an electric circuit'], ['Үйдің құрылысына қатысу', 'Участвовать в строительстве дома', 'Help build a house'], ['Дронды басқарып, түсірілім жасау', 'Управлять дроном и снимать с высоты', 'Fly a drone and film from above'], ['3D-принтерде бөлшек басып шығару', 'Напечатать деталь на 3D-принтере', 'Print a part on a 3D printer'], ['Зауыттағы жабдықты баптау', 'Настраивать оборудование на заводе', 'Set up equipment at a factory'], ['Пойыз немесе ұшақ басқару', 'Управлять поездом или самолётом', 'Drive a train or fly a plane'], ['Ақылды үй жүйесін орнату', 'Установить систему «умный дом»', 'Install a smart-home system'], ['Жаңа механизм ойлап табу', 'Изобрести новый механизм', 'Invent a new mechanism'], ['Велосипедті бөлшектеп, қайта жинау', 'Разобрать и собрать велосипед', 'Take apart and reassemble a bike'], ['Ойын консолін немесе компьютер құрастыру', 'Собрать игровой компьютер', 'Build a gaming PC'], ['Ақылды құрылғыға арналған датчик жасау', 'Сделать датчик для умного устройства', 'Make a sensor for a smart device'], ['Ғарыш зымыранының моделін жасау', 'Сделать модель космической ракеты', 'Build a model space rocket']],
  H: [['Досыма қиын жағдайда кеңес беру', 'Дать другу совет в трудной ситуации', 'Advise a friend in a tough situation'], ['Кіші сыныптарға сабақ түсіндіру', 'Объяснять урок младшим школьникам', 'Explain a lesson to younger pupils'], ['Ауруханада науқастарға көмектесу', 'Помогать пациентам в больнице', 'Help patients in a hospital'], ['Сынып кешін ұйымдастыру', 'Организовать классный вечер', 'Organise a class party'], ['Дүкенде сатып алушыға кеңес беру', 'Консультировать покупателя в магазине', 'Advise a customer in a shop'], ['Екі тарап арасында келіссөз жүргізу', 'Вести переговоры между двумя сторонами', 'Negotiate between two sides'], ['Қызықты адамнан сұхбат алу', 'Взять интервью у интересного человека', 'Interview an interesting person'], ['Достар арасындағы дауды шешу', 'Разрешить спор между друзьями', 'Settle an argument between friends'], ['Туристерге қала бойынша экскурсия жүргізу', 'Провести экскурсию по городу для туристов', 'Give tourists a city tour'], ['Қарт адамдарға қамқорлық жасау', 'Заботиться о пожилых людях', 'Care for elderly people'], ['Командаға жетекшілік ету', 'Руководить командой', 'Lead a team'], ['Көңілі түскен адамды қолдау', 'Поддержать человека, у которого плохое настроение', 'Support someone who feels down'], ['Сынып жиналысын жүргізу', 'Вести классное собрание', 'Run a class meeting'], ['Көпшілік алдында баяндама жасау', 'Выступить с докладом перед публикой', 'Give a talk to an audience'], ['Жаңа оқушыға мектепті таныстыру', 'Показать школу новому ученику', 'Show a new student around school'], ['Достарыма жоспар құруға көмектесу', 'Помочь друзьям составить план', 'Help friends make a plan']],
  S: [['Күрделі математикалық есеп шығару', 'Решить сложную математическую задачу', 'Solve a hard maths problem'], ['Кестеде деректерді өңдеу', 'Обрабатывать данные в таблице', 'Process data in a spreadsheet'], ['Шет тіліндегі мәтінді аудару', 'Перевести текст с иностранного языка', 'Translate a foreign text'], ['Компьютерлік бағдарлама кодын жазу', 'Написать код компьютерной программы', 'Write computer code'], ['Құжаттардағы қателерді тексеру', 'Проверять документы на ошибки', 'Check documents for errors'], ['Сызба немесе картаны оқып түсіну', 'Разобраться в чертеже или карте', 'Read a technical drawing or map'], ['Отбасы бюджетінің есебін жүргізу', 'Вести учёт семейного бюджета', 'Keep the family budget'], ['Сауалнама нәтижесін статистикамен талдау', 'Проанализировать результаты опроса', 'Analyse survey results with statistics'], ['Құпия шифрды шешу', 'Разгадать секретный шифр', 'Crack a secret code'], ['Кітапхана каталогын құрастыру', 'Составить каталог библиотеки', 'Compile a library catalogue'], ['Мақаланы редакциялап, түзету', 'Редактировать и исправлять статью', 'Edit and correct an article'], ['Формуламен күрделі есептеу жүргізу', 'Делать сложные расчёты по формулам', 'Do complex calculations with formulas'], ['Мобильді қосымша үшін алгоритм құру', 'Составить алгоритм для мобильного приложения', 'Design an algorithm for an app'], ['Ғылыми деректерден диаграмма жасау', 'Построить диаграмму по научным данным', 'Make charts from scientific data'], ['Шарт мәтінін мұқият тексеру', 'Внимательно проверить текст договора', 'Carefully check a contract'], ['Логикалық олимпиада есептерін шешу', 'Решать задачи логической олимпиады', 'Solve logic olympiad problems']],
  A: [['Портрет немесе пейзаж салу', 'Нарисовать портрет или пейзаж', 'Paint a portrait or landscape'], ['Өз әніңді жазып, орындау', 'Сочинить и исполнить свою песню', 'Write and perform your own song'], ['Мектеп театрында рөл ойнау', 'Сыграть роль в школьном театре', 'Act in a school play'], ['Сайт немесе логотип дизайнын жасау', 'Создать дизайн сайта или логотипа', 'Design a website or logo'], ['Фото немесе қысқа фильм түсіру', 'Снять фото или короткий фильм', 'Shoot photos or a short film'], ['Өлең немесе әңгіме жазу', 'Написать стихотворение или рассказ', 'Write a poem or story'], ['Би қойылымын ойлап табу', 'Придумать танцевальную постановку', 'Choreograph a dance'], ['Өз киім коллекцияңды жасау', 'Создать свою коллекцию одежды', 'Design your own clothing line'], ['Бөлменің интерьерін безендіру', 'Оформить интерьер комнаты', 'Decorate a room’s interior'], ['Саздан мүсін немесе қолөнер бұйымын жасау', 'Слепить скульптуру или сделать поделку', 'Sculpt or make a craft'], ['Қысқа мультфильм жасау', 'Сделать короткий мультфильм', 'Make a short cartoon'], ['Концертке сахна безендіру', 'Оформить сцену для концерта', 'Design a stage for a concert'], ['Өз музыкаңа бейнеклип түсіру', 'Снять клип на свою музыку', 'Shoot a video for your music'], ['Комикс салып, оқиға ойлап табу', 'Нарисовать комикс и придумать историю', 'Draw a comic and invent a story'], ['Кино сценарийін жазу', 'Написать сценарий фильма', 'Write a film script'], ['Зергерлік бұйым жасау', 'Создать ювелирное украшение', 'Make a piece of jewellery']],
};

// 10 type pairs × 4 rounds = 40 choices, each type 16 times
const COMBOS = [['N', 'T'], ['H', 'S'], ['A', 'N'], ['T', 'H'], ['S', 'A'], ['N', 'H'], ['T', 'S'], ['A', 'H'], ['S', 'N'], ['T', 'A']];
const used = { N: 0, T: 0, H: 0, S: 0, A: 0 };
const PAIRS = [];
for (let r = 0; r < 4; r++) COMBOS.forEach(([a, b], i) => {
  const [x, y] = (r + i) % 2 ? [b, a] : [a, b];
  const ix = used[x]++, iy = used[y]++; PAIRS.push([x, ACTS[x][ix], y, ACTS[y][iy]]);
});


export const KLIMOV = {
  key: 'klimov',
  theme: 'lands',
  guideImg: 'World map',
  title: L('Еңбек нысаны', 'Предмет труда', 'Work object'),
  intro: L(
    'Картада бес еңбек бағыты бар. Әр жұптан өзіңе жақын істі таңда. 40 таңдаудан кейін картада қай бағыттарды жиірек таңдағаның көрінеді.',
    'На карте пять направлений труда. В каждой паре выбери занятие, которое тебе ближе. После 40 выборов карта покажет, к каким направлениям ты чаще склонялся.',
    'The map has five fields of work. Pick the activity you prefer in each pair. After 40 choices, the map shows which fields you chose more often.'),
  levels: [[0, 14], [14, 27], [27, 40]].map(([a, b], li) => ({
    id: 'k' + li, icon: ['🧭', '⛺', '🏔️'][li], badge: '🏳️',
    title: [L('Бірінші кезең', 'Первый этап', 'Stage one'), L('Екінші кезең', 'Второй этап', 'Stage two'), L('Үшінші кезең', 'Третий этап', 'Stage three')][li],
    cheer: [L('Картаның үштен бірі ашылды! Сәл демал да, жолды жалғастыр.', 'Открыта треть карты! Немного отдохни и продолжай путь.', 'A third of the map revealed! Take a short break and carry on.'), L('Картаның көп бөлігі ашылды, соңғы кезең қалды!', 'Большая часть карты открыта, остался последний этап!', 'Most of the map is revealed — one stage left!'), L('Карта толық ашылды!', 'Карта полностью открыта!', 'The map is fully revealed!')][li],
    q: PAIRS.slice(a, b).map((p, k) => ({
      id: 'p' + (a + k), type: 'pair', required: true,
      text: L('Қайсысы саған көбірек ұнайды?', 'Что тебе больше нравится?', 'Which do you prefer?'),
      options: [{ v: p[0], label: L(...p[1]), scene: a + k === 0 ? 'watering' : undefined }, { v: p[2], label: L(...p[3]), scene: a + k === 0 ? 'building-robot' : undefined }],
    })),
  })),
  score(answers) {
    const c = { N: 0, T: 0, H: 0, S: 0, A: 0 };
    Object.values(answers).forEach((v) => { if (v in c) c[v]++; });
    const pct = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round((v / 16) * 100)]));
    const top = Object.keys(c).sort((a, b) => c[b] - c[a]);
    return { count: c, pct, top };
  },
};

export const K_LEVEL = (n) => (n >= 10 ? 'high' : n >= 6 ? 'mid' : 'low'); // out of 16
export const K_LEVEL_TEXT = {
  high: L('Бұл бағыт саған айқын жақын: осы саладағы істерді жиі әрі қуана таңдадың. Мамандық таңдағанда бұл бағытқа ерекше көңіл бөл.', 'Это направление явно тебе близко: ты часто и охотно выбирал такие занятия. При выборе профессии обрати на него особое внимание.', 'This field is clearly close to you: you often and gladly chose such activities. Pay special attention to it when choosing a career.'),
  mid: L('Бұл бағытқа қызығушылығың бар, бірақ ол басты емес. Басқа бағытпен ұштастырсаң, қызықты мамандық шығуы мүмкін.', 'К этому направлению есть интерес, но не главный. В сочетании с другим направлением может получиться интересная профессия.', 'You have some interest here, though it isn’t your main one. Combined with another field it could make an interesting career.'),
  low: L('Бұл бағыттағы істер саған қазірше онша тартымды емес. Бұл қалыпты — әр адамның өз бағыты бар.', 'Занятия этого направления пока не очень тебя привлекают. Это нормально — у каждого своё направление.', 'Activities in this field don’t attract you much for now. That’s fine — everyone has their own direction.'),
};

const COMBO = {
  NT: L('Табиғат + Техника: агроинженерия, экотехнологиялар, гидрология, ауылшаруашылық техникасы.', 'Природа + Техника: агроинженерия, экотехнологии, гидрология, сельхозтехника.', 'Nature + Technology: agri-engineering, eco-technology, hydrology, farm machinery.'),
  NH: L('Табиғат + Адам: медицина, ветеринария, экотуризм, биология мұғалімі.', 'Природа + Человек: медицина, ветеринария, экотуризм, учитель биологии.', 'Nature + People: medicine, veterinary care, eco-tourism, biology teaching.'),
  NS: L('Табиғат + Белгі: биоинформатика, экологиялық мониторинг, метеорология, геология.', 'Природа + Знак: биоинформатика, экомониторинг, метеорология, геология.', 'Nature + Signs: bioinformatics, environmental monitoring, meteorology, geology.'),
  NA: L('Табиғат + Өнер: ландшафт дизайны, флористика, табиғат фотографиясы.', 'Природа + Искусство: ландшафтный дизайн, флористика, фотография природы.', 'Nature + Art: landscape design, floristry, nature photography.'),
  TH: L('Техника + Адам: медициналық техника, техникалық сату, оқыту, сервис менеджері.', 'Техника + Человек: медтехника, технические продажи, обучение, сервис-менеджер.', 'Technology + People: medical equipment, technical sales, training, service management.'),
  TS: L('Техника + Белгі: бағдарламалау, инженерлік есептеу, автоматтандыру, робототехника.', 'Техника + Знак: программирование, инженерные расчёты, автоматизация, робототехника.', 'Technology + Signs: programming, engineering calculations, automation, robotics.'),
  TA: L('Техника + Өнер: сәулет, өнеркәсіптік дизайн, ойын әзірлеу, дыбыс режиссурасы.', 'Техника + Искусство: архитектура, промышленный дизайн, разработка игр, звукорежиссура.', 'Technology + Art: architecture, industrial design, game development, sound engineering.'),
  HS: L('Адам + Белгі: құқық, экономика, журналистика, аударма, HR-аналитика.', 'Человек + Знак: право, экономика, журналистика, перевод, HR-аналитика.', 'People + Signs: law, economics, journalism, translation, HR analytics.'),
  HA: L('Адам + Өнер: педагогика, актерлік өнер, ивент, маркетинг, арт-терапия.', 'Человек + Искусство: педагогика, актёрское мастерство, ивенты, маркетинг, арт-терапия.', 'People + Art: teaching, acting, events, marketing, art therapy.'),
  SA: L('Белгі + Өнер: графикалық дизайн, UX/UI, веб-дизайн, баспа ісі.', 'Знак + Искусство: графический дизайн, UX/UI, веб-дизайн, издательское дело.', 'Signs + Art: graphic design, UX/UI, web design, publishing.'),
};
export function kPortrait(res, name) {
  const [a, b] = res.top;
  const leaders = res.top.filter((k) => res.count[k] === res.count[a]);
  const closeScores = L(
    'Бірдей ұпай алған бағыттарды қатар зерттеп көр. Әрқайсысынан бір мамандықты таңдап, оның күнделікті міндеттерімен таныс.',
    'Изучи направления с одинаковыми баллами вместе. Выбери по одной профессии в каждом и узнай, как проходит обычный рабочий день.',
    'Explore fields with tied scores together. Choose one career from each field and find out what its working day looks like.');
  if (leaders.length > 1) {
    const joined = (lang) => leaders.map((k) => KTYPES[k].land[lang]).join(', ');
    return [L(`Бірдей ұпай алған бағыттар: ${joined('kk')}.`,
      `Направления с одинаковым баллом: ${joined('ru')}.`,
      `Fields with tied scores: ${joined('en')}.`), closeScores];
  }
  const key = ['N', 'T', 'H', 'S', 'A'].filter((k) => k === a || k === b).join('');
  const lc = (o) => ({ kk: o.kk.toLowerCase(), ru: o.ru.toLowerCase(), en: o.en });
  const f = (o, v) => ({ kk: o.kk.replace(/\{(\w+)\}/g, (_, k) => v[k].kk ?? v[k]), ru: o.ru.replace(/\{(\w+)\}/g, (_, k) => v[k].ru ?? v[k]), en: o.en.replace(/\{(\w+)\}/g, (_, k) => v[k].en ?? v[k]) });
  const out = [f(L('{n}, сені ең көп тартатын өлке — {A}. {AB}', '{n}, больше всего тебя притягивает {A}. {AB}', '{n}, the land that draws you most is the {A}. {AB}'), { n: name, A: KTYPES[a].land, AB: KTYPES[a].about })];
  if (res.count[b] === res.count[res.top[2]]) return [...out, closeScores];
  out.push(f(L('Екінші орында — {B}. {BB}', 'На втором месте — {B}. {BB}', 'In second place is the {B}. {BB}'), { B: KTYPES[b].land, BB: KTYPES[b].about }));
  if (COMBO[key]) out.push(f(L('Бұл екі бағыттың тоғысқан жерінде саған лайық мамандықтар жиі кездеседі. {C}', 'На стыке этих двух направлений часто находятся подходящие профессии. {C}', 'Careers that fit you often sit where these two fields meet. {C}'), { C: COMBO[key] }));
  out.push(L('Есіңде болсын: еңбек нысаны — мамандық таңдаудың бір ғана өлшемі. Оны интеллект түрлерімен, тұлға типімен және қызығушылықтарыңмен бірге қарастыр.', 'Помни: предмет труда — лишь одно из измерений выбора профессии. Рассматривай его вместе с типами интеллекта, типом личности и интересами.', 'Remember: the object of work is just one dimension of career choice. Consider it together with your intelligences, personality type and interests.'));
  return out;
}
