import { getLang } from '../i18n.js?v=33';
import { GROUPS, PAIRS, UNIS, SALARY, SRC } from './data.js?v=33';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const li = () => ({ kk: 0, ru: 1, en: 2 }[getLang()] ?? 0);
const T = (a) => (Array.isArray(a) ? (a[li()] ?? a[0]) : a);
const num = (n) => (n == null ? '—' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' '));

const W = {
  title: ['Мамандықтар', 'Специальности', 'Specialties'],
  lead: ['Білім беру бағдарламаларының топтары (B-код). Әр топта: кім боласың, қайда жұмыс істейсің, айлық, сұраныс және грант деректері.', 'Группы образовательных программ (B-код). В каждой: кем станешь, где работать, зарплата, спрос и данные по грантам.', 'Groups of educational programmes (B-code). Each shows who you become, where you work, salary, demand and grant data.'],
  groups: ['топ', 'групп', 'groups'], soon: ['Бұл жұп бойынша топтар тексеріліп, жақында қосылады.', 'Группы по этой паре проверяются и скоро появятся.', 'Groups for this pair are being verified and will be added soon.'],
  grants26: ['грант, 2026', 'грантов, 2026', 'grants, 2026'], minScore: ['ең төмен балл (жалпы конкурс)', 'мин. балл (общий конкурс)', 'min score (general)'],
  back: ['← Мамандықтар', '← Специальности', '← Specialties'],
  who: ['Бітіргенде кім боласың?', 'Кем ты станешь?', 'Who will you become?'], where: ['Қайда', 'Где', 'Where'],
  does: ['Не істейді', 'Что делает', 'What they do'], dont: ['Не істемейді', 'Чего не делает', 'What they don’t do'],
  skills: ['Қандай қасиет керек?', 'Какие качества нужны?', 'What skills matter?'],
  salary: ['Айлық', 'Зарплата', 'Salary'],
  salNote: ['Саладағы орташа айлық атаулы жалақы (салық ұсталғанға дейін). Жаңа бастаған маман әдетте бұдан аз алады, тәжірибелісі көп алады.', 'Средняя начисленная зарплата в отрасли (до вычета налогов). Новичок обычно получает меньше, опытный — больше.', 'Average gross wage in the sector. Juniors usually earn less, experienced staff more.'],
  vsAvg: ['ел орташасынан', 'от средней по стране', 'of national average'],
  demand: ['Болашақта сұраныс', 'Спрос в будущем', 'Future demand'],
  dem: { up: ['Өсіп келеді', 'Растёт', 'Growing'], stable: ['Тұрақты', 'Стабильный', 'Stable'], down: ['Төмендеп барады', 'Снижается', 'Declining'] },
  demNote: ['Бұл — біздің бағамыз, кепілдік емес.', 'Это наша оценка, не гарантия.', 'This is our assessment, not a guarantee.'],
  grantsH: ['Грант және өту балы', 'Гранты и проходной балл', 'Grants and passing scores'],
  year: ['Жыл', 'Год', 'Year'], total: ['Грант саны', 'Грантов', 'Grants'], gen: ['Жалпы конкурс, мин. балл', 'Общий конкурс, мин. балл', 'General, min score'], rural: ['Ауыл квотасы, мин. балл', 'Сельская квота, мин. балл', 'Rural quota, min score'],
  byUni: ['Университеттер бойынша, 2026', 'По вузам, 2026', 'By university, 2026'], uni: ['Университет', 'Вуз', 'University'],
  scoreNote: ['Ең төмен балл — ресми тізімдегі күндізгі оқуға грант алғандардың ішіндегі ең төменгі балл. Бұл ресми шекті балл емес, жыл сайын өзгереді. «—» — дерек жоқ немесе топ тым шағын.', 'Мин. балл — наименьший балл среди получивших грант на очное обучение по официальному списку. Это не официальный порог, он меняется каждый год. «—» — нет данных или группа слишком мала.', 'Min score is the lowest score among full-time grant holders on the official list. It is not an official cut-off and changes every year. “—” means no data or a very small group.'],
  showAll: ['Барлығын көрсету', 'Показать все', 'Show all'], source: ['Дерек көзі', 'Источник', 'Source'], updated: ['жаңартылды', 'обновлено', 'updated'],
  grow: ['▲', '▲', '▲'], search: ['Мамандық не код іздеу', 'Поиск по названию или коду', 'Search by name or code'],
};
const w = (k) => T(W[k]);

