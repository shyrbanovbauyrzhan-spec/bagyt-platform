function classroomInviteToken() {
  try {
    const token = new URLSearchParams(location.hash.slice(1)).get('join')
      || sessionStorage.getItem('bagyt-pending-classroom');
    return /^[a-f0-9]{32}$/.test(token) ? token : null;
  } catch {
    return null;
  }
}

function rememberClassroomInvite() {
  const token = classroomInviteToken();
  if (token) sessionStorage.setItem('bagyt-pending-classroom', token);
}

function clearClassroomInvite() {
  sessionStorage.removeItem('bagyt-pending-classroom');
  if (new URLSearchParams(location.hash.slice(1)).has('join')) {
    history.replaceState(history.state, '', location.pathname + location.search);
  }
}

function classroomDisclosure() {
  const note = document.createElement('p');
  note.textContent = t(
    'Маман өтініміңді растаған соң, ол тесттердегі ілгерілеуіңді және тест есептеріңді, соның ішінде QABILET есебін, көре алады.',
    'После подтверждения заявки профориентолог сможет видеть твой прогресс и отчёты по тестам, включая QABILET.',
    'Once your counselor confirms the request, they can see your progress and test reports, including QABILET.');
  return note;
}

function classroomButton(label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.onclick = async () => {
    button.disabled = true;
    try {
      const message = await action();
      if (message && page === 6) $('account-message').textContent = message;
    } catch {
      if (button.isConnected) $('account-message').textContent = t(
        'Әрекет орындалмады.','Действие не выполнено. Попробуй ещё раз.','Action failed. Please try again.');
    } finally {
      button.disabled = false;
    }
  };
  return button;
}

async function renderLearnerClassroom(area) {
  const section = document.createElement('section');
  area.append(section);
  section.innerHTML = `<h2>${t('Профориентолог','Профориентолог','Counselor')}</h2><p role="status"></p>`;
  const status = section.querySelector('p');
  const token = classroomInviteToken();
  try {
    if (token) {
      const accepted = await accountRpc('request_classroom', { p_link: token, p_email: null });
      clearClassroomInvite();
      if (!accepted) status.textContent = t(
        'Сілтеме жарамсыз немесе маман бекітілген.',
        'Ссылка недействительна или профориентолог уже прикреплён.',
        'This link is unavailable, or you already have a counselor.');
    }
    const state = await accountRpc('access_panel');
    if (!section.isConnected) return;
    if (state.linked) {
      status.textContent = t('Маман бекітілді','Подтверждённый профориентолог','Confirmed counselor') + ' · ' + state.linked;
      return;
    }
    if (state.requested) {
      status.textContent = t('Растауды күтіп тұр','Ожидает подтверждения','Awaiting confirmation') + ' · ' + state.requested;
    }
    section.append(classroomDisclosure());
    section.insertAdjacentHTML('beforeend', `<form>
      <label>${t('Маманның email-ы','Email профориентолога','Counselor email')}
        <input name="email" type="email" maxlength="254" required>
      </label>
      <button>${t('Өтінім жіберу','Отправить заявку','Send request')}</button>
    </form>`);
    wireOnboardingForm(section.querySelector('form'), async ({ email }) => {
      const accepted = await accountRpc('request_classroom', { p_link: null, p_email: email });
      if (!accepted) throw new Error('Counselor unavailable');
      if (section.isConnected) renderLinkedAccount();
    }, t('Маман табылмады.','Профориентолог не найден. Проверь email.','Counselor not found. Check the email.'));
    renderLearnerInvite(section);
  } catch {
    status.textContent = t('Өтінім жүктелмеді.','Не удалось загрузить заявку.','Could not load the request.');
  }
}

function classroomSchoolOptions(form, schools) {
  const select = form.querySelector('[name="school"]');
  for (const school of schools) {
    const option = document.createElement('option');
    option.value = school.id;
    option.textContent = school.name;
    select.append(option);
  }
}

