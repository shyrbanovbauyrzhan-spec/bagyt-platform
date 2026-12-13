// BAĞYT · the student's companion (snow-leopard cub «Барыс») grows with every finished test.
import { getLang } from './i18n.js?v=21';
const tx = (o) => o[getLang()] ?? o.kk;
const L = (kk, ru, en) => ({ kk, ru, en });

export const STAGES = [
  { min: 0, size: 54, items: [], name: L('Кішкентай Барыс', 'Малыш Барыс', 'Little Barys'), line: L('Жолдың басындамыз. Алғашқы қадамды жасайық!', 'Мы в начале пути. Сделаем первый шаг!', 'We’re at the start. Let’s take the first step!') },
  { min: 1, size: 62, items: ['🎒'], name: L('Жолаушы Барыс', 'Путник Барыс', 'Traveller Barys'), line: L('Рюкзак иықта — өзімді тану жолына шықтым!', 'Рюкзак за плечами — я вышел на путь познания себя!', 'Backpack on — I’m off on the path of self-discovery!') },
  { min: 2, size: 70, items: ['🎒', '🧭'], name: L('Ізденуші Барыс', 'Искатель Барыс', 'Seeker Barys'), line: L('Компасым бар — бағытымды сезе бастадым.', 'У меня есть компас — я начинаю чувствовать направление.', 'I have a compass — I can feel my direction.') },
  { min: 4, size: 80, items: ['🎒', '🧭', '🧣'], name: L('Батыл Барыс', 'Смелый Барыс', 'Brave Barys'), line: L('Мен күштірек болдым! Ешбір асу мені тоқтата алмайды.', 'Я стал сильнее! Никакой перевал меня не остановит.', 'I’m stronger now! No mountain pass can stop me.') },
  { min: 6, size: 90, items: ['🎒', '🧭', '🧣', '⭐'], name: L('Дана Барыс', 'Мудрый Барыс', 'Wise Barys'), line: L('Өзімді жақсы білемін. Енді мақсатқа қарай!', 'Я хорошо знаю себя. Теперь — к цели!', 'I know myself well. Now — towards my goal!') },
  { min: 9, size: 100, items: ['🎒', '🧭', '🧣', '⭐', '👑'], name: L('Аңызға айналған Барыс', 'Легендарный Барыс', 'Legendary Barys'), line: L('Барлық жол өтілді — мен өз бағытымды таптым!', 'Все дороги пройдены — я нашёл свой путь!', 'Every road travelled — I’ve found my way!') },
];
export const stageOf = (n) => [...STAGES].reverse().find((s) => n >= s.min);
export const nextStage = (n) => STAGES.find((s) => s.min > n);

export function avatarHtml(n, xp = 0) {
  const s = stageOf(n), nx = nextStage(n);
  const lvl = STAGES.indexOf(s) + 1;
  return `<div class="ava"><div class="ava-pic" style="--s:${s.size}px"><span class="ava-body">🐆</span>${s.items.map((it, i) => `<span class="ava-item i${i}">${it}</span>`).join('')}</div>
    <div class="ava-info"><b>${tx(s.name)}</b><small>${tx(L('Деңгей', 'Уровень', 'Level'))} ${lvl}/${STAGES.length} · ⭐ ${xp} XP</small>
    ${nx ? `<div class="ava-bar"><i style="width:${Math.round(((n - s.min) / (nx.min - s.min)) * 100)}%"></i></div><small>${tx(L('Келесі деңгейге дейін', 'До следующего уровня', 'To next level'))}: ${nx.min - n} ${tx(L('тест', 'тест(а)', 'test(s)'))}</small>` : ''}</div></div>`;
}

/** Fairy-tale "journey" overlay shown right after a test is finished */
export function journey(nBefore, nAfter, xp, testName) {
  const before = stageOf(nBefore), after = stageOf(nAfter), up = before !== after;
  const el = document.createElement('div');
  el.className = 'journey';
  el.innerHTML = `<div class="j-card">
    <div class="j-sky">${'✦'.repeat(14).split('').map((_, i) => `<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 70}%;--d:${(i % 5) * 0.4}s"></i>`).join('')}</div>
    <div class="j-road"></div>
    <div class="ava-pic j-ava ${up ? 'grow' : ''}" style="--s:${after.size * 1.5}px"><span class="ava-body">🐆</span>${after.items.map((it, i) => `<span class="ava-item i${i} ${up && !before.items.includes(it) ? 'new' : ''}">${it}</span>`).join('')}</div>
    <h2>${up ? tx(L('Барыс өсті!', 'Барыс вырос!', 'Barys has grown!')) : tx(L('Тамаша қадам!', 'Отличный шаг!', 'Great step!'))}</h2>
    <p class="j-test">✓ ${testName} · +${xp} XP</p>
    <p class="j-line">«${tx(after.line)}»</p>
    ${up ? `<p class="j-new">${tx(L('Жаңа деңгей', 'Новый уровень', 'New level'))}: <b>${tx(after.name)}</b></p>` : ''}
    <button class="gold-action" id="j-go">${tx(L('Жолды жалғастыру →', 'Продолжить путь →', 'Continue the journey →'))}</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#j-go').onclick = () => el.remove();
  el.onclick = (e) => { if (e.target === el) el.remove(); };
}
