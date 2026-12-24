// BAĞYT · the student's companion. The student picks a character; it grows with every finished test
// and carries a flame that shows how many days the student came. Test results never depend on it.
import { getLang } from './i18n.js?v=84';
import { preferences, withDeadline } from './startup.js?v=46';
import { itemSvg, petSvg, slotOf } from './pets.js?v=75';
import { icon } from './art.js?v=39';
const tx = (o) => o[getLang()] ?? o.kk;
const L = (kk, ru, en) => ({ kk, ru, en });

export const CHARACTERS = [
  { id: 'Leopard', name: L('Барыс', 'Барс', 'Snow leopard'), trait: L('Батыл әрі епті', 'Смелый и ловкий', 'Brave and agile') },
  { id: 'Eagle', name: L('Бүркіт', 'Беркут', 'Eagle'), trait: L('Алысты көреді', 'Видит далеко', 'Sees far') },
  { id: 'Fox', name: L('Түлкі', 'Лис', 'Fox'), trait: L('Амалын табады', 'Находит выход', 'Finds a way') },
  { id: 'Bear', name: L('Аю', 'Медведь', 'Bear'), trait: L('Сабырлы, мықты', 'Спокойный и сильный', 'Calm and strong') },
  { id: 'Wolf', name: L('Қасқыр', 'Волк', 'Wolf'), trait: L('Досына адал', 'Верный друг', 'A loyal friend') },
  { id: 'Owl', name: L('Үкі', 'Сова', 'Owl'), trait: L('Көп ойланады', 'Любит подумать', 'Loves to think') },
  { id: 'Lion', name: L('Арыстан', 'Лев', 'Lion'), trait: L('Бастап жүреді', 'Ведёт за собой', 'Leads the way') },
  { id: 'Horse', name: L('Тұлпар', 'Тулпар', 'Steed'), trait: L('Шаршамайды', 'Не знает усталости', 'Never tires') },
  { id: 'Saiga', name: L('Киік', 'Сайгак', 'Saiga'), trait: L('Желдей жүйрік', 'Быстрый как ветер', 'Fast as the wind') },
  { id: 'Panda', name: L('Панда', 'Панда', 'Panda'), trait: L('Асықпайды', 'Никуда не спешит', 'Takes it easy') },
  { id: 'Penguin', name: L('Пингвин', 'Пингвин', 'Penguin'), trait: L('Алған бетінен қайтпайды', 'Идёт до конца', 'Never gives up') },
  { id: 'Dragon', name: L('Айдаһар', 'Дракон', 'Dragon'), trait: L('Қиялы ұшқыр', 'Большой фантазёр', 'Full of ideas') },
];

