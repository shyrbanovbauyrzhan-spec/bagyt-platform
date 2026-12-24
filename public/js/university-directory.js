import { getLang, tr } from './i18n.js?v=84';
import { universityProfiles } from './spec/university-profiles.js?v=75';
import { universityInfo, cityRu } from './spec/university-info.js?v=86';
import { universityFacts } from './spec/university-facts.js?v=86';
import { bars, diplomas, icon, parts } from './visuals.js?v=86';
import { grantLabels, quotaTable } from './spec/grant-visuals.js';

const e = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch]);
const fmt = value => Number.isFinite(value) ? value.toLocaleString(
  getLang() === 'en' ? 'en-GB' : 'ru-RU'
) : '—';
const label = (kk, ru, en) => tr([kk, ru, en]);
const href = id => '#/universities/' + encodeURIComponent(id);
const official = (url, title) => /^https?:\/\//i.test(url || '')
  ? `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a>` : '';
const dataCache = new Map();
function load(name) {
  if (!dataCache.has(name)) {
    const request = fetch(new URL('./spec/' + name + '?v=76', import.meta.url)).then(response => {
      if (!response.ok) throw new Error('University data unavailable');
      return response.json();
    }).catch(error => { dataCache.delete(name); throw error; });
    dataCache.set(name, request);
  }
  return dataCache.get(name);
}
const universityName = (id, item) => { const [kk, ru] = universityInfo[id] || []; return label(kk, ru, ru) || item.name; };
const regions = { 'ЗКО':'Батыс Қазақстан облысы', 'Туркестанская обл.':'Түркістан облысы', 'Улытауская обл.':'Ұлытау облысы',
  'Карагандинская обл.':'Қарағанды облысы', 'Актюбинская обл.':'Ақтөбе облысы', 'Абайская обл.':'Абай облысы' };
const humanPlace = item => {
  const place = (item.city || item.region || '').replace(/^г\.\s*/, '');
  return getLang() === 'kk' ? regions[place] || place : cityRu[place] || place;
};
const groupTitle = (groups, key) => tr(groups[key]) || key;
const linksSections = [
  ['#/specialties', ['Мамандықтар','Профессии','Careers']],
  ['#/universities', ['Университеттер','Университеты','Universities']],
  ['#/abroad', ['Шетелде оқу','Учёба за рубежом','Study abroad']],
  ['#/grants', ['Грант және ҰБТ','Грант и ЕНТ','Grants and UNT']],
  ['#/applicant', ['Талапкер','Абитуриент','Applicants']],
];
export const compareNav = active => `<nav class="tp-quick" aria-label="${label('Оқу бағытын таңдау','Выбор обучения','Study navigation')}">${linksSections.map(([address, title]) =>
  `<a class="btn ghost ${active===address ? 'tp-active' : ''}" href="${address}" ${active===address?'aria-current="page"':''}>${tr(title)}</a>`).join('')}</nav>`;
function photo(id) {
  const value = universityProfiles[id]?.photo;
  if (!value) return '';
  return `<figure class="tp-university-photo"><img src="${e(value.path)}" width="900" height="600" loading="lazy" decoding="async" alt="${label('Университет ғимараты','Здание университета','University building')}"><figcaption>${official(value.source,value.creator)} · ${official('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')} · ${label('Сурет кішірейтілген','Уменьшено и преобразовано в WebP','Resized and converted to WebP')}</figcaption></figure>`;
}

/** The card that leads to the double-degree page; also stands on the applicant page. */
export const doubleCard = (count = Object.values(universityFacts).filter(x=>x.dual).length) => `<a class="surface dd-link" href="#/universities/double">${diplomas}<span><b>${label('Қос диплом: бір оқу, екі диплом','Двойной диплом: одна учёба, два диплома','Double degree: one course, two diplomas')}</b><small>${label(`${count} университетте бар. Қалай түсетінін қара`,`Есть в ${count} вузах. Узнай, как поступить`,`At ${count} universities. See how to get in`)} →</small></span></a>`;

