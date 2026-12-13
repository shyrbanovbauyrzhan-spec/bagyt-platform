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
  const records = expandedCareerDirectory();
  const group = $('career-group')?.value;
  const matches = records.flatMap((career, index) => {
    const relevant = !group || career.groups.includes(group);
    const searchable = [...career.names, ...career.groups, ...career.groups.map(id => programGroups[id].label[L])];
    return relevant && searchable.some(name => name.toLocaleLowerCase().includes(query)) ? [[career,index]] : [];
  });
  if (!$('career-group')) {
    $('app').insertAdjacentHTML('afterbegin', catalogAdmissionNav(3));
    $('search').setAttribute('aria-label', t('Мамандық іздеу','Поиск профессии','Find a career'));
    $('search').insertAdjacentHTML('afterend', `<label class="admission-input">${t('Бағдарлама тобы','Группа программ','Program group')}
      <select id="career-group">${groupOptions('',t('Барлық топтар','Все группы','All groups'))}</select></label>`);
    $('career-group').onchange = catalog;
  }
  $('catalog').innerHTML = matches.length ? matches.map(([career, index]) =>
    card(career.names[L], career.activity[L], 'openCareer(' + index + ')', t('Қарау','Подробнее','Details'))).join('')
    : '<p>' + t('Мамандық табылмады.','Профессии не найдены.','No matching careers.') + '</p>';
}

function openCareer(index) {
  const career = expandedCareerDirectory()[index];
  $('app').innerHTML = catalogAdmissionNav(3) + card(career.names[L], career.activity[L])
    + careerProfileMarkup(career)
    + card(t('Өзің байқап көр','Попробуй на практике','Try it'), career.practice[L])
    + `<section class="card admission-intro"><h2>${t('Қайда оқуға болады','Где учиться','Where to study')}</h2>
      <p>${t('Бағдарлама топтарының мысалдары · 2026','Примеры групп программ · 2026','Example program groups · 2026')}</p>
      ${career.groups.map(id => `<section><h3>${esc(programLabel(id))}</h3><p>${esc(subjectLabel(programGroups[id]))}</p>
        <button onclick="openUniversityGroup('${id}')">${t('Университеттер','Подобрать вуз','Find a university')}</button>
        <button onclick="openGrantGroup('${id}')">${t('Грант пен шарттар','Грант и условия','Grant and requirements')}</button>
      </section>`).join('')}
      <p>${admissionsLink(admissionsSources.subjects,t('ҰТО · Бейіндік пәндер','НЦТ · Профильные предметы','NTC · Profile subjects'))}</p>
    </section>`;
}
