const admissionsSelection = { group: '', city: '', search: '', university: '', score: '' };

function admissionsLink(url, text) {
  return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + '</a>';
}

function admissionsIntro() {
  return t('2026–2027 қабылдауының деректері. Келесі қабылдауға құжат тапсырмас бұрын жаңартылған талаптарды тексер.',
    'Данные приёма 2026–2027. Перед подачей на следующий набор проверь обновлённые условия.',
    '2026–2027 admission data. Check the updated rules before applying for the next intake.');
}

function programLabel(id) {
  return id + ' · ' + programGroups[id].label[L];
}

function subjectLabel(group) {
  return group.subjects.map(subject => admissionSubjects[subject][L]).join(' + ');
}

function groupOptions(selected, label) {
  return '<option value="">' + esc(label) + '</option>' + Object.keys(programGroups)
    .map(id => '<option value="' + id + '"' + (id === selected ? ' selected' : '') + '>' + esc(programLabel(id)) + '</option>').join('');
}

function catalogAdmissionNav(active) {
  const labels = {
    3:t('Мамандықтар','Профессии','Careers'),
    7:t('Университеттер','Вузы','Universities'),
    8:t('Гранттар және ҰБТ','Гранты и ЕНТ','Grants and UNT'),
  };
  return '<nav class="catalog-nav" aria-label="' + t('Каталог','Каталог','Catalogue') + '">' + Object.entries(labels)
    .map(([destination,label]) => '<button type="button" ' + (Number(destination) === active ? 'aria-current="page" class="gold"' : '')
      + ' onclick="openEducationPage(' + destination + ')">' + label + '</button>').join('') + '</nav>';
}

function openEducationPage(destination) {
  if (destination === 7) Object.assign(admissionsSelection, {group:'',city:'',search:''});
  if (destination === 8) Object.assign(admissionsSelection, {group:'',university:'',score:''});
  go(destination);
}

function openUniversityGroup(group) {
  Object.assign(admissionsSelection, {group,city:'',search:''});
  go(7);
}

function openGrantGroup(group, university = '') {
  Object.assign(admissionsSelection, {group,university,score:''});
  go(8);
}

function universityCard(uni) {
  const group = admissionsSelection.group;
  const ids = group ? [group] : Object.keys(uni.thresholds);
  const routeNote = uni.route === 'independent'
    ? t('Жеке қабылдау тәртібі мен қаржыландыру шарттары бар.',
      'У университета свой порядок отбора и финансирования.', 'The university has its own admissions and funding routes.')
    : uni.route === 'ait'
      ? t('Бағдарлама талаптарына AET те кіреді.', 'В условиях поступления также указан экзамен AET.', 'The published requirements also include the AET.')
      : '';
  const official = admissionsLink(uni.url,t('Ресми қабылдау беті','Официальная страница приёма','Official admissions page'));
  return `<article class="card admission-card">
    <p class="admission-location">${esc(admissionCities[uni.city][L])}</p>
    <h2>${esc(uni.label[L])}</h2>
    ${routeNote ? '<p>' + routeNote + '</p>' : ''}
    ${group ? `<p><strong>${uni.thresholds[group]}</strong> · ${t('Грант конкурсына өтінім беру шегі','Минимум для подачи на грант','Minimum to apply for a grant')}</p>
      <button onclick="openGrantGroup('${group}','${uni.id}')">${t('ҰБТ балын салыстыру','Сравнить балл ЕНТ','Compare an UNT score')}</button>`
      : ids.length ? `<details><summary>${t('Бағдарламалар мен грант шектері','Программы и пороги подачи на грант','Programs and grant application minima')}</summary>
        <ul class="admission-programs">${ids.map(id => `<li><button onclick="openGrantGroup('${id}','${uni.id}')">
          <span>${esc(programLabel(id))}</span><strong>${uni.thresholds[id]}</strong>
        </button></li>`).join('')}</ul></details>` : ''}
    <p>${official}${uni.route === 'independent' ? ' · ' + admissionsLink('https://nu.edu.kz/admissions/how-to-apply/foundation-undergraduate/financial-aid-end-scholarships/',
      t('Қаржыландыру','Финансирование','Funding')) : ''}</p>
  </article>`;
}

