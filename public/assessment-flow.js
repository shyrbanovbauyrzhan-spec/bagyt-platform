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
  const modules = ['interests', ...Object.keys(assessmentBank)];
  const box = document.createElement('section');
  box.className = 'card assessment-menu';
  box.innerHTML = `<h2>${t('Қосымша тесттер','Дополнительные тесты','Additional assessments')}</h2>
    <p>${t('Өзін зерттеуге арналған бастапқы сауалнамалар.', 'Пилотные анкеты для самоисследования.', 'Pilot questionnaires for self-exploration.')}</p>
    ${hasCore ? '' : `<p>${t('Тіркелгіде қосымша тесттер үшін негізгі промокод керек.',
      'Для дополнительных тестов в аккаунте нужен основной промокод.',
      'An active core code unlocks additional assessments in your account.')}</p>`}
    <div class="grid">${modules.map(module => {
      const completed = runs.some(run => run.module === module);
      const locked = module !== 'interests' && !hasCore;
      const state = locked && !completed ? t('Промокод қажет','Нужен промокод','Code required')
        : completed ? t('Нәтижені ашу','Открыть результат','View result')
        : t('Анкетаны ашу','Открыть анкету','Open questionnaire');
      return `<div class="card"><h3>${assessmentTitle(module)}</h3>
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

function startAssessment(module) {
  if (module !== 'interests' && !assessmentCoreAccess()) return;
  assessmentView = { module, values: [], submission: crypto.randomUUID(), render: renderAssessmentForm };
  renderAssessmentForm();
}

function captureAssessmentDraft() {
  const form = $('assessment-form');
  if (assessmentView?.render === renderAssessmentForm && form) {
    assessmentView.values = Array.from(new FormData(form).values());
  }
}

function renderAssessmentForm() {
  const view = assessmentView;
  const items = assessmentItems(view.module);
  const labels = view.module === 'interests'
    ? [t('Қызық емес','Неинтересно','Not interested'),t('Әлі білмеймін','Пока не знаю','Unsure'),t('Қызық','Интересно','Interested')]
    : [t('Мүлде келіспеймін','Совсем не согласен','Strongly disagree'),t('Келіспеймін','Скорее не согласен','Disagree'),
      t('Бейтарап','Нейтрально','Neutral'),t('Келісемін','Скорее согласен','Agree'),
      t('Толық келісемін','Полностью согласен','Strongly agree')];
  $('app').innerHTML = notice() + `<section class="card assessment-form">
    <h1>${assessmentTitle(view.module)}</h1>
    <form id="assessment-form" class="account">
      ${items.map(({prompt}, i) => `<label>${i + 1}. ${esc(prompt[L])}<select name="q${i}" required>
      <option value="">${t('Таңда','Выбери','Select')}</option>
      ${labels.map((name, n) => `<option value="${n}" ${view.values[i] === String(n) ? 'selected' : ''}>${name}</option>`).join('')}
      </select></label>`).join('')}
      <button class="gold" ${view.pending ? 'disabled' : ''}>${t('Нәтижені көру','Посмотреть результат','See result')}</button>
    </form><p id="assessment-save-status" role="status"></p>
    <button onclick="go(1)">${t('Тесттерге оралу','К тестам','Back to tests')}</button>
  </section>`;
  $('assessment-form').onsubmit = async event => {
    event.preventDefault();
    if (view.pending) return;
    captureAssessmentDraft();
    if (view.values.length !== items.length || view.values.some(answer => answer === '')) return;
    const answers = view.values.map(Number);
    const module = view.module;
    let result = {module, version:1, answers, completed_at:new Date().toISOString()};
    try {
      if (learnerAccountActive()) {
        view.pending = true;
        event.currentTarget.querySelector('button').disabled = true;
        const owner = accountSession.user?.id;
        const rows = await assessmentAccountRpc({
          p_module: module, p_answers: answers, p_submission: view.submission,
        });
        if (accountSession?.user?.id !== owner) return;
        accountAssessments = rows;
        assessmentProgressAccount = owner;
        result = rows.find(row => row.module === module);
      } else {
        store(assessmentKey, [result, ...assessmentRuns().filter(run => run.module !== module)]);
      }
      if (assessmentView === view) displayAssessment(result);
    } catch {
      if (assessmentView === view) {
        $('assessment-save-status').textContent = t(
          'Нәтиже сақталмады. Қайталап көр.', 'Не удалось сохранить результат. Попробуй ещё раз.',
          'Could not save the result. Please retry.');
      }
    } finally {
      view.pending = false;
      if (assessmentView === view) $('assessment-form').querySelector('button').disabled = false;
    }
  };
}

function displayAssessment(run) {
  assessmentView = { render: () => displayAssessment(run) };
  const bipolar = !!assessmentBank[run.module]?.bipolar;
  $('app').innerHTML = `<section class="card">
    <h1>${assessmentTitle(run.module)}</h1>
    <p>${bipolar ? t('0 — сол жақтағы, 8 — оң жақтағы нұсқаға бейімділік, 4 — тепе-теңдік.',
      '0 — ближе левый вариант, 8 — правый, 4 — баланс.', '0 favors the left option, 8 the right, and 4 indicates balance.')
      : t('Ұпайлар осы сауалнамадағы жауаптарыңды көрсетеді.', 'Баллы отражают ответы в этой анкете.', 'Scores summarize your responses to this questionnaire.')}</p>
    <ul>${assessmentProfile(run).map(({title,value,max}) =>
      `<li>${esc(title)} · <b>${value}/${max}</b></li>`).join('')}</ul>
    <button onclick="openCombinedAssessments()">${t('Жалпы талдау','Общий результат','Combined result')}</button>
    ${run.module === 'interests' || assessmentCoreAccess() ? `<button onclick="startAssessment('${run.module}')">${t('Қайта өту','Пройти снова','Retake')}</button>` : ''}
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
