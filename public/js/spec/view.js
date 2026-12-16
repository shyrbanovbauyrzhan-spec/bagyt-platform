import {guide,bind42} from './guide42.js'
const fees={"002":["KazATU","https://kazatu.edu.kz/files/docs/Prejskurant-cen-1kurs-rus-bb855b6db6be08ea5a7fea08972a07fc.pdf",{"B077":831800,"B078":831800,"B079":831800,"B080":831800,"B183":831800,"B044":847000,"B045":847000,"B046":847000,"B047":847000,"B050":847000,"B051":847000,"B095":847000,"B057":1009600,"B059":1009600,"B162":1009600,"B062":1009600,"B063":1009600,"B064":1009600,"B065":1009600,"B068":1009600,"B074":1009600,"B075":1009600,"B076":1009600,"B073":1028500,"B083":1089300}],"001":["Astana Medical University","https://amu.edu.kz/ru/postupayushchim/preyskurant-tsen-na-obrazovatelnye-uslugi/",{"BM086":2280000,"BM087":2280000,"BM088":1650000,"B085":1518000,"BM089":1650000,"B084":925000}],"007":["Abai University","https://abaiuniversity.edu.kz/uploads/price_ru_merged.pdf",{"B057":1243000,"B001":990000,"B002":990000}]}
import {added,pairs,institutes} from './more.js?v=41';
import {extended,hfPair,fallbackNames} from './extended.js?v=40';
import { getLang } from '../i18n.js?v=39';
import { art, icon } from '../art.js?v=39';
import { GROUPS as G1, PAIRS, UNIS as U1, SALARY as S1, SRC, QUOTA, QINFO, SCENE, subjectsFor } from './data.js?v=39';
import { GROUPS2, SALARY2, UNIS2, PHOTOS } from './data2.js?v=39';
import { PROGRAMS2 } from './programs2.js?v=39';
import { scene } from './scenes.js?v=39';
import { PROGRAMS as P1 } from './programs.js?v=39';
SRC.sectorQ2=['stat.gov.kz · 2026 Q2','https://stat.gov.kz/ru/industries/labor-and-income/stat-wags/publications/514625/'];
const GROUPS = [...G1, ...GROUPS2, ...extended,...added];
const UNIS = { ...institutes,...fallbackNames, ...U1, ...UNIS2 };
const SALARY = { ...S1, ...SALARY2 };
const PROGRAMS = { ...P1, ...PROGRAMS2 };
export const specPhoto = (code) => PHOTOS[code] || null;
export const specGroups = () => GROUPS;

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const li = () => ({ kk: 0, ru: 1, en: 2 }[getLang()] ?? 0);
const T = (a) => (Array.isArray(a) ? (a[li()] ?? a[0]) : a);
const num = (n) => (n == null || !Number.isFinite(+n) ? '—' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' '));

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
  gSum: ['Қысқаша:', 'Коротко:', 'In short:'],
  sumGrMore: ['гранттар саны {n}-ға көбейді', 'грантов стало больше на {n}', 'grants grew by {n}'], sumGrLess: ['гранттар саны {n}-ға азайды', 'грантов стало меньше на {n}', 'grants fell by {n}'],
  sumScUp: ['жалпы конкурстың ең төмен балы {n} балға өсті — түсу сәл қиындады', 'минимальный балл общего конкурса вырос на {n} — поступить чуть сложнее', 'the general min score rose by {n} — slightly harder'],
  sumScDn: ['жалпы конкурстың ең төмен балы {n} балға төмендеді — түсу жеңілдеді', 'минимальный балл общего конкурса снизился на {n} — поступить легче', 'the general min score fell by {n} — easier'],
  sumScEq: ['ең төмен балл өзгерген жоқ', 'минимальный балл не изменился', 'the min score did not change'],
  vs: ['{y} жылмен салыстырғанда', 'по сравнению с {y} годом', 'compared with {y}'],
  qShare: ['Көлемі', 'Размер', 'Size'], qWho: ['Кімге арналған', 'Для кого', 'Who is it for'], qDocs: ['Қандай құжат керек', 'Какие документы нужны', 'Documents'],
  qBelow: ['жалпы конкурстан {n} балл төмен', 'на {n} баллов ниже общего конкурса', '{n} points below the general competition'],
  qBy3: ['Соңғы 3 жыл', 'Последние 3 года', 'Last 3 years'], qMinAt: ['ең төмен балл', 'мин. балл', 'min score'],
  qHint: ['Квотаға лайық болсаң, грантқа жалпы конкурстан әлдеқайда төмен балмен түсуге мүмкіндік бар. Құжатты өтінішпен бірге уақытында тапсыр.', 'Если ты подходишь под квоту, можно получить грант с баллом заметно ниже общего конкурса. Подай документы вместе с заявлением вовремя.', 'If you qualify for a quota, you can win a grant with a much lower score than the general competition. Submit documents with your application on time.'],
  dirs: ['Осы университетте тереңдетіп оқытатын бағыттар', 'Направления, которые вуз изучает углублённо', 'Directions taught in depth here'],
  dirsLead: ['Әр бағыт — 6B кодымен берілген білім беру бағдарламасы. Астында — сол бағытта әдетте оқытылатын негізгі пәндер (университетке қарай аздап өзгеруі мүмкін).', 'Каждое направление — образовательная программа с кодом 6B. Ниже — основные предметы, которые обычно изучают (в разных вузах может немного отличаться).', 'Each direction is a 6B programme. Below are subjects usually studied (may differ slightly by university).'],
  progQ: ['Осы мамандыққа бөлінетін арнайы гранттар', 'Специальные гранты на эту специальность', 'Grants set aside for this specialty'],
  lawQ: ['Барлық мамандыққа ортақ квоталар (заң бойынша)', 'Квоты для всех специальностей (по закону)', 'Quotas that apply to every specialty (by law)'],
  lawLead: ['Бұл квоталар әр мамандыққа бөлінген гранттардың белгілі пайызынан құралады. Ашып, кімге арналғанын және қандай құжат керегін қара.', 'Эти квоты составляют определённый процент грантов каждой специальности. Раскрой, чтобы узнать, для кого они и какие документы нужны.', 'These quotas are a fixed share of each specialty’s grants. Open to see who qualifies and what documents are needed.'],
  qThis: ['осы мамандықта', 'по этой специальности', 'for this specialty'], qUnknown: ['саны жарияланбаған', 'число не опубликовано', 'number not published'],
  qNotAlloc: ['Бұл мамандыққа бөлінбейді', 'Не выделяется на эту специальность', 'Not allocated for this specialty'],
  qRuralIn: ['жалпы конкурстың ішінде', 'внутри общего конкурса', 'within the general competition'],
  region: ['Өңір / қала', 'Регион / город', 'Region / city'], allReg: ['Барлық өңір', 'Все регионы', 'All regions'], nothing: ['Бұл өңірде осы мамандыққа грант бөлінген университет жоқ', 'В этом регионе нет вузов с грантами по этой специальности', 'No universities with grants here'],
  photo: ['Фото', 'Фото', 'Photo'],
  chartLegG: ['грант саны', 'число грантов', 'grants'], chartLegS: ['жалпы конкурс, ең төмен балл', 'общий конкурс, мин. балл', 'general min score'], chartLegR: ['ауыл квотасы, ең төмен балл', 'сельская квота, мин. балл', 'rural min score'],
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

