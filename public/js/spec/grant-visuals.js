import { tr } from '../i18n.js?v=39';

export const grantLabels = {
  GENERAL: ['Жалпы конкурс', 'Общий конкурс', 'General competition'],
  RURAL: ['Ауыл квотасы', 'Сельская квота', 'Rural quota'],
  PEDAGOGICAL: ['Педагогикалық грант', 'Педагогический грант', 'Teacher-training grant'],
  TECH_AGRICULTURE: ['Техникалық және аграрлық грант', 'Технический и аграрный грант', 'Technical and agricultural grant'],
  TARGET: ['Нысаналы грант', 'Целевой грант', 'Targeted grant'],
  SERPIN: ['Серпін', 'Серпін', 'Serpin'],
};
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch]);
const number = value => typeof value === 'number' && Number.isFinite(value) ? value.toLocaleString('kk-KZ') : '—';
const isScore = value => Number.isFinite(value) && value >= 0 && value <= 140;

export function grantTrend(scores) {
  const types = ['GENERAL','RURAL'].filter(type => Object.values(scores?.[type] || {}).some(isScore));
  if (!types.length) return '';
  const name = tr(['Қазақстан бойынша грантқа өткен ең төменгі балл', 'Минимальный балл на грант по Казахстану', 'Lowest grant score nationwide']);
  const order = [...new Set(types.flatMap(type => Object.keys(scores[type])))].sort();
  return `<figure class="ad-grant-chart"><figcaption><strong>${name}</strong>
    <small>${tr(['Шкала — 140 балл. Әр жыл — өз конкурсының нәтижесі.', 'Шкала — 140 баллов. Каждый год отражает свой конкурс.', 'Scale: 140 points. Each year reflects its own competition.'])}</small></figcaption>
    <div class="ad-grant-legend">${types.map(type=>`<span class="${type==='RURAL'?'rural':'general'}">${tr(grantLabels[type])}</span>`).join('')}</div>
    ${order.map(year=>`<div class="ad-chart-year"><strong>${esc(year)}</strong><div>${types.map(type=>{
      const score=scores[type][year];
      return `<div class="ad-chart-row"><span class="ad-chart-label">${tr(grantLabels[type])}</span><div class="ad-track"><i class="${type==='RURAL'?'rural':'general'}" style="--fill:${isScore(score)?score / 140 * 100:0}%"></i></div><b>${number(score)}</b></div>`;
    }).join('')}</div></div>`).join('')}</figure>`;
}

export function quotaTable(rows, maxima = {}, {school = true} = {}) {
  const heads = [
    ['Жыл','Год','Year'],
    ...(school?[['Университет','Университет','University']]:[]),
    ['Квота мин.','Мин. квоты','Quota min.'],
    ['Квота макс.','Макс. квоты','Quota max.'],
    ['Жалпы конкурс мин.','Мин. общего конкурса','General min.'],
    ['Осы квотадағы грант саны','Гранты по квоте','Grants in this quota'],
  ];
  return `<div class="sp-score-scroll ad-grant-table" tabindex="0" role="region" aria-label="${tr(['Квота нәтижелері','Результаты квоты','Quota results'])}">
    <table class="qt43"><thead><tr>${heads.map(h=>`<th scope="col">${tr(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([year,id,name,min,general,count])=>`<tr><th scope="row">${esc(year)}</th>
      ${school?`<td><a href="#/universities/${encodeURIComponent(id)}">${esc(name)}</a></td>`:''}
      <td><b>${number(min)}</b></td><td>${number(maxima[`${year}:${id}:${min}`])}</td><td>${number(general)}</td><td>${number(count)}</td></tr>`).join('')}</tbody></table>
    </div>`;
}

export function grantCountChart(counts) {
  const years = Object.entries(counts || {}).filter(([, count]) => Number.isInteger(count) && count > 0).sort();
  if (!years.length) return '';
  const max = Math.max(...years.map(([, count]) => count));
  return `<figure class="ad-grant-chart ad-count-chart"><figcaption>
    <strong>${tr(['Жалпы конкурс бойынша грант саны', 'Число грантов по общему конкурсу', 'Grants in the general competition'])}</strong>
    <small>${tr(['Осы бағдарлама тобы бойынша EdUser жариялаған жылдар.', 'Годы с данными EdUser по этой группе программ.', 'Years with published EdUser data for this programme group.'])}</small>
  </figcaption>${years.map(([year, count]) => `<div class="ad-count-row">
    <strong>${esc(year)}</strong><div class="ad-track"><i style="--fill:${count / max * 100}%"></i></div><b>${number(count)}</b>
  </div>`).join('')}</figure>`;
}
