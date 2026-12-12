const qabiletDuration = 30_000;
const qabiletStorageKey = 'qabilet-pilot-v1';
let qabiletOpen = false;
let qabiletOpenReport;
let qabiletTick;
let qabiletAdvance;

function qabiletRead() {
  const value = load(qabiletStorageKey, null);
  if (Array.isArray(value?.answers) && value.answers.length <= qabiletBank.questions.length
    && value.answers.every(choice => choice === null || (Number.isInteger(choice) && choice >= 1 && choice <= 5))) {
    return value;
  }
  return { answers: [] };
}

function qabiletPause() {
  qabiletOpen = false;
  qabiletOpenReport = undefined;
  connectedQabilet = undefined;
  clearInterval(qabiletTick);
  clearTimeout(qabiletAdvance);
}

function qabiletNext(run) {
  clearInterval(qabiletTick);
  qabiletOpen = true;
  const index = run.answers.length;
  const total = qabiletBank.questions.length;
  if (index === total) {
    qabiletPause();
    renderQabiletReport(run.answers);
    return;
  }
  if (index > 0 && index % 25 === 0 && run.breakPassed !== index) {
    renderQabiletBreak(index, total, 1, () => {
      const current = qabiletRead();
      if (current.answers.length !== index) return qabiletNext(current);
      current.breakPassed = index;
      store(qabiletStorageKey, current);
      qabiletNext(current);
    });
    return;
  }
  if (!Number.isFinite(run.deadline)) {
    run.deadline = Date.now() + qabiletDuration;
    store(qabiletStorageKey, run);
  }
  renderQabiletQuestion(index, total, run.deadline, 1, choice => {
    const current = qabiletRead();
    if (current.answers.length !== index || current.deadline !== run.deadline) {
      qabiletNext(current);
      return;
    }
    current.answers.push(Date.now() >= run.deadline ? null : choice);
    delete current.deadline;
    store(qabiletStorageKey, current);
    qabiletAdvance = setTimeout(() => {
      if (qabiletOpen) qabiletNext(qabiletRead());
    }, 500);
  });
}

function renderQabiletBreak(index, total, exitPage, proceed) {
  $('app').innerHTML = notice() + `<section class="card qabilet-stage">
    <h1>${t('Үзіліс','Перерыв','Take a break')}</h1><p>${index} / ${total}</p>
    <button class="gold" id="qabilet-continue">${t('Жалғастыру','Продолжить','Continue')}</button>
    <button onclick="go(${exitPage})">${t('Кейін жалғастыру','Продолжить позже','Resume later')}</button>
  </section>`;
  $('qabilet-continue').onclick = proceed;
  $('qabilet-continue').focus();
}

function renderQabiletQuestion(index, total, deadline, exitPage, onAnswer) {
  clearInterval(qabiletTick);
  const item = qabiletBank.questions[index];
  $('app').innerHTML = notice() + `<section class="card qabilet-stage">
    <h1 tabindex="-1" id="qabilet-heading">QABILET · ${index + 1} / ${total}</h1>
    <div class="bar" aria-hidden="true"><i id="timebar"></i></div>
    <p id="clock" aria-hidden="true"></p>
    <div class="pair">${item.statements.map(parts => `<p>${esc(parts[L])}</p>`).join('')}</div>
    <div class="scale" role="group" aria-labelledby="qabilet-scale-label">
      ${[1, 2, 3, 4, 5].map(choice => `<button type="button" data-choice="${choice}">${choice}</button>`).join('')}
    </div>
    <p id="qabilet-scale-label">${t('1 — сол жақ, 3 — екеуі де бірдей, 5 — оң жақ', '1 — слева, 3 — одинаково, 5 — справа', '1 — left, 3 — equally, 5 — right')}</p>
    <button onclick="go(${exitPage})">${t('Кейін жалғастыру','Продолжить позже','Resume later')}</button>
  </section>`;
  const controls = [...document.querySelectorAll('.qabilet-stage [data-choice]')];
  const heading = $('qabilet-heading');
  let saved = false;
  const submit = choice => {
    if (saved) return;
    saved = true;
    clearInterval(qabiletTick);
    controls.forEach(button => { button.disabled = true; });
    onAnswer(choice);
  };
  controls.forEach(button => { button.onclick = () => submit(Number(button.dataset.choice)); });
  function updateClock() {
    const remaining = Math.max(0, deadline - Date.now());
    $('clock').textContent = Math.ceil(remaining / 1000);
    const bar = $('timebar');
    bar.style.width = `${remaining / qabiletDuration * 100}%`;
    bar.style.background = remaining <= 5000 ? '#d84b4b' : remaining <= 10000 ? '#d6a83a' : '#29a66b';
    if (remaining === 0) submit(null);
  }
  heading.focus({preventScroll: true});
  qabiletTick = setInterval(updateClock, 100);
  updateClock();
}

