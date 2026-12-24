// BAĞYT · «Еңбек нысаны» — based on E. A. Klimov's five types of work (Nature, Technology, People, Signs, Artistic image).
// Own wording. 30 forced-choice pairs; every type appears 12 times. Theme: a map of five lands.

const L = (kk, ru, en) => ({ kk, ru, en });

export const KTYPES = {
  N: { icon: '🌿', color: '#4c9a2f', land: L('Табиғат аңғары', 'Долина природы', 'Valley of Nature'), name: L('Адам — Табиғат', 'Человек — Природа', 'Person — Nature'),
    about: L('Бұл өсімдік, жануар, су мен ауаға байланысты жұмыс. Мұндай адам асықпай бақылайды, шыдайды, тірі жанға жаны ашиды.', 'Работа с живой природой: растения, животные, микроорганизмы, экология. Такой человек терпелив, наблюдателен и заботлив ко всему живому.', 'Working with living nature: plants, animals, microorganisms, ecology. Such a person is patient, observant and caring towards living things.'),
    fields: L('Агроном, ветеринар, эколог, биолог, кинолог, орман шаруашылығы маманы, фермер, микробиолог', 'Агроном, ветеринар, эколог, биолог, кинолог, лесовод, фермер, микробиолог', 'Agronomist, vet, ecologist, biologist, dog handler, forester, farmer, microbiologist'),
    qualities: [L('Байқағыштық', 'Наблюдательность', 'Observation'), L('Шыдамдылық', 'Терпение', 'Patience'), L('Табиғатқа жанашырлық', 'Забота о живом', 'Care for living things')] },
  T: { icon: '⚙️', color: '#3b7dd8', land: L('Техника қаласы', 'Город техники', 'City of Technology'), name: L('Адам — Техника', 'Человек — Техника', 'Person — Technology'),
    about: L('Бұл машина, құрылғы, аспаппен жұмыс: құрастыру, басқару, жөндеу. Мұндай адамның қолы епті, техниканың тілін тез түсінеді.', 'Работа с машинами, механизмами, приборами и энергией: сборка, управление, ремонт. У такого человека ловкие руки и техническое мышление.', 'Working with machines, devices and energy: building, operating, repairing. Such a person has skilled hands and technical thinking.'),
    fields: L('Инженер, механик, электрик, робототехник, ұшқыш, құрылысшы, IT-жүйе әкімшісі, автомеханик', 'Инженер, механик, электрик, робототехник, пилот, строитель, системный администратор, автомеханик', 'Engineer, mechanic, electrician, robotics engineer, pilot, builder, systems admin, car mechanic'),
    qualities: [L('Техниканы түсіну', 'Техническое мышление', 'Technical thinking'), L('Дәлдік', 'Точность', 'Precision'), L('Қолдың ептілігі', 'Ловкость рук', 'Skilled hands')] },
  H: { icon: '🤝', color: '#f0a12e', land: L('Адамдар алаңы', 'Площадь людей', 'Square of People'), name: L('Адам — Адам', 'Человек — Человек', 'Person — Person'),
    about: L('Бұл адамға үйрететін, емдейтін, кеңес беретін, көмектесетін немесе топты бастайтын жұмыс. Мұндай адам ашық, жанашыр, жұртпен тез тіл табысады.', 'Работа с людьми: обучение, лечение, консультирование, обслуживание, управление. Такой человек открыт, отзывчив и легко находит общий язык.', 'Working with people: teaching, healing, advising, serving, leading. Such a person is open, caring and easy to talk to.'),
    fields: L('Мұғалім, дәрігер, психолог, менеджер, заңгер, журналист, HR-маман, тур-гид', 'Учитель, врач, психолог, менеджер, юрист, журналист, HR-специалист, гид', 'Teacher, doctor, psychologist, manager, lawyer, journalist, HR specialist, guide'),
    qualities: [L('Тіл табысу', 'Общительность', 'Sociability'), L('Жанашырлық', 'Эмпатия', 'Empathy'), L('Сабырлылық', 'Выдержка', 'Composure')] },
  S: { icon: '🔢', color: '#5b6fd6', land: L('Белгілер мұнарасы', 'Башня знаков', 'Tower of Signs'), name: L('Адам — Белгі', 'Человек — Знаковая система', 'Person — Sign system'),
    about: L('Бұл сан, формула, мәтін, код, сызба, құжатпен жұмыс. Мұндай адам ұқыпты, зейінді, көзге көрінбейтін нәрсені де ойша елестете алады.', 'Работа с числами, формулами, текстами, кодом, чертежами и документами. Такой человек аккуратен, внимателен и умеет мыслить абстрактно.', 'Working with numbers, formulas, texts, code, drawings and documents. Such a person is careful, attentive and thinks abstractly.'),
    fields: L('Бағдарламашы, бухгалтер, экономист, аудармашы, деректер талдаушысы, картограф, редактор, математик', 'Программист, бухгалтер, экономист, переводчик, аналитик данных, картограф, редактор, математик', 'Programmer, accountant, economist, translator, data analyst, cartographer, editor, mathematician'),
    qualities: [L('Зейінділік', 'Внимательность', 'Attentiveness'), L('Ойша елестету', 'Абстрактное мышление', 'Abstract thinking'), L('Табандылық', 'Усидчивость', 'Perseverance')] },
  A: { icon: '🎨', color: '#e05a8a', land: L('Өнер сарайы', 'Дворец искусства', 'Palace of Art'), name: L('Адам — Өнер', 'Человек — Художественный образ', 'Person — Artistic image'),
    about: L('Бұл сурет, музыка, сахна, дизайн, жазумен байланысты жұмыс. Мұндай адамның қиялы бай, әдемі нәрсені тез байқайды.', 'Создание художественных образов: рисунок, музыка, сцена, дизайн, слово. У такого человека богатое воображение и развитый вкус.', 'Creating artistic images: art, music, stage, design, words. Such a person has rich imagination and refined taste.'),
    fields: L('Дизайнер, суретші, актер, музыкант, фотограф, сәулетші, жазушы, аниматор', 'Дизайнер, художник, актёр, музыкант, фотограф, архитектор, писатель, аниматор', 'Designer, artist, actor, musician, photographer, architect, writer, animator'),
    qualities: [L('Қиял', 'Воображение', 'Imagination'), L('Талғам', 'Эстетический вкус', 'Aesthetic taste'), L('Шығармашылық', 'Креативность', 'Creativity')] },
};