export function specList(app, pair) {
  const keys = Object.keys(PAIRS);
  let cur = pair && PAIRS[pair] ? pair : keys[0];
  const draw = () => {
    const q = (app.querySelector('#spQ')?.value || '').trim().toLowerCase();
    const list = GROUPS.filter((g) => (q ? (g.code + ' ' + g.name.join(' ')).toLowerCase().includes(q) : g.pair === cur));
    app.querySelector('#spTabs').innerHTML = keys.map((k) => {
      const n = GROUPS.filter((g) => g.pair === k).length;
      return `<button class="sp-tab ${k === cur && !q ? 'on' : ''}" data-p="${k}"><b>${esc(T(PAIRS[k]))}</b><small>${n} ${w('groups')}</small></button>`;
    }).join('');
    app.querySelector('#spList').innerHTML = list.length ? list.map((g) => {
      const last = g.grants[g.grants.length - 1], prev = g.grants[g.grants.length - 2];
      const d = prev ? last[1] - prev[1] : null;
      return `<a class="sp-card surface" href="#/specialties/${g.code}">
        <span class="sp-code">${g.code}</span><h3>${esc(T(g.name))}</h3>
        <div class="sp-nums"><div><b>${num(last[1])}</b><small>${w('grants26').replace('2026', last[0])}</small>${d != null ? `<i class="${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '▲ +' : '▼ '}${num(d)}</i>` : ''}</div>
        <div><b>${num(last[2])}</b><small>${w('minScore')}</small></div></div></a>`;
    }).join('') : `<section class="surface pad"><p class="muted">${w('soon')}</p></section>`;
  };
  app.innerHTML = `<div class="page-head"><h1>${w('title')}</h1></div><p class="muted sp-lead">${w('lead')}</p>
    <input id="spQ" class="sp-search" placeholder="${esc(w('search'))}"><div id="spTabs" class="sp-tabs"></div><div id="spList" class="sp-grid"></div>`;
  app.querySelector('#spTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; cur = b.dataset.p; app.querySelector('#spQ').value = ''; draw(); });
  app.querySelector('#spQ').addEventListener('input', draw);
  draw();
}

export function specPage(app, code) {
  const g = GROUPS.find((x) => x.code === code);
  if (!g) { location.hash = '#/specialties'; return; }
  const L = li();
  const last = g.grants[g.grants.length - 1];
  const sal = SALARY[g.sal], avg = SALARY.avg[0];
  const ratio = (sal[0] / avg).toFixed(1).replace('.', ',');
  const uniRows = (all) => (all ? g.uni : g.uni.slice(0, 10)).map((u) => `<tr><td><span class="sp-uc">${u[0]}</span>${esc(UNIS[u[0]] || u[0])}</td><td>${num(u[1])}</td><td>${num(u[2])}</td><td>${num(u[3])}</td></tr>`).join('');
  app.innerHTML = `<a class="sp-back" href="#/specialties/${({ MI: "math-informatics", MF: "physics-math" })[g.pair] || ""}">${w('back')}</a>
  <section class="sp-hero surface pad"><span class="sp-code">${g.code} · ${esc(T(PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1>
    <div class="sp-kpi"><div><b>${num(last[1])}</b><small>${w('grants26').replace('2026', last[0])}</small></div><div><b>${num(last[2])}</b><small>${w('minScore')}</small></div><div><b>${num(sal[0])} ₸</b><small>${esc(T(sal.slice(1)))}</small></div></div>
    ${g.about[L].map((p) => `<p>${esc(p)}</p>`).join('')}</section>
  <section class="surface pad"><h2>${w('who')}</h2><div class="sp-roles">${g.roles.map((r) => `<div class="sp-role"><h3>${esc(T(r[0]))}</h3><p>${esc(T(r[1]))}</p><small><b>${w('where')}:</b> ${esc(T(r[2]))}</small></div>`).join('')}</div></section>
  <section class="surface pad sp-two"><div><h2>${w('does')}</h2><ul class="sp-ok">${g.does[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><h2>${w('dont')}</h2><ul class="sp-no">${g.dont[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
  <section class="surface pad"><h2>${w('skills')}</h2><div class="sp-skills">${g.skills.map((s) => `<div><b>${esc(T(s[0]))}</b><span>${esc(T(s[1]))}</span></div>`).join('')}</div></section>
  <section class="surface pad sp-two"><div><h2>${w('salary')}</h2><div class="sp-big">${num(sal[0])} ₸</div>
      <p class="muted">${esc(T(sal.slice(1)))} · ≈${ratio}× ${w('vsAvg')} (${num(avg)} ₸)</p><p class="sp-note">${w('salNote')}</p>
      <p class="sp-src">${w('source')}: <a href="${SRC.salary.url}" target="_blank" rel="noopener">${esc(SRC.salary.name)}</a></p></div>
    <div><h2>${w('demand')}</h2><div class="sp-dem ${g.demand}">${T(W.dem[g.demand])}</div><p>${esc(T(g.demandText))}</p><p class="sp-note">${w('demNote')}</p></div></section>
  <section class="surface pad"><h2>${w('grantsH')}</h2>
    <div class="sp-tw"><table class="sp-t"><thead><tr><th>${w('year')}</th><th>${w('total')}</th><th>${w('gen')}</th><th>${w('rural')}</th></tr></thead>
      <tbody>${g.grants.slice().reverse().map((y) => `<tr><td>${y[0]}</td><td>${num(y[1])}</td><td>${num(y[2])}</td><td>${num(y[3])}</td></tr>`).join('')}</tbody></table></div>
    <h3>${w('byUni')}</h3>
    <div class="sp-tw"><table class="sp-t sp-tu"><thead><tr><th>${w('uni')}</th><th>${w('total')}</th><th>${w('gen')}</th><th>${w('rural')}</th></tr></thead><tbody id="spUni">${uniRows(false)}</tbody></table></div>
    ${g.uni.length > 10 ? `<button class="btn ghost" id="spAll">${w('showAll')} (${g.uni.length})</button>` : ''}
    <p class="sp-note">${w('scoreNote')}</p>
    <p class="sp-src">${w('source')}: <a href="${SRC.grants.url}${g.code.toLowerCase()}/" target="_blank" rel="noopener">${esc(SRC.grants.name)}</a>, ${w('updated')} ${SRC.grants.date}</p></section>`;
  app.querySelector('#spAll')?.addEventListener('click', (e) => { app.querySelector('#spUni').innerHTML = uniRows(true); e.target.remove(); });
}