function renderUniversities() {
  const cities = Object.entries(admissionCities).map(([id,names]) => '<option value="' + id + '"'
    + (id === admissionsSelection.city ? ' selected' : '') + '>' + esc(names[L]) + '</option>').join('');
  $('app').innerHTML = catalogAdmissionNav(7) + `<section class="card admission-intro">
    <h1>${t('Қазақстан университеттері','Вузы Казахстана','Universities in Kazakhstan')}</h1><p>${admissionsIntro()}</p>
    <div class="admission-filters">
      <label>${t('Университет іздеу','Поиск вуза','Find a university')}<input id="university-search" type="search" value="${esc(admissionsSelection.search)}"></label>
      <label>${t('Қала','Город','City')}<select id="university-city"><option value="">${t('Барлық қалалар','Все города','All cities')}</option>${cities}</select></label>
      <label>${t('Бағдарлама тобы','Группа программ','Program group')}<select id="university-group">
        ${groupOptions(admissionsSelection.group,t('Барлық топтар','Все группы','All groups'))}</select></label>
    </div>
    <p>${admissionsLink(admissionsSources.ntc,t('Дереккөз · ҰТО','Источник · НЦТ','Source · NTC'))}</p></section>
    <p id="university-count" role="status"></p><div id="university-results" class="admission-grid"></div>`;
  function update() {
    admissionsSelection.search = $('university-search').value;
    admissionsSelection.city = $('university-city').value;
    admissionsSelection.group = $('university-group').value;
    const {search,city,group} = admissionsSelection;
    const query = search.trim().toLocaleLowerCase();
    const results = admissionUniversities.filter(uni => (!city || uni.city === city)
      && (!group || Object.hasOwn(uni.thresholds,group))
      && [...uni.label,...admissionCities[uni.city]].some(name => name.toLocaleLowerCase().includes(query)));
    $('university-count').textContent = t('Табылды','Найдено','Found') + ' · ' + results.length;
    $('university-results').innerHTML = results.map(universityCard).join('') || card(
      t('Вуз табылмады','Вузы не найдены','No universities found'),
      t('Қаланы не бағдарлама тобын ауыстыр.','Попробуй другой город или группу программ.','Try a different city or program group.'));
  }
  $('university-search').oninput = update;
  $('university-city').onchange = update;
  $('university-group').onchange = update;
  update();
}

function grantConditions(group) {
  if (group.exam === 'creative') return t('Шығармашылық емтихандардың тәртібі мен жиынтық балын қабылдау комиссиясынан тексер.',
    'Уточни порядок творческих экзаменов и расчёт итогового балла в приёмной комиссии.',
    'Check the creative exam format and calculation of the total score with the admissions office.');
  if (group.exam === 'special') return t('Бұл бағытқа арнайы емтихан да қажет. Күнін қабылдау комиссиясынан тексер.',
    'Для этой группы нужен специальный экзамен. Уточни сроки в приёмной комиссии.',
    'A special exam is also required for this group. Check the dates with admissions.');
  return '';
}

