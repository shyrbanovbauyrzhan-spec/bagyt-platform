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
const GLYPHS = Object.fromEntries([...MI_GROUPS, ...GROUPS2, ...extended,...added].map(g => [g.code, [g.glyph, g.color[0], g.color[1]]]));
const SECTOR_ICON = { it: 'laptop', education: 'book', science: 'flask', psychology: 'heart', environment: 'tree', energy: 'bolt', engineering: 'gear', construction: 'house', transport: 'map', mining: 'mountain', telecom: 'globe' };
const bgScore = Object.fromEntries([...GROUPS2,...extended].map(g => { const y = g.grants.at(-1); return [g.code, [y[2], y[3]]]; }));
const miScore = Object.fromEntries(MI_GROUPS.map(g => { const y = g.grants.at(-1); return [g.code, [y[2], y[3]]]; }));
const subjectPairs = {
 'history-foreign':{title:hfPair,subjects:['history','foreign'],groups:extended.filter(g=>g.pair==='HF').map((g,i)=>[g.code,['education','languages','society','society','languages','languages','culture'][i],['SA','AC','ES','IE','IA','IC','AS'][i],g.name])},
  'math-informatics': { title: ['Математика + информатика','Математика + информатика','Mathematics + informatics'], subjects: ['math','informatics'], groups: miGroups },
  'physics-math': { title: ['Математика + физика','Математика + физика','Mathematics + physics'], subjects: ['math','physics'], groups: physicsMathGroups },
  'biology-geography': { title: ['Биология + география','Биология + география','Biology + geography'], subjects: ['biology','geography'], groups: biologyGeographyGroups },
};
const shade = (h) => { const n = parseInt(h.slice(1), 16); const f = (v) => Math.max(0, Math.round(v * 0.62)); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((v) => v.toString(16).padStart(2, '0')).join(''); };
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
  ['chemistry-physics',pairs['chemistry-physics'],['puzzle','#456ab4'],['bolt','#e8a130']],
  ['creative', ['Шығармашылық емтихан','Творческий экзамен','Creative exam'], ['sun','#f0a03c'], ['heart','#c2577a']],
];
for(const [key,title] of Object.entries(pairs)){
 if(['physics-math','biology-geography','math-informatics'].includes(key))continue;
 const pair=subjectPairs[key]??={title,subjects:key.split('-'),groups:[]};
 for(const g of added.filter(x=>x.paths.includes(key)))pair.groups.push([g.code,g.field,'',g.name]);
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


const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[char]));

