import { getLang } from '../i18n.js?v=35';
import { art, icon } from '../art.js?v=35';
import { GROUPS, PAIRS, UNIS, SALARY, SRC, QUOTA, QINFO, SCENE, subjectsFor } from './data.js?v=35';
import { scene } from './scenes.js?v=35';
import { PROGRAMS } from './programs.js?v=35';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const li = () => ({ kk: 0, ru: 1, en: 2 }[getLang()] ?? 0);
const T = (a) => (Array.isArray(a) ? (a[li()] ?? a[0]) : a);
const num = (n) => (n == null ? '—' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' '));

const W = {
  back: ['← Мамандықтар', '← Специальности', '← Specialties'],
  nav: [['Мамандық', 'Специальность', 'About'], ['Кім боласың', 'Кем станешь', 'Careers'], ['Не істейді', 'Что делает', 'Work'], ['Дағдылар', 'Навыки', 'Skills'], ['Айлық', 'Зарплата', 'Salary'], ['Грант', 'Гранты', 'Grants'], ['Квоталар', 'Квоты', 'Quotas'], ['Университеттер', 'Вузы', 'Universities']],
  what: ['Бұл қандай мамандық?', 'Что это за специальность?', 'What is this specialty?'],
  study: ['Университетте не оқисың', 'Что изучают в вузе', 'What you study'],
  who: ['Кім болып жұмыс істей аласың?', 'Кем можно работать?', 'Who can you become?'],
  whoLead: ['Бұл мамандықты оқыған адам мына бағыттардың бірін таңдай алады. Карточкада — не істейтіні және қайда жұмыс істейтіні.', 'Выпускник может выбрать одно из этих направлений. В карточке — что делает и где работает.', 'Graduates can choose one of these paths — what they do and where they work.'],
  does: ['Бұл маман не істейді', 'Что делает этот специалист', 'What this specialist does'], dont: ['Не істемейді', 'Чего не делает', 'What they don’t do'],
  skills: ['Қандай дағдылар керек және не үшін', 'Какие навыки нужны и зачем', 'Skills you need and why'],
  salary: ['Айлығы қанша?', 'Сколько зарабатывают?', 'How much do they earn?'],
  salLead: ['Төмендегі сандар — нақты статистика. Жаңа бастаған маман аз алады, тәжірибе жиналған сайын айлық өседі.', 'Ниже — реальная статистика. Новичок получает меньше, с опытом зарплата растёт.', 'Real statistics below. Beginners earn less; pay grows with experience.'],
  perMonth: ['₸ / ай', '₸ / мес', '₸ / month'],
  demand: ['Болашақта сұраныс', 'Спрос в будущем', 'Future demand'],
  dem: { up: ['Өсіп келеді', 'Растёт', 'Growing'], stable: ['Тұрақты', 'Стабильный', 'Stable'], compete: ['Жоғары, бірақ бәсеке қатты', 'Высокий, но конкуренция сильная', 'High, but competitive'] },
  grants: ['Грант және өту балы', 'Гранты и проходной балл', 'Grants and passing scores'],
  grantLead: ['Соңғы 3 жыл. Жасыл — жақсы жаққа өзгеріс (грант көбейді немесе балл төмендеді), қызыл — түсу қиындады.', 'Последние 3 года. Зелёный — к лучшему (грантов больше или балл ниже), красный — поступить сложнее.', 'Last 3 years. Green = better (more grants or lower score), red = harder.'],
  gCount: ['Грант саны', 'Грантов', 'Grants'], gGen: ['Жалпы конкурс, ең төмен балл', 'Общий конкурс, мин. балл', 'General competition, min score'], gRural: ['Ауыл квотасы, ең төмен балл', 'Сельская квота, мин. балл', 'Rural quota, min score'],
  harder: ['қиындады', 'сложнее', 'harder'], easier: ['жеңілдеді', 'легче', 'easier'], same: ['өзгеріс жоқ', 'без изменений', 'no change'],
  scoreNote: ['Ең төмен балл — ресми тізімде күндізгі оқуға грант алғандардың ішіндегі ең төменгі балл. Бұл ресми шек емес, жыл сайын өзгереді.', 'Мин. балл — наименьший балл среди получивших грант на очное обучение. Это не официальный порог, он меняется каждый год.', 'Min score is the lowest among full-time grant holders; it is not an official cut-off and changes yearly.'],
  quotas: ['Квоталар', 'Квоты', 'Quotas'], quotaLead: ['Квота — белгілі бір топтағы талапкерлерге бөлек бөлінетін гранттар. Басып, ашып қара.', 'Квота — гранты, выделенные отдельно для определённых категорий. Нажми, чтобы раскрыть.', 'Quotas are grants set aside for certain groups. Tap to open.'],
  noQ: ['Бұл мамандыққа бөлінбейді', 'Не выделяется на эту специальность', 'Not allocated for this specialty'],
  qGrants: ['грант', 'грантов', 'grants'], qMin: ['мин. балл', 'мин. балл', 'min score'], qNone: ['бөлінбеген', 'не выделено', 'none'], qNoData: ['дерек жоқ', 'нет данных', 'no data'], qNoScore: ['балл жарияланбаған', 'балл не опубликован', 'score not published'],
  unis: ['Университеттер', 'Университеты', 'Universities'], uniLead: ['2026 жылы осы мамандыққа ең көп грант алған университеттен бастап. Карточканы бас — бағдарламалар, ақылы бөлім бағасы, жатақхана.', 'Начиная с вуза, получившего больше всего грантов в 2026 году. Нажми на карточку — программы, стоимость, общежитие.', 'Sorted by 2026 grants. Tap a card for programmes, tuition and dormitory.'],
  showAll: ['Барлық университетті көрсету', 'Показать все вузы', 'Show all universities'],
  programs: ['Білім беру бағдарламалары', 'Образовательные программы', 'Educational programmes'], noProg: ['Бағдарламалар тізімі әзірге жоқ', 'Список программ пока недоступен', 'Programme list not available yet'],
  tuition: ['Ақылы бөлім, 2026–2027', 'Платное отделение, 2026–2027', 'Paid tuition, 2026–2027'], noTuition: ['Ресми баға әлі табылмады — университет сайтынан нақтыла', 'Официальная цена пока не найдена — уточни на сайте вуза', 'Official price not found yet — check the university website'],
  dorm: ['Жатақхана', 'Общежитие', 'Dormitory'], mil: ['Әскери кафедра', 'Военная кафедра', 'Military department'], yes: ['бар', 'есть', 'yes'], no: ['жоқ', 'нет', 'no'],
  gSum: ['Қысқаша:', 'Коротко:', 'In short:'],
  sumGrMore: ['гранттар саны {n}-ға көбейді', 'грантов стало больше на {n}', 'grants grew by {n}'], sumGrLess: ['гранттар саны {n}-ға азайды', 'грантов стало меньше на {n}', 'grants fell by {n}'],
  sumScUp: ['жалпы конкурстың ең төмен балы {n} балға өсті — түсу сәл қиындады', 'минимальный балл общего конкурса вырос на {n} — поступить чуть сложнее', 'the general min score rose by {n} — slightly harder'],
  sumScDn: ['жалпы конкурстың ең төмен балы {n} балға төмендеді — түсу жеңілдеді', 'минимальный балл общего конкурса снизился на {n} — поступить легче', 'the general min score fell by {n} — easier'],
  sumScEq: ['ең төмен балл өзгерген жоқ', 'минимальный балл не изменился', 'the min score did not change'],
  vs: ['{y} жылмен салыстырғанда', 'по сравнению с {y} годом', 'compared with {y}'],
  qShare: ['Көлемі', 'Размер', 'Size'], qWho: ['Кімге арналған', 'Для кого', 'Who is it for'], qDocs: ['Қандай құжат керек', 'Какие документы нужны', 'Documents'],
  qBelow: ['жалпы конкурстан {n} балл төмен', 'на {n} баллов ниже общего конкурса', '{n} points below the general competition'],
  qBy3: ['Соңғы 3 жыл', 'Последние 3 года', 'Last 3 years'], qMinAt: ['ең төмен балл', 'мин. балл', 'min score'],
  qHint: ['Квотаға лайық болсаң, грантқа жалпы конкурстан әлдеқайда төмен балмен түсуге мүмкіндік бар. Құжатты өтінішпен бірге уақытында тапсыр.', 'Если ты подходишь под квоту, можно получить грант с баллом заметно ниже общего конкурса. Подай документы вместе с заявлением вовремя.', 'If you qualify for a quota, you can win a grant with a much lower score than the general competition. Submit documents with your application on time.'],
  dirs: ['Осы университетте тереңдетіп оқытатын бағыттар', 'Направления, которые вуз изучает углублённо', 'Directions taught in depth here'],
  dirsLead: ['Әр бағыт — 6B кодымен берілген білім беру бағдарламасы. Астында — сол бағытта әдетте оқытылатын негізгі пәндер (университетке қарай аздап өзгеруі мүмкін).', 'Каждое направление — образовательная программа с кодом 6B. Ниже — основные предметы, которые обычно изучают (в разных вузах может немного отличаться).', 'Each direction is a 6B programme. Below are subjects usually studied (may differ slightly by university).'],
  sources: ['Дереккөздер', 'Источники', 'Sources'], src: ['Дереккөз', 'Источник', 'Source'], close: ['Жабу', 'Закрыть', 'Close'], rural: ['ауыл', 'село', 'rural'],
};
const w = (k) => T(W[k]);
const arrow = (d, invert) => {
  if (d == null || Number.isNaN(d)) return '';
  if (d === 0) return `<span class="sp-d0">= ${w('same')}</span>`;
  const good = invert ? d < 0 : d > 0;
  return `<span class="sp-d ${good ? 'good' : 'bad'}">${d > 0 ? '▲' : '▼'} ${d > 0 ? '+' : '−'}${num(Math.abs(d))}${invert ? ` · ${good ? w('easier') : w('harder')}` : ''}</span>`;
};
const srcLink = (k) => { const s = SRC[k]; return s ? (s[1] ? `<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])) : ''; };

export function specPage(app, code) {
  const g = GROUPS.find((x) => x.code === code);
  if (!g) { location.hash = '#/specialties'; return; }
  const L = li();
  const [c1, c2] = g.color;
  const yrs = g.grants;
  const last = yrs[yrs.length - 1], prev = yrs[yrs.length - 2];
  const ladder = SALARY[g.salaryKind];
  const top = Math.max(...ladder.map((s) => s[1]));
  const used = new Set(['grants']);
  const medal = (gl, size = 46) => art(gl, { shape: 'circle', c1, c2, size });

  const hero = `<section class="sp-hero2">
    <div class="sp-hero-txt"><span class="sp-chip">${g.code} · ${esc(T(PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1><p>${esc(T(g.tag))}</p></div>
    <div class="sp-hero-pic">${scene(SCENE[g.code])}</div></section>`;

  const nav = `<nav class="sp-nav">${W.nav.map((n, i) => `<a href="#" data-go="s${i}">${esc(T(n))}</a>`).join('')}</nav>`;

  const about = `<section class="sp-sec" id="s0"><h2>${icon('book', 22)} ${w('what')}</h2>
    <div class="sp-about">${g.about[L].map((p, i) => `<p class="${i === 0 ? 'lead' : ''}">${esc(p)}</p>`).join('')}</div>
    <h3 class="sp-h3">${w('study')}</h3><div class="sp-chips">${g.study.map((s) => `<span>${icon('check', 15)} ${esc(T(s))}</span>`).join('')}</div></section>`;

  const roles = `<section class="sp-sec" id="s1"><h2>${icon('people', 22)} ${w('who')}</h2><p class="sp-lead">${w('whoLead')}</p>
    <div class="sp-roles2">${g.roles.map((r) => `<article class="sp-role2">${medal(r[0])}
      <div><h3>${esc(T(r[1]))}</h3><p>${esc(T(r[2]))}</p><div class="sp-where">${icon('map', 14)} ${esc(T(r[3]))}</div></div></article>`).join('')}</div></section>`;

  const work = `<section class="sp-sec sp-two2" id="s2">
    <div class="sp-panel ok"><h2>${icon('check', 22)} ${w('does')}</h2><ul>${g.does[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="sp-panel no"><h2>${icon('cross', 22)} ${w('dont')}</h2><ul>${g.dont[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>`;

  const skills = `<section class="sp-sec" id="s3"><h2>${icon('spark', 22)} ${w('skills')}</h2>
    <div class="sp-skills2">${g.skills.map((s) => `<div class="sp-skill">${medal(s[0], 42)}<div><b>${esc(T(s[1]))}</b><span>${esc(T(s[2]))}</span></div></div>`).join('')}</div></section>`;

  let eduNote = '';
  if (g.salaryKind === 'edu') { used.add(SALARY.eduNote[1]); eduNote = `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(SALARY.eduNote[0]))}</p>`; }
  const salary = `<section class="sp-sec" id="s4"><h2>${icon('coin', 22)} ${w('salary')}</h2><p class="sp-lead">${w('salLead')}</p>
    <div class="sp-ladder">${ladder.map((s) => { used.add(s[2]); return `<div class="sp-step"><div class="sp-step-h"><span>${esc(T(s[0]))}</span><b>${num(s[1])} ${w('perMonth')}</b></div>
      <div class="sp-bar"><i style="width:${Math.max(8, Math.round((s[1] / top) * 100))}%"></i></div><small>${esc(T(s[3]))} · ${srcLink(s[2])}</small></div>`; }).join('')}</div>
    ${eduNote}
    <div class="sp-demand ${g.demand}"><div><small>${w('demand')}</small><b>${T(W.dem[g.demand])}</b></div><p>${esc(T(g.demandText))}</p></div></section>`;

  const metric = (label, idx, invert) => {
    const cells = yrs.map((y, i) => { const p = yrs[i - 1]; const d = p && p[idx] != null && y[idx] != null ? y[idx] - p[idx] : null;
      return `${i ? `<span class="sp-mstep">${arrow(d, invert) || '<span class="sp-d0">·</span>'}</span>` : ''}<span class="sp-mval ${i === yrs.length - 1 ? 'now' : ''}"><small>${y[0]}</small><b>${num(y[idx])}</b></span>`; }).join('');
    return `<div class="sp-metric"><div class="sp-mlabel">${label}</div><div class="sp-mrow">${cells}</div></div>`; };
  let sum = '';
  if (prev) { const parts = []; const dg = last[1] - prev[1];
    if (dg) parts.push(T(W[dg > 0 ? 'sumGrMore' : 'sumGrLess']).replace('{n}', num(Math.abs(dg))));
    if (last[2] != null && prev[2] != null) { const ds = last[2] - prev[2]; parts.push(ds ? T(W[ds > 0 ? 'sumScUp' : 'sumScDn']).replace('{n}', Math.abs(ds)) : w('sumScEq')); }
    sum = `<div class="sp-gsum">${icon('bulb', 18)}<p><b>${w('gSum')}</b> ${last[0]} — ${T(W.vs).replace('{y}', prev[0])} ${parts.join(', ')}.</p></div>`; }
  const grants = `<section class="sp-sec" id="s5"><h2>${icon('medal', 22)} ${w('grants')}</h2><p class="sp-lead">${w('grantLead')}</p>
    ${g.newGroup ? `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(g.newGroup))}</p>` : ''}${sum}
    <div class="sp-metrics">${metric(w('gCount'), 1, false)}${metric(w('gGen'), 2, true)}${yrs.some((y) => y[3] != null) ? metric(w('gRural'), 3, true) : ''}</div>
    <p class="sp-note">${w('scoreNote')} ${w('src')}: ${srcLink('grants')}</p></section>`;

  const qKeys = Object.keys(g.quotas);
  if (qKeys.length) { used.add('eduser'); used.add('official'); }
  const qYears = [2024, 2025, 2026];
  const genMin = last[2];
  const quotas = `<section class="sp-sec" id="s6"><h2>${icon('key', 22)} ${w('quotas')}</h2><p class="sp-lead">${w('quotaLead')}</p>
    ${qKeys.length ? `<div class="sp-note2">${icon('bulb', 16)} ${w('qHint')}</div>` : ''}
    <div class="sp-acc">${qKeys.map((k) => { const q = g.quotas[k]; const info = QINFO[k]; if (info) used.add(info.src);
      const lastY = [2026, 2025, 2024].find((y) => q[y]); const lv = lastY ? q[lastY] : null;
      const below = lv && lv[1] != null && genMin != null && genMin - lv[1] > 0 ? genMin - lv[1] : 0;
      return `<details class="sp-q"><summary>
        <span class="sp-qtitle"><span class="sp-qn">${esc(T(QUOTA[k][0]))}</span>${info?.share ? `<span class="sp-qshare">${esc(T(info.share))}</span>` : ''}</span>
        <span class="sp-qkpi">${lv ? `<em><b>${num(lv[0])}</b> ${w('qGrants')} · ${lastY}</em>${lv[1] != null ? `<em>${w('qMinAt')}: <b>${lv[1]}</b></em>` : ''}` : `<em>${w('qNone')}</em>`}
          ${below ? `<em class="sp-qgood">▼ ${T(W.qBelow).replace('{n}', below)}</em>` : ''}</span><i class="sp-qi">+</i></summary>
        <div class="sp-qbody">
          <div class="sp-qinfo"><b>${w('qWho')}</b><p>${esc(T(QUOTA[k][1]))}</p></div>
          ${info?.docs ? `<div class="sp-qinfo"><b>${w('qDocs')}</b><p>${esc(T(info.docs))}</p></div>` : ''}
          <b class="sp-qby">${w('qBy3')}</b>
          <div class="sp-qgrid">${qYears.map((y) => { const v = q[y]; return `<div><b>${y}</b>${v === undefined ? `<span class="muted">${w('qNoData')}</span>` : v === null ? `<span class="muted">${w('qNone')}</span>` : `<span><strong>${num(v[0])}</strong> ${w('qGrants')}</span><span>${v[1] != null ? `${w('qMin')}: <strong>${v[1]}</strong>` : `<span class="muted">${w('qNoScore')}</span>`}</span>`}</div>`; }).join('')}</div>
          ${info ? `<small class="sp-src2">${w('src')}: ${srcLink(info.src)}</small>` : ''}</div></details>`; }).join('')}
    </div>
    ${g.noQuota.length ? `<div class="sp-noq"><small>${w('noQ')}:</small>${g.noQuota.map((k) => `<span>${icon('cross', 13)} ${esc(T(QUOTA[k][0]))}</span>`).join('')}</div>` : ''}</section>`;

  const P = PROGRAMS[g.code];
  const unis = g.uni.slice().sort((a, b) => b[1] - a[1]);
  const maxU = unis[0]?.[1] || 1;
  const card = (u, i) => { const n = UNIS[u[0]] || [u[0], '']; const city = n[1] || P?.M[u[0]]?.[0] || '';
    return `<button class="sp-uni" data-u="${u[0]}"><span class="sp-rank">${i + 1}</span>
      <span class="sp-un"><b>${esc(n[0])}</b><small>${icon('map', 12)} ${esc(city)}${city ? ' · ' : ''}ЖОО ${u[0]}</small></span>
      <span class="sp-ubar"><i style="width:${Math.max(4, Math.round((u[1] / maxU) * 100))}%"></i></span>
      <span class="sp-ust"><em><b>${num(u[1])}</b> ${w('qGrants')}</em><em>${w('qMin')}: <b>${num(u[2])}</b>${u[3] != null ? ` · ${w('rural')} <b>${u[3]}</b>` : ''}</em></span></button>`; };
  const unisHtml = `<section class="sp-sec" id="s7"><h2>${icon('house', 22)} ${w('unis')}</h2><p class="sp-lead">${w('uniLead')}</p>
    <div class="sp-unis" id="spUnis">${unis.slice(0, 12).map(card).join('')}</div>
    ${unis.length > 12 ? `<button class="sp-more" id="spMore">${w('showAll')} (${unis.length})</button>` : ''}</section>`;

  if (P) used.add('eduser');
  Object.values(g.tuition || {}).forEach((t) => used.add(t[1]));
  const sources = `<details class="sp-sources"><summary>${w('sources')}</summary><ul>${[...used].filter((k) => SRC[k]).map((k) => `<li>${srcLink(k)}</li>`).join('')}</ul></details>`;

  app.innerHTML = `<div class="sp-page" style="--c1:${c1};--c2:${c2}"><a class="sp-back" href="#/specialties/${({ MI: 'math-informatics', MF: 'physics-math' })[g.pair] || ''}">${w('back')}</a>
    ${hero}${nav}${about}${roles}${work}${skills}${salary}${grants}${quotas}${unisHtml}${sources}</div>`;

  app.querySelector('.sp-nav').addEventListener('click', (e) => { const a = e.target.closest('[data-go]'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const box = app.querySelector('#spUnis');
  app.querySelector('#spMore')?.addEventListener('click', (e) => { box.innerHTML = unis.map(card).join(''); e.target.remove(); });
  box.addEventListener('click', (e) => {
    if (e.target.closest('.sp-x')) { box.querySelector('.sp-udetail')?.remove(); box.querySelectorAll('.sp-uni.on').forEach((x) => x.classList.remove('on')); return; }
    const b = e.target.closest('.sp-uni'); if (!b) return;
    const open = box.querySelector('.sp-udetail'); const was = open?.dataset.u;
    open?.remove(); box.querySelectorAll('.sp-uni.on').forEach((x) => x.classList.remove('on'));
    if (was === b.dataset.u) return;
    b.classList.add('on');
    const c = b.dataset.u; const u = g.uni.find((x) => x[0] === c); const n = UNIS[c] || [c, '']; const m = P?.M[c]; const progs = (P?.U[c] || []).map((i) => P.P[i]);
    const t = g.tuition?.[c];
    const d = document.createElement('div'); d.className = 'sp-udetail'; d.dataset.u = c;
    d.innerHTML = `<div class="sp-ud-head">${art('house', { shape: 'square', c1, c2, size: 48 })}<div><h3>${esc(n[0])}</h3><small>${esc(n[1] || m?.[0] || '')} · ЖОО ${c}</small></div><button class="sp-x" aria-label="${w('close')}">×</button></div>
      <div class="sp-ud-grid">
        <div class="sp-ud-box"><small>${w('gCount')}, 2026</small><b>${num(u[1])}</b></div>
        <div class="sp-ud-box"><small>${w('gGen')}</small><b>${num(u[2])}</b></div>
        <div class="sp-ud-box"><small>${w('gRural')}</small><b>${num(u[3])}</b></div>
        <div class="sp-ud-box wide"><small>${w('tuition')}</small><b class="${t ? '' : 'muted'}">${t ? esc(T(t[0])) : w('noTuition')}</b>${t ? `<em class="sp-src2">${w('src')}: ${srcLink(t[1])}</em>` : ''}</div>
      </div>
      ${m ? `<div class="sp-ud-tags"><span class="${m[1] ? 'y' : 'n'}">${icon('house', 14)} ${w('dorm')}: ${m[1] ? w('yes') : w('no')}</span><span class="${m[2] ? 'y' : 'n'}">${icon('shield', 14)} ${w('mil')}: ${m[2] ? w('yes') : w('no')}</span>${m[3] ? `<a href="https://${esc(m[3])}" target="_blank" rel="noopener">${icon('globe', 14)} ${esc(m[3])}</a>` : ''}</div>` : ''}
      <h4>${icon('compass', 18)} ${w('dirs')}</h4>${progs.length ? `<p class="sp-dlead">${w('dirsLead')}</p><div class="sp-dirs">${progs.map((p) => { const subj = subjectsFor(p[1], g.code) || [];
        return `<div class="sp-dir"><code>${p[0]}</code><b>${esc(L === 1 ? p[2] : p[1])}</b>${subj.length ? `<div class="sp-dsub">${subj.map((x) => `<span>${esc(T(x))}</span>`).join('')}</div>` : ''}</div>`; }).join('')}</div>` : `<p class="muted">${w('noProg')}</p>`}`;
    const cards = [...box.querySelectorAll('.sp-uni')]; const top0 = b.offsetTop; let after = b;
    for (const x of cards) if (x.offsetTop === top0) after = x;
    after.after(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