function renderGrantComparison() {
  const group = programGroups[admissionsSelection.group];
  if (!group) {
    $('grant-comparison').textContent = t('Шарттарды көру үшін топты таңда.',
      'Выбери группу, чтобы увидеть условия.', 'Choose a group to see its requirements.');
    return;
  }
  const history = grantHistoryFor(group.id);
  const universities = admissionUniversities.filter(uni => Object.hasOwn(uni.thresholds,group.id));
  const chosen = universities.find(uni => uni.id === admissionsSelection.university);
  const label = t('Грант конкурсына өтінім беру шегі','Порог подачи на грант','Minimum to apply for a grant');
  const absent = t('Жарияланбаған','Не указан','Not listed');
  const number = n => n == null ? absent : new Intl.NumberFormat(['kk-KZ','ru-KZ','en-KZ'][L]).format(n);
  $('grant-comparison').innerHTML = `<div class="admission-split">
    <section class="card"><h2>${esc(programLabel(group.id))}</h2>
      <p><strong>${esc(subjectLabel(group))}</strong></p>
      ${grantConditions(group) ? '<p>' + grantConditions(group) + '</p>' : ''}
      <label class="admission-input">${t('Университет','Вуз','University')}
        <select id="grant-university"><option value="">${t('Университетті таңда','Выбери вуз','Select a university')}</option>
        ${universities.map(uni => `<option value="${uni.id}" ${uni === chosen ? 'selected' : ''}>${esc(uni.label[L])} · ${uni.thresholds[group.id]}</option>`).join('')}</select></label>
      ${chosen ? `<p><strong>${chosen.thresholds[group.id]}</strong> · ${label}, 2026</p>` : ''}
      ${chosen && group.exam !== 'creative' ? `<label class="admission-input">${t('Өз ҰБТ балың','Твой балл ЕНТ','Your UNT score')}
        <input id="grant-score" type="number" min="0" max="140" step="1" inputmode="numeric" value="${esc(admissionsSelection.score)}">
      </label><p id="grant-score-status" role="status"></p>` : ''}
      <p>${admissionsLink(admissionsSources.subjects,t('ҰТО · Бейіндік пәндер','НЦТ · Профильные предметы','NTC · Profile subjects'))}</p>
    </section>
    <section class="card"><h2>${t('Грант конкурсының тарихы','История конкурса грантов','Grant competition history')}</h2>
      <p>${t('ҰТО-ның «ЖОО тобы» жолы, ҰБТ тілі — қазақша немесе орысша.',
        'Строка НЦТ «Группа вузов», язык ЕНТ — казахский или русский.',
        'The NTC collective university row for Kazakh or Russian UNT.')}</p>
      ${history.map(entry => `<h3>${entry.year}</h3><dl class="admission-stats">
        <div><dt>${t('Жалпы конкурс балы','Проходной общего конкурса','General cutoff')}</dt><dd>${number(entry.general)}</dd></div>
        <div><dt>${t('Ауыл квотасының балы','Проходной по сельской квоте','Rural-quota cutoff')}</dt><dd>${number(entry.rural)}</dd></div>
        <div><dt>${t('Грант саны','Грантов','Awards')}</dt><dd>${number(entry.awards)}</dd></div>
        ${entry.competition == null ? '' : `<div><dt>${t('Бір орынға конкурс','Конкурс на место','Applicants per place')}</dt><dd>${number(entry.competition)}</dd></div>`}
      </dl><p>${admissionsLink(entry.source,t('Дереккөз','Источник','Source'))}</p>`).join('')}
      ${history.some(entry=>entry.year===2026) ? '' : `<p>${t(
        '2026 жылғы нақты өту балы бұл топқа әзірге енгізілмеген.',
        'Фактический проходной балл за 2026 год по этой группе пока не внесён.',
        'The actual 2026 cutoff for this program group has not yet been added.')}</p>`}
    </section></div>`;
  $('grant-university').onchange = () => {
    admissionsSelection.university = $('grant-university').value;
    renderGrantComparison();
    $('grant-university').focus();
  };
  const field = $('grant-score');
  if (!field) return;
  function updateScore() {
    admissionsSelection.score = field.value;
    let message = '';
    if (field.validity.badInput || (field.value !== '' && !field.validity.valid)) {
      message = t('0–140 аралығындағы бүтін баллды енгіз.','Введи целый балл от 0 до 140.','Enter a whole score from 0 to 140.');
    } else if (field.value !== '') {
      message = Number(field.value) >= chosen.thresholds[group.id]
        ? t('Балың жарияланған жиынтық шекке жетеді. Пәндер бойынша талаптарды жеке тексер.',
          'Балл достигает опубликованного общего порога. Отдельно проверь требования по предметам.',
          'Your score meets the published overall minimum. Check subject minima separately.')
        : t('Балың 2026 жылғы осы ЖОО шегінен төмен.',
          'Балл ниже порога этого вуза за 2026 год.',
          'Your score is below this university’s 2026 minimum.');
    }
    $('grant-score-status').textContent = message;
  }
  field.oninput = updateScore;
  updateScore();
}

const grantQuery = {subjects:'',score:'',city:'',quota:''};

