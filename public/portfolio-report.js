const careerAlternatives = [
  {
    names: ['Эколог','Эколог','Environmental specialist'],
    activity: ['Қоршаған орта туралы бақылауларды жинап, өзгерістерді түсіндіреді.','Собирает данные о состоянии окружающей среды и объясняет изменения.','Collects environmental observations and makes sense of change.'],
    practice: ['Бір апта екі жердегі қоқыс түрлерін санап, нәтижені салыстыр.','В течение недели сравни виды мусора в двух местах и представь наблюдения.','Compare types of litter in two places for a week and summarize your observations.'],
  },
  {
    names: ['Аудармашы','Переводчик','Translator'],
    activity: ['Мәтіннің мағынасын басқа тілдегі оқырманға жеткізеді.','Передаёт смысл текста читателю на другом языке.','Conveys the meaning of a text to readers in another language.'],
    practice: ['Бір хабарландыруды екі тілге аудар. Нұсқаларды басқа оқырманға тексерт.','Переведи объявление на два языка и попроси читателя проверить ясность.','Translate a notice into two languages and ask a reader to check its clarity.'],
  },
  {
    names: ['Жоба үйлестірушісі','Координатор проектов','Project coordinator'],
    activity: ['Міндеттерді, мерзімдерді және команда келісімдерін үйлестіреді.','Координирует задачи, сроки и договорённости команды.','Coordinates tasks, deadlines and team agreements.'],
    practice: ['Шағын іс-шараға жоспар жасап, әр істің жауапты адамын белгіле.','Составь план небольшого мероприятия и назначь ответственных за задачи.','Plan a small event and identify who is responsible for each task.'],
  },
  {
    names: ['Жабдық технигі','Техник по оборудованию','Equipment technician'],
    activity: ['Жабдықтың жағдайын тексереді, ақауды анықтап, жұмысын қалпына келтіреді.','Проверяет оборудование, находит неисправности и восстанавливает его работу.','Checks equipment, identifies faults and restores operation.'],
    practice: ['Қауіпсіз оқу үлгісінде құрылғының бөлшектерін белгілеп, істен шықса нені тексеретініңді жаз.','На безопасной учебной модели отметь компоненты и составь порядок проверки при поломке.','Label the parts of a safe training model and plan how you would check it if it failed.'],
  },

];

function careerDirectory() {
  return [...careerPaths, ...careerAlternatives];
}

// Each row maps a questionnaire dimension to examples of work to try.
const careerSignals = {
  interests: [[0],[1],[2],[3],[4],[5]],
  holland: [[1,9],[0,5,6],[4,7],[2,3],[8],[5,8]],
  klimov: [[2,3,8],[0,1,9],[6,11],[0,5,10],[4,7]],
  gardner: [[3,7],[0,1,5],[1,4],[1,9],[4,7],[2,3,8],[2,7],[6]],
  ennea: [[1,9],[2,3],[8],[4,7],[0,5,6],[1,8],[4,6],[8],[2,3]],
};

function recommendationsFor(runs, qabilet) {
  const supplemental = additionalCareers.filter(career => ['B046','B077'].includes(career.groups[0]));
  const careers = [...careerDirectory(),...supplemental].map((career, index) => ({ career, index, evidence: [] }));
  function add(indexes, label, detail) {
    for (const index of indexes) careers[index].evidence.push({label,detail});
  }
  for (const run of runs) {
    const mapping = careerSignals[run.module];
    if (!mapping) continue;
    const profile = assessmentProfile(run);
    const top = Math.max(...profile.map(entry => entry.value));
    const bottom = Math.min(...profile.map(entry => entry.value));
    if (top === bottom) continue;
    for (const entry of profile.filter(entry => entry.value === top && entry.value > entry.max / 2)) {
      add(mapping[entry.index], assessmentTitle(run.module), entry.title);
    }
  }
  if (qabilet) {
    const domains = [[0,1,5,6],[1,8,9],[3,4,8],[2,3,7]];
    const top = qTalentRanks(qabilet);
    for (const [index, group] of designTalents.entries()) {
      if (group[5].some(([id]) => top.get(id) <= 5)) add(domains[index], 'QABILET', group[L]);
    }
  }
  return careers.sort((a,b) => b.evidence.length - a.evidence.length || a.index - b.index);
}

