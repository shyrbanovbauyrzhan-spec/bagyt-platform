let connectedQabilet;
let qabiletRefreshSession;

async function authenticatedAccountRpc(name, args = {}) {
  const session = accountSession;
  if (!session) throw new Error('Sign in required');
  if (session.refresh_token && session.expires_at <= Date.now() / 1000 + 60) {
    if (qabiletRefreshSession?.session !== session) {
      const pending = accountRequest('/auth/v1/token?grant_type=refresh_token', {
        refresh_token: session.refresh_token,
      }).then(refreshed => {
        if (accountSession === session) accountSession = accountSessionWithExpiry(refreshed);
      }).catch(error => {
        if (accountSession === session && [400, 401].includes(error.status)) clearAccount();
        throw error;
      }).finally(() => {
        if (qabiletRefreshSession?.session === session) qabiletRefreshSession = undefined;
      });
      qabiletRefreshSession = { session, pending };
    }
    await qabiletRefreshSession.pending;
    if (accountSession?.user?.id !== session.user?.id || !accountSession) {
      throw new Error('Account changed');
    }
  }
  return accountRpc(name, args);
}

function qabiletAccountRpc(name, args) {
  return authenticatedAccountRpc('qabilet_' + name, args);
}

function assessmentAccountRpc(args) {
  return authenticatedAccountRpc('assessment_results', args);
}

function openConnectedQabilet() {
  qabiletPause();
  const view = {};
  connectedQabilet = view;
  requestConnectedQabilet(view, 'state');
}

async function requestConnectedQabilet(view, action, item, choice) {
  if (connectedQabilet !== view || view.pending) return;
  view.pending = true;
  view.retry = undefined;
  if (action !== 'answer') renderConnectedQabilet(view);
  try {
    const state = await qabiletAccountRpc('attempt', {
      p_action: action, p_item: item ?? null, p_choice: choice ?? null,
    });
    if (connectedQabilet !== view) return;
    view.state = state;
    view.deadline = Date.now() + state.remaining_ms;
    view.pending = false;
    if (action === 'answer' && state.status === 'ready' && state.item === item + 1) {
      qabiletAdvance = setTimeout(() => requestConnectedQabilet(view, 'next', state.item), 500);
      return;
    }
  } catch {
    if (connectedQabilet !== view) return;
    view.pending = false;
    view.retry = () => requestConnectedQabilet(view, action, item, choice);
  }
  renderConnectedQabilet(view);
}

function renderConnectedQabilet(view) {
  clearInterval(qabiletTick);
  const total = qabiletBank.questions.length;
  const state = view.state;
  if (view.pending) {
    renderQabiletAccountCard(t('Жүктелуде…','Загрузка…','Loading…'));
    return;
  }
  if (view.retry) {
    if (!accountSession) {
      go(6);
      return;
    }
    renderQabiletAccountCard(t('Сақталған әрекетті растау мүмкін болмады. Қайталап көріңіз.',
      'Не удалось подтвердить последнее действие. Попробуй ещё раз.',
      'Could not confirm the last action. Please retry.'),
    t('Қайталау','Повторить','Retry'), view.retry);
    return;
  }
  if (state.status === 'question') {
    renderQabiletQuestion(state.item - 1, total, view.deadline, 6,
      choice => requestConnectedQabilet(view, 'answer', state.item, choice ?? 0));
  } else if (state.status === 'break') {
    renderQabiletBreak(state.item - 1, total, 6,
      () => requestConnectedQabilet(view, 'next', state.item));
  } else if (state.status === 'ready') {
    const first = state.item === 1;
    const details = first
      ? t('210 жұп · 13+. Әр жұпқа 30 секунд беріледі. Әр 25 жұптан кейін үзіліс жасай аласың. Жауаптар тіркелгіңде сақталады.',
        '210 пар · 13+. На пару даётся 30 секунд. После каждых 25 пар можно сделать перерыв. Ответы сохраняются в аккаунте.',
        '210 pairs · ages 13+. Each pair allows 30 seconds. Take a break after every 25 pairs. Your answers are saved to your account.')
      : t('Сақталған жерден жалғастыра аласың.', 'Можно продолжить с места, где ты остановился.', 'Resume from where you left off.');
    renderQabiletAccountCard(details, first ? t('Бастау','Начать','Start') : t('Жалғастыру','Продолжить','Resume'),
      () => requestConnectedQabilet(view, 'next', state.item));
  } else if (state.status === 'completed') {
    connectedQabilet = undefined;
    renderQabiletSummary(state.report, { account: true });
  } else {
    renderQabiletAccountCard(t('Тестті тапсыру үшін белсенді QABILET промокоды қажет.',
      'Для прохождения нужен активный промокод QABILET.', 'An active QABILET code is required to take the test.'));
  }
}

