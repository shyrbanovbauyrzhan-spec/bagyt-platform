// BAĞYT · the student's road map and the bag with things the character can wear.
import { TESTS, getLang, tr } from './i18n.js?v=39';
import { THINGS, charOf, flameNow, flameSize, gamesWon, hasThing, myPet, thingRule, wearNow } from './avatar.js?v=75';
import { itemSvg, slotOf } from './pets.js?v=75';
import { STOP_COLORS, readStops } from './stops.js?v=75';
import { scenery } from './road-scenes.js?v=75';
import { testName } from './test-plan.js?v=72';
import { preferences } from './startup.js?v=46';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (o) => o[getLang()] ?? o.kk;
const date = (value) => value ? new Date(value).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ru-RU') : '';
const shortName = (name) => name.replace(/ \(.*\)$/, '');
const TASK = ['#ff9f7a', '#8fd0ff', '#8fdcae'];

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
    const per = phone ? 2 : 3, W = phone ? 360 : 960, step = phone ? 232 : 270, top = phone ? 218 : 236;
    const points = list.map((_, i) => {
      const row = Math.floor(i / per), k = i % per, col = row % 2 ? per - 1 - k : k;
      return [Math.round(W * (col + 0.5) / per + (phone ? (col ? 8 : -8) : 0)), top + row * step + (k % 2 ? 26 : 0)];
    });
    const H = points.at(-1)[1] + 162;
    const start = [points[0][0] - (phone ? 90 : 150), points[0][1] + 20];
    const parts = curves([start, ...points]);
    const line = `M${start.join(' ')}${parts.join('')}`;
    const rows = Array.from({ length: Math.ceil(list.length / per) }, (_, r) => top + r * step + 13);
    const { ground, moving } = scenery({ W, H, rows, stops: points.slice(0, per).map(([x]) => x), end: points.at(-1), phone });
    const road = (attrs) => `<path d="${line}" fill="none" stroke-linecap="round" ${attrs}/>`;
    const islands = points.map(([x, y], i) => `<ellipse cx="${x}" cy="${y + 22}" rx="56" ry="24" fill="#17182f"/><ellipse cx="${x}" cy="${y + 17}" rx="51" ry="20" fill="${list[i].state === 'shut' ? '#7f8cc0' : '#fff'}"/><ellipse cx="${x}" cy="${y + 15}" rx="43" ry="15" fill="${list[i].state === 'shut' ? '#97a4d2' : list[i].color}" opacity=".7"/>`).join('');
    const picture = (s) => s.type === 'star' ? STAR : s.type === 'task' ? NOTE : s.type === 'report' ? BOOK : s.type === 'later' ? NOTE : glyph(PICTURES[s.key] || OTHER);
    const gift = (s) => { const thing = s.type === 'test' && s.state !== 'done' && THINGS.find((item) => item.after.test === s.key); return thing ? `<em>${itemSvg(thing.id)}</em>` : ''; };
    map.innerHTML = `<div class="rd-in"><svg class="rd-land" viewBox="0 0 ${W} ${H}" aria-hidden="true">${ground}</svg><div class="rd-sky">${moving}</div><svg class="rd-line" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      ${road('stroke="#17182f" stroke-width="44"')}${road('stroke="#cfd9ff" stroke-width="34"')}${road('class="rd-gone" stroke="#ffc83d" stroke-width="34"')}${road('stroke="#fff" stroke-width="4" stroke-dasharray="14 18"')}${islands}<path class="rd-measure" d="M0 0" fill="none"/></svg>
      <ol>${list.map((s, i) => `<li style="left:${points[i][0] / W * 100}%;top:${points[i][1] / H * 100}%"><button type="button" class="${s.state} ${s.type}${i === here ? ' here' : ''}" style="--c:${s.color}" data-i="${i}" aria-pressed="${i === chosen}"><i>${picture(s)}<u>${s.state === 'done' ? TICK : s.state === 'shut' ? LOCK : i + 1}</u></i>${s.state === 'done' ? FLAG : ''}${gift(s)}<b>${esc(shortName(s.label))}</b></button></li>`).join('')}</ol>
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
      ${s.state === 'done' ? `<p class="rd-text mine">${esc(task.answer)}</p><p><b>${tr(['Қабылданды', 'Принято', 'Accepted'])}</b></p>` : `<details ${s.state === 'open' && matchMedia('(max-width:1000px)').matches ? '' : 'open'}><summary class="sh-btn">${tr(['Жауап жазу', 'Написать ответ', 'Write my answer'])}</summary><form><label>${tr(['Жауабың', 'Твой ответ', 'Your answer'])}<textarea name="a" rows="4" maxlength="3000" required>${esc(task.answer || '')}</textarea></label>
        <button class="sh-btn">${s.state === 'wait' ? tr(['Жауабымды жаңарту', 'Обновить ответ', 'Update my answer']) : tr(['Жіберу', 'Отправить', 'Send'])}</button></form></details>${s.state === 'wait' ? `<p>${tr(['Жіберілді. Маман оқып, қабылдағанда кейіпкерің ары қарай жүреді.', 'Отправлено. Когда специалист примет ответ, герой пойдёт дальше.', 'Sent. When your counsellor accepts it, your hero walks on.'])}</p>` : ''}`}`;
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
