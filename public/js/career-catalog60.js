import { compareNav } from './university-directory.js?v=75';
import { additionalInterestProfiles } from './spec/interest-profiles.js';
import { pageSession } from './startup.js?v=46';
import {added,pairs} from './spec/more.js?v=41';
import {extended,hfPair} from './spec/extended.js?v=40';
import { getLang, tr } from './i18n.js?v=39';
import { icon } from './art.js?v=39';
import { grantResults2026, grantResultsSource, physicsMathFields, physicsMathGroups, powerCareer, subjectSource } from './physics-math.js?v=39';
import { GROUPS as MI_GROUPS } from './spec/data.js?v=39';
import { GROUPS2 } from './spec/data2.js?v=39';
import { art } from './art.js?v=39';
import { biologyGeographyGroups, psychologyCareerPage, psychologyProfiles } from './psychology-careers.js?v=39';

const MI_SECTOR = { B011: ['education', 'SI'], B057: ['it', 'IC'], B058: ['it', 'IC'], B157: ['science', 'IC'], B158: ['science', 'IC'] };
const miGroups = MI_GROUPS.filter(g => g.pair === 'MI').map(g => [g.code, MI_SECTOR[g.code]?.[0] || 'it', MI_SECTOR[g.code]?.[1] || 'IC', g.name]);
const detailed = new Set([...MI_GROUPS, ...GROUPS2, ...extended,...added].map(g => g.code));
const subjectPairs = {
 'history-foreign':{title:hfPair,subjects:['history','foreign'],groups:extended.filter(g=>g.pair==='HF').map((g,i)=>[g.code,['education','languages','society','society','languages','languages','culture'][i],['SA','AC','ES','IE','IA','IC','AS'][i],g.name])},
  'math-informatics': { title: ['Математика + информатика','Математика + информатика','Mathematics + informatics'], subjects: ['math','informatics'], groups: miGroups },
  'physics-math': { title: ['Математика + физика','Математика + физика','Mathematics + physics'], subjects: ['math','physics'], groups: physicsMathGroups },
  'biology-geography': { title: ['Биология + география','Биология + география','Biology + geography'], subjects: ['biology','geography'], groups: biologyGeographyGroups },
};
// Kazakhstan's 6B11 field includes hospitality, occupational hygiene,
// transport services, social work and sport.
const serviceGroups = new Set(['B090','B091','B092','B093','B094','B095','B098']);
const serviceTitle = ['Қызмет көрсету', 'Услуги', 'Services'];
const COMBOS = [
  ['math-informatics', ['Математика + Информатика','Математика + Информатика','Maths + Informatics'], ['laptop','#3f6fd8'], ['code','#1d3a8a']],
  ['physics-math', ['Математика + Физика','Математика + Физика','Maths + Physics'], ['puzzle','#3f6fd8'], ['bolt','#e08a3c']],
  ['math-geography', ['Математика + География','Математика + География','Maths + Geography'], ['puzzle','#3f6fd8'], ['globe','#2f7d4f']],
  ['biology-chemistry', ['Биология + Химия','Биология + Химия','Biology + Chemistry'], ['tree','#3f9b52'], ['flask','#7b5cd6']],
  ['biology-geography', ['Биология + География','Биология + География','Biology + Geography'], ['tree','#3f9b52'], ['globe','#2f7d4f']],
  ['history-foreign', ['Дүниежүзі тарихы + Шетел тілі','Всемирная история + Иностранный язык','World history + Foreign language'], ['book','#c2577a'], ['chat','#4f86b8']],
  ['history-geography', ['Дүниежүзі тарихы + География','Всемирная история + География','World history + Geography'], ['book','#c2577a'], ['globe','#2f7d4f']],
  ['history-law', ['Дүниежүзі тарихы + Құқық негіздері','Всемирная история + Основы права','World history + Law'], ['book','#c2577a'], ['scale','#46607f']],
  ['geography-foreign', ['География + Шетел тілі','География + Иностранный язык','Geography + Foreign language'], ['globe','#2f7d4f'], ['chat','#4f86b8']],
  ['kazakh-lit', ['Қазақ тілі + Қазақ әдебиеті','Казахский язык + литература','Kazakh language + literature'], ['book','#d0673f'], ['spark','#e08a3c']],
  ['russian-lit', ['Орыс тілі + Орыс әдебиеті','Русский язык + литература','Russian language + literature'], ['book','#5b8def'], ['spark','#e08a3c']],
  ['creative', ['Шығармашылық емтихан','Творческий экзамен','Creative exam'], ['sun','#f0a03c'], ['heart','#c2577a']],
];
for(const [key,title] of Object.entries(pairs)){
 if(['chemistry-physics','physics-math','biology-geography','math-informatics'].includes(key))continue;
 const pair=subjectPairs[key]??={title,subjects:key.split('-'),groups:[]};
 for(const g of added.filter(x=>x.paths.includes(key)))pair.groups.push([g.code,g.field,additionalInterestProfiles[g.code] || '',g.name]);
}
const subjectNames = {
 history:['Дүниежүзі тарихы','Всемирная история','World history'],foreign:['Шетел тілі','Иностранный язык','Foreign language'],
  math: ['Математика','Математика','Mathematics'],
  informatics: ['Информатика','Информатика','Informatics'],
  physics: ['Физика','Физика','Physics'],
  biology: ['Биология','Биология','Biology'],
  geography: ['География','География','Geography'],
};
const catalogFields = {
  ...physicsMathFields,
 health:['Денсаулық сақтау','Здравоохранение','Healthcare'],media:['Медиа','Медиа','Media'],economy:['Экономика және бизнес','Экономика и бизнес','Economics and business'],travel:['Туризм және сервис','Туризм и сервис','Tourism and service'],
 languages:['Тілдер және аймақтану','Языки и регионоведение','Languages and area studies'],
 society:['Саясат және қоғам','Политика и общество','Politics and society'],
 culture:['Мәдениет','Культура','Culture'],
  it: ['Ақпараттық технологиялар','Информационные технологии','Information technology'],
  psychology: ['Психология және әлеуметтік қолдау','Психология и социальная поддержка','Psychology and social support'],
  environment: ['Қоршаған орта','Окружающая среда','Environment'],
};


