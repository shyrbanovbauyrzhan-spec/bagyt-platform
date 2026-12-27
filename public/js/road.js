// BAĞYT · the student's road map and the bag with things the character can wear.
import { TESTS, getLang, tr } from './i18n.js?v=89';
import { THINGS, charOf, flameNow, flameSize, gamesWon, hasThing, myPet, thingRule, wearNow } from './avatar.js?v=89';
import { itemSvg, slotOf } from './pets.js?v=75';
import { STOP_COLORS, readStops } from './stops.js?v=176';
import { careerNames, likeChange, stepChange, stepFacts, stepNote } from './goal.js?v=176';
import { scenery } from './road-scenes.js?v=75';
import { testName } from './test-plan.js?v=89';
import { preferences } from './startup.js?v=46';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (o) => o[getLang()] ?? o.kk;
const date = (value) => value ? new Date(value).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ru-RU') : '';
// On phones and tablets the card lies over the map, so long lists start folded.
const narrow = () => matchMedia('(max-width:1000px)').matches;
const shortName = (name) => name.replace(/ \(.*\)$/, '');

const glyph = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const BOOK = glyph('<path d="M4 5q5-2 8 1q3-3 8-1v14q-5-2-8 1q-3-3-8-1zM12 6v14"/>');
const NOTE = glyph('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>');
const LOCK = glyph('<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>');
const TICK = glyph('<path d="M5 12l5 5L20 7"/>');
const STAR = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37Z" fill="#fff8dc" stroke="#e09a17" stroke-width="5" stroke-linejoin="round"/></svg>';

const FLAG = '<svg class="rd-flag" viewBox="0 0 40 52" aria-hidden="true"><path d="M6 50V4" stroke="#17182f" stroke-width="5" stroke-linecap="round"/><path d="M8 5Q18 0 26 6T38 6V25Q30 30 22 25T8 26Z" fill="#2fbf83" stroke="#17182f" stroke-width="3.5" stroke-linejoin="round"/></svg>';
const PICTURES = {
  anketa: '<path d="M6 4h12v17H6zM9 2.5h6V6H9zM9 11h6M9 15h4"/>',
  riasec: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5L13.5 13.500L8.5 15.500L10.5 10.500Z"/>',
  personality: '<path d="M12 20C4 14.5 3 11 3 8.500A4.5 4.5 0 0 1 12 7A4.5 4.5 0 0 1 21 8.500C21 11 20 14.5 12 20Z"/>',
  types16: '<circle cx="8.5" cy="9" r="3.5"/><circle cx="16.5" cy="10" r="2.8"/><path d="M2.5 20Q3 14.5 8.5 14.500T14.5 20M17 15.500Q21 15.5 21.5 20"/>',
  gardner: '<path d="M9 18h6M10 21h4M8.5 15C5 12.5 5 4 12 3.500C19 4 19 12.5 15.5 15Z"/>',
  enneagram: '<path d="M12 3L14.5 9.200L21 9.700L16 14L17.6 20.500L12 17L6.4 20.500L8 14L3 9.700L9.5 9.200Z"/>',
};
const OTHER = '<path d="M5 20V9M12 20V4M19 20v-8"/>';
const PLACES = {
  tests: '<circle cx="12" cy="8" r="4.500"/><path d="M4 21C4 15.5 7 14 12 14S20 15.5 20 21"/>',
  compare: '<path d="M12 4V20M7 20H17M4 8H20M4 8L1.5 14H6.500ZM20 8L17.5 14H22.500Z"/>',
  choose: '<path d="M6 21V4M6 5Q11 2 14 5T20 5V14Q17 16 14 14T6 14"/>',
  day: '<path d="M4.500 20.500L13.5 10.500M11 5.500L19 12.500L16 16L8.5 9ZM11 5.500L14 3L21 9.500L19 12.500"/>',
  talk: '<path d="M4 5H20V16H11L6 20V16H4ZM8 10H16"/>',
  unt: '<path d="M2 9L12 4L22 9L12 14ZM6 11.500V17Q12 21 18 17V11.500M22 9V15"/>',
  uni: '<path d="M3 9L12 3L21 9ZM5 9V18M10 9V18M14 9V18M19 9V18M3 21H21"/>',
};

