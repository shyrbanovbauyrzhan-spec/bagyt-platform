// BAĞYT · the home page of a signed-in student: the companion with its flame, the road of tests and the next step.
import { tr } from './i18n.js?v=39';
import { charOf, flameNow, flameSize, myPet, nextStage, stageOf } from './avatar.js?v=74';
import { flameSvg } from './pets.js?v=74';
import { STOP_COLORS, readStops } from './stops.js?v=74';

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
  if (next === 'report') return tr(['Жолдың соңына жеттік! Өзің туралы кітабың дайын.', 'Мы дошли до конца пути! Книга о тебе готова.', 'We reached the end of the road! The book about you is ready.']);
  if (next === 'code') return tr(['Анкета бітті. Жалғастыру үшін промокод керек.', 'Анкета готова. Чтобы идти дальше, нужен промокод.', 'The questionnaire is done. You need a promo code to go on.']);
  if (next === 'anketa') return tr([`Сәлем, ${name}! Анкетадан бастайық.`, `Привет, ${name}! Начнём с анкеты.`, `Hi, ${name}! Let’s start with the questionnaire.`]);
  if (days > 1) return tr([`${name}, келгенің жақсы болды! Келесі аялдамаға барайық.`, `${name}, рад тебя видеть! Идём к следующей остановке.`, `${name}, good to see you! On to the next stop.`]);
  return tr(['Жақсы келе жатырмыз! Келесі аялдамаға барайық.', 'Отлично идём! Впереди следующая остановка.', 'We’re doing well! On to the next stop.']);
}

/** sessions is null when the account did not answer in time: then the page sends the student to the list of tests. */
export function studentHome(root, { name, sessions, xp, role, access, tasks, onLight }) {
  const { known, stops, next, kind, openTask, facts: { tests } } = readStops({ sessions, role, access, tasks });
  const doneCount = tests.length;
  const flame = flameNow();
  const stage = stageOf(doneCount), after = nextStage(doneCount);

  const go = {
    list: ['#/tests', tr(['Тесттерге өту', 'Перейти к тестам', 'Go to the tests']), ''],
    code: ['#/cabinet', tr(['Промокодты енгізу', 'Ввести промокод', 'Enter a promo code']), ''],
    task: ['#/road', tr(['Тапсырманы ашу', 'Открыть задание', 'Open the task']), esc(openTask?.title)],
    report: ['#/consultation', tr(['Кітабымды ашу', 'Открыть мою книгу', 'Open my book']), ''],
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

  root.innerHTML = `<div class="sh">
    <section class="sh-top ${flame.mood}">
      <div class="sh-pet"><p class="sh-say" aria-live="polite">${esc(speech(flame.mood, kind, name || '', flame.days))}</p>
        <button type="button" id="sh-pet" aria-label="${esc(tr(charNames()))}">${myPet(flame.mood, { size: flameSize(doneCount) })}</button></div>
      <div class="sh-info">
        <h1>${esc(tr(charNames()))} <small>${tr([stage.name.kk, stage.name.ru, stage.name.en])}</small></h1>
        <div class="sh-flame">${flameSvg()}<p><b>${dayWord(flame.streak)}</b><span>${facts.join(' · ')}</span></p></div>
        ${after && known && !['report', 'task'].includes(kind) ? `<p class="sh-next">${tr([`Тағы ${after.min - doneCount} тест бітірсең, кейіпкерің өседі.`, `Ещё ${after.min - doneCount} ${plural(after.min - doneCount, 'тест', 'теста', 'тестов')}, и герой вырастет.`, `${after.min - doneCount} more to go, and your hero grows.`])}</p>` : ''}
        <div class="sh-act">
          ${flame.mood === 'burn' ? '' : `<button type="button" class="sh-btn" id="sh-light">${tr(['Шырақты жағу', 'Зажечь огонёк', 'Light the flame'])}</button>`}
          <a class="sh-btn ${flame.mood === 'burn' ? '' : 'ghost'}" href="${go[0]}"><span>${go[1]}${go[2] ? `<small>${go[2]}</small>` : ''}</span>${ARROW}</a>
        </div>
      </div>
    </section>
    <section class="surface sh-road"><h2>${tr(['Менің жолым', 'Мой путь', 'My road'])}</h2><ol>${stops.map(stopHtml).join('')}</ol>
      <a class="btn sh-map" href="#/road">${tr(['Жол картасын ашу', 'Открыть карту пути', 'Open the road map'])}</a>
      ${doneCount > 1 && !['report', 'task'].includes(kind) ? `<p><a class="link" href="#/consultation">${tr(['Осы уақытқа дейінгі нәтижемді көру', 'Посмотреть результаты на сегодня', 'See my results so far'])}</a></p>` : ''}</section>
    <section class="surface sh-tip"><h2>${tr(['Шырақ қалай жанады?', 'Как горит огонёк?', 'How does the flame work?'])}</h2>
      <p>${tr(['Күн сайын кіріп, тест бітірген сайын шырақ үлкейеді. Бір күн келмесең, әлсірейді. Одан көп келмесең, кейіпкерің жаурап қалады, бірақ қайтып келсең, бірден жылынады. Жинаған күндерің мен тесттерің жоғалмайды.', 'Огонёк растёт, когда ты заходишь каждый день и проходишь тесты. Пропустишь день, он ослабнет. Пропустишь больше, герой замёрзнет, но сразу согреется, когда ты вернёшься. Собранные дни и тесты не пропадают.', 'The flame grows when you come every day and finish tests. Miss a day and it weakens. Miss more and your hero gets cold, but warms up as soon as you are back. Your days and tests are never lost.'])}</p>
      <p>${tr(['Кейіпкер мен шырақ тест нәтижесіне әсер етпейді.', 'Герой и огонёк не влияют на результаты тестов.', 'The hero and the flame do not affect your test results.'])} <a class="link" href="#/avatar">${tr(['Кейіпкерді ауыстыру', 'Сменить героя', 'Change my hero'])}</a></p></section>
    <nav class="sh-links">${[['#/road/bag', '#ffc9b3', ['Сөмкем', 'Мой рюкзак', 'My bag'], ['Кейіпкеріңді киіндір', 'Одень своего героя', 'Dress your hero']], ['#/games', '#c9f0dc', ['Ойындар', 'Игры', 'Games'], ['Тесттен шаршасаң, ойнап ал', 'Отдохни между тестами', 'Rest between tests']], ['#/specialties', '#ffd48c', ['Мамандықтар', 'Специальности', 'Careers'], ['Кім болып, не істейсің', 'Кем быть и что делать', 'What people do at work']],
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

const charNames = () => { const n = charOf().name; return [n.kk, n.ru, n.en]; };
function plural(n, one, few, many) {
  const ten = n % 10, hundred = n % 100;
  return ten === 1 && hundred !== 11 ? one : ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14) ? few : many;
}
