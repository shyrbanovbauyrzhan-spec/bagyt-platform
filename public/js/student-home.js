// BAĞYT · the home page of a signed-in student: the companion with its flame, the road of tests and the next step.
import { tr } from './i18n.js?v=39';
import { MAIN_TESTS, canOpenTest, testName, testQuestionCount, visibleTests } from './test-plan.js?v=68';
import { charOf, flameNow, flameSize, gearHtml, nextStage, stageOf } from './avatar.js?v=70';
import { flameSvg, petSvg } from './pets.js?v=70';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const COLORS = { anketa: '#f4c765', types16: '#a594ff', gardner: '#f49a45', riasec: '#35b597', enneagram: '#f0719d', personality: '#5fb0f5' };
const ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

const CHEERS = [
  ['Ой, қытығым келді!', 'Ой, щекотно!', 'Hey, that tickles!'],
  ['Сен келсең, маған жылы.', 'С тобой мне тепло.', 'I feel warm when you are here.'],
  ['Қане, бірге жүрейік!', 'Ну что, идём вместе!', 'Come on, let’s go together!'],
];

function speech(mood, next, name, days) {
  if (mood === 'cold') return tr(['Бррр, тоңып қалдым. Шырақты қайта жағып жіберші!', 'Бррр, я замёрз. Зажги огонёк снова!', 'Brrr, I’m freezing. Light the flame again, please!']);
  if (mood === 'low') return tr(['Кеше келмедің ғой. Шырақ әлсіреп қалды.', 'Вчера тебя не было. Огонёк стал слабее.', 'You weren’t here yesterday. The flame got weaker.']);
  if (next === 'report') return tr(['Жолдың соңына жеттік! Өзің туралы кітабың дайын.', 'Мы дошли до конца пути! Книга о тебе готова.', 'We reached the end of the road! The book about you is ready.']);
  if (next === 'code') return tr(['Анкета бітті. Жалғастыру үшін промокод керек.', 'Анкета готова. Чтобы идти дальше, нужен промокод.', 'The questionnaire is done. You need a promo code to go on.']);
  if (next === 'anketa') return tr([`Сәлем, ${name}! Анкетадан бастайық.`, `Привет, ${name}! Начнём с анкеты.`, `Hi, ${name}! Let’s start with the questionnaire.`]);
  if (days > 1) return tr([`${name}, келгенің жақсы болды! Келесі аялдамаға барайық.`, `${name}, рад тебя видеть! Идём к следующей остановке.`, `${name}, good to see you! On to the next stop.`]);
  return tr(['Жақсы келе жатырмыз! Келесі аялдамаға барайық.', 'Отлично идём! Впереди следующая остановка.', 'We’re doing well! On to the next stop.']);
}