// ---------- things for the character. Every one is earned; none is sold, and none changes a test result.
// after: a finished test, days in total, tasks accepted by the counsellor, or all games won.
export const THINGS = [
  { id: 'bag', after: { test: 'anketa' }, name: L('Жол сөмкесі', 'Рюкзак', 'Backpack'), skill: L('Өзім туралы айтып бере аламын', 'Могу рассказать о себе', 'I can tell people about myself') },
  { id: 'star', after: { test: 'types16' }, name: L('Жұлдыз белгі', 'Значок-звезда', 'Star badge'), skill: L('Мінезімді білемін', 'Знаю свой характер', 'I know my character') },
  { id: 'glasses', after: { test: 'gardner' }, name: L('Көзілдірік', 'Очки', 'Glasses'), skill: L('Қалай тез үйренетінімді білемін', 'Знаю, как мне легче учиться', 'I know how I learn best') },
  { id: 'compass', after: { test: 'riasec' }, name: L('Компас', 'Компас', 'Compass'), skill: L('Қандай жұмыс ұнайтынын білемін', 'Знаю, какая работа мне нравится', 'I know what work I enjoy') },
  { id: 'taqiya', after: { test: 'enneagram' }, name: L('Тақия', 'Тюбетейка', 'Taqiya'), skill: L('Мені не қозғайтынын білемін', 'Знаю, что мной движет', 'I know what drives me') },
  { id: 'shapan', after: { test: 'personality' }, name: L('Шапан', 'Чапан', 'Shapan'), skill: L('Күшті жағымды білемін', 'Знаю свои сильные стороны', 'I know my strengths') },
  { id: 'phones', after: { days: 3 }, name: L('Құлаққап', 'Наушники', 'Headphones') },
  { id: 'shades', after: { days: 7 }, name: L('Қара көзілдірік', 'Тёмные очки', 'Sunglasses') },
  { id: 'wings', after: { days: 30 }, name: L('Қанат', 'Крылья', 'Wings') },
  { id: 'cap', after: { tasks: 1 }, name: L('Кепка', 'Кепка', 'Cap'), skill: L('Тапсырманы соңына жеткіземін', 'Довожу дело до конца', 'I finish what I start') },
  { id: 'mortar', after: { tasks: 3 }, name: L('Түлек қалпағы', 'Шапка выпускника', 'Graduation cap'), skill: L('Мамандықты өзім зерттей аламын', 'Умею сам изучать профессию', 'I can explore a career on my own') },
  { id: 'crown', after: { games: 3 }, name: L('Тәж', 'Корона', 'Crown') },
];
/** facts: { tests: [finished keys], tasks, games } */
export const hasThing = (thing, { tests = [], tasks = 0, games = 0 } = {}) => {
  const { test, days, tasks: needTasks, games: needGames } = thing.after;
  return test ? tests.includes(test) : days ? FLAME.days >= days : needTasks ? tasks >= needTasks : games >= needGames;
};
export function thingRule(thing) {
  const { days, tasks, games } = thing.after;
  if (days) return tx(L(`${days} күн келсең`, `За ${days} дней на сайте`, `Come on ${days} days`));
  if (tasks) return tx(L(tasks === 1 ? 'Бірінші тапсырмадан кейін' : `${tasks} тапсырмадан кейін`, tasks === 1 ? 'После первого задания' : `После ${tasks} заданий`, tasks === 1 ? 'After your first task' : `After ${tasks} tasks`));
  if (games) return tx(L('Үш ойынды да ұтсаң', 'Выиграй все три игры', 'Win all three games'));
  return '';
}
let WEAR = {};
let GAMES = {};
export const wearNow = () => WEAR;
export const gamesWon = () => Object.keys(GAMES).filter((id) => GAMES[id]);
/** Everyone's character looks the same way everywhere: the chosen things go with it. */
export const myPet = (mood, options = {}) => petSvg(CHAR, mood, { wear: WEAR, ...options });

export const STAGES = [
  { min: 0, name: L('Жолдың басында', 'В начале пути', 'At the start'), line: L('Жолдың басында тұрмыз. Кеттік!', 'Мы в начале пути. Сделаем первый шаг!', 'We’re at the start. Let’s take the first step!') },
  { min: 1, name: L('Жолаушы', 'Путник', 'Traveller'), line: L('Сөмкемді асындым, жолға шықтық!', 'Рюкзак за плечами, мы в пути!', 'Backpack on, and off we go!') },
  { min: 2, name: L('Ізденгіш', 'Искатель', 'Seeker'), line: L('Қай жаққа жүрерімді біле бастадым.', 'Начинаю понимать, куда идти.', 'I’m starting to see which way to go.') },
  { min: 4, name: L('Батыр', 'Храбрец', 'Hero'), line: L('Күш жинадым! Енді қандай асудан да асамын.', 'Я стал сильнее! Никакой перевал меня не остановит.', 'I’m stronger now! No mountain pass can stop me.') },
  { min: 6, name: L('Дана', 'Мудрец', 'Sage'), line: L('Өзімді жақсы танып алдым. Енді мақсатқа қарай!', 'Я хорошо знаю себя. Теперь — к цели!', 'I know myself well. Now — towards my goal!') },
  { min: 9, name: L('Аңыз', 'Легенда', 'Legend'), line: L('Жолдың бәрін жүріп өттік. Бағытымды таптым!', 'Все дороги пройдены — я нашёл свой путь!', 'Every road travelled — I’ve found my way!') },
];
export const stageOf = (n) => [...STAGES].reverse().find((s) => n >= s.min);
export const nextStage = (n) => STAGES.find((s) => s.min > n);
let CHAR = 'Leopard';
export const setCharacter = (id) => { if (CHARACTERS.some((c) => c.id === id)) CHAR = id; };
export const charOf = (id = CHAR) => CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];

