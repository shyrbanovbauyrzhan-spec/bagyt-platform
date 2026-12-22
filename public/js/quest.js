// BAĞYT · game-format questionnaire engine (levels → cards, XP, badges, autosave)
import { getLang } from './i18n.js?v=39';
import { fl } from './img.js?v=39';
import { coverOf, storyImage, workScene } from './test-stories.js?v=39';
import { icon } from './art.js?v=39';

const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (o) => (o && typeof o === 'object' ? o[getLang()] ?? o.kk : o ?? '');
const UI = {
  start: { kk: 'Бастау', ru: 'Начать', en: 'Start' },
  next: { kk: 'Әрі қарай', ru: 'Дальше', en: 'Next' },
  back: { kk: 'Артқа', ru: 'Назад', en: 'Back' },
  level: { kk: 'Деңгей', ru: 'Уровень', en: 'Level' },
  pick: { kk: 'таңда', ru: 'выбери', en: 'pick' },
  upto: { kk: 'дейін', ru: 'до', en: 'up to' },
  cont: { kk: 'Жалғастыру', ru: 'Продолжить', en: 'Continue' },
  rest: { kk: 'Қысқа демалыс', ru: 'Короткий перерыв', en: 'Short break' },
  restNote: { kk: 'Дайын болғанда жалғастыр.', ru: 'Продолжай, когда будешь готов.', en: 'Continue when you are ready.' },
  required: { kk: 'Бұл сұраққа жауап беру керек', ru: 'На этот вопрос нужно ответить', en: 'This question needs an answer' },
  resume: { kk: 'Тоқтаған жеріңнен жалғастырасың', ru: 'Продолжишь с того места, где остановился(-ась)', en: 'You’ll continue where you left off' },
};

/**
 * runQuest(root, def, {answers, onSave(answers, progress), onFinish(answers, xp)})
 */
