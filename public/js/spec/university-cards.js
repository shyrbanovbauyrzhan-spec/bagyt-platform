// University cards of a profession page: programmes, price, scores, 2026 grants and contacts.
import { universityInfo } from './university-info.js?v=85';
import { grantLabels } from './grant-visuals.js';
import { icon } from '../art.js?v=39';

export const cardStyle = `<style>
.sp-page .uc-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,350px),1fr));gap:14px;align-items:start}
.sp-page .uc{min-width:0;overflow-wrap:anywhere;padding:18px;border:1px solid #dce7f5;border-radius:20px;background:#fff;color:#213650}
.sp-page .uc h3{margin:0;font-size:1.05rem;line-height:1.35}.sp-page .uc h3 a{color:#18366b;text-decoration:none}.sp-page .uc h3 a:hover{text-decoration:underline}
.sp-page .uc-place{margin:4px 0 12px;font-size:.88rem;color:#56698a}
.sp-page .uc dl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0}
.sp-page .uc dl div{padding:9px 12px;border-radius:12px;background:#f1f6fd}
.sp-page .uc dl div:last-child:nth-child(odd){grid-column:1/-1}
.sp-page .uc dt{font-size:.78rem;line-height:1.35;color:#56698a}.sp-page .uc dd{margin:3px 0 0;font-weight:700;color:#18366b;line-height:1.35}
.sp-page .uc dd small{display:block;font-weight:500;font-size:.76rem;color:#56698a}
.sp-page .uc-price{font-size:.92rem}.sp-page .uc-price a{color:inherit}
.sp-page .uc h4{margin:14px 0 6px;font-size:.92rem;color:#18366b}
.sp-page .uc ul{margin:0;padding:0;list-style:none}.sp-page .uc li{padding:5px 0;line-height:1.4;font-size:.92rem}.sp-page .uc li code{font-size:.76rem;color:#56698a}
.sp-page .uc summary{cursor:pointer;padding:7px 0;color:#1d55b0;font-weight:600;font-size:.9rem}
.sp-page .uc-quota{font-size:.88rem;line-height:1.5;margin:4px 0}
.sp-page .uc-tags{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}.sp-page .uc-tags span{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:#eaf2ff;font-size:.82rem}
.sp-page .uc address{margin:12px 0 0;padding-top:12px;border-top:1px solid #e3ebf6;font-style:normal;font-size:.9rem;line-height:1.7}.sp-page .uc address a{color:#1d55b0}
.sp-page .uc-more{display:inline-block;margin-top:10px;padding:9px 16px;border-radius:12px;background:#eaf2ff;color:#18366b;font-weight:600;font-size:.9rem;text-decoration:none}
.sp-page .uc-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 14px;font-size:.9rem}.sp-page .uc-tools select{max-width:100%;padding:9px 12px;border:1px solid #cbdaf0;border-radius:12px;background:#fff;color:#213650;font:inherit}
.dark .sp-page :is(.uc,.uc-tools select){background:#1a2843;border-color:#2f4468;color:#dbe6f8}
.dark .sp-page .uc :is(h3 a,h4,dd,li){color:#e6eefc}.dark .sp-page .uc :is(dt,dd small,.uc-place,li code){color:#a9bbd8}
.dark .sp-page .uc dl div,.dark .sp-page :is(.uc-tags span,.uc-more){background:#22345a;color:#dbe6f8}.dark .sp-page .uc :is(summary,address a){color:#9cc2ff}.dark .sp-page .uc address{border-color:#2f4468}
</style>`;

const SHOWN = 3;

/** Latest quota result of a university for each grant type, with links left to the full table above. */
function quotaLines(quotas, id, T, esc) {
  return Object.entries(quotas || {}).flatMap(([kind, rows]) => {
    const own = rows.filter(row => row[1] === id).sort((a, b) => b[0] - a[0])[0];
    if (!own || !grantLabels[kind]) return [];
    const [year, , , minimum, , count] = own;
    const parts = [Number.isFinite(minimum) ? T([`ең төменгі балл ${minimum}`, `минимум ${minimum} баллов`, `lowest score ${minimum}`]) : '',
      Number.isFinite(count) ? T([`${count} грант`, `грантов: ${count}`, `${count} grants`]) : ''].filter(Boolean);
    return parts.length ? [`<p class="uc-quota"><b>${esc(T(grantLabels[kind]))}, ${year}:</b> ${parts.join(', ')}</p>`] : [];
  }).join('');
}

