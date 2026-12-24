// BAĞYT · draws students at random from a group link, for a live consultation.
// The page may be on air: no phone numbers, no promo codes and no list of everybody.
import { tr } from './i18n.js?v=83';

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

// ---------- the wheel
const COLOURS = [['#12305a', '#fff'], ['#f4c765', '#0c1a3f'], ['#3a3f9a', '#fff'], ['#1c8a5f', '#fff'], ['#e9785a', '#0c1a3f'], ['#2f6fd0', '#fff']];
const SHOWN = 24;  // more names than this cannot be read
const SIZE = 880;

function paintWheel(canvas, names) {
  const g = canvas.getContext('2d'), n = names.length, step = 2 * Math.PI / n, r = SIZE / 2;
  canvas.width = canvas.height = SIZE;
  g.translate(r, r);
  names.forEach((name, i) => {
    // The last slice must not match the first one, which it touches.
    const [back, ink] = COLOURS[i === n - 1 && i % COLOURS.length === 0 ? 2 : i % COLOURS.length];
    g.save();
    g.rotate(i * step - Math.PI / 2);
    g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r - 10, 0, step); g.closePath();
    g.fillStyle = back; g.fill();
    g.strokeStyle = '#ffffff55'; g.lineWidth = 2; g.stroke();
    g.rotate(step / 2);
    g.fillStyle = ink; g.textAlign = 'right'; g.textBaseline = 'middle';
    g.font = `700 ${n > 16 ? 30 : 36}px Geologica, system-ui, sans-serif`;
    g.fillText(name.length > 13 ? name.slice(0, 12) + '…' : name, r - 34, 0);
    g.restore();
  });
  g.beginPath(); g.arc(0, 0, r - 8, 0, 2 * Math.PI); g.strokeStyle = '#f4c765'; g.lineWidth = 14; g.stroke();
}

let audio;
function sound(kind) {
  if (!audio || audio.state !== 'running') return;
  const now = audio.currentTime;
  for (const [note, at, length, loud] of kind === 'tick' ? [[1500, 0, .035, .22]] : [[660, 0, .5, .2], [880, .12, .5, .2], [1320, .24, .8, .2]]) {
    const tone = audio.createOscillator(), volume = audio.createGain();
    tone.type = kind === 'tick' ? 'square' : 'triangle';
    tone.frequency.value = note;
    volume.gain.setValueAtTime(loud, now + at);
    volume.gain.exponentialRampToValueAtTime(.0001, now + at + length);
    tone.connect(volume).connect(audio.destination);
    tone.start(now + at);
    tone.stop(now + at + length);
  }
}

/** Turns the wheel until slice number winner stands under the pointer. */
function spin(canvas, pointer, count, winner, ms, loud, here) {
  const step = 360 / count, turns = Math.max(3, Math.round(ms / 800));
  const end = turns * 360 - (winner + .2 + randomBelow(61) / 100) * step;  // stops anywhere inside the slice
  return new Promise((done) => {
    let start, last = 0;
    const frame = (now) => {
      start ??= now;
      const part = Math.min(1, (now - start) / ms), angle = end * (1 - (1 - part) ** 3.2);
      canvas.style.transform = `rotate(${angle}deg)`;
      const passed = Math.floor(angle / step);
      if (passed !== last) {
        last = passed;
        if (loud()) sound('tick');
        pointer.classList.toggle('knock');
      }
      if (part < 1 && here()) return requestAnimationFrame(frame);
      done();
    };
    requestAnimationFrame(frame);
  });
}

export const finishedAll = (s) => !!s.tests?.length && s.tests.every((key) => s.done.includes(key));

