import { TESTS } from './i18n.js?v=39';
import { MAIN_TESTS } from './test-plan.js?v=54';
import { TALENTS } from './tests/qabilet.js?v=46';
import { notes } from './consultation-notes.js?v=57';
import { studyRoutes } from './consultation-study.js?v=58';
import { activitySkills } from './career-catalog.js?v=58';

const kk = value => Array.isArray(value) ? value[0] : value?.kk ?? value ?? '';
const esc = value => String(value ?? '').replace(/[&<>"']/g,
  char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const readable = (value, limit) => {
  const text = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (text.length <= limit) return text;
  const boundary = text.lastIndexOf(' ', limit);
  return text.slice(0, boundary > limit / 2 ? boundary : limit).trimEnd() + '…';
};
const validScore = score => Number.isFinite(score) && score >= 0 && score <= 100;
const section = (title, subtitle, blocks) => ({ title, subtitle, blocks: blocks.filter(Boolean) });
const paragraph = (heading, text) => ({ heading, text });
const description = entry => {
  const value = kk(entry?.study || entry?.about || entry?.tag);
  return typeof value === 'string' ? readable(value, 440) : '';
};

function testMetrics(key, result, resources) {
  if (key === 'types16') {
    return Object.entries(resources.AXES).flatMap(([axis, names]) => {
      const score = result?.pct?.[axis];
      if (!validScore(score)) return [];
      const reverse = score < 50;
      return [{
        key: axis, name: kk(names[reverse ? 1 : 0]), score: reverse ? 100 - score : score,
        caption: `${kk(names[0])} ${score} · ${kk(names[1])} ${100 - score}`,
        note: `Бұл жұп ${kk(names[2]).toLowerCase()} деген сұраққа қатысты.`,
      }];
    });
  }
  const definitions = key === 'gardner' ? resources.INTEL : key === 'qabilet' ? TALENTS
    : resources.DEFS[key]?.profile?.types;
  return Object.entries(result?.pct || {}).flatMap(([scale, score]) => {
    const entry = definitions && Object.hasOwn(definitions, scale) && definitions[scale];
    if (!entry || !validScore(score)) return [];
    const name = kk(entry.short || entry.name);
    return [{ key: scale, name, score, note: key === 'psychotype' || key === 'egogram' ? '' : description(entry) }];
  }).sort((a, b) => b.score - a.score);
}

function compare(values) {
  if (values.length < 2) return 'Шкалаларды салыстыруға дерек аз. Оқушы нақты ісін сипаттаған кезде ғана осы көрсеткішті талқылаңыз.';
  const [first, second] = values;
  if (first.score === values.at(-1).score) return 'Шкалалар тең. Осы жауаптардан бір жетекші бағытты бөліп көрсетуге болмайды. Оқушының нақты мысалы мен қосымша дерегіне сүйеніңіз.';
  if (first.score - second.score <= 8) return `«${first.name}» мен «${second.name}» нәтижелері бір-біріне жақын. Кеңесте екісін тең дәрежеде зерттеп, оқушы қай жағдайға қай тәсілді таңдайтынын сұраңыз.`;
  return `Осы тесттің ішінде «${first.name}» (${first.score}) «${second.name}» (${second.score}) көрсеткішінен алда. Айырмашылықты түсіндіру үшін оқушыдан жоғары шыққан қасиетке соңғы нақты мысал сұраңыз.`;
}

function individualPages(test, values, data) {
  const name = kk(test.name);
  const [intro, use, question, exercise] = notes[test.key];
  const last = values.at(-1);
  const direction = test.key === 'types16'
    ? values.some(row => row.score < 57)
      ? 'Кемінде бір жұп ортаға жақын. Ондай жұпта екі тәсілді қолдануға бейім болуы мүмкін. Төрт әріпке қарап қорытындыны біржақты бекітпеңіз.'
      : 'Төрт жұптың таралымы көрсетілген. Әрқайсысын мектептегі нақты мысалмен жеке тексеріңіз.'
    : compare(values);
  const interpretation = values.slice(0, 3).filter(row => row.note)
    .map(row => paragraph(row.name, row.note));
  const caution = test.key === 'types16' || values.length < 2 || values[0].score === last.score
    ? 'Нәтижені оқушы оқыған тіл, уақыт және тест тапсыру жағдайымен байланыстыра қараңыз.'
    : `«${last.name}» (${last.score}) осы тест ішінде төменірек шыққан. Оқушы бұл әрекетті ұнатпай ма, әлде оған байқап көруге жағдай болмады ма, екеуін бөлек сұраңыз.`;
  return [
    section(name, '1/2 · Шкалалар және нәтижені оқу', [
      paragraph('Нені қарастырады?', intro),
      values.length ? { heading: 'Оқушының көрсеткіштері', metrics: values.slice(0, test.key === 'qabilet' ? 8 : 9) }
        : paragraph('Оқушының көрсеткіштері', 'Тест аяқталған, бірақ бұл сессияда салыстыруға жарамды шкала сақталмаған.'),
      paragraph('Ішкі айырмашылық', direction),
      paragraph('Бағанды қалай оқу керек?', '0–100 — осы тесттің ішкі шкаласы. Басқа тесттің ұпайымен тікелей салыстырылмайды.'),
    ]),
    section(name, '2/2 · Кеңес үстінде нақтылау', [
      paragraph('Нәтижені қалай қолданамыз?', use),
      ...interpretation,
      paragraph('Оқушыдан сұрайтын сұрақ', question),
      paragraph('Байқап көруге болатын қадам', exercise),
      paragraph('Нені ескереміз?', caution),
      test.key === 'qabilet' && Number.isFinite(data?.answered) && paragraph('Жауап саны', `Тіркелген жауап саны — ${data.answered}. Барлық жұпқа жауап берілмесе, нәтиженің толықтығын нақтылаңыз.`),
    ]),
  ];
}

const dominant = rows => rows?.length > 1 && rows[0].score - rows[1].score > 8 ? rows[0] : null;
const line = row => row ? `«${row.name}» (${row.score})` : '';
const highPriorities = (rows, max = 2) => rows?.length > 1 && rows[0].score !== rows.at(-1).score
  ? rows.slice(0, max).map(line).join(' және ') : '';
const prompt = (value, next) => value
  ? `Оқушы анкетада «${value}» деп жазған. ${next}` : next;

function portraitPages(metrics, context, testCount) {
  const interest = metrics.riasec || [];
  const skill = metrics.abilities || [];
  const interests = highPriorities(interest);
  const skillLead = dominant(skill);
  const link = interests && skill.find(row => row.key === activitySkills[interest[0].key]);
  const climate = highPriorities(metrics.work_prefs);
  const traits = highPriorities(metrics.personality);
  const values = highPriorities(metrics.values);
  const motives = highPriorities(metrics.motivation);
  const thinking = highPriorities(metrics.gardner);
  const objects = highPriorities(metrics.klimov);
  const idea = context.get('dream_jobs');
  const hobby = context.get('flow') || context.get('free_time');
  const subjects = context.get('easy_subjects') || context.get('fav_subjects');
  const peer = metrics.types16?.find(row => row.key === 'EI');
  const style = metrics.types16?.find(row => row.key === 'JP');
  const talents = highPriorities(metrics.qabilet);
  const habits = highPriorities(metrics.egogram, 1);
  const extraMotives = highPriorities(metrics.enneagram, 1);
  const situational = metrics.psychotype?.some(row => row.score !== metrics.psychotype[0].score);
  const compareWork = climate && traits
    ? `Жұмыс ортасында ${climate} жиі таңдалған, ал мінез туралы жауаптарда ${traits} көрінеді. Бірі қолайлы жағдайды көрсетеді, екіншісі оқушының сол жағдайда өзін қалай ұстайтынын әңгімелеуге көмектеседі. Бір топтық және бір жеке жұмысты салыстырыңыз.`
    : climate
      ? `Оқушы жұмыс ортасында ${climate} шарттарын жоғары қойған. Бір мамандықтың екі жұмыс орнын салыстырып, қай ортада ойын жақсы жеткізетінін нақтылаңыз.`
      : traits
        ? `Күнделікті мінезді сипаттағанда ${traits} көбірек көрінген. Бұл белгілер үйде, мектепте және жаңа топта бірдей көріне ме, оқушы мысалымен тексеріңіз.`
        : 'Жұмыс ортасы мен күнделікті мінез бойынша басым айырма байқалмады немесе жауап әлі жоқ. Оқушының жеке және топтық тапсырмадағы тәжірибесінен бастаңыз.';
  const overlap = link
    ? `Қызығушылықта ${line(interest[0])} байқалады. Осы әрекетке жақын дағдыны оқушы ${line(link)} деп бағалаған.${skillLead && skillLead.key !== link.key ? ` Өзіндік бағалауда ${line(skillLead)} алда. Бұл екі дерек әртүрлі қырды ашады. Оқушыға өзі сенетін дағды мен үйренгісі келетін бағыттың екеуін де байқап көруге мүмкіндік беріңіз.` : ' Екі жауапты бір нақты жұмыспен байланыстырыңыз. Оқушы сол әрекетті таңдағанын және оны қалай орындағанын бөлек сипаттасын.'}`
    : interests
      ? `Қызығушылықтан ${interests} бағыттары көрінеді. Дағдыны нақтылайтын жарамды жауап әзірге жеткіліксіз. Ұнаған істі оқушы қандай деңгейде өз бетімен атқарғанын жұмыс үлгісі арқылы талқылаңыз.`
      : 'Қызығушылықтың қай түрі алда екенін сенімді бөліп айтуға дерек аз. Оқушыдан соңғы айда өз еркімен таңдаған екі істі және сол істердің қай бөлігі ұнағанын сұраңыз.';
  if (!testCount) return [section('Оқушының психологиялық портреті', 'Кеңеске бастапқы материал', [
    paragraph('Анкетадан бастау', prompt(idea || hobby, 'Оқушыдан соңғы уақытта өз еркімен істеген жұмысын және соған не себеп болғанын сұраңыз.')),
    paragraph('Келесі дерек', 'Салыстырмалы портрет үшін кемінде екі түрлі қырды өлшейтін нәтиже және оқушының нақты мысалы қажет.'),
  ])];
  return [
    section('Оқушының психологиялық портреті', '1/3 · Қызығушылық, дағды және оқу тәжірибесі', [
      paragraph('Оқушыны қай істен танып көреміз?', prompt(hobby, 'Қай бөлігі қызық болғанын, қанша уақыт айналысқанын және кімнің бастамасымен істегенін сұраңыз. Осы үш дерек қызығушылықтың күнделікті әрекетпен байланысын көрсетеді.')),
      paragraph('Қызығушылық пен өзіндік бағаның байланысы', overlap),
      objects && paragraph('Жұмыс әрекеті мен нысаны', `Климовта ${objects} көрінеді. ${interests ? `RIASEC-тегі ${interests} жауабын осы нысандармен байланыстырып, оқушының нені және онымен қалай жұмыс істегісі келетінін сұраңыз.` : 'Сол нысанмен қандай әрекет қызық болатынын нақтылаңыз.'}`),
      paragraph('Сабақтағы тәжірибемен салыстыру', prompt(subjects, thinking
        ? `Гарднер сауалнамасында ${thinking} алда. Сыныптағы немесе үйдегі мысалдан оқушының тапсырманы қалай түсініп, нәтижесін қалай көрсететінін тексеріңіз. Баға, ұнату және өз бетімен орындау үш бөлек дерек.`
        : 'Оқушы жеңіл көрген пәннен соңғы тапсырманы мысалға алсын. Не істегенін, кім көмектескенін және нәтижені қалай тексергенін ретімен айтсын.')),
      paragraph('Кеңесшіге байқау', 'Оқушы бұрын қолы жеткен әрекеттерді жиі атай алады. Қолжетімді үйірме мен құралды сұрап, тәжірибесі болмаған бағытты талқылауға да қалдырыңыз.'),
    ]),
    section('Оқушының психологиялық портреті', '2/3 · Орта, қарым-қатынас және ынта', [
      paragraph('Қай ортада ашылады?', compareWork),
      (peer || style) && paragraph('Топтағы және жеке жұмыс тәсілі',
        [peer && peer.caption, style && style.caption].filter(Boolean).join(' · ') +
        '. Осы жауаптарды әдет туралы болжам ретінде пайдаланыңыз. Мысалы, оқушы кездесуде белсенді тыңдап, кейін жалғыз отырып шешім дайындауы мүмкін. Бір әрекеттің әр кезеңінде тәсілі өзгеретінін сұраңыз.'),
      paragraph('Нені маңызды көреді, істі неге жалғастырады?', values && motives
        ? `Құндылық таңдауда ${values}, ынтада ${motives} көрінеді. Бірі жұмыстан не күтетінін, екіншісі қиын тұста жұмысты жалғастыруға не көмектесетінін ашуы мүмкін. Екеуіне ортақ бір жобаны және сәйкес келмеген бір жағдайды сұраңыз.`
        : (values || motives) ? `Оқушы үшін ${values || motives} жоғарырақ. Оны қай күні, қай жұмыста сезінгенін және шарт өзгерсе не істейтінін нақтылаңыз.`
        : 'Құндылық пен ынта шкалалары бойынша дерек жеткіліксіз. Оқушыға бір істі бастап, кейін неге жалғастырғанын мысалмен айтқызыңыз.'),
      talents && paragraph('Өзіндік баға мен таңдалған әрекет', `QABILET жауаптарындағы ${talents} тақырыптарын ${skillLead ? 'өзіндік бағалаудағы ' + line(skillLead) + ' дағдысымен' : 'оқушының соңғы сәтті жұмысымен'} байланыстырып көріңіз. Оқушы сипаттамамен келіскенде, оны дәлелдейтін нәтиже мен басқа адамның кері байланысын бөлек сұраңыз.`),
      paragraph('Қысым мен кері байланыс', (habits || extraMotives || situational)
        ? `${habits ? 'Қарым-қатынас жауабында ' + habits + ' байқалды. ' : ''}${extraMotives ? 'Эннеаграммада ' + extraMotives + ' сипаттамасын өзі жиі таңдаған. ' : ''}${situational ? 'Жағдаяттарға берген жауабы да әртүрлі. ' : ''}Осы жауаптарды бір оқиғаға қолданып салыстырыңыз. Топ оған ескерту жасағанда, оқушы не істеді, неге солай істеді және басқа топта қалай әрекет етер еді?`
        : 'Жаңа тапсырмада көмекті қалай сұрайтынын және қате шыққан соң қандай қадам жасайтынын байқаңыз. Топтағы рөл мен нұсқаулық өзгерсе, жауабы да өзгеруі мүмкін.'),
      paragraph('Оқушыдан сұраңыз', '«Өзіңді жақсы көрсеткен бір жұмыс пен қиналған бір жұмысты салыстыршы. Айырмашылық неде болды — тапсырма, орта, уақыт, әлде қолдау ма?»'),
    ]),
    section('Оқушының психологиялық портреті', '3/3 · Консультация шешімі және келесі қадам', [
      paragraph('Оқушы ойындағы бағыт', prompt(idea, interests
        ? `Аталған кәсіптің күнделікті міндеттерін ${interests} жауаптарымен салыстырыңыз. Бастапқы таңдаудан жұмыс мазмұнына қызығу мен мамандықтың атауына қызығуды ажыратыңыз.`
        : 'Мамандық ойына келмесе, алдымен істегісі келетін әрекет пен еш істегісі келмейтін әрекетті таңдасын.')),
      paragraph('Бірінші кездесуде тексерілетін болжам', skillLead
        ? `Оқушы ${line(skillLead)} дағдысына сенеді. Өзі аяқтаған жұмыстан нақты мысал сұрап, әрекеті, нәтижесі және қолдау көлемін бөлек белгілеңіз. Бағыт ұсынғанда осы дәлел мен қызығушылықты қатар қойыңыз.`
        : 'Оқушы өткен аптадан бір нақты нәтижесін көрсетсін. Қай әрекетті өзі жасады, қай жері көмекті қажет етті, не ұнады — осы үш белгіні жазып алыңыз.'),
      paragraph('Екі бағытты тәжірибеде салыстыру', 'Екі бөлек жұмыс мазмұнын таңдаңыз. Әрқайсысына 20–30 минуттық тапсырма, жұмыс орнын қысқа бақылау немесе сол маманмен әңгіме белгілеңіз. Соңында оқушы қызыққан тұсын, қиналған жерін және қайта істегісі келетінін жеке жазсын.'),
      paragraph('Қандай дерек шешімді өзгертеді?', 'Егер оқушы таңдаған істен үнемі шаршаса, оған жұмыс қарқыны немесе ортасы әсер етіп тұр ма, қараңыз. Егер тапсырманы ұнатып, бірақ бастауға қиналса, бір рет үлгі көрсеткеннен кейін қайта байқап көріңіз. Нәтижені келесі кездесуде салыстырыңыз.'),
      paragraph('Кеңес қорытындысын тіркеу', 'Оқушымен бірге екі ықтимал бағытты, оларды қолдайтын нақты мысалды және бір ай ішінде жасайтын келесі қадамды бекітіңіз. Бір жолды қазір бірден таңдау міндетті емес.'),
    ]),
  ];
}

function renderBlock(block) {
  const content = block.metrics ? `<ul class="consult-bars">${block.metrics.map(row =>
    `<li><span>${esc(row.caption || row.name)}</span><b>${row.score}${row.caption ? '' : '/100'}</b>
    <meter aria-label="${esc(row.name)}" min="0" max="100" value="${row.score}"></meter></li>`).join('')}</ul>`
    : block.links ? `<p class="consult-links">${block.links.map(({name, code}) =>
      `<a href="#/specialties/${encodeURIComponent(code)}">${esc(name)} ↗</a>`).join('')}</p>`
      : `<p>${esc(block.text)}</p>`;
  return `<div class="consult-block"><h3>${esc(block.heading)}</h3>${content}</div>`;
}

export function consultationReport(sessions, resources) {
  const latest = new Map();
  for (const row of sessions) {
    if (row.status === 'completed' && !latest.has(row.test_key)) latest.set(row.test_key, row);
  }
  const answers = latest.get('anketa')?.answers;
  const questions = resources.ANKETA.levels.flatMap(level => level.q);
  const included = ['free_time', 'flow', 'fav_subjects', 'easy_subjects', 'unt_pair', 'dream_jobs', 'top_values', 'strengths', 'help_needed'];
  const context = new Map(included.flatMap(key => {
    const question = questions.find(q => q.id === key);
    const raw = answers?.[key];
    if (!question || raw == null || raw === '') return [];
    const value = readable((Array.isArray(raw) ? raw : [raw]).map(item =>
      kk(question.options?.find(option => String(option.v) === String(item))?.label ?? item)).filter(Boolean).join(', '), 230);
    return value ? [[key, value]] : [];
  }));
  const title = 'Толық кәсіби бағдар есебі';
  const missing = MAIN_TESTS.filter(test => !latest.has(test.key));
  const metrics = {};
  const details = [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))]
    .filter(test => notes[test.key] && latest.has(test.key)).flatMap(test => {
      const result = latest.get(test.key).result;
      const values = testMetrics(test.key, result, resources);
      metrics[test.key] = values;
      return individualPages(test, values, result);
    });
  const first = section('Оқушының анкетасы', 'Кеңес туралы бастапқы дерек', [
    paragraph('Негізгі тесттердің аяқталуы', `${MAIN_TESTS.length - missing.length} / ${MAIN_TESTS.length} аяқталған.${missing.length ? ' Әлі тапсырылмаған: ' + missing.map(test => kk(test.name)).join(', ') + '.' : ''}`),
    ...Array.from(context.entries(), ([key, value]) => paragraph(kk(questions.find(q => q.id === key).text), value)),
    !context.size && paragraph('Анкета', 'Есепке алатын жауап әзірге жоқ.'),
  ]);
  const routes = studyRoutes(latest.get('riasec')?.result, answers?.unt_pair, latest.get('abilities')?.result, kk);
  const careerGuide = section('Ұсынылатын оқу және жұмыс бағыттары', 'Мамандықтар каталогы', [
    paragraph('Ұсыныстар қалай іріктелді?', routes.length
      ? 'RIASEC қызығушылықтары және тапсырылған болса, дағдының өзіндік бағасы қатар ескерілді. ҰБТ пәндері қабылдау талабын талқылауға көмектеседі. Күнделікті жұмысы жақын бағдарламалар бір бағыттың ішінде берілді.'
      : 'Мамандық ұсынуға RIASEC бойынша толық әрі бір-бірінен ажыратылатын жауап керек. Кеңесте алдымен оқушы бұрын өз еркімен істеген жұмысты және сол жұмыста оған не ұнағанын сұраңыз.'),
    routes.length && { heading: 'Осы есептегі бағыттар', links: routes.map(route => route.blocks.find(block => block.links).links[0]) },
  ]);
  const sections = [first, ...details, ...portraitPages(metrics, context, details.length / 2), careerGuide, ...routes];
  return {
    title, sections, hasResults: latest.size > 0,
    body: `<nav class="consult-index" aria-label="Есеп мазмұны">${sections.map((item, index) =>
      `<button class="btn ghost small" type="button" data-consult-jump="${index}">${esc(item.title)}${item.subtitle.includes('/') ? ' · ' + item.subtitle.split(' · ')[0] : ''}</button>`).join('')}</nav>`
      + sections.map((item, index) => `<section class="consult-page" id="consult-page-${index}">
      <p class="consult-kicker">${esc(item.subtitle)}</p><h2>${esc(item.title)}</h2>${item.blocks.map(renderBlock).join('')}</section>`).join(''),
  };
}
