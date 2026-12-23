// BAĞYT · the student's companion. The student picks a character; it grows with every finished test
// and carries a flame that shows how many days the student came. Test results never depend on it.
import { getLang } from './i18n.js?v=39';
import { preferences, withDeadline } from './startup.js?v=46';
import { petSvg } from './pets.js?v=70';
import { art, icon } from './art.js?v=39';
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
const GEAR = ['briefcase', 'compass', 'shield', 'star', 'crown'];
export const STAGES = [
  { min: 0, gear: 0, name: L('Жолдың басында', 'В начале пути', 'At the start'), line: L('Жолдың басында тұрмыз. Кеттік!', 'Мы в начале пути. Сделаем первый шаг!', 'We’re at the start. Let’s take the first step!') },
  { min: 1, gear: 1, name: L('Жолаушы', 'Путник', 'Traveller'), line: L('Сөмкемді асындым, жолға шықтық!', 'Рюкзак за плечами — я вышел на путь познания себя!', 'Backpack on — I’m off on the path of self-discovery!') },
  { min: 2, gear: 2, name: L('Ізденгіш', 'Искатель', 'Seeker'), line: L('Қолымда компас бар. Қай жаққа жүрерімді біле бастадым.', 'У меня есть компас — я начинаю чувствовать направление.', 'I have a compass — I can feel my direction.') },
  { min: 4, gear: 3, name: L('Батыр', 'Храбрец', 'Hero'), line: L('Күш жинадым! Енді қандай асудан да асамын.', 'Я стал сильнее! Никакой перевал меня не остановит.', 'I’m stronger now! No mountain pass can stop me.') },
  { min: 6, gear: 4, name: L('Дана', 'Мудрец', 'Sage'), line: L('Өзімді жақсы танып алдым. Енді мақсатқа қарай!', 'Я хорошо знаю себя. Теперь — к цели!', 'I know myself well. Now — towards my goal!') },
  { min: 9, gear: 5, name: L('Аңыз', 'Легенда', 'Legend'), line: L('Жолдың бәрін жүріп өттік. Бағытымды таптым!', 'Все дороги пройдены — я нашёл свой путь!', 'Every road travelled — I’ve found my way!') },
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

const flameKey = (userId) => `bagyt-flame-${userId}`;
function savedFlame(userId) {
  try { return JSON.parse(preferences.getItem(flameKey(userId))); } catch { return null; }
}
async function sendFlame(sb, userId) {
  const { data, error } = await withDeadline(sb.from('avatars').select('outfit').eq('user_id', userId).maybeSingle(), 8000);
  if (error || !data) return; // No character yet: the next visit tries again.
  const stored = cleanFlame(data.outfit?.flame);
  // Another device may have seen more days than this one.
  const flame = stored && stored.days >= FLAME.days && stored.last !== FLAME.last ? flameOnDay(stored, FLAME.last)
    : stored && stored.days > FLAME.days ? stored : FLAME;
  const { error: failed } = await withDeadline(sb.from('avatars').update({ outfit: { ...data.outfit, flame } }).eq('user_id', userId), 8000);
  if (failed) return;
  FLAME = flame;
  preferences.setItem(flameKey(userId), JSON.stringify({ ...flame, sent: true }));
}

/** Counts today's visit. The device keeps the flame, and the account gets a copy once a day; a failure is harmless. */
let counted = '';
export function visitToday(sb, userId, onChange) {
  if (counted === userId + todayKey()) return;
  counted = userId + todayKey();
  const saved = savedFlame(userId);
  FLAME = flameOnDay(saved, todayKey());
  if (saved?.sent && saved.last === FLAME.last) return;
  preferences.setItem(flameKey(userId), JSON.stringify(FLAME));
  const shown = JSON.stringify(FLAME);
  setTimeout(() => sendFlame(sb, userId).then(() => { if (JSON.stringify(FLAME) !== shown) onChange?.(); }).catch(() => {}), 2500);
}
export function lightFlame(sb, userId) {
  FLAME = { ...FLAME, mood: 'burn' };
  preferences.setItem(flameKey(userId), JSON.stringify(FLAME));
  sendFlame(sb, userId).catch(() => {});
}
/** Grows with days in a row and finished tests, and stops before it covers the face. */
export const flameSize = (n) => Math.min(1.12, 0.62 + 0.05 * Math.min(FLAME.streak, 6) + 0.012 * Math.min(n, 10) + (FLAME.streak >= 30 ? 0.08 : 0));

export const gearHtml = (n) => GEAR.slice(0, stageOf(n).gear).map((g) => `<span>${art(g, { size: 26, c1: '#f5d681', c2: '#a7751f' })}</span>`).join('');

export function avatarHtml(n, xp = 0) {
  const s = stageOf(n), nx = nextStage(n), lvl = STAGES.indexOf(s) + 1;
  return `<div class="ava"><div class="ava-pet">${petSvg(CHAR, FLAME.mood, { size: flameSize(n) })}</div><div class="ava-info"><b>${tx(charOf().name)} · ${tx(s.name)}</b><small>${tx(L('Деңгей', 'Уровень', 'Level'))} ${lvl}/${STAGES.length} · ${icon('star', 14)} ${xp} XP</small>
    ${nx ? `<div class="ava-bar"><i style="width:${Math.round(((n - s.min) / (nx.min - s.min)) * 100)}%"></i></div><small>${tx(L('Келесі деңгейге дейін', 'До следующего уровня', 'To next level'))}: ${nx.min - n} ${tx(L('тест', 'тест(а)', 'test(s)'))}</small>` : ''}
    <a href="#/avatar" class="link small">${tx(L('Кейіпкерді ауыстыру', 'Сменить персонажа', 'Change character'))}</a></div></div>`;
}

export function pickerHtml(current) {
  return `<div class="char-grid">${CHARACTERS.map((c) => `<button class="char ${c.id === current ? 'on' : ''}" data-c="${c.id}" aria-pressed="${c.id === current}">${petSvg(c.id, 'burn', { still: true })}<b>${tx(c.name)}</b><small>${tx(c.trait)}</small></button>`).join('')}</div>`;
}

/** Fairy-tale "journey" overlay shown right after a test is finished */
export function journey(nBefore, nAfter, xp, testName) {
  const before = stageOf(nBefore), after = stageOf(nAfter), up = before !== after;
  const el = document.createElement('div');
  el.className = 'journey';
  el.innerHTML = `<div class="j-card">
    <div class="j-sky">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 70}%;--d:${(i % 5) * 0.4}s"></i>`).join('')}</div>
    <div class="j-road"></div>
    <div class="j-pet ${up ? 'grow' : ''}">${petSvg(CHAR, 'joy', { size: flameSize(nAfter) })}${up && after.gear ? `<span class="j-gear">${art(GEAR[after.gear - 1], { size: 54, c1: '#f5d681', c2: '#a7751f' })}</span>` : ''}</div>
    <h2>${up ? tx(L('Кейіпкерің өсті!', 'Твой герой вырос!', 'Your hero has grown!')) : tx(L('Тамаша қадам!', 'Отличный шаг!', 'Great step!'))}</h2>
    <p class="j-test">✓ ${testName} · +${xp} XP</p>
    <p class="j-line">«${tx(after.line)}»</p>
    ${up ? `<p class="j-new">${tx(L('Жаңа деңгей', 'Новый уровень', 'New level'))}: <b>${tx(after.name)}</b></p>` : ''}
    <button class="gold-action" id="j-go">${tx(L('Жолды жалғастыру →', 'Продолжить путь →', 'Continue the journey →'))}</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#j-go').onclick = () => el.remove();
  el.onclick = (e) => { if (e.target === el) el.remove(); };
}
