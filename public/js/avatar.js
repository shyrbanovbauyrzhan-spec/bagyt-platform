// BAĞYT · the student's companion. The student picks a character; it grows and gains gear with every finished test.
import { getLang } from './i18n.js?v=34';
import { storyImage } from './test-stories.js?v=34';
import { art, icon } from './art.js?v=34';
const tx = (o) => o[getLang()] ?? o.kk;
const L = (kk, ru, en) => ({ kk, ru, en });

export const CHARACTERS = [
  { id: 'Leopard', name: L('Барыс', 'Ирбис', 'Snow leopard'), trait: L('Батыл әрі епті', 'Смелый и ловкий', 'Brave and agile') },
  { id: 'Fox', name: L('Түлкі', 'Лиса', 'Fox'), trait: L('Тапқыр', 'Находчивая', 'Clever') },
  { id: 'Wolf', name: L('Бөрі', 'Волк', 'Wolf'), trait: L('Адал әрі берік', 'Верный и стойкий', 'Loyal and strong') },
  { id: 'Owl', name: L('Үкі', 'Сова', 'Owl'), trait: L('Дана', 'Мудрая', 'Wise') },
  { id: 'Eagle', name: L('Бүркіт', 'Беркут', 'Eagle'), trait: L('Алысты көретін', 'Дальновидный', 'Far-sighted') },
  { id: 'Horse', name: L('Тұлпар', 'Тулпар', 'Steed'), trait: L('Жүйрік', 'Стремительный', 'Swift') },
  { id: 'Unicorn', name: L('Жалғызмүйіз', 'Единорог', 'Unicorn'), trait: L('Арманшыл', 'Мечтательный', 'Dreamy') },
  { id: 'Dragon', name: L('Айдаһар', 'Дракон', 'Dragon'), trait: L('Күшті', 'Могучий', 'Mighty') },
  { id: 'Panda', name: L('Панда', 'Панда', 'Panda'), trait: L('Сабырлы', 'Спокойная', 'Calm') },
  { id: 'Dolphin', name: L('Дельфин', 'Дельфин', 'Dolphin'), trait: L('Достыққа жақын', 'Дружелюбный', 'Friendly') },
  { id: 'Penguin', name: L('Пингвин', 'Пингвин', 'Penguin'), trait: L('Табанды', 'Упорный', 'Persistent') },
  { id: 'Saiga', name: L('Киік', 'Сайгак', 'Saiga'), trait: L('Желаяқ', 'Быстрый', 'Swift') },
  { id: 'Argali', name: L('Арқар', 'Архар', 'Argali'), trait: L('Табанды', 'Стойкий', 'Steady') },
  { id: 'Kulan', name: L('Құлан', 'Кулан', 'Kulan'), trait: L('Еркін', 'Свободный', 'Free-spirited') },
  { id: 'Jerboa', name: L('Қосаяқ', 'Тушканчик', 'Jerboa'), trait: L('Сергек', 'Проворный', 'Nimble') },
  { id: 'Lion', name: L('Арыстан', 'Лев', 'Lion'), trait: L('Көшбасшы', 'Лидер', 'Leader') },
];
const GEAR = ['briefcase', 'compass', 'shield', 'star', 'crown'];
export const STAGES = [
  { min: 0, size: 64, gear: 0, name: L('Жолдың басында', 'В начале пути', 'At the start'), line: L('Жолдың басындамыз. Алғашқы қадамды жасайық!', 'Мы в начале пути. Сделаем первый шаг!', 'We’re at the start. Let’s take the first step!') },
  { min: 1, size: 72, gear: 1, name: L('Жолаушы', 'Путник', 'Traveller'), line: L('Рюкзак иықта — өзімді тану жолына шықтым!', 'Рюкзак за плечами — я вышел на путь познания себя!', 'Backpack on — I’m off on the path of self-discovery!') },
  { min: 2, size: 80, gear: 2, name: L('Ізденуші', 'Искатель', 'Seeker'), line: L('Компасым бар — бағытымды сезе бастадым.', 'У меня есть компас — я начинаю чувствовать направление.', 'I have a compass — I can feel my direction.') },
  { min: 4, size: 90, gear: 3, name: L('Батыр', 'Храбрец', 'Hero'), line: L('Мен күштірек болдым! Ешбір асу мені тоқтата алмайды.', 'Я стал сильнее! Никакой перевал меня не остановит.', 'I’m stronger now! No mountain pass can stop me.') },
  { min: 6, size: 100, gear: 4, name: L('Дана', 'Мудрец', 'Sage'), line: L('Өзімді жақсы білемін. Енді мақсатқа қарай!', 'Я хорошо знаю себя. Теперь — к цели!', 'I know myself well. Now — towards my goal!') },
  { min: 9, size: 112, gear: 5, name: L('Аңыз', 'Легенда', 'Legend'), line: L('Барлық жол өтілді — мен өз бағытымды таптым!', 'Все дороги пройдены — я нашёл свой путь!', 'Every road travelled — I’ve found my way!') },
];
export const stageOf = (n) => [...STAGES].reverse().find((s) => n >= s.min);
export const nextStage = (n) => STAGES.find((s) => s.min > n);
let CHAR = 'Leopard';
export const setCharacter = (id) => { if (CHARACTERS.some((c) => c.id === id)) CHAR = id; };
const charOf = () => CHARACTERS.find((c) => c.id === CHAR) || CHARACTERS[0];

