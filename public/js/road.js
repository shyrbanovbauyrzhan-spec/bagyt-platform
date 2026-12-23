// BAĞYT · the student's road map and the bag with things the character can wear.
import { TESTS, getLang, tr } from './i18n.js?v=39';
import { THINGS, charOf, flameNow, flameSize, gamesWon, hasThing, myPet, thingRule, wearNow } from './avatar.js?v=73';
import { itemSvg, slotOf } from './pets.js?v=73';
import { STOP_COLORS, readStops } from './stops.js?v=73';
import { testName } from './test-plan.js?v=68';
import { preferences } from './startup.js?v=46';

const INK = '#17182f';
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (o) => o[getLang()] ?? o.kk;
const date = (value) => value ? new Date(value).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ru-RU') : '';
const shortName = (name) => name.replace(/ \(.*\)$/, '');
const TASK = ['#ff9f7a', '#8fd0ff', '#8fdcae'];

const glyph = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const BOOK = glyph('<path d="M4 5q5-2 8 1q3-3 8-1v14q-5-2-8 1q-3-3-8-1zM12 6v14"/>');
const NOTE = glyph('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>');
const LOCK = glyph('<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>');
const TICK = glyph('<path d="M5 12l5 5L20 7"/>');
const STAR = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37Z" fill="#fff8dc" stroke="#e09a17" stroke-width="5" stroke-linejoin="round"/></svg>';

const yurt = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-34 0V-26Q0 -62 34 -26V0Z" fill="#fff4dc" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-34 -14H34V-24H-34Z" fill="#e0475f"/><path d="M-10 0V-22H10V0Z" fill="#8a4b2a" stroke="${INK}" stroke-width="3"/><path d="M-8 -46Q0 -56 8 -46Z" fill="#e0475f" stroke="${INK}" stroke-width="3"/></g>`;
const tree = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0V-18" stroke="${INK}" stroke-width="7"/><path d="M0 -74Q22 -40 14 -16Q0 -8 -14 -16Q-22 -40 0 -74Z" fill="#2f9f86" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
const hill = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 0L-22 -78L4 -40L26 -66L74 0Z" fill="#6a5bd0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-22 -78L-38 -52L-26 -56L-18 -46L-6 -55ZM26 -66L15 -50L26 -53L36 -52Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
const DECOR = [hill, tree, yurt];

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

function listOf({ stops, known, allDone, facts }, tasks) {
  const list = stops.map((s) => ({ ...s, type: 'test', label: s.name, color: STOP_COLORS[s.key] || '#83b9ff', state: s.done ? 'done' : s.ready || !known ? 'open' : 'shut' }));
  list.push({ type: 'report', label: tr(['Кітабың', 'Твоя книга', 'Your book']), color: '#ffd98a', state: allDone && known ? 'done' : 'shut' });
  if (tasks.length) tasks.forEach((task, i) => list.push({ type: 'task', task, label: tr([`${i + 1}-тапсырма`, `Задание ${i + 1}`, `Task ${i + 1}`]), color: TASK[i % 3], state: { open: 'open', sent: 'wait', done: 'done' }[task.status] }));
  else list.push({ type: 'later', label: tr(['Маман тапсырмасы', 'Задание специалиста', 'A counsellor’s task']), color: TASK[0], state: 'shut' });
  list.push({ type: 'star', label: tr(['Мамандығың', 'Твоя профессия', 'Your career']), color: '#ffe9a8', state: allDone && tasks.length && facts.tasks === tasks.length ? 'done' : 'shut' });
  return list;
}

