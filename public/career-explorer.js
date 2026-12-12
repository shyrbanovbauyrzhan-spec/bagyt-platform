const careerPaths = [
  {
    names: ['Бағдарламашы','Разработчик ПО','Software developer'],
    activity: ['Қосымшаның жұмысын жобалайды, код жазады және ақауларды түзетеді.','Проектирует работу приложений, пишет код и исправляет ошибки.','Designs application behavior, writes code and fixes bugs.'],
    practice: ['Күнделікті істер тізімін сақтайтын қарапайым веб-бет жаса.','Сделай простую веб-страницу, которая хранит список дел.','Build a simple web page that saves a to-do list.'],
    interests: [
      ['Тапсырманы бірнеше шағын қадамға бөлген ұнайды.','Мне нравится разбивать задачу на небольшие шаги.','I enjoy breaking a problem into small steps.'],
      ['Бағдарламадағы қатенің себебін іздеу қызық.','Мне интересно находить причины ошибок в программах.','I am curious about what causes a bug in a program.'],
    ],
  },
  {
    names: ['Инженер','Инженер','Engineer'],
    activity: ['Құрылғыны немесе жүйені жобалап, үлгісін сынайды және жақсартады.','Проектирует устройство или систему, проверяет прототип и улучшает его.','Designs devices or systems, tests prototypes and improves them.'],
    practice: ['Қағаз көпірдің екі нұсқасын жаса. Қайсысы салмақты жақсы ұстайтынын салыстыр.','Сделай два бумажных моста и сравни, какой выдержит больший вес.','Build two paper bridges and compare how much weight they hold.'],
    interests: [
      ['Құрылғының ішкі жұмысы қалай ұйымдастырылғанын білгім келеді.','Я хочу понять, как устроены механизмы.','I want to understand how mechanisms work.'],
      ['Заттың үлгісін жасап, сынап көргенді ұнатамын.','Мне нравится сделать модель и проверить её на практике.','I enjoy making a model and testing it.'],
    ],
  },
  {
    names: ['Психолог','Психолог','Psychologist'],
    activity: ['Адамдардың ойлауын, сезімін және мінез-құлқын зерттейді. Жұмыс міндеті мамандануына байланысты.','Изучает мышление, эмоции и поведение людей. Конкретные задачи зависят от специализации.','Studies how people think, feel and behave. The work varies by specialization.'],
    practice: ['Бір әңгімені белсенді тыңдауға арна. Кеңес беруге асықпай, естігеніңді өз сөзіңмен қайтала.','В одном разговоре попробуй активное слушание. Перескажи услышанное своими словами, прежде чем давать совет.','Practice active listening in one conversation. Paraphrase what you heard before offering advice.'],
    interests: [
      ['Адамдардың бір жағдайды неге әртүрлі қабылдайтыны қызықтырады.','Мне интересно, почему разные люди по-разному воспринимают одну ситуацию.','I am curious why people experience the same situation differently.'],
      ['Әңгімелесушіні тыңдап, ойын түсінуге тырысамын.','Мне интересно внимательно выслушать человека и понять его точку зрения.','I enjoy listening carefully to understand another point of view.'],
    ],
  },
  {
    names: ['Мұғалім','Учитель','Teacher'],
    activity: ['Сабақ дайындайды, тақырыпты түсіндіреді және оқушының түсінуін тексереді.','Готовит уроки, объясняет материал и проверяет, как ученики его поняли.','Plans lessons, explains material and checks what learners understood.'],
    practice: ['Өзің жақсы білетін тақырыпқа бес минуттық шағын сабақ дайында. Соңына бір сұрақ қос.','Подготовь пятиминутный урок на знакомую тему и добавь один вопрос для проверки понимания.','Prepare a five-minute lesson on a familiar topic and add one question to check understanding.'],
    interests: [
      ['Күрделі тақырыпты қарапайым мысалмен түсіндірген ұнайды.','Мне нравится объяснять сложную тему на простом примере.','I enjoy explaining a difficult idea with a simple example.'],
      ['Біреу үйреніп жатқанда оған кері байланыс берген ұнайды.','Мне нравится давать обратную связь тому, кто учится.','I enjoy giving helpful feedback to someone who is learning.'],
    ],
  },
  {
    names: ['Дизайнер','Дизайнер','Designer'],
    activity: ['Адамға керек нәрсені зерттеп, көрнекі шешімдер мен үлгілер дайындайды.','Изучает потребности людей и делает визуальные решения и прототипы.','Studies what people need and makes visual solutions and prototypes.'],
    practice: ['Бір хабарландырудың екі нұсқасын жаса. Қайсысында негізгі ақпаратты табу оңай екенін сұра.','Сделай два варианта объявления. Спроси, в каком проще найти главную информацию.','Design two versions of a notice and ask which makes the main information easier to find.'],
    interests: [
      ['Бір ойды суретпен немесе макетпен жеткізген ұнайды.','Мне нравится передавать мысль изображением или макетом.','I enjoy communicating an idea with an image or a layout.'],
      ['Ақпаратты оқуға ыңғайлы етіп орналастыру қызық.','Мне интересно сделать информацию удобной для чтения.','I enjoy arranging information so it is easy to read.'],
    ],
  },
  {
    names: ['Деректер талдаушысы','Аналитик данных','Data analyst'],
    activity: ['Кестелерді тексеріп, заңдылықтарды табады және қорытындыны түсінікті түрде көрсетеді.','Проверяет таблицы, ищет закономерности и понятно показывает выводы.','Checks data, finds patterns and presents the conclusions clearly.'],
    practice: ['Бір аптаға жұмсаған уақытыңды кестеге жаз. Санаттар бойынша диаграмма жасап, нәтижені түсіндір.','Запиши в таблицу, на что ушло время за неделю. Построй диаграмму и объясни, что она показывает.','Track how you spent your time for a week. Make a chart and explain what it shows.'],
    interests: [
      ['Кесте мен сандардан заңдылық іздеген ұнайды.','Мне нравится искать закономерности в таблицах и числах.','I enjoy looking for patterns in tables and numbers.'],
      ['Сандарға сүйеніп, өз тұжырымымды тексерген қызық.','Мне интересно проверять свои выводы с помощью чисел.','I enjoy using numbers to check my conclusions.'],
    ],
  },
];