const interestNames = {
  R: ['Практикалық жұмыс', 'Практическая работа', 'Practical work'],
  I: ['Зерттеу', 'Исследование', 'Investigation'],
  A: ['Шығармашылық', 'Творчество', 'Creativity'],
  S: ['Адамдарға көмектесу', 'Помощь людям', 'Helping people'],
  E: ['Бастама және ұйымдастыру', 'Инициатива и организация', 'Initiative and organisation'],
  C: ['Жүйелеу және дәлдік', 'Порядок и точность', 'Organisation and accuracy'],
};


const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[char]));

function collectGroups(availablePairs) {
  const unique = new Map();
  for (const [key, pair] of availablePairs) {
    for (const [code, sector, interests, title] of pair.groups) {
      if (!unique.has(code)) unique.set(code, [code, sector, interests || additionalInterestProfiles[code] || '', title, key]);
    }
  }
  return [...unique.values()];
}

function interestRanking(result) {
  const scores = result?.pct;
  const values = Object.keys(interestNames).map(key => scores?.[key]);
  if (!values.every(score => Number.isFinite(score) && score >= 0 && score <= 100) || Math.max(...values) === Math.min(...values)) return null;
  return code => code.length === 2 ? (2 * scores[code[0]] + scores[code[1]]) / 3 : null;
}

const questionnairePairs = {
  'math-phys': 'physics-math', 'math-it': 'math-informatics', 'math-geo': 'math-geography',
  'bio-chem': 'biology-chemistry', 'bio-geo': 'biology-geography', 'hist-law': 'history-law',
  'hist-geo': 'history-geography', 'eng-hist': 'history-foreign', creative: 'creative',
};

export const activitySkills = { R: '2', I: '0', A: '3', S: '1', E: '4', C: '4' };

export function suggestedCareers(result, subjectChoice, limit = 12, skillResult = null) {
  const match = interestRanking(result);
  if (!match) return [];
  const pair = typeof subjectChoice === 'string' && Object.prototype.hasOwnProperty.call(questionnairePairs, subjectChoice)
    ? subjectPairs[questionnairePairs[subjectChoice]] : null;
  const compatible = new Set(pair?.groups.map(([code]) => code) || []);
  const skills = skillResult?.pct;
  const scores = ['0', '1', '2', '3', '4'].map(key => skills?.[key]);
  const usable = scores.every(value => Number.isFinite(value) && value >= 0 && value <= 100)
    && Math.max(...scores) > Math.min(...scores);
  const skillFit = profile => usable ? (2 * skills[activitySkills[profile[0]]] + skills[activitySkills[profile[1]]]) / 3 : null;
  const score = group => {
    const interests = match(group[2]);
    const skill = skillFit(group[2]);
    return (skill == null ? interests : 0.8 * interests + 0.2 * skill) + (compatible.has(group[0]) ? 4 : 0);
  };
  return collectGroups(Object.entries(subjectPairs))
    .filter(([, , profile]) => match(profile) != null)
    .sort((a, b) => score(b) - score(a) || a[0].localeCompare(b[0], 'en', { numeric: true }))
    .slice(0, limit)
    .map(group => {
      const [code, , profile, title] = group;
      return {
        code, title, profile,
        rankScore: score(group),
        interests: [...profile].map(key => interestNames[key]),
        subjectMatch: pair ? compatible.has(code) : null,
      };
    });
}

