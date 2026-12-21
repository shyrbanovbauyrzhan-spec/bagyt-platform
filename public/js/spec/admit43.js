import eduserScores from './eduser-scores.js';

const years = [2024, 2025, 2026];
const labels = {
  general: ['Жалпы конкурс', 'Общий конкурс', 'General competition'],
  ped: ['Педагогикалық грант', 'Педагогический грант', 'Teacher-training grant'],
  tech: ['Техникалық және ауыл шаруашылығы гранты', 'Технический и сельскохозяйственный грант', 'Technical and agricultural grant'],
  med: ['Медициналық грант', 'Медицинский грант', 'Medical grant'],
};

export function admissions(group, tr, w, num) {
  const verified = eduserScores[group.code];
  const general = years.map(year => {
    const eduser = verified?.general[year];
    return [eduser, 'EdUser'];
  });
  const table = [
    ['general', general],
    ...Object.keys(labels).slice(1).filter(key => verified?.special[key])
      .map(key => [key, years.map(year => [verified.special[key][year], 'EdUser'])]),
  ];
  const source = {
    EdUser: verified?.url,
  };
  return `<section class="sp-sec" id="s5">
    <h2>${w('grants')}</h2>
    <p class="sp-lead">${tr(['Өткен жылдардағы грант иегерлерінің ең төменгі балы. Техникалық, педагогикалық және медициналық грант бойынша EdUser-де жарияланған ЖОО нәтижелерінің ішіндегі ең төменгі балл көрсетілген.', 'Минимальный балл обладателей гранта за прошлые годы. Для технических, педагогических и медицинских грантов указан минимум среди опубликованных в EdUser результатов вузов.', 'Historical minimum scores among grant recipients. Technical, teacher-training and medical figures are the minimum among university results published by EdUser.'])}</p>
    <div style="overflow-x:auto">
      <table class="qt43" style="width:100%;border-collapse:collapse">
        <thead><tr><th scope="col" style="text-align:start">${tr(['Конкурс түрі', 'Вид конкурса', 'Competition type'])}</th>${years.map(year => `<th scope="col">${year}</th>`).join('')}</tr></thead>
        <tbody>${table.map(([key, values]) => `<tr><th scope="row" style="text-align:start;padding:8px 5px">${tr(labels[key])}</th>${values.map(([score, name]) =>
          `<td style="text-align:center;padding:8px 5px">${score == null ? '—' : `<a href="${source[name]}" target="_blank" rel="noopener" title="${name}">${num(score)}</a>`}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="sp-note">${tr(['Конкурсқа құжат тапсыру шегін ЖОО-дан бөлек тексер. Дерек расталмаған жерде сызықша тұр.', 'Порог подачи документов уточняй в вузе. Прочерк означает, что данных для этого года нет.', 'Check the application threshold with the university. A dash indicates unavailable data.'])}</p>
    <p><a href="${verified?.url || 'https://eduser.app/specialities/'}" target="_blank" rel="noopener">${tr(['EdUser-де грант пен квоталарды ашу', 'Гранты и квоты в EdUser', 'Open grants and quotas in EdUser'])}</a></p>
  </section>`;
}