function renderQabiletAccountCard(text, label, action) {
  $('app').innerHTML = notice() + `<section class="card qabilet-stage"><h1>QABILET</h1>
    <p role="status">${text}</p>
    ${label ? `<button id="qabilet-account-action" class="gold">${label}</button>` : ''}
    <button onclick="go(6)">${t('Кабинетке оралу','В кабинет','Back to account')}</button></section>`;
  if (label) $('qabilet-account-action').onclick = action;
}

function renderCounselorQabilet(area) {
  const section = document.createElement('section');
  area.append(section);
  section.innerHTML = `<h2>${t('Оқушылардың QABILET нәтижелері','Результаты QABILET учеников','Students’ QABILET results')}</h2>
    <button>${t('Нәтижелерді көрсету','Показать результаты','Show results')}</button>
    <div id="qabilet-counselor-list"></div>`;
  section.querySelector('button').onclick = () => loadCounselorQabilet(section, 0);
}

async function loadCounselorQabilet(section, offset) {
  const list = section.querySelector('#qabilet-counselor-list');
  const trigger = section.querySelector('button');
  const loading = t('Жүктелуде…','Загрузка…','Loading…');
  trigger.disabled = true;
  list.textContent = loading;
  function button(label, action) {
    const control = document.createElement('button');
    control.textContent = label;
    control.onclick = action;
    return control;
  }
  try {
    const results = await qabiletAccountRpc('counselor_results', { p_offset: offset });
    if (!section.isConnected) return;
    list.replaceChildren();
    if (results.length === 0) {
      list.textContent = t('Аяқталған тесттер жоқ.','Завершённых тестов нет.','No completed tests.');
    } else {
      const entries = document.createElement('ul');
      for (const row of results.slice(0, 25)) {
        const entry = document.createElement('li');
        const control = button([row.student, row.class_name, accountDate(row.completed_at)].filter(Boolean).join(' · '),
          () => openCounselorQabilet(list, row.id, control));
        entry.append(control);
        entries.append(entry);
      }
      list.append(entries);
    }
    if (offset > 0) list.append(button(t('Алдыңғы','Назад','Previous'), () => loadCounselorQabilet(section, offset - 25)));
    if (results.length > 25) list.append(button(t('Келесі','Дальше','Next'), () => loadCounselorQabilet(section, offset + 25)));
  } catch {
    if (section.isConnected) list.textContent = t('Нәтижелер жүктелмеді.','Не удалось загрузить результаты.','Could not load results.');
  } finally {
    trigger.disabled = false;
  }
}

async function openCounselorQabilet(list, attemptId, button) {
  button.disabled = true;
  list.querySelector('[role="status"]')?.remove();
  try {
    const result = await qabiletAccountRpc('counselor_results', { p_attempt: attemptId });
    if (!button.isConnected) return;
    if (!result) throw new Error('Report unavailable');
    renderQabiletSummary(result.report, {
      account: true, student: result.student, className: result.class_name, completedAt: result.completed_at,
    });
  } catch {
    if (button.isConnected) {
      const message = document.createElement('p');
      message.setAttribute('role', 'status');
      message.textContent = t('Есеп қолжетімсіз.','Отчёт недоступен.','Report unavailable.');
      list.append(message);
    }
  } finally {
    button.disabled = false;
  }
}