export function careerCatalog(root, published, interestResult, resultMode, selection, group) {
  const filter = Object.hasOwn(subjectPairs, selection) || Object.hasOwn(subjectNames, selection) ? selection : '';
  const linkTo = (selection = '') => ['#/specialties', resultMode ? 'riasec' : '', selection].filter(Boolean).join('/');
  if (Object.hasOwn(psychologyProfiles, group)) {
    root.innerHTML = psychologyCareerPage(group, linkTo(filter || 'biology-geography'));
    return;
  }
  const availablePairs = Object.entries(subjectPairs).filter(([key, pair]) =>
    !filter || filter === key || pair.subjects.includes(filter));
  const groups = (availablePairs.length ? availablePairs : Object.entries(subjectPairs))
    .flatMap(([key, pair]) => pair.groups.map(group => [...group, key])).filter((g,i,list)=>list.findIndex(x=>x[0]===g[0])===i);
  sessionStorage.setItem("bagytPair",filter||"");
  const showPhysics = groups.some(group => group[4] === 'physics-math');
  const sectors = new Set(groups.map(group => group[1]));
  const filters = [
    ['', ['Барлығы','Все','All']],
    ...Object.entries(subjectNames),
    ...Object.entries(subjectPairs).map(([id, pair]) => [id, pair.title]),
  ];
  const lang = getLang();
  const orderedInterests = (interestResult?.top || []).filter((code) => ['R','I','A','S','E','C'].includes(code));
  const scores = interestResult?.pct || {};
  const highest = scores[orderedInterests[0]];
  const strongest = orderedInterests.filter(code => scores[code] === highest);
  const meaningful = strongest.length > 0 && strongest.length < orderedInterests.length;
  const sources = powerCareer.sources;
  const queryMode = resultMode && meaningful;
  root.innerHTML = `
    <div class="page-head"><h1>${tr(['Мамандықтар', 'Профессии', 'Careers'])}</h1></div>
    <section class="surface pad combo-sec">
      <h2>${tr(['ҰБТ-дағы бейіндік пәндерің қандай?','Какие у тебя профильные предметы ЕНТ?','Which UNT profile subjects do you take?'])}</h2>
      <p class="muted">${tr(['Комбинацияны таңда — төменде сол пәндермен түсуге болатын мамандықтар шығады.','Выбери комбинацию — ниже появятся специальности, куда можно поступить с этими предметами.','Pick a combination to see the specialties it opens.'])}</p>
      <div class="combo-grid2">
        <a class="combo2 all ${filter ? '' : 'on'}" href="${linkTo('')}" style="--a:#64748b;--b:#334155"><span class="c2-pics">${art('compass', { shape: 'circle', c1: '#64748b', c2: '#334155', size: 46 })}</span><span class="c2-names"><b>${tr(['Барлық мамандық','Все специальности','All specialties'])}</b></span><small>${Object.values(subjectPairs).reduce((a, p) => a + p.groups.length, 0)} ${tr(['топ','групп','groups'])}</small></a>
        ${COMBOS.map(([id, t, a, b]) => { const pair = subjectPairs[id]; const n = pair?.groups.length || 0; const [x, y] = tr(t).split(' + ');
          const pics = `<span class="c2-pics">${art(a[0], { shape: 'circle', c1: a[1], c2: shade(a[1]), size: 46 })}${y ? `<i>+</i>${art(b[0], { shape: 'circle', c1: b[1], c2: shade(b[1]), size: 46 })}` : ''}</span>`;
          const names = `<span class="c2-names"><b>${x}</b>${y ? `<b>${y}</b>` : ''}</span>`;
          return n ? `<a class="combo2 ${filter === id ? 'on' : ''}" href="${linkTo(id)}" style="--a:${a[1]};--b:${b[1]}">${pics}${names}<small>${n} ${tr(['мамандық тобы','групп','groups'])}</small></a>`
            : `<span class="combo2 soon" style="--a:${a[1]};--b:${b[1]}">${pics}${names}<small>${tr(['дайындалуда','готовится','coming soon'])}</small></span>`; }).join('')}
      </div>
    </section>
    <section class="surface pad" id="career-list">
      <div class="career-listhead"><h2>${filter && subjectPairs[filter] ? tr(subjectPairs[filter].title) : tr(['Барлық мамандықтар','Все специальности','All specialties'])}</h2>
        <label class="career-search">${icon('eye', 16)}<input id="career-query" type="search" placeholder="${tr(['Мамандық атауы немесе коды','Название или код','Name or code'])}"></label></div>
      <p id="career-count" class="muted small" aria-live="polite"></p>
      <div id="career-groups" class="career-groups"></div>
    </section>
    ${showPhysics ? `<section class="surface pad" id="career-power">
      <h2>${tr(powerCareer.name)} · ${powerCareer.group}</h2>
      <p>${tr(powerCareer.work)}</p>
      <dl class="career-facts">
        <div><dt>${tr(['Қажет дағдылар', 'Что нужно уметь', 'Skills'])}</dt><dd>${tr(powerCareer.skills)}</dd></div>
        <div><dt>${tr(['Қайда жұмыс істейді', 'Где можно работать', 'Career paths'])}</dt><dd>${tr(powerCareer.paths)}</dd></div>
        <div><dt>${tr(['Қазақстандағы орташа жалақы', 'Средняя зарплата в Казахстане', 'Average pay in Kazakhstan'])}</dt>
          <dd>${tr(['615 100 ₸/ай · 2026 жылғы сәуірдегі орташа есептелген жалақы.', '615 100 ₸/мес. · средняя начисленная зарплата за апрель 2026 года.', '₸615,100/month · average gross pay in April 2026.'])} <a class="link" href="${sources.wages}">${tr(['Ұлттық статистика бюросы', 'Бюро национальной статистики', 'Bureau of National Statistics'])}</a></dd></div>
        <div><dt>${tr(['Оқу нұсқасы · Астана', 'Вариант обучения · Астана', 'Study option · Astana'])}</dt>
          <dd>${tr(['ЕҰУ, «Электр энергетикасы» (6B07118). ҰБТ шегі — 95. 2026 жылғы қабылдау үшін оқу ақысы — ҚР азаматтарына 1 750 000 ₸/жыл.',
            'ЕНУ, «Электроэнергетика» (6B07118). Порог ЕНТ — 95. Стоимость для граждан РК при приёме 2026 года — 1 750 000 ₸/год.',
            'ENU, Electric Power Engineering (6B07118). The UNT threshold is 95. Tuition for Kazakhstani citizens entering in 2026 is ₸1,750,000 per academic year.'])} <a class="link" href="${sources.programs}">${tr(['Бағдарлама және шек', 'Программа и порог', 'Program and threshold'])}</a> · <a class="link" href="${sources.tuition}">${tr(['Оқу ақысының ресми кестесі', 'Официальный прейскурант', 'Official tuition schedule'])}</a></dd></div>
        <div><dt>${tr(['Оқу нұсқасы · Алматы','Вариант обучения · Алматы','Study option · Almaty'])}</dt>
          <dd>Satbayev University · ${tr(['Энергетика','Энергетика','Power Engineering'])} (6B07101).
            <a class="link" href="https://satbayev.university/ru/specialties/energetika">${tr(['Бағдарлама','Программа','Program'])}</a> ·
            <a class="link" href="https://official.satbayev.university/ru/dlya-studentov/stoimost-obucheniya">${tr(['Оқу ақысының кестесі','Прейскурант','Tuition schedule'])}</a></dd></div>
        <div><dt>${tr(['2026 жылғы грант нәтижесі · Қазақстан', 'Результат конкурса грантов 2026 · Казахстан', '2026 grant results · Kazakhstan'])}</dt>
          <dd>${tr(['B062 тобында жалпы конкурстың ең төменгі балы — 88, ауыл квотасы бойынша — 71. Бұл барлық ЖОО бойынша 2026 жылғы нәтижелер.',
            'По B062 минимум общего конкурса — 88, сельской квоты — 71. Это результаты 2026 года по всем вузам.',
            'For B062, the lowest scores were 88 in the general competition and 71 for the rural quota, across universities in 2026.'])} <a class="link" href="${sources.grants}">GrantKZ</a> · <a class="link" href="${sources.officialGrants}">${tr(['Министрлік жарияланымы', 'Публикация министерства', 'Ministry publication'])}</a></dd></div>
        <div><dt>${tr(['Қабылдау квоталары', 'Квоты при поступлении', 'Admissions quotas'])}</dt>
          <dd>${tr(['Квотаның талаптары санат пен білім беру бағдарламаларының тобына байланысты.',
            'Условия различаются по категории поступающего и группе образовательных программ.',
            'Eligibility depends on the applicant category and the group of degree programs.'])} <a class="link" href="https://adilet.zan.kz/rus/docs/V2300033174">${tr(['Ресми тізім', 'Официальный перечень', 'Official list'])}</a></dd></div>
      </dl>
    </section>
    <section class="surface pad" id="career-science">
      <h2>${tr(['Физика, математика және статистика', 'Физика, математика и статистика', 'Physics, mathematics and statistics'])}</h2>
      <dl class="career-facts">
        <div><dt>B054 · ${tr(['Физик және зертхана маманы', 'Физик и специалист лаборатории', 'Physicist and laboratory specialist'])}</dt><dd>
          ${tr(['Өлшеу жүргізеді, тәжірибе нәтижелерін тексереді, физикалық құбылыстарды модельдейді. ЕҰУ бағдарламалары: физика, ядролық физика және техникалық физика. ЖОО жариялаған ҰБТ шегі — 95.',
            'Проводит измерения, проверяет результаты экспериментов и моделирует физические явления. Программы ЕНУ: физика, ядерная и техническая физика. Опубликованный вузом порог ЕНТ — 95.',
            'Takes measurements, checks experimental results and models physical phenomena. ENU programs: physics, nuclear physics and technical physics. The published university UNT threshold is 95.'])}</dd></div>
        <div><dt>B055 · ${tr(['Математик және статистик', 'Математик и статистик', 'Mathematician and statistician'])}</dt><dd>
          ${tr(['Деректерді талдайды, статистикалық модель құрады және нәтижедегі белгісіздікті түсіндіреді. ЕҰУ бағдарламалары: математика және статистика. ЖОО жариялаған ҰБТ шегі — 110.',
            'Анализирует данные, строит статистические модели и объясняет неопределённость результатов. Программы ЕНУ: математика и статистика. Опубликованный вузом порог ЕНТ — 110.',
            'Analyses data, builds statistical models and interprets uncertainty. ENU programs: mathematics and statistics. The published university UNT threshold is 110.'])}</dd></div>
      </dl>
      <p>${tr(['ЕҰУ-дың 2026 жылғы қабылдау прейскурантында 6B05 саласы үшін ҚР азаматтарына оқу ақысы жылына 1 750 000 ₸ деп көрсетілген.',
        'По прейскуранту ЕНУ для приёма 2026 года стоимость по области 6B05 для граждан РК — 1 750 000 ₸ за учебный год.',
        'ENU lists tuition for the 6B05 field for Kazakhstani citizens entering in 2026 at ₸1,750,000 per academic year.'])}</p>
      <p><a class="link" href="${sources.programs}">${tr(['Бағдарламалар және ҰБТ шектері','Программы и пороги ЕНТ','Programs and UNT thresholds'])}</a> ·
        <a class="link" href="${sources.tuition}">${tr(['Оқу ақысының кестесі','Прейскурант','Tuition schedule'])}</a></p>
    </section>
    ` : ''}
    ${!filter && published.length ? `<section class="surface pad"><h2>${tr(['Каталогтағы басқа мамандықтар', 'Другие профессии каталога', 'Other catalog careers'])}</h2>
      <div class="card-grid">${published.map(item => `<article><h3>${escape(item.data?.[lang]?.name || item.slug)}</h3><p>${escape(item.data?.[lang]?.summary || '')}</p></article>`).join('')}</div></section>` : ''}`;

  const query = root.querySelector('#career-query');
  const field = { value: '' };
  const grid = root.querySelector('#career-groups');
  const counter = root.querySelector('#career-count');
  const draw = () => {
    const term = query.value.trim().toLocaleLowerCase(lang).replace(/^в(?=\d)/, 'b');
    const fields = groups.filter(([code, sector, interests, title]) =>
      (!field.value || sector === field.value) &&
      (!queryMode || strongest.some(interest => interests.includes(interest))) &&
      (!term || [code, ...title, ...catalogFields[sector]].some(value => value.toLocaleLowerCase(lang).includes(term))));
    counter.textContent = `${tr(['Бағыттар', 'Направления', 'Fields'])} · ${fields.length}/${groups.length}`;
    grid.innerHTML = fields.map(([code, sector, , title, pair]) => {
      const profile = psychologyProfiles[code];
      const historical = profile?.grants.at(-1);
      const item=added.find(g=>g.code===code); const [general, rural] = item?.grants.at(-1)?.[0]===2026 ? item.grants.at(-1).slice(2) : historical ? [historical[1], historical[2] === '—' ? null : historical[2]] : bgScore[code] || grantResults2026[code] || miScore[code] || [];
      const detail = code === powerCareer.group ? 'career-power' : ['B054','B055'].includes(code) ? 'career-science' : '';
      const grant = general ? `${tr(['Жалпы конкурс','Общий конкурс','General competition'])} · ${general}` :
        tr(['Салыстыруға келетін грант балы жоқ','Нет сопоставимого балла гранта','No comparable grant score']);
      const gi = GLYPHS[code] || [SECTOR_ICON[sector] || 'compass', '#5b6b85', '#2f3d55'];
      return `<article class="career-group">
      <div class="cg-head">${art(gi[0], { shape: 'circle', c1: gi[1], c2: gi[2], size: 40 })}<div><span class="tag">${code}</span><h3>${tr(title)}</h3></div></div><small>${tr(catalogFields[sector])} · ${tr(subjectPairs[pair].title)}</small>
      <small>${grant}${rural ? ` · ${tr(['ауыл квотасы','сельская квота','rural quota'])} ${rural}` : ''}</small>
      ${detailed.has(code) ? `<a class="btn ghost" href="#/specialties/${code}">${tr(['Толық ашу','Подробнее','Open details'])} →</a>` : ''}
      ${profile && !detailed.has(code) ? `<a class="btn ghost" href="${linkTo(filter || pair)}/${code}">${tr(['Карточканы ашу','Открыть карточку','Open profile'])} →</a>` : ''}
      ${detail ? `<button type="button" class="btn ghost career-example" data-target="${detail}">${tr(['Мамандық мысалы', 'Пример профессии', 'Career example'])} →</button>` : ''}
    </article>`; }).join('');
  };
  query.oninput = draw;
  grid.onclick = (event) => {
    const detailLink = event.target.closest('.career-example');
    if (detailLink) root.querySelector('#' + detailLink.dataset.target).scrollIntoView({ block: 'start' });
  };
  draw();
}
