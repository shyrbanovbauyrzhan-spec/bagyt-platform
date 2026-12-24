import { pageSession } from '../startup.js?v=46';
import directory from './directory43.js'
import { bindGallery } from './role-gallery.js?v=77';
import { profileSections } from './profile-page.js?v=77';
import {fees,arts} from './fees43.js?v=75'
import { universityInfo, cityRu } from './university-info.js?v=84';
import { universityCard, cardStyle } from './university-cards.js?v=84';
import { occupationWage, wageSource } from './wages.js';
import {admissions, admissionSources} from './admit60.js?v=84'
import {matchUni} from './focus43.js?v=45'
import {added,pairs,institutes} from './more.js?v=41';
import {extended,hfPair,fallbackNames} from './extended.js?v=40';
import { getLang } from '../i18n.js?v=84';
import { art, icon } from '../art.js?v=39';
import { GROUPS as G1, PAIRS, UNIS as U1, SALARY as S1, SRC } from './data.js?v=39';
import { GROUPS2, SALARY2, UNIS2, PHOTOS } from './data2.js?v=39';
import { PROGRAMS2 } from './programs2.js?v=39';
import { PROGRAMS as P1 } from './programs.js?v=39';
SRC.sectorQ2=['stat.gov.kz · 2026 Q2','https://stat.gov.kz/ru/industries/labor-and-income/stat-wags/publications/514625/'];
const GROUPS = [...G1, ...GROUPS2, ...extended,...added];
Object.entries(arts).forEach(([k,v])=>Object.assign(directory[k]??={},v))
directory.B081={'002':[['6B07380','Жерге орналастыру']]}
directory.B097={cpa:[['6B12302','Өрт қауіпсіздігі']]}
const UNIS = { ...institutes,...fallbackNames, ...U1, ...UNIS2 };
for (const [id, [kk, ru, city]] of Object.entries(universityInfo)) UNIS[id] = [kk, city, ru];
SRC.occupations = wageSource;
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
  nav: [['Мамандық', 'Специальность', 'About'], ['Кім боласың', 'Кем станешь', 'Careers'], ['Не істейді', 'Что делает', 'Work'], ['Не үйренесің', 'Чему учат', 'What you study'], ['Айлық және жұмыс', 'Зарплата и вакансии', 'Pay and jobs'], ['Грант', 'Гранты', 'Grants'], ['Квоталар', 'Квоты', 'Quotas'], ['Университеттер', 'Вузы', 'Universities'], [], ['Дағдылар', 'Навыки', 'Skills']],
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

const programExamples=g=>`<h3 class="sp-h3">${T(['Оқу бағдарламаларының мысалдары','Примеры образовательных программ','Programme examples'])}</h3><div class="sp-dirs">${g.examples.map(x=>`<div class="sp-dir" style="overflow-wrap:anywhere"><code>${esc(x.slice(0,7))}</code><span>${esc(x.slice(8))}</span></div>`).join('')}</div>`;

