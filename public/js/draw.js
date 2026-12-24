// BAĞYT · draws students at random from a group link, for a live consultation.
// The page may be on air: no phone numbers, no promo codes and no list of everybody.
import { tr } from './i18n.js?v=79';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fullName = (s) => [s.first_name, s.last_name].filter(Boolean).join(' ');

/** A whole number from 0 to n - 1, each equally likely. */
function randomBelow(n) {
  const limit = Math.floor(2 ** 32 / n) * n, box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= limit);
  return box[0] % n;
}

export function pickRandom(list, count) {
  const rest = [...list], picked = [];
  while (picked.length < count && rest.length) picked.push(rest.splice(randomBelow(rest.length), 1)[0]);
  return picked;
}

export const finishedAll = (s) => !!s.tests?.length && s.tests.every((key) => s.done.includes(key));

/** load() returns the students of the link, fresh from the database. */
export async function drawPage(root, { slug, name, load, toast, here }) {
  // Kept while the tab is open, so that coming back from a result shows the same draw. Only ids, no names.
  const KEY = 'bagyt-draw-' + slug;
  let kept = { drawn: [], last: [], count: 3, agreed: true };
  try { kept = { ...kept, ...JSON.parse(sessionStorage.getItem(KEY)) }; } catch { /* A fresh start. */ }
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(kept)); } catch { /* Works without it. */ } };
  let students = await load();
  if (!here()) return;

  root.innerHTML = `<p><a class="link" href="#/admin/link/${esc(slug)}">← ${tr(['Артқа', 'Назад', 'Back'])}</a></p>
    <section class="surface pad draw"><h1>${esc(name)}</h1>
      <form id="draw-form"><fieldset class="draw-count"><legend>${tr(['Неше оқушы таңдаймыз?', 'Сколько учеников выбрать?', 'How many students?'])}</legend>
          ${[1, 3, 5, 10].map((n) => `<label><input type="radio" name="n" value="${n}" ${n === kept.count ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>
        <label class="check"><input type="checkbox" name="agreed" ${kept.agreed ? 'checked' : ''}> ${tr(['Тек эфирге келіскендер', 'Только согласные на эфир', 'Only those who agreed to go on air'])}</label>
        <p id="draw-pool" role="status"></p>
        <button class="btn primary draw-go">${tr(['Кездейсоқ таңдау', 'Выбрать случайно', 'Draw'])}</button></form>
      <ol class="draw-result" id="draw-result" aria-live="polite"></ol>
      <p class="muted" id="draw-more"></p></section>`;
  const form = root.querySelector('#draw-form'), list = root.querySelector('#draw-result');
  const poolText = root.querySelector('#draw-pool'), more = root.querySelector('#draw-more');
  const pool = () => students.filter((s) => finishedAll(s) && (!kept.agreed || s.live_ok));
  const waiting = () => pool().filter((s) => !kept.drawn.includes(s.id));

  const card = (s) => `<li><div><b>${esc(fullName(s))}</b><small>${esc([s.school, s.city].filter(Boolean).join(' · '))}</small>
    ${s.live_ok ? '' : `<span class="status bad">${tr(['Эфирге келіспеген', 'Нет согласия на эфир', 'No consent for air'])}</span>`}</div>
    <a class="btn primary" href="#/consultation/${s.id}/${esc(slug)}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open results'])}</a></li>`;

  function showPool() {
    const finished = students.filter(finishedAll), fit = pool().length, left = waiting().length;
    poolText.innerHTML = tr([
      `Барлық тестті бітіргені: <b>${finished.length}</b>. ${kept.agreed ? `Эфирге келіскені: <b>${fit}</b>. ` : ''}Әлі таңдалмағаны: <b>${left}</b>.`,
      `Прошли все тесты: <b>${finished.length}</b>. ${kept.agreed ? `Согласны на эфир: <b>${fit}</b>. ` : ''}Ещё не выбраны: <b>${left}</b>.`,
      `Finished every test: <b>${finished.length}</b>. ${kept.agreed ? `Agreed to go on air: <b>${fit}</b>. ` : ''}Not drawn yet: <b>${left}</b>.`]);
    form.querySelector('.draw-go').disabled = !left;
    more.innerHTML = !fit ? (finished.length
      ? tr(['Эфирге келіскен оқушы әзірге жоқ.', 'Пока никто не согласился на эфир.', 'Nobody has agreed to go on air yet.'])
      : tr(['Барлық тестті бітірген оқушы әзірге жоқ.', 'Пока никто не прошёл все тесты.', 'Nobody has finished every test yet.']))
      : kept.drawn.length ? `${left ? tr(['Бұрын таңдалған оқушы қайта шықпайды.', 'Уже выбранные второй раз не выпадут.', 'Students already drawn will not come up again.'])
        : tr(['Бәрі таңдалып бітті.', 'Все уже выбраны.', 'Everybody has been drawn.'])}
        <button type="button" class="link" id="draw-reset">${tr(['Басынан бастау', 'Начать сначала', 'Start over'])}</button>` : '';
    const reset = root.querySelector('#draw-reset');
    if (reset) reset.onclick = () => { kept.drawn = []; kept.last = []; keep(); list.innerHTML = ''; showPool(); };
  }

  form.n.forEach((input) => (input.onchange = () => { kept.count = +input.value; keep(); }));
  form.agreed.onchange = () => { kept.agreed = form.agreed.checked; keep(); showPool(); };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('.draw-go');
    if (button.disabled) return;
    const controls = form.querySelectorAll('input,button');
    controls.forEach((x) => { x.disabled = true; });
    try {
      students = await load();  // someone may have finished a minute ago
      const names = pool().map((s) => s.first_name), picked = pickRandom(waiting(), kept.count);
      if (!here()) return;
      if (picked.length) {
        kept.last = picked.map((s) => s.id);
        kept.drawn = [...new Set([...kept.drawn, ...kept.last])];
        keep();
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          list.innerHTML = picked.map(() => '<li class="rolling" aria-hidden="true"><div><b></b><small>&nbsp;</small></div></li>').join('');
          list.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          const rows = [...list.children];
          for (let turn = 0, settled = 0; settled < rows.length; turn++) {
            rows.slice(settled).forEach((row) => { row.querySelector('b').textContent = names[randomBelow(names.length)]; });
            await new Promise((done) => setTimeout(done, 80));
            if (!here()) return;
            if (turn >= 12 + settled * 7) {
              rows[settled].outerHTML = card(picked[settled]);
              settled++;
            }
          }
        } else list.innerHTML = picked.map(card).join('');
        if (picked.length < kept.count) toast(tr([`Таңдауға ${picked.length} оқушы ғана қалған еді.`, `Осталось только подходящих учеников: ${picked.length}.`, `Only ${picked.length} students were left to draw.`]));
      }
    } catch (error) {
      console.warn(error);
      toast(tr(['Оқушылар тізімі ашылмады. Қайта басып көріңіз.', 'Список учеников не загрузился. Нажмите ещё раз.', 'The list did not load. Press again.']), true);
    } finally {
      controls.forEach((x) => { x.disabled = false; });
      if (here()) showPool();
    }
  };

  list.innerHTML = kept.last.map((id) => students.find((s) => s.id === id)).filter(Boolean).map(card).join('');
  showPool();
}
