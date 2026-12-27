// BAĞYT · the home page of a signed-in student: the companion with its flame, the road of tests and the next step.
import { tr } from './i18n.js?v=89';
import { charOf, flameNow, flameSize, myPet, nextStage, stageOf } from './avatar.js?v=89';
import { flameSvg } from './pets.js?v=75';
import { STOP_COLORS, readStops } from './stops.js?v=185';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

const CHEERS = [
  ['Ой, қытығым келді!', 'Ой, щекотно!', 'Hey, that tickles!'],
  ['Сен келсең, маған жылы.', 'С тобой мне тепло.', 'I feel warm when you are here.'],
  ['Қане, бірге жүрейік!', 'Ну что, идём вместе!', 'Come on, let’s go together!'],
];

function speech(mood, next, name, days) {
  if (mood === 'cold') return tr(['Бррр, тоңып қалдым. Шырақты қайта жағып жіберші!', 'Бррр, я замёрз. Зажги огонёк снова!', 'Brrr, I’m freezing. Light the flame again, please!']);
  if (mood === 'low') return tr(['Кеше келмедің ғой. Шырақ әлсіреп қалды.', 'Вчера тебя не было. Огонёк стал слабее.', 'You weren’t here yesterday. The flame got weaker.']);
  if (next === 'task') return tr(['Маманың саған тапсырма берді. Қарайық па?', 'Специалист дал тебе задание. Посмотрим?', 'Your counsellor gave you a task. Shall we look?']);
  if (next === 'choose') return tr(['Өзіңді таныдың. Енді мамандық таңдайық!', 'Ты узнал(а) себя. Теперь выберем профессию!', 'You know yourself now. Let’s choose a career!']);
  if (next === 'step') return tr(['Мамандық таңдалды! Енді оны жақынырақ көрейік.', 'Профессия выбрана! Теперь рассмотрим её поближе.', 'You chose a career! Now let’s take a closer look.']);
  if (next === 'wait') return tr(['Жауабың маманда. Ол оқығанша күте тұрайық.', 'Ответ у специалиста. Подождём, пока он прочитает.', 'Your answer is with the counsellor. Let’s wait.']);
  if (next === 'end') return tr(['Үш маршрутты да жүріп өттік! Керемет!', 'Мы прошли все три маршрута! Здорово!', 'We walked all three routes! Great!']);
  if (next === 'code') return tr(['Анкета бітті. Жалғастыру үшін промокод керек.', 'Анкета готова. Чтобы идти дальше, нужен промокод.', 'The questionnaire is done. You need a promo code to go on.']);
  if (next === 'anketa') return tr([`Сәлем, ${name}! Анкетадан бастайық.`, `Привет, ${name}! Начнём с анкеты.`, `Hi, ${name}! Let’s start with the questionnaire.`]);
  if (days > 1) return tr([`${name}, келгенің жақсы болды! Келесі аялдамаға барайық.`, `${name}, рад тебя видеть! Идём к следующей остановке.`, `${name}, good to see you! On to the next stop.`]);
  return tr(['Жақсы келе жатырмыз! Келесі аялдамаға барайық.', 'Отлично идём! Впереди следующая остановка.', 'We’re doing well! On to the next stop.']);
}