function qTalentRanks(report) {
  const talents = report.scores.talents;
  const ranks = new Map();
  if (!talents.every(item => item.answered >= 2)) return ranks;
  const average = item => item.sum / item.answered;
  if (!talents.some(item => average(item) !== average(talents[0]))) return ranks;
  for (const item of talents) {
    ranks.set(item.id, talents.findIndex(candidate => average(item) === average(candidate)) + 1);
  }
  return ranks;
}

function talentContext(id) {
  const index = designTalents.findIndex(group => group[5].some(row => row[0] === id));
  const group = designTalents[index];
  const [, ...names] = group[5].find(row => row[0] === id);
  const exercises = [
    t('Бір сұраққа екі ықтимал жауап құрастыр. Әр жауапқа қандай дәлел керек екенін жаз.',
      'Предложи два ответа на открытый вопрос и запиши, какие данные помогут выбрать между ними.',
      'Propose two answers to an open question and note what evidence would help you choose.'),
    t('Шағын істі үш қадамға бөліп, бір қадамды бүгін орында. Не кедергі болғанын белгіле.',
      'Разбей небольшое дело на три шага. Выполни первый сегодня и запиши, что замедляло работу.',
      'Break a small task into three steps. Do the first today and note what slowed you down.'),
    t('Ұсынысыңды бір минутта түсіндіріп, тыңдаушыдан қай бөлігі түсінікті болғанын сұра.',
      'Объясни своё предложение за минуту и спроси слушателя, какая часть была самой ясной.',
      'Explain a proposal in one minute and ask the listener which part was clearest.'),
    t('Ортақ тапсырмада әр адамның ойын тыңдап, ортақ шешімді бір сөйлеммен тұжырымда.',
      'В совместной задаче выслушай каждого и сформулируй общее решение одним предложением.',
      'In a group task, hear each person out and summarize the joint decision in one sentence.'),
  ];
  return { name:names[L], domain:group[L], example:qabiletBank.behaviors[id-1][L], exercise:exercises[index] };
}

const reportText = (a,b,c) => esc(t(a,b,c));
const reportP = content => `<p>${content}</p>`;

function portfolioPortrait(runs, recommendations) {
  const grounded = runs.filter(run => run.module !== 'interests' && run.module !== 'holland')
    .map(run => ({method:assessmentTitle(run.module), ...assessmentInsight(run)}))
    .filter(entry => entry.names.length);
  const overlap = recommendations.find(item => new Set(item.evidence.map(signal => signal.label)).size > 1);
  return [
    ...grounded.map(entry => `<h2>${esc(entry.method)}</h2>${reportP(esc(entry.lead))}
      ${entry.practice ? reportP(esc(entry.practice)) : ''}`),
    reportP(overlap
      ? reportText('Кемінде екі дерек мына бағытты байқап көруге негіз береді:', 'Как минимум два результата подсказывают попробовать направление', 'At least two results point to a direction worth trying') + ' · ' + esc(overlap.career.names[L]) + '.'
      : reportText('Нәтижелер бір кәсіпке жиналмаса, екі түрлі тапсырманы байқап, қайсысына қайта оралғың келетінін салыстыр.',
        'Если результаты расходятся, попробуй два разных задания и сравни, к какому хочется вернуться.',
        'When the results diverge, try two activities and see which one you would return to.')),
  ].join('');
}