export async function specPage(app, code, evidence = null, profile = null, maxima = {}, counts = {}) {
  const g = GROUPS.find((x) => x.code === code);
  if (!g) { location.hash = '#/specialties'; return; }
  const L = li();
  const [c1, c2] = g.color;
  const wage = occupationWage(g.code);
  const ladder = [...(wage ? [wage] : []), ...(g.ladder || SALARY[g.salaryKind])];
  const top = Math.max(...ladder.map((s) => s[1]));
  const used = new Set();

  // English has no profile text yet, so it keeps the earlier page
  const route = location.hash;
  const { gallery, about, roles, work, skills, compare = '', references, tagline } = profile
    ? profileSections(profile, T, w, esc, code => T(GROUPS.find(group => group.code === code)?.name || code))
    : (await import('./guide43.js?v=77')).guide(g, GROUPS, L, T, w, esc, null);
  if (route !== location.hash) return;
  const hero = `<style>
.sp-page .sp-dirs{grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr))}
.sp-page .sp-dir{min-width:0;overflow-wrap:anywhere}
.sp-page .sp-score-scroll{overflow-x:auto}
.sp-page .sp-score-scroll table{width:100%;border-collapse:collapse;font-size:.875rem}
.sp-page .sp-score-scroll :is(th,td){padding:8px;border-bottom:1px solid #d8e4ef}
.sp-page .sp-score-scroll th{text-align:start}
.sp-page .sp-quota{border:1px solid #d8e4ef;border-radius:12px;margin:12px 0;padding:12px}
.sp-page .sp-quota summary{cursor:pointer;font-weight:700}
.sp-page .sp-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:14px 0 0}
.sp-page .sp-facts div{min-width:0;overflow-wrap:anywhere;padding:14px 18px;border:1px solid #dce7f5;border-radius:18px;background:#fff}
.sp-page .sp-facts dt{font-size:.84rem;color:#56698a}.sp-page .sp-facts dd{margin:4px 0 0;font-size:1.15rem;font-weight:800;line-height:1.3;color:#18366b}
.sp-page .sp-facts dd small{display:block;margin-top:3px;font-size:.8rem;font-weight:500;color:#56698a}
.dark .sp-page .sp-facts div{background:#16223a;border-color:#2f4468}.dark .sp-page .sp-facts dd{color:#e6eefc}.dark .sp-page .sp-facts :is(dt,small){color:#a9bbd8}
.sp-page .sp-hero2::before{right:0;transform:translateX(26%)}
@media(max-width:1000px){.sp-page .sp-facts{grid-template-columns:1fr 1fr}}
@media(max-width:620px){
.sp-page .sp-facts{grid-template-columns:1fr 1fr;gap:8px}.sp-page .sp-facts div{padding:12px}.sp-page .sp-facts dd{font-size:1rem}
body main:has(.sp-page){margin-left:0!important;width:100%;box-sizing:border-box}
.sp-page .sp-sec{padding-inline:14px}
}</style><section class="sp-hero2">
    <div class="sp-hero-txt"><span class="sp-chip">${g.code} · ${esc(T(g.path ? pairs[g.paths.find(x=>x===pageSession.getItem("bagytPair"))||g.path] : g.pair==='HF'?hfPair:PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1><p>${tagline ? esc(tagline) : g.code==='B056'?T(['Қозғалыс, күш және беріктік','Движение, силы и прочность','Motion, forces and strength']):g.path?esc(T(g.roles[0][1])):esc(T(g.tag))}</p></div>
    ${gallery}</section>`;
  const nav = `<nav class="sp-nav">${[0, 2, 1, ...(profile ? [9] : []), 3, 5, 4, 7].map(i => `<a href="#" data-go="s${i}">${esc(T(W.nav[i]))}</a>`).join('')}</nav>`;

  const subjectLabel = g.path ? g.paths.map(path => T(pairs[path])).join(' / ') : T(g.pair === 'HF' ? hfPair : PAIRS[g.pair]);
  let eduNote = '';
  if (g.salaryKind === 'edu') { used.add(SALARY.eduNote[1]); eduNote = `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(SALARY.eduNote[0]))}</p>`; }
  const salary = `<section class="sp-sec" id="s4"><h2>${icon('coin', 22)} ${w('salary')}</h2><p class="sp-lead">${g.source ? T(['Саланың орташа айлығы. Жаңа маманның бастапқы жалақысы бөлек болуы мүмкін.','Средняя по отрасли. Стартовый оклад может отличаться.','Industry averages. Starting pay can differ.']) : w('salLead')}</p>
    <div class="sp-ladder">${ladder.map(s => `<div class="sp-step"><div class="sp-step-h"><span>${esc(T(s[0]))}</span><b>${num(s[1])} ${w('perMonth')}</b></div>
      <div class="sp-bar"><i style="width:${Math.max(8, Math.round((s[1] / top) * 100))}%"></i></div><small>${esc(T(s[3]))} · ${srcLink(s[2])}</small></div>`).join('')}</div>
    ${eduNote}
    <p class="sp-note">${T(['Бос орын іздегенде жоғарыдағы лауазым атауымен қарап, қала, ауысым, тәжірибе және жұмыс беруші ұсынған айлықты салыстыр.', 'Ищи по названиям должностей выше и сравнивай город, график, опыт и зарплату, указанную работодателем.', 'Search for the roles above and compare location, schedules, experience requirements, and advertised pay.'])} <a href="${L === 0 ? 'https://enbek.kz/kk' : 'https://enbek.kz/ru/search/vacancy'}" target="_blank" rel="noopener">Enbek.kz</a></p>
    <div class="sp-demand ${g.demand}"><div><small>${g.source?T(['Нені ескеру керек?','Что учитывать?','What to consider']):w('demand')}</small><b>${g.source?'':T(W.dem[g.demand])}</b></div><p>${esc(T(g.demandText))}</p></div></section>`;

  const grants = admissions(evidence, T, esc, subjectLabel, g.code, maxima, counts)
  const feeName=T(['Оқу ақысы','Стоимость обучения','Tuition'])
  const feeLink=(t,c)=>{
    const year=t[3]||2026
    const term=(['523','182'].includes(c)?' · 4 '+T(['жыл','года','years']):'')
    return num(t[2][g.code])+' ₸<small>'+year+'–'+(year+1)+' · '+T(['1-курс, бір жылға','1 курс, за год','Year 1, annual'])+term+'</small>'
  }
  const P = g.programList || PROGRAMS[g.code];
  const verifiedUniversities = evidence?.universities || {};
  const sourceUniversities = Object.keys(verifiedUniversities);
  const unis = sourceUniversities.length ? sourceUniversities : g.uni.map(row => row[0]);
  const addUni = id => { if (!unis.includes(id)) unis.push(id); };
  if (!sourceUniversities.length) {
    for (const [id, fee] of Object.entries(fees)) if (fee[2][g.code]) addUni(id);
    for (const id of Object.keys(directory[g.code] || {})) if (UNIS[id]) addUni(id);
  }
  const universityName = id => (L === 0 ? UNIS[id]?.[0] : UNIS[id]?.[2] || UNIS[id]?.[0]) || verifiedUniversities[id]?.[0] || fees[id]?.[0] || id;
  const C2R = { 'Алматы': 'Алматы қ.', 'Астана': 'Астана қ.', 'Шымкент': 'Шымкент қ.', 'Петропавл': 'СҚО', 'Өскемен': 'ШҚО', 'Семей': 'Абай обл.', 'Орал': 'БҚО', 'Ақтөбе': 'Ақтөбе обл.', 'Атырау': 'Атырау обл.', 'Ақтау': 'Маңғыстау обл.', 'Қарағанды': 'Қарағанды обл.', 'Теміртау': 'Қарағанды обл.', 'Қостанай': 'Қостанай обл.', 'Рудный': 'Қостанай обл.', 'Арқалық': 'Қостанай обл.', 'Павлодар': 'Павлодар обл.', 'Екібастұз': 'Павлодар обл.', 'Көкшетау': 'Ақмола обл.', 'Тараз': 'Жамбыл обл.', 'Түркістан': 'Түркістан обл.', 'Қызылорда': 'Қызылорда обл.', 'Талдықорған': 'Жетісу обл.', 'Жезқазған': 'Ұлытау обл.', 'Қаскелең': 'Алматы обл.' };
  const regionName = name => (L === 0 ? REGIONS_KK[name] : L === 1 && REGIONS_RU[name]) || name;
  const cityOf = id => { const city = UNIS[id]?.[1] || ''; return L === 0 ? city : cityRu[city] || city; };
  const regOf = id => regionName(C2R[UNIS[id]?.[1]] || verifiedUniversities[id]?.[1] || (P?.M[id]?.[0] || '').trim() || cityOf(id) || '—');

  // Grant holders of 2026 by university (GrantKZ). A minimum below the national one is an error in the list, so it is left out.
  const national = kind => evidence?.scores?.[kind]?.[2026] || 0;
  const grantsOf = Object.fromEntries(g.uni.filter(row => row[1] > 0).map(([id, count, general, rural]) =>
    [id, [count, general >= national('GENERAL') ? general : null, rural >= national('RURAL') ? rural : null]]));
  const programmesOf = id => {
    const listed = evidence?.programs[id] || [];
    if (listed.length) return listed.map(([code, title, titleKk]) => [code, L === 0 && titleKk || title]);
    const found = (P?.U[id] || []).map(index => P.P[index]).map(row => [row[0], row[L + 1] || row[1]]);
    for (const [code, ...titles] of directory[g.code]?.[id] || []) if (!found.some(row => row[0] === code)) found.push([code, titles[L] || titles[0]]);
    if (g.path && !found.length && matchUni[id]) for (const line of g.examples.filter(example => matchUni[id].test(example)))
      found.push([line.slice(0, 7), line.slice(8).split(/ (?=(?:Казахский|Казахстанско|Карагандинский|Евразийский|Жетысуский|Западно|Алматинский|Университет|Торайгыров|Международный|Медицинский университет|Южно-Казахстанск|Северо-Казахстанский|Восточно-Казахстанский|Академия гражданской|Astana IT|Esil University))/)[0]]);
    return found;
  };
  const feeOf = id => fees[id]?.[2][g.code] || Infinity;
  const describe = id => {
    const row = verifiedUniversities[id], more = P?.M[id], text = g.tuition?.[id];
    return {
      id, name: universityName(id), place: cityOf(id) || regOf(id), threshold: row?.[5], grants: grantsOf[id], programmes: programmesOf(id),
      price: Number.isFinite(feeOf(id)) ? feeLink(fees[id], id) : text ? `${esc(T(text[0]))}<small>2026–2027</small>` : '',
      dorm: row?.[3] ?? more?.[1], military: row?.[4] ?? more?.[2],
      site: row?.[2] || (more?.[3] ? 'https://' + more[3] : ''),
      profile: row ? `#/universities/${encodeURIComponent(id)}/${encodeURIComponent(g.code)}` : '',
    };
  };
  const byName = (a, b) => universityName(a).localeCompare(universityName(b), getLang());
  const orders = {
    grants: [['Гранты көбінен бастап', 'Сначала с большим числом грантов', 'Most grants first'], (a, b) => (grantsOf[b]?.[0] || 0) - (grantsOf[a]?.[0] || 0) || byName(a, b)],
    price: [['Арзанынан бастап', 'Сначала дешевле', 'Lowest tuition first'], (a, b) => (feeOf(a) === feeOf(b) ? 0 : feeOf(a) - feeOf(b)) || byName(a, b)],
    name: [['Аты бойынша', 'По названию', 'By name'], byName],
  };
  if (!unis.some(id => grantsOf[id])) delete orders.grants;
  if (unis.filter(id => Number.isFinite(feeOf(id))).length < 2) delete orders.price;
  const FIRST = 6;
  const view = { region: '', order: Object.keys(orders)[0], all: false };
  const uniList = () => unis.filter(id => !view.region || regOf(id) === view.region).sort(orders[view.order][1]);
  const uniCards = () => { const list = uniList(); return (view.all ? list : list.slice(0, FIRST)).map(id => universityCard(describe(id), evidence?.quotas, T, esc, num)).join(''); };
  const moreLabel = () => `${w('showAll')} (${uniList().length})`;
  const regionCount = {};
  for (const id of unis) regionCount[regOf(id)] = (regionCount[regOf(id)] || 0) + 1;
  const regs = Object.keys(regionCount).sort((a, b) => regionCount[b] - regionCount[a]);
  const unisHtml = g.path && !unis.length ? `<section class="sp-sec" id="s7"><h2>${w('unis')}</h2>${programExamples(g)}</section>` : `${cardStyle}<section class="sp-sec" id="s7"><h2>${icon('house', 22)} ${T(['Қай университетте оқуға болады?', 'В каких вузах можно учиться?', 'Where can you study this?'])}</h2>
    <p class="sp-lead">${T([`Бұл мамандықты ${unis.length} оқу орны оқытады. Қалаңды таңда, балын, бағасын және бағдарламаларын салыстыр.`, `Учебных заведений с этой специальностью: ${unis.length}. Выбери город и сравни баллы, цены и программы.`, `Institutions offering this field: ${unis.length}. Pick a city and compare scores, prices and programmes.`])}</p>
    ${regs.length > 1 ? `<div class="sp-regs"><span class="sp-reglbl">${icon('map', 15)} ${w('region')}:</span><button class="sp-reg on" data-r="">${w('allReg')}</button>${regs.map(r => `<button class="sp-reg" data-r="${esc(r)}">${esc(r)} <small>${regionCount[r]}</small></button>`).join('')}</div>` : ''}
    ${Object.keys(orders).length > 1 && unis.length > 2 ? `<label class="uc-tools">${T(['Реті', 'Порядок', 'Order'])} <select id="uniOrder">${Object.entries(orders).map(([key, [title]]) => `<option value="${key}">${esc(T(title))}</option>`).join('')}</select></label>` : ''}
    <div class="uc-list" id="spUnis">${uniCards()}</div>
    ${unis.length > FIRST ? `<button class="sp-more" id="spMore">${moreLabel()}</button>` : ''}</section>`;

  const grantScore = Object.entries(evidence?.scores?.GENERAL || {}).filter(([, score]) => score > 0).sort(([a], [b]) => b - a)[0];
  // Some ladders start with beginners' pay, which is not an average
  const average = ladder.find(step => ['occupations', 'statSector', 'sectorQ2'].includes(step[2]));
  const facts = [
    [['Бейіндік пәндер', 'Профильные предметы', 'Profile subjects'], esc(subjectLabel), ''],
    [['Грантқа өткен ең төменгі балл', 'Минимальный балл на грант', 'Lowest grant score'], grantScore ? num(grantScore[1]) : '', grantScore ? T([`${grantScore[0]} жыл, жалпы конкурс`, `${grantScore[0]} год, общий конкурс`, `${grantScore[0]}, general competition`]) : ''],
    [['Орташа айлық', 'Средняя зарплата', 'Average pay'], average ? `${num(average[1])} ₸` : '', average ? esc(T(average[0])) : ''],
    [['Қайда оқытады', 'Где учат', 'Where it is taught'], unis.length ? T([`${unis.length} оқу орны`, `Учебных заведений: ${unis.length}`, `${unis.length} institutions`]) : '', regs.length > 1 ? T([`${regs.length} өңірде`, `регионов: ${regs.length}`, `${regs.length} regions`]) : ''],
  ].filter(([, value]) => value).map(([name, value, detail]) => `<div><dt>${T(name)}</dt><dd>${value}${detail ? `<small>${detail}</small>` : ''}</dd></div>`).join('');

  // Every source sits here, at the end of the page. Only pay keeps its links beside the numbers.
  if (Object.keys(grantsOf).length) used.add('grants');
  const feeSources = unis.flatMap(id => {
    if (Number.isFinite(feeOf(id))) return [[universityName(id), fees[id][1]]];
    const key = g.tuition?.[id]?.[1];
    return SRC[key]?.[1] ? [[universityName(id), SRC[key][1]]] : [];
  }).map(([name, href]) => [`${T(['Оқу ақысы', 'Стоимость', 'Tuition'])}: ${name}`, href]);
  const sourceLinks = [...references, ...admissionSources(evidence, T, subjectLabel),
    ...(g.path && !unis.length ? [[new URL(g.source).hostname, g.source]] : []), ...feeSources];
  const sources = `<details class="sp-sources"><summary>${w('sources')}</summary><ul>${sourceLinks.map(([label, href]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a></li>`).join('')}${[...used].filter(key => SRC[key]).map(key => `<li>${srcLink(key)}</li>`).join('')}
    ${unis.length ? `<li>${T(['Телефон мен мекенжай: университеттердің өз сайты, 2026 жылғы желтоқсан', 'Телефоны и адреса: сайты вузов, декабрь 2026 года', 'Phones and addresses: the universities’ own websites, December 2026'])}</li>` : ''}</ul></details>`;

  app.innerHTML = `<div class="sp-page" style="--c1:${c1};--c2:${c2}"><a class="sp-back" href="#/specialties/${pageSession.getItem('bagytPair') === 'services' ? 'services' : g.paths?.find(x=>x===pageSession.getItem('bagytPair')) || g.path || ({ HF:'history-foreign', MI: 'math-informatics', MF: 'physics-math', BG: 'biology-geography' })[g.pair] || ''}">${w('back')}</a>
    ${hero}<dl class="sp-facts">${facts}</dl>${nav}${about}${work}${roles}${skills}${compare}${grants}${salary}${unisHtml}${sources}</div>`;

  bindGallery(app);
  app.querySelector('.sp-nav').addEventListener('click', (e) => { const a = e.target.closest('[data-go]'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const box = app.querySelector('#spUnis'), more = app.querySelector('#spMore');
  const redraw = () => {
    box.innerHTML = uniCards();
    if (more) { more.style.display = view.all || uniList().length <= FIRST ? 'none' : ''; more.textContent = moreLabel(); }
  };
  more?.addEventListener('click', () => { view.all = true; redraw(); });
  app.querySelector('#uniOrder')?.addEventListener('change', event => { view.order = event.target.value; redraw(); });
  app.querySelector('.sp-regs')?.addEventListener('click', event => {
    const button = event.target.closest('.sp-reg');
    if (!button) return;
    app.querySelectorAll('.sp-reg').forEach(item => item.classList.toggle('on', item === button));
    view.region = button.dataset.r;
    view.all = false;
    redraw();
  });
}