/** A smooth line through the points, as one curve per stop so that its length can be measured stop by stop. */
function curves(points) {
  const q = [points[0], ...points, points.at(-1)];
  return points.slice(1).map((c, i) => {
    const [a, b, , d] = q.slice(i, i + 4);
    return `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  });
}

export function roadTabs(tab) {
  return `<nav class="tabs rd-tabs">${[['', '#/road', ['Карта', 'Карта', 'Map']], ['bag', '#/road/bag', ['Сөмкем', 'Мой рюкзак', 'My bag']], ['games', '#/games', ['Ойындар', 'Игры', 'Games']]].map(([id, href, name]) => `<a href="${href}" class="${id === tab ? 'active' : ''}">${tr(name)}</a>`).join('')}</nav>`;
}

const LOOK = {
  tests: ['#f4c765', ['Тесттер', 'Тесты', 'Tests']], report: ['#ffd98a', ['Кітабың', 'Твоя книга', 'Your book']],
  compare: ['#8fd0ff', ['Салыстыр', 'Сравни', 'Compare']], choose: ['#ff9f7a', ['Таңдауың', 'Твой выбор', 'Your choice']],
  tasks: ['#f0a3c4', ['Маман тапсырмасы', 'Задания специалиста', 'Counsellor’s tasks']], later: ['#f0a3c4', ['Маман тапсырмасы', 'Задание специалиста', 'Counsellor’s task']],
  star: ['#ffe9a8', ['Мақсатың', 'Твоя цель', 'Your goal']],
};
/** All stops in one list; each knows its stage. */
const listOf = ({ stages }) => stages.flatMap((stage, n) => stage.stops.map((s) => s.type === 'step'
  ? { ...s, stage: n, label: tr(s.step.name), color: s.step.color } : { ...s, stage: n, label: tr(LOOK[s.type][1]), color: LOOK[s.type][0] }));

/** Places of the stops: every stage starts a new row, and the road turns at the end of each row. */
function layout(stages, phone) {
  const per = phone ? 2 : 3, W = phone ? 360 : 960, step = phone ? 232 : 270, head = phone ? 62 : 56;
  const rows = [], points = [], signs = [];
  let y = phone ? 246 : 262;
  stages.forEach((stage, n) => {
    for (let k = 0; k < stage.stops.length; k += per) {
      if (rows.length) y += step + (k ? 0 : head);
      const back = rows.length % 2, size = Math.min(per, stage.stops.length - k);
      if (!k) signs.push({ n, right: !back, y: y - (phone ? 206 : 226) });
      for (let i = 0; i < size; i++) {
        const place = size === 1 ? 0 : i / (size - 1) * (per - 1), col = back ? per - 1 - place : place;
        points.push([Math.round(W * (col + 0.5) / per + (phone ? (col ? 8 : -8) : 0)), y + (i % 2 ? 26 : 0)]);
      }
      rows.push(y + 13);
    }
  });
  return { per, W, H: y + 188, rows, points, signs };
}

/** data: { userId, sessions, role, access, tasks, goal }
 *  onAnswer(taskId, text) resolves to true when the answer is stored; onGoal(goal) keeps the choice; picks() finds careers by the tests. */
export function roadMap(root, data, { onAnswer, onGoal, picks }) {
  const journey = readStops(data);
  const { goal, stages } = journey;
  const list = listOf(journey);
  // The character waits at the first stop with something to do; when nothing is left, at the last one reached.
  let here = list.findIndex((s) => s.state === 'open');
  if (here < 0) here = list.at(-1).state === 'done' ? list.length - 1 : Math.max(0, list.findLastIndex((s) => s.state === 'done' || s.state === 'wait'));
  const placeKey = `bagyt-road-${data.userId}`;
  const from = Math.min(Number(preferences.getItem(placeKey) ?? here), here);
  preferences.setItem(placeKey, String(here));
  let chosen = here;

  root.innerHTML = `${roadTabs('')}<div class="rd"><div class="rd-map"></div><section class="rd-card" aria-live="polite"></section></div>`;
  const map = root.querySelector('.rd-map'), card = root.querySelector('.rd-card');

  const draw = (walkFrom) => {
    const phone = map.clientWidth < 620;
    const { per, W, H, rows, points, signs } = layout(stages, phone);
    const start = [points[0][0] - (phone ? 90 : 150), points[0][1] + 20];
    const parts = curves([start, ...points]);
    const line = `M${start.join(' ')}${parts.join('')}`;
    const { ground, moving } = scenery({ W, H, rows, stops: Array.from({ length: per }, (_, i) => W * (i + 0.5) / per), end: points.at(-1), phone });
    const road = (attrs) => `<path d="${line}" fill="none" stroke-linecap="round" ${attrs}/>`;
    const islands = points.map(([x, y], i) => `<ellipse cx="${x}" cy="${y + 22}" rx="56" ry="24" fill="#17182f"/><ellipse cx="${x}" cy="${y + 17}" rx="51" ry="20" fill="${list[i].state === 'shut' ? '#7f8cc0' : '#fff'}"/><ellipse cx="${x}" cy="${y + 15}" rx="43" ry="15" fill="${list[i].state === 'shut' ? '#97a4d2' : list[i].color}" opacity=".7"/>`).join('');
    const picture = (s) => s.type === 'star' ? STAR : s.type === 'tasks' || s.type === 'later' ? NOTE : s.type === 'report' ? BOOK : glyph(PLACES[s.step?.key || s.type]);
    const gift = (s) => { const thing = s.type === 'tests' && s.state === 'open' && journey.next && THINGS.find((item) => item.after.test === journey.next.key); return thing ? `<em>${itemSvg(thing.id)}</em>` : ''; };
    map.innerHTML = `<div class="rd-in"><svg class="rd-land" viewBox="0 0 ${W} ${H}" aria-hidden="true">${ground}</svg><div class="rd-sky">${moving}</div><svg class="rd-line" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      ${road('stroke="#17182f" stroke-width="44"')}${road('stroke="#cfd9ff" stroke-width="34"')}${road('class="rd-gone" stroke="#ffc83d" stroke-width="34"')}${road('stroke="#fff" stroke-width="4" stroke-dasharray="14 18"')}${islands}<path class="rd-measure" d="M0 0" fill="none"/></svg>
      <ol>${list.map((s, i) => `<li style="left:${points[i][0] / W * 100}%;top:${points[i][1] / H * 100}%"><button type="button" class="${s.state} ${s.type}${i === here ? ' here' : ''}" style="--c:${s.color}" data-i="${i}" aria-pressed="${i === chosen}"><i>${picture(s)}<u>${s.state === 'done' ? TICK : s.state === 'shut' ? LOCK : i + 1}</u></i>${s.state === 'done' ? FLAG : ''}${gift(s)}<b>${esc(s.label)}${s.count ? ` ${s.count}` : ''}</b></button></li>`).join('')}</ol>
      ${signs.map(({ n, right, y }) => `<p class="rd-sign ${stages[n].done ? 'done' : stages[n].now ? 'now' : ''} ${right ? 'right' : ''}" style="top:${y / H * 100}%"><i>${stages[n].done ? TICK : n + 1}</i><span><small>${tr([`${n + 1}-маршрут`, `Маршрут ${n + 1}`, `Route ${n + 1}`])}</small>${stages[n].name}</span></p>`).join('')}
      <div class="rd-pet"><div>${myPet(flameNow().mood, { size: flameSize(journey.facts.tests.length) })}</div></div></div>`;
    map.style.setProperty('--ratio', `${W} / ${H}`);

    const pet = map.querySelector('.rd-pet'), measure = map.querySelector('.rd-measure');
    const place = ([x, y]) => { pet.style.left = `${x / W * 100}%`; pet.style.top = `${y / H * 100}%`; };
    const lengthTo = (i) => { measure.setAttribute('d', `M${start.join(' ')}${parts.slice(0, i + 1).join('')}`); return measure.getTotalLength(); };
    // The road behind the character is golden.
    const gone = map.querySelector('.rd-gone'), whole = gone.getTotalLength();
    gone.setAttribute('stroke-dasharray', `${whole} ${whole}`);
    const paint = (length) => gone.setAttribute('stroke-dashoffset', String(whole - length));
    const still = walkFrom === here || matchMedia('(prefers-reduced-motion:reduce)').matches;
    place(points[still ? here : walkFrom]);
    paint(lengthTo(still ? here : walkFrom));
    if (still) return;
    const a = lengthTo(walkFrom), b = lengthTo(here), time = Math.min(3200, 900 + (b - a) * 2.4);
    let begin;
    const walk = (now) => {
      if (!pet.isConnected) return;
      begin ??= now + 500;
      const t = Math.min(1, Math.max(0, (now - begin) / time)), ease = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
      const p = measure.getPointAtLength(a + (b - a) * ease);
      place([p.x, p.y]);
      paint(a + (b - a) * ease);
      pet.classList.toggle('walk', t > 0 && t < 1);
      if (t < 1) requestAnimationFrame(walk);
      else {
        pet.firstElementChild.innerHTML = myPet('joy', { size: flameSize(journey.facts.tests.length) });
        setTimeout(() => { if (pet.isConnected) pet.firstElementChild.innerHTML = myPet(flameNow().mood, { size: flameSize(journey.facts.tests.length) }); }, 1800);
      }
    };
    requestAnimationFrame(walk);
  };

  const go = (href, text) => `<a class="sh-btn" href="${href}">${text}</a>`;
  const career = (code) => `<a class="link" href="#/specialties/${code}" data-name="${code}">${code}</a>`;
  const nameAll = async () => { const name = await careerNames(); card.querySelectorAll('[data-name]').forEach((el) => { el.textContent = name(el.dataset.name); }); };

  const describe = {
    tests() {
      const { next, stops } = journey;
      const thing = next && THINGS.find((item) => item.after.test === next.key);
      const text = next ? next.progress !== null ? tr([`Қазір: ${next.name}. ${next.progress}% бітті.`, `Сейчас: ${next.name}. Готово ${next.progress}%.`, `Now: ${next.name}. ${next.progress}% done.`]) : tr([`Келесісі: ${next.name}, ${next.n} сұрақ.`, `Дальше: ${next.name}, вопросов: ${next.n}.`, `Next: ${next.name}, ${next.n} questions.`])
        : journey.allDone ? tr(['Барлық тестті бітірдің.', 'Все тесты пройдены.', 'You finished all the tests.']) : journey.known ? tr(['Қалған тесттер промокодпен ашылады.', 'Остальные тесты откроются по промокоду.', 'The other tests open with a promo code.']) : '';
      return `<p>${esc(text)}</p><details ${narrow() ? '' : 'open'}><summary class="rd-more">${tr(['Барлық тестті көру', 'Показать все тесты', 'Show all tests'])}</summary><ul class="rd-tests">${stops.map((s) => `<li class="${s.done ? 'done' : s === next ? 'now' : ''}" style="--c:${STOP_COLORS[s.key] || '#83b9ff'}">${s.done || s.ready ? `<a href="#/test/${s.key}">` : '<span>'}<i>${s.done ? TICK : glyph(PICTURES[s.key] || OTHER)}</i>${esc(shortName(s.name))}${s.done || s.ready ? '</a>' : '</span>'}</li>`).join('')}</ul></details>
        ${thing ? `<p class="rd-prize">${itemSvg(thing.id)}<span><b>${tx(thing.name)}</b><small>${tr(['Келесі тесттен кейін аласың', 'Получишь после следующего теста', 'Yours after the next test'])}</small></span></p>` : ''}
        ${next ? go(`#/test/${next.key}`, next.progress !== null ? tr(['Жалғастыру', 'Продолжить', 'Continue']) : tr(['Бастау', 'Начать', 'Start'])) : journey.allDone ? '' : journey.known ? go('#/cabinet', tr(['Промокодты енгізу', 'Ввести промокод', 'Enter a promo code'])) : go('#/tests', tr(['Тесттерге өту', 'Перейти к тестам', 'Go to the tests']))}`;
    },
    report: (s) => `<p>${s.state === 'done' ? tr(['Барлық тесттің қорытындысы, портретің және саған сай мамандықтар бір кітапта.', 'Итоги всех тестов, твой портрет и подходящие профессии в одной книге.', 'All your results, your portrait and careers that suit you in one book.']) : tr(['Тесттерді бітірсең, өзің туралы толық кітап шығады.', 'Закончишь тесты, и получишь полную книгу о себе.', 'Finish the tests and get a full book about yourself.'])}</p>${s.state === 'done' ? go('#/consultation', tr(['Кітабымды ашу', 'Открыть мою книгу', 'Open my book'])) : ''}`,
    compare: (s) => s.state === 'shut' ? `<p>${tr(['Тесттерді бітірсең, осы жерден өзіңе сай мамандықтарды көресің.', 'Закончишь тесты, и здесь появятся подходящие тебе профессии.', 'Finish the tests and see the careers that suit you here.'])}</p>`
      : `<p>${tr(['Ұнаған екі-үш мамандықты белгіле. Атауын бассаң, толық беті ашылады.', 'Отметь две-три профессии, которые понравились. Нажми на название, и откроется вся страница.', 'Mark two or three careers you like. Tap a name to open its page.'])}</p><details ${narrow() ? '' : 'open'}><summary class="sh-btn">${tr(['Мамандықтарды көру', 'Показать профессии', 'Show the careers'])}</summary><ul class="rd-picks" data-picks="like"><li>${tr(['Жүктеліп жатыр…', 'Загружаем…', 'Loading…'])}</li></ul></details><a class="link" href="#/specialties">${tr(['Барлық мамандықты қарау', 'Все специальности', 'All careers'])}</a>`,
    choose: (s) => s.state === 'shut' ? `<p>${tr(['Алдымен өзіңді таны. Содан кейін мамандық таңдау жеңіл болады.', 'Сначала узнай себя. Потом выбрать профессию будет легче.', 'Get to know yourself first. Then choosing gets easier.'])}</p>`
      : `${goal.code ? `<p>${tr(['Таңдағаның', 'Твой выбор', 'Your choice'])}: <b>${career(goal.code)}</b></p>` : `<p>${tr(['Біреуін таңда. Кейін ойың өзгерсе, ауыстыра аласың.', 'Выбери одну. Если передумаешь, выбор можно поменять.', 'Choose one. You can change it later.'])}</p>`}
        <details ${goal.code || narrow() ? '' : 'open'}><summary class="${goal.code ? 'rd-more' : 'sh-btn'}">${goal.code ? tr(['Басқасын таңдау', 'Выбрать другую', 'Choose another']) : tr(['Тізімнен таңдау', 'Выбрать из списка', 'Choose from the list'])}</summary><ul class="rd-picks" data-picks="choose"><li>${tr(['Жүктеліп жатыр…', 'Загружаем…', 'Loading…'])}</li></ul><a class="link" href="#/specialties">${tr(['Тізімде жоқ па? Бәрінен ізде', 'Нет в списке? Ищи среди всех', 'Not on the list? Search them all'])}</a></details>`,
    step(s) {
      const { step } = s, note = stepNote(goal, step.key);
      if (!goal.code) return `<p>${tr(['Мамандық таңдасаң, осы қадам ашылады.', 'Этот шаг откроется, когда выберешь профессию.', 'This step opens when you choose a career.'])}</p>`;
      const page = `<a class="link" href="#/specialties/${goal.code}">${step.key === 'uni' ? tr(['Мамандық пен университеттер', 'Профессия и университеты', 'The career and its universities']) : tr(['Мамандық беті', 'Страница профессии', 'The career page'])}</a>`;
      return `<p class="rd-for">${career(goal.code)}</p>${note === undefined ? '' : `<p class="rd-text mine">${note ? esc(note) : tr(['Орындадың.', 'Сделано.', 'Done.'])}</p>`}
        <details ${note === undefined && !narrow() ? 'open' : ''}><summary class="${note === undefined ? 'sh-btn' : 'rd-more'}">${note === undefined ? tr(['Не істеу керек?', 'Что нужно сделать?', 'What to do?']) : tr(['Қайта қарау', 'Посмотреть снова', 'Look again'])}</summary>
        <div class="rd-do">${step.text ? `<p>${tr(step.text)}</p>` : ''}<div data-facts="${step.key}"></div>${step.list ? `<ul>${step.list.map((q) => `<li>${tr(q)}</li>`).join('')}</ul>` : ''}
        <p>${page}${step.key === 'unt' ? ` · <a class="link" href="#/grants">${tr(['Грант пен ҰБТ туралы', 'О гранте и ЕНТ', 'About grants and UNT'])}</a>` : ''}</p>
        <form><label>${tr(step.ask)}<textarea name="a" rows="3" maxlength="1000">${esc(note || '')}</textarea></label><small>${tr(['Жазбай-ақ белгілей салуға болады. Жазғаныңды профориентологың көреді.', 'Можно отметить и без записи. Записи видит твой профориентолог.', 'You may tick it without writing. Your counsellor can read your notes.'])}</small>
        <button class="sh-btn">${note === undefined ? tr(['Орындадым', 'Сделано', 'Done']) : tr(['Сақтау', 'Сохранить', 'Save'])}</button></form></div></details>`;
    },
    later: () => `<p>${tr(['Профориентологың тапсырма берсе, осы жерге түседі. Бермесе де, жолың жалғаса береді.', 'Когда профориентолог даст задание, оно появится здесь. Без него путь тоже продолжается.', 'When your counsellor gives you a task, it appears here. Your road goes on without it too.'])}</p>`,
    tasks: () => [...data.tasks].sort((a, b) => ORDER[a.status] - ORDER[b.status]).map((task) => `<article class="rd-task" data-task="${esc(task.id)}"><h3>${esc(task.title)}</h3>${task.body ? `<p class="rd-text">${esc(task.body)}</p>` : ''}${task.due_on && task.status !== 'done' ? `<p><b>${tr(['Мерзімі', 'Срок', 'Due'])}: ${date(task.due_on)}</b></p>` : ''}
      ${task.note ? `<p class="rd-note"><b>${tr(['Маманның сөзі', 'Комментарий специалиста', 'Your counsellor says'])}:</b> ${esc(task.note)}</p>` : ''}
      ${task.status === 'done' ? `<p class="rd-text mine">${esc(task.answer)}</p><p><b>${tr(['Қабылданды', 'Принято', 'Accepted'])}</b></p>` : `<details ${task.status === 'open' && narrow() ? '' : 'open'}><summary class="sh-btn">${tr(['Жауап жазу', 'Написать ответ', 'Write my answer'])}</summary><form><label>${tr(['Жауабың', 'Твой ответ', 'Your answer'])}<textarea name="a" rows="4" maxlength="3000" required>${esc(task.answer || '')}</textarea></label>
        <button class="sh-btn">${task.status === 'sent' ? tr(['Жауабымды жаңарту', 'Обновить ответ', 'Update my answer']) : tr(['Жіберу', 'Отправить', 'Send'])}</button></form></details>${task.status === 'sent' ? `<p>${tr(['Жіберілді. Маман оқып, қабылдағанда саналады.', 'Отправлено. Засчитается, когда специалист примет ответ.', 'Sent. It counts when your counsellor accepts it.'])}</p>` : ''}`}</article>`).join(''),
    star: (s) => s.state === 'done' ? `<p>${tr(['Үш маршрутты да жүріп өттің! Енді «кім болам?» дегенге өз жауабың және жоспарың бар.', 'Все три маршрута пройдены! Теперь у тебя есть свой ответ на вопрос «кем я буду?» и план.', 'You walked all three routes! You now have your own answer to “who will I be?” and a plan.'])}</p><p class="rd-for">${career(goal.code)}</p>`
      : `<p>${tr(['Үшінші маршруттың қадамдарын бітірсең, осы жерге жетесің.', 'Пройди шаги третьего маршрута, и окажешься здесь.', 'Finish the steps of the third route to get here.'])}</p>`,
  };
  const ORDER = { open: 0, sent: 1, done: 2 };

  /** Fills in what has to be fetched first: names, careers from the tests, facts for a step. */
  const complete = async (s) => {
    const box = card.querySelector('[data-picks]'), facts = card.querySelector('[data-facts]');
    if (facts) stepFacts(goal.code, facts.dataset.facts).then(({ task, example, score }) => {
      facts.innerHTML = score ? `<p>${tr([`${score[1]} жылы осы топқа грант алғандардың ең төменгі балы: <b>${score[0]}</b>.`, `Минимальный балл на грант в этой группе в ${score[1]} году: <b>${score[0]}</b>.`, `Lowest grant score for this group in ${score[1]}: <b>${score[0]}</b>.`])}</p>`
        : facts.dataset.facts === 'day' ? `<p>${task ? esc(task) : tr(['Мамандық бетінен «Бір күні қалай өтеді?» дегенді оқы. Сол жұмыстың кішкентай бір бөлігін өзің істеп көр.', 'Прочитай на странице профессии, как проходит рабочий день. Попробуй сделать маленькую часть этой работы.', 'Read about a working day on the career page. Then try a small part of that work yourself.'])}</p>${!task && example ? `<p class="rd-text mine">${esc(example)}</p>` : ''}` : '';
    });
    if (box) {
      let codes = goal.liked, name;
      try {
        name = await careerNames();
        if (box.dataset.picks === 'like' || !codes.length) codes = [...new Set([...codes, ...await picks()])];
      } catch { /* The list of all professions is one tap away. */ }
      if (!box.isConnected || list[chosen] !== s) return;
      codes = codes.filter((code) => code !== goal.code || box.dataset.picks === 'like');
      const like = box.dataset.picks === 'like';
      const draw = () => { box.innerHTML = codes.length && name ? codes.map((code) => `<li>${career(code)}<button type="button" data-code="${code}" ${like ? `aria-pressed="${goal.liked.includes(code)}"` : ''}>${like ? tr(['Ұнайды', 'Нравится', 'I like it']) : tr(['Таңдаймын', 'Выбираю', 'Choose'])}</button></li>`).join('')
        : `<li>${tr(['Мамандықтар бетін ашып, ұнағанын белгіле.', 'Открой страницу специальностей и отметь понравившиеся.', 'Open the careers page and mark the ones you like.'])}</li>`; nameAll().catch(() => {}); };
      draw();
      box.onclick = ({ target }) => {
        const code = target.closest('[data-code]')?.dataset.code;
        if (!code) return;
        if (!like) return onGoal({ ...goal, code }, true);
        const { liked } = likeChange(goal, code);
        goal.liked = liked;
        const ready = liked.length > 1;
        onGoal({ ...goal }, false);
        draw();
        let next = card.querySelector('.rd-next');
        if (ready && !next && !goal.code) {
          next = document.createElement('button');
          next.type = 'button'; next.className = 'sh-btn rd-next';
          next.textContent = tr(['Енді біреуін таңдаймын', 'Теперь выберу одну', 'Now choose one']);
          next.onclick = () => onGoal({ ...goal }, true);
          box.before(next);
        } else if (!ready) next?.remove();
      };
    }
    if (card.querySelector('[data-name]')) nameAll().catch(() => {});
  };
  const open = (i) => {
    chosen = i;
    const s = list[i];
    map.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    card.innerHTML = `<h2>${esc(s.label)}</h2>${describe[s.type](s)}`;
    complete(s);
    card.querySelectorAll('form').forEach((form) => {
      form.onsubmit = async (event) => {
        event.preventDefault();
        if (s.type === 'step') return onGoal(stepChange(goal, s.step.key, form.a.value), true);
        const button = form.querySelector('button');
        button.disabled = true;
        if (!await onAnswer(form.closest('[data-task]').dataset.task, form.a.value)) button.disabled = false;
      };
    });
  };
  map.onclick = ({ target }) => { const b = target.closest('button'); if (b) open(Number(b.dataset.i)); };
  draw(from);
  open(here);
  // After the page has settled at its top, bring the stop the character walks to into view.
  setTimeout(() => {
    const top = map.querySelector('.here')?.getBoundingClientRect().top;
    if (top > innerHeight * 0.55) scrollTo({ top: scrollY + top - innerHeight * 0.42, behavior: 'smooth' });
  }, 60);

  let width = map.clientWidth;
  const watch = new ResizeObserver(() => {
    if (!map.isConnected) return watch.disconnect();
    if ((map.clientWidth < 620) !== (width < 620)) draw(here);
    width = map.clientWidth;
  });
  watch.observe(map);
}

/** onWear(slot, id) stores the choice; id is null when a thing is taken off. */
export function bag(root, data, onWear) {
  const { facts } = readStops(data);
  facts.games = gamesWon().length;
  const mine = THINGS.filter((thing) => hasThing(thing, facts));
  const rule = (thing) => {
    if (!thing.after.test) return thingRule(thing);
    const name = shortName(testName(TESTS.find((test) => test.key === thing.after.test)));
    return tr([`«${name}» бітсе`, `После «${name}»`, `After “${name}”`]);
  };
  const skills = mine.filter((thing) => thing.skill);
  root.innerHTML = `${roadTabs('bag')}<div class="bg">
    <section class="bg-pet"><h1>${tx(charOf().name)}</h1><div></div><a class="link" href="#/avatar">${tr(['Кейіпкерді ауыстыру', 'Сменить героя', 'Change my hero'])}</a></section>
    <section class="surface bg-things"><h2>${tr(['Сөмкем', 'Мой рюкзак', 'My bag'])} <small>${mine.length} / ${THINGS.length}</small></h2><p>${tr(['Затты бассаң, кейіпкерің киеді немесе шешеді. Ешқайсысы сатылмайды, бәрін өзің жинайсың.', 'Нажми на вещь, и герой её наденет или снимет. Ничего не продаётся, всё можно заработать.', 'Tap a thing to put it on or take it off. Nothing is for sale; you earn it all.'])}</p>
      <div class="bg-grid">${THINGS.map((thing) => { const has = mine.includes(thing); return `<button type="button" data-t="${thing.id}" ${has ? '' : 'disabled'}>${itemSvg(thing.id)}<b>${tx(thing.name)}</b>${has ? '' : `<small>${rule(thing)}</small>`}</button>`; }).join('')}</div></section>
    ${skills.length ? `<section class="surface bg-skills"><h2>${tr(['Енді қолыңнан келеді', 'Теперь ты умеешь', 'What you can do now'])}</h2><ul>${skills.map((thing) => `<li>${tx(thing.skill)}</li>`).join('')}</ul></section>` : ''}</div>`;
  const show = (mood) => {
    root.querySelector('.bg-pet div').innerHTML = myPet(mood, { size: flameSize(facts.tests.length) });
    root.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(wearNow()[slotOf(b.dataset.t)] === b.dataset.t)));
  };
  let calm;
  root.querySelector('.bg-grid').onclick = ({ target }) => {
    const b = target.closest('[data-t]');
    if (!b) return;
    const slot = slotOf(b.dataset.t), on = wearNow()[slot] === b.dataset.t;
    onWear(slot, on ? null : b.dataset.t);
    clearTimeout(calm);
    show(on ? 'burn' : 'joy');
    calm = setTimeout(() => { if (b.isConnected) show('burn'); }, 1300);
  };
  show(flameNow().mood);
}