let onlyDual = false, city = '';
function catalog(root, index) {
  const entries = Object.entries(index.universities).sort(([a],[b]) => Number(a)-Number(b));
  // Cities by the number of universities, so the ones most students look for come first.
  const count = {};
  for (const [,u] of entries) count[humanPlace(u)] = (count[humanPlace(u)]||0)+1;
  const places = Object.keys(count).filter(Boolean).sort((a,b)=>count[b]-count[a]||a.localeCompare(b,getLang()));
  if (!count[city]) city = '';
  const dualCount = entries.filter(([id])=>universityFacts[id]?.dual).length;
  const choices = [...new Set(entries.flatMap(([,u])=>u.groups))].sort();
  root.innerHTML = `<div class="tp-wrap">${compareNav('#/universities')}
    <header class="surface pad tp-hero"><h1>${label('Қазақстан университеттері','Университеты Казахстана','Universities in Kazakhstan')}</h1>
      <p>${label('Қаланы бас, сол қаладағы университеттер шығады. Сол жақтағы сан университеттің ресми коды.','Нажми на город и увидишь его вузы. Слева стоит официальный код вуза.','Tap a city to see its universities. The number on the left is the official university code.')}</p></header>
    <section class="surface pad tp-city"><h2>${label('Қай қалада оқығың келеді?','В каком городе хочешь учиться?','Which city do you want to study in?')}</h2>
      <div class="tp-cities">${['',...places].map(place=>`<button type="button" class="btn ghost" data-city="${e(place)}">${place?e(place):label('Барлық қала','Все города','All cities')} <small>${place?count[place]:entries.length}</small></button>`).join('')}</div></section>
    ${doubleCard(dualCount)}
    <details class="surface pad tp-more" ${innerWidth>620||onlyDual?'open':''}><summary>${label('Аты не мамандығы бойынша іздеу','Поиск по названию или профессии','Search by name, code or field')}</summary><div class="tp-filters">
      <label>${label('Университеттің аты немесе коды','Название или код вуза','Name or university code')}<input type="search" id="univ-query" autocomplete="off"></label>
      <label>${label('Мамандық тобы','Группа программ','Programme group')}<select id="univ-group"><option value="">${label('Барлығы','Все','All')}</option>${choices.map(code=>`<option value="${e(code)}">${e(code)} · ${e(groupTitle(index.groups,code))}</option>`).join('')}</select></label>
      <label class="tp-check"><input type="checkbox" id="univ-dual" ${onlyDual?'checked':''}><span>${label('Тек қос дипломды бағдарламасы барлар','Только с программой двух дипломов','Only with a double-degree programme')}</span></label>
    </div></details><p class="muted" id="univ-count" role="status"></p><ol class="tp-univ-list" id="univ-rows"></ol>
    <button type="button" class="btn ghost" id="univ-more">${label('Тағы көрсету','Показать ещё','Show more')}</button>
    <section class="surface pad"><h2>${label('Шетелге оқуға түсу','Поступление за границу','Studying abroad')}</h2><p>${label('Он елдің гранты, бағасы мен мерзімі, біздің аттестатпен қалай түсетінің.','Гранты, цены и сроки десяти стран и как поступить с нашим аттестатом.','Grants, prices and dates for ten countries, and how our certificate works.')}</p><p><a class="btn ghost" href="#/abroad">${label('Елдерді көру','Смотреть страны','See the countries')}</a></p></section>
    <p class="muted">${label('Тізімде осы сайттағы мамандықтарды оқытатын университеттер ғана бар.','Охват — вузы, связанные с группами программ на этом сайте.','Coverage includes universities linked to programme groups on this site.')}</p>
    ${sourceNotes([[label('Университеттер тізімі: EdUser','Список вузов: EdUser','University list: EdUser'),'https://eduser.app/university/']])}</div>`;
  const query=root.querySelector('#univ-query'), group=root.querySelector('#univ-group');
  const rows=root.querySelector('#univ-rows'), more=root.querySelector('#univ-more'), dual=root.querySelector('#univ-dual');
  let batch = 24;
  function refresh() {
    const q=query.value.trim().toLocaleLowerCase(getLang());
    const items=entries.filter(([id,u]) => (!dual.checked||universityFacts[id]?.dual)
      && (!city||humanPlace(u)===city)
      && (!group.value||u.groups.includes(group.value))
      && [universityName(id,u),u.name,id,humanPlace(u)].some(value=>value.toLocaleLowerCase(getLang()).includes(q)));
    for (const button of root.querySelectorAll('[data-city]')) {
      button.classList.toggle('tp-active',button.dataset.city===city);
      button.setAttribute('aria-pressed',button.dataset.city===city);
    }
    root.querySelector('#univ-count').textContent=(city?city+': ':'')+label(`${items.length} университет, коды бойынша реттелген`,`вузов: ${items.length}, по порядку кодов`,`${items.length} universities, ordered by code`);
    rows.innerHTML=items.slice(0,batch).map(([id,u])=>`<li><a class="surface tp-univ-link" href="${href(id)}${group.value?'/' + encodeURIComponent(group.value):''}"><span class="tp-univ-number" title="${label('Университет коды','Код вуза','University code')}">${e(id)}</span><div><strong>${e(universityName(id,u))}</strong><small>${e(humanPlace(u))} · ${u.groups.length} ${label('мамандық тобы','групп программ','programme groups')}${universityFacts[id]?.dual?` · ${label('қос диплом','двойной диплом','double degree')}`:''}</small></div><span aria-hidden="true">→</span></a></li>`).join('');
    more.hidden=items.length<=batch;
  }
  query.addEventListener('input',()=>{batch=24;refresh();});
  dual.addEventListener('change',()=>{onlyDual=dual.checked;});
  for (const button of root.querySelectorAll('[data-city]')) button.onclick=()=>{city=button.dataset.city;batch=24;refresh();};
  for (const input of [group,dual]) input.addEventListener('change',()=>{batch=24;refresh();});
  more.onclick=()=>{batch+=24;refresh();}; refresh();
}

