import { grantLabels as labels, grantTrend, grantCountChart, quotaTable } from './grant-visuals.js?v=83';
const years = [2024, 2025, 2026];

// Arts groups run by a few universities: no public list gives their grant scores
const creativeOnly = new Set(['B022', 'B024', 'B025', 'B026', ...Array.from({ length: 12 }, (_, index) => 'B' + String(99 + index).padStart(3, '0'))]);

export const eduserLink = data => data ? 'https://eduser.app/specialities/' + data.id : 'https://eduser.app/specialities/';

/** Links for the source list at the bottom of the page: [label, address]. */
export const admissionSources = (data, tr, subjects) => [
  ...(subjects ? [[tr(['Бейіндік пәндер: ҰТО тізімі', 'Профильные предметы: перечень НЦТ', 'Profile subjects: National Testing Centre']), 'https://testcenter.kz/upload/iblock/d56/ochnoe-otdelenie.pdf']] : []),
  ...(data?.scoreSource ? [[tr(['2026 жылғы грант балы: NotaBene', 'Балл на грант за 2026 год: NotaBene', '2026 grant score: NotaBene']), data.scoreSource]] : []),
  ...(data ? [[tr(['Грант пен квота: EdUser', 'Гранты и квоты: EdUser', 'Grants and quotas: EdUser']), eduserLink(data)]] : []),
];

export function admissions(data, tr, esc, subjects, code, maxima = {}, counts = {}) {
  const rows = ['GENERAL', 'RURAL'].filter(key => data?.scores?.[key]);
  const quotas = Object.keys(labels).slice(2).filter(key => data?.quotas?.[key]?.length);
  return `<section class="sp-sec" id="s5">
    <h2>${tr(['ҰБТ, қабылдау және грант', 'ЕНТ, поступление и гранты', 'UNT, admission and grants'])}</h2>
    ${subjects ? `<p><strong>${tr(['Мектептен кейінгі бейіндік пәндер немесе емтихандар', 'Профильные предметы или экзамены после школы', 'School-leaver profile subjects or exams'])}</strong> · ${esc(subjects)}</p>` : ''}
    ${code === 'B097' || code === 'B096' ? `<p class="sp-note">${tr(['Ведомстволық оқу орындарының қабылдау тәртібін сол мекеменің сайтынан қара.', 'Порядок отбора в ведомственный вуз проверь на сайте этого вуза.', 'Check departmental admission rules on the institution’s site.'])}</p>` : ''}
    <ol>
      <li>${tr(['Қабылдау комиссиясынан сол жылға осы топпен қабылдайтын бағдарламаларды және құжат тапсырудың шекті балын тексер.', 'Уточни в приёмной комиссии программы этой группы и минимальный балл для подачи на нужный год.', 'Check which programmes take this group and the application threshold for your year.'])}</li>
      <li>${tr(['Грантқа дайындалғанда өткен жылдардың нәтижесін, конкурс түрін және өзің таңдаған ЖОО-ның талабын бірге қара.', 'Для гранта сопоставь прошлые результаты, вид конкурса и требования выбранного вуза.', 'For a grant application, compare past results, competition categories and your university’s requirements.'])}</li>
    </ol>
    ${rows.length ? grantTrend(data.scores) : `<p class="sp-note">${tr(creativeOnly.has(code)
      ? ['Бұл топтың грант балы ашық жарияланбаған, сондықтан болжам сан жазбадық. Өткен жылғы балды таңдаған университеттің қабылдау комиссиясынан сұра.', 'Балл на грант по этой группе открыто не опубликован, поэтому мы не пишем догадок. Спроси балл прошлого года в приёмной комиссии.', 'Grant scores for this group are not published, so we give no guess. Ask the admissions office for last year’s score.']
      : ['Бұл топтың грант балы ашық жарияланбаған. Өткен жылғы балды университеттің қабылдау комиссиясынан сұра.', 'Балл на грант по этой группе открыто не опубликован. Спроси балл прошлого года в приёмной комиссии.', 'Grant scores for this group are not published. Ask the admissions office for last year’s score.'])}</p>`}
    ${creativeOnly.has(code) ? `<p>${tr(['Екі шығармашылық емтихан тапсырасың, әрқайсысы 50 балға дейін. ҰБТ-дан Қазақстан тарихы мен оқу сауаттылығы қосылады.', 'Сдают два творческих экзамена, каждый до 50 баллов. Из ЕНТ добавляются история Казахстана и грамотность чтения.', 'You take two creative exams worth up to 50 points each. UNT adds History of Kazakhstan and reading literacy.'])}</p>` : ''}
    ${grantCountChart(counts)}
    ${quotas.map(key => `<details class="sp-quota">
      <summary>${tr(labels[key])}</summary>
      ${years.filter(year=>data.quotas[key].some(row=>row[0]===year)).reverse().map((year,index)=>`<details class="tp-programme" ${index===0?'open':''}><summary>${year}</summary>${quotaTable(data.quotas[key].filter(row=>row[0]===year), maxima[key])}</details>`).join('')}
    </details>`).join('')}
    <p class="sp-note">${tr(['Құжат тапсырудың шекті балын ЖОО-дан нақтыла. Сызықша сол жылға немесе ЖОО-ға сан жарияланбағанын білдіреді.', 'Порог подачи документов уточняй в вузе. Прочерк означает, что число для года или вуза не опубликовано.', 'Check the application threshold with the university. A dash indicates an unpublished figure for the year or university.'])}</p>
  </section>`;
}