function grantSearchFields() {
  const subjects = new Map(Object.values(programGroups).map(group => [group.subjects.join('|'),subjectLabel(group)]));
  const options = (choices, selected) => [...choices].map(([key,label]) =>
    `<option value="${esc(key)}" ${selected===key?'selected':''}>${esc(label)}</option>`).join('');
  return `<section class="card admission-intro">
    <h2>${t('ҰБТ балы бойынша іздеу','Поиск по баллу ЕНТ','Search by UNT score')}</h2>
    <form id="grant-search" class="admission-filters">
      <label>${t('Бейіндік пәндер','Профильные предметы','Profile subjects')}
        <select name="subjects" required><option value="">${t('Таңда','Выбери','Choose')}</option>${options(subjects,grantQuery.subjects)}</select>
      </label>
      <label>${t('ҰБТ балы','Балл ЕНТ','UNT score')}
        <input name="score" type="number" min="0" max="140" step="1" inputmode="numeric" required value="${esc(grantQuery.score)}">
      </label>
      <label>${t('Қала','Город','City')}
        <select name="city"><option value="">${t('Барлық қалалар','Все города','All cities')}</option>${options(
          Object.entries(admissionCities).map(([id,city]) => [id,city[L]]),grantQuery.city)}</select>
      </label>
      <label>${t('Квота','Квота','Quota')}
        <select name="quota"><option value="">${t('Жалпы конкурс','Общий конкурс','General competition')}</option>
          <option value="rural" ${grantQuery.quota==='rural'?'selected':''}>${t('Ауыл квотасы','Сельская квота','Rural quota')}</option></select>
      </label>
      <button class="gold">${t('Іздеу','Найти','Search')}</button>
    </form><div id="grant-search-results" aria-live="polite"></div>
  </section>`;
}

function grantSearchEntries({subjects,score,city}) {
  return Object.values(programGroups)
    .filter(group => group.subjects.join('|') === subjects)
    .map(group => ({
      group,
      universities: admissionUniversities.filter(uni => (!city || city === uni.city)
        && Object.hasOwn(uni.thresholds,group.id)).map(uni => ({
          uni, threshold:uni.thresholds[group.id], meets:group.exam !== 'creative' && Number(score)>=uni.thresholds[group.id],
        })).sort((a,b) => Number(b.meets)-Number(a.meets) || a.threshold-b.threshold),
      history: grantHistoryFor(group.id),
    }))
    .filter(entry => !city || entry.universities.length)
    .sort((a,b) => b.universities.filter(item => item.meets).length-a.universities.filter(item => item.meets).length);
}

function showGrantSearch() {
  const results = $('grant-search-results');
  if (!grantQuery.subjects || grantQuery.score==='') return;
  const groups = grantSearchEntries(grantQuery);
  const score = Number(grantQuery.score);
  const category = t('Жалпы конкурс','Общий конкурс','General competition');
  const historical = (value, exam) => {
    if (value == null) return t('Дерек жоқ','Данных нет','No published value');
    const comparison = exam === 'creative' ? '' : score >= value
      ? t(' · балың жетер еді',' · твой балл достиг бы порога',' · your score would meet it')
      : t(' · балың төмен',' · твой балл ниже',' · your score is lower');
    return value + comparison;
  };
  results.innerHTML = `<p>${t('ЖОО шектері 2026 жылғы өтінімге қатысты. Тарихи нәтижелер бағдарлама тобы бойынша көрсетілген.',
    'Пороги вузов относятся к подаче в 2026 году. Исторические результаты приведены по группе программ.',
    'University minima are for 2026 applications. Historical results are shown for the program group.')}</p>
    ${groups.map(({group,universities,history}) => {
      const comparable = history.filter(entry=>entry.general != null);
      const qualified = comparable.filter(entry=>score>=entry.general).length;
      const matched = group.exam==='creative' || !comparable.length ? '' : t(
        'Балың жеткен конкурстар', 'В скольких конкурсах балл достиг порога', 'Past competitions where your score reached the cutoff')
        + ' · ' + qualified + '/' + comparable.length;
      return `<article class="card admission-card">
      <h3>${esc(programLabel(group.id))}</h3>
      ${matched ? `<p><strong>${matched}</strong></p>` : ''}
      ${history.map(entry=>`<p><strong>${category} · ${entry.year}</strong> · ${historical(entry.general,group.exam)}</p>`).join('')}
      ${grantQuery.quota==='rural' ? history.map(entry=>`<p><strong>${t('Ауыл квотасы','Сельская квота','Rural quota')} · ${entry.year}</strong> · ${historical(entry.rural,group.exam)}</p>`).join('') : ''}
      ${grantConditions(group) ? `<p>${grantConditions(group)}</p>` : ''}
      <ul class="admission-programs">${universities.map(({uni,threshold,meets}) => `<li><button onclick="openGrantGroup('${group.id}','${uni.id}')">
        <span>${esc(uni.label[L])}</span><strong>${threshold} ${group.exam==='creative' ? '' : meets ? '✓' : ''}</strong></button></li>`).join('')}</ul>
      ${universities.length ? '' : `<p>${t('Каталогта тиісті ЖОО дерегі жоқ.','В каталоге пока нет данных по вузам этой группы.','No universities for this group are listed yet.')}</p>`}
    </article>`;}).join('') || `<p>${t('Сәйкес бағыт табылмады.','Нет направлений по выбранным условиям.','No matching groups.')}</p>`}`;
}