/** Small source list at the end of a page; repeated links and rows without an address are left out. */
function sourceNotes(rows) {
  const links = new Map(rows.filter(([, url]) => url).map(([title, url]) => [title + url, official(url, title)]));
  return `<details class="sp-sources"><summary>${label('Дереккөздер','Источники','Sources')}</summary><ul>${[...links.values()].filter(Boolean).map(link=>`<li>${link}</li>`).join('')}</ul></details>`;
}

function intakes(profile) {
  return [profile.intake, ...(profile.intakeHistory || [])].filter(Boolean);
}

function intakeCards(profile) {
  const labels = {
    undergraduate: label('Бакалавриатқа түскендер','Приняты на бакалавриат','Undergraduate intake'),
    firstYear: label('Бірінші курсқа түскендер','Приняты на первый курс','First-year intake'),
    all: label('Университетке түскендердің жалпы саны','Зачислено по университету','University-wide intake'),
  };
  return intakes(profile).map(row => `<div><strong>${row.approximate ? '≈ ' : ''}${fmt(row.total)}</strong><small>${e(row.title ? tr(row.title) : labels[row.scope || 'undergraduate'])} · ${e(row.year)}</small></div>`).join('');
}

function paidThreshold(profile, group) {
  const heading = label('Ақылыға түсу үшін ҰБТ-дан кемінде','Порог ЕНТ для платного обучения','UNT threshold for paid admission');
  const rules = profile.paid;
  const value = rules?.groups[group];
  if (value == null) return '';
  const score = typeof value === 'number' ? value : value.score;
  const scope = value.title ? ` · ${e(tr(value.title))}` : '';
  const cycle = rules.year || label('қай жылғы екені жазылмаған','год в источнике не указан','source does not state a year');
  return `<p>${heading}${scope} · <b>${fmt(score)}</b> · ${e(cycle)}</p>`;
}

