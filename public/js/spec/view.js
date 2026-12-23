import { pageSession } from '../startup.js?v=46';
import directory from './directory43.js'
import { bindGallery } from './role-gallery.js';
import { profileSections } from './profile-page.js';
import {fees,arts} from './fees43.js?v=45'
import {admissions, eduserLink} from './admit60.js?v=67'
import {focus,matchUni} from './focus43.js?v=45'
import {added,pairs,institutes} from './more.js?v=41';
import {extended,hfPair,fallbackNames} from './extended.js?v=40';
import { getLang } from '../i18n.js?v=39';
import { art, icon } from '../art.js?v=39';
import { GROUPS as G1, PAIRS, UNIS as U1, SALARY as S1, SRC, subjectsFor } from './data.js?v=39';
import { GROUPS2, SALARY2, UNIS2, PHOTOS } from './data2.js?v=39';
import { PROGRAMS2 } from './programs2.js?v=39';
import { PROGRAMS as P1 } from './programs.js?v=39';
SRC.sectorQ2=['stat.gov.kz · 2026 Q2','https://stat.gov.kz/ru/industries/labor-and-income/stat-wags/publications/514625/'];
const GROUPS = [...G1, ...GROUPS2, ...extended,...added];
Object.entries(arts).forEach(([k,v])=>Object.assign(directory[k]??={},v))
directory.B081={'002':[['6B07380','Жерге орналастыру']]}
directory.B097={cpa:[['6B12302','Өрт қауіпсіздігі']]}
const UNIS = {kaznui:['Күләш Байсейітова атындағы Қазақ ұлттық өнер университеті','Астана'],kurm:['Құрманғазы атындағы Қазақ ұлттық консерватория','Алматы'],kaznai:['Т. Жүргенов атындағы Қазақ ұлттық өнер академиясы','Алматы'],cpa:['Азаматтық қорғау академиясы','Көкшетау'], ...institutes,...fallbackNames, ...U1, ...UNIS2 };
const SALARY = { ...S1, ...SALARY2 };
const PROGRAMS = { ...P1, ...PROGRAMS2 };
export const specPhoto = (code) => PHOTOS[code] || null;
export const specGroups = () => GROUPS;
export const specUniversityNames = () => UNIS;

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const li = () => ({ kk: 0, ru: 1, en: 2 }[getLang()] ?? 0);
const T = (a) => (Array.isArray(a) ? (a[li()] ?? a[0]) : a);
const num = (n) => (n == null || !Number.isFinite(+n) ? '—' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' '));

const REGIONS_KK = { 'г. Алматы': 'Алматы қ.', 'г. Астана': 'Астана қ.', 'г. Шымкент': 'Шымкент қ.', 'Карагандинская обл.': 'Қарағанды обл.', 'Абайская обл.': 'Абай обл.', 'Костанайская обл.': 'Қостанай обл.', 'Акмолинская обл.': 'Ақмола обл.', 'ЗКО': 'БҚО', 'Жамбылская обл.': 'Жамбыл обл.', 'Алматинская обл.': 'Алматы обл.', 'Кызылординская обл.': 'Қызылорда обл.', 'Актюбинская обл.': 'Ақтөбе обл.', 'Павлодарская обл.': 'Павлодар обл.', 'Мангистауская обл.': 'Маңғыстау обл.', 'Атырауская обл.': 'Атырау обл.', 'ВКО': 'ШҚО', 'Жетысуская обл.': 'Жетісу обл.', 'Туркестанская обл.': 'Түркістан обл.', 'СКО': 'СҚО', 'Улытауская обл.': 'Ұлытау обл.' };
const REGIONS_RU = Object.fromEntries(Object.entries(REGIONS_KK).map(([ru, kk]) => [kk, ru]));