function pic(s, cls = '', newGear = -1) {
  return `<div class="ava-pic ${cls}" style="--s:${s.size}px">${storyImage(CHAR, 'ava-body')}${GEAR.slice(0, s.gear).map((g, i) => `<span class="ava-item i${i} ${i === newGear ? 'new' : ''}">${art(g, { size: Math.round(s.size * 0.3), c1: '#f5d681', c2: '#a7751f' })}</span>`).join('')}</div>`;
}

export function avatarHtml(n, xp = 0) {
  const s = stageOf(n), nx = nextStage(n), lvl = STAGES.indexOf(s) + 1;
  return `<div class="ava">${pic(s)}<div class="ava-info"><b>${tx(charOf().name)} · ${tx(s.name)}</b><small>${tx(L('Деңгей', 'Уровень', 'Level'))} ${lvl}/${STAGES.length} · ${icon('star', 14)} ${xp} XP</small>
    ${nx ? `<div class="ava-bar"><i style="width:${Math.round(((n - s.min) / (nx.min - s.min)) * 100)}%"></i></div><small>${tx(L('Келесі деңгейге дейін', 'До следующего уровня', 'To next level'))}: ${nx.min - n} ${tx(L('тест', 'тест(а)', 'test(s)'))}</small>` : ''}
    <a href="#/avatar" class="link small">${tx(L('Кейіпкерді ауыстыру', 'Сменить персонажа', 'Change character'))}</a></div></div>`;
}

export function pickerHtml(current) {
  return `<div class="char-grid">${CHARACTERS.map((c) => `<button class="char ${c.id === current ? 'on' : ''}" data-c="${c.id}" aria-pressed="${c.id === current}">${storyImage(c.id)}<b>${tx(c.name)}</b><small>${tx(c.trait)}</small></button>`).join('')}</div>`;
}

/** Fairy-tale "journey" overlay shown right after a test is finished */
export function journey(nBefore, nAfter, xp, testName) {
  const before = stageOf(nBefore), after = stageOf(nAfter), up = before !== after;
  const el = document.createElement('div');
  el.className = 'journey';
  el.innerHTML = `<div class="j-card">
    <div class="j-sky">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 70}%;--d:${(i % 5) * 0.4}s"></i>`).join('')}</div>
    <div class="j-road"></div>
    ${pic({ ...after, size: after.size * 1.45 }, 'j-ava ' + (up ? 'grow' : ''), up ? after.gear - 1 : -1)}
    <h2>${up ? tx(L('Кейіпкерің өсті!', 'Твой герой вырос!', 'Your hero has grown!')) : tx(L('Тамаша қадам!', 'Отличный шаг!', 'Great step!'))}</h2>
    <p class="j-test">✓ ${testName} · +${xp} XP</p>
    <p class="j-line">«${tx(after.line)}»</p>
    ${up ? `<p class="j-new">${tx(L('Жаңа деңгей', 'Новый уровень', 'New level'))}: <b>${tx(after.name)}</b></p>` : ''}
    <button class="gold-action" id="j-go">${tx(L('Жолды жалғастыру →', 'Продолжить путь →', 'Continue the journey →'))}</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#j-go').onclick = () => el.remove();
  el.onclick = (e) => { if (e.target === el) el.remove(); };
}