function renderPortfolioReport(data) {
  const { qabilet, runs = [], student = '', exitPage = 1 } = data;
  const pages = [];
  const title = reportText('Кәсіби бағдар есебі','Профориентационный отчёт','Career exploration report');
  const add = (heading, body, kind = '') => pages.push({heading,body,kind});
  const list = entries => `<ul>${entries.map(entry => `<li>${entry}</li>`).join('')}</ul>`;
  const ranked = qabilet ? qTalentRanks(qabilet) : new Map();
  const talents = qabilet ? qabilet.scores.talents.filter(entry => ranked.get(entry.id) <= 10).slice(0,10) : [];
  const recommendations = recommendationsFor(runs,qabilet);
  const domainTitle = {
    values: reportText('Құндылықтар','Ценности','Values'),
    motivation: reportText('Мотивация','Мотивация','Motivation'),
    interests: reportText('Қызығушылықтар','Интересы','Interests'),
  };
  add(title, `<img src="qabilet.png" class="portfolio-logo" alt="">
    ${student ? `<h2>${esc(student)}</h2>` : ''}
    ${(qabilet ? ['QABILET'] : []).concat(runs.map(run => esc(assessmentTitle(run.module)))).join(' · ')}
    ${reportP(reportText('Сынақ нұсқасы · Өзін зерттеу','Пилотная версия · Самоисследование','Pilot · Self-exploration'))}`, 'portfolio-cover');
  add(reportText('Есепті оқу','Как читать отчёт','How to read this report'), list([
    reportText('Нәтижелер сен көрсеткен қызығушылықтар мен қалауларды жинақтайды.',
      'Результаты обобщают интересы и предпочтения, отмеченные тобой в ответах.',
      'Results summarize the interests and preferences you reported.'),
    reportText('Сауалнамалар сынақ нұсқасында. Оларды әңгіме мен тәжірибе таңдауға қолдан.',
      'Анкеты пилотные. Используй результаты для разговора и выбора пробных занятий.',
      'The questionnaires are pilots. Use the results to guide discussion and choose activities to try.'),
    reportText('Төмен орын дағдының жоқ екенін білдірмейді. Нәтижені жағдайға сай қара.',
      'Положение в списке отражает ответы в конкретной попытке. Сопоставь его с реальным опытом.',
      'A position in the ranking reflects this attempt. Compare it with your lived experience.'),
  ]));
  add(reportText('Нәтиже шолуы','Обзор результатов','Results overview'), list([
    ...runs.map(run => `${esc(assessmentTitle(run.module))} · ${esc(accountDate(run.completed_at))}`),
    ...(qabilet ? [`QABILET · ${qabilet.answered}/${qabilet.total} ${reportText('жауап','ответов','responses')}`] : []),
  ]));
  if (qabilet) {
    add(reportText('Алғашқы бес талант','Первые пять талантов','First five talents'), talents.length
      ? list(talents.slice(0,5).map(entry => `<b>${ranked.get(entry.id)}. ${esc(talentContext(entry.id).name)}</b> · ${esc(talentContext(entry.id).domain)}`))
      : reportP(reportText('Айқын рейтинг жоқ.','Выраженного ранжирования нет.','No clear ranking emerged.')));
    add(reportText('34 таланттың картасы','Карта 34 талантов','Map of 34 talents'), designTalentGrid(ranked,false));
    for (const entry of talents.slice(0,3)) {
      const info = talentContext(entry.id);
      add(esc(info.name), `<p>${esc(info.domain)} · ${reportText('Орын','Место','Rank')} ${ranked.get(entry.id)}</p>
        <h2>${reportText('Жауап үлгісі','Пример поведения','Behavior example')}</h2>${reportP(esc(info.example))}
        <h2>${reportText('Іс жүзінде','На практике','In practice')}</h2>${reportP(esc(info.exercise))}`, 'portfolio-detail');
    }
    for (const [key, heading] of Object.entries(domainTitle)) {
      const values = qabilet.scores[key];
      const meaningful = values.every(value => value.answered >= 2)
        && values.some(value => value.sum / value.answered !== values[0].sum / values[0].answered);
      add(heading, meaningful
        ? list(values.map(value => esc(qabiletBank.dimensions[key][value.id-1][L])))
        : reportP(reportText('Жауаптардан айқын басымдық байқалмады.','По ответам явного приоритета нет.','The answers show no clear priority.')));
    }
  }
  for (const run of runs) {
    add(esc(assessmentTitle(run.module)), assessmentInsightMarkup(run));
  }
  if (runs.length) add(reportText('Кәсіби бағдар портреті','Профориентационный портрет','Career exploration portrait'),
    portfolioPortrait(runs,recommendations));
  const careersPerPage = qabilet || !runs.length ? 2 : 1;
  for (let index = 0; index < recommendations.length; index += careersPerPage) {
    const slice = recommendations.slice(index,index+careersPerPage);
    add(`${reportText('Байқап көруге болатын бағыттар','Направления для пробы','Directions to try')} · ${index+1}–${index+slice.length}`,
      slice.map(({career,evidence}) => `<section class="portfolio-career">
      <h2>${esc(career.names[L])}</h2><p>${esc(career.activity[L])}</p>
      <p>${evidence.length ? evidence.map(({label,detail}) => `${esc(label)} · ${esc(detail)}`).join(' / ')
        : reportText('Танысуға арналған қосымша бағыт.', 'Дополнительный вариант для знакомства.', 'An additional option to explore.')}</p>
      <p><b>${reportText('Жаттығу','Упражнение','Activity')}</b> · ${esc(career.practice[L])}</p></section>`).join(''));
  }
  add(reportText('30, 90 және 365 күндік жоспар','План на 30, 90 и 365 дней','30-, 90- and 365-day plan'), list([
    reportText('30 күн. Екі шағын жаттығуды орында. Не ұнағанын және не қиын болғанын жаз.',
      '30 дней. Сделай два пробных задания и запиши, что понравилось и что оказалось сложным.',
      '30 days. Try two short activities. Note what you liked and what felt difficult.'),
    reportText('90 күн. Бір бағыттағы шағын жобаны аяқтап, маманнан кері байланыс ал.',
      '90 дней. Заверши небольшой проект в одном направлении и попроси специалиста дать обратную связь.',
      '90 days. Finish a small project in one direction and ask a practitioner for feedback.'),
    reportText('365 күн. Жинаған жұмыстарыңды қара, үш оқу нұсқасын салыстыр және келесі қадамыңды таңда.',
      '365 дней. Пересмотри свои работы, сравни три учебных маршрута и выбери следующий шаг.',
      '365 days. Review your work, compare three learning pathways and choose your next step.'),
  ]));
  add(reportText('Маманмен талқылау','Разговор с профориентологом','Discussion with your counselor'), list([
    reportText('Сені қай нәтиже таңғалдырды? Оған өмірден қандай мысал келтіресің?',
      'Какой результат удивил тебя? Какой пример из жизни его подтверждает или уточняет?',
      'Which result surprised you? What real experience supports or qualifies it?'),
    reportText('Қай кәсіпті байқап көргің келеді және осы аптада не істей аласың?',
      'Какую профессию ты хочешь попробовать и что можешь сделать на этой неделе?',
      'Which career would you like to try, and what can you do this week?'),
    reportText('Қай деректі ресми дереккөзден тексеру керек?',
      'Какие сведения стоит проверить на официальном сайте программы или учебного заведения?',
      'What information should you verify on the official program or institution website?'),
  ]));
  const dismiss = `<button onclick="go(${exitPage})">${reportText('Кері оралу','Вернуться','Back')}</button>`;
  $('app').innerHTML = `<article class="portfolio-report">
    <div class="portfolio-actions"><label>${reportText('Есеп тілі','Язык отчёта','Report language')} <select id="portfolio-language"><option value="0" ${L===0?'selected':''}>Қазақша</option><option value="1" ${L===1?'selected':''}>Русский</option><option value="2" ${L===2?'selected':''}>English</option></select></label><button class="gold" onclick="window.print()">${reportText(
      'PDF ретінде сақтау','Сохранить в PDF','Save as PDF')}</button>${dismiss}</div>
    ${pages.map(({heading,body,kind},index) => `<section id="portfolio-${index+1}" class="surface portfolio-page ${kind}">
      <header><span>BAĞYT · QABILET</span><span>${index+1} / ${pages.length}</span></header>
      <h1>${heading}</h1><div>${body}</div></section>`).join('')}
  </article>`;
  $('portfolio-language').onchange = event => {
    $('lang').value = event.target.value;
    $('lang').dispatchEvent(new Event('change'));
  };
}
