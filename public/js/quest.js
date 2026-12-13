// BAĞYT · game-format questionnaire engine (levels → cards, XP, badges, autosave)
import { getLang } from './i18n.js?v=25';
import { fl } from './img.js?v=25';
import { icon } from './art.js?v=25';

const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (o) => (o && typeof o === 'object' ? o[getLang()] ?? o.kk : o ?? '');
const UI = {
  start: { kk: 'Бастау', ru: 'Начать', en: 'Start' },
  next: { kk: 'Әрі қарай', ru: 'Дальше', en: 'Next' },
  back: { kk: 'Артқа', ru: 'Назад', en: 'Back' },
  skip: { kk: 'Айтқым келмейді', ru: 'Не хочу отвечать', en: 'Prefer not to say' },
  level: { kk: 'Деңгей', ru: 'Уровень', en: 'Level' },
  pick: { kk: 'таңда', ru: 'выбери', en: 'pick' },
  upto: { kk: 'дейін', ru: 'до', en: 'up to' },
  finish: { kk: 'Аяқтау', ru: 'Завершить', en: 'Finish' },
  saved: { kk: 'Сақталды', ru: 'Сохранено', en: 'Saved' },
  done: { kk: 'Деңгей аяқталды!', ru: 'Уровень пройден!', en: 'Level complete!' },
  cont: { kk: 'Жалғастыру', ru: 'Продолжить', en: 'Continue' },
  required: { kk: 'Бұл сұраққа жауап беру керек', ru: 'На этот вопрос нужно ответить', en: 'This question needs an answer' },
  resume: { kk: 'Тоқтаған жеріңнен жалғастырасың', ru: 'Продолжишь с того места, где остановился(-ась)', en: 'You’ll continue where you left off' },
};

/**
 * runQuest(root, def, {answers, onSave(answers, progress), onFinish(answers, xp)})
 */