/** sessions is null when the account did not answer in time: then the page sends the student to the list of tests. */
export function studentHome(root, { name, sessions, xp, role, access, tasks, goal, onLight }) {
  const { known, stops, next, kind, allDone, openTask, stages, facts: { tests } } = readStops({ sessions, role, access, tasks, goal });
  const doneCount = tests.length;
  const flame = flameNow();
  const stage = stageOf(doneCount), after = nextStage(doneCount);

  const go = {
    list: ['#/tests', tr(['Тесттерге өту', 'Перейти к тестам', 'Go to the tests']), ''],
    code: ['#/cabinet', tr(['Промокодты енгізу', 'Ввести промокод', 'Enter a promo code']), ''],
    task: ['#/road', tr(['Тапсырманы ашу', 'Открыть задание', 'Open the task']), esc(openTask?.title)],
    choose: ['#/road', tr(['Мамандық таңдау', 'Выбрать профессию', 'Choose a career']), ''],
    step: ['#/road', tr(['Жолды жалғастыру', 'Продолжить путь', 'Continue my road']), ''],
    wait: ['#/road', tr(['Жол картасын ашу', 'Открыть карту пути', 'Open the road map']), ''],
    end: ['#/road', tr(['Жолыма қарау', 'Посмотреть мой путь', 'See my road']), ''],
  }[kind] || [`#/test/${next.key}`, next.progress !== null ? tr(['Жалғастыру', 'Продолжить', 'Continue']) : tr(['Бастау', 'Начать', 'Start']), next.name];

  const dayWord = (n) => n === 1 ? tr(flame.days === 1 ? ['Бүгін бірінші күнің', 'Сегодня твой первый день', 'This is your first day'] : ['Санақ қайта басталды, бірінші күн', 'Счёт начался заново, день первый', 'A new count, day one']) : tr([`${n} күн қатар келдің`, `${n} ${plural(n, 'день', 'дня', 'дней')} подряд`, `${n} day${n === 1 ? '' : 's'} in a row`]);
  const facts = [
    tr([`Барлығы ${flame.days} күн`, `Всего ${flame.days} ${plural(flame.days, 'день', 'дня', 'дней')}`, `${flame.days} day${flame.days === 1 ? '' : 's'} in total`]),
    known ? tr([`${doneCount} тест бітті`, `Пройдено тестов: ${doneCount}`, `${doneCount} test${doneCount === 1 ? '' : 's'} done`]) : '',
    `${xp} XP`,
  ].filter(Boolean);

  const stopHtml = (s, i) => {
    const current = next && s.key === next.key;
    const status = s.done ? tr(['Бітті', 'Готово', 'Done'])
      : s.progress !== null ? `${s.progress}%`
        : !known ? ''
          : !s.open ? tr(['Промокодпен ашылады', 'Откроется по промокоду', 'Opens with a promo code'])
            : !s.ready ? tr(['Анкетадан кейін', 'После анкеты', 'After the questionnaire'])
              : `${s.n} ${tr(['сұрақ', 'вопросов', 'questions'])}`;
    const inner = `<i>${s.done ? '✓' : i + 1}</i><span><b>${s.name}</b><small>${status}</small></span>`;
    const cls = `${s.done ? 'done' : ''} ${current ? 'now' : ''} ${known && !s.ready && !s.done ? 'shut' : ''}`;
    return `<li class="${cls}" style="--c:${STOP_COLORS[s.key] || '#83b9ff'}">${s.ready || s.done ? `<a href="#/test/${s.key}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
  };

  // The three stages; the tests are listed only while the first one is not finished.
  const stageHtml = (stage, i) => {
    const inner = `<i>${stage.done ? '✓' : i + 1}</i><span><b>${stage.name}</b><small>${i === 0 && allDone ? tr(['Кітабымды ашу', 'Открыть мою книгу', 'Open my book']) : stage.done ? tr(['Бітті', 'Готово', 'Done']) : stage.note || (stage.now ? tr(['Қазір осындасың', 'Ты сейчас здесь', 'You are here']) : tr(['Кейін ашылады', 'Откроется позже', 'Opens later']))}</small></span>`;
    const cls = stage.done ? 'done' : stage.now ? 'now' : 'shut';
    return `<li class="${cls}" style="--c:${['#f4c765', '#8fd0ff', '#86dca9'][i]}">${cls === 'shut' ? `<div>${inner}</div>` : `<a href="${i === 0 && allDone ? '#/consultation' : '#/road'}">${inner}</a>`}</li>${i === 0 && !stage.done ? `<li class="sh-tests"><ol>${stops.map(stopHtml).join('')}</ol></li>` : ''}`;
  };

  root.innerHTML = `<div class="sh">
    <section class="sh-top ${flame.mood}">
      <div class="sh-pet"><p class="sh-say" aria-live="polite">${esc(speech(flame.mood, kind, name || '', flame.days))}</p>
        <button type="button" id="sh-pet" aria-label="${esc(tr(charNames()))}">${myPet(flame.mood, { size: flameSize(doneCount) })}</button></div>
      <div class="sh-info">
        <h1>${esc(tr(charNames()))} <small>${tr([stage.name.kk, stage.name.ru, stage.name.en])}</small></h1>
        <div class="sh-flame">${flameSvg()}<p><b>${dayWord(flame.streak)}</b><span>${facts.join(' · ')}</span></p></div>
        ${after && known && next ? `<p class="sh-next">${tr([`Тағы ${after.min - doneCount} тест бітірсең, кейіпкерің өседі.`, `Ещё ${after.min - doneCount} ${plural(after.min - doneCount, 'тест', 'теста', 'тестов')}, и герой вырастет.`, `${after.min - doneCount} more to go, and your hero grows.`])}</p>` : ''}
        <div class="sh-act">
          ${flame.mood === 'burn' ? '' : `<button type="button" class="sh-btn" id="sh-light">${tr(['Шырақты жағу', 'Зажечь огонёк', 'Light the flame'])}</button>`}
          <a class="sh-btn ${flame.mood === 'burn' ? '' : 'ghost'}" href="${go[0]}"><span>${go[1]}${go[2] ? `<small>${go[2]}</small>` : ''}</span>${ARROW}</a>
        </div>
      </div>
    </section>
    <section class="surface sh-road"><h2>${tr(['Менің жолым', 'Мой путь', 'My road'])}</h2><ol class="sh-stages">${stages.map(stageHtml).join('')}</ol>
      <a class="btn sh-map" href="#/road">${tr(['Жол картасын ашу', 'Открыть карту пути', 'Open the road map'])}</a>
      ${doneCount > 1 && !allDone ? `<p><a class="link" href="#/consultation">${tr(['Осы уақытқа дейінгі нәтижемді көру', 'Посмотреть результаты на сегодня', 'See my results so far'])}</a></p>` : ''}</section>
    <section class="surface sh-tip"><h2>${tr(['Шырақ қалай жанады?', 'Как горит огонёк?', 'How does the flame work?'])}</h2>
      <p>${tr(['Күн сайын кіріп, тест бітірген сайын шырақ үлкейеді. Бір күн келмесең, әлсірейді. Одан көп келмесең, кейіпкерің жаурап қалады, бірақ қайтып келсең, бірден жылынады. Жинаған күндерің мен тесттерің жоғалмайды.', 'Огонёк растёт, когда ты заходишь каждый день и проходишь тесты. Пропустишь день, он ослабнет. Пропустишь больше, герой замёрзнет, но сразу согреется, когда ты вернёшься. Собранные дни и тесты не пропадают.', 'The flame grows when you come every day and finish tests. Miss a day and it weakens. Miss more and your hero gets cold, but warms up as soon as you are back. Your days and tests are never lost.'])}</p>
      <p>${tr(['Кейіпкер мен шырақ тест нәтижесіне әсер етпейді.', 'Герой и огонёк не влияют на результаты тестов.', 'The hero and the flame do not affect your test results.'])} <a class="link" href="#/avatar">${tr(['Кейіпкерді ауыстыру', 'Сменить героя', 'Change my hero'])}</a></p></section>
    <nav class="sh-links">${[['sim/', '#ffe0a0', ['Бағыт Сим', 'Бағыт Сим', 'Bagyt Sim'], ['Мамандықты 3D ойында істеп көр', 'Попробуй профессию в 3D-игре', 'Try a career in a 3D game']], ['#/road/bag', '#ffc9b3', ['Сөмкем', 'Мой рюкзак', 'My bag'], ['Кейіпкеріңді киіндір', 'Одень своего героя', 'Dress your hero']], ['#/games', '#c9f0dc', ['Ойындар', 'Игры', 'Games'], ['Тесттен шаршасаң, ойнап ал', 'Отдохни между тестами', 'Rest between tests']], ['#/specialties', '#ffd48c', ['Мамандықтар', 'Специальности', 'Careers'], ['Кім болып, не істейсің', 'Кем быть и что делать', 'What people do at work']],
      ['#/universities', '#bfe0ff', ['Университеттер', 'Университеты', 'Universities'], ['Қайда оқуға болады', 'Где можно учиться', 'Where to study']],
      ['#/grants', '#d6cfff', ['Гранттар', 'Гранты', 'Grants'], ['Балың грантқа жете ме', 'Хватит ли баллов на грант', 'Is your score enough']]]
      .map(([href, color, title, lead]) => `<a href="${href}" style="--c:${color}"><b>${tr(title)}</b><small>${tr(lead)}</small>${ARROW}</a>`).join('')}</nav>
  </div>`;

  const say = root.querySelector('.sh-say'), top = root.querySelector('.sh-top'), button = root.querySelector('#sh-pet');
  let cheer = 0, calm;
  const draw = (mood) => { button.innerHTML = myPet(mood, { size: flameSize(doneCount) }); };
  const rejoice = (text) => {
    clearTimeout(calm);
    say.textContent = text;
    draw('joy');
    calm = setTimeout(() => { if (button.isConnected) draw('burn'); }, 2200);
  };
  button.onclick = () => { if (flameNow().mood === 'burn') rejoice(tr(CHEERS[cheer++ % CHEERS.length])); };
  root.querySelector('#sh-light')?.addEventListener('click', (event) => {
    onLight();
    top.classList.remove('low', 'cold');
    event.target.remove();
    root.querySelector('.sh-act .sh-btn').classList.remove('ghost');
    rejoice(tr(['Уһ, жылынып қалдым! Рақмет. Кеттік!', 'Ух, согрелся! Спасибо. Пошли!', 'Ah, warm again! Thank you. Let’s go!']));
  });
}

