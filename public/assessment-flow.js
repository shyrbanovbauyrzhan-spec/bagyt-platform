let assessmentView;
let accountAssessments = [];
let assessmentProgressAccount;
const assessmentKey = 'assessment-runs-v1';

function learnerAccountActive() {
  return !!accountSession && ['student','adult'].includes(accountProfile?.role);
}

function assessmentRuns() {
  return learnerAccountActive() ? accountAssessments : load(assessmentKey, []);
}

function assessmentItems(module) {
  if (module === 'interests') {
    return careerPaths.flatMap((career, index) => career.interests.map(prompt => ({ group: index, prompt })));
  }
  return assessmentBank[module].dimensions.flatMap((dimension, index) => dimension.prompts.map(
    (prompt, side) => ({ group: index, prompt, side })));
}

function assessmentTitle(module) {
  return module === 'interests'
    ? t('Қызығушылықтар мен мамандықтар','Интересы и профессии','Interests and careers')
    : assessmentBank[module].title[L];
}

function assessmentProfile(run) {
  const module = run.module;
  const grouping = assessmentItems(module);
  const bipolar = !!assessmentBank[module]?.bipolar;
  const totals = Array.from({length:grouping.at(-1).group+1}, () => 0);
  grouping.forEach(({group, side}, index) => {
    const answer = run.answers[index];
    totals[group] += bipolar && side === 0 ? 4 - answer : answer;
  });
  const labels = module === 'interests' ? careerPaths.map(career => career.names)
    : assessmentBank[module].dimensions.map(dimension => dimension.name);
  const values = labels.map((title, index) => ({title:title[L],index,value:totals[index],
    max:module === 'interests' ? 4 : 8}));
  return values;
}

function assessmentCoreAccess() {
  return !learnerAccountActive() || accountEntitlements.some(item => item.module === 'core' && item.active);
}

async function refreshAssessmentRuns() {
  if (!learnerAccountActive()) return;
  const user = accountSession.user?.id;
  const rows = await assessmentAccountRpc();
  if (accountSession?.user?.id === user) {
    accountAssessments = rows;
    assessmentProgressAccount = user;
  }
}

function renderAssessmentMenu() {
  const runs = assessmentRuns();
  const hasCore = assessmentCoreAccess();
  const modules = ['interests','workstyle','gardner','klimov','ennea','holland'];
  const box = document.createElement('section');
  box.className = 'card assessment-menu';
  box.innerHTML = `<h2>${t('Кәсіби бағдар тесттері','Профориентационные тесты','Career exploration assessments')}</h2>
    <p>${t('Өзін зерттеуге арналған бастапқы сауалнамалар.', 'Пилотные анкеты для самоисследования.', 'Pilot questionnaires for self-exploration.')}</p>
    ${hasCore ? '' : `<p>${t('Тіркелгіде қосымша тесттер үшін негізгі промокод керек.',
      'Для дополнительных тестов в аккаунте нужен основной промокод.',
      'An active core code unlocks additional assessments in your account.')}</p>`}
    <div class="grid">${modules.map(module => {
      const completed = runs.some(run => run.module === module);
      const locked = module !== 'interests' && !hasCore;
      const state = locked && !completed ? t('Промокод қажет','Нужен промокод','Code required')
        : completed ? t('Нәтижені ашу','Открыть результат','View result')
        : module === 'interests' ? t('Анкетаны ашу','Открыть анкету','Open questionnaire')
          : t('Бастау немесе жалғастыру','Начать или продолжить','Start or resume');
      return `<div class="card assessment-tile journey-${module}"><span aria-hidden="true">${assessmentScenes[module].icon}</span><h3>${assessmentTitle(module)}</h3>
        <p>${assessmentItems(module).length} ${t('сұрақ','вопросов','questions')}</p>
        <button data-module="${module}" ${locked && !completed ? 'disabled' : ''}>${state}</button></div>`;
    }).join('')}</div>
    <button id="show-combined-assessments">${t('Жалпы талдау және PDF','Общий результат и PDF','Combined result and PDF')}</button>
    <p id="assessment-menu-status" role="status"></p>`;
  $('app').append(box);
  for (const button of box.querySelectorAll('[data-module]')) {
    button.onclick = () => {
      const run = assessmentRuns().find(item => item.module === button.dataset.module);
      if (run) displayAssessment(run);
      else startAssessment(button.dataset.module);
    };
  }
  $('show-combined-assessments').onclick = openCombinedAssessments;
  if (learnerAccountActive() && assessmentProgressAccount !== accountSession.user?.id) {
    refreshAssessmentRuns().then(() => {
      if (box.isConnected) { box.remove(); renderAssessmentMenu(); }
    }).catch(() => {
      if (box.isConnected) $('assessment-menu-status').textContent = t(
        'Нәтижелер жүктелмеді. Тесттер бөлімін қайта аш.', 'Не удалось загрузить результаты. Открой раздел тестов снова.',
        'Results could not be loaded. Open the Tests section again.');
    });
  }
}