/** data: { userId, sessions, role, access, tasks }, onAnswer(taskId, text) resolves to true when the answer is stored. */
export function roadMap(root, data, onAnswer) {
  const journey = readStops(data);
  const list = listOf(journey, data.tasks);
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
    const per = phone ? 2 : 4, W = phone ? 360 : 960, step = phone ? 216 : 246;
    const points = list.map((_, i) => {
      const row = Math.floor(i / per), k = i % per, col = row % 2 ? per - 1 - k : k;
      return [Math.round(W * (col + 0.5) / per + (phone ? (col ? 8 : -8) : 0)), 170 + row * step + (k % 2 ? 26 : 0)];
    });
    const H = points.at(-1)[1] + 130;
    const start = [points[0][0] - (phone ? 90 : 150), points[0][1] + 20];
    const parts = curves([start, ...points]);
    const line = `M${start.join(' ')}${parts.join('')}`;
    const rows = Math.ceil(list.length / per);
    const decor = Array.from({ length: rows }, (_, r) => DECOR[r % 3](phone ? 180 : 480, 170 + r * step - 54)).join('');
    map.innerHTML = `<div class="rd-in"><svg class="rd-line" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <circle cx="${points.at(-1)[0]}" cy="${points.at(-1)[1]}" r="92" fill="#fff" opacity=".22"/><circle cx="${points.at(-1)[0]}" cy="${points.at(-1)[1]}" r="62" fill="#fff" opacity=".28"/>
      <path d="M0 ${H - 60}Q${W * 0.25} ${H - 110} ${W * 0.5} ${H - 60}T${W} ${H - 74}V${H}H0Z" fill="#c5648a" opacity=".5"/><path d="M0 ${H - 26}Q${W * 0.3} ${H - 70} ${W * 0.6} ${H - 30}T${W} ${H - 40}V${H}H0Z" fill="#7d4a8c" opacity=".6"/>${decor}
      <path d="${line}" fill="none" stroke="#17182f" stroke-opacity=".35" stroke-width="42" stroke-linecap="round"/><path d="${line}" fill="none" stroke="#83b9ff" stroke-width="34" stroke-linecap="round"/><path d="${line}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="14 18"/><path class="rd-measure" d="M0 0" fill="none"/></svg>
      <ol>${list.map((s, i) => `<li style="left:${points[i][0] / W * 100}%;top:${points[i][1] / H * 100}%"><button type="button" class="${s.state} ${s.type}" style="--c:${s.color}" data-i="${i}" aria-pressed="${i === chosen}"><i>${s.type === 'star' ? STAR : s.state === 'done' ? TICK : s.state === 'shut' ? LOCK : s.type === 'task' ? NOTE : s.type === 'report' ? BOOK : i + 1}</i><b>${esc(shortName(s.label))}</b></button></li>`).join('')}</ol>
      <div class="rd-pet"><div>${myPet(flameNow().mood, { size: flameSize(journey.facts.tests.length) })}</div></div></div>`;
    map.style.setProperty('--ratio', `${W} / ${H}`);

    const pet = map.querySelector('.rd-pet'), measure = map.querySelector('.rd-measure');
    const place = ([x, y]) => { pet.style.left = `${x / W * 100}%`; pet.style.top = `${y / H * 100}%`; };
    place(points[walkFrom]);
    if (walkFrom === here || matchMedia('(prefers-reduced-motion:reduce)').matches) return place(points[here]);
    const lengthTo = (i) => { measure.setAttribute('d', `M${start.join(' ')}${parts.slice(0, i + 1).join('')}`); return measure.getTotalLength(); };
    const a = lengthTo(walkFrom), b = lengthTo(here), time = Math.min(3200, 900 + (b - a) * 2.4);
    let begin;
    const walk = (now) => {
      if (!pet.isConnected) return;
      begin ??= now + 500;
      const t = Math.min(1, Math.max(0, (now - begin) / time)), ease = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
      const p = measure.getPointAtLength(a + (b - a) * ease);
      place([p.x, p.y]);
      pet.classList.toggle('walk', t > 0 && t < 1);
      if (t < 1) requestAnimationFrame(walk);
      else {
        pet.firstElementChild.innerHTML = myPet('joy', { size: flameSize(journey.facts.tests.length) });
        setTimeout(() => { if (pet.isConnected) pet.firstElementChild.innerHTML = myPet(flameNow().mood, { size: flameSize(journey.facts.tests.length) }); }, 1800);
      }
    };
    requestAnimationFrame(walk);
  };

  const describe = (s) => {
    const thing = s.type === 'test' && THINGS.find((item) => item.after.test === s.key);
    const prize = thing ? `<p class="rd-prize">${itemSvg(thing.id)}<span><b>${tx(thing.name)}</b>${s.state === 'done' ? `<small>${tx(thing.skill)}</small>` : `<small>${tr(['Осы тесттен кейін аласың', 'Получишь после этого теста', 'Yours after this test'])}</small>`}</span></p>` : '';
    const go = (href, text) => `<a class="sh-btn" href="${href}">${text}</a>`;
    if (s.type === 'test') {
      const text = s.state === 'done' ? tr(['Бұл аялдамадан өттің.', 'Эта остановка пройдена.', 'You have passed this stop.'])
        : s.state === 'open' ? s.progress !== null ? tr([`${s.progress}% бітті. Тоқтаған жеріңнен жалғасады.`, `Готово ${s.progress}%. Продолжишь с того же места.`, `${s.progress}% done. You continue where you left off.`]) : `${s.n} ${tr(['сұрақ', 'вопросов', 'questions'])}`
          : !s.open ? tr(['Промокодпен ашылады.', 'Откроется по промокоду.', 'Opens with a promo code.']) : tr(['Анкетаны толтырсаң, ашылады.', 'Откроется после анкеты.', 'Opens after the questionnaire.']);
      return `<h2>${esc(s.label)}</h2><p>${text}</p>${prize}${s.state === 'done' ? go(`#/test/${s.key}`, tr(['Нәтижесін көру', 'Посмотреть результат', 'See the result'])) : s.state === 'open' ? go(`#/test/${s.key}`, s.progress !== null ? tr(['Жалғастыру', 'Продолжить', 'Continue']) : tr(['Бастау', 'Начать', 'Start'])) : !s.open ? go('#/cabinet', tr(['Промокодты енгізу', 'Ввести промокод', 'Enter a promo code'])) : ''}`;
    }
    if (s.type === 'report') return `<h2>${s.label}</h2><p>${s.state === 'done' ? tr(['Барлық тесттің қорытындысы, портретің және саған сай мамандықтар бір кітапта.', 'Итоги всех тестов, твой портрет и подходящие профессии в одной книге.', 'All your results, your portrait and careers that suit you in one book.']) : tr(['Тесттерді бітірсең, өзің туралы толық кітап шығады.', 'Закончишь тесты, и получишь полную книгу о себе.', 'Finish the tests and get a full book about yourself.'])}</p>${s.state === 'done' ? go('#/consultation', tr(['Кітабымды ашу', 'Открыть мою книгу', 'Open my book'])) : ''}`;
    if (s.type === 'later') return `<h2>${s.label}</h2><p>${tr(['Профориентологың тапсырма берсе, осы жерге түседі. Мысалы, бір маманмен сөйлесіп көру.', 'Когда профориентолог даст задание, оно появится здесь. Например, поговорить с человеком из профессии.', 'When your counsellor gives you a task, it appears here. For example, to talk to someone who does the job.'])}</p>`;
    if (s.type === 'star') return `<h2>${s.label}</h2><p>${s.state === 'done' ? tr(['Жолдың соңына жеттің! Енді «кім болам?» дегенге өз жауабың бар.', 'Ты в конце пути! Теперь у тебя есть свой ответ на вопрос «кем я буду?».', 'You reached the end! You now have your own answer to “who will I be?”.']) : tr(['Тесттер мен тапсырмалардан кейін мамандық таңдау әлдеқайда оңай болады.', 'После тестов и заданий выбрать профессию будет намного легче.', 'After the tests and tasks, choosing a career gets much easier.'])}</p>${go('#/specialties', tr(['Мамандықтарды қарау', 'Смотреть специальности', 'Browse careers']))}`;
    const { task } = s;
    return `<h2>${esc(task.title)}</h2>${task.body ? `<p class="rd-text">${esc(task.body)}</p>` : ''}${task.due_on && s.state !== 'done' ? `<p><b>${tr(['Мерзімі', 'Срок', 'Due'])}: ${date(task.due_on)}</b></p>` : ''}
      ${task.note ? `<p class="rd-note"><b>${tr(['Маманның сөзі', 'Комментарий специалиста', 'Your counsellor says'])}:</b> ${esc(task.note)}</p>` : ''}
      ${s.state === 'done' ? `<p class="rd-text mine">${esc(task.answer)}</p><p><b>${tr(['Қабылданды', 'Принято', 'Accepted'])}</b></p>` : `<form><label>${tr(['Жауабың', 'Твой ответ', 'Your answer'])}<textarea name="a" rows="4" maxlength="3000" required>${esc(task.answer || '')}</textarea></label>
        <button class="sh-btn">${s.state === 'wait' ? tr(['Жауабымды жаңарту', 'Обновить ответ', 'Update my answer']) : tr(['Жіберу', 'Отправить', 'Send'])}</button></form>${s.state === 'wait' ? `<p>${tr(['Жіберілді. Маман оқып, қабылдағанда кейіпкерің ары қарай жүреді.', 'Отправлено. Когда специалист примет ответ, герой пойдёт дальше.', 'Sent. When your counsellor accepts it, your hero walks on.'])}</p>` : ''}`}`;
  };
  const open = (i) => {
    chosen = i;
    map.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    card.innerHTML = describe(list[i]);
    const form = card.querySelector('form');
    if (form) form.onsubmit = async (event) => {
      event.preventDefault();
      const button = form.querySelector('button');
      button.disabled = true;
      if (!await onAnswer(list[i].task.id, form.a.value)) button.disabled = false;
    };
  };
  map.onclick = ({ target }) => { const b = target.closest('button'); if (b) open(Number(b.dataset.i)); };
  draw(from);
  open(here);
  const petBox = map.querySelector('.rd-pet').getBoundingClientRect();
  if (petBox.top > innerHeight * 0.45) scrollTo({ top: scrollY + petBox.top - innerHeight * 0.35, behavior: 'instant' });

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
