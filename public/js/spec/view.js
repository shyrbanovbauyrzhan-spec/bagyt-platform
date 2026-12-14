import { getLang } from '../i18n.js?v=34';
import { art, icon } from '../art.js?v=34';
import { GROUPS, PAIRS, UNIS, SALARY, SRC, QUOTA } from './data.js?v=34';
import { PROGRAMS } from './programs.js?v=34';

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
  const heroSal = g.salaryKind === 'edu' ? ladder[0] : ladder[ladder.length - 1];
  const top = Math.max(...ladder.map((s) => s[1]));
  const used = new Set(['grants']);
  const medal = (gl, size = 46) => art(gl, { shape: 'circle', c1, c2, size });

  const hero = `<section class="sp-hero2">
    <div class="sp-hero-art">${art(g.glyph, { shape: 'hex', c1: 'rgba(255,255,255,.28)', c2: 'rgba(255,255,255,.08)', size: 128, ring: true })}</div>
    <div class="sp-hero-txt"><span class="sp-chip">${g.code} · ${esc(T(PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1><p>${esc(T(g.tag))}</p></div>
    <div class="sp-hero-kpi">
      <div><small>${w('gCount')}, ${last[0]}</small><b>${num(last[1])}</b>${prev ? arrow(last[1] - prev[1]) : ''}</div>
      <div><small>${w('gGen')}</small><b>${num(last[2])}</b>${prev && prev[2] != null && last[2] != null ? arrow(last[2] - prev[2], true) : ''}</div>
      <div><small>${esc(T(heroSal[0]))}</small><b>${num(heroSal[1])} ₸</b></div>
    </div></section>`;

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

  const maxG = Math.max(...yrs.map((y) => y[1]));
  const grants = `<section class="sp-sec" id="s5"><h2>${icon('medal', 22)} ${w('grants')}</h2><p class="sp-lead">${w('grantLead')}</p>
    ${g.newGroup ? `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(g.newGroup))}</p>` : ''}
    <div class="sp-years">${yrs.map((y, i) => { const p = yrs[i - 1]; return `<div class="sp-year ${i === yrs.length - 1 ? 'now' : ''}">
      <div class="sp-yh">${y[0]}</div>
      <div class="sp-ybar"><i style="height:${Math.max(10, Math.round((y[1] / maxG) * 100))}%"></i></div>
      <div class="sp-yrow"><small>${w('gCount')}</small><b>${num(y[1])}</b>${p ? arrow(y[1] - p[1]) : ''}</div>
      <div class="sp-yrow"><small>${w('gGen')}</small><b>${num(y[2])}</b>${p && p[2] != null && y[2] != null ? arrow(y[2] - p[2], true) : ''}</div>
      <div class="sp-yrow"><small>${w('gRural')}</small><b>${num(y[3])}</b>${p && p[3] != null && y[3] != null ? arrow(y[3] - p[3], true) : ''}</div></div>`; }).join('')}</div>
    <p class="sp-note">${w('scoreNote')} ${w('src')}: ${srcLink('grants')}</p></section>`;

  const qKeys = Object.keys(g.quotas);
  if (qKeys.length) { used.add('eduser'); used.add('official'); }
  const qYears = [2024, 2025, 2026];
  const quotas = `<section class="sp-sec" id="s6"><h2>${icon('key', 22)} ${w('quotas')}</h2><p class="sp-lead">${w('quotaLead')}</p>
    <div class="sp-acc">${qKeys.map((k) => { const q = g.quotas[k];
      return `<details class="sp-q"><summary><span class="sp-qn">${esc(T(QUOTA[k][0]))}</span><span class="sp-qs">${qYears.filter((y) => q[y]).map((y) => `<em>${y}: ${num(q[y][0])}</em>`).join('') || `<em>${w('qNone')}</em>`}</span><i class="sp-qi">+</i></summary>
        <p>${esc(T(QUOTA[k][1]))}</p>
        <div class="sp-qgrid">${qYears.map((y) => { const v = q[y]; return `<div><b>${y}</b>${v === undefined ? `<span class="muted">${w('qNoData')}</span>` : v === null ? `<span class="muted">${w('qNone')}</span>` : `<span><strong>${num(v[0])}</strong> ${w('qGrants')}</span><span>${v[1] != null ? `${w('qMin')}: <strong>${v[1]}</strong>` : `<span class="muted">${w('qNoScore')}</span>`}</span>`}</div>`; }).join('')}</div></details>`; }).join('')}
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
      <h4>${w('programs')}</h4>${progs.length ? `<ul class="sp-progs">${progs.map((p) => `<li><code>${p[0]}</code> ${esc(L === 1 ? p[2] : p[1])}</li>`).join('')}</ul>` : `<p class="muted">${w('noProg')}</p>`}`;
    const cards = [...box.querySelectorAll('.sp-uni')]; const top0 = b.offsetTop; let after = b;
    for (const x of cards) if (x.offsetTop === top0) after = x;
    after.after(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