/** sessions is null when the account did not answer in time: then the page sends the student to the list of tests. */
export function studentHome(root, { name, sessions, xp, role, access, onLight }) {
  const known = Array.isArray(sessions);
  const of = (key) => (sessions || []).find((s) => s.test_key === key && s.status !== 'reset');
  const isDone = (key) => (sessions || []).some((s) => s.test_key === key && s.status === 'completed');
  const anketaDone = role !== 'student' || isDone('anketa');
  // A student who joined by a group link sees only the tests of that link.
  const byLink = (access || []).some((code) => code.sign_in);
  const extra = visibleTests(role, access).filter((test) => !MAIN_TESTS.includes(test));
  const stops = [...MAIN_TESTS, ...extra].map((test) => {
    const session = of(test.key), done = isDone(test.key), open = canOpenTest(role, access, test.key);
    return { key: test.key, name: testName(test), n: testQuestionCount(test), done, open, ready: open && (test.key === 'anketa' || anketaDone), progress: session && !done ? session.progress || 0 : null };
  }).filter((stop) => !byLink || stop.open || stop.done);
  const doneCount = known ? new Set(sessions.filter((s) => s.status === 'completed').map((s) => s.test_key)).size : 0;
  const main = byLink ? stops : stops.slice(0, MAIN_TESTS.length);
  const next = stops.find((s) => !s.done && s.ready);
  const kind = !known ? 'list' : next ? next.key : main.every((s) => s.done) ? 'report' : 'code';
  const flame = flameNow();
  const stage = stageOf(doneCount), after = nextStage(doneCount);

  const go = {
    list: ['#/tests', tr(['Тесттерге өту', 'Перейти к тестам', 'Go to the tests']), ''],
    code: ['#/cabinet', tr(['Промокодты енгізу', 'Ввести промокод', 'Enter a promo code']), ''],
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
    return `<li class="${cls}" style="--c:${COLORS[s.key] || '#83b9ff'}">${s.ready || s.done ? `<a href="#/test/${s.key}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
  };

  root.innerHTML = `<div class="sh">
    <section class="sh-top ${flame.mood}">
      <div class="sh-pet"><p class="sh-say" aria-live="polite">${esc(speech(flame.mood, kind, name || '', flame.days))}</p>
        <button type="button" id="sh-pet" aria-label="${esc(tr(charNames()))}">${petSvg(charOf().id, flame.mood, { size: flameSize(doneCount) })}</button></div>
      <div class="sh-info">
        <h1>${esc(tr(charNames()))} <small>${tr([stage.name.kk, stage.name.ru, stage.name.en])}</small></h1>
        <div class="sh-flame">${flameSvg()}<p><b>${dayWord(flame.streak)}</b><span>${facts.join(' · ')}</span></p></div>
        ${stage.gear ? `<div class="sh-gear">${gearHtml(doneCount)}</div>` : ''}
        ${after && known && kind !== 'report' ? `<p class="sh-next">${tr([`Тағы ${after.min - doneCount} тест бітірсең, кейіпкерің өседі.`, `Ещё ${after.min - doneCount} ${plural(after.min - doneCount, 'тест', 'теста', 'тестов')}, и герой вырастет.`, `${after.min - doneCount} more to go, and your hero grows.`])}</p>` : ''}
        <div class="sh-act">
          ${flame.mood === 'burn' ? '' : `<button type="button" class="sh-btn" id="sh-light">${tr(['Шырақты жағу', 'Зажечь огонёк', 'Light the flame'])}</button>`}
          <a class="sh-btn ${flame.mood === 'burn' ? '' : 'ghost'}" href="${go[0]}"><span>${go[1]}${go[2] ? `<small>${go[2]}</small>` : ''}</span>${ARROW}</a>
        </div>
      </div>
    </section>
    <section class="surface sh-road"><h2>${tr(['Менің жолым', 'Мой путь', 'My road'])}</h2><ol>${stops.map(stopHtml).join('')}</ol>
      ${doneCount > 1 && kind !== 'report' ? `<p><a class="link" href="#/consultation">${tr(['Осы уақытқа дейінгі нәтижемді көру', 'Посмотреть результаты на сегодня', 'See my results so far'])}</a></p>` : ''}</section>
    <section class="surface sh-tip"><h2>${tr(['Шырақ қалай жанады?', 'Как горит огонёк?', 'How does the flame work?'])}</h2>
      <p>${tr(['Күн сайын кіріп, тест бітірген сайын шырақ үлкейеді. Бір күн келмесең, әлсірейді. Одан көп келмесең, кейіпкерің жаурап қалады, бірақ қайтып келсең, бірден жылынады. Жинаған күндерің мен тесттерің жоғалмайды.', 'Огонёк растёт, когда ты заходишь каждый день и проходишь тесты. Пропустишь день, он ослабнет. Пропустишь больше, герой замёрзнет, но сразу согреется, когда ты вернёшься. Собранные дни и тесты не пропадают.', 'The flame grows when you come every day and finish tests. Miss a day and it weakens. Miss more and your hero gets cold, but warms up as soon as you are back. Your days and tests are never lost.'])}</p>
      <p>${tr(['Кейіпкер мен шырақ тест нәтижесіне әсер етпейді.', 'Герой и огонёк не влияют на результаты тестов.', 'The hero and the flame do not affect your test results.'])} <a class="link" href="#/avatar">${tr(['Кейіпкерді ауыстыру', 'Сменить героя', 'Change my hero'])}</a></p></section>
    <nav class="sh-links">${[['#/specialties', '#ffd48c', ['Мамандықтар', 'Специальности', 'Careers'], ['Кім болып, не істейсің', 'Кем быть и что делать', 'What people do at work']],
      ['#/universities', '#bfe0ff', ['Университеттер', 'Университеты', 'Universities'], ['Қайда оқуға болады', 'Где можно учиться', 'Where to study']],
      ['#/grants', '#d6cfff', ['Гранттар', 'Гранты', 'Grants'], ['Балың грантқа жете ме', 'Хватит ли баллов на грант', 'Is your score enough']]]
      .map(([href, color, title, lead]) => `<a href="${href}" style="--c:${color}"><b>${tr(title)}</b><small>${tr(lead)}</small>${ARROW}</a>`).join('')}</nav>
  </div>`;

  const say = root.querySelector('.sh-say'), top = root.querySelector('.sh-top'), button = root.querySelector('#sh-pet');
  let cheer = 0, calm;
  const draw = (mood) => { button.innerHTML = petSvg(charOf().id, mood, { size: flameSize(doneCount) }); };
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