function catalog() {
  const query = $('search').value.trim().toLocaleLowerCase();
  const matches = careerPaths.flatMap((career, index) =>
    career.names.some(name => name.toLocaleLowerCase().includes(query)) ? [[career, index]] : []);
  $('catalog').innerHTML = matches.length ? matches.map(([career, index]) =>
    card(career.names[L], career.activity[L], 'openCareer(' + index + ')', t('Қарау','Подробнее','Details'))).join('')
    : '<p>' + t('Мамандық табылмады.','Профессии не найдены.','No matching careers.') + '</p>';
}

function openCareer(index) {
  const career = careerPaths[index];
  $('app').innerHTML = '<button onclick="go(3)">' + t('Мамандықтарға оралу','К профессиям','Back to careers') + '</button>'
    + card(career.names[L], career.activity[L])
    + card(t('Өзің байқап көр','Попробуй на практике','Try it'), career.practice[L]);
}

function renderInterestMenu() {
  $('app').insertAdjacentHTML('beforeend', card(
    t('Қызығушылықтар мен мамандықтар','Интересы и профессии','Interests and careers'),
    t('12 сұрақ. Қай жұмыс түрін байқап көргің келетінін анықта.', '12 вопросов. Узнай, какие виды работы тебе хочется попробовать.',
      '12 questions to explore the kinds of work you might want to try.'),
    'openInterests()', t('Анкетаны ашу','Открыть анкету','Open questionnaire')));
}

function openInterests() {
  const title = t('Қызығушылықтар мен мамандықтар','Интересы и профессии','Interests and careers');
  const labels = [
    t('Қызық емес','Не интересно','Not interested'),
    t('Әлі білмеймін','Пока не знаю','Unsure'),
    t('Қызық','Интересно','Interested'),
  ];
  const items = careerPaths.flatMap((career, index) => career.interests.map((statement, item) => ({
    statement: statement[L], index, id: 'career-' + index + '-' + item,
  })));
  $('app').innerHTML = notice() + `<section class="card">
    <h1>${title}</h1>
    <form id="career-interest-form" class="account">
      ${items.map(({ statement, id }) => `<label>${statement}
        <select name="${id}" required><option value="">${t('Таңда','Выбери','Select')}</option>
          ${labels.map((label, score) => `<option value="${score}">${label}</option>`).join('')}</select>
      </label>`).join('')}
      <button class="gold">${t('Нәтижені көру','Посмотреть результат','See results')}</button>
    </form>
  </section>`;
  $('career-interest-form').onsubmit = event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const scores = careerPaths.map(() => 0);
    for (const item of items) scores[item.index] += Number(fields.get(item.id));
    const best = Math.max(...scores);
    const suggested = best < 3 ? [] : careerPaths.map((_, index) => index).filter(index => scores[index] === best);
    $('app').innerHTML = card(title,
      suggested.length ? t('Осы бағыттарды байқап көр.', 'Эти направления можно попробовать на практике.', 'Try exploring these directions.')
        : t('Айқын басымдық жоқ. Кез келген жаттығудан баста.', 'Явного приоритета нет. Можно начать с любого упражнения.',
          'There is no clear preference. You can start with any activity.'),
      'go(3)', t('Барлық мамандықтар','Все профессии','All careers'))
      + '<div class="grid">' + suggested.map(index => card(careerPaths[index].names[L], careerPaths[index].practice[L], 'openCareer(' + index + ')')).join('') + '</div>';
  };
}
