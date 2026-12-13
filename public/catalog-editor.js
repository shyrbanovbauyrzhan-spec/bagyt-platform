let publishedGrantHistory = [];
let grantHistoryLoading;

function loadPublishedGrantHistory() {
  if (!grantHistoryLoading) {
    grantHistoryLoading = (async () => {
      const {url,key} = window.bagytConfig;
      const response = await fetch(url + '/rest/v1/catalog_grant_history?select=program_group,year,general,rural,awards,source&year=gte.2024&limit=1000', {
        headers:{apikey:key}, cache:'no-store',
      });
      if (!response.ok) throw new Error('Could not load official grant history');
      publishedGrantHistory = await response.json();
    })().catch(() => {}).finally(() => { grantHistoryLoading = undefined; });
  }
  return grantHistoryLoading;
}

function grantHistoryFor(group) {
  const entries = new Map();
  for (const [year, stats] of [[2024,grantHistory2024[group]],[2025,grantHistory2025[group]]]) {
    if (!stats) continue;
    const [awards,competition,general,rural,source] = stats;
    entries.set(year, {year,awards,competition,general,rural,source:source || admissionsSources.ntc});
  }
  for (const entry of publishedGrantHistory) if (entry.program_group===group) entries.set(entry.year,entry);
  return [...entries.values()].sort((a,b)=>b.year-a.year);
}

async function renderCatalogEditor(area) {
  try {
    if (!await authenticatedAccountRpc('catalog_editor') || !area.isConnected) return;
  } catch {
    return;
  }
  const section = document.createElement('details');
  section.innerHTML = `<summary>${t('Грант деректерін жаңарту','Обновить данные конкурса грантов','Update grant competition data')}</summary>
    <form data-grant-editor>
      <label>${t('Бағдарлама тобы','Группа программ','Program group')}
        <select name="group" required>${groupOptions('',t('Таңда','Выбери','Choose'))}</select>
      </label>
      <label>${t('Конкурс жылы','Год конкурса','Competition year')}
        <input name="year" type="number" min="2024" max="2100" required>
      </label>
      <label>${t('Жалпы конкурс балы','Балл общего конкурса','General competition cutoff')}
        <input name="general" type="number" min="1" max="140">
      </label>
      <label>${t('Ауыл квотасының балы','Балл сельской квоты','Rural quota cutoff')}
        <input name="rural" type="number" min="1" max="140">
      </label>
      <label>${t('Берілген гранттар саны','Количество выданных грантов','Number of grants awarded')}
        <input name="awards" type="number" min="0" max="100000">
      </label>
      <label>${t('Дереккөз сілтемесі','Ссылка на первоисточник','Primary source URL')}
        <input name="source" type="url" maxlength="600" required>
      </label>
      <button class="gold">${t('Жариялау','Опубликовать','Publish')}</button>
    </form>
    ${accountProfile.role === 'admin' ? `<form data-grant-access>
      <label>${t('Редактордың email-ы','Email редактора','Editor email')}
        <input name="email" type="email" maxlength="254" required>
      </label>
      <label>${t('Рұқсат','Разрешение','Permission')}
        <select name="access"><option value="enable">${t('Редактор ету','Назначить редактором','Grant editor access')}</option>
          <option value="disable">${t('Рұқсатты қайтарып алу','Снять права редактора','Remove editor access')}</option></select>
      </label>
      <button>${t('Сақтау','Сохранить','Save')}</button>
    </form>` : ''}`;
  area.append(section);
  const fail = t('Сақталмады. Деректерді тексер.','Не удалось сохранить. Проверь поля.','Could not save. Check the fields.');
  const published = t('Жарияланды.','Данные опубликованы.','Data published.');
  const form = section.querySelector('[data-grant-editor]');
  wireOnboardingForm(form, async ({group,year,general,rural,awards,source}) => {
    const input = value => value === '' ? null : Number(value);
    if (!await authenticatedAccountRpc('catalog_save_grant', {
      p_group:group,p_year:Number(year),p_general:input(general),p_rural:input(rural),p_awards:input(awards),p_source:source,
    })) throw new Error('Grant information could not be published');
    if (form.isConnected) $('account-message').textContent = published;
  },fail);
  const access = section.querySelector('[data-grant-access]');
  if (access) wireOnboardingForm(access, async ({email,access:mode}) => {
    if (!await authenticatedAccountRpc('catalog_editor', {p_email:email,p_enabled:mode==='enable'})) throw new Error('No verified editor');
    if (access.isConnected) $('account-message').textContent = t('Рұқсат жаңартылды.','Права редактора обновлены.','Editor access updated.');
  },t('Расталған тіркелгі табылмады.','Подтверждённый аккаунт не найден.','No verified account found.'));
}
