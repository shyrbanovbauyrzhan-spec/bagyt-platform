const years = [2024, 2025, 2026];
const labels = {
  GENERAL: ['Жалпы конкурс', 'Общий конкурс', 'General competition'],
  RURAL: ['Ауыл квотасы', 'Сельская квота', 'Rural quota'],
  PEDAGOGICAL: ['Педагогикалық грант', 'Педагогический грант', 'Teacher-training grant'],
  TECH_AGRICULTURE: ['Техникалық және ауыл шаруашылығы гранты', 'Технический и сельскохозяйственный грант', 'Technical and agricultural grant'],
  TARGET: ['Нысаналы грант', 'Целевой грант', 'Targeted grant'],
  SERPIN: ['Серпін', 'Серпін', 'Serpin'],
};

export const eduserLink = data => data ? 'https://eduser.app/specialities/' + data.id : 'https://eduser.app/specialities/';

export function admissions(data, tr, w, num, esc, subjects, code) {
  const rows = ['GENERAL', 'RURAL'].filter(key => data?.scores?.[key]);
  const quotas = Object.keys(labels).slice(2).filter(key => data?.quotas?.[key]?.length);
  const source = eduserLink(data);
  const yearHeader = tr(['Жыл', 'Год', 'Year']);
  const schoolHeader = tr(['Университет', 'Университет', 'University']);
  const minHeader = tr(['Квота бойынша ең төменгі балл', 'Минимум по квоте', 'Quota minimum']);
  const generalHeader = tr(['ЖОО-дағы жалпы конкурс балы', 'Минимум общего конкурса в вузе', 'University general minimum']);
  const countHeader = tr(['Грант саны', 'Количество грантов', 'Number of grants']);
  return `<section class="sp-sec" id="s5">
    <h2>${tr(['ҰБТ, қабылдау және грант', 'ЕНТ, поступление и гранты', 'UNT, admission and grants'])}</h2>
    ${subjects ? `<p><strong>${tr(['Мектептен кейінгі бейіндік пәндер немесе емтихандар', 'Профильные предметы или экзамены после школы', 'School-leaver profile subjects or exams'])}</strong> · ${esc(subjects)} <a href="https://testcenter.kz/upload/iblock/d56/ochnoe-otdelenie.pdf" target="_blank" rel="noopener">${tr(['ҰТО тізімі', 'Перечень НЦТ', 'National Testing Centre list'])}</a></p>` : ''}
    ${code === 'B097' || code === 'B096' ? `<p class="sp-note">${tr(['Ведомстволық оқу орындарының қабылдау тәртібін сол мекеменің сайтынан қара.', 'Порядок отбора в ведомственный вуз проверь на сайте этого вуза.', 'Check departmental admission rules on the institution’s site.'])}</p>` : ''}
    <ol>
      <li>${tr(['Қабылдау комиссиясынан сол жылға осы топпен қабылдайтын бағдарламаларды және құжат тапсырудың шекті балын тексер.', 'Уточни в приёмной комиссии программы этой группы и минимальный балл для подачи на нужный год.', 'Check which programmes take this group and the application threshold for your year.'])}</li>
      <li>${tr(['Грантқа дайындалғанда өткен жылдардың нәтижесін, конкурс түрін және өзің таңдаған ЖОО-ның талабын бірге қара.', 'Для гранта сопоставь прошлые результаты, вид конкурса и требования выбранного вуза.', 'For a grant application, compare past results, competition categories and your university’s requirements.'])}</li>
    </ol>
    ${rows.length ? `<p class="sp-lead">${tr(['Өткен жылдардағы грант иегерлерінің ең төменгі балы.', 'Минимальный балл обладателей гранта за прошлые годы.', 'Historical minimum scores among grant recipients.'])}</p>
    <div class="sp-score-scroll">
      <table class="qt43">
        <thead><tr><th scope="col">${tr(['Конкурс түрі', 'Вид конкурса', 'Competition type'])}</th>${years.map(year => `<th scope="col">${year}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(key => `<tr><th scope="row">${tr(labels[key])}</th>${years.map(year =>
          `<td>${num(data.scores[key][year])}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>` : `<p class="sp-note">${tr(['Бұл мамандық коды бойынша өту балы әзірге расталмады.', 'Проходной балл для этого кода пока не подтверждён.', 'Passing scores for this code are not yet verified.'])}</p>`}
    ${quotas.map(key => `<details class="sp-quota">
      <summary>${tr(labels[key])}</summary>
      <div class="sp-score-scroll">
        <table class="qt43"><thead><tr>${[yearHeader, schoolHeader, minHeader, generalHeader, countHeader].map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${data.quotas[key].map(([year, code, name, quota, general, count]) =>
          `<tr><td>${year}</td><th scope="row">${esc(name)}${code ? ' · ' + esc(code) : ''}</th><td><strong>${num(quota)}</strong></td><td>${num(general)}</td><td>${num(count)}</td></tr>`).join('')}</tbody></table>
      </div>
    </details>`).join('')}
    <p class="sp-note">${tr(['Құжат тапсырудың шекті балын ЖОО-дан нақтыла. Сызықша сол жылға немесе ЖОО-ға сан жарияланбағанын білдіреді.', 'Порог подачи документов уточняй в вузе. Прочерк означает, что число для года или вуза не опубликовано.', 'Check the application threshold with the university. A dash indicates an unpublished figure for the year or university.'])}</p>
    <p><a href="${source}" target="_blank" rel="noopener">${tr(['EdUser-де грант пен квоталарды ашу', 'Гранты и квоты в EdUser', 'Open grants and quotas in EdUser'])} ↗</a></p>
  </section>`;
}