// ---------- the flame: { last: 'YYYY-MM-DD', streak, days, mood }
// One missed day only weakens it. After two or more the character is cold and the streak starts again;
// the total number of days is never lost. The mood goes back to 'burn' when the student lights the flame.
let FLAME = { last: '', streak: 1, days: 1, mood: 'burn' };
export const flameNow = () => FLAME;
const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayNumber = (key) => Date.parse(`${key}T00:00:00Z`) / 864e5;
const cleanFlame = (f) => (f && Number.isFinite(dayNumber(f.last))
  ? { last: f.last, streak: Math.max(1, f.streak | 0), days: Math.max(1, f.days | 0), mood: ['low', 'cold'].includes(f.mood) ? f.mood : 'burn' } : null);

export function flameOnDay(saved, today) {
  const f = cleanFlame(saved);
  if (!f) return { last: today, streak: 1, days: 1, mood: 'burn' };
  const gap = dayNumber(today) - dayNumber(f.last);
  if (gap <= 0) return f;
  return { last: today, days: f.days + 1, streak: gap <= 2 ? f.streak + 1 : 1, mood: gap === 1 ? 'burn' : gap === 2 ? 'low' : 'cold' };
}

// The device keeps everything at once; the account gets a copy in avatars.outfit = { flame, wear, games }.
const flameKey = (userId) => `bagyt-flame-${userId}`;
const outfitKey = (userId) => `bagyt-outfit-${userId}`;
const readJson = (key) => { try { return JSON.parse(preferences.getItem(key)); } catch { return null; } };
const savedFlame = (userId) => readJson(flameKey(userId));
const keepOutfit = (userId) => preferences.setItem(outfitKey(userId), JSON.stringify({ wear: WEAR, games: GAMES }));
const cleanWear = (wear) => Object.fromEntries(Object.entries(wear || {}).filter(([slot, id]) => slotOf(id) === slot));

/** Reads the account's copy, adds what this device knows and writes it back once. */
async function sendOutfit(sb, userId, chosen = false) {
  const { data, error } = await withDeadline(sb.from('avatars').select('outfit').eq('user_id', userId).maybeSingle(), 8000);
  if (error || !data) return; // No character yet: the next visit tries again.
  const stored = cleanFlame(data.outfit?.flame);
  // Another device may have seen more days than this one.
  const flame = stored && stored.days >= FLAME.days && stored.last !== FLAME.last ? flameOnDay(stored, FLAME.last)
    : stored && stored.days > FLAME.days ? stored : FLAME;
  const games = { ...data.outfit?.games, ...GAMES };
  // Clothes chosen just now win; otherwise the account's last choice does.
  const wear = chosen || !data.outfit?.wear ? WEAR : cleanWear(data.outfit.wear);
  const { error: failed } = await withDeadline(sb.from('avatars').update({ outfit: { ...data.outfit, flame, wear, games } }).eq('user_id', userId), 8000);
  if (failed) return;
  FLAME = flame; GAMES = games;
  if (!chosen) WEAR = wear;
  preferences.setItem(flameKey(userId), JSON.stringify({ ...flame, sent: true }));
  keepOutfit(userId);
}

export function wearThing(sb, userId, slot, id) {
  WEAR = { ...WEAR, [slot]: id };
  if (!id) delete WEAR[slot];
  if (!userId) return;
  keepOutfit(userId);
  clearTimeout(wearThing.wait);
  wearThing.wait = setTimeout(() => sendOutfit(sb, userId, true).catch(() => {}), 1500);
}
/** A visitor without an account plays too; the win then stays on the device only. */
export function winGame(sb, userId, id) {
  if (GAMES[id]) return;
  GAMES = { ...GAMES, [id]: true };
  keepOutfit(userId || 'guest');
  if (userId) sendOutfit(sb, userId).catch(() => {});
}
export function loadOutfit(userId) {
  const saved = readJson(outfitKey(userId || 'guest'));
  WEAR = cleanWear(saved?.wear);
  GAMES = saved?.games || {};
}