/** `uni`: { id, name, place, price, threshold, grants: [count, general, rural], programmes: [[code, title]], dorm, military, site, profile }. */
export function universityCard(uni, quotas, T, esc, num) {
  const [, , , phone, addressKk, addressRu, email] = universityInfo[uni.id] || [];
  const address = T([addressKk, addressRu, addressRu]);
  const fact = (name, value) => value ? `<div><dt>${T(name)}</dt><dd>${value}</dd></div>` : '';
  const [count, general, rural] = uni.grants || [];
  const score = (value, name) => value ? `${value}<small>${T(name)}</small>` : '';
  const minimum = score(general, ['жалпы конкурс', 'общий конкурс', 'general competition']) + score(rural, ['ауыл квотасы', 'сельская квота', 'rural quota']);
  const programme = ([code, title]) => `<li>${esc(title)} <code>${esc(code)}</code></li>`;
  const { programmes } = uni;
  // One leftover line is shorter than a button that would hide it
  const visible = programmes.length > SHOWN + 1 ? SHOWN : programmes.length;
  return `<article class="uc">
    <h3>${uni.profile ? `<a href="${uni.profile}">${esc(uni.name)}</a>` : esc(uni.name)}</h3>
    <p class="uc-place">${icon('map', 13)} ${esc(uni.place)}${/^\d+$/.test(uni.id) ? ` · ${T(['ЖОО коды', 'код вуза', 'code'])} ${uni.id}` : ''}</p>
    <dl>
      ${fact(['Грантқа түскендер, 2026', 'Поступили на грант, 2026', 'Grant holders, 2026'], count ? num(count) : '')}
      ${fact(['Грантқа өткен ең төменгі балл', 'Минимальный балл на грант', 'Lowest grant score'], minimum)}
      ${fact(['Құжат тапсыруға керек балл', 'Балл для подачи документов', 'Score needed to apply'], uni.threshold ? num(uni.threshold) : '')}
      ${fact(['Ақылы оқу', 'Платное обучение', 'Tuition'], uni.price ? `<span class="uc-price">${uni.price}</span>` : `<small>${T(['Бағасын университеттен сұра', 'Цену уточни в вузе', 'Ask the university for the price'])}</small>`)}
    </dl>
    ${quotaLines(quotas, uni.id, T, esc)}
    ${programmes.length ? `<h4>${T(['Оқу бағдарламалары', 'Образовательные программы', 'Programmes'])} · ${programmes.length}</h4>
    <ul>${programmes.slice(0, visible).map(programme).join('')}</ul>
    ${programmes.length > visible ? `<details><summary>${T([`Тағы ${programmes.length - visible} бағдарлама`, `Ещё программы: ${programmes.length - visible}`, `${programmes.length - visible} more`])}</summary><ul>${programmes.slice(visible).map(programme).join('')}</ul></details>` : ''}` : ''}
    ${uni.dorm || uni.military ? `<p class="uc-tags">${uni.dorm ? `<span>${icon('house', 14)} ${T(['Жатақхана бар', 'Есть общежитие', 'Dormitory'])}</span>` : ''}${uni.military ? `<span>${icon('shield', 14)} ${T(['Әскери кафедра бар', 'Есть военная кафедра', 'Military department'])}</span>` : ''}</p>` : ''}
    ${address || phone || email || uni.site ? `<address>
      ${address ? `<div>${esc(address)}</div>` : ''}
      ${phone ? `<div><a href="tel:${phone.replace(/\s/g, '')}">${esc(phone)}</a></div>` : ''}
      ${email ? `<div><a href="mailto:${esc(email)}">${esc(email)}</a></div>` : ''}
      ${uni.site ? `<div><a href="${esc(uni.site)}" target="_blank" rel="noopener">${T(['Университет сайты', 'Сайт вуза', 'University website'])} ↗</a></div>` : ''}
    </address>` : ''}
    ${uni.profile ? `<a class="uc-more" href="${uni.profile}">${T(['Университет туралы толық', 'Подробнее о вузе', 'More about the university'])} →</a>` : ''}
  </article>`;
}