export function runQuest(root, def, { answers = {}, onSave, onFinish }) {
  const flat = def.levels.flatMap((lv, li) => lv.q.map((q, qi) => ({ ...q, li, qi })));
  const total = flat.length;
  const stageEnds = [Math.ceil(total / 3), Math.ceil(total * 2 / 3), total];
  const stageAt = (question) => stageEnds.findIndex((end) => question < end);
  const breakAt = stageEnds.filter((end, stage) => end < total && stageEnds.indexOf(end) === stage);
  const stages = [
    { kk: 'Бастау', ru: 'Старт', en: 'Start' },
    { kk: 'Жол ортасы', ru: 'Середина пути', en: 'Midpoint' },
    { kk: 'Мәреге жақын', ru: 'Финиш', en: 'Final stretch' },
  ];
  const stageIcons = ['compass', 'map', 'star'];
  const cover = coverOf(def.key);
  const ratingPrompt = {
    types16: 'Бұл сен туралы ма?',
    personality: 'Бұл сен туралы ма?',
    gardner: 'Бұл сен туралы ма?',
    riasec: 'Осы іспен айналысу саған ұнай ма?',
    egogram: 'Сенде осылай бола ма?',
    enneagram: 'Сенде осылай бола ма?',
    psychotype: 'Сенде осылай бола ма?',
    motivation: 'Бұл сені қаншалықты ынталандырады?',
    values: 'Бұл сен үшін қаншалықты маңызды?',
    work_prefs: 'Осындай жұмыс саған ұнай ма?',
    abilities: 'Бұл істі қаншалықты өз бетіңмен орындай аласың?',
  }[def.key];
  let i = Math.min(flat.findIndex((q) => !(q.id in answers)), total);
  if (i < 0) i = total;
  const xpOf = () => Object.values(answers).filter((v) => v !== null).length * 10 + Object.values(answers).filter((v) => v === null).length * 3;
  let started = Object.keys(answers).length > 0;
  let screen = () => intro();
  const draft = {};

  const map = () => `<ol class="q-map">${stages.map((title, stage) => {
    const done = i >= stageEnds[stage];
    return `<li class="${done ? 'done' : ''} ${stageAt(i) === stage ? 'cur' : ''}"><span>${icon(stageIcons[stage], 22)}</span><small>${tx(title)}</small></li>`;
  }).join('')}</ol>`;

  const hud = () => `<div class="q-hud"><b>${icon('star', 16)} ${xpOf()} XP</b><div class="q-bar"><i style="width:${Math.round((i / total) * 100)}%"></i></div><span>${i}/${total}</span></div>`;

  function intro() {
    clearTimeout(tmr);
    screen = intro;
    root.innerHTML = `<section class="quest q-intro theme-${def.theme || 'base'}">
      <div class="q-story-intro">
        ${storyImage(cover, 'q-story-cover')}
        <div><h1>${tx(def.title)}</h1><p>${tx(def.intro)}</p>${map()}
          ${started ? `<p class="muted">${tx(UI.resume)}</p>` : ''}
          <button class="gold-action" id="qs">${started ? tx(UI.cont) : tx(UI.start)} →</button>
        </div>
      </div></section>`;
    $('#qs', root).onclick = () => { started = true; card(); };
  }

  function rest(moveFocus = false) {
    clearTimeout(tmr);
    screen = rest;
    root.innerHTML = `<section class="quest q-level-done theme-${def.theme || 'base'}">
      ${storyImage(cover, 'q-break-art')}
      <h2 tabindex="-1">${tx(UI.rest)}</h2><p>${tx(UI.restNote)}</p>
      ${hud()}${map()}
      <button type="button" class="gold-action" id="qc">${tx(UI.cont)} →</button></section>`;
    $('#qc', root).onclick = () => card(true);
    if (moveFocus) $('h2', root).focus();
  }

  async function finish() {
    screen = () => {};
    root.innerHTML = `<section class="quest q-level-done"><div class="q-badge spin">${icon('star', 36)}</div></section>`;
    await onFinish?.(answers, xpOf());
  }

  let tmr = null;
  const P5 = [{ kk: 'Дәл мен туралы', ru: 'Полностью это', en: 'Strongly this' }, { kk: 'Маған жақынырақ', ru: 'Скорее это', en: 'Somewhat this' }, { kk: 'Екеуі тең', ru: 'Поровну', en: 'Neutral' }, { kk: 'Маған жақынырақ', ru: 'Скорее это', en: 'Somewhat this' }, { kk: 'Дәл мен туралы', ru: 'Полностью это', en: 'Strongly this' }];
  function card(moveFocus = false) {
    clearTimeout(tmr);
    if (i >= total) return finish();
    screen = card;
    const q = flat[i];
    const stage = stageAt(i);
    const val = draft[q.id] ?? answers[q.id];
    const rating = ['likert', 'stars', 'pics', 'emoji'].includes(q.type);
    const manual = ['text', 'multi', 'rank'].includes(q.type);
    const ratingOptions = options => `<div class="q-rating" style="--rating-count:${options.length}">${options.map((o, n) =>
      `<button type="button" data-v="${esc(o.v)}" aria-pressed="${val === o.v}"><span class="q-rating-bars" aria-hidden="true">${options.map((_, j) => `<i${j <= n ? ' class="filled"' : ''}></i>`).join('')}</span><span>${esc(tx(o.label))}</span></button>`
    ).join('')}</div>`;
    let body = '';
    if (q.type === 'single') body = `<div class="q-opts">${q.options.map((o) => `<button class="q-opt ${val === o.v ? 'on' : ''}" data-v="${esc(o.v)}">${esc(tx(o.label))}</button>`).join('')}</div>`;
    if (q.type === 'multi' || q.type === 'rank') {
      const sel = Array.isArray(val) ? val : [];
      const note = q.type === 'rank'
        ? { kk: `Ең маңызды ${q.max}-ін рет бойынша таңда`, ru: `Выбери ${q.max} самых важных по порядку`, en: `Pick the top ${q.max} in order` }
        : { kk: `${q.max}-ке дейін таңда`, ru: `Выбери до ${q.max}`, en: `Pick up to ${q.max}` };
      body = `<p class="q-note">${tx(note)} · ${sel.length}/${q.max}</p>
        <div class="q-opts chips">${q.options.map((o) => `<button class="q-opt ${sel.includes(o.v) ? 'on' : ''}" data-v="${esc(o.v)}">${sel.includes(o.v) && q.type === 'rank' ? `<b class="rank">${sel.indexOf(o.v) + 1}</b>` : ''}${esc(tx(o.label))}</button>`).join('')}</div>`;
    }
    if (q.type === 'scale') {
      const options = Array.from({ length: q.max - q.min + 1 }, (_, index) => q.min + index);
      body = `<div class="q-scale"><div class="q-numeric">${options.map(value => `<button type="button" data-v="${value}" aria-pressed="${val === value}">${value}</button>`).join('')}</div>
        <div class="q-scale-l"><span>${esc(tx(q.labels[0]))}</span><span>${esc(tx(q.labels[1]))}</span></div></div>`;
    }
    if (rating) {
      const prompt = getLang() === 'kk' && ratingPrompt ? `<p>${esc(ratingPrompt)}</p>` : '';
      body = prompt + ratingOptions(q.options);
    }
    if (q.type === 'pair') body = `<div class="q-pair">${q.options.map((o, k) => `${k ? `<span class="q-or">${tx({ kk: 'немесе', ru: 'или', en: 'or' })}</span>` : ''}<button class="pair-card ${val === o.v ? 'on' : ''}" data-v="${esc(o.v)}">${def.key === 'klimov' ? storyImage(o.scene || workScene(o.v), 'pair-scene') : o.art ? `<span class="pc-art">${o.art}</span>` : o.img ? fl(o.img, 84, 'pc-img') : `<span class="pc-ic">${k ? 'B' : 'A'}</span>`}<b>${esc(tx(o.label))}</b></button>`).join('')}</div>`;
    if (q.type === 'pair5') body = `<div class="q-p5"><div class="p5-st a ${val < 0 ? 'on' : ''}"><span class="p5-tag">A</span>${esc(tx(q.a))}</div><div class="p5-st b ${val > 0 ? 'on' : ''}"><span class="p5-tag">B</span>${esc(tx(q.b))}</div></div>
      <div class="q-rating${getLang() === 'kk' ? '' : ' q-p5-options'}" style="--rating-count:5">${[-2, -1, 0, 1, 2].map((value, n) => `<button type="button" data-v="${value}" aria-pressed="${val === value}"><b>${value < 0 ? 'A' : value > 0 ? 'B' : '—'}</b><span>${tx(P5[n])}</span></button>`).join('')}</div>`;
    if (q.type === 'text') body = `<textarea id="qt" maxlength="${q.max}" rows="3" placeholder="${esc(tx(q.hint))}">${esc(typeof val === 'string' ? val : '')}</textarea><small class="q-count"><span id="qn">${(typeof val === 'string' ? val : '').length}</span>/${q.max}</small>`;

    root.innerHTML = `<section class="quest theme-${def.theme || 'base'}">${hud()}
      ${def.timer ? `<div class="q-timer"><i style="animation-duration:${def.timer}s"></i></div>` : ''}<div class="q-card" data-type="${q.type}">
        <div class="q-level">${icon(stageIcons[stage], 20)} ${tx(UI.level)} ${stage + 1}/3 · ${tx(stages[stage])}</div>
        ${def.progressArt ? `<div class="q-prog">${def.progressArt(i, total, q)}</div>` : ''}${q.art ? `<div class="q-scene">${q.art}</div>` : ''}<h2 tabindex="-1">${esc(tx(q.text))}</h2>${body}
      </div>
      <div class="q-nav">
        <button class="btn ghost" id="qb" ${i === 0 ? 'disabled' : ''}>← ${tx(UI.back)}</button>
        ${manual ? `<button class="btn primary" id="qn2">${tx(UI.next)} →</button>` : ''}
      </div></section>`;

    let cur = Array.isArray(val) ? [...val] : val;
    root.querySelectorAll('.chips .q-opt').forEach((b) => (b.onclick = () => {
      const v = b.dataset.v;
      cur = Array.isArray(cur) ? cur : [];
      if (cur.includes(v)) cur = cur.filter((x) => x !== v);
      else if (cur.length < q.max) cur.push(v);
      else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
      answers[q.id] = cur; card();
    }));
    root.querySelectorAll('.q-opts:not(.chips) .q-opt, .q-rating button, .q-numeric button, .pair-card').forEach(button => {
      button.onclick = event => {
        if (event.detail > 1) return;
        const raw = button.dataset.v;
        const option = q.options?.find(o => String(o.v) === raw);
        commit(option ? option.v : Number(raw));
      };
    });
    const ta = $('#qt', root);
    if (ta) { ta.oninput = () => { $('#qn', root).textContent = ta.value.length; cur = ta.value; draft[q.id] = ta.value; }; if (draft[q.id] != null) { ta.value = draft[q.id]; cur = draft[q.id]; } ta.focus(); }

    if (def.timer) tmr = setTimeout(() => { if (flat[i] === q && root.isConnected && root.querySelector('.q-card')) commit(answers[q.id] ?? null); }, def.timer * 1000);
    $('#qb', root).onclick = () => { if (i > 0) { i--; card(true); } };
    const next = $('#qn2', root);
    if (next) next.onclick = () => {
      const empty = cur == null || cur === '' || (Array.isArray(cur) && !cur.length);
      if (empty && q.type !== 'text') { toastMsg(tx(UI.required)); return; }
      commit(empty ? null : (typeof cur === 'string' ? cur.trim() : cur));
    };
    if (moveFocus && !ta) {
      const heading = $('.q-card h2', root);
      heading.focus({ preventScroll: true });
      const position = heading.getBoundingClientRect();
      if (position.top < 72 || position.bottom > window.innerHeight - 64) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        heading.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
  }

  function commit(v) {
    clearTimeout(tmr);
    const q = flat[i];
    answers[q.id] = v;
    delete draft[q.id];
    const previousStage = stageAt(i);
    i++;
    onSave?.(answers, Math.round((i / total) * 100));
    if (i === stageEnds[previousStage]) burst(`+${v === null ? 3 : 10}`);
    if (breakAt.includes(i)) rest(true);
    else card(true);
  }

  function burst(txt) {
    const el = document.createElement('div');
    el.className = 'xp-burst'; el.innerHTML = `${icon('star', 22)} ${txt} XP`;
    document.body.appendChild(el); setTimeout(() => el.remove(), 1300);
  }
  function toastMsg(m) {
    const el = document.createElement('div'); el.className = 'toast bad'; el.textContent = m;
    document.body.appendChild(el); setTimeout(() => el.remove(), 2500);
  }

  intro();
  return { rerender: () => screen(), dispose: () => clearTimeout(tmr) };
}