/** Counts today's visit. The device keeps the flame, and the account gets a copy once a day; a failure is harmless. */
let counted = '';
export function visitToday(sb, userId, onChange) {
  if (counted === userId + todayKey()) return;
  counted = userId + todayKey();
  loadOutfit(userId);
  const saved = savedFlame(userId);
  FLAME = flameOnDay(saved, todayKey());
  if (saved?.sent && saved.last === FLAME.last) return;
  preferences.setItem(flameKey(userId), JSON.stringify(FLAME));
  const shown = JSON.stringify([FLAME, WEAR]);
  setTimeout(() => sendOutfit(sb, userId).then(() => { if (JSON.stringify([FLAME, WEAR]) !== shown) onChange?.(); }).catch(() => {}), 2500);
}
export function lightFlame(sb, userId) {
  FLAME = { ...FLAME, mood: 'burn' };
  preferences.setItem(flameKey(userId), JSON.stringify(FLAME));
  sendOutfit(sb, userId).catch(() => {});
}
/** Grows with days in a row and finished tests, and stops before it covers the face. */
export const flameSize = (n) => Math.min(1.12, 0.62 + 0.05 * Math.min(FLAME.streak, 6) + 0.012 * Math.min(n, 10) + (FLAME.streak >= 30 ? 0.08 : 0));

export function avatarHtml(n, xp = 0) {
  const s = stageOf(n), nx = nextStage(n), lvl = STAGES.indexOf(s) + 1;
  return `<div class="ava"><div class="ava-pet">${myPet(FLAME.mood, { size: flameSize(n) })}</div><div class="ava-info"><b>${tx(charOf().name)} · ${tx(s.name)}</b><small>${tx(L('Деңгей', 'Уровень', 'Level'))} ${lvl}/${STAGES.length} · ${icon('star', 14)} ${xp} XP</small>
    ${nx ? `<div class="ava-bar"><i style="width:${Math.round(((n - s.min) / (nx.min - s.min)) * 100)}%"></i></div><small>${tx(L('Келесі деңгейге дейін', 'До следующего уровня', 'To next level'))}: ${nx.min - n} ${tx(L('тест', 'тест(а)', 'test(s)'))}</small>` : ''}
    <a href="#/avatar" class="link small">${tx(L('Кейіпкерді ауыстыру', 'Сменить персонажа', 'Change character'))}</a></div></div>`;
}

export function pickerHtml(current) {
  return `<div class="char-grid">${CHARACTERS.map((c) => `<button class="char ${c.id === current ? 'on' : ''}" data-c="${c.id}" aria-pressed="${c.id === current}">${petSvg(c.id, 'burn', { still: true })}<b>${tx(c.name)}</b><small>${tx(c.trait)}</small></button>`).join('')}</div>`;
}

/** Fairy-tale "journey" overlay shown right after a test is finished */
export function journey(nBefore, nAfter, xp, testName, testKey) {
  const thing = THINGS.find((item) => item.after.test === testKey);
  const before = stageOf(nBefore), after = stageOf(nAfter), up = before !== after;
  const el = document.createElement('div');
  el.className = 'journey';
  el.innerHTML = `<div class="j-card">
    <div class="j-sky">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 70}%;--d:${(i % 5) * 0.4}s"></i>`).join('')}</div>
    <div class="j-road"></div>
    <div class="j-pet ${up ? 'grow' : ''}">${myPet('joy', { size: flameSize(nAfter) })}${thing ? `<span class="j-gear">${itemSvg(thing.id)}</span>` : ''}</div>
    <h2>${up ? tx(L('Кейіпкерің өсті!', 'Твой герой вырос!', 'Your hero has grown!')) : tx(L('Тамаша қадам!', 'Отличный шаг!', 'Great step!'))}</h2>
    <p class="j-test">✓ ${testName} · +${xp} XP</p>
    <p class="j-line">«${tx(after.line)}»</p>
    ${up ? `<p class="j-new">${tx(L('Жаңа деңгей', 'Новый уровень', 'New level'))}: <b>${tx(after.name)}</b></p>` : ''}
    ${thing ? `<p class="j-new">${tx(L('Жаңа зат', 'Новая вещь', 'New item'))}: <b>${tx(thing.name)}</b>. <a href="#/road/bag">${tx(L('Кигізіп көру', 'Примерить', 'Try it on'))}</a></p>` : ''}
    <button class="gold-action" id="j-go">${tx(L('Жолды жалғастыру →', 'Продолжить путь →', 'Continue the journey →'))}</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#j-go').onclick = () => el.remove();
  el.onclick = (e) => { if (e.target === el || e.target.closest('a')) el.remove(); };
}