/** load() returns the students of the link, fresh from the database. */
export async function drawPage(root, { slug, name, load, toast, here }) {
  // Kept while the tab is open, so that coming back from a result shows the same draw. Only ids, no names.
  const KEY = 'bagyt-draw-' + slug;
  let kept = { drawn: [], last: [], count: 3, agreed: true, loud: true };
  try { kept = { ...kept, ...JSON.parse(sessionStorage.getItem(KEY)) }; } catch { /* A fresh start. */ }
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(kept)); } catch { /* Works without it. */ } };
  let students = await load();
  if (!here()) return;

  root.innerHTML = `<p><a class="link" href="#/admin/link/${esc(slug)}">← ${tr(['Артқа', 'Назад', 'Back'])}</a></p>
    <section class="surface pad draw"><h1>${esc(name)}</h1>
      <form id="draw-form"><fieldset class="draw-count"><legend>${tr(['Неше оқушы таңдаймыз?', 'Сколько учеников выбрать?', 'How many students?'])}</legend>
          ${[1, 3, 5, 10].map((n) => `<label><input type="radio" name="n" value="${n}" ${n === kept.count ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>
        <label class="check"><input type="checkbox" name="agreed" ${kept.agreed ? 'checked' : ''}> ${tr(['Тек эфирге келіскендер', 'Только согласные на эфир', 'Only those who agreed to go on air'])}</label>
        <label class="check"><input type="checkbox" name="loud" ${kept.loud ? 'checked' : ''}> ${tr(['Дыбысымен', 'Со звуком', 'With sound'])}</label>
        <p id="draw-pool" role="status"></p>
        <button class="btn primary draw-go">${tr(['Айналдыру', 'Крутить', 'Spin'])}</button>
        <button type="button" class="btn ghost" id="draw-refresh">↻ ${tr(['Жаңарту', 'Обновить', 'Refresh'])}</button></form>
      <div class="draw-stage"><div class="draw-wheel" id="draw-wheel" aria-hidden="true"><i class="draw-pointer"></i><canvas></canvas><b class="draw-hub">★</b></div>
        <div><ol class="draw-result" id="draw-result" aria-live="polite"></ol><p class="muted" id="draw-more"></p></div></div></section>`;
  const form = root.querySelector('#draw-form'), list = root.querySelector('#draw-result');
  const poolText = root.querySelector('#draw-pool'), more = root.querySelector('#draw-more');
  const pool = () => students.filter((s) => finishedAll(s) && (!kept.agreed || s.live_ok));
  const waiting = () => pool().filter((s) => !kept.drawn.includes(s.id));
  const wheel = root.querySelector('#draw-wheel'), canvas = wheel.querySelector('canvas'), pointer = wheel.querySelector('.draw-pointer');

  /** Puts names on the wheel and returns the slice of the chosen student. */
  function fillWheel(chosen, others) {
    let slices = pickRandom(others, SHOWN - (chosen ? 1 : 0));
    if (chosen) slices.splice(randomBelow(slices.length + 1), 0, chosen);
    if (!slices.length) { wheel.hidden = true; return 0; }
    wheel.hidden = false;
    const few = slices;
    while (slices.length < 8) slices = [...slices, ...few];
    canvas.style.transform = '';
    paintWheel(canvas, slices.map((s) => s.first_name || ''));
    return { count: slices.length, winner: slices.indexOf(chosen) };
  }

  const card = (s) => `<li><div><b>${esc(fullName(s))}</b><small>${esc([s.school, s.city].filter(Boolean).join(' · '))}</small>
    ${s.live_ok ? '' : `<span class="status bad">${tr(['Эфирге келіспеген', 'Нет согласия на эфир', 'No consent for air'])}</span>`}</div>
    <a class="btn primary" href="#/consultation/${s.id}/${esc(slug)}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open results'])}</a></li>`;

  const nobody = () => (students.some(finishedAll)
    ? tr(['Барлық тестті бітіргендердің ішінде эфирге келіскені жоқ. «Тек эфирге келіскендер» белгісін алып көріңіз.', 'Среди прошедших все тесты никто не согласился на эфир. Попробуйте снять отметку «Только согласные на эфир».', 'None of those who finished agreed to go on air. Try unticking “Only those who agreed to go on air”.'])
    : tr(['Барлық тестті бітірген оқушы әзірге жоқ.', 'Пока никто не прошёл все тесты.', 'Nobody has finished every test yet.']));

  function showPool() {
    const finished = students.filter(finishedAll), fit = pool().length, left = waiting().length;
    poolText.innerHTML = tr([
      `Барлық тестті бітіргені: <b>${finished.length}</b>. ${kept.agreed ? `Эфирге келіскені: <b>${fit}</b>. ` : ''}Әлі таңдалмағаны: <b>${left}</b>.`,
      `Прошли все тесты: <b>${finished.length}</b>. ${kept.agreed ? `Согласны на эфир: <b>${fit}</b>. ` : ''}Ещё не выбраны: <b>${left}</b>.`,
      `Finished every test: <b>${finished.length}</b>. ${kept.agreed ? `Agreed to go on air: <b>${fit}</b>. ` : ''}Not drawn yet: <b>${left}</b>.`]);
    more.innerHTML = !fit ? nobody()
      : kept.drawn.length ? `${left ? tr(['Бұрын таңдалған оқушы қайта шықпайды.', 'Уже выбранные второй раз не выпадут.', 'Students already drawn will not come up again.'])
        : tr(['Бәрі таңдалып бітті. Тағы бассаңыз, басынан басталады.', 'Все уже выбраны. Следующее нажатие начнёт сначала.', 'Everybody has been drawn. Press again to begin a new round.'])}
        <button type="button" class="link" id="draw-reset">${tr(['Басынан бастау', 'Начать сначала', 'Start over'])}</button>` : '';
    const reset = root.querySelector('#draw-reset');
    if (reset) reset.onclick = () => { kept.drawn = []; kept.last = []; keep(); list.innerHTML = ''; showPool(); fillWheel(null, waiting().length ? waiting() : pool()); };
  }

  form.n.forEach((input) => (input.onchange = () => { kept.count = +input.value; keep(); }));
  form.agreed.onchange = () => { kept.agreed = form.agreed.checked; keep(); showPool(); fillWheel(null, waiting().length ? waiting() : pool()); };
  form.loud.onchange = () => { kept.loud = form.loud.checked; keep(); };
  root.querySelector('#draw-refresh').onclick = async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    try { students = await load(); if (here()) { showPool(); fillWheel(null, waiting().length ? waiting() : pool()); toast(tr(['Жаңартылды', 'Обновлено', 'Updated'])); } }
    catch (error) { console.warn(error); toast(tr(['Жаңартылмады. Қайта басып көріңіз.', 'Не обновилось. Нажмите ещё раз.', 'Could not refresh. Press again.']), true); }
    button.disabled = false;
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('.draw-go');
    if (button.disabled) return;
    const controls = form.querySelectorAll('input,button');
    controls.forEach((x) => { x.disabled = true; });
    // Browsers allow sound only from a press, so it is switched on here.
    try {
      audio ??= new AudioContext();
      await Promise.race([audio.resume(), new Promise((late) => setTimeout(late, 400))]);
    } catch { /* The wheel turns without sound. */ }
    try {
      students = await load();  // someone may have finished a minute ago
      if (!here()) return;
      if (!pool().length) return toast(nobody(), true);
      if (!waiting().length) {  // everybody has had a turn: the next round begins
        kept.drawn = [];
        toast(tr(['Бәрі таңдалып біткен еді, басынан бастадық.', 'Все уже были выбраны, начинаем сначала.', 'Everybody had been drawn, so a new round begins.']));
      }
      const rest = waiting(), picked = pickRandom(rest, kept.count);
      if (picked.length) {
        kept.last = picked.map((s) => s.id);
        kept.drawn = [...new Set([...kept.drawn, ...kept.last])];
        keep();
        list.innerHTML = '';
        wheel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await document.fonts?.ready;
        for (const [i, student] of picked.entries()) {
          const { count, winner } = fillWheel(student, rest.filter((s) => !picked.slice(0, i + 1).includes(s)));
          await spin(canvas, pointer, count, winner, i ? (picked.length > 5 ? 2000 : 3000) : 4800, () => form.loud.checked, here);
          if (!here()) return;
          if (form.loud.checked) sound('win');
          list.insertAdjacentHTML('beforeend', card(student));
          await new Promise((next) => setTimeout(next, 900));
          if (!here()) return;
        }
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
  fillWheel(null, waiting().length ? waiting() : pool());
}
