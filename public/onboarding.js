function renderRegistration(area) {
  area.innerHTML = `<h1>${t('Тіркелу','Регистрация','Create account')}</h1>
    <form id="registration-form">
      <label>Email<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label>${t('Құпиясөз','Пароль','Password')}
        <input name="password" type="password" autocomplete="new-password" minlength="8" required>
      </label>
      <button class="gold">${t('Тіркелу','Зарегистрироваться','Create account')}</button>
    </form>
    <button id="back-to-sign-in">${t('Кіруге оралу','Вернуться ко входу','Back to sign in')}</button>`;
  $('back-to-sign-in').onclick = () => renderLinkedAccount();
  wireOnboardingForm($('registration-form'), async ({ email, password }) => {
    await accountRequest('/auth/v1/signup', { email: email.trim(), password });
    if (area.isConnected) renderLinkedAccount(t(
      'Поштаңызды тексеріңіз. Растау сілтемесін ашып, содан кейін кіріңіз.',
      'Проверь почту. Подтверди адрес по ссылке и затем войди.',
      'Check your email, confirm your address, then sign in.'));
  }, t('Тіркелу мүмкін болмады. Поштаңызды тексеріңіз немесе кейін қайталап көріңіз.',
    'Регистрация не завершилась. Проверь почту или попробуй позже.',
    'Registration could not be completed. Check your email or try again later.'));
}

function renderLearnerProfile(area) {
  area.insertAdjacentHTML('beforeend', `<form id="learner-profile-form">
    <label>${t('Аты-жөнің','Имя и фамилия','Full name')}
      <input name="name" autocomplete="name" minlength="2" maxlength="100" required>
    </label>
    <label>${t('Кабинет түрі','Тип кабинета','Account type')}
      <select name="role">
        <option value="student">${t('Оқушы','Ученик','Student')}</option>
        <option value="adult">${t('Ересек','Взрослый','Adult')}</option>
      </select>
    </label>
    <button class="gold">${t('Сақтау','Сохранить','Save')}</button>
  </form>`);
  wireOnboardingForm($('learner-profile-form'), async ({ name, role }) => {
    const created = await accountRpc('learner_onboarding', { p_name: name, p_role: role });
    if (!created) throw new Error('Profile not available');
    await loadAccountDashboard();
    if (area.isConnected) renderLinkedAccount();
  }, t('Кабинет ашылмады. Поштаңыздың расталғанын тексеріңіз.',
    'Не удалось создать кабинет. Проверь, что email подтверждён.',
    'Account setup failed. Make sure your email is verified.'));
}

function wireOnboardingForm(form, action, errorText) {
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    $('account-message').textContent = '';
    try {
      await action(Object.fromEntries(new FormData(form)));
    } catch {
      if (form.isConnected) $('account-message').textContent = errorText;
    } finally {
      button.disabled = false;
    }
  };
}

function renderLearnerInvite(area) {
  area.insertAdjacentHTML('beforeend', `<details><summary>${t(
    'Маманның шақыруы','Приглашение профориентолога','Counselor invitation')}</summary>
    <form id="learner-invite-form">
      <label>${t('Шақыру коды','Код приглашения','Invitation code')}
        <input name="code" maxlength="45" autocomplete="off" required>
      </label>
      <button>${t('Шақыруды тексеру','Посмотреть приглашение','Review invitation')}</button>
    </form>
    <div id="learner-invite-preview"></div>
  </details>`);
  const form = $('learner-invite-form');
  const preview = $('learner-invite-preview');
  const unavailable = t('Шақыру қолжетімсіз.','Приглашение недоступно.','Invitation unavailable.');
  form.elements.code.addEventListener('input', () => preview.replaceChildren());
  wireOnboardingForm(form, async ({ code }) => {
    const invitation = await accountRpc('learner_invite', { p_code: code, p_accept: false });
    if (!form.isConnected || form.elements.code.value !== code) return;
    preview.replaceChildren();
    if (!invitation) throw new Error('Invitation unavailable');
    const details = document.createElement('p');
    details.textContent = [invitation.counselor, invitation.school, invitation.class_name].join(' · ');
    const permission = document.createElement('p');
    permission.textContent = t('Қабылдасаң, маман аяқталған QABILET есептеріңді көре алады.',
      'После принятия профориентолог сможет видеть твои завершённые отчёты QABILET.',
      'If you accept, this counselor can view your completed QABILET reports.');
    const accept = document.createElement('button');
    accept.textContent = t('Қабылдау','Принять приглашение','Accept invitation');
    accept.onclick = async () => {
      accept.disabled = true;
      try {
        const linked = await accountRpc('learner_invite', { p_code: code, p_accept: true });
        if (preview.isConnected) {
          if (!linked?.accepted) throw new Error('Unable to link learner');
          preview.textContent = t('Шақыру қабылданды.','Приглашение принято.','Invitation accepted.');
          form.hidden = true;
        }
      } catch {
        if (preview.isConnected) $('account-message').textContent = unavailable;
      } finally {
        accept.disabled = false;
      }
    };
    preview.append(details, permission, accept);
  }, unavailable);
}