const assessmentGoals = {
  explore: ['Өз қызығушылығымды түсіну','Понять свои интересы','Understand my interests'],
  compare: ['Бағыттарды салыстыру','Сравнить несколько направлений','Compare a few directions'],
  prepare: ['Оқуға түсуге дайындалу','Подготовиться к поступлению','Prepare to apply'],
  change: ['Кәсібімді ауыстыру','Сменить профессию','Change careers'],
};

function assessmentError(message) {
  const status = $('assessment-save-status');
  if (status) status.textContent = message || t(
    'Жауап сақталмады. Қайталап көр.', 'Не удалось сохранить ответ. Попробуй ещё раз.', 'Could not save. Try again.');
}

function assessmentIntakeValue() {
  return learnerAccountActive() ? authenticatedAccountRpc('intake') : Promise.resolve(load('assessment-intake-v1', null));
}

function renderAssessmentIntake(view) {
  const school = learnerAccountActive() ? accountProfile.role === 'student' : view.intake?.grade != null;
  const adultsOnly = learnerAccountActive() && !school;
  const studentOnly = learnerAccountActive() && school;
  $('app').innerHTML = notice() + `<section class="card assessment-form"><h1>${t(
    'Алдымен танысайық','Для начала познакомимся','Tell us about yourself')}</h1>
    <form id="assessment-intake-form" class="account">
      <label>${t('Жасың','Возраст','Age')}<input type="number" name="age" required min="13" max="120" value="${view.intake?.age ?? ''}"></label>
      ${adultsOnly ? '' : `<label>${t('Сынып','Класс','Grade')}<select name="grade" required>
        <option value="" disabled ${view.intake?.grade == null ? 'selected' : ''}>${t('Таңда','Выбери','Choose')}</option>
        ${studentOnly ? '' : `<option value="adult" ${view.intake?.age && view.intake.grade === null ? 'selected' : ''}>${t('Мектепте оқымаймын','Уже не учусь в школе','I no longer attend school')}</option>`}
        ${[8,9,10,11].map(grade => `<option value="${grade}" ${view.intake?.grade === grade ? 'selected' : ''}>${grade}</option>`).join('')}
      </select></label>`}
      <label>${t('Басты мақсатың','Главная цель','Main goal')}<select name="goal" required>
        <option value="" disabled selected>${t('Таңда','Выбери','Choose')}</option>
        ${Object.entries(assessmentGoals).map(([id, label]) => `<option value="${id}" ${view.intake?.goal === id ? 'selected' : ''}>${esc(label[L])}</option>`).join('')}
      </select></label>
      <button class="gold" ${view.pending ? 'disabled' : ''}>${t('Жалғастыру','Продолжить','Continue')}</button>
    </form><p id="assessment-save-status" role="status"></p>
    <button onclick="go(1)">${t('Тесттерге','К тестам','Back to tests')}</button></section>`;
  $('assessment-intake-form').onsubmit = async event => {
    event.preventDefault();
    if (view.pending) return;
    captureAssessmentDraft();
    if (!view.intake.age || !view.intake.goal) return;
    view.pending = true;
    renderAssessmentIntake(view);
    try {
      if (learnerAccountActive()) await authenticatedAccountRpc('intake', {
        p_age: view.intake.age, p_grade: view.intake.grade, p_goal: view.intake.goal,
      });
      else store('assessment-intake-v1', view.intake);
      if (assessmentView === view) await startAssessment(view.module, view.restart);
    } catch {
      view.pending = false;
      if (assessmentView === view) {
        renderAssessmentIntake(view);
        assessmentError();
      }
    }
  };
}

function captureAssessmentDraft() {
  const form = $('assessment-intake-form');
  if (!form || !assessmentView || assessmentView.pending) return;
  const fields = new FormData(form);
  assessmentView.intake = {
    age: Number(fields.get('age')), grade: Number(fields.get('grade')) || null, goal: fields.get('goal'),
  };
}