function renderGrants() {
  const quotas = [
    ['35%',t('Ауыл жастары · ауылдың дамуына арналған бағдарлама топтары',
      'Сельская молодёжь · программы для развития села',
      'Rural youth · program groups supporting rural development')],
    ['5%',t('Төрт және одан көп кәмелетке толмаған бала тәрбиелейтін отбасылардан шыққан балалар',
      'Дети из семей с четырьмя и более несовершеннолетними детьми',
      'Children from families with four or more minors')],
    ['3%',t('Кемінде үш жыл толық емес отбасы мәртебесі бар отбасылардан шыққан балалар',
      'Дети из неполных семей с этим статусом не менее трёх лет',
      'Children from single-parent families with at least three years of that status')],
    ['1%',t('Ата-анасынан айырылған немесе қамқорлығынсыз қалған жастар',
      'Дети-сироты и молодёжь, оставшаяся без родительского попечения',
      'Orphans and young people without parental care')],
  ];
  const minimums = [
    [75,t('Педагогика және құқық','Педагогика и право','Education and law')],
    [70,t('Денсаулық сақтау','Здравоохранение','Healthcare')],
    [50,t('Ауыл шаруашылығы, биоресурстар және ветеринария','Сельское хозяйство, биоресурсы и ветеринария','Agriculture, bioresources and veterinary science')],
    [65,t('Ұлттық ЖОО','Национальные вузы','National universities')],
    [50,t('Басқа ЖОО','Другие вузы','Other universities')],
  ];
  $('app').innerHTML = catalogAdmissionNav(8) + `<section class="card admission-intro">
    <h1>${t('Гранттар және ҰБТ','Гранты и поступление','Grants and admissions')}</h1>
    <p>${admissionsIntro()}</p>
    <label class="admission-input">${t('Бағдарлама тобы','Группа образовательных программ','Program group')}
      <select id="grant-group">${groupOptions(admissionsSelection.group,t('Бағыт таңда','Выбери направление','Select a field'))}</select>
    </label></section>
    ${grantSearchFields()}
    <div id="grant-comparison"></div>
    <div class="admission-split">
      <section class="card"><h2>${t('Жалпы ең төменгі шектер · 2026','Общие минимумы · 2026','General minimum scores · 2026')}</h2>
        <dl class="admission-stats">${minimums.map(([score,name]) => '<div><dt>' + name + '</dt><dd>' + score + '</dd></div>').join('')}</dl>
        <p>${t('ҰБТ-да Қазақстан тарихы мен бейіндік пәндерден кемінде 5, оқу және математикалық сауаттылықтан кемінде 3 балл қажет. Шығармашылық бағытқа бөлек тәртіп қолданылады.',
          'На ЕНТ требуется минимум 5 баллов по истории Казахстана и каждому профильному предмету и 3 по каждой из двух грамотностей. Для творческих направлений действует отдельный порядок.',
          'UNT subject minima include 5 in Kazakhstan history and each profile subject and 3 in each literacy section. Creative programs follow a separate procedure.')}</p>
        <p>${t('ЖОО нақты бағдарлама бойынша жоғары шек қоя алады.',
          'Вуз может установить более высокий порог по конкретной группе.',
          'A university can set a higher minimum for a particular group.')}</p>
        <p>${admissionsLink(admissionsSources.unt,t('ҒЖБМ · ҰБТ талаптары','МНВО · Условия ЕНТ','Ministry · UNT rules'))}</p>
      </section>
      <section class="card"><h2>${t('Грантқа өтінім беру','Как подать на грант','How to apply for a grant')}</h2>
        <p>${t('2026 жылғы мемлекеттік грант конкурсына өтінім 13–20 шілдеде қабылданды.',
          'В 2026 году заявки на государственный грант принимали 13–20 июля.',
          'Applications for the 2026 state grant competition ran from 13 to 20 July.')}</p>
        <ol>
          <li>${t('ҰБТ бейіндік пәндерін бағдарлама тобымен салыстыр.',
            'Сверь профильные предметы ЕНТ с группой программ.','Match your UNT profile subjects to a program group.')}</li>
          <li>${t('Жеке куәлік, ҰБТ сертификаты, 3×4 фото және білім туралы құжатты дайында. Квотаға құжат қажет болуы мүмкін.',
            'Подготовь удостоверение личности, сертификат ЕНТ, фото 3×4 и аттестат или диплом. Для квоты может потребоваться подтверждение.',
            'Prepare ID, the UNT certificate, a 3×4 photo and your school or college credential. A quota may require supporting documents.')}</li>
          <li>${t('eGov немесе қабылдау комиссиясы арқылы өтінім бер. Пәндер сәйкес болса, төрт топқа дейін таңдауға болады.',
            'Подай заявление через eGov или приёмную комиссию. При совпадении профильных предметов можно указать до четырёх групп.',
            'Apply through eGov or an admissions office. Up to four groups can be chosen when the profile subjects match.')}</li>
        </ol>
        <p>${admissionsLink(admissionsSources.ministry,t('ҒЖБМ · Қабылдау 2026','МНВО · Приём 2026','Ministry · 2026 intake'))} ·
          ${admissionsLink(admissionsSources.application,'eGov')} ·
          ${admissionsLink(admissionsSources.certificate,t('Нәтижені тексеру','Проверить результат','Check result'))}</p>
      </section>
    </div>
    <section class="card admission-quota"><h2>${t('Қабылдау квоталары','Квоты приёма','Admission quotas')}</h2>
      <p>${t('Мемлекеттік білім беру тапсырысының үлесі. Төменде бірнеше санат көрсетілген.',
        'Доли государственного образовательного заказа. Ниже приведены несколько категорий.',
        'Shares of the state education allocation. A few categories are listed below.')}</p>
      <dl class="admission-stats">${quotas.map(([rate,label]) => '<div><dt>' + label + '</dt><dd>' + rate + '</dd></div>').join('')}</dl>
      <p>${admissionsLink(admissionsSources.quotas,t('«Әділет» · №357 бұйрық және барлық санаттар','«Әділет» · Приказ №357 и все категории','Adilet · Order No. 357 and all categories'))}</p>
    </section>`;
  $('grant-search').onsubmit = event => {
    event.preventDefault();
    Object.assign(grantQuery,Object.fromEntries(new FormData(event.currentTarget)));
    showGrantSearch();
  };
  showGrantSearch();
  $('grant-group').onchange = () => {
    Object.assign(admissionsSelection,{group:$('grant-group').value,university:'',score:''});
    renderGrantComparison();
  };
  renderGrantComparison();
  const results = $('grant-comparison');
  void loadPublishedGrantHistory().then(() => {
    if (!results.isConnected) return;
    if (!results.contains(document.activeElement)) renderGrantComparison();
    if (!$('grant-search-results').contains(document.activeElement)) showGrantSearch();
  });
}