function renderCounselorRoster(area) {
  const section = document.createElement('section');
  area.append(section);
  section.innerHTML = `<h2>${t('Менің оқушыларым','Мои ученики','My students')}</h2>
    <button>${t('Тізімді көрсету','Показать список','Show roster')}</button>
    <div></div>`;
  const trigger = section.querySelector('button');
  const list = section.querySelector('div');

  async function show(offset) {
    trigger.disabled = true;
    list.textContent = t('Жүктелуде…','Загрузка…','Loading…');
    try {
      const { schools, students } = await accountRpc('counselor_roster', { p_offset: offset });
      if (!section.isConnected) return;
      list.replaceChildren();
      const rows = document.createElement('ul');
      for (const student of students.slice(0, 25)) {
        const row = document.createElement('li');
        const progress = student.completed_at
          ? t('QABILET аяқталды','QABILET завершён','QABILET completed')
          : t('QABILET аяқталмаған','QABILET не завершён','QABILET incomplete');
        row.textContent = [student.student, student.school, student.class_name, progress].filter(Boolean).join(' · ');
        rows.append(row);
      }
      if (students.length) list.append(rows);
      else list.textContent = t('Тізім бос.','Список пока пуст.','The roster is empty.');
      if (offset > 0) appendPager(t('Алдыңғы','Назад','Previous'), offset - 25);
      if (students.length > 25) appendPager(t('Келесі','Дальше','Next'), offset + 25);
      if (schools.length) renderCounselorInvite(list, schools);
    } catch {
      if (section.isConnected) list.textContent = t('Тізім жүктелмеді.','Не удалось загрузить список.','Could not load the roster.');
    } finally {
      trigger.disabled = false;
    }
  }
  function appendPager(label, offset) {
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = () => show(offset);
    list.append(button);
  }
  trigger.onclick = () => show(0);
}

function renderCounselorInvite(list, schools) {
  list.insertAdjacentHTML('beforeend', `<details><summary>${t('Оқушыны шақыру','Пригласить ученика','Invite a student')}</summary>
    <form id="counselor-invite-form">
      <label>${t('Мектеп','Школа','School')}<select name="school" required></select></label>
      <label>${t('Сынып','Класс','Class')}<input name="className" maxlength="40" required></label>
      <label>${t('Оқушының email-ы','Email ученика','Student email')}<input name="email" type="email" maxlength="254" required></label>
      <button class="gold">${t('Шақыру кодын жасау','Создать код приглашения','Create invitation code')}</button>
    </form>
    <p id="counselor-invite-code" role="status"></p>
  </details>`);
  const form = $('counselor-invite-form');
  for (const school of schools) {
    const option = document.createElement('option');
    option.value = school.id;
    option.textContent = school.name;
    form.elements.school.append(option);
  }
  wireOnboardingForm(form, async ({ school, className, email }) => {
    $('counselor-invite-code').textContent = '';
    const code = await accountRpc('issue_learner_invite', { p_school: school, p_class: className, p_email: email });
    if (form.isConnected) {
      const label = t('7 күн жарамды','Действует 7 дней','Valid for 7 days');
      $('counselor-invite-code').textContent = code + ' · ' + label;
    }
  }, t('Шақыру коды жасалмады.','Не удалось создать приглашение.','Could not create the invitation.'));
}