export function runQuest(root, def, { answers = {}, onSave, onFinish }) {
  const flat = def.levels.flatMap((lv, li) => lv.q.map((q, qi) => ({ ...q, li, qi })));
  const total = flat.length;
  let i = Math.min(flat.findIndex((q) => !(q.id in answers)), total);
  if (i < 0) i = total;
  const xpOf = () => Object.values(answers).filter((v) => v !== null).length * 10 + Object.values(answers).filter((v) => v === null).length * 3;
  let started = Object.keys(answers).length > 0;
  let screen = () => intro();
  const draft = {};

  const map = () => `<ol class="q-map">${def.levels.map((lv, li) => {
    const qs = flat.filter((q) => q.li === li);
    const done = qs.every((q) => q.id in answers);
    const cur = flat[i]?.li === li;
    return `<li class="${done ? 'done' : ''} ${cur ? 'cur' : ''}"><span>${done ? lv.badge : lv.icon}</span><small>${tx(lv.title)}</small></li>`;
  }).join('')}</ol>`;

  const hud = () => `<div class="q-hud"><b>${icon('star', 16)} ${xpOf()} XP</b><div class="q-bar"><i style="width:${Math.round((i / total) * 100)}%"></i></div><span>${i}/${total}</span></div>`;

  function intro() {
    screen = intro;
    root.innerHTML = `<section class="quest q-intro theme-${def.theme || 'base'}">
      <div class="q-guide">${def.guideArt || (def.guideImg ? fl(def.guideImg, 110) : (def.guideIcon || ''))}</div>
      <h1>${tx(def.title)}</h1><p>${tx(def.intro)}</p>
      ${map()}
      ${started ? `<p class="muted">${tx(UI.resume)}</p>` : ''}
      <button class="gold-action" id="qs">${started ? tx(UI.cont) : tx(UI.start)} →</button></section>`;
    $('#qs', root).onclick = () => { started = true; card(); };
  }

  function levelDone(li) {
    screen = () => levelDone(li);
    const lv = def.levels[li];
    root.innerHTML = `<section class="quest q-level-done"><div class="q-badge">${lv.badge}</div>
      <h2>${tx(UI.done)}</h2><p class="big">${tx(lv.title)}</p><p>${tx(lv.cheer)}</p>${hud()}${map()}
      <button class="gold-action" id="qc">${i >= total ? tx(UI.finish) : tx(UI.cont)} →</button></section>`;
    $('#qc', root).onclick = () => (i >= total ? finish() : card());
  }

  async function finish() {
    root.innerHTML = `<section class="quest q-level-done"><div class="q-badge spin">✨</div></section>`;
    await onFinish?.(answers, xpOf());
  }

  function card() {
    if (i >= total) return finish();
    screen = card;
    const q = flat[i];
    const lv = def.levels[q.li];
    const val = answers[q.id];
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
      const v = val ?? Math.round((q.min + q.max) / 2);
      body = `<div class="q-scale"><input type="range" min="${q.min}" max="${q.max}" value="${v}" id="qr"><output id="qo">${v}</output>
        <div class="q-scale-l"><span>${tx(q.labels[0])}</span><span>${tx(q.labels[1])}</span></div></div>`;
    }
    if (q.type === 'likert') body = `<div class="q-likert">${q.options.map((o, k) => `<button class="lk lk${k + 1} ${val === o.v ? 'on' : ''}" data-v="${o.v}" aria-label="${esc(tx(o.label))}"><i></i><small>${esc(tx(o.label))}</small></button>`).join('')}</div>`;
    if (q.type === 'stars') body = `<div class="q-stars">${q.options.map((o) => `<button class="${val >= o.v ? 'on' : ''} ${val === o.v ? 'pick' : ''}" data-v="${o.v}" aria-label="${esc(tx(o.label))}"><i>★</i><small>${esc(tx(o.label))}</small></button>`).join('')}</div>`;
    if (q.type === 'pair') body = `<div class="q-pair">${q.options.map((o, k) => `${k ? `<span class="q-or">${tx({ kk: 'немесе', ru: 'или', en: 'or' })}</span>` : ''}<button class="pair-card ${val === o.v ? 'on' : ''}" data-v="${esc(o.v)}">${o.art ? `<span class="pc-art">${o.art}</span>` : o.img ? fl(o.img, 84, 'pc-img') : `<span class="pc-ic">${k ? 'B' : 'A'}</span>`}<b>${esc(tx(o.label))}</b></button>`).join('')}</div>`;
    if (q.type === 'pics') body = `<div class="q-pics n${q.options.length}">${q.options.map((o) => `<button class="pic-opt ${val === o.v ? 'on' : ''}" data-v="${esc(o.v)}"><span class="pic-art">${o.art}</span><small>${esc(tx(o.label))}</small></button>`).join('')}</div>`;
    if (q.type === 'emoji') body = `<div class="q-emoji">${q.options.map((o) => `<button class="${val === o.v ? 'on' : ''}" data-v="${o.v}"><span>${o.e}</span><small>${esc(tx(o.label))}</small></button>`).join('')}</div>`;
    if (q.type === 'text') body = `<textarea id="qt" maxlength="${q.max}" rows="3" placeholder="${esc(tx(q.hint))}">${esc(typeof val === 'string' ? val : '')}</textarea><small class="q-count"><span id="qn">${(typeof val === 'string' ? val : '').length}</span>/${q.max}</small>`;

    root.innerHTML = `<section class="quest theme-${def.theme || 'base'}">${hud()}
      <div class="q-card" data-type="${q.type}">
        <div class="q-level">${lv.icon} ${tx(UI.level)} ${q.li + 1} · ${tx(lv.title)}</div>
        ${def.progressArt ? `<div class="q-prog">${def.progressArt(i, total, q)}</div>` : ''}${q.art && !def.progressArt ? `<div class="q-scene">${q.art}${q.scene ? `<p>${esc(tx(q.scene))}</p>` : ''}</div>` : ''}<h2>${esc(tx(q.text))}</h2>${body}
      </div>
      <div class="q-nav">
        <button class="btn ghost" id="qb" ${i === 0 ? 'disabled' : ''}>← ${tx(UI.back)}</button>
        <button class="btn primary" id="qn2">${tx(UI.next)} →</button>
      </div></section>`;

    let cur = Array.isArray(val) ? [...val] : val;
    root.querySelectorAll('.q-opt').forEach((b) => (b.onclick = () => {
      const v = b.dataset.v;
      if (q.type === 'single') { cur = v; commit(cur); return; }
      cur = Array.isArray(cur) ? cur : [];
      if (cur.includes(v)) cur = cur.filter((x) => x !== v);
      else if (cur.length < q.max) cur.push(v);
      else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
      answers[q.id] = cur; card();
    }));
    root.querySelectorAll('.q-stars button').forEach((b) => { b.onmouseenter = () => root.querySelectorAll('.q-stars button').forEach((x) => x.classList.toggle('hov', +x.dataset.v <= +b.dataset.v)); b.onmouseleave = () => root.querySelectorAll('.q-stars button').forEach((x) => x.classList.remove('hov')); });
    root.querySelectorAll('.q-emoji button, .q-likert button, .q-stars button, .pair-card, .pic-opt').forEach((b) => (b.onclick = () => commit(isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v)));
    const r = $('#qr', root);
    if (r) r.oninput = () => { $('#qo', root).textContent = r.value; cur = +r.value; };
    if (r && cur == null) cur = +r.value;
    const ta = $('#qt', root);
    if (ta) { ta.oninput = () => { $('#qn', root).textContent = ta.value.length; cur = ta.value; draft[q.id] = ta.value; }; if (draft[q.id] != null) { ta.value = draft[q.id]; cur = draft[q.id]; } ta.focus(); }

    $('#qb', root).onclick = () => { if (i > 0) { i--; card(); } };
    $('#qn2', root).onclick = () => {
      const empty = cur == null || cur === '' || (Array.isArray(cur) && !cur.length);
      if (empty && q.type !== 'text') { toastMsg(tx(UI.required)); return; }
      commit(empty ? null : (typeof cur === 'string' ? cur.trim() : cur));
    };
  }

  function commit(v) {
    const q = flat[i];
    answers[q.id] = v;
    const prevLevel = q.li;
    i++;
    onSave?.(answers, Math.round((i / total) * 100));
    burst('+10');
    if (i >= total || flat[i].li !== prevLevel) levelDone(prevLevel);
    else card();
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
  return { rerender: () => screen() };
}
