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
    'Маман өтініміңді растаған соң, тесттердегі ілгерілеуіңді және QABILET пен басқа тесттердің есептерін көре алады.',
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
      section.append(classroomButton(t('Чат ашу','Открыть чат','Open chat'), () => openCounselorThread()));
      return;
    }
    if (state.requested) {
      status.textContent = t('Растауды күтіп тұр','Ожидает подтверждения','Awaiting confirmation') + ' · ' + state.requested;
    }
    section.append(classroomDisclosure());
    section.insertAdjacentHTML('beforeend', `<form>
      <label>${t('Маманның @нигі немесе email-ы','@ник или email профориентолога','Counselor @handle or email')}
        <input name="email" type="text" autocomplete="off" maxlength="254" required>
      </label>
      <button>${t('Өтінім жіберу','Отправить заявку','Send request')}</button>
    </form>`);
    wireOnboardingForm(section.querySelector('form'), async ({ email }) => {
      const accepted = await accountRpc('request_classroom', { p_link: null, p_email: email });
      if (!accepted) throw new Error('Counselor unavailable');
      if (section.isConnected) renderLinkedAccount();
    }, t('Маман табылмады.','Профориентолог не найден. Проверь ник или email.','Counselor not found. Check the email.'));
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

function consultationLabel(consultation) {
  return consultation ? t('Жеке QABILET','Отдельный QABILET','Standalone QABILET')
    : t('Мектеп тесттері','Комплект тестов','School assessment bundle');
}

async function renderConsultationCodes(section) {
  const target = section.querySelector('[data-consultation-codes]');
  try {
    const codes = await authenticatedAccountRpc('consultation_codes');
    if (!target.isConnected) return;
    const list = document.createElement('ul');
    for (const code of codes) {
      const row = document.createElement('li');
      row.textContent = code.school + ' · ' + accountStatusLabels()[code.state];
      if (code.code) {
        const share = document.createElement('div');
        const field = document.createElement('input');
        field.value = code.code;
        field.readOnly = true;
        field.setAttribute('aria-label',t('QABILET коды','Код QABILET','QABILET code'));
        const copy = classroomButton(t('Көшіру','Скопировать','Copy'), async () => {
          await navigator.clipboard.writeText(code.code);
          return t('Код көшірілді.','Код скопирован.','Code copied.');
        });
        share.append(field,copy);
        row.append(share);
      }
      list.append(row);
    }
    target.replaceChildren(list);
    if (!codes.length) target.textContent = t('Жеке кодтар әзірге жоқ.','Отдельных кодов пока нет.','No standalone codes yet.');
  } catch {
    if (target.isConnected) target.textContent = t('Кодтар жүктелмеді.','Коды не загрузились.','Could not load codes.');
  }
}

