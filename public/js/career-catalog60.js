import { compareNav } from './university-directory.js?v=80';
import { additionalInterestProfiles } from './spec/interest-profiles.js';
import { cards } from './spec/cards.js?v=75';
import { pageSession } from './startup.js?v=46';
import {added,pairs} from './spec/more.js?v=41';
import {extended,hfPair} from './spec/extended.js?v=40';
import { getLang, tr } from './i18n.js?v=80';
import { icon } from './art.js?v=39';
import { grantResults2026, grantResultsSource, physicsMathFields, physicsMathGroups, powerCareer, subjectSource } from './physics-math.js?v=39';
import { GROUPS as MI_GROUPS } from './spec/data.js?v=39';
import { GROUPS2 } from './spec/data2.js?v=39';
import { art } from './art.js?v=39';
import { biologyGeographyGroups, psychologyCareerPage, psychologyProfiles } from './psychology-careers.js?v=80';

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

const sectorColors = {
  health: '#ffc9b3', psychology: '#ffc9b3', education: '#ffe0a0', languages: '#ffe0a0', society: '#ffe0a0', economy: '#ffe0a0',
  culture: '#ffc4db', media: '#ffc4db', travel: '#ffc4db', it: '#c6e2ff', energy: '#c6e2ff', transport: '#c6e2ff', construction: '#c6e2ff', production: '#c6e2ff',
  science: '#d6cfff', safety: '#d6cfff', environment: '#c0ecdc', land: '#c0ecdc',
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
  const sectors = Object.keys(catalogFields).map(key => [key, groups.filter(g => g[1] === key).length]).filter(([, count]) => count);
  const plain = !filter && !queryMode;
  const rolesOf = code => careerIndex?.[code]?.[lang === 'kk' ? 'kk' : 'ru'] || [];
  // A search by job, such as "дәрігер", shows the jobs that matched; otherwise the card names the best known one.
  const job = (code, term) => (term && rolesOf(code).filter(role => role.toLocaleLowerCase(lang).includes(term)).slice(0, 2).join(', ')) || cards[code]?.[lang === 'ru' ? 1 : 0] || '';
  const score = code => { const known = careerIndex?.[code]?.score; return known ? `<small>${tr(['Грант балы', 'Балл на грант', 'Grant score'])}: ${known[0]} (${known[1]})</small>` : ''; };
  const card = ([code, sector, interests, title], term = '') => {
    const reason = queryMode && interests.length === 2 ? [...interests].map(key => escape(tr(interestNames[key]))).join(' · ') : '';
    return `<li><a href="#/specialties/${code}" style="--c:${sectorColors[sector] || '#ffe0a0'}"><img src="img/jobs/${code}.webp" width="320" height="256" alt="" loading="lazy" decoding="async"><i>${code}</i><b>${escape(tr(title))}</b>${lang === 'en' ? '' : `<small>${escape(job(code, term))}</small>`}${score(code)}${reason ? `<small>${reason}</small>` : ''}</a></li>`;
  };
  root.innerHTML = `
    ${compareNav('#/specialties')}
    <section class="cc-top${plain ? '' : ' slim'}">
      <div><h1>${tr(['Кім бар екен, қара', 'Посмотри, кем можно стать', 'See who you could be'])}</h1>
        <p>${tr([`${groups.length} бағыт. Таныс атауды ізде немесе кездейсоқ біреуін аш.`, `Направлений: ${groups.length}. Найди знакомое или открой случайное.`, `${groups.length} fields. Search for one you know or open a random one.`])}</p>
        <label class="cc-search"><input id="career-query" type="search" enterkeyhint="search" autocomplete="off" aria-label="${tr(['Мамандық атауы немесе коды','Название или код','Name or code'])}" placeholder="${tr(['Мысалы, дәрігер','Например, врач','For example, B057'])}"></label></div>
      ${plain ? `<div class="cc-pick"><div></div><button type="button" class="sh-btn">${tr(['Тағы біреуін аш', 'Открыть ещё одну', 'Open another'])}</button></div>` : ''}
    </section>
    <section class="surface pad cc-pairs">
      <h2>${tr(['ҰБТ-дағы бейіндік пәндерің қандай?','Какие у тебя профильные предметы ЕНТ?','Which UNT profile subjects do you take?'])}</h2>
      <nav class="pairs45">${[['',['Барлық мамандықтар','Все специальности','All specialties']],...COMBOS].filter(([id])=>!id||subjectPairs[id]?.groups.length).concat([['services', serviceTitle]]).map(([id,t])=>`<a href="${linkTo(id)}" ${filter===id?'aria-current="page"':''}>${tr(t)}</a>`).join('')}</nav>
    </section>
    <section id="career-list" class="cc-list">
      <h2>${filter === 'services' ? tr(serviceTitle) : filter && subjectPairs[filter] ? tr(subjectPairs[filter].title) : tr(['Барлық мамандықтар','Все специальности','All specialties'])}</h2>
      ${queryMode ? `<p>${tr(['Қызығушылығыңа жақын мамандықтар алдымен тұр.','Сначала идут направления, близкие к твоим интересам.','Fields close to your interests come first.'])}</p>` : ''}
      ${sectors.length > 1 ? `<div class="cc-fields" role="group" aria-label="${tr(['Сала', 'Сфера', 'Field'])}">${[['', groups.length], ...sectors].map(([key, count]) => `<button type="button" data-field="${key}" aria-pressed="${!key}">${key ? tr(catalogFields[key]) : tr(['Барлығы', 'Все', 'All'])} <small>${count}</small></button>`).join('')}</div>` : ''}
      <p id="career-count" class="muted small" aria-live="polite"></p>
      <ol id="career-groups"></ol>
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
  let field = '';
  const grid = root.querySelector('#career-groups');
  const counter = root.querySelector('#career-count');
  const draw = () => {
    const term = query.value.trim().toLocaleLowerCase(lang).replace(/^в(?=\d)/, 'b');
    const fields = groups.filter(([code, sector, , title]) =>
      (!field || sector === field) &&
      (!term || [code, ...title, ...(cards[code] || []), ...(catalogFields[sector]||[]), ...rolesOf(code)].some(value => value.toLocaleLowerCase(lang).includes(term))));
    counter.textContent = term || field ? tr([`${fields.length} мамандық табылды`, `Найдено: ${fields.length}`, `${fields.length} found`]) : '';
    fields.sort((a, b) => {
      const difference = queryMode ? (interestMatch(b[2]) ?? -1) - (interestMatch(a[2]) ?? -1) : 0;
      return difference || a[0].localeCompare(b[0], 'en', { numeric: true });
    });
    grid.innerHTML = fields.map(item => card(item, term)).join('') || `<li>${tr(['Ештеңе табылмады. Басқа сөзбен іздеп көр.','Ничего не найдено. Попробуй другое слово.','No matches. Try another word.'])}</li>`;
  }
  query.oninput=draw
  query.onkeydown = (event) => { if (event.key === 'Enter') { query.blur(); jump(); } };
  root.querySelector('.cc-fields')?.addEventListener('click', ({ target }) => {
    const button = target.closest('button');
    if (!button) return;
    field = button.dataset.field;
    root.querySelectorAll('.cc-fields button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    draw();
  });
  const pick = root.querySelector('.cc-pick');
  if (pick) {
    let last;
    const another = () => {
      let next;
      do next = groups[Math.floor(Math.random() * groups.length)]; while (next === last);
      last = next;
      pick.firstElementChild.innerHTML = `<ol>${card(next).replace('loading="lazy" ', '')}</ol>`;
    };
    pick.querySelector('button').onclick = another;
    another();
  }
  draw()
  if (!careerIndex) loadIndex().then(data => { if (data && grid.isConnected) draw(); });
}