const W = {
  back: ['← Мамандықтар', '← Специальности', '← Specialties'],
  nav: [['Мамандық', 'Специальность', 'About'], ['Кім боласың', 'Кем станешь', 'Careers'], ['Не істейді', 'Что делает', 'Work'], ['Не үйренесің', 'Чему учат', 'What you study'], ['Айлық және жұмыс', 'Зарплата и вакансии', 'Pay and jobs'], ['Грант', 'Гранты', 'Grants'], ['Квоталар', 'Квоты', 'Quotas'], ['Университеттер', 'Вузы', 'Universities']],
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
  unis: ['Университеттер', 'Университеты', 'Universities'], uniLead: ['2026 жылы осы мамандыққа ең көп грант алған университеттен бастап. Карточканы бас — бағдарламалар, ақылы бөлім бағасы, жатақхана.', 'Начиная с вуза, получившего больше всего грантов в 2026 году. Нажми на карточку — программы, стоимость, общежитие.', 'Sorted by 2026 grants. Tap a card for programmes, tuition and dormitory.'],
  showAll: ['Барлық университетті көрсету', 'Показать все вузы', 'Show all universities'],
  programs: ['Білім беру бағдарламалары', 'Образовательные программы', 'Educational programmes'], noProg: ['Бағдарламалар тізімі әзірге жоқ', 'Список программ пока недоступен', 'Programme list not available yet'],
  tuition: ['Ақылы бөлім, 2026–2027', 'Платное отделение, 2026–2027', 'Paid tuition, 2026–2027'], noTuition: ['Ресми баға әлі табылмады — университет сайтынан нақтыла', 'Официальная цена пока не найдена — уточни на сайте вуза', 'Official price not found yet — check the university website'],
  dorm: ['Жатақхана', 'Общежитие', 'Dormitory'], mil: ['Әскери кафедра', 'Военная кафедра', 'Military department'], yes: ['бар', 'есть', 'yes'], no: ['жоқ', 'нет', 'no'],
  dirs: ['Осы университетте тереңдетіп оқытатын бағыттар', 'Направления, которые вуз изучает углублённо', 'Directions taught in depth here'],
  dirsLead: ['Әр бағыт — 6B кодымен берілген білім беру бағдарламасы. Астында — сол бағытта әдетте оқытылатын негізгі пәндер (университетке қарай аздап өзгеруі мүмкін).', 'Каждое направление — образовательная программа с кодом 6B. Ниже — основные предметы, которые обычно изучают (в разных вузах может немного отличаться).', 'Each direction is a 6B programme. Below are subjects usually studied (may differ slightly by university).'],
  region: ['Өңір / қала', 'Регион / город', 'Region / city'], allReg: ['Барлық өңір', 'Все регионы', 'All regions'], nothing: ['Бұл өңірде осы мамандыққа грант бөлінген университет жоқ', 'В этом регионе нет вузов с грантами по этой специальности', 'No universities with grants here'],
  photo: ['Фото', 'Фото', 'Photo'],
  sources: ['Дереккөздер', 'Источники', 'Sources'], src: ['Дереккөз', 'Источник', 'Source'], close: ['Жабу', 'Закрыть', 'Close'], rural: ['ауыл', 'село', 'rural'],
};
const w = (k) => T(W[k]);
const srcLink = (k) => { const s = SRC[k]; return s ? (s[1] ? `<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])) : ''; };

const programExamples=g=>`<h3 class="sp-h3">${T(['Оқу бағдарламаларының мысалдары','Примеры образовательных программ','Programme examples'])}</h3><div class="sp-dirs">${g.examples.map(x=>`<div class="sp-dir" style="overflow-wrap:anywhere"><code>${esc(x.slice(0,7))}</code><span>${esc(x.slice(8))}</span></div>`).join('')}</div><p class="sp-note"><a href="${g.source}" target="_blank" rel="noopener">${new URL(g.source).hostname} ↗</a></p>`;

export async function specPage(app, code, evidence = null, profile = null, maxima = {}, counts = {}) {
  const g = GROUPS.find((x) => x.code === code);
  if (!g) { location.hash = '#/specialties'; return; }
  const L = li();
  const [c1, c2] = g.color;
  const ladder = g.ladder || SALARY[g.salaryKind];
  const top = Math.max(...ladder.map((s) => s[1]));
  const used = new Set();

  // English has no profile text yet, so it keeps the earlier page
  const route = location.hash;
  const { gallery, about, roles, work, skills, references, tagline } = profile
    ? profileSections(profile, T, w, esc)
    : (await import('./guide43.js?v=67')).guide(g, GROUPS, L, T, w, esc, null);
  if (route !== location.hash) return;
  const hero = `<style>
.sp-page .sp-unis{grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
.sp-page .sp-dirs{grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr))}
.sp-page :is(.sp-uni,.sp-udetail,.sp-ud-head>div,.sp-ud-tags,.sp-un,.sp-dir){min-width:0;overflow-wrap:anywhere}
.sp-page .sp-uni{grid-template-columns:auto minmax(0,1fr)}
.sp-page .sp-score-scroll{overflow-x:auto}
.sp-page .sp-score-scroll table{width:100%;border-collapse:collapse;font-size:.875rem}
.sp-page .sp-score-scroll :is(th,td){padding:8px;border-bottom:1px solid #d8e4ef}
.sp-page .sp-score-scroll th{text-align:start}
.sp-page .sp-quota{border:1px solid #d8e4ef;border-radius:12px;margin:12px 0;padding:12px}
.sp-page .sp-quota summary{cursor:pointer;font-weight:700}
.sp-page .sp-hero2::before{right:0;transform:translateX(26%)}
@media(max-width:620px){
body main:has(.sp-page){margin-left:0!important;width:100%;box-sizing:border-box}
.sp-page .sp-sec{padding-inline:14px}
.sp-page .sp-udetail{padding:12px}
.sp-page .sp-ust{flex-wrap:wrap;gap:5px}
.sp-page .sp-ud-head{align-items:flex-start;gap:8px}
.sp-page .sp-ud-head h3{font-size:16px}
.sp-page .sp-ud-head>svg{display:none}
.sp-page .sp-un small{white-space:normal}
}</style><section class="sp-hero2">
    <div class="sp-hero-txt"><span class="sp-chip">${g.code} · ${esc(T(g.path ? pairs[g.paths.find(x=>x===pageSession.getItem("bagytPair"))||g.path] : g.pair==='HF'?hfPair:PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1><p>${tagline ? esc(tagline) : g.code==='B056'?T(['Қозғалыс, күш және беріктік','Движение, силы и прочность','Motion, forces and strength']):g.path?esc(T(g.roles[0][1])):esc(T(g.tag))}</p></div>
    ${gallery}</section>`;
  const nav = `<nav class="sp-nav">${[0, 2, 1, 3, 5, 7, 4].map(i => `<a href="#" data-go="s${i}">${esc(T(W.nav[i]))}</a>`).join('')}</nav>`;

  const subjectLabel = g.path ? g.paths.map(path => T(pairs[path])).join(' / ') : T(g.pair === 'HF' ? hfPair : PAIRS[g.pair]);
  const sourceList = references.map(([label, href]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a></li>`);
  let eduNote = '';
  if (g.salaryKind === 'edu') { used.add(SALARY.eduNote[1]); eduNote = `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(SALARY.eduNote[0]))}</p>`; }
  const salary = `<section class="sp-sec" id="s4"><h2>${icon('coin', 22)} ${w('salary')}</h2><p class="sp-lead">${g.source ? T(['Саланың орташа айлығы. Жаңа маманның бастапқы жалақысы бөлек болуы мүмкін.','Средняя по отрасли. Стартовый оклад может отличаться.','Industry averages. Starting pay can differ.']) : w('salLead')}</p>
    <div class="sp-ladder">${ladder.map((s) => { used.add(s[2]); return `<div class="sp-step"><div class="sp-step-h"><span>${esc(T(s[0]))}</span><b>${num(s[1])} ${w('perMonth')}</b></div>
      <div class="sp-bar"><i style="width:${Math.max(8, Math.round((s[1] / top) * 100))}%"></i></div><small>${esc(T(s[3]))} · ${srcLink(s[2])}</small></div>`; }).join('')}</div>
    ${eduNote}
    <p class="sp-note">${T(['Бос орын іздегенде жоғарыдағы лауазым атауымен қарап, қала, ауысым, тәжірибе және жұмыс беруші ұсынған айлықты салыстыр.', 'Ищи по названиям должностей выше и сравнивай город, график, опыт и зарплату, указанную работодателем.', 'Search for the roles above and compare location, schedules, experience requirements, and advertised pay.'])} <a href="${L === 0 ? 'https://enbek.kz/kk' : 'https://enbek.kz/ru/search/vacancy'}" target="_blank" rel="noopener">Enbek.kz</a></p>
    <div class="sp-demand ${g.demand}"><div><small>${g.source?T(['Нені ескеру керек?','Что учитывать?','What to consider']):w('demand')}</small><b>${g.source?'':T(W.dem[g.demand])}</b></div><p>${esc(T(g.demandText))}</p></div></section>`;

  const grants = admissions(evidence, T, esc, subjectLabel, g.code, maxima, counts)
  const feeName=T(['Оқу ақысы','Стоимость обучения','Tuition'])
  const feeLink=(t,c)=>{
    const year=t[3]||2026
    const term=(['162','182'].includes(c)?' · 4 '+T(['жыл','года','years']):'')
    return '<a href="'+esc(t[1])+'" rel="noopener" target="_blank">'+num(t[2][g.code])+' ₸ ↗</a><br><small>'+year+'–'+(year+1)+' · '+T(['1-курс, бір жылға','1 курс, за год','Year 1, annual'])+term+'</small>'
  }
  const P = g.programList || PROGRAMS[g.code];
  const verifiedUniversities = evidence?.universities || {};
  const sourceUniversities = Object.keys(verifiedUniversities);
  const unis = sourceUniversities.length ? sourceUniversities.map(id => [id]) : g.uni.slice();
  const universityName = id => UNIS[id] || [verifiedUniversities[id]?.[0] || fees[id]?.[0] || id, ''];
  if (!sourceUniversities.length) for(const [id,f] of Object.entries(fees))if(f[2][g.code]&&!unis.some(x=>x[0]===id))unis.push([id,null,null,null])
  if (!sourceUniversities.length) for(const id of Object.keys(directory[g.code]||{}))if(UNIS[id]&&!unis.some(x=>x[0]===id))unis.push([id,null,null,null])
  unis.sort((a, b) => universityName(a[0])[0].localeCompare(universityName(b[0])[0], getLang()));
  const card = (u, i) => { const n = universityName(u[0]); const city = n[1] || regionName(P?.M[u[0]]?.[0] || verifiedUniversities[u[0]]?.[1] || '');
    return `<button class="sp-uni" data-u="${u[0]}"><span class="sp-rank">${i + 1}</span>
      <span class="sp-un"><b>${esc(n[0])}</b><small>${icon('map', 12)} ${esc(city)}${city ? ' · ' : ''}${/^\d+$/.test(u[0])?T(['ЖОО ','Вуз ','University '])+u[0]:g.code}${fees[u[0]]?.[2][g.code]?' · '+feeName+' '+(fees[u[0]][3]||2026):''}</small></span>
</button>`; };
  const C2R = { 'Алматы': 'Алматы қ.', 'Астана': 'Астана қ.', 'Шымкент': 'Шымкент қ.', 'Петропавл': 'СҚО', 'Өскемен': 'ШҚО', 'Семей': 'Абай обл.', 'Орал': 'БҚО', 'Ақтөбе': 'Ақтөбе обл.', 'Атырау': 'Атырау обл.', 'Ақтау': 'Маңғыстау обл.', 'Қарағанды': 'Қарағанды обл.', 'Теміртау': 'Қарағанды обл.', 'Қостанай': 'Қостанай обл.', 'Рудный': 'Қостанай обл.', 'Арқалық': 'Қостанай обл.', 'Павлодар': 'Павлодар обл.', 'Екібастұз': 'Павлодар обл.', 'Көкшетау': 'Ақмола обл.', 'Тараз': 'Жамбыл обл.', 'Түркістан': 'Түркістан обл.', 'Қызылорда': 'Қызылорда обл.', 'Талдықорған': 'Жетісу обл.', 'Жезқазған': 'Ұлытау обл.', 'Қаскелең': 'Алматы обл.' };
  const regionName = name => (L === 0 ? REGIONS_KK[name] : L === 1 && REGIONS_RU[name]) || name;
  const regOf = (c) => { const city = (UNIS[c] || [])[1] || ''; return regionName(C2R[city] || verifiedUniversities[c]?.[1] || (P?.M[c]?.[0] || '').trim() || city || '—'); };
  const regs = [...new Set(unis.map((u) => regOf(u[0])))].sort((a, b) => unis.filter((u) => regOf(u[0]) === b).length - unis.filter((u) => regOf(u[0]) === a).length);
  const unisHtml = g.path&&!unis.length ? `<section class="sp-sec" id="s7"><h2>${w("unis")}</h2>${programExamples(g)}</section>` : `<section class="sp-sec" id="s7"><h2>${icon('house', 22)} ${w('unis')}</h2><p class="sp-lead">${T(['Университет атауын басып, бағдарламалар мен оқу ақысын салыстыр.','Выбери вуз для просмотра программ и цен.','Select a university for programmes and tuition.'])}</p>${g.path&&g.examples.length?'<details><summary>'+w('dirs')+'</summary>'+programExamples(g)+'</details>':''}
    <div class="sp-regs"><span class="sp-reglbl">${icon('map', 15)} ${w('region')}:</span><button class="sp-reg on" data-r="">${w('allReg')}</button>${regs.map((r) => `<button class="sp-reg" data-r="${esc(r)}">${esc(r)} <small>${unis.filter((u) => regOf(u[0]) === r).length}</small></button>`).join('')}</div>
    <div class="sp-unis" id="spUnis">${unis.slice(0, 12).map(card).join('')}</div>
    ${sourceUniversities.length ? `<p><a href="${eduserLink(evidence)}" target="_blank" rel="noopener">${T(['ЖОО тізімінің дереккөзі · EdUser', 'Источник списка вузов · EdUser', 'University list source · EdUser'])} ↗</a></p>` : ''}
    ${unis.length > 12 ? `<button class="sp-more" id="spMore">${w('showAll')} (${unis.length})</button>` : ''}</section>`;


  const sources = `<details class="sp-sources"><summary>${w('sources')}</summary><ul>${sourceList.join('')}${[...used].filter((k) => SRC[k]).map((k) => `<li>${srcLink(k)}</li>`).join('')}</ul></details>`;

  app.innerHTML = `<div class="sp-page" style="--c1:${c1};--c2:${c2}"><a class="sp-back" href="#/specialties/${pageSession.getItem('bagytPair') === 'services' ? 'services' : g.paths?.find(x=>x===pageSession.getItem('bagytPair')) || g.path || ({ HF:'history-foreign', MI: 'math-informatics', MF: 'physics-math', BG: 'biology-geography' })[g.pair] || ''}">${w('back')}</a>
    ${hero}${nav}${about}${work}${roles}${skills}${grants}${unisHtml}${salary}${sources}</div>`;

  bindGallery(app);
  app.querySelector('.sp-nav').addEventListener('click', (e) => { const a = e.target.closest('[data-go]'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const box = app.querySelector('#spUnis');
  app.querySelector('#spMore')?.addEventListener('click', (e) => { box.innerHTML = unis.map(card).join(''); e.target.remove(); });
  app.querySelector('.sp-regs')?.addEventListener('click', (e) => { const b = e.target.closest('.sp-reg'); if (!b) return;
    app.querySelectorAll('.sp-reg').forEach((x) => x.classList.toggle('on', x === b)); const r = b.dataset.r;
    const list = r ? unis.filter((u) => regOf(u[0]) === r) : (app.querySelector('#spMore') ? unis.slice(0, 12) : unis);
    box.innerHTML = list.length ? list.map((u) => card(u, unis.indexOf(u))).join('') : `<p class="muted">${w('nothing')}</p>`;
    const more = app.querySelector('#spMore'); if (more) more.style.display = r ? 'none' : ''; });
  box?.addEventListener('click', (e) => {
    if (e.target.closest('.sp-x')) { box.querySelector('.sp-udetail')?.remove(); box.querySelectorAll('.sp-uni.on').forEach((x) => x.classList.remove('on')); return; }
    const b = e.target.closest('.sp-uni'); if (!b) return;
    const open = box.querySelector('.sp-udetail'); const was = open?.dataset.u;
    open?.remove(); box.querySelectorAll('.sp-uni.on').forEach((x) => x.classList.remove('on'));
    if (was === b.dataset.u) return;
    b.classList.add('on');
    const c = b.dataset.u;
    const n = universityName(c);
    const m = P?.M[c];
    const record = verifiedUniversities[c];
    const sourcePrograms = evidence?.programs[c] || [];
    const progs = (P?.U[c] || []).map(i => P.P[i]);
    for(const [key,label] of directory[g.code]?.[c]||[])if(!progs.some(x=>x[0]===key))progs.push([key,label,label,label])
    if(g.path&&!progs.length){
      const patterns=matchUni;
      if(patterns[c])for(const line of g.examples.filter(x=>patterns[c].test(x))){
       const label=line.slice(8).split(/ (?=(?:Казахский|Казахстанско|Карагандинский|Евразийский|Жетысуский|Западно|Алматинский|Университет|Торайгыров|Международный|Медицинский университет|Южно-Казахстанск|Северо-Казахстанский|Восточно-Казахстанский|Академия гражданской|Astana IT|Esil University))/)[0];progs.push([line.slice(0,7),label,label,label]);
      }
    }
    const t = fees[c]?.[2][g.code]?fees[c]:null
    const legacy=g.tuition?.[c]
    const price=t?feeLink(t,c):legacy?esc(T(legacy[0]))+'<br><small>2026–2027 · '+srcLink(legacy[1])+'</small>':w('noTuition')

    const officialSite = record?.[2] || (m?.[3] ? 'https://' + m[3] : '');
    const tags = [
      [w('dorm'), record?.[3] ?? m?.[1], 'house'],
      [w('mil'), record?.[4] ?? m?.[2], 'shield'],
    ];
    const programmeCards = sourcePrograms.length ? `<p class="sp-dlead">${T(['EdUser осы ЖОО-мен байланыстырған бағдарламалар. Қабылдау жоспары мен оқу пәндерін ЖОО сайтынан қара.', 'Программы, указанные EdUser для этого вуза. План приёма и учебные дисциплины уточняй на сайте вуза.', 'Programmes listed by EdUser for this university. Check its website for admissions and course details.'])}</p>
      <div class="sp-dirs">${sourcePrograms.map(([code, title]) => `<div class="sp-dir"><code>${esc(code)}</code><b>${esc(title)}</b></div>`).join('')}</div>` : '';
    const d = document.createElement('div'); d.className = 'sp-udetail'; d.dataset.u = c;
    d.innerHTML = `<div class="sp-ud-head">${art('house', { shape: 'square', c1, c2, size: 48 })}<div><h3>${esc(n[0])}</h3><small>${esc(n[1] || regionName(m?.[0] || record?.[1] || ''))} · ${/^\d+$/.test(c)?T(['ЖОО ','Вуз ','University '])+c:g.code}</small></div><button class="sp-x" aria-label="${w('close')}">×</button></div>
      <div class="sp-ud-grid">
        <div class="sp-ud-box wide"><small>${feeName}</small><b class="${t||legacy ? '' : 'muted'}">${price}</b></div>
      </div>
      ${record?.[5] ? `<p class="sp-note">${T(['EdUser-дегі ЖОО шекті балы', 'Порог вуза по данным EdUser', 'University threshold listed by EdUser'])} · <b>${num(record[5])}</b></p>` : ''}
      <div class="sp-ud-tags">${tags.filter(([, value]) => typeof value === 'boolean').map(([label, value, glyph]) => `<span class="${value ? 'y' : 'n'}">${icon(glyph, 14)} ${label} · ${w(value ? 'yes' : 'no')}</span>`).join('')}
        ${officialSite ? `<a href="${esc(officialSite)}" target="_blank" rel="noopener">${icon('globe', 14)} ${T(['ЖОО сайты', 'Сайт вуза', 'University website'])} ↗</a>` : ''}</div>
      <h4>${icon('compass', 18)} ${w('programs')}</h4>${record ? `<p><a class="btn ghost" href="#/universities/${encodeURIComponent(c)}/${encodeURIComponent(g.code)}">${T(['ЖОО-ның толық профилі','Полный профиль вуза','Full university profile'])} →</a></p>` : ''}${programmeCards || (focus(c,g,progs,T,esc) + (progs.length ? `<p class="sp-dlead">${w('dirsLead')}</p><div class="sp-dirs">${progs.map((p) => { const subj = g.source ? (g.path?(L===0?g.study:[]):g.study) : subjectsFor(p[1], g.code) || (g.pair === 'MI' ? [] : g.study);
        return `<div class="sp-dir"><code>${p[0]}</code><b>${esc(p[L+1] || p[1])}</b>${subj.length ? `<div class="sp-dsub">${subj.map((x) => `<span>${esc(T(x))}</span>`).join('')}</div>` : ''}</div>`; }).join('')}</div>` : `<p class="muted">${g.source?'<a target="_blank" rel="noopener" href="'+g.source+'">'+new URL(g.source).hostname+' ↗</a>':w('noProg')}</p>`))}`;
    const cards = [...box.querySelectorAll('.sp-uni')]; const top0 = b.offsetTop; let after = b;
    for (const x of cards) if (x.offsetTop === top0) after = x;
    after.after(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