const skillByField={
education:['Түсіндіру','Бір ұғымды суретпен де, күнделікті мысалмен де түсіндір. Соңында оқушыдан өз мысалын сұра.','Объяснение','Покажи два способа объяснить тему и попроси ученика привести пример.','Teaching','Explain a topic two ways and ask for a new example.'],
culture:['Шығармашылық шешім','Бір ойды екі нұсқада ұсынып көр. Көрермен нені байқады? Пікірге сүйеніп, бір тұсын өзгерт.','Творческое решение','Покажи два варианта зрителю и доработай один по отзыву.','Creative judgement','Test two versions with an audience and revise one.'],
health:['Мұқият тыңдау','Маңызды деректерді қысқаша жаз. Өз сөзіңмен қайталап, дұрыс түсінгеніңді нақтыла.','Внимательность','Запиши ключевые сведения и уточни, верно ли понял собеседника.','Active listening','Summarise key facts and confirm your understanding.'],
economy:['Сандарды түсіндіру','Болжамға әсер ететін бір санды өзгертіп көр. Нәтиже қаншалық өзгерді және неге?','Анализ','Измени один параметр и объясни влияние на результат.','Analysis','Change one assumption and explain its effect.'],
society:['Дерекпен жұмыс','Бір сұраққа екі дереккөз тап. Авторларының көзқарасы қай жерде алшақтайды?','Проверка источников','Сопоставь два источника и выдели расхождения.','Source evaluation','Compare two sources and identify disagreements.'],
languages:['Мәтінмен жұмыс','Ұзақ мәтіннің мағынасын сақтап, үш сөйлемге қысқарт. Терминдерді нақтыла.','Редактирование','Передай смысл текста в трёх предложениях.','Editing','Condense a text to three sentences without losing its meaning.'],
travel:['Жоспарлау','Уақыт пен бюджетке сыйатын екі нұсқа дайындап, қайсысы кімге қолайлы екенін түсіндір.','Планирование','Сравни два плана по срокам и бюджету.','Planning','Compare two plans within a time and cost limit.'],
media:['Аудиторияны түсіну','Алғашқы нұсқаны үш адамға көрсетіп, не түсінгенін сұра.','Работа с аудиторией','Спроси у трёх зрителей, что они поняли.','Audience awareness','Ask three viewers what they understood.']
};
const practice=g=>{
 const s=skillByField[g.field]||['Талдау және дәлдік','Екі нұсқаны бірдей өлшеммен салыстыр. Шешіміңді кесте, сызба немесе нақты бақылаумен негізде.','Анализ и точность','Сравни варианты по одному критерию и обоснуй вывод.','Analysis and precision','Compare alternatives against one criterion and justify the choice.'];
 return `<section class="sp-sec" id="s2"><h2>${T(['Өзің байқап көр','Попробуй самостоятельно','Try it yourself'])}</h2><p class="sp-lead">${esc(T(g.exercise))}</p></section>
 <section class="sp-sec" id="s3"><h2>${w('skills')}</h2><h3 class="sp-h3">${esc(T([s[0],s[2],s[4]]))}</h3><p>${esc(T([s[1],s[3],s[5]]))}</p></section>`;
};
const programExamples=g=>`<h3 class="sp-h3">${T(['Оқу бағдарламаларының мысалдары','Примеры образовательных программ','Programme examples'])}</h3><div class="sp-dirs">${g.examples.map(x=>`<div class="sp-dir" style="overflow-wrap:anywhere"><code>${esc(x.slice(0,7))}</code><span>${esc(x.slice(8))}</span></div>`).join('')}</div><p class="sp-note"><a href="${g.source}" target="_blank" rel="noopener">${new URL(g.source).hostname} ↗</a></p>`;