function renderCounselorClassroom(area, schools, access, refresh) {
  const section = document.createElement('section');
  area.append(section);
  const school = `<label>${t('Мектеп','Школа','School')}<select name="school" required></select></label>`;
  const grade = `<label>${t('Сынып','Класс','Class')}<input name="grade" maxlength="40" required></label>`;
  section.innerHTML = `<h2>${t('Оқушыларды қосу','Добавить учеников','Add students')}</h2>
    <form data-invite>${school}${grade}<button>${t('Шақыру сілтемесін жасау','Создать ссылку-приглашение','Create invite link')}</button></form>
    <div data-link></div><div data-pending></div>
    <h2>${t('Тест кодтары','Коды для тестов','Test access codes')}</h2>
    <form data-stock>${school}
      <label>${t('Код саны','Количество кодов','Number of codes')}<input name="count" type="number" min="1" max="100" required></label>
      <button>${t('Әкімшіге сұрау жіберу','Запросить коды у администратора','Request codes from administrator')}</button>
    </form>`;

  const invite = section.querySelector('[data-invite]');
  classroomSchoolOptions(invite, schools);
  wireOnboardingForm(invite, async ({ school, grade }) => {
    const token = await accountRpc('create_classroom_link', { p_school: school, p_class: grade });
    const url = new URL(location.href);
    url.search = '';
    url.hash = 'join=' + token;
    const field = document.createElement('input');
    field.readOnly = true;
    field.value = url.href;
    field.setAttribute('aria-label', t('Шақыру сілтемесі','Ссылка-приглашение','Invite link'));
    const copy = classroomButton(t('Көшіру','Скопировать','Copy'), async () => {
      await navigator.clipboard.writeText(url.href);
      return t('Сілтеме көшірілді.','Ссылка скопирована.','Link copied.');
    });
    section.querySelector('[data-link]').replaceChildren(field, copy);
  }, t('Сілтеме жасалмады.','Не удалось создать ссылку.','Could not create invite link.'));

  const stock = section.querySelector('[data-stock]');
  classroomSchoolOptions(stock, schools);
  wireOnboardingForm(stock, async ({ school, count }) => {
    if (!await accountRpc('request_test_codes', { p_school: school, p_count: Number(count) })) {
      throw new Error('School unavailable');
    }
    await refresh();
    $('account-message').textContent = t('Сұрау жіберілді.','Запрос отправлен.','Request sent.');
  }, t('Сұрау жіберілмеді.','Не удалось отправить запрос.','Could not submit request.'));

  for (const student of access.pending) {
    const form = document.createElement('form');
    const name = document.createElement('p');
    name.textContent = [student.student, schools.find(s => s.id === student.school_id)?.name, student.class_name].filter(Boolean).join(' · ');
    form.innerHTML = (student.school_id ? '' : school + grade) + `<button>${t('Оқушыны растау','Подтвердить ученика','Confirm student')}</button>`;
    form.prepend(name);
    if (!student.school_id) classroomSchoolOptions(form, schools);
    section.querySelector('[data-pending]').append(form);
    wireOnboardingForm(form, async ({ school, grade }) => {
      if (!await accountRpc('confirm_classroom', {
        p_student: student.student_id, p_school: school ?? null, p_class: grade ?? null,
      })) throw new Error('Request unavailable');
      await refresh();
      $('account-message').textContent = t('Оқушы расталды.','Ученик подтверждён.','Student confirmed.');
    }, t('Өтінім расталмады.','Не удалось подтвердить ученика.','Could not confirm student.'));
  }

  const codes = document.createElement('ul');
  for (const code of access.codes) {
    const row = document.createElement('li');
    const state = code.state === 'available' ? statusName('ready') : statusName(code.state);
    row.textContent = [code.school, state, code.student].filter(Boolean).join(' · ');
    codes.append(row);
  }
  const count = document.createElement('p');
  count.textContent = t('Бос кодтар','Свободные коды','Available codes') + ' · '
    + access.codes.filter(code => code.state === 'available').length;
  for (const request of access.requests.filter(row => !row.fulfilled_at)) {
    const row = document.createElement('p');
    row.textContent = [request.school, request.quantity, t('Сұрау жіберілді','Запрос отправлен','Requested')].join(' · ');
    section.append(row);
  }
  section.append(count, codes);
}

function renderAdminCodeRequests(area) {
  const section = document.createElement('section');
  section.innerHTML = `<h2>${t('Код сұраулары','Запросы на коды','Code requests')}</h2>`;
  area.append(section);
  const list = document.createElement('div');
  section.append(list);

  async function refresh() {
    const { requests } = await accountRpc('access_panel');
    if (!section.isConnected) return;
    list.replaceChildren();
    if (!requests.length) list.textContent = t('Сұрау жоқ.','Нет открытых запросов.','No open requests.');
    for (const request of requests) {
      const row = document.createElement('p');
      row.textContent = [request.counselor, request.school, request.quantity].join(' · ') + ' ';
      row.append(classroomButton(t('Кодтарды беру','Выдать коды','Issue codes'), async () => {
        const count = await accountRpc('fulfill_test_codes', { p_request: request.id });
        await refresh();
        return count ? t('Кодтар берілді.','Коды выданы.','Codes issued.') : t(
          'Сұрау орындалған.','Запрос уже выполнен.','Request already fulfilled.');
      }));
      list.append(row);
    }
  }

  refresh().catch(() => {
    if (section.isConnected) list.textContent = t('Сұраулар жүктелмеді.','Не удалось загрузить запросы.','Could not load requests.');
  });
}