function renderCounselorClassroom(area, schools, access, refresh) {
  const section = document.createElement('section');
  area.append(section);
  const school = `<label>${t('Мектеп','Школа','School')}<select name="school" required></select></label>`;
  const grade = `<label>${t('Сынып','Класс','Class')}<input name="grade" maxlength="40" required></label>`;
  section.innerHTML = `<h2>${t('Оқушыларды қосу','Добавить учеников','Add students')}</h2>
    <form data-handle>
      <label>${t('Оқушыларға арналған ник','Ник для учеников','Handle for students')}
        <input name="handle" pattern="@?[A-Za-z0-9_]{3,24}" required maxlength="25" autocomplete="off">
      </label>
      <button>${t('Никті сақтау','Сохранить ник','Save handle')}</button>
    </form><p data-handle-status role="status"></p>
    <form data-invite>${school}${grade}<button>${t('Шақыру сілтемесін жасау','Создать ссылку-приглашение','Create invite link')}</button></form>
    <div data-link></div><div data-pending></div>
    <h2>${t('Тест кодтары','Коды для тестов','Test access codes')}</h2>
    <form data-stock>${school}
      <label>${t('Қолжетімділік түрі','Тип доступа','Access type')}
        <select name="product"><option value="core">${consultationLabel(false)}</option>
          <option value="consultation">${consultationLabel(true)}</option></select>
      </label>
      <label>${t('Код саны','Количество кодов','Number of codes')}<input name="count" type="number" min="1" max="100" required></label>
      <button>${t('Әкімшіге сұрау жіберу','Запросить коды у администратора','Request codes from administrator')}</button>
    </form>
    <details><summary>${t('Жеке QABILET кодтары','Коды для отдельных консультаций','Standalone consultation codes')}</summary>
      <div data-consultation-codes></div>
    </details>`;

  void renderConsultationCodes(section);
  renderCounselorHandle(section);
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
  wireOnboardingForm(stock, async ({ school, count, product }) => {
    const procedure = product === 'consultation' ? 'consultation_codes' : 'request_test_codes';
    if (!await authenticatedAccountRpc(procedure, { p_school: school, p_count: Number(count) })) {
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
    row.textContent = [request.school, consultationLabel(request.consultation), request.quantity, t('Сұрау жіберілді','Запрос отправлен','Requested')].join(' · ');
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
      row.textContent = [request.counselor, request.school, consultationLabel(request.consultation), request.quantity].join(' · ') + ' ';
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

function renderCounselorHandle(section) {
  const form = section.querySelector('[data-handle]');
  const output = section.querySelector('[data-handle-status]');
  authenticatedAccountRpc('counselor_handle').then(handle => {
    const input = form.querySelector('input');
    if (form.isConnected && handle && !input.value) input.value = '@' + handle;
  }).catch(() => {});
  wireOnboardingForm(form, async ({ handle }) => {
    const saved = await authenticatedAccountRpc('counselor_handle', {p_handle:handle});
    if (form.isConnected) output.textContent = '@' + saved;
  }, t('Никті сақтау мүмкін болмады. Басқа нұсқаны таңда.',
    'Не удалось сохранить ник. Попробуй другой.',
    'Could not save the handle. Try another one.'));
}

function openCounselorThread(student, kind = 'chat') {
  const diary = kind === 'diary';
  const labels = () => ({
    note:t('Ескерту','Заметка','Note'),
    plan:t('Жоспар','План','Plan'),
    done:t('Орындалды','Выполнено','Completed'),
  });
  const heading = () => diary ? t('Маман күнделігі','Дневник профориентолога','Counselor diary')
    : t('Хабарлар','Переписка','Messages');
  const view = { draft:'', messages:[], loaded:false, pending:false, client:null };
  view.render = render;
  assessmentView = view;

  function render() {
    if (assessmentView !== view) return;
    const entryTypes = labels();
    $('app').innerHTML = notice() + `<section class="card account">
      <h1>${esc(heading())}</h1>
      ${student ? `<p>${esc(student.student)}</p>` : ''}
      ${diary ? `<p>${t('Жазбаларды өзің ғана көресің.','Записи видны только тебе.','Only you can see these entries.')}</p>` : ''}
      <p id="thread-status" role="status"></p>
      <button id="thread-refresh" ${view.pending ? 'disabled' : ''}>${t('Жаңарту','Обновить','Refresh')}</button>
      ${view.more ? `<button id="thread-older" ${view.pending ? 'disabled' : ''}>${t('Бұрынғы жазбалар','Показать предыдущие','Show older entries')}</button>` : ''}
      <ol class="classroom-thread"></ol>
      ${view.loaded ? `<form id="thread-form">
        ${diary ? `<label>${t('Жазба түрі','Тип записи','Entry type')}
          <select name="kind" ${view.pending ? 'disabled' : ''}>${Object.entries(entryTypes).map(([value,label]) =>
          `<option value="${value}" ${view.entryKind===value?'selected':''}>${esc(label)}</option>`).join('')}</select></label>` : ''}
        <label>${diary ? t('Жазба','Запись','Entry') : t('Хабар','Сообщение','Message')}
          <textarea name="body" maxlength="2000" rows="3" required ${view.pending ? 'disabled' : ''}>${esc(view.draft)}</textarea></label>
        <button class="gold" ${view.pending ? 'disabled' : ''}>${diary ? t('Сақтау','Сохранить','Save') : t('Жіберу','Отправить','Send')}</button>
      </form>` : ''}
      <button onclick="go(6)">${t('Кабинетке оралу','В кабинет','Back to account')}</button></section>`;
    const list = $('app').querySelector('ol');
    for (const message of view.messages) {
      const entry = document.createElement('li');
      const header = document.createElement('strong');
      header.textContent = (diary ? entryTypes[message.kind]
        : message.mine ? t('Мен','Я','Me') : student?.student || t('Маман','Профориентолог','Counselor'))
        + ' · ' + accountDate(message.created);
      const body = document.createElement('p');
      body.textContent = message.body;
      entry.append(header,body);
      list.append(entry);
    }
    $('thread-status').textContent = view.error || (view.loaded && !view.messages.length
      ? t('Жазбалар әзірге жоқ.','Пока здесь пусто.','There are no entries yet.') : '');
    $('thread-refresh').onclick = () => refresh();
    if (view.more) $('thread-older').onclick = () => refresh(null,view.messages[0]?.id);
    if (view.loaded) {
      const form = $('thread-form');
      form.querySelector('textarea').oninput = event => {
        view.draft = event.target.value;
        view.client = null;
      };
      if (diary) form.querySelector('select').onchange = event => {
        view.entryKind = event.target.value;
        view.client = null;
      };
      form.onsubmit = event => {
        event.preventDefault();
        if (view.draft.trim()) void refresh(view.draft.trim());
      };
    }
  }

  async function refresh(body = null, before = null) {
    if (view.pending) return;
    view.pending = true;
    view.error = '';
    if (body) view.client ??= crypto.randomUUID();
    render();
    try {
      const messages = await authenticatedAccountRpc('counselor_thread', {
        p_student:student?.id ?? null,p_kind:body && diary ? view.entryKind || 'note' : kind,
        p_body:body,p_client:body ? view.client : null,p_before:before,
      });
      if (!messages) {
        view.loaded = false;
        view.error = t('Тек расталған байланысқа қолжетімді.',
          'Доступ появляется после подтверждения связи.',
          'Available once the counselor has confirmed the connection.');
      } else {
        view.loaded = true;
        view.more = messages.length === 40;
        view.messages = before ? [...messages,...view.messages] : messages;
        if (body) { view.draft = ''; view.client = null; }
      }
    } catch {
      view.error = t('Жазбаны алу немесе сақтау мүмкін болмады.',
        'Не удалось загрузить или сохранить запись.', 'Could not load or save the entry.');
    } finally {
      view.pending = false;
      render();
    }
  }

  void refresh();
}
