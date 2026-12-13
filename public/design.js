const lineIcons = {
  home: '<path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/>',
  test: '<path d="M11 4a3 3 0 0 0-5 2 3 3 0 0 0-2 5 4 4 0 0 0 2 6 3 3 0 0 0 5 3V4Zm2 0a3 3 0 0 1 5 2 3 3 0 0 1 2 5 4 4 0 0 1-2 6 3 3 0 0 1-5 3V4ZM6 6l2 3m-4 2 4 1m-2 5 2-2m10-9-2 3m4 2-4 1m2 5-2-2"/>',
  careers: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 11l9 3 9-3M10 13h4v3h-4z"/>',
  universities: '<path d="m2 9 10-6 10 6H2Zm3 2v7m5-7v7m4-7v7m5-7v7M2 20h20"/>',
  grants: '<path d="M3 20h19M5 17v-5h3v5m3 0V8h3v9m3 0V4h3v13"/>',
  results: '<path d="m2 8 10-5 10 5-10 5L2 8Zm0 5 10 5 10-5M2 18l10 5 10-5"/>',
  chat: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>',
  tasks: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01"/>',
  settings: '<path d="M9 3h6l1 3 3 1 2 4-2 2 1 3-3 3-3-1-2 3-4-2-1-3-3-1V9l3-1 1-3Z"/><circle cx="12" cy="12" r="3"/>',
  profile: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2H4Z"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  target: '<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m11 13 9-9m-4 0h4v4"/>',
  star: '<path d="m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/>',
};
const glyph = (name) => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${lineIcons[name]}</svg>`;

const sections = [
  [0, 'home', ['Басты бет', 'Главная', 'Home']],
  [1, 'test', ['Тесттер', 'Тесты', 'Tests']],
  [3, 'careers', ['Мамандықтар', 'Профессии', 'Careers']],
  [7, 'universities', ['Университеттер', 'Университеты', 'Universities']],
  [8, 'grants', ['Грант талдауы', 'Аналитика грантов', 'Grant analysis']],
  [2, 'results', ['Менің нәтижелерім', 'Мои результаты', 'My results']],
  [9, 'chat', ['Чат', 'Чат', 'Chat']],
  [10, 'tasks', ['Тапсырмалар', 'Задания', 'Tasks']],
  [11, 'help', ['Көмек', 'Помощь', 'Help']],
  [12, 'settings', ['Баптаулар', 'Настройки', 'Settings']],
];

function navigationItem([index, symbol, title]) {
  const label = t(...title);
  return `<button title="${label}" ${page === index ? 'class="active" aria-current="page"' : ''} onclick="go(${index})">${glyph(symbol)}<span>${label}</span></button>`;
}

function dashboardCard(index, symbol, title, copy, tone) {
  return `<button class="bento-link tone-${tone}" onclick="go(${index})"><span class="tile-icon">${glyph(symbol)}</span><span class="arrow">${glyph('arrow')}</span><strong>${title}</strong><small>${copy}</small></button>`;
}

function renderDashboard() {
  const pilot = qabiletRead();
  const progress = pilot.answers.length || pilot.deadline
    ? Math.round(pilot.answers.length / qabiletBank.questions.length * 100)
    : Math.min(100, Math.round(load('answers', []).length / 6 * 100));
  const tiles = [
    [1, 'test', t('Тесттер','Тесты','Tests'), t('Өзіңді жақсырақ таны','Узнай себя лучше','Get to know yourself'), 'blue'],
    [3, 'careers', t('Мамандықтар','Профессии','Careers'), t('Кәсіби бағыттар','Карьерные направления','Career paths'), 'gold'],
    [7, 'universities', t('Университеттер','Университеты','Universities'), t('Қазақстанның ЖОО-лары','Вузы Казахстана','Universities in Kazakhstan'), 'violet'],
    [8, 'grants', t('Грант талдауы','Аналитика грантов','Grant analysis'), t('Балл, грант, квота','Баллы, гранты, квоты','Scores, grants, quotas'), 'sky'],
  ];
  const actions = [
    ["go(1);startAssessment('interests')", 'tasks', t('Анкетаны толтыру','Заполнить анкету','Complete questionnaire')],
    ['go(1)', 'test', t('2 тест тапсыру','Пройти 2 теста','Take 2 tests')],
    ['go(1);openCombinedAssessments()', 'results', t('Жалпы талдау алу','Открыть общий анализ','View combined analysis')],
  ];
  $('app').innerHTML = `<div class="bento">
    <section class="opening" aria-labelledby="home-title">
      <h1 id="home-title">${t('Өзіңді таны.<br>Мүмкіндіктеріңді аш.<br>Болашағыңа бағыт ал!', 'Познай себя.<br>Раскрой возможности.<br>Найди свой путь!', 'Know yourself.<br>Explore your potential.<br>Find your direction!')}</h1>
      <button class="gold-action" onclick="go(1)">${t('Жолымды бастау','Начать свой путь','Start my journey')} ${glyph('arrow')}</button>
    </section>
    <section class="bento-progress surface" aria-label="${t('Менің прогресім','Мой прогресс','My progress')}">
      <h2>${t('Менің прогресім','Мой прогресс','My progress')}</h2>
      <button class="arrow" aria-label="${t('Менің нәтижелерім','Мои результаты','My results')}" onclick="go(2)">${glyph('arrow')}</button>
      <div class="progress-body"><span class="progress-ring" style="--progress:${progress}%"><b>${progress}%</b></span><ul>
        ${[t('Анкета','Анкета','Questionnaire'), 'MBTI', t('Климов тесті','Тест Климова','Klimov test'), 'QABILET'].map((name, i) => `<li><span class="${i === 3 && progress === 100 ? 'complete' : ''}"></span>${name}</li>`).join('')}
      </ul></div>
    </section>
    <div class="bento-shortcuts">${tiles.map(args => dashboardCard(...args)).join('')}</div>
    <div class="bento-middle">
      <section class="bento-qabilet"><img src="qabilet.png" alt=""><div><h2>${t('QABILET тесті','Тест QABILET','QABILET test')}</h2><p>${t('34 талантты зерттеп, өзіңді жақсырақ таны.', 'Исследуй 34 таланта и узнай себя лучше.', 'Explore 34 talents and get to know yourself.')}</p><button onclick="go(1)" class="gold-action">${t('Тестті бастау','Начать тест','Start the test')} ${glyph('arrow')}</button></div></section>
      <section class="bento-direction surface"><h2>${t('Менің бағытым','Мой путь','My direction')}</h2><p>${t('Жеке даму жоспары<br>және ұсыныстар','План развития<br>и рекомендации','Development plan<br>and recommendations')}</p><button class="arrow" aria-label="${t('Менің бағытым','Мой путь','My direction')}" onclick="go(10)">${glyph('arrow')}</button></section>
    </div>
    <div class="bento-bottom">
      <section class="surface"><h2>${glyph('target')} ${t('Ұсынылатын әрекеттер','Рекомендуемые шаги','Suggested next steps')}</h2><div>${actions.map(([action, icon, title]) => `<button onclick="${action}">${glyph(icon)} ${title} ${glyph('arrow')}</button>`).join('')}</div></section>
      <section class="surface"><h2>${glyph('star')} ${t('Саған жақын бағыттар','Твои направления','Your career directions')}</h2><div><button onclick="go(3)">${t('Мамандықтарды қарау','Посмотреть профессии','Browse careers')} ${glyph('arrow')}</button></div></section>
    </div>
  </div>${notice()}`;
}

const friendNames = ['Тұлпар','Бөрі','Қыран','Арлан','Сұңқар','Қонжық','Бұғы','Тауышқы','Сайғақ','Қабылан','Аққу','Бұйра','Сұлу','Құмай','Күншуақ','Жібек','Қарлығаш','Иірім','Тоты','Мәржан'];
const friendFile = index => `assets/friends/${String(index + 1).padStart(2, '0')}.webp`;

function renderFriends() {
  const selected = load('friend', -1);
  $('app').innerHTML = `<div class="page-intro"><h1>BAĞYT Friends</h1><p>${t('Өзіңе ұнайтын серікті таңда. Оны кез келген уақытта ауыстыра аласың.', 'Выбери своего спутника. Его можно поменять в любой момент.', 'Choose a companion. You can change it any time.')}</p></div>
    <div class="friend-gallery">${friendNames.map((name, index) => `<button aria-pressed="${index === selected}" onclick="chooseDesignFriend(${index})"><img loading="lazy" src="${friendFile(index)}" alt=""><strong>${name}</strong></button>`).join('')}</div>`;
}

function chooseDesignFriend(index) {
  store('friend', index);
  render();
  $('app').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
}

function renderTalentMap() {
  const answers = qabiletRead().answers;
  if (answers.length === qabiletBank.questions.length) {
    renderQabiletReport(answers);
    return;
  }
  $('app').innerHTML = `<section class="surface talent-panel"><h1>${t('Таланттар картасы','Карта талантов','Talent map')}</h1><p>${t('34 талант · 4 бағыт · үлгі','34 таланта · 4 направления · пример','34 talents · 4 domains · sample')}</p>
    ${designTalentGrid()}</section>`;
}

function designTalentGrid(ranks, interactive = true) {
  return `<div class="talent-map">${designTalents.map((group, index) => `<section class="talent-domain" style="--strong:${group[3]};--soft:${group[4]}">
    <h2>${group[L]}</h2><div>${group[5].map(([id, ...names]) => {
      const rank = ranks ? ranks.get(id) : id;
      const isTop = rank && rank <= 10;
      const contents = `${rank ? `<b>${rank}</b>` : ''}${isTop ? '<img src="logo.png" alt="">' : ''}<span>${names[L]}</span>`;
      return interactive
        ? `<button class="${isTop ? 'top-talent' : ''}" onclick="openDesignTalent(${index}, ${id})">${contents}</button>`
        : `<div class="talent-result ${isTop ? 'top-talent' : ''}">${contents}</div>`;
    }).join('')}</div>
  </section>`).join('')}</div>`;
}

function openDesignTalent(index, rank) {
  const group = designTalents[index];
  const [, ...title] = group[5].find(([n]) => n === rank);
  const info = talentContext(rank);
  $('app').innerHTML = `<button class="back-button" onclick="renderTalentMap()">← ${t('Таланттар картасы','Карта талантов','Talent map')}</button>
    <article class="surface talent-profile${rank === 2 ? ' curiosity' : ''}">
      <span>${esc(info.domain)}</span><h1>${esc(title[L])}</h1>
      <h2>${t('Мінез-құлық үлгісі','Пример поведения','Behavior example')}</h2><p>${esc(info.example)}</p>
      <h2>${t('Жаттығу','Практическое задание','Practice activity')}</h2><p>${esc(info.exercise)}</p>
    </article>`;
}

function renderExtraPage() {
  if (page === 9 && accountSession && accountProfile?.role === 'student') {
    openCounselorThread();
    return;
  }
  const items = {
    9: t('Чат үшін маманға байланыстырылған тіркелгі қажет.', 'Для чата нужен аккаунт, связанный с профориентологом.', 'Chat requires an account linked to a counselor.'),
    10: t('Маманның тапсырмалары мен даму жоспары кабинетте көрсетіледі.', 'Назначенные задания и план развития отображаются в кабинете.', 'Assigned tasks and the development plan appear in your account.'),
    11: t('Тесттер бөлімін ашып, маман берген промокодты енгізіңіз.', 'Откройте раздел тестов и введите промокод от профориентолога.', 'Open Tests and enter the code from your counselor.'),
    12: t('Тілді және түсті жоғарғы мәзірден ауыстыра аласыз.', 'Язык и тему можно изменить в верхнем меню.', 'Change the language and theme in the top bar.'),
  };
  const [, , label] = sections.find(([index]) => index === page);
  const accountLink = [9, 10].includes(page) ? `<button onclick="go(6)">${t('Кабинеттер','Кабинеты','Accounts')}</button>` : '';
  $('app').innerHTML = `<section class="card"><h1>${t(...label)}</h1><p>${items[page]}</p>${accountLink}${page === 12 ? '<button onclick="go(4)">BAĞYT Friends</button>' : ''}</section>`;
}

function renderDesignNavigation() {
  $('nav').innerHTML = sections.map(navigationItem).join('');
  $('mobile-nav').innerHTML = [sections[0], sections[1], sections[6], [5, 'profile', ['Профиль','Профиль','Profile']]].map(navigationItem).join('');
  $('tagline').textContent = t('Кәсіби бағдар платформасы','Платформа профориентации','Career guidance platform');
  const avatar = load('friend', 0);
  $('profile-shortcut').querySelector('img').src = friendFile(avatar < 0 || avatar >= friendNames.length ? 0 : avatar);
  $('profile-label').textContent = t('Кабинет','Кабинет','Account');
  $('global-search').placeholder = t('Мамандықты іздеу…','Найти профессию…','Search careers…');
  $('global-search').setAttribute('aria-label', $('global-search').placeholder);
  $('menu').setAttribute('aria-label', t('Мәзір','Меню','Menu'));
  $('menu').setAttribute('aria-expanded', $('side').classList.contains('open'));
}

const baseRender = render;
render = function renderDesign() {
  baseRender();
  renderDesignNavigation();
  if (page === 0) renderDashboard();
  if (page === 1) {
    renderQabiletMenu();
    renderAssessmentMenu();
  }
  if (page === 2) renderTalentMap();
  if (page === 4) renderFriends();
  if (page === 7) renderUniversities();
  if (page === 8) renderGrants();
  if (page >= 9) renderExtraPage();
};

$('search-icon').innerHTML = glyph('search');
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('side').classList.toggle('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('side').classList.contains('open')) {
    $('side').classList.remove('open');
    $('menu').setAttribute('aria-expanded', 'false');
    $('menu').focus();
  }
});
$('top-search').addEventListener('submit', event => {
  event.preventDefault();
  const query = $('global-search').value.trim();
  go(3);
  $('search').value = query;
  catalog();
});
const catalogParams = new URLSearchParams(location.search);
const catalogPage = { careers:3, universities:7, grants:8 }[catalogParams.get('catalog')];
if (Number.isInteger(catalogPage)) {
  const requestedLanguage = ['kk','ru','en'].indexOf(catalogParams.get('lang'));
  if (requestedLanguage !== -1) {
    L = requestedLanguage;
    $('lang').value = L;
  }
  go(catalogPage);
} else {
  render();
}