let careerIndex = null;
/** Role titles and grant scores for the list; without them the list still works by name and code. */
const loadIndex = () => careerIndex ? Promise.resolve(careerIndex) : fetch(new URL('./spec/career-index.json?v=75', import.meta.url))
  .then(response => response.ok ? response.json() : null).then(data => (careerIndex = data)).catch(() => null);

export function careerCatalog(root, interestResult, resultMode, selection, group) {
  if(selection==='chemistry-physics')selection='biology-chemistry'
  const filter = selection === 'services' || Object.prototype.hasOwnProperty.call(subjectPairs, selection) || Object.prototype.hasOwnProperty.call(subjectNames, selection) ? selection : '';
  const linkTo = (selection = '') => ['#/specialties', resultMode ? 'riasec' : '', selection].filter(Boolean).join('/');
  if (Object.prototype.hasOwnProperty.call(psychologyProfiles, group)) {
    root.innerHTML = psychologyCareerPage(group, linkTo(filter || 'biology-geography'));
    return;
  }
  const availablePairs = Object.entries(subjectPairs).filter(([key, pair]) =>
    !filter || filter === key || pair.subjects.includes(filter));
  const groups = collectGroups(availablePairs.length ? availablePairs : Object.entries(subjectPairs))
    .filter(([code]) => filter !== 'services' || serviceGroups.has(code));
  pageSession.setItem("bagytPair",filter||"");
  const lang = getLang();
  const interestMatch = interestRanking(interestResult);
  const queryMode = resultMode && interestMatch;
  root.innerHTML = `
    ${compareNav('#/specialties')}
    <div class="page-head"><h1>${tr(['Мамандықтар', 'Профессии', 'Careers'])}</h1></div>
    <section class="surface pad combo-sec">
      <h2>${tr(['ҰБТ-дағы бейіндік пәндерің қандай?','Какие у тебя профильные предметы ЕНТ?','Which UNT profile subjects do you take?'])}</h2>
      <p class="muted">${tr(['Комбинацияны таңда — төменде сол пәндермен түсуге болатын мамандықтар шығады.','Выбери комбинацию — ниже появятся специальности, куда можно поступить с этими предметами.','Pick a combination to see the specialties it opens.'])}</p>

<style>
.pairs45,#career-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:12px}
#career-groups{grid-template-columns:repeat(2,minmax(0,1fr))}
#career-list{scroll-margin-top:86px;margin-top:20px}
.pairs45 a,#career-groups a{display:flex;align-items:center;gap:14px;min-height:58px;padding:14px 17px;border:1px solid #dae5f5;background:#f7faff;border-radius:15px;color:#153769;text-decoration:none;font-size:16px;font-weight:600;line-height:1.45;overflow-wrap:anywhere;transition:background .15s,border-color .15s}
#career-groups a{background:white;min-height:76px;min-width:0}
#career-groups .career-label{min-width:0}
#career-groups small{display:block;font-weight:500;margin-top:3px}
#career-groups .career-number{flex:none;font-variant-numeric:tabular-nums;color:#315c93}
#career-groups .career-code{flex:none;font:700 15px system-ui;color:#184dab;background:#e9f1ff;padding:8px;border-radius:9px}
.pairs45 a:hover,#career-groups a:hover{border-color:#6497ed;background:#eff6ff}
.pairs45 a[aria-current]{color:white;background:#194c9f;border-color:#194c9f}
@media(max-width:680px){#career-groups{grid-template-columns:1fr}.pairs45{grid-template-columns:1fr 1fr;gap:8px}.pairs45 a{padding:12px 10px;font-size:14px}#career-groups a{padding:12px;font-size:15px;gap:10px}.career-listhead{flex-direction:column;align-items:stretch}.career-search{min-width:0;width:100%}}
@media(max-width:370px){.pairs45{grid-template-columns:1fr}}
</style>
<nav class="pairs45">${[['',['Барлық мамандықтар','Все специальности','All specialties']],...COMBOS].filter(([id])=>!id||subjectPairs[id]?.groups.length).concat([['services', serviceTitle]]).map(([id,t])=>`<a href="${linkTo(id)}" ${filter===id?'aria-current="page"':''}>${tr(t)}</a>`).join('')}</nav>
    </section>
    <section class="surface pad" id="career-list">
      <div class="career-listhead"><h2>${filter === 'services' ? tr(serviceTitle) : filter && subjectPairs[filter] ? tr(subjectPairs[filter].title) : tr(['Барлық мамандықтар','Все специальности','All specialties'])}</h2>
        <label class="career-search"><input id="career-query" type="text" enterkeyhint="search" autocomplete="off" placeholder="${tr(['Атауы, кәсіп не код','Профессия или код','Name or code'])}"></label></div>
      <p id="career-count" class="muted small" aria-live="polite"></p>
      ${queryMode ? `<p class="muted">${tr(['Қызығушылығыңа жақын жұмыс бағыттары алдымен шығады. Нәтижені мамандықтарды зерттеу үшін қолдан.','Сначала идут направления, близкие к твоим интересам. Используй список для знакомства с профессиями.','Directions close to your interests appear first. Use the list to explore careers.'])}</p>` : ''}
      <ol id="career-groups" class="career-groups" style="list-style:none;margin:0;padding:0"></ol>
</section>`;
 const jump=()=>root.querySelector('#career-list')?.scrollIntoView({block:'start',behavior:matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})
 root.querySelectorAll('.pairs45 a').forEach(el=>el.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 if(el.hash===location.hash){e.preventDefault();jump()}
 else pageSession.setItem('jump45','1')
 })
 if(filter||pageSession.getItem('jump45')){pageSession.removeItem('jump45');requestAnimationFrame(jump)}
  const query = root.querySelector('#career-query');
  const searchFromHeader = pageSession.getItem('bagytCatalogSearch') || '';
  pageSession.removeItem('bagytCatalogSearch');
  if (searchFromHeader) {
    query.value = searchFromHeader;
    requestAnimationFrame(jump);
  }
  const field = { value: '' };
  const grid = root.querySelector('#career-groups');
  const counter = root.querySelector('#career-count');
  const rolesOf = code => careerIndex?.[code]?.[lang === 'kk' ? 'kk' : 'ru'] || [];
  const draw = () => {
    const term = query.value.trim().toLocaleLowerCase(lang).replace(/^в(?=\d)/, 'b');
    const fields = groups.filter(([code, sector, interests, title]) =>
      (!field.value || sector === field.value) &&
      (!term || [code, ...title, ...(catalogFields[sector]||[]), ...rolesOf(code)].some(value => value.toLocaleLowerCase(lang).includes(term))));
    counter.textContent = `${tr(['Бағыттар', 'Направления', 'Fields'])} · ${fields.length}/${groups.length}`;
    const codeOrder = (a, b) => a[0].localeCompare(b[0], 'en', { numeric: true });
    fields.sort((a, b) => {
      const difference = queryMode ? (interestMatch(b[2]) ?? -1) - (interestMatch(a[2]) ?? -1) : 0;
      return difference || codeOrder(a, b);
    });
    grid.innerHTML = fields.map(([code,,interests,title], index) => {
      const reason = queryMode && interests.length === 2
        ? `<small>${[...interests].map(key => escape(tr(interestNames[key]))).join(' · ')}</small>` : '';
      const wanted = term && rolesOf(code).filter(role => role.toLocaleLowerCase(lang).includes(term));
      const roles = [...new Set([...(wanted || []), ...rolesOf(code)])].slice(0, 3).join(', ');
      const score = careerIndex?.[code]?.score;
      const facts = `${roles && lang !== 'en' ? `<small>${escape(roles)}</small>` : ''}${score ? `<small>${tr(['Грант балы', 'Балл на грант', 'Grant score'])}: ${score[0]} (${score[1]})</small>` : ''}`;
      return `<li><a href="#/specialties/${code}"><span class="career-number" aria-hidden="true">${index + 1}.</span><span class="career-code">${code}</span><span class="career-label"><b>${escape(tr(title))}</b>${facts}${reason}</span></a></li>`;
    }).join('') || `<li>${tr(['Ештеңе табылмады','Ничего не найдено','No matches'])}</li>`;
  }
  query.oninput=draw
  draw()
  if (!careerIndex) loadIndex().then(data => { if (data && grid.isConnected) draw(); });
}