async function startAssessment(module, restart = false) {
  if (module !== 'interests' && !assessmentCoreAccess()) return;
  const view = { module, restart, pending: false, values: [], submission: crypto.randomUUID(), revision: 0 };
  view.render = () => {
    $('app').innerHTML = card(assessmentTitle(module),
      t('Жүктелуде…','Загрузка…','Loading…'));
  };
  assessmentView = view;
  view.render();
  try {
    const intake = await assessmentIntakeValue();
    if (assessmentView !== view) return;
    if (!intake) {
      view.render = () => renderAssessmentIntake(view);
      view.render();
      return;
    }
    const draft = learnerAccountActive()
      ? await authenticatedAccountRpc('assessment_draft', {p_module: module})
      : load('assessment-draft-' + module, null);
    if (assessmentView !== view) return;
    if (draft) {
      view.revision = draft.revision;
      if (!restart && !draft.completed && draft.submission) {
        view.values = draft.answers;
        view.submission = draft.submission;
      }
    }
    view.render = () => renderAssessmentForm(view);
    view.render();
  } catch {
    if (assessmentView !== view) return;
    view.render = () => {
      $('app').innerHTML = card(assessmentTitle(module),
        t('Сақталған жауаптар жүктелмеді.','Не удалось загрузить сохранённые ответы.','Saved answers could not be loaded.'),
        `startAssessment('${module}',${restart})`, t('Қайталау','Повторить','Retry'));
    };
    view.render();
  }
}

async function advanceAssessment(view, answer) {
  if (view.pending) return;
  const values = answer === undefined ? view.values : [...view.values, answer];
  const needSave = answer !== undefined;
  const owner = accountSession?.user?.id;
  view.pending = true;
  view.render();
  try {
    if (needSave) {
      const draft = learnerAccountActive()
        ? await authenticatedAccountRpc('assessment_draft', {
          p_module: view.module, p_answers: values, p_submission: view.submission, p_revision: view.revision,
        })
        : {saved:true, revision:view.revision+1, answers: values, submission:view.submission};
      if (accountSession?.user?.id !== owner) return;
      if (draft.saved !== true) {
        view.pending = false;
        if (assessmentView === view) {
          view.render();
          assessmentError(t('Басқа құрылғыда жаңа жауаптар бар. Тестті қайта аш.',
            'На другом устройстве есть более свежие ответы. Открой тест заново.',
            'Newer answers exist on another device. Reopen the test.'));
          document.querySelectorAll('.journey-options button, #finish-assessment').forEach(button => button.disabled = true);
        }
        return;
      }
      if (!owner) store('assessment-draft-' + view.module, draft);
      view.values = values;
      view.revision = draft.revision;
    }
    if (values.length === assessmentItems(view.module).length && assessmentView === view) {
      let result = {module:view.module, version:1, answers:values, completed_at:new Date().toISOString()};
      if (learnerAccountActive()) {
        const rows = await assessmentAccountRpc({
          p_module: view.module, p_answers: values, p_submission: view.submission,
        });
        if (accountSession?.user?.id !== owner) return;
        accountAssessments = rows;
        assessmentProgressAccount = owner;
        result = rows.find(row => row.module === view.module);
      } else {
        store(assessmentKey, [result, ...assessmentRuns().filter(run => run.module !== view.module)]);
        store('assessment-draft-' + view.module, null);
      }
      if (assessmentView === view) displayAssessment(result);
    }
  } catch {
    if (assessmentView === view) {
      view.pending = false;
      view.render();
      assessmentError();
      return;
    }
  } finally {
    if (view.pending) {
      view.pending = false;
      if (assessmentView === view) view.render();
    }
  }
}

