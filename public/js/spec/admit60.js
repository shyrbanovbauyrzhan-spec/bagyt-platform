import { grantLabels as labels, grantTrend, grantCountChart, quotaTable } from './grant-visuals.js';
const years = [2024, 2025, 2026];

export const eduserLink = data => data ? 'https://eduser.app/specialities/' + data.id : 'https://eduser.app/specialities/';

export function admissions(data, tr, esc, subjects, code, maxima = {}, counts = {}) {
  const rows = ['GENERAL', 'RURAL'].filter(key => data?.scores?.[key]);
  const quotas = Object.keys(labels).slice(2).filter(key => data?.quotas?.[key]?.length);
  const source = eduserLink(data);
  return `<section class="sp-sec" id="s5">
    <h2>${tr(['ҰБТ, қабылдау және грант', 'ЕНТ, поступление и гранты', 'UNT, admission and grants'])}</h2>
    ${subjects ? `<p><strong>${tr(['Мектептен кейінгі бейіндік пәндер немесе емтихандар', 'Профильные предметы или экзамены после школы', 'School-leaver profile subjects or exams'])}</strong> · ${esc(subjects)} <a href="https://testcenter.kz/upload/iblock/d56/ochnoe-otdelenie.pdf" target="_blank" rel="noopener">${tr(['ҰТО тізімі', 'Перечень НЦТ', 'National Testing Centre list'])}</a></p>` : ''}
    ${code === 'B097' || code === 'B096' ? `<p class="sp-note">${tr(['Ведомстволық оқу орындарының қабылдау тәртібін сол мекеменің сайтынан қара.', 'Порядок отбора в ведомственный вуз проверь на сайте этого вуза.', 'Check departmental admission rules on the institution’s site.'])}</p>` : ''}
    <ol>
      <li>${tr(['Қабылдау комиссиясынан сол жылға осы топпен қабылдайтын бағдарламаларды және құжат тапсырудың шекті балын тексер.', 'Уточни в приёмной комиссии программы этой группы и минимальный балл для подачи на нужный год.', 'Check which programmes take this group and the application threshold for your year.'])}</li>
      <li>${tr(['Грантқа дайындалғанда өткен жылдардың нәтижесін, конкурс түрін және өзің таңдаған ЖОО-ның талабын бірге қара.', 'Для гранта сопоставь прошлые результаты, вид конкурса и требования выбранного вуза.', 'For a grant application, compare past results, competition categories and your university’s requirements.'])}</li>
    </ol>
    ${rows.length ? grantTrend(data.scores) : `<p class="sp-note">${tr(['Бұл бағдарлама тобы бойынша өту балы әзірге расталмады.', 'Проходной балл по этой группе пока не подтверждён.', 'A historical grant score has not yet been confirmed for this group.'])}</p>`}
    ${grantCountChart(counts)}
    ${quotas.map(key => `<details class="sp-quota">
      <summary>${tr(labels[key])}</summary>
      ${years.filter(year=>data.quotas[key].some(row=>row[0]===year)).reverse().map((year,index)=>`<details class="ad-programme" ${index===0?'open':''}><summary>${year}</summary>${quotaTable(data.quotas[key].filter(row=>row[0]===year), maxima[key])}</details>`).join('')}
    </details>`).join('')}
    <p class="sp-note">${tr(['Құжат тапсырудың шекті балын ЖОО-дан нақтыла. Сызықша сол жылға немесе ЖОО-ға сан жарияланбағанын білдіреді.', 'Порог подачи документов уточняй в вузе. Прочерк означает, что число для года или вуза не опубликовано.', 'Check the application threshold with the university. A dash indicates an unpublished figure for the year or university.'])}</p>
    <p><a href="${source}" target="_blank" rel="noopener">${tr(['EdUser-де грант пен квоталарды ашу', 'Гранты и квоты в EdUser', 'Open grants and quotas in EdUser'])} ↗</a></p>
  </section>`;
}