function university(root, index, id, data, selected, maxima) {
  const uni=index.universities[id], editorial=universityProfiles[id] || {};
  const [, , , phone, addressKk, addressRu, email]=universityInfo[id] || [], address=label(addressKk,addressRu,addressRu);
  const records=Object.entries(data).sort(([a],[b])=>a.localeCompare(b));
  const uniqueProgrammes=new Set(records.flatMap(([,item])=>item.programmes.map(([code,title])=>code+'|'+title)));
  const facts=universityFacts[id] || {}, city=humanPlace(uni);
  const winners=records.filter(([,item])=>item.grants).sort(([,a],[,b])=>b.grants[0]-a.grants[0]);
  const names=winners.slice(0,3).map(([key])=>groupTitle(index.groups,key)).join('; ');
  const overview=uni.grants
    ? label(`2026 жылы осында ${fmt(uni.grants)} адам грантпен түсті. Грант ең көп тиген мамандықтар: ${names}.`,`В 2026 году сюда на грант поступили ${fmt(uni.grants)} чел. Больше всего грантов досталось группам: ${names}.`,`In 2026, ${fmt(uni.grants)} people entered on a grant. Most grants went to: ${names}.`)
    : label('2026 жылғы грант иелерінің тізімінен бұл университетке түскендерді таппадық.','В списке обладателей грантов 2026 года поступивших в этот вуз мы не нашли.','We found nobody entering this university in the 2026 list of grant holders.');
  const link=(url,kk,ru,en)=>official(url,label(kk,ru,en));
  const dorm=[facts.dorm&&getLang()!=='en'?e(label(...facts.dorm,'')):'',facts.beds?label(`Барлығы ${fmt(facts.beds)} орын.`,`Всего мест: ${fmt(facts.beds)}.`,`${fmt(facts.beds)} places in total.`):''].filter(Boolean).join(' ')
    || (uni.dorm===true?label('Жатақхана бар.','Общежитие есть.','There is a dormitory.'):ask());
  const factRows=[
    facts.founded&&[icon('calendar')+label('Құрылған жылы','Год основания','Founded'),facts.founded],
    facts.students&&[icon('people')+label('Студенттер саны','Студентов','Students'),studentsText(facts)],
    [icon('coin')+label('Ақылы оқу бағасы','Платное обучение','Tuition'),tuitionText(facts,records)+(facts.src?.tuition?`<small>${link(facts.src.tuition,'Баға беті','Страница с ценами','Price page')}</small>`:'')],
    [icon('house')+label('Жатақхана','Общежитие','Dormitory'),dorm+(facts.src?.dorm?`<small>${link(facts.src.dorm,'Жатақхана туралы','Об общежитии','About the dormitory')}</small>`:'')],
    [icon('shield')+label('Әскери кафедра','Военная кафедра','Military department'),uni.military===true?label('Бар','Есть','Yes'):uni.military===false?label('Жоқ','Нет','No'):ask()],
  ].filter(Boolean);
  const lowest=Math.min(...records.map(([,item])=>item.threshold).filter(Number.isFinite));
  const neighbours=Object.entries(index.universities).filter(([other,row])=>other!==id&&city&&humanPlace(row)===city).sort(([,a],[,b])=>(b.grants||0)-(a.grants||0));
  const tuitionNote=label('Бір жылдық оқу ақысы','Опубликованная стоимость','Published tuition');
  root.innerHTML=`<div class="tp-wrap ag">${compareNav('#/universities')}<a href="#/universities" class="tp-back">← ${label('Барлық университет','Список вузов','University list')}</a>
    <header class="surface pad tp-hero tp-uni-hero"><div><p class="tp-place">${e(humanPlace(uni))} · ${label('коды','Код вуза','University code')} ${e(id)}</p>
    <h1>${e(universityName(id,uni))}</h1><div class="tp-metrics">
      <div><strong>${records.length}</strong><small>${label('мамандық тобы','групп на сайте','groups on this site')}</small></div>
      <div><strong>${uniqueProgrammes.size||'—'}</strong><small>${label('оқу бағдарламасы','программ в каталоге','programmes in catalog')}</small></div>
      ${uni.grants?`<div><strong>${fmt(uni.grants)}</strong><small>${label('грантпен түскендер, 2026','поступили на грант, 2026','grant holders, 2026')}</small></div>`:''}
      ${intakeCards(editorial)}
    </div></div>${photo(id)}</header>
    <section class="surface pad"><h2>${label('Қысқаша','Коротко','At a glance')}</h2>
      ${facts.about&&getLang()!=='en'?`<p>${e(label(...facts.about,''))}</p>`:''}
      <p>${e(overview)}</p>
      ${facts.more&&getLang()!=='en'?`<h3>${label('Кімге қолайлы?','Кому подойдёт?','')}</h3><p>${e(label(...facts.more,''))}</p>`:''}
      <dl class="un-facts">${factRows.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl></section>
    ${pictures(id,index,records,facts)}
    ${facts.dual?dualSection(facts):''}
    <div class="tp-columns">
    <section class="surface pad"><h2>${label('Мұнда не оқытады','Учебные направления','Study areas')}</h2>
      ${editorial.study ? `<ul>${editorial.study.map(item=>`<li>${e(tr(item))}</li>`).join('')}</ul>` : `<p>${label('Төмендегі топтың бірін бассаң, осы университетте не оқуға болатынын көресің.','Открой группу ниже, чтобы посмотреть программы этого вуза.','Open a group below to see study options at this university.')}</p>`}
      ${editorial.note?`<p>${e(tr(editorial.note))}</p>`:''}
    </section><section class="surface pad"><h2>${label('Қабылдау комиссиясы','Приёмная комиссия','Admissions office')}</h2>
      ${address?`<p>${e(address)}</p>`:`<p>${e(humanPlace(uni))}</p>`}
      ${phone?`<p><a href="tel:${phone.replace(/\s/g,'')}">${e(phone)}</a></p>`:''}
      ${email?`<p><a href="mailto:${e(email)}">${e(email)}</a></p>`:''}
      <p>${official(editorial.contact || uni.website, label('Университеттің байланыс беті','Официальные контакты','Official contacts'))}</p>
      ${facts.src?.admission?`<p>${link(facts.src.admission,'Талапкерлерге арналған бет','Страница для абитуриентов','Page for applicants')}</p>`:''}
    </section></div>
    ${facts.dual?'':dualSection(facts)}
    ${grantSection(records,index)}
    <section class="surface pad"><h2>${label('Осы университетке қалай түсемін?','Как сюда поступить?','How do I get in?')}</h2>
      <ol class="ag-steps">
        <li>${label('Төмендегі тізімнен мамандық тобын таңдап, қандай екі бейіндік пән керегін мамандықтың бетінен қара.','Выбери группу программ ниже и посмотри на странице профессии, какие два профильных предмета нужны.','Pick a group below and check the two profile subjects on its page.')}</li>
        <li>${Number.isFinite(lowest)?label(`ҰБТ-дан кемінде ${lowest} балл жина. Кей топта бұдан жоғары балл керек, ол әр топтың ішінде жазылған.`,`Набери на ЕНТ не меньше ${lowest} баллов. Для некоторых групп нужно больше, это указано внутри группы.`,`Score at least ${lowest} on the UNT. Some groups need more; see inside each group.`):label('ҰБТ-дан қанша балл керегін қабылдау комиссиясынан сұра.','Нужный балл ЕНТ уточни в приёмной комиссии.','Ask the admissions office for the UNT score you need.')}</li>
        <li>${label('Грантқа 13–20 шілдеде өтініш бер. Осы университетті таңдауларыңның ішіне қос.','На грант подай заявление 13–20 июля и укажи этот вуз среди своих вариантов.','Apply for a grant on 13–20 July and list this university among your choices.')}</li>
        <li>${label('Ақылы оқысаң, құжатыңды 20 маусым мен 25 тамыз аралығында тапсыр.','На платное подай документы с 20 июня по 25 августа.','For a paid place, submit documents between 20 June and 25 August.')}</li></ol>
      <p class="tp-quick"><a class="btn ghost" href="#/applicant">${label('Барлық қадам мен құжаттар','Все шаги и документы','All steps and documents')}</a><a class="btn ghost" href="#/grants">${label('Балымды тексеру','Проверить мой балл','Check my score')}</a></p></section>
    <section class="surface pad"><h2>${label('Мамандықтар мен өту балдары','Программы и проходные баллы','Programmes and admission scores')}</h2>
      <p class="muted">${label('Әр топты бассаң, құжат тапсыруға керек балды, өткен жылдары грант алғандардың балын және оқу ақысын көресің.','Порог подачи, балл обладателя гранта прошлых лет и стоимость указаны отдельно.','Application thresholds, historical grant scores and tuition are shown separately.')}</p>
      ${records.map(([key,item])=>`<details class="tp-programme" ${selected===key?'open':''}><summary><b>${e(key)}</b> <span>${e(groupTitle(index.groups,key))}</span></summary>
        <div class="tp-programme-inner">
        ${item.programmes.length?`<ul>${item.programmes.map(([code,title,titleKk])=>`<li><b>${e(code)}</b> · ${e(getLang()==='kk'&&titleKk||title)}</li>`).join('')}</ul>`:''}
        ${paidThreshold(editorial,key)}
        <p>${label('Құжат тапсыруға керек балл','Балл для подачи документов','Score needed to apply')} · <b>${fmt(item.threshold)}</b></p>
        ${item.grants?`<p>${label('2026 жылы грантпен түскендер','Поступили на грант в 2026 году','Grant holders in 2026')} · <b>${fmt(item.grants[0])}</b>${item.grants[1]?` · ${label('ең төменгі балл','минимальный балл','lowest score')} <b>${fmt(item.grants[1])}</b>`:''}</p>`:''}
        <p>${e(tuitionNote)} · ${item.tuition?`<b>${fmt(item.tuition[0])} ₸</b> · ${item.tuition[1]}–${item.tuition[1]+1}`:item.price?e(tr(item.price[0])):ask()}</p>
        ${item.quotas.length?Object.entries(grantLabels).filter(([kind])=>item.quotas.some(row=>row[0]===kind)).map(([kind,title])=>`<h3>${e(tr(title))}</h3>${quotaTable(item.quotas.filter(row=>row[0]===kind).map(([,year,min,gen,count])=>[year,id,uni.name,min,gen,count]),maxima[key]?.[kind],{school:false})}`).join(''):item.grants?'':`<p>${label('2026 жылғы тізімде бұл топқа грантпен түскен адам жоқ.','В списке 2026 года по этой группе нет обладателей гранта.','The 2026 list has no grant holders in this group.')}</p>`}
        <p><a href="#/specialties/${encodeURIComponent(key)}">${label('Мамандық туралы толық оқу','Профессия и общие результаты','Career and general outcomes')} →</a></p>
        </div></details>`).join('')}
    </section>
    ${neighbours.length?`<section class="surface pad"><h2>${label('Осы қаладағы басқа университеттер','Другие вузы этого города','Other universities in this city')}</h2><ul class="un-near">${neighbours.slice(0,12).map(([other,row])=>`<li><a href="${href(other)}">${e(universityName(other,row))}</a></li>`).join('')}</ul></section>`:''}
    ${sourceNotes([
      ...(facts.src?[[label('Университет туралы','Об университете','About the university'),facts.src.about],[label('Жатақхана','Общежитие','Dormitory'),facts.src.dorm],[label('Оқу бағасы','Стоимость обучения','Tuition'),facts.src.tuition],[label('Оқу бағасы, анықтама не жаңалық','Стоимость обучения, справочник или новости','Tuition, catalogue or news'),facts.src.fee],[label('Университет анықтамасы: Alfarabius','Справочник вузов: Alfarabius','University catalogue: Alfarabius'),facts.src.ref],[label('Студенттер саны','Число студентов','Student numbers'),facts.src.count]]:[]),
      ...(facts.dual||[]).map(row=>[label('Қос диплом','Двойной диплом','Double degree'),row[4]]),
      winners.length?[label('2026 жылғы грант иелері: GrantKZ','Обладатели грантов 2026: GrantKZ','2026 grant holders: GrantKZ'),'https://grantkz.com/']:[],
      ...records.filter(([,item])=>item.price).map(([,item])=>[label('Оқу бағасы','Стоимость обучения','Tuition'),item.price[1]]),
      ...intakes(editorial).map(row=>[`${label('Түскендер саны','Число зачисленных','Intake')}, ${row.year}`,row.source]),
      [label('Оқу бағыттары','Учебные направления','Study areas'),editorial.study&&(editorial.studySource||editorial.programs)],
      [label('Қабылдау ережесі','Правила приёма','Admission rules'),editorial.note&&editorial.noteSource],
      ...Object.entries(editorial.paid?.groups||{}).map(([,value])=>[label('Ақылыға түсу балы','Порог для платного обучения','Paid admission threshold'),value.source||editorial.paid.source||editorial.programs]),
      ...records.filter(([,item])=>item.tuition).map(([,item])=>[label('Оқу ақысы','Стоимость обучения','Tuition'),item.tuition[2]]),
      [label('Балл, грант және квота: EdUser','Баллы, гранты и квоты: EdUser','Scores, grants and quotas: EdUser'),'https://eduser.app/university/'],
    ])}</div>`;
  scorePicker(root,index,records);
}
const rankOf = (index,id) => Object.values(index.universities).filter(u=>(u.grants||0)>(index.universities[id].grants||0)).length+1;
/** The university in pictures: which fields took the grants, how its price stands among the others, who studies free. */
function pictures(id, index, records, facts) {
  const blocks=[], total=index.universities[id].grants, all=Object.keys(index.universities).length;
  const winners=records.filter(([,item])=>item.grants).sort(([,a],[,b])=>b.grants[0]-a.grants[0]);
  if (winners.length>1) blocks.push(`<div><h3>${icon('cap')}${label('Грант қай мамандыққа көп тиді?','Каким профессиям досталось больше грантов?','Which fields got the most grants?')}</h3>
    ${bars(winners.slice(0,5).map(([key,item])=>[e(groupTitle(index.groups,key)),item.grants[0],fmt(item.grants[0])]))}
    <p class="ag-note">${label(`2026 жылы грантпен түскендердің саны бойынша ${all} университеттің ішінде ${rankOf(index,id)}-орында.`,`По числу поступивших на грант в 2026 году ${rankOf(index,id)}-е место среди ${all} вузов.`,`Number ${rankOf(index,id)} of ${all} universities by grant holders in 2026.`)}</p></div>`);
  const prices=Object.values(universityFacts).map(x=>x.fee?.[0]).filter(Boolean).sort((a,b)=>a-b);
  if (facts.fee) {
    const own=facts.fee[0], middle=prices[Math.floor(prices.length/2)], cheaper=prices.filter(x=>x<own).length;
    blocks.push(`<div><h3>${icon('coin')}${label('Бағасы басқалармен салыстырғанда','Цена рядом с другими вузами','Its price beside the others')}</h3>
      ${bars([[label('Ең арзан университет','Самый дешёвый вуз','The cheapest university'),prices[0],fmt(prices[0])+' ₸'],[`<strong>${label('Осы университет','Этот вуз','This university')}</strong>`,own,fmt(own)+' ₸'],[label('Дәл ортадағы баға','Цена посередине списка','The middle price'),middle,fmt(middle)+' ₸']])}
      <p class="ag-note">${label(`Бір жылдық ең төменгі баға салыстырылды. Бағасы белгілі ${prices.length} университеттің ішінде бұдан арзаны: ${cheaper}.`,`Сравнили самую низкую цену за год. Из ${prices.length} вузов с известной ценой дешевле: ${cheaper}.`,`Lowest yearly prices compared. ${cheaper} of ${prices.length} universities with a known price are cheaper.`)}</p></div>`);
  }
  if (facts.free&&facts.students&&facts.free<facts.students) blocks.push(`<div><h3>${icon('people')}${label('Қанша студент тегін оқиды?','Сколько студентов учится бесплатно?','How many study free?')}</h3>
    ${parts([[label('Грантпен','На гранте','On a grant'),facts.free,2,Math.round(facts.free/facts.students*100)+' %'],[label('Ақылы','Платно','Paid'),facts.students-facts.free,1,100-Math.round(facts.free/facts.students*100)+' %']])}</div>`);
  const scored=winners.filter(([,item])=>item.grants[1]);
  if (scored.length>1) blocks.push(`<div id="un-score"><h3>${icon('search')}${label('Балыңмен қайсысына жетер едің?','Куда хватило бы твоего балла?','Where would your score be enough?')}</h3>
    <label>${label('ҰБТ балың','Твой балл ЕНТ','Your UNT score')}: <output>90</output><input type="range" min="50" max="140" value="90"></label><p role="status"></p><ul></ul>
    <p class="ag-note">${label('2026 жылғы ең төменгі балдармен салыстырылды, биыл басқаша болуы мүмкін.','Сравнение с минимальными баллами 2026 года, в этом году они могут измениться.','Compared with the lowest scores of 2026; this year may differ.')}</p></div>`);
  return blocks.length?`<section class="surface pad"><h2>${label('Сандар не дейді?','Что говорят цифры?','What do the numbers say?')}</h2><div class="v-grid">${blocks.join('')}</div></section>`:'';
}
function scorePicker(root, index, records) {
  const box=root.querySelector('#un-score');
  if (!box) return;
  const rows=records.filter(([,item])=>item.grants?.[1]).sort(([,a],[,b])=>b.grants[1]-a.grants[1]), input=box.querySelector('input');
  const refresh=()=>{
    const score=+input.value, open=rows.filter(([,item])=>item.grants[1]<=score);
    box.querySelector('output').textContent=score;
    box.querySelector('[role=status]').textContent=open.length?label(`Балың жететін топтар: ${open.length}, барлығы ${rows.length}`,`Хватило бы на ${open.length} из ${rows.length} групп:`,`Enough for ${open.length} of ${rows.length} groups:`)
      :label(`2026 жылы бұл балл жетпеді. Ең төменгісі ${rows.at(-1)[1].grants[1]} болған.`,`В 2026 году этого балла не хватило. Минимум был ${rows.at(-1)[1].grants[1]}.`,`Not enough in 2026. The lowest was ${rows.at(-1)[1].grants[1]}.`);
    box.querySelector('ul').innerHTML=open.slice(0,6).map(([key,item])=>`<li><a href="#/specialties/${encodeURIComponent(key)}">${e(groupTitle(index.groups,key))}</a> <b>${item.grants[1]}</b></li>`).join('');
  };
  input.oninput=refresh; refresh();
}
function studentsText(facts) {
  const about=facts.src?.count?label('шамамен ','примерно ','about '):'';
  return about+fmt(facts.students)+(facts.free&&facts.src?.count?`<small>${label(`Оның ${fmt(facts.free)} студенті грантпен оқиды`,`Из них на гранте ${fmt(facts.free)}`,`${fmt(facts.free)} of them hold a grant`)}</small>`:'');
}
function dualSection(facts) {
  const rows=facts.dual;
  const intro=label('Оқудың бір бөлігін осында, бір бөлігін серіктес университетте өтесің. Соңында екі университеттің де дипломын аласың.','Часть учёбы проходит здесь, часть в вузе-партнёре. В конце получаешь дипломы обоих вузов.','You study partly here and partly at a partner university, and receive diplomas from both.');
  const questions=[
    label('Шетелдегі оқудың ақысын кім төлейді, грант оны жаба ма?','Кто платит за учёбу за границей, покрывает ли её грант?','Who pays for the time abroad, and does a grant cover it?'),
    label('Тілді қай деңгейде білу керек, қандай сертификат сұрайды?','Какой уровень языка нужен и какой сертификат просят?','What language level and certificate are required?'),
    label('Қай курста барасың, неше семестр оқисың?','На каком курсе едешь и на сколько семестров?','In which year do you go, and for how many semesters?'),
    label('Биыл бұл бағдарламаға қанша адам алады?','Сколько человек возьмут в этом году?','How many students are taken this year?'),
  ];
  return `<section class="surface pad" id="un-dual"><h2>${label('Қос дипломды бағдарлама','Программа двух дипломов','Double-degree programmes')}</h2>
    ${rows?`<p>${intro}</p><ul class="un-dual">${rows.map(([kk,ru,whatKk,whatRu])=>`<li><b>${e(label(kk,ru,ru))}</b><span>${whatKk?e(label(whatKk,whatRu,whatRu)):label('Қай мамандыққа арналғанын университеттен сұра.','На каких специальностях, уточни в вузе.','Ask the university which programmes it covers.')}</span></li>`).join('')}</ul>
    <p><a href="#/universities/double">${label('Қос диплом туралы толық оқу','Подробно о двойном дипломе','More about double degrees')} →</a></p>
    <h3>${label('Таңдамас бұрын мынаны сұра','Что спросить до поступления','Ask before you choose')}</h3><ul class="ag-list">${questions.map(text=>`<li>${text}</li>`).join('')}</ul>`
    :`<p>${label('Бұл университеттің бакалавриатында қос диплом беретін бағдарлама бар-жоғын біз таба алмадық.','Мы не нашли сведений о программах двух дипломов в бакалавриате этого вуза.','We found no information on bachelor’s double degrees here.')} ${label('Қызықтырса, қабылдау комиссиясынан сұра: серіктестер жыл сайын өзгеріп отырады.','Если тебе это интересно, спроси в приёмной комиссии: партнёры меняются каждый год.','If you are interested, ask the admissions office: partners change every year.')}</p>
    <p><a href="#/universities/double">${label('Қос дипломы бар университеттерді көру','Вузы с двойным дипломом','Universities with double degrees')} →</a></p>`}</section>`;
}
const more = 8;
function grantSection(records, index) {
  const rows=records.filter(([,item])=>item.grants).sort(([,a],[,b])=>b.grants[0]-a.grants[0]);
  if (!rows.length) return '';
  const line=([key,{grants:[count,general,rural]}])=>`<tr><td><a href="#/specialties/${encodeURIComponent(key)}">${e(groupTitle(index.groups,key))}</a></td><td>${fmt(count)}</td><td>${general?fmt(general):rural?'':'—'}${rural?`<small>${label('ауыл квотасы','сельская квота','rural quota')} ${fmt(rural)}</small>`:''}</td></tr>`;
  const table=list=>`<div class="ag-scroll un-grants"><table><thead><tr><th>${label('Мамандық тобы','Группа программ','Group')}</th><th>${label('Грант','Грантов','Grants')}</th><th>${label('Ең төменгі балл','Минимальный балл','Lowest score')}</th></tr></thead><tbody>${list.map(line).join('')}</tbody></table></div>`;
  return `<section class="surface pad"><h2>${label('2026 жылы грантпен кімдер түсті?','Кто поступил на грант в 2026 году?','Who won grants here in 2026?')}</h2>
    <p>${label('Қай мамандыққа қанша адам грантпен түскенін және ең төменгі балды көрсеттік. Биылғы балдар басқа болуы мүмкін.','Сколько человек прошло на грант по каждой группе и с каким минимальным баллом. В новом году баллы могут измениться.','How many people won a grant in each group and the lowest score. Scores may change this year.')}</p>
    ${table(rows.slice(0,more))}${rows.length>more?`<details class="tp-programme"><summary>${label(`Тағы ${rows.length-more} топ`,`Остальные группы: ${rows.length-more}`,`${rows.length-more} more`)}</summary><div class="tp-programme-inner">${table(rows.slice(more))}</div></details>`:''}
    <p class="ag-note">${label('Сызықша тұрса, балы жарияланған тізімде жоқ.','Прочерк означает, что балла нет в опубликованном списке.','A dash means the published list gives no score.')}</p></section>`;
}
const ask = () => label('Университет сайтында жарияланбаған. Қабылдау комиссиясынан сұра.','На сайте вуза не опубликовано. Спроси в приёмной комиссии.','Not published on the university’s site. Ask the admissions office.');
function tuitionText(facts, records) {
  const prices=records.map(([,item])=>item.tuition).filter(Boolean), [low,high,year]=facts.fee || [];
  const money=(a,b,when)=>`<b>${b===0?label(`${fmt(a)} ₸-ден басталады`,`от ${fmt(a)} ₸`,`from ${fmt(a)} ₸`):a===b?`${fmt(a)} ₸`:`${fmt(a)} – ${fmt(b)} ₸`}</b> ${label('жылына','в год','a year')}${when?`, ${e(when)}`:''}`;
  if (low) return money(low,high,year)+(year?'':`<small>${label('Қай оқу жылына екені көрсетілмеген, нақтылап ал.','Учебный год не указан, уточни.','The source gives no academic year; please check.')}</small>`);
  if (prices.length) { const all=prices.map(x=>x[0]), when=prices[0][1]; return money(Math.min(...all),Math.max(...all),`${when}–${when+1}`)+`<small>${label('Төмендегі әр топтың ішінде нақты бағасы жазылған.','Точная цена указана внутри каждой группы ниже.','The exact price is inside each group below.')}</small>`; }
  // The same price can be worded two ways in different groups, for example with and without the word "programmes".
  const same=text=>text.replace(/\s*(бағдарламалары|программы|программ|programmes)/gi,'');
  const texts=[...new Map(records.map(([,item])=>item.price).filter(Boolean).map(([text])=>[same(tr(text)),tr(text)])).values()];
  if (texts.length) return texts.slice(0,4).map(e).join('<br>');
  return facts.src?.tuition ? label('Бағасын университет өз сайтында жариялайды.','Цены опубликованы на сайте вуза.','Prices are on the university’s site.') : ask();
}
export async function showUniversities(root, id, selected) {
  const page=location.hash;
  if (id==='double') {
    const { doubleDegree } = await import('./double-degree.js?v=86');
    if (page===location.hash) doubleDegree(root,compareNav('#/universities'));
    return;
  }
  const index=await load('university-index.json');
  if (page!==location.hash) return;
  if (!id || !Object.hasOwn(index.universities,id)) { catalog(root,index);return; }
  const [data,maxima]=await Promise.all([load('university-records-'+Number(id)%5+'.json'),load('quota-maxima.json')]);
  if (page!==location.hash) return;
  university(root,index,id,data[id] || {},selected,maxima);
}
