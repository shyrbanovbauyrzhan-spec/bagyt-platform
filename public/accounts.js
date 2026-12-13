let accountSession;
let accountProfile;
let accountCodes = [];
let accountRecipients = [];
let newCodes = [];
let accountEntitlements = [];
let standaloneEntry = false;

function openStandalone() {
  standaloneEntry = true;
  go(6);
}

function linkedAccountTitle() {
  return standaloneEntry ? 'QABILET — Powered by BAĞYT'
    : t('Кабинетке кіру', 'Вход в кабинет', 'Sign in');
}

async function accountRequest(path, body, token) {
  const { url, key } = window.bagytConfig;
  const response = await fetch(url + path, {
    method: 'POST',
    headers: {
      apikey: key,
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) {
    if (token && token === accountSession?.access_token && response.status === 401) clearAccount();
    const error = new Error('Account request failed');
    error.status = response.status;
    throw error;
  }
  return data;
}

function accountRpc(name, body = {}) {
  return accountRequest('/rest/v1/rpc/bagyt_platform_' + name, body, accountSession?.access_token);
}

function accountSessionWithExpiry(session) {
  const expiresAt = Number(session.expires_at);
  if (expiresAt > 0) return { ...session, expires_at: expiresAt };
  return { ...session, expires_at: Date.now() / 1000 + Number(session.expires_in || 0) };
}

function clearAccount() {
  accountSession = undefined;
  accountProfile = undefined;
  accountCodes = [];
  accountRecipients = [];
  newCodes = [];
  accountEntitlements = [];
  accountAssessments = [];
  assessmentProgressAccount = undefined;
}

async function loadAccountDashboard() {
  accountProfile = await accountRpc('profile');
  if (!accountProfile) return;
  if (['admin', 'counselor'].includes(accountProfile.role)) {
    accountCodes = await accountRpc('codes');
  }
  if (accountProfile.role === 'admin') accountRecipients = await accountRpc('recipients');
  if (['student', 'adult'].includes(accountProfile.role)) {
    accountEntitlements = await accountRpc('entitlements');
  }
}

function accountStatusLabels() {
  return {
    available: t('Қолданылмаған', 'Не использован', 'Available'),
    used: t('Қолданылған', 'Использован', 'Used'),
    expired: t('Мерзімі өткен', 'Истёк', 'Expired'),
    revoked: t('Қайтарылған', 'Отозван', 'Revoked'),
  };
}

function accountDate(value) {
  return new Intl.DateTimeFormat(['kk-KZ', 'ru-KZ', 'en-GB'][L], {
    dateStyle: 'medium',
    timeZone: 'Asia/Almaty',
  }).format(new Date(value));
}

function renderLinkedAccount(message = '') {
  const app = $('app');
  app.innerHTML = notice() + '<p><button onclick="go(5)">' + t('Демо кабинеттер', 'Демо кабинетов', 'Demo accounts') + '</button></p><section class="card account"><div id="account-content"></div><p id="account-message" role="status"></p></section>';
  const area = $('account-content');
  $('account-message').textContent = message;

  if (!accountSession) {
    area.innerHTML = `<h1>${linkedAccountTitle()}</h1>
      <form id="account-form">
        <label>Email<input type="email" name="email" autocomplete="username" required></label>
        <label>${t('Құпиясөз', 'Пароль', 'Password')}<input type="password" name="password" autocomplete="current-password" required></label>
        <button class="gold">${t('Кіру', 'Войти', 'Sign in')}</button>
      </form><button id="open-registration">${t('Тіркелу','Регистрация','Create account')}</button>`;
    if (classroomInviteToken()) area.prepend(classroomDisclosure());
    $('open-registration').onclick = () => renderRegistration(area);
    $('account-form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      form.querySelector('button').disabled = true;
      try {
        const fields = new FormData(form);
        const session = await accountRequest('/auth/v1/token?grant_type=password', {
          email: fields.get('email'),
          password: fields.get('password'),
        });
        accountSession = accountSessionWithExpiry(session);
        await loadAccountDashboard();
        if (page === 6) renderLinkedAccount();
      } catch {
        clearAccount();
        if (page === 6) renderLinkedAccount(t('Кіру мүмкін болмады.', 'Не удалось войти.', 'Sign-in failed.'));
      }
    });
    return;
  }

  area.innerHTML = `<div class="account-header"><h1 id="account-title"></h1><button id="account-exit">${t('Шығу', 'Выйти', 'Sign out')}</button></div>`;
  $('account-title').textContent = accountProfile?.name ?? t('Кабинет', 'Кабинет', 'Account');
  $('account-exit').addEventListener('click', async () => {
    const token = accountSession.access_token;
    clearAccount();
    renderLinkedAccount();
    try { await accountRequest('/auth/v1/logout?scope=local', {}, token); } catch {}
  });

  if (!accountProfile) {
    renderLearnerProfile(area);
    return;
  }

  void renderCatalogEditor(area);

  if (['student', 'adult'].includes(accountProfile.role)) {
    if (accountProfile.role === 'student') renderLearnerClassroom(area);
    if (standaloneEntry) {
      area.insertAdjacentHTML('beforeend', `<h2>QABILET — Powered by BAĞYT</h2><p>${t(
        'Жеке QABILET промокодын енгізіңіз.',
        'Введите отдельный промокод QABILET.',
        'Enter your standalone QABILET code.'
      )}</p>`);
    }
    area.insertAdjacentHTML('beforeend', `<form id="account-form"><label>${t('Промокод', 'Промокод', 'Access code')}<input name="code" maxlength="40" autocomplete="off" required></label><button class="gold">${t('Іске қосу', 'Активировать', 'Activate')}</button></form>`);
    $('account-form').addEventListener('submit', async event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      event.currentTarget.querySelector('button').disabled = true;
      await accountAction(async () => {
        const route = standaloneEntry ? 'redeem_standalone' : 'redeem';
        const module = await accountRpc(route, {
          p_code: data.get('code'),
        });
        return module
          ? t('Код іске қосылды.', 'Код активирован.', 'Code activated.') + ' ' + moduleName(module)
          : t('Бұл кодты іске қосу мүмкін болмады.', 'Этот код не удалось активировать.', 'This code could not be activated.');
      });
    });
    const savedQabilet = document.createElement('button');
    savedQabilet.textContent = t('QABILET · Тіркелгіде сақтау', 'QABILET · С сохранением в аккаунте', 'QABILET · Save to account');
    savedQabilet.onclick = openConnectedQabilet;
    area.append(savedQabilet);
    const allTests = document.createElement('button');
    allTests.textContent = t('Барлық тесттер және жалпы талдау','Все тесты и общий результат','All tests and combined results');
    allTests.onclick = () => go(1);
    area.append(allTests);

    if (accountEntitlements.length) {
      const heading = document.createElement('h2');
      heading.textContent = t('Тесттерге қолжетімділік', 'Доступ к тестам', 'Test access');
      const list = document.createElement('ul');
      for (const entry of accountEntitlements) {
        const item = document.createElement('li');
        const description = document.createElement('span');
        const status = entry.active
          ? t('Белсенді', 'Активен', 'Active')
          : t('Белсенді емес', 'Неактивен', 'Inactive');
        description.textContent = moduleName(entry.module) + ' · ' + status + ' · '
          + accountDate(new Date(entry.expires_at).getTime() - 1);
        item.append(description);
        if (entry.active) {
          const open = document.createElement('button');
          open.textContent = t('Демо тесттерді көру', 'Открыть демо тестов', 'View test demos');
          open.addEventListener('click', () => go(1));
          item.append(open);
        }
        list.append(item);
      }
      area.append(heading, list);
    }
    return;
  }

  if (!['admin', 'counselor'].includes(accountProfile.role)) return;
  if (accountProfile.role === 'counselor') {
    renderCounselorRoster(area);
    renderCounselorQabilet(area);
  }


  if (accountProfile.role === 'admin') {
    renderAdminCodeRequests(area);
    area.insertAdjacentHTML('beforeend', `<details><summary>${t('Маман мен мектепті бекіту', 'Закрепить профориентолога за школой', 'Assign a counselor to a school')}</summary>
      <form id="school-form">
        <label>${t('Мектеп', 'Школа', 'School')}<input name="school" maxlength="150" required></label>
        <label>${t('Маманның аты-жөні', 'Имя и фамилия специалиста', 'Counselor’s name')}<input name="name" maxlength="100" required></label>
        <label>Email<input name="email" type="email" required></label>
        <button>${t('Бекіту', 'Закрепить', 'Assign')}</button>
      </form>
    </details>`);
    $('school-form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const submit = form.querySelector('button');
      submit.disabled = true;
      await accountAction(async () => {
        const assigned = await accountRpc('assign_school', {
          p_school: data.get('school'),
          p_email: data.get('email'),
          p_name: data.get('name'),
        });
        return assigned
          ? t('Маман мектепке бекітілді.', 'Профориентолог закреплён за школой.', 'Counselor assigned to the school.')
          : t('Маманның расталған аккаунтын тексеріңіз.', 'Проверьте подтверждённый аккаунт специалиста.', 'Check the counselor’s verified account.');
      });
      submit.disabled = false;
    });
  }

  if (accountProfile.role === 'admin' && accountRecipients.length) {
    area.insertAdjacentHTML('beforeend', `<form id="account-form">
      <label>${t('Мектеп және маман', 'Школа и профориентолог', 'School and counselor')}<select name="recipient" id="account-recipient" required></select></label>
      <label>${t('Модуль', 'Модуль', 'Module')}<select name="module"><option value="qabilet">QABILET</option><option value="core">${moduleName('core')}</option></select></label>
      <label>${t('Код саны', 'Количество кодов', 'Number of codes')}<input name="count" type="number" value="1" min="1" max="100" required></label>
      <button class="gold">${t('Код шығару', 'Выпустить коды', 'Issue codes')}</button>
    </form>`);
    accountRecipients.forEach((row, index) => {
      $('account-recipient').add(new Option(row.school + ' · ' + row.counselor, index));
    });
    $('account-form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const selected = accountRecipients[Number(data.get('recipient'))];
      const submit = form.querySelector('button');
      submit.disabled = true;
      await accountAction(async () => {
        newCodes = await accountRpc('issue', {
          p_counselor: selected.counselor_id,
          p_school: selected.school_id,
          p_module: data.get('module'),
          p_count: Number(data.get('count')),
        });
        return t('Кодтар шығарылды.', 'Коды выпущены.', 'Codes issued.');
      });
      submit.disabled = false;
    });
  } else if (accountProfile.role === 'admin') {
    area.insertAdjacentHTML('beforeend', `<p>${t('Код шығару үшін мектепке маман бекітілуі керек.', 'Для выпуска кодов нужен профориентолог, закреплённый за школой.', 'Assign a counselor to a school to issue codes.')}</p>`);
  }

  if (accountProfile.role === 'admin') {
    area.insertAdjacentHTML('beforeend', `<details>
      <summary>${t('QABILET: мектепке байланыссыз кодтар', 'QABILET: коды без привязки к школе', 'QABILET: codes without a school')}</summary>
      <form id="standalone-form">
        <label>${t('Код саны', 'Количество кодов', 'Number of codes')}<input name="count" type="number" value="1" min="1" max="100" required></label>
        <button class="gold">${t('Код шығару', 'Выпустить коды', 'Issue codes')}</button>
      </form>
    </details>`);
    $('standalone-form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const fields = new FormData(form);
      form.querySelector('button').disabled = true;
      await accountAction(async () => {
        newCodes = await accountRpc('issue_standalone', { p_count: Number(fields.get('count')) });
        return t('QABILET кодтары шығарылды.', 'Коды QABILET выпущены.', 'QABILET codes issued.');
      });
    });
  }

  if (newCodes.length) {
    area.insertAdjacentHTML('beforeend', `<h2>${t('Жаңа кодтар', 'Новые коды', 'New codes')}</h2><ul id="new-codes"></ul>`);
    for (const row of newCodes) {
      const item = document.createElement('li');
      const token = document.createElement('code');
      token.textContent = row.code;
      item.append(token);
      $('new-codes').append(item);
    }
  }

  area.insertAdjacentHTML('beforeend', `<h2>${t('Промокодтар', 'Промокоды', 'Access codes')}</h2><ul id="account-codes"></ul>`);
  if (!accountCodes.length) {
    $('account-codes').textContent = t('Кодтар әлі жоқ.', 'Кодов пока нет.', 'No codes yet.');
  }
  for (const row of accountCodes) {
    const item = document.createElement('li');
    const description = document.createElement('div');
    const status = document.createElement('span');
    description.textContent = [moduleName(row.module), row.school, row.counselor].filter(Boolean).join(' · ');
    status.className = 'status ' + row.status;
    status.textContent = accountStatusLabels()[row.status] + ' · ' + accountDate(new Date(row.expires_at).getTime() - 1);
    description.append(document.createElement('br'), status);
    item.append(description);
    if (accountProfile.role === 'admin' && ['available', 'used'].includes(row.status)) {
      const revoke = document.createElement('button');
      revoke.textContent = t('Қайтару', 'Отозвать', 'Revoke');
      revoke.addEventListener('click', async () => {
        revoke.disabled = true;
        await accountAction(async () => {
          const revoked = await accountRpc('revoke', { p_id: row.id });
          if (!revoked) return t('Кодтың күйі өзгерген.', 'Статус кода уже изменился.', 'The code status already changed.');
          return t('Код қайтарылды.', 'Код отозван.', 'Code revoked.');
        });
        revoke.disabled = false;
      });
      item.append(revoke);
    }
    $('account-codes').append(item);
  }
}

function moduleName(module) {
  return module === 'qabilet' ? 'QABILET' : t('Негізгі тесттер', 'Основные тесты', 'Core tests');
}

async function accountAction(action) {
  let message;
  try {
    message = await action();
  } catch {
    if (page === 6) renderLinkedAccount(t('Әрекет орындалмады. Қайталап көріңіз.', 'Действие не выполнено. Попробуйте ещё раз.', 'Action failed. Please try again.'));
    return;
  }
  try {
    await loadAccountDashboard();
  } catch {
    message += ' ' + t('Тізімді жаңарту мүмкін болмады.', 'Не удалось обновить список.', 'The list could not be refreshed.');
  }
  if (page === 6) renderLinkedAccount(message);
}