const ACTS = {
  N: [['Үйдегі гүлдерді күту', 'Ухаживать за комнатными растениями', 'Look after house plants'], ['Жабайы аңдардың өмірін бақылау', 'Наблюдать за жизнью диких животных', 'Observe wild animals'], ['Өзен суының тазалығын тексеру', 'Исследовать чистоту воды в реке', 'Test how clean river water is'], ['Жылыжайда көкөністің жаңа сортын өсіру', 'Выращивать новый сорт овощей в теплице', 'Grow a new vegetable variety in a greenhouse'], ['Ауырған мысықты емдеу', 'Помочь заболевшей кошке', 'Help a sick cat'], ['Саябақтағы ағаштарды күту', 'Ухаживать за деревьями в парке', 'Care for trees in a park'], ['Тауға шығып, табиғатты зерттеу', 'Поехать в экологическую экспедицию в горы', 'Go on an eco-expedition to the mountains'], ['Құстардың қайда ұшып кететінін зерттеу', 'Изучать миграцию птиц', 'Study bird migration'], ['Микроскоппен бактерияларды қарау', 'Изучать бактерии под микроскопом', 'Study bacteria under a microscope'], ['Мектеп бағына не егілетінін жоспарлау', 'Спланировать школьный сад', 'Plan a school garden'], ['Сирек кездесетін аңдарды қорғау', 'Проект по защите редких животных', 'A project to protect rare animals'], ['Ауа райын күн сайын өлшеп, жазып отыру', 'Вести наблюдения на метеостанции', 'Keep records at a weather station'], ['Иттерді үйрету', 'Дрессировать и воспитывать собак', 'Train dogs'], ['Көбелектер мен жәндіктерді жинап, зерттеу', 'Собирать коллекцию бабочек и насекомых', 'Collect butterflies and insects'], ['Зертханада өсімдіктің генін зерттеу', 'Изучать генетику растений в лаборатории', 'Study plant genetics in a lab'], ['Хайуанаттар бағында жануарларды күту', 'Ухаживать за животными в зоопарке', 'Care for animals at a zoo']],
  T: [['Робот құрастырып, оны бағдарламалау', 'Собрать и запрограммировать робота', 'Build and program a robot'], ['Бұзылған ноутбукты жөндеу', 'Починить сломанный ноутбук', 'Repair a broken laptop'], ['Шеберханада станокта бұйым жасау', 'Работать на станке в мастерской', 'Work a machine in a workshop'], ['Көліктің қозғалтқышы неге істемейтінін табу', 'Найти неисправность в двигателе машины', 'Find a fault in a car engine'], ['Электр сызбасын жинап, шамды жағу', 'Собрать электрическую цепь', 'Assemble an electric circuit'], ['Үй салуға қатысу', 'Участвовать в строительстве дома', 'Help build a house'], ['Дрон ұшырып, видео түсіру', 'Управлять дроном и снимать с высоты', 'Fly a drone and film from above'], ['3D-принтерде бөлшек басып шығару', 'Напечатать деталь на 3D-принтере', 'Print a part on a 3D printer'], ['Зауыттағы машиналарды реттеу', 'Настраивать оборудование на заводе', 'Set up equipment at a factory'], ['Пойыз немесе ұшақ басқару', 'Управлять поездом или самолётом', 'Drive a train or fly a plane'], ['Үйдегі шам мен жылытуды телефоннан басқаратын жүйе орнату', 'Установить систему «умный дом»', 'Install a smart-home system'], ['Жаңа құрылғы ойлап табу', 'Изобрести новый механизм', 'Invent a new mechanism'], ['Велосипедті бөлшектеп, қайта жинау', 'Разобрать и собрать велосипед', 'Take apart and reassemble a bike'], ['Компьютерді бөлшектен өзің жинау', 'Собрать игровой компьютер', 'Build a gaming PC'], ['Ақылды сағатқа арналған датчик жасау', 'Сделать датчик для умного устройства', 'Make a sensor for a smart device'], ['Зымыранның моделін жасау', 'Сделать модель космической ракеты', 'Build a model space rocket']],
  H: [['Досың қиналғанда ақыл-кеңес беру', 'Дать другу совет в трудной ситуации', 'Advise a friend in a tough situation'], ['Кіші сыныптарға сабақ түсіндіру', 'Объяснять урок младшим школьникам', 'Explain a lesson to younger pupils'], ['Ауруханада науқастарға күтім жасау', 'Помогать пациентам в больнице', 'Help patients in a hospital'], ['Сынып кешін ұйымдастыру', 'Организовать классный вечер', 'Organise a class party'], ['Дүкенде адамға тауар таңдап беру', 'Консультировать покупателя в магазине', 'Advise a customer in a shop'], ['Екі жақты келістіру', 'Вести переговоры между двумя сторонами', 'Negotiate between two sides'], ['Қызықты адамнан сұхбат алу', 'Взять интервью у интересного человека', 'Interview an interesting person'], ['Ұрысып қалған достарды татуластыру', 'Разрешить спор между друзьями', 'Settle an argument between friends'], ['Туристерге қаланы аралатып, әңгімелеп беру', 'Провести экскурсию по городу для туристов', 'Give tourists a city tour'], ['Қарт адамдарға көмектесу', 'Заботиться о пожилых людях', 'Care for elderly people'], ['Команданы басқару', 'Руководить командой', 'Lead a team'], ['Көңілі түскен адамның көңілін көтеру', 'Поддержать человека, у которого плохое настроение', 'Support someone who feels down'], ['Сынып жиналысын жүргізу', 'Вести классное собрание', 'Run a class meeting'], ['Көпшілік алдында сөйлеу', 'Выступить с докладом перед публикой', 'Give a talk to an audience'], ['Жаңа оқушыға мектепті таныстыру', 'Показать школу новому ученику', 'Show a new student around school'], ['Досыңның жоспар құруына көмектесу', 'Помочь друзьям составить план', 'Help friends make a plan']],
  S: [['Қиын математика есебін шығару', 'Решить сложную математическую задачу', 'Solve a hard maths problem'], ['Кестедегі сандарды ретке келтіру', 'Обрабатывать данные в таблице', 'Process data in a spreadsheet'], ['Шет тіліндегі мәтінді аудару', 'Перевести текст с иностранного языка', 'Translate a foreign text'], ['Компьютерлік бағдарламаның кодын жазу', 'Написать код компьютерной программы', 'Write computer code'], ['Құжаттан қате іздеу', 'Проверять документы на ошибки', 'Check documents for errors'], ['Сызбаны немесе картаны түсініп оқу', 'Разобраться в чертеже или карте', 'Read a technical drawing or map'], ['Отбасының кірісі мен шығысын есептеу', 'Вести учёт семейного бюджета', 'Keep the family budget'], ['Сауалнама жауаптарын санап, қорытынды шығару', 'Проанализировать результаты опроса', 'Analyse survey results with statistics'], ['Құпия шифрды шешу', 'Разгадать секретный шифр', 'Crack a secret code'], ['Кітапхана кітаптарының тізімін жасау', 'Составить каталог библиотеки', 'Compile a library catalogue'], ['Мақаланың қатесін түзеп, жатық қылу', 'Редактировать и исправлять статью', 'Edit and correct an article'], ['Формуламен есептеу', 'Делать сложные расчёты по формулам', 'Do complex calculations with formulas'], ['Қосымша қалай жұмыс істейтінін қадамдап жазу', 'Составить алгоритм для мобильного приложения', 'Design an algorithm for an app'], ['Ғылыми деректерден диаграмма салу', 'Построить диаграмму по научным данным', 'Make charts from scientific data'], ['Келісімшартты мұқият оқып тексеру', 'Внимательно проверить текст договора', 'Carefully check a contract'], ['Логикалық олимпиада есебін шығару', 'Решать задачи логической олимпиады', 'Solve logic olympiad problems']],
  A: [['Адамның немесе табиғаттың суретін салу', 'Нарисовать портрет или пейзаж', 'Paint a portrait or landscape'], ['Өлеңге ән жазып, өзің айту', 'Сочинить и исполнить свою песню', 'Write and perform your own song'], ['Мектеп театрында рөл ойнау', 'Сыграть роль в школьном театре', 'Act in a school play'], ['Сайттың немесе логотиптің дизайнын жасау', 'Создать дизайн сайта или логотипа', 'Design a website or logo'], ['Фото немесе қысқа фильм түсіру', 'Снять фото или короткий фильм', 'Shoot photos or a short film'], ['Өлең немесе әңгіме жазу', 'Написать стихотворение или рассказ', 'Write a poem or story'], ['Жаңа би ойлап табу', 'Придумать танцевальную постановку', 'Choreograph a dance'], ['Өз киім үлгілеріңді жасау', 'Создать свою коллекцию одежды', 'Design your own clothing line'], ['Бөлмені әдемілеп безендіру', 'Оформить интерьер комнаты', 'Decorate a room’s interior'], ['Саздан мүсін жасау немесе қолөнермен айналысу', 'Слепить скульптуру или сделать поделку', 'Sculpt or make a craft'], ['Қысқа мультфильм жасау', 'Сделать короткий мультфильм', 'Make a short cartoon'], ['Концерт сахнасын безендіру', 'Оформить сцену для концерта', 'Design a stage for a concert'], ['Әнге бейнеклип түсіру', 'Снять клип на свою музыку', 'Shoot a video for your music'], ['Комикс салып, оқиғасын ойлап табу', 'Нарисовать комикс и придумать историю', 'Draw a comic and invent a story'], ['Кино сценарийін жазу', 'Написать сценарий фильма', 'Write a film script'], ['Зергерлік бұйым жасау', 'Создать ювелирное украшение', 'Make a piece of jewellery']],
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
  title: L('Немен жұмыс істегің келеді', 'Предмет труда', 'Work object'),
  intro: L(
    'Алдыңа екі іс шығады. Екеуінің қайсысы көбірек ұнаса, соны бас. Қолыңнан келе ме, ақшасы көп пе, оны ойлама. Барлығы 40 жұп бар. Соңында сені қай жұмыс түрі көбірек қызықтыратынын көресің.',
    'На карте пять направлений труда. В каждой паре выбери занятие, которое тебе ближе. После 40 выборов карта покажет, к каким направлениям ты чаще склонялся.',
    'The map has five fields of work. Pick the activity you prefer in each pair. After 40 choices, the map shows which fields you chose more often.'),
  levels: [[0, 14], [14, 27], [27, 40]].map(([a, b], li) => ({
    id: 'k' + li, icon: ['🧭', '⛺', '🏔️'][li], badge: '🏳️',
    title: [L('Бірінші кезең', 'Первый этап', 'Stage one'), L('Екінші кезең', 'Второй этап', 'Stage two'), L('Үшінші кезең', 'Третий этап', 'Stage three')][li],
    cheer: [L('Үштен бірі артта қалды! Сәл демал да, ары қарай жалғастыр.', 'Открыта треть карты! Немного отдохни и продолжай путь.', 'A third of the map revealed! Take a short break and carry on.'), L('Көбі артта қалды, соңғы бөлік қалды!', 'Большая часть карты открыта, остался последний этап!', 'Most of the map is revealed — one stage left!'), L('Бәріне жауап бердің!', 'Карта полностью открыта!', 'The map is fully revealed!')][li],
    q: PAIRS.slice(a, b).map((p, k) => ({
      id: 'p' + (a + k), type: 'pair', required: true,
      text: L('Екеуінің қайсысы саған көбірек ұнайды? Соны бас.', 'Что тебе больше нравится?', 'Which do you prefer?'),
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
  high: L('Бұл жұмыс түрі саған өте жақын, сондай істерді жиі таңдадың. Мамандық қарағанда алдымен осы саладан баста.', 'Это направление явно тебе близко: ты часто и охотно выбирал такие занятия. При выборе профессии обрати на него особое внимание.', 'This field is clearly close to you: you often and gladly chose such activities. Pay special attention to it when choosing a career.'),
  mid: L('Бұған қызығасың, бірақ бірінші орында емес. Өзіңе ең жақын түрмен қосып көр, екеуі түйісетін мамандық көп.', 'К этому направлению есть интерес, но не главный. В сочетании с другим направлением может получиться интересная профессия.', 'You have some interest here, though it isn’t your main one. Combined with another field it could make an interesting career.'),
  low: L('Мұндай істі сирек таңдадың. Оның ештеңесі жоқ, бәрі бірдей ұнауы міндетті емес.', 'Занятия этого направления пока не очень тебя привлекают. Это нормально — у каждого своё направление.', 'Activities in this field don’t attract you much for now. That’s fine — everyone has their own direction.'),
};

const COMBO = {
  NT: L('Табиғат пен техника қосылса: ауыл шаруашылығы техникасы, су ресурстары, экологиялық технология.', 'Природа + Техника: агроинженерия, экотехнологии, гидрология, сельхозтехника.', 'Nature + Technology: agri-engineering, eco-technology, hydrology, farm machinery.'),
  NH: L('Табиғат пен адам қосылса: медицина, ветеринария, экотуризм, биология мұғалімі.', 'Природа + Человек: медицина, ветеринария, экотуризм, учитель биологии.', 'Nature + People: medicine, veterinary care, eco-tourism, biology teaching.'),
  NS: L('Табиғат пен сан қосылса: ауа райын болжау, геология, биологиялық деректерді талдау, экологиялық бақылау.', 'Природа + Знак: биоинформатика, экомониторинг, метеорология, геология.', 'Nature + Signs: bioinformatics, environmental monitoring, meteorology, geology.'),
  NA: L('Табиғат пен өнер қосылса: саябақ пен бақ дизайны, гүл безендіру, табиғатты суретке түсіру.', 'Природа + Искусство: ландшафтный дизайн, флористика, фотография природы.', 'Nature + Art: landscape design, floristry, nature photography.'),
  TH: L('Техника мен адам қосылса: медициналық құрылғы маманы, техника сату, еңбек пәнінің мұғалімі, сервис басқару.', 'Техника + Человек: медтехника, технические продажи, обучение, сервис-менеджер.', 'Technology + People: medical equipment, technical sales, training, service management.'),
  TS: L('Техника мен сан қосылса: бағдарламалау, инженерлік есеп, автоматтандыру, робот жасау.', 'Техника + Знак: программирование, инженерные расчёты, автоматизация, робототехника.', 'Technology + Signs: programming, engineering calculations, automation, robotics.'),
  TA: L('Техника мен өнер қосылса: сәулет, зат дизайны, ойын жасау, дыбыс режиссері.', 'Техника + Искусство: архитектура, промышленный дизайн, разработка игр, звукорежиссура.', 'Technology + Art: architecture, industrial design, game development, sound engineering.'),
  HS: L('Адам мен сөз, сан қосылса: заң, экономика, журналистика, аударма, кадр маманы.', 'Человек + Знак: право, экономика, журналистика, перевод, HR-аналитика.', 'People + Signs: law, economics, journalism, translation, HR analytics.'),
  HA: L('Адам мен өнер қосылса: өнер мұғалімі, актер, шара ұйымдастыру, маркетинг.', 'Человек + Искусство: педагогика, актёрское мастерство, ивенты, маркетинг, арт-терапия.', 'People + Art: teaching, acting, events, marketing, art therapy.'),
  SA: L('Сан мен өнер қосылса: графикалық дизайн, сайт пен қосымша дизайны, кітап безендіру.', 'Знак + Искусство: графический дизайн, UX/UI, веб-дизайн, издательское дело.', 'Signs + Art: graphic design, UX/UI, web design, publishing.'),
};
export function kPortrait(res, name) {
  const [a, b] = res.top;
  const leaders = res.top.filter((k) => res.count[k] === res.count[a]);
  const closeScores = L(
    'Екі түр тең шықса, екеуін де қарап көр. Әрқайсысынан бір мамандық таңдап, ол адам күні бойы не істейтінін оқы.',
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
  const out = [f(L('{n}, сені ең көп қызықтырғаны: {A}. {AB}', '{n}, больше всего тебя притягивает {A}. {AB}', '{n}, the land that draws you most is the {A}. {AB}'), { n: name, A: KTYPES[a].land, AB: KTYPES[a].about })];
  if (res.count[b] === res.count[res.top[2]]) return [...out, closeScores];
  out.push(f(L('Екінші орында: {B}. {BB}', 'На втором месте — {B}. {BB}', 'In second place is the {B}. {BB}'), { B: KTYPES[b].land, BB: KTYPES[b].about }));
  if (COMBO[key]) out.push(f(L('Осы екеуі түйісетін мамандықтар саған жақын болуы мүмкін. {C}', 'На стыке этих двух направлений часто находятся подходящие профессии. {C}', 'Careers that fit you often sit where these two fields meet. {C}'), { C: COMBO[key] }));
  out.push(L('Бұл тест тек немен жұмыс істегің келетінін көрсетеді. Мамандықты мінезіңе, қызығушылығыңа және ұнайтын пәніңе де қарап таңда.', 'Помни: предмет труда — лишь одно из измерений выбора профессии. Рассматривай его вместе с типами интеллекта, типом личности и интересами.', 'Remember: the object of work is just one dimension of career choice. Consider it together with your intelligences, personality type and interests.'));
  return out;
}