function renderAssessmentForm(view) {
  const items = assessmentItems(view.module);
  const scene = assessmentScenes[view.module];
  const index = view.values.length;
  const current = items[index];
  const labels = view.module === 'interests'
    ? [t('Қызық емес','Неинтересно','Not interested'),t('Әлі білмеймін','Пока не знаю','Unsure'),t('Қызық','Интересно','Interested')]
    : [t('Мүлде келіспеймін','Совсем не согласен','Strongly disagree'),t('Келіспеймін','Скорее не согласен','Disagree'),
      t('Бейтарап','Нейтрально','Neutral'),t('Келісемін','Скорее согласен','Agree'),
      t('Толық келісемін','Полностью согласен','Strongly agree')];
  $('app').innerHTML = notice() + `<section class="card assessment-journey journey-${view.module}">
    <div class="journey-hero"><div><p>${assessmentTitle(view.module)}</p><h1>${esc(scene.title[L])}</h1></div>
      <span aria-hidden="true">${scene.icon}</span></div>
    <div class="journey-progress"><progress max="${items.length}" value="${index}" aria-label="${t('Ілгерілеу','Прогресс','Progress')}"></progress>
      <span>${index} / ${items.length}</span><strong>${index * 10} HP</strong></div>
    ${current ? `<h2 id="journey-question" tabindex="-1">${esc(current.prompt[L])}</h2>
      <div class="journey-options">${labels.map((label,n) => `<button data-answer="${n}" ${view.pending ? 'disabled' : ''}>${label}</button>`).join('')}</div>`
      : `<button id="finish-assessment" class="gold" ${view.pending ? 'disabled' : ''}>${t(
        'Нәтижені көру','Открыть результат','See result')}</button>`}
    <p id="assessment-save-status" role="status">${view.pending ? t('Сақталуда…','Сохраняю…','Saving…') : ''}</p>
    <button onclick="go(1)">${t('Тесттерге оралу','К тестам','Back to tests')}</button></section>`;
  for (const button of $('app').querySelectorAll('[data-answer]')) {
    button.onclick = () => advanceAssessment(view, Number(button.dataset.answer));
  }
  if (!current) $('finish-assessment').onclick = () => advanceAssessment(view);
  if (!view.pending) $('journey-question')?.focus();
}

function displayAssessment(run) {
  assessmentView = { render: () => displayAssessment(run) };
  const scene = assessmentScenes[run.module];
  const source = assessmentSources[run.module];
  $('app').innerHTML = `<section class="card assessment-journey journey-${run.module}">
    <div class="journey-hero"><div><p>${esc(scene.title[L])} · ${assessmentItems(run.module).length * 10} HP</p>
      <h1>${assessmentTitle(run.module)}</h1></div><img src="assets/${scene.portrait}" alt=""></div>
    ${assessmentInsightMarkup(run)}
    ${source ? `<p><a href="${source}" target="_blank" rel="noopener noreferrer">${t(
      'Әдістеменің негізі','Об основе методики','About the underlying framework')}</a></p>` : ''}
    <button onclick="openCombinedAssessments()">${t('Жалпы талдау','Общий результат','Combined result')}</button>
    ${run.module === 'interests' || assessmentCoreAccess() ? `<button onclick="startAssessment('${run.module}')">${t(
      'Қайта өту','Пройти снова','Retake')}</button>` : ''}
    <button onclick="go(1)">${t('Кері оралу','К тестам','Back to tests')}</button>
  </section>`;
}

function localQabiletSummary() {
  const { answers } = qabiletRead();
  return answers.length === qabiletBank.questions.length ? {
    scores: qabiletScores(answers), total: answers.length, answered: answers.filter(choice => choice !== null).length,
  } : undefined;
}

async function openCombinedAssessments() {
  const view = { render: showLoading };
  assessmentView = view;
  function showLoading() {
    $('app').innerHTML = card(t('Жалпы талдау','Общий результат','Combined result'),
      t('Нәтижелер жүктелуде…','Загружаем результаты…','Loading results…'));
  }
  showLoading();
  try {
    let qabilet;
    if (learnerAccountActive()) {
      await refreshAssessmentRuns();
      const state = await qabiletAccountRpc('attempt', {p_action:'state'});
      if (state.status === 'completed') qabilet = state.report;
    } else {
      qabilet = localQabiletSummary();
    }
    if (assessmentView !== view) return;
    const runs = assessmentRuns();
    const additional = runs.filter(item => item.module !== 'interests');
    if (!runs.some(item => item.module === 'interests') || additional.length + Number(!!qabilet) < 2) {
      view.render = () => {
        $('app').innerHTML = card(t('Жалпы талдау','Общий результат','Combined result'),
          t('Алдымен қызығушылық сауалнамасын және кемінде екі тестті орында.',
            'Сначала заполни анкету интересов и пройди минимум два теста.',
            'Complete the interests questionnaire and at least two assessments first.'),
          'go(1)', t('Тесттерге','К тестам','Tests'));
      };
      view.render();
      return;
    }
    view.render = () => renderPortfolioReport({qabilet,runs,student:learnerAccountActive() ? accountProfile.name : ''});
    view.render();
  } catch {
    if (assessmentView === view) {
      view.render = () => {
        $('app').innerHTML = card(t('Жалпы талдау','Общий результат','Combined result'),
          t('Нәтижелер жүктелмеді.','Не удалось загрузить результаты.','Could not load results.'),
          'openCombinedAssessments()', t('Қайталау','Повторить','Retry'));
      };
      view.render();
    }
  }
}
