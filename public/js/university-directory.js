import { getLang, tr } from './i18n.js?v=39';
import { universityProfiles } from './spec/university-profiles.js?v=75';
import { universityInfo, cityRu } from './spec/university-info.js';
import { grantLabels, quotaTable } from './spec/grant-visuals.js';

const e = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch]);
const fmt = value => Number.isFinite(value) ? value.toLocaleString(
  {kk:'kk-KZ',ru:'ru-KZ',en:'en-GB'}[getLang()] || 'kk-KZ'
) : '—';
const label = (kk, ru, en) => tr([kk, ru, en]);
const href = id => '#/universities/' + encodeURIComponent(id);
const official = (url, title) => /^https?:\/\//i.test(url || '')
  ? `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a>` : '';
const dataCache = new Map();
function load(name) {
  if (!dataCache.has(name)) {
    const request = fetch(new URL('./spec/' + name + '?v=75', import.meta.url)).then(response => {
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
  ['#/grants', ['Грант және ҰБТ','Грант и ЕНТ','Grants and UNT']],
  ['#/applicant', ['Талапкер','Абитуриент','Applicants']],
];
export const compareNav = active => `<nav class="ad-quick" aria-label="${label('Оқу бағытын таңдау','Выбор обучения','Study navigation')}">${linksSections.map(([address, title]) =>
  `<a class="btn ghost ${active===address ? 'ad-active' : ''}" href="${address}" ${active===address?'aria-current="page"':''}>${tr(title)}</a>`).join('')}</nav>`;
function photo(id) {
  const value = universityProfiles[id]?.photo;
  if (!value) return '';
  return `<figure class="ad-university-photo"><img src="${e(value.path)}" width="900" height="600" loading="lazy" decoding="async" alt="${label('Университет ғимараты','Здание университета','University building')}"><figcaption>${official(value.source,value.creator)} · ${official('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')} · ${label('Сурет кішірейтілген','Уменьшено и преобразовано в WebP','Resized and converted to WebP')}</figcaption></figure>`;
}

function catalog(root, index) {
  const entries = Object.entries(index.universities).sort(([a,x],[b,y]) => universityName(a,x).localeCompare(universityName(b,y),getLang()));
  const places = [...new Set(entries.map(([,u])=>humanPlace(u)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,getLang()));
  const choices = [...new Set(entries.flatMap(([,u])=>u.groups))].sort();
  root.innerHTML = `<div class="ad-wrap">${compareNav('#/universities')}
    <header class="surface pad ad-hero"><h1>${label('Қазақстан университеттері','Университеты Казахстана','Universities in Kazakhstan')}</h1>
      <p>${label('Қалаңды және не оқығың келетінін таңда. Университетті ашсаң, мамандықтарын, өту балын және оқу ақысын көресің.','Выбери город и направление. Сравни программы, условия поступления и стоимость в профилях вузов.','Choose a location and study field. Compare programmes, entry requirements and costs in each university profile.')}</p></header>
    <section class="surface pad ad-filters">
      <label>${label('Университеттің аты немесе коды','Название или код вуза','Name or university code')}<input type="search" id="univ-query" autocomplete="off"></label>
      <label>${label('Қала немесе облыс','Город или регион','City or region')}<select id="univ-place"><option value="">${label('Барлығы','Все','All')}</option>${places.map(place=>`<option>${e(place)}</option>`).join('')}</select></label>
      <label>${label('Мамандық тобы','Группа программ','Programme group')}<select id="univ-group"><option value="">${label('Барлығы','Все','All')}</option>${choices.map(code=>`<option value="${e(code)}">${e(code)} · ${e(groupTitle(index.groups,code))}</option>`).join('')}</select></label>
    </section><p class="muted" id="univ-count" role="status"></p><ol class="ad-univ-list" id="univ-rows"></ol>
    <button type="button" class="btn ghost" id="univ-more">${label('Тағы көрсету','Показать ещё','Show more')}</button>
    <p class="muted">${label('Тізімде BAĞYT-тағы мамандықтарды оқытатын университеттер ғана бар.','Охват — вузы, связанные с группами программ в BAĞYT.','Coverage includes universities linked to programme groups in BAĞYT.')}</p>
    ${sourceNotes([[label('Университеттер тізімі: EdUser','Список вузов: EdUser','University list: EdUser'),'https://eduser.app/university/']])}</div>`;
  const query=root.querySelector('#univ-query'), place=root.querySelector('#univ-place'), group=root.querySelector('#univ-group');
  const rows=root.querySelector('#univ-rows'), more=root.querySelector('#univ-more');
  let batch = 24;
  function refresh() {
    const q=query.value.trim().toLocaleLowerCase(getLang());
    const items=entries.filter(([id,u]) => (!place.value||humanPlace(u)===place.value)
      && (!group.value||u.groups.includes(group.value))
      && [universityName(id,u),u.name,id,humanPlace(u)].some(value=>value.toLocaleLowerCase(getLang()).includes(q)));
    root.querySelector('#univ-count').textContent=label(`${items.length} университет табылды`,`Найдено вузов — ${items.length}`,`Universities found — ${items.length}`);
    rows.innerHTML=items.slice(0,batch).map(([id,u],i)=>`<li><a class="surface ad-univ-link" href="${href(id)}${group.value?'/' + encodeURIComponent(group.value):''}"><span class="ad-univ-number">${i+1}</span><div><strong>${e(universityName(id,u))}</strong><small>${e(humanPlace(u))} · ${e(id)} · ${u.groups.length} ${label('мамандық тобы','групп программ','programme groups')}</small></div><span aria-hidden="true">→</span></a></li>`).join('');
    more.hidden=items.length<=batch;
  }
  query.addEventListener('input',()=>{batch=24;refresh();});
  for (const input of [place,group]) input.addEventListener('change',()=>{batch=24;refresh();});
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
  if (value == null) return `<p class="muted">${heading} · ${label('нақты балды әлі тексеріп жатырмыз','официальное значение пока не подтверждено','official threshold pending verification')}</p>`;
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
  const tuitionNote=label('Бір жылдық оқу ақысы','Опубликованная стоимость','Published tuition');
  root.innerHTML=`<div class="ad-wrap">${compareNav('#/universities')}<a href="#/universities" class="ad-back">← ${label('Барлық университет','Список вузов','University list')}</a>
    <header class="surface pad ad-hero ad-uni-hero"><div><p class="ad-place">${e(humanPlace(uni))} · ${label('коды','Код вуза','University code')} ${e(id)}</p>
    <h1>${e(universityName(id,uni))}</h1><div class="ad-metrics">
      <div><strong>${records.length}</strong><small>${label('мамандық тобы','групп в BAĞYT','groups in BAĞYT')}</small></div>
      <div><strong>${uniqueProgrammes.size||'—'}</strong><small>${label('оқу бағдарламасы','программ в каталоге','programmes in catalog')}</small></div>
      ${intakeCards(editorial)}
    </div></div>${photo(id)}</header>
    <div class="ad-columns">
    <section class="surface pad"><h2>${label('Мұнда не оқытады','Учебные направления','Study areas')}</h2>
      ${editorial.study ? `<ul>${editorial.study.map(item=>`<li>${e(tr(item))}</li>`).join('')}</ul>` : `<p>${label('Төмендегі топтың бірін бассаң, осы университетте не оқуға болатынын көресің.','Открой группу ниже, чтобы посмотреть программы этого вуза.','Open a group below to see study options at this university.')}</p>`}
      ${editorial.note?`<p>${e(tr(editorial.note))}</p>`:''}
      ${!intakes(editorial).some(row => row.year === '2025–2026' && row.scope !== 'programme')?`<p class="muted">${label('2025–2026 оқу жылында қанша адам түскенін әлі нақтылап жатырмыз.','Число зачисленных в 2025–2026 учебном году пока не подтверждено.','The 2025–2026 intake has not yet been confirmed.')}</p>`:''}
    </section><section class="surface pad"><h2>${label('Қабылдау комиссиясы','Приёмная комиссия','Admissions office')}</h2>
      ${address?`<p>${e(address)}</p>`:`<p>${e(humanPlace(uni))}</p>`}
      ${phone?`<p><a href="tel:${phone.replace(/\s/g,'')}">${e(phone)}</a></p>`:''}
      ${email?`<p><a href="mailto:${e(email)}">${e(email)}</a></p>`:''}
      <p>${official(editorial.contact || uni.website, label('Университеттің байланыс беті','Официальные контакты','Official contacts'))}</p>
      ${uni.dorm===true?`<p>${label('Жатақхана бар','Есть общежитие','Dormitory available')}</p>`:''}
      ${uni.military===true?`<p>${label('Әскери кафедра бар','Есть военная кафедра','Military department available')}</p>`:''}
    </section></div>
    <section class="surface pad"><h2>${label('Мамандықтар мен өту балдары','Программы и проходные баллы','Programmes and admission scores')}</h2>
      <p class="muted">${label('Әр топты бассаң, құжат тапсыруға керек балды, өткен жылдары грант алғандардың балын және оқу ақысын көресің.','Порог подачи, балл обладателя гранта прошлых лет и стоимость указаны отдельно.','Application thresholds, historical grant scores and tuition are shown separately.')}</p>
      ${records.map(([key,item])=>`<details class="ad-programme" ${selected===key?'open':''}><summary><b>${e(key)}</b> <span>${e(groupTitle(index.groups,key))}</span></summary>
        <div class="ad-programme-inner">
        ${item.programmes.length?`<ul>${item.programmes.map(([code,title,titleKk])=>`<li><b>${e(code)}</b> · ${e(getLang()==='kk'&&titleKk||title)}</li>`).join('')}</ul>`:''}
        ${paidThreshold(editorial,key)}
        <p>${label('Құжат тапсыруға керек балл','Балл для подачи документов','Score needed to apply')} · <b>${fmt(item.threshold)}</b></p>
        <p>${e(tuitionNote)} · ${item.tuition?`${fmt(item.tuition[0])} ₸ · ${item.tuition[1]}–${item.tuition[1]+1}`:'—'}</p>
        ${item.quotas.length?Object.entries(grantLabels).filter(([kind])=>item.quotas.some(row=>row[0]===kind)).map(([kind,title])=>`<h3>${e(tr(title))}</h3>${quotaTable(item.quotas.filter(row=>row[0]===kind).map(([,year,min,gen,count])=>[year,id,uni.name,min,gen,count]),maxima[key]?.[kind],{school:false})}`).join(''):`<p class="muted">${label('Бұл топ бойынша осы университетте грант алғандар туралы дерек жоқ.','Отдельные результаты для этой пары вуз–группа отсутствуют.','Specific competition results are unavailable for this university and group.')}</p>`}
        <p><a href="#/specialties/${encodeURIComponent(key)}">${label('Мамандық туралы толық оқу','Профессия и общие результаты','Career and general outcomes')} →</a></p>
        </div></details>`).join('')}
    </section>
    ${sourceNotes([
      ...intakes(editorial).map(row=>[`${label('Түскендер саны','Число зачисленных','Intake')}, ${row.year}`,row.source]),
      [label('Оқу бағыттары','Учебные направления','Study areas'),editorial.study&&(editorial.studySource||editorial.programs)],
      [label('Қабылдау ережесі','Правила приёма','Admission rules'),editorial.note&&editorial.noteSource],
      ...Object.entries(editorial.paid?.groups||{}).map(([,value])=>[label('Ақылыға түсу балы','Порог для платного обучения','Paid admission threshold'),value.source||editorial.paid.source||editorial.programs]),
      ...records.filter(([,item])=>item.tuition).map(([,item])=>[label('Оқу ақысы','Стоимость обучения','Tuition'),item.tuition[2]]),
      [label('Балл, грант және квота: EdUser','Баллы, гранты и квоты: EdUser','Scores, grants and quotas: EdUser'),'https://eduser.app/university/'],
    ])}</div>`;
}
export async function showUniversities(root, id, selected) {
  const page=location.hash;
  const index=await load('university-index.json');
  if (page!==location.hash) return;
  if (!id || !Object.hasOwn(index.universities,id)) { catalog(root,index);return; }
  const [data,maxima]=await Promise.all([load('university-records-'+Number(id)%5+'.json'),load('quota-maxima.json')]);
  if (page===location.hash) university(root,index,id,data[id] || {},selected,maxima);
}