export function specPage(app, code) {
  const g = GROUPS.find((x) => x.code === code);
  if (!g) { location.hash = '#/specialties'; return; }
  const L = li();
  const [c1, c2] = g.color;
  const yrs = [g.grants.find(x=>x[0]==2026)||[2026,null,null,null]];
  const last = yrs[yrs.length - 1], prev = yrs[yrs.length - 2];
  const ladder = g.ladder || SALARY[g.salaryKind];
  const top = Math.max(...ladder.map((s) => s[1]));
  const used = new Set(['grants']);
  const medal = (gl, size = 46) => art(gl, { shape: 'circle', c1, c2, size });

  const {gallery,about,roles,work,skills}=guide(g,GROUPS,L,T,w,esc,skillByField[g.field])
  const hero = `<section class="sp-hero2">
    <div class="sp-hero-txt"><span class="sp-chip">${g.code} · ${esc(T(g.path ? pairs[g.paths.find(x=>x===sessionStorage.getItem("bagytPair"))||g.path] : g.pair==='HF'?hfPair:PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1><p>${esc(T(g.tag))}</p></div>
    ${gallery}</section>`;
  const nav = `<nav class="sp-nav">${W.nav.map((n, i) => `<a href="#" data-go="s${i}">${esc(T(n))}</a>`).join('')}</nav>`;

  let eduNote = '';
  if (g.salaryKind === 'edu') { used.add(SALARY.eduNote[1]); eduNote = `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(SALARY.eduNote[0]))}</p>`; }
  const salary = `<section class="sp-sec" id="s4"><h2>${icon('coin', 22)} ${w('salary')}</h2><p class="sp-lead">${g.source ? T(['Саланың орташа айлығы. Жаңа маманның бастапқы жалақысы бөлек болуы мүмкін.','Средняя по отрасли. Стартовый оклад может отличаться.','Industry averages. Starting pay can differ.']) : w('salLead')}</p>
    <div class="sp-ladder">${ladder.map((s) => { used.add(s[2]); return `<div class="sp-step"><div class="sp-step-h"><span>${esc(T(s[0]))}</span><b>${num(s[1])} ${w('perMonth')}</b></div>
      <div class="sp-bar"><i style="width:${Math.max(8, Math.round((s[1] / top) * 100))}%"></i></div><small>${esc(T(s[3]))} · ${srcLink(s[2])}</small></div>`; }).join('')}</div>
    ${eduNote}
    <div class="sp-demand ${g.demand}"><div><small>${g.source?T(['Нені ескеру керек?','Что учитывать?','What to consider']):w('demand')}</small><b>${g.source?'':T(W.dem[g.demand])}</b></div><p>${esc(T(g.demandText))}</p></div></section>`;

  const rows26=Object.entries(fees).filter(([id,f])=>f[2][g.code])
 const feeLink=f=>`<a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])} · ${num(f[2][g.code])} ₸ ↗</a>`
 const blank=T(['2026 жылғы расталған нәтиже табылмады. Бұл грант бөлінбеді дегенді білдірмейді.','Нет подтверждённых результатов за 2026 год. Это не означает, что грантов не было.','No verified result for 2026. Grants may still have been awarded.'])
 const grants=`<section class="sp-sec text42" id="s5"><h2>${w('grants')} · 2026</h2>
 ${last[1]!=null?`<div class="sp-ud-grid">${['gCount','gGen','gRural'].map((k,i)=>`<div class="sp-ud-box"><small>${w(k)}</small><b>${num(last[i+1])}</b></div>`).join('')}</div>
 <p>${T(['Бұл конкурс нәтижесі. Келесі жылы өту балы өзгеруі мүмкін.','Это результат конкурса. В следующем году балл может измениться.','These are competition results. Future cutoffs can change.'])}</p>
 <a target="_blank" rel="noopener" href="${esc(g.grantURL||'https://grantkz.com/ru/'+g.code.toLowerCase()+'/')}">GrantKZ · ${g.code} ↗</a>`:blank}
 <h3 class="sp-h3">${w('tuition')}</h3>${rows26.length?'<p>'+T(['Қазақстан азаматтарына арналған бірінші курстың жылдық ақысы.','Стоимость первого курса для граждан Казахстана.','First-year tuition for citizens of Kazakhstan.'])+'</p>'+rows26.map(([id,f])=>'<p>'+feeLink(f)+'</p>').join(''):w('noTuition')}</section>`
 const rural=g.uni.filter(x=>x[3]!=null)
 const quotas=`<section class="sp-sec text42" id="s6"><h2>${w('quotas')} · 2026</h2>
 ${Object.entries(g.quotas||{}).filter(([k,q])=>QUOTA[k]&&q?.[2026]).map(([k,q])=>`<details><summary>${esc(T(QUOTA[k][0]))} · ${w('qGrants')} ${num(q[2026][0])} · ${w('qMin')} ${num(q[2026][1])}</summary><p>${esc(T(QUOTA[k][1]))}</p></details>`).join('')}
 ${rural.length?`<details open><summary>${w('gRural')}</summary>${rural.map(x=>'<p>'+esc(UNIS[x[0]]?.[0]||x[0])+' · <b>'+num(x[3])+'</b></p>').join('')}</details>`:last[3]==null?blank:w('gRural')+' · '+num(last[3])}</section>`
  const P = g.programList || PROGRAMS[g.code];
  const unis = g.uni.slice().sort((a, b) => b[1] - a[1]);
  const maxU = unis[0]?.[1] || 1;
  const card = (u, i) => { const n = UNIS[u[0]] || [u[0], '']; const city = n[1] || P?.M[u[0]]?.[0] || '';
    return `<button class="sp-uni" data-u="${u[0]}"><span class="sp-rank">${i + 1}</span>
      <span class="sp-un"><b>${esc(n[0])}</b><small>${icon('map', 12)} ${esc(city)}${city ? ' · ' : ''}ЖОО ${u[0]}</small></span>
      <span class="sp-ubar"><i style="width:${Math.max(4, Math.round((u[1] / maxU) * 100))}%"></i></span>
      <span class="sp-ust"><em><b>${num(u[1])}</b> ${w('qGrants')}</em><em>${w('qMin')}: <b>${num(u[2])}</b>${u[3] != null ? ` · ${w('rural')} <b>${u[3]}</b>` : ''}</em></span></button>`; };
  const C2R = { 'Алматы': 'Алматы қ.', 'Астана': 'Астана қ.', 'Шымкент': 'Шымкент қ.', 'Петропавл': 'СҚО', 'Өскемен': 'ШҚО', 'Семей': 'Абай обл.', 'Орал': 'БҚО', 'Ақтөбе': 'Ақтөбе обл.', 'Атырау': 'Атырау обл.', 'Ақтау': 'Маңғыстау обл.', 'Қарағанды': 'Қарағанды обл.', 'Теміртау': 'Қарағанды обл.', 'Қостанай': 'Қостанай обл.', 'Рудный': 'Қостанай обл.', 'Арқалық': 'Қостанай обл.', 'Павлодар': 'Павлодар обл.', 'Екібастұз': 'Павлодар обл.', 'Көкшетау': 'Ақмола обл.', 'Тараз': 'Жамбыл обл.', 'Түркістан': 'Түркістан обл.', 'Қызылорда': 'Қызылорда обл.', 'Талдықорған': 'Жетісу обл.', 'Жезқазған': 'Ұлытау обл.', 'Қаскелең': 'Алматы обл.' };
  const regOf = (c) => { const city = (UNIS[c] || [])[1] || ''; return C2R[city] || (P?.M[c]?.[0] || '').trim() || city || '—'; };
  const regs = [...new Set(unis.map((u) => regOf(u[0])))].sort((a, b) => unis.filter((u) => regOf(u[0]) === b).length - unis.filter((u) => regOf(u[0]) === a).length);
  const unisHtml = g.path&&!unis.length ? `<section class="sp-sec" id="s7"><h2>${w("unis")}</h2>${programExamples(g)}</section>` : `<section class="sp-sec" id="s7"><h2>${icon('house', 22)} ${w('unis')}</h2><p class="sp-lead">${w('uniLead')}</p>${g.path?programExamples(g):""}
    <div class="sp-regs"><span class="sp-reglbl">${icon('map', 15)} ${w('region')}:</span><button class="sp-reg on" data-r="">${w('allReg')}</button>${regs.map((r) => `<button class="sp-reg" data-r="${esc(r)}">${esc(r)} <small>${unis.filter((u) => regOf(u[0]) === r).length}</small></button>`).join('')}</div>
    <div class="sp-unis" id="spUnis">${unis.slice(0, 12).map(card).join('')}</div>
    ${unis.length > 12 ? `<button class="sp-more" id="spMore">${w('showAll')} (${unis.length})</button>` : ''}</section>`;

  if (P && !g.source) used.add('eduser');
  const sources = `<details class="sp-sources"><summary>${w('sources')}</summary><ul>${[...used].filter((k) => SRC[k]).map((k) => `<li>${srcLink(k)}</li>`).join('')}</ul></details>`;

  app.innerHTML = `<div class="sp-page" style="--c1:${c1};--c2:${c2}"><a class="sp-back" href="#/specialties/${g.paths?.find(x=>x===sessionStorage.getItem('bagytPair')) || g.path || ({ HF:'history-foreign', MI: 'math-informatics', MF: 'physics-math', BG: 'biology-geography' })[g.pair] || ''}">${w('back')}</a>
    ${hero}${nav}${about}${roles}${work+skills}${salary}${grants}${quotas}${unisHtml}${sources}</div>`;

  bind42(app);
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
    const c = b.dataset.u; const u = g.uni.find((x) => x[0] === c); const n = UNIS[c] || [c, '']; const m = P?.M[c]; const progs = (P?.U[c] || []).map((i) => P.P[i]);
    if(g.path){
      const patterns={'027':/фараби/i,'013':/гумил[её]в/i,'031':/б[уө]кетов/i,'007':/имени Абая|Абай атындағы/i,'037':/ясави|ясауи/i,'011':/аманжолов/i,'040':/козыбаев|қозыбаев/i,'034':/қорқыт|коркыт/i,'042':/шакарим|шәкәрім/i,'010':/досмухамедов|досмұхамедов/i,'035':/уалиханов|уәлиханов/i,'005':/жубанов|жұбанов/i,'025':/женский педагогический|қыздар педагогикалық/i,'029':/сатпаев|сәтбаев/i,'302':/SDU University/i,'021':/Нархоз/i,'019':/ALT University|Тынышпаев/i,'023':/Абылай хан/i,'038':/торайгыров|торайғыров/i,'026':/асфендияров/i};
      if(patterns[c])for(const line of g.examples.filter(x=>patterns[c].test(x))){
       const label=line.slice(8);progs.push([line.slice(0,7),label,label,label]);
      }
    }
    const t = fees[c]?.[2][g.code]?fees[c]:null;
    const d = document.createElement('div'); d.className = 'sp-udetail'; d.dataset.u = c;
    d.innerHTML = `<div class="sp-ud-head">${art('house', { shape: 'square', c1, c2, size: 48 })}<div><h3>${esc(n[0])}</h3><small>${esc(n[1] || m?.[0] || '')} · ЖОО ${c}</small></div><button class="sp-x" aria-label="${w('close')}">×</button></div>
      <div class="sp-ud-grid">
        <div class="sp-ud-box"><small>${w('gCount')}, 2026</small><b>${num(u[1])}</b></div>
        <div class="sp-ud-box"><small>${w('gGen')}</small><b>${num(u[2])}</b></div>
        <div class="sp-ud-box"><small>${w('gRural')}</small><b>${num(u[3])}</b></div>
        <div class="sp-ud-box wide"><small>${w('tuition')}</small><b class="${t ? '' : 'muted'}">${t ? feeLink(t) : w('noTuition')}</b></div>
      </div>
      ${m ? `<div class="sp-ud-tags"><span class="${m[1] ? 'y' : 'n'}">${icon('house', 14)} ${w('dorm')}: ${m[1] ? w('yes') : w('no')}</span><span class="${m[2] ? 'y' : 'n'}">${icon('shield', 14)} ${w('mil')}: ${m[2] ? w('yes') : w('no')}</span>${m[3] ? `<a href="https://${esc(m[3])}" target="_blank" rel="noopener">${icon('globe', 14)} ${esc(m[3])}</a>` : ''}</div>` : ''}
      <h4>${icon('compass', 18)} ${w('dirs')}</h4>${progs.length ? `<p class="sp-dlead">${w('dirsLead')}</p><div class="sp-dirs">${progs.map((p) => { const subj = g.source ? (L===0?g.study:[]) : subjectsFor(p[1], g.code) || (g.pair === 'MI' ? [] : g.study);
        return `<div class="sp-dir"><code>${p[0]}</code><b>${esc(p[L+1] || p[1])}</b>${subj.length ? `<div class="sp-dsub">${subj.map((x) => `<span>${esc(T(x))}</span>`).join('')}</div>` : ''}</div>`; }).join('')}</div>` : `<p class="muted">${g.source?'<a target="_blank" rel="noopener" href="'+g.source+'">'+new URL(g.source).hostname+' ↗</a>':w('noProg')}</p>`}`;
    const cards = [...box.querySelectorAll('.sp-uni')]; const top0 = b.offsetTop; let after = b;
    for (const x of cards) if (x.offsetTop === top0) after = x;
    after.after(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