/** The home page of counsellors and the admin: their own character at the top, then what they open most. */
export function staffHome(root, { name, role }) {
  const work = role === 'admin' ? [['#/admin', ['Промокод беру', 'Выдать промокод', 'Give codes']], ['#/admin/counselor', ['Профориентолог шақыру', 'Пригласить профориентолога', 'Invite a counsellor']], ['#/admin/find', ['Оқушыны табу', 'Найти ученика', 'Find a student']]]
    : role === 'counselor' ? [['#/counselor/codes', ['Оқушыны шақыру', 'Пригласить ученика', 'Invite a student']], ['#/counselor/students', ['Оқушыларым', 'Мои ученики', 'My students']], ['#/counselor/tasks', ['Тапсырмалар', 'Задания', 'Tasks']]] : [['#/tests', ['Тесттер', 'Тесты', 'Tests']]];
  root.innerHTML = `<div class="sh sh-staff">
    <section class="sh-top burn">
      <div class="sh-pet"><p class="sh-say" aria-live="polite">${esc(tr([`Сәлем, ${name || ''}! Бүгін не істейміз?`, `Привет, ${name || ''}! Чем займёмся сегодня?`, `Hi, ${name || ''}! What shall we do today?`]))}</p>
        <button type="button" id="sh-pet" aria-label="${esc(tr(charNames()))}">${myPet('burn', { size: 1 })}</button></div>
      <div class="sh-info"><h1>${esc(tr(charNames()))}</h1>
        <div class="sh-act">${work.map(([href, title], i) => `<a class="sh-btn ${i ? 'ghost' : ''}" href="${href}"><span>${tr(title)}</span>${ARROW}</a>`).join('')}</div>
        <a class="sh-swap" href="#/avatar">${tr(['Кейіпкерді ауыстыру, 12 түрі бар', 'Сменить героя, их двенадцать', 'Change my hero, there are twelve'])}</a></div>
    </section>
    <nav class="sh-links">${[['sim/', '#ffe0a0', ['Бағыт Сим', 'Бағыт Сим', 'Bagyt Sim'], ['Мамандықты 3D ойында істеп көр', 'Попробуй профессию в 3D-игре', 'Try a career in a 3D game']], ['#/tests', '#ffc9b3', ['Тесттер', 'Тесты', 'Tests'], ['Қандай адамсың, неге бейімсің', 'Какой ты и к чему склонен', 'Who you are and what suits you']],
    ['#/specialties', '#ffd48c', ['Мамандықтар', 'Специальности', 'Careers'], ['Кім болып, не істейсің', 'Кем быть и что делать', 'What people do at work']],
    ['#/universities', '#bfe0ff', ['Университеттер', 'Университеты', 'Universities'], ['Қайда оқуға болады', 'Где можно учиться', 'Where to study']],
    ['#/grants', '#d6cfff', ['Гранттар', 'Гранты', 'Grants'], ['Балың грантқа жете ме', 'Хватит ли баллов на грант', 'Is your score enough']],
    ['#/applicant', '#c9f0dc', ['Талапкер', 'Абитуриент', 'Applicants'], ['Оқуға түсу жолы', 'Как поступить', 'How to apply']],
    ['#/games', '#f7d3e4', ['Ойындар', 'Игры', 'Games'], ['Тесттен кейін демалу', 'Отдых между тестами', 'Rest between tests']]]
    .map(([href, color, title, lead]) => `<a href="${href}" style="--c:${color}"><b>${tr(title)}</b><small>${tr(lead)}</small>${ARROW}</a>`).join('')}</nav></div>`;
  const say = root.querySelector('.sh-say');
  let cheer = 0;
  root.querySelector('#sh-pet').onclick = () => { say.textContent = tr(CHEERS[cheer++ % CHEERS.length]); };
}

const charNames = () => { const n = charOf().name; return [n.kk, n.ru, n.en]; };
function plural(n, one, few, many) {
  const ten = n % 10, hundred = n % 100;
  return ten === 1 && hundred !== 11 ? one : ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14) ? few : many;
}