function renderQabiletMenu() {
  const run = qabiletRead();
  const total = qabiletBank.questions.length;
  const label = run.answers.length === total
    ? t('Есепті ашу','Открыть отчёт','Open report')
    : run.deadline || run.answers.length
      ? t('Жалғастыру','Продолжить','Resume')
      : t('210 жұпты бастау','Начать 210 пар','Start 210 pairs');
  const hero = $('app').querySelector('.hero');
  hero.insertAdjacentHTML('afterend', `<section class="card qabilet-stage qabilet-intro">
    <h2>QABILET · ${t('Сынақ нұсқасы','Пилотная версия','Pilot')}</h2>
    <p>${t('210 жұп · 13+. Әр жұпта өзіңе жақын нұсқаны таңда. 20 секунд және қосымша 10 секунд беріледі. Әр 25 жұптан кейін үзіліс бар.',
      '210 пар · 13+. Выбирай утверждение, которое тебе ближе. На пару даётся 20 секунд и ещё 10 дополнительных. После каждых 25 пар можно сделать перерыв.',
      '210 pairs · ages 13+. Choose the statement closer to you. Each pair allows 20 seconds plus 10 extra seconds. Take a break after every 25 pairs.')}</p>
    <p>${t('Жауаптар осы браузерде сақталады. Ашық тұрған жұптың уақыты тоқтамайды.',
      'Ответы сохраняются в этом браузере. Таймер открытой пары продолжает идти.',
      'Answers stay in this browser. The timer for the current pair keeps running.')}</p>
    <button id="qabilet-start" class="gold">${label}</button>
  </section>`);
  $('qabilet-start').onclick = () => qabiletNext(qabiletRead());
}

function qabiletScores(answers) {
  const scores = {talents: [], values: [], motivation: [], interests: []};
  qabiletBank.questions.forEach(({group, left, right}, index) => {
    const choice = answers[index];
    for (const [id, points] of [[left, 3 - choice], [right, choice - 3]]) {
      const entry = scores[group][id - 1] ??= {id, sum: 0, answered: 0};
      if (choice == null) continue;
      entry.sum += points;
      entry.answered++;
    }
  });
  for (const group of Object.values(scores)) {
    group.sort((a, b) => (b.sum / (b.answered || 1)) - (a.sum / (a.answered || 1)) || a.id - b.id);
  }
  return scores;
}

function renderQabiletReport(answers) {
  renderQabiletSummary({
    scores: qabiletScores(answers),
    answered: answers.filter(choice => choice !== null).length,
    total: answers.length,
  });
}

function renderQabiletSummary(report, options = {}) {
  const { scores, answered, total } = report;
  qabiletOpenReport = () => renderQabiletSummary(report, options);
  const sections = {
    values: t('Құндылықтар','Ценности','Values'),
    motivation: t('Мотивация','Мотивация','Motivation'),
    interests: t('Қызығушылықтар','Интересы','Interests'),
  };
  const score = entry => entry.sum / entry.answered;
  const comparison = group => group.every(entry => entry.answered >= 2)
    && group.some(entry => score(entry) !== score(group[0]));
  const ranks = qTalentRanks(report);
  const caution = t('Бұл жауаптарыңа негізделген сынақ есебі. Әдістеме әлі тексерілген жоқ.',
    'Это пробный отчёт по твоим ответам. Методика ещё не прошла проверку.',
    'This pilot report summarizes the responses. The method has yet to be validated.');
  $('app').innerHTML = `<article class="surface talent-panel qabilet-report">
    <div class="qabilet-report-head"><img src="qabilet.png" alt=""><h1>QABILET</h1></div>
    ${options.student ? `<h2>${esc(options.student)}</h2><p>${esc([options.className, accountDate(options.completedAt)].filter(Boolean).join(' · '))}</p>` : ''}
    <p>${caution}</p>
    <p>${t('Жауап берілді','Отвечено','Answered')} ${answered} / ${total} · ${t('Өткізілді','Пропущено','Skipped')} ${total - answered}</p>
    <h2>${t('Таланттар картасы','Карта талантов','Talent map')}</h2>
    ${ranks.size ? '' : `<p>${t('Рейтинг үшін жауаптар жеткіліксіз немесе нәтижелер бірдей.', 'Для рейтинга недостаточно ответов или результаты совпадают.', 'There are too few answers to rank the talents, or the scores are all tied.')}</p>`}
    ${designTalentGrid(ranks, false)}
    <div class="qabilet-report-groups">${Object.entries(sections).map(([key, label]) => `<section>
      <h2>${label}</h2>
      ${comparison(scores[key])
        ? `<ol>${scores[key].map(entry => `<li value="${scores[key].findIndex(candidate => score(candidate) === score(entry)) + 1}">${esc(qabiletBank.dimensions[key][entry.id - 1][L])}</li>`).join('')}</ol>`
        : `<p>${t('Айқын басымдық байқалмады.', 'Явного приоритета по ответам нет.', 'The answers show no clear priority.')}</p>`}
    </section>`).join('')}</div>
    <div class="qabilet-print-actions"><button class="gold" onclick="window.print()">${t('Басып шығару / PDF','Печать / PDF','Print / PDF')}</button>
    <button id="open-qabilet-portfolio">${t('Толық есеп','Полный отчёт','Full report')}</button>
    ${options.account && !options.student ? `<button onclick="go(1)">${t('Барлық тесттер','Все тесты','All tests')}</button>` : ''}
    <button onclick="go(${options.account ? 6 : 1})">${options.account
      ? t('Кабинетке оралу','В кабинет','Back to account')
      : t('Тесттерге оралу','К тестам','Back to tests')}</button></div>
  </article>`;
  $('open-qabilet-portfolio').onclick = () => {
    qabiletOpenReport = () => renderPortfolioReport({qabilet: report, student: options.student, exitPage: options.account ? 6 : 1});
    qabiletOpenReport();
  };
}

window.addEventListener('storage', event => {
  if (event.key === 'bagyt-' + qabiletStorageKey && qabiletOpen) {
    clearTimeout(qabiletAdvance);
    qabiletNext(qabiletRead());
  }
});
