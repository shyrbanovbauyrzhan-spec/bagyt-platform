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
const num = (n) => (n == null ? '—' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' '));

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
  const yrs = g.grants.length?g.grants.slice(-3):[[2026,null,null,null]];
  const last = yrs[yrs.length - 1], prev = yrs[yrs.length - 2];
  const ladder = g.ladder || SALARY[g.salaryKind];
  const top = Math.max(...ladder.map((s) => s[1]));
  const used = new Set(['grants']);
  const medal = (gl, size = 46) => art(gl, { shape: 'circle', c1, c2, size });

  const ph = PHOTOS[g.code];
  const picture=(i,hero=false)=>{
    const n=g.path?g.index%16:g.idx*2+i;
    return `<figure style="margin:0 auto 14px;width:100%;max-width:${hero?235:330}px;min-width:0;flex-shrink:1">
    <div role="img" aria-label="${esc(T(g.roles[i][1]))}" style="aspect-ratio:1.4;border-radius:16px;background:url('./${g.path?"fields"+Math.floor(g.index/16)+".webp":"roles40.webp"}') ${(n%4)*100/3}% ${(Math.floor(n/4)*1.4+.2)/4.6*100}% / 400% auto no-repeat"></div>
    <figcaption style="font-size:13px;font-weight:600;line-height:1.5;margin-top:6px;text-align:center">${esc(T(g.roles[i][1]))} · ${T(["ЖИ суреті","ИИ-иллюстрация","AI illustration"])}</figcaption></figure>`;
  };
  const hero = `<section class="sp-hero2">
    <div class="sp-hero-txt"><span class="sp-chip">${g.code} · ${esc(T(g.path ? pairs[g.paths.find(x=>x===sessionStorage.getItem("bagytPair"))||g.path] : g.pair==='HF'?hfPair:PAIRS[g.pair]))}</span><h1>${esc(T(g.name))}</h1><p>${esc(T(g.tag))}</p></div>
    ${g.source ? picture(0,true) : ph ? `<figure class="sp-photo"><img src="${ph[0]}" alt="${esc(T(g.name))}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('figure').classList.add('broken')"><figcaption>${w('photo')}: ${esc(ph[1])} · ${esc(ph[2])}</figcaption><div class="sp-photo-fb">${scene(SCENE[g.code])}</div></figure>` : `<div class="sp-hero-pic">${scene(SCENE[g.code] || 'it')}</div>`}</section>`;

  const nav = `<nav class="sp-nav">${W.nav.map((n, i) => `<a href="#" data-go="s${i}">${esc(T(g.path&&i===2?['Тапсырма','Задание','Activity']:n))}</a>`).join('')}</nav>`;

  const about = g.path ? `<section class="sp-sec" id="s0"><h2>${w("what")}</h2><div class="sp-about"><p class="lead">${esc(T(g.about.map(x=>x[0])))}</p></div>${L===0?'<h3 class="sp-h3">'+w("study")+'</h3><div class="sp-chips">'+g.study.map(t=>"<span>"+esc(T(t))+"</span>").join("")+"</div>":""}</section>` : `<section class="sp-sec" id="s0"><h2>${icon('book', 22)} ${w('what')}</h2>
    <div class="sp-about">${g.about[L].map((p, i) => `<p class="${i === 0 ? 'lead' : ''}">${esc(p)}</p>`).join('')}</div>
    <h3 class="sp-h3">${w('study')}</h3><div class="sp-chips">${g.study.map((s) => `<span>${icon('check', 15)} ${esc(T(s))}</span>`).join('')}</div></section>`;

  const roles = g.path ? `<section class="sp-sec" id="s1"><h2>${w("who")}</h2><h3 class="sp-h3">${esc(T(g.roles[0][1]))}</h3><div class="sp-where">${icon("map",14)} ${esc(T(g.roles[0][3]))}</div></section>` : `<section class="sp-sec" id="s1"><h2>${icon('people', 22)} ${w('who')}</h2><p class="sp-lead">${w('whoLead')}</p>
    <div class="sp-roles2" ${g.source?'style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))"':""}>${g.roles.map((r,i) => `<article class="sp-role2" ${g.source ? 'style="display:block;min-width:0"' : ""}>${g.source?picture(i):medal(r[0])}
      <div>${g.source?'':'<h3>'+esc(T(r[1]))+'</h3>'}<p>${esc(T(r[2]))}</p><div class="sp-where">${icon('map', 14)} ${esc(T(r[3]))}</div></div></article>`).join('')}</div></section>`;

  const work = `<section class="sp-sec sp-two2" id="s2">
    <div class="sp-panel ok"><h2>${icon('check', 22)} ${w('does')}</h2><ul>${g.does[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="sp-panel no"><h2>${icon('cross', 22)} ${w('dont')}</h2><ul>${g.dont[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>`;

  const skills = `<section class="sp-sec" id="s3"><h2>${icon('spark', 22)} ${w('skills')}</h2>
    <div class="sp-skills2">${g.skills.map((s) => `<div class="sp-skill">${medal(s[0], 42)}<div><b>${esc(T(s[1]))}</b><span>${esc(T(s[2]))}</span></div></div>`).join('')}</div></section>`;

  let eduNote = '';
  if (g.salaryKind === 'edu') { used.add(SALARY.eduNote[1]); eduNote = `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(SALARY.eduNote[0]))}</p>`; }
  const salary = `<section class="sp-sec" id="s4"><h2>${icon('coin', 22)} ${w('salary')}</h2><p class="sp-lead">${g.source ? T(['Саланың орташа айлығы. Жаңа маманның бастапқы жалақысы бөлек болуы мүмкін.','Средняя по отрасли. Стартовый оклад может отличаться.','Industry averages. Starting pay can differ.']) : w('salLead')}</p>
    <div class="sp-ladder">${ladder.map((s) => { used.add(s[2]); return `<div class="sp-step"><div class="sp-step-h"><span>${esc(T(s[0]))}</span><b>${num(s[1])} ${w('perMonth')}</b></div>
      <div class="sp-bar"><i style="width:${Math.max(8, Math.round((s[1] / top) * 100))}%"></i></div><small>${esc(T(s[3]))} · ${srcLink(s[2])}</small></div>`; }).join('')}</div>
    ${eduNote}
    <div class="sp-demand ${g.demand}"><div><small>${g.source?T(['Нені ескеру керек?','Что учитывать?','What to consider']):w('demand')}</small><b>${g.source?'':T(W.dem[g.demand])}</b></div><p>${esc(T(g.demandText))}</p></div></section>`;

  let sum = '';
  if (prev) { const parts = []; const dg = last[1] - prev[1];
    if (dg) parts.push(T(W[dg > 0 ? 'sumGrMore' : 'sumGrLess']).replace('{n}', num(Math.abs(dg))));
    if (last[2] != null && prev[2] != null) { const ds = last[2] - prev[2]; parts.push(ds ? T(W[ds > 0 ? 'sumScUp' : 'sumScDn']).replace('{n}', Math.abs(ds)) : w('sumScEq')); }
    sum = `<div class="sp-gsum">${icon('bulb', 18)}<p><b>${w('gSum')}</b> ${last[0]} — ${T(W.vs).replace('{y}', prev[0])} ${parts.join(', ')}.</p></div>`; }
  const chart = (() => {
    const Wd = 640, H = 240, pl = 16, pr = 16, top = 34, bot = 46, n = yrs.length, cw = (Wd - pl - pr) / n;
    const maxG = Math.max(...yrs.map((y) => y[1])) || 1;
    const sc = yrs.flatMap((y) => [y[2], y[3]]).filter((v) => v != null); const smin = Math.max(0, Math.min(...sc) - 15), smax = Math.min(140, Math.max(...sc) + 10);
    const yS = (v) => top + (H - top - bot) * (1 - (v - smin) / ((smax - smin) || 1));
    const bars = yrs.map((y, i) => { const h = Math.max(6, (H - top - bot) * y[1] / maxG); const x = pl + i * cw + cw * 0.28; const p = yrs[i - 1]; const d = p ? y[1] - p[1] : null;
      return `<rect class="sp-cbar ${i === n - 1 ? 'now' : ''}" x="${x}" y="${H - bot - h}" width="${cw * 0.44}" height="${h}" rx="10"/>
        <text class="sp-cval" x="${x + cw * 0.22}" y="${H - bot - h - 8}" text-anchor="middle">${num(y[1])}</text>
        <text class="sp-cyear" x="${x + cw * 0.22}" y="${H - bot + 22}" text-anchor="middle">${y[0]}</text>
        ${d != null && d !== 0 ? `<text class="sp-cdelta ${d > 0 ? 'good' : 'bad'}" x="${x + cw * 0.22}" y="${H - bot + 40}" text-anchor="middle">${d > 0 ? '▲ +' : '▼ −'}${num(Math.abs(d))}</text>` : ''}`; }).join('');
    const line = (idx, cls) => { const pts = yrs.map((y, i) => (y[idx] == null ? null : [pl + i * cw + cw / 2, yS(y[idx]), y[idx]])); const ok = pts.filter(Boolean); if (ok.length < 1) return '';
      return `<polyline class="sp-cline ${cls}" points="${ok.map((p) => p[0] + ',' + p[1]).join(' ')}"/>${ok.map((p) => `<g class="sp-cpt ${cls}"><circle cx="${p[0]}" cy="${p[1]}" r="15"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle">${p[2]}</text></g>`).join('')}`; };
    return `<div class="sp-chart"><svg viewBox="0 0 ${Wd} ${H}" role="img">${bars}${line(2, 'gen')}${line(3, 'rur')}</svg>
      <div class="sp-cleg"><span><i class="lg-bar"></i>${w('chartLegG')}</span><span><i class="lg-gen"></i>${w('chartLegS')}</span>${yrs.some((y) => y[3] != null) ? `<span><i class="lg-rur"></i>${w('chartLegR')}</span>` : ''}</div></div>`;
  })();
  const scoreRow = (idx, label) => `<div class="sp-srow"><b>${label}</b>${yrs.map((y, i) => { const p = yrs[i - 1]; const d = p && p[idx] != null && y[idx] != null ? y[idx] - p[idx] : null; return `<span><small>${y[0]}</small><strong>${num(y[idx])}</strong>${i ? arrow(d, true) : ''}</span>`; }).join('')}</div>`;
  const grants = !g.grants.length ? `<section class="sp-sec" id="s5"><h2>${w("grants")}</h2><p>${T(["2026 жылғы салыстырмалы нәтиже табылмады. Бұл грант жоқ деген сөз емес.","Нет сопоставимых данных за 2026 год. Это не означает отсутствие грантов.","No comparable figures for 2026. Grants may still be available."])}</p><a href="https://grantkz.com/ru/spec/">GrantKZ ↗</a></section>` : `<section class="sp-sec" id="s5"><h2>${icon('medal', 22)} ${w('grants')}</h2><p class="sp-lead">${g.source?T(['Грант иегерлерінің саны мен ең төменгі балдары. Сызықша дерек жоқ екенін білдіреді.','Число грантников и минимальные баллы. Прочерк обозначает отсутствие данных.','Grant recipients and minimum scores. A dash indicates unavailable data.']):w('grantLead')}</p>
    ${g.newGroup ? `<p class="sp-note2">${icon('bulb', 16)} ${esc(T(g.newGroup))}</p>` : ''}${g.grants.at(-1)?.[0]<2026?T(["2026 жылғы балл расталмады. ","Баллы за 2026 год не подтверждены. ","No verified 2026 score. "]):""}${g.hasOrder?`<p class="sp-note2">${T(["Мемлекеттік тапсырыс бойынша бөлек есептелген балдар жалпы конкурсқа қосылмады.","Отдельные баллы госзаказа исключены из общего конкурса.","Separate government order scores are excluded from general scores."])}</p>`:""}${sum}${chart}
    <div class="sp-srows">${scoreRow(2, w('gGen'))}${yrs.some((y) => y[3] != null) ? scoreRow(3, w('gRural')) : ''}</div>
    <p class="sp-note">${w('scoreNote')} ${w('src')}: ${g.source?'<a target="_blank" rel="noopener" href="'+(g.grantURL||'https://grantkz.com/ru/'+g.code.toLowerCase()+'/')+'">GrantKZ ↗</a>':srcLink('grants')}</p></section>`;

  const qYears = [2024, 2025, 2026];
  const genMin = last[2];
  const PROG = ['ped', 'serpin', 'tech', 'target', 'west'];
  const LAW = ['rural', 'orphan', 'disabled', 'disfam', 'single', 'large', 'veterans', 'conscript', 'kandas', 'relocate'];
  const qRow = (k, q, law) => { const info = QINFO[k]; if (info) used.add(info.src); if (q && Object.keys(q).length) { used.add('eduser'); used.add('official'); }
    const lastY = q ? [2026, 2025, 2024].find((y) => q[y]) : null; const lv = lastY ? q[lastY] : null;
    const below = !law && lv && lv[1] != null && genMin != null && genMin - lv[1] > 0 ? genMin - lv[1] : 0;
    const kpi = k === 'rural' ? `<em>${w('qRuralIn')}</em>` : lv ? `<em><b>${num(lv[0])}</b> ${w('qGrants')} · ${lastY}</em>${!law && lv[1] != null ? `<em>${w('qMinAt')}: <b>${lv[1]}</b></em>` : ''}${below ? `<em class="sp-qgood">▼ ${T(W.qBelow).replace('{n}', below)}</em>` : ''}` : law ? `<em class="muted">${w('qThis')}: ${w('qUnknown')}</em>` : '';
    return `<details class="sp-q"><summary><span class="sp-qtitle"><span class="sp-qn">${esc(T(QUOTA[k][0]))}</span>${info?.share ? `<span class="sp-qshare">${esc(T(info.share))}</span>` : ''}</span><span class="sp-qkpi">${kpi}</span><i class="sp-qi">+</i></summary>
      <div class="sp-qbody"><div class="sp-qinfo"><b>${w('qWho')}</b><p>${esc(T(QUOTA[k][1]))}</p></div>
        ${info?.docs ? `<div class="sp-qinfo"><b>${w('qDocs')}</b><p>${esc(T(info.docs))}</p></div>` : ''}
        ${q && Object.keys(q).length ? `<b class="sp-qby">${w('qBy3')}</b><div class="sp-qgrid">${qYears.map((y) => { const v = q[y]; return `<div><b>${y}</b>${v === undefined ? `<span class="muted">${w('qNoData')}</span>` : v === null ? `<span class="muted">${w('qNone')}</span>` : `<span><strong>${num(v[0])}</strong> ${w('qGrants')}</span>${!law ? `<span>${v[1] != null ? `${w('qMin')}: <strong>${v[1]}</strong>` : `<span class="muted">${w('qNoScore')}</span>`}</span>` : ''}`}</div>`; }).join('')}</div>` : ''}
        ${info ? `<small class="sp-src2">${w('src')}: ${srcLink(info.src)}</small>` : ''}</div></details>`; };
  const progKeys = PROG.filter((k) => g.quotas[k]);
  const notAlloc = ['ped', 'serpin', 'tech', 'target'].filter((k) => !g.quotas[k]);
  const hasRural = yrs.some((y) => y[3] != null);
  const lawKeys = LAW.filter((k) => k !== 'rural' || hasRural);
  const quotas = g.path&&!g.quotaRows.length ? `<section class="sp-sec" id="s6"><h2>${w('quotas')}</h2><p>${T(['Бұл топ бойынша бөлек квота нәтижесі расталмады. Қабылдау комиссиясынан нақтыла.','Отдельные результаты квот не подтверждены. Уточни в приёмной комиссии.','Separate quota figures are unconfirmed. Check with admissions.'])}</p></section>` : g.source ?  `<section class="sp-sec" id="s6"><h2>${icon('key',22)} ${w('quotas')}</h2>
<p class="sp-lead">${T(['2025 жылғы квота нәтижелері. 2026 жылғы ауыл квотасының балы бар болса, жоғарыдағы графикте көрсетілген.','Результаты квот за 2025 год. Данные сельской квоты за 2026 год при наличии показаны выше.','Quota results for 2025. Rural scores for 2026 appear above where available.'])}</p>
${g.quotaRows.map(([key,min,total])=>`<details class="sp-note2" style="display:block"><summary style="cursor:pointer">${esc(T(QUOTA[key][0]))} · ${w('qMin')}: ${min} · ${w('qGrants')}: ${total}</summary><p>${esc(T(QUOTA[key][1]))}</p></details>`).join('')}
<a href="${g.source}" target="_blank" rel="noopener">${new URL(g.source).hostname} · ${g.code} ↗</a></section>` : `<section class="sp-sec" id="s6"><h2>${icon('key', 22)} ${w('quotas')}</h2><p class="sp-lead">${w('quotaLead')}</p>
    <div class="sp-note2">${icon('bulb', 16)} ${w('qHint')}</div>
    ${progKeys.length ? `<h3 class="sp-h3">${w('progQ')}</h3><div class="sp-acc">${progKeys.map((k) => qRow(k, g.quotas[k], false)).join('')}</div>` : ''}
    ${notAlloc.length ? `<div class="sp-noq"><small>${w('qNotAlloc')}:</small>${notAlloc.map((k) => `<span>${icon('cross', 13)} ${esc(T(QUOTA[k][0]))}</span>`).join('')}</div>` : ''}
    <h3 class="sp-h3">${w('lawQ')}</h3><p class="sp-dlead">${w('lawLead')}</p>
    <div class="sp-acc">${lawKeys.map((k) => qRow(k, g.quotas[k], true)).join('')}</div></section>`;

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
  Object.values(g.tuition || {}).forEach((t) => used.add(t[1]));
  const sources = `<details class="sp-sources"><summary>${w('sources')}</summary><ul>${[...used].filter((k) => SRC[k]).map((k) => `<li>${srcLink(k)}</li>`).join('')}</ul></details>`;

  app.innerHTML = `<div class="sp-page" style="--c1:${c1};--c2:${c2}"><a class="sp-back" href="#/specialties/${g.paths?.find(x=>x===sessionStorage.getItem('bagytPair')) || g.path || ({ HF:'history-foreign', MI: 'math-informatics', MF: 'physics-math', BG: 'biology-geography' })[g.pair] || ''}">${w('back')}</a>
    ${hero}${nav}${about}${roles}${g.path?practice(g):work+skills}${salary}${grants}${quotas}${unisHtml}${sources}</div>`;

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
    const t = g.tuition?.[c];
    const d = document.createElement('div'); d.className = 'sp-udetail'; d.dataset.u = c;
    d.innerHTML = `<div class="sp-ud-head">${art('house', { shape: 'square', c1, c2, size: 48 })}<div><h3>${esc(n[0])}</h3><small>${esc(n[1] || m?.[0] || '')} · ЖОО ${c}</small></div><button class="sp-x" aria-label="${w('close')}">×</button></div>
      <div class="sp-ud-grid">
        <div class="sp-ud-box"><small>${w('gCount')}, 2026</small><b>${num(u[1])}</b></div>
        <div class="sp-ud-box"><small>${w('gGen')}</small><b>${num(u[2])}</b></div>
        <div class="sp-ud-box"><small>${w('gRural')}</small><b>${num(u[3])}</b></div>
        <div class="sp-ud-box wide"><small>${w('tuition')}</small><b class="${t ? '' : 'muted'}">${t ? esc(T(t[0])) : w('noTuition')}</b>${t ? `<em class="sp-src2">${w('src')}: ${srcLink(t[1])}</em>` : ''}</div>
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
