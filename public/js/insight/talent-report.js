// BAĞYT · the ÄLEUET result: a map of 34 talents in four groups, a page for every talent, a psychological portrait,
// the profession directions and the professions. The pages are in tests/qab-pages-*.js, the taglines in tests/qab_book_*.js.
import { getLang } from '../i18n.js?v=89';
import { TALENTS, DOMAINS } from '../tests/qabilet.js?v=184';
import { CAREERS } from '../tests/qab_careers.js?v=184';
import { BRANCHES, PICTURES } from '../tests/qab_branches.js?v=184';
import { WEIGHTS } from '../tests/qab-weights.js?v=184';
import { OPENING, PARAGRAPHS } from '../tests/qab-portrait.js?v=184';
import { gallupName } from '../tests/qab_names.js?v=90';
import { needIn, hardIn, penalty, likeness } from './talent-fit.js?v=185';
import { careerGroups } from '../career-catalog.js?v=89';
import { UNT_FIELDS, NEAR_WORDS, spreadOf } from './unt-fields.js?v=90';
import { directionWeb } from './figures.js?v=78';
import { say } from './test-sections.js?v=90';

const n = (...parts) => say(parts);
const lower = text => /^[A-ZА-ЯӘҒҚҢӨҰҮҺІЁ]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
const joined = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} ${n('және', 'и', 'and')} ${list.at(-1)}`;
const nameOf = key => say(TALENTS[key].name), quote = key => getLang() === 'en' ? `“${nameOf(key)}”` : `«${nameOf(key)}»`;
const GROUPS = Object.keys(DOMAINS);

// ---------- texts
/** English takes its taglines from the first version of the test. */
const englishBook = () => Object.fromEntries(Object.entries(TALENTS).map(([key, talent]) => [key, { tag: say(talent.tag), plus: talent.plus.slice(0, 4).map(item => capital(say(item))) }]));
const LOAD = {
  kk: () => Promise.all([import('../tests/qab_book_kk.js?v=184'), import('../tests/qab-pages-kk.js?v=184')]),
  ru: () => Promise.all([import('../tests/qab_book_ru.js?v=90'), import('../tests/qab-pages-ru.js?v=184')]),
  en: () => Promise.all([{ default: englishBook() }, import('../tests/qab-pages-en.js?v=184')]),
};
const books = {};
export function loadTalentBook() {
  const lang = getLang();
  return books[lang] ||= LOAD[lang]().then(([book, pages]) => Object.fromEntries(Object.keys(TALENTS).map(key => [key, { ...book.default[key], ...pages.default[key] }]))).catch(error => { delete books[lang]; throw error; });
}

// Talents that help most in each direction of the ҰБТ.
const FIELD_TALENTS = {
  med: ['empathy', 'responsibility', 'restorative', 'learner', 'deliberative', 'discipline'],
  ped: ['developer', 'communication', 'includer', 'positivity', 'responsibility', 'individualization'],
  soc: ['empathy', 'communication', 'input', 'individualization', 'harmony', 'connectedness'],
  biz: ['strategic', 'command', 'analytical', 'competition', 'activator', 'woo'],
  it: ['analytical', 'learner', 'focus', 'restorative', 'strategic', 'ideation'],
  eng: ['arranger', 'analytical', 'restorative', 'discipline', 'achiever', 'focus'],
  sci: ['intellection', 'input', 'learner', 'analytical', 'context', 'focus'],
  agr: ['connectedness', 'responsibility', 'discipline', 'achiever', 'adaptability', 'deliberative'],
  art: ['ideation', 'maximizer', 'significance', 'input', 'futuristic', 'context'],
  ser: ['adaptability', 'woo', 'positivity', 'arranger', 'includer', 'activator'],
};

// ---------- what suits
// Results of the second version of the test are compared with every profession over all 34 talents. The first version keeps
// the count it was made with (talentDirections, talentCareers below), so that nobody's list changes afterwards.
const needOf = (id, key) => needIn(WEIGHTS[id], key);
const CLOSE = 0.2, CLOSE_MIN = 5; // a profession is close from this score on; at least five are always shown as close
/** { directions, careers } from all 34 talents: up to twelve professions, no more than two of one direction and one creative. */
export function wholeMatch({ rank, pct }) {
  const keys = Object.keys(TALENTS), place = key => rank.indexOf(key) + 1, person = keys.map(key => pct?.[key] ?? 35 - place(key));
  const byNeed = id => (a, b) => needOf(id, b) * (35 - place(b)) - needOf(id, a) * (35 - place(a));
  const all = CAREERS.map(career => {
    const { essential, helpful } = WEIGHTS[career.id], hard = hardIn(WEIGHTS[career.id], rank);
    const needed = [...essential, ...helpful].sort(byNeed(career.id)), high = needed.filter(key => place(key) <= 15);
    return { ...career, hard, fit: high.length ? high : needed.slice(0, 2), score: likeness(keys.map(key => needOf(career.id, key)), person) - penalty(hard) };
  }).sort((a, b) => b.score - a.score);
  const directions = spreadOf(Object.keys(UNT_FIELDS).map(key => {
    const own = CAREERS.filter(career => career.field === key), need = Object.fromEntries(keys.map(talent => [talent, own.reduce((sum, career) => sum + needOf(career.id, talent), 0) / own.length]));
    return { key, field: UNT_FIELDS[key], talents: keys.filter(talent => need[talent] >= 1).sort((a, b) => need[b] * (35 - place(b)) - need[a] * (35 - place(a))), value: likeness(keys.map(talent => need[talent]), person) };
  }));
  return { directions, careers: varied(all) };
}
/** No more than two professions of one direction and one creative, twelve at most. */
function varied(list) {
  const used = {};
  let creative = false;
  return list.filter(career => {
    if ((used[career.field] || 0) >= 2 || (career.creative && creative)) return false;
    used[career.field] = (used[career.field] || 0) + 1; creative ||= career.creative;
    return true;
  }).slice(0, 12);
}

/** Directions from the closest to the farthest; the value is how high the talents of the direction stand in the student's list. */
export function talentDirections(rank) {
  const rows = Object.entries(FIELD_TALENTS).map(([key, talents]) => ({ key, field: UNT_FIELDS[key], talents: [...talents].sort((a, b) => rank.indexOf(a) - rank.indexOf(b)),
    value: talents.reduce((sum, talent) => sum + 1 - rank.indexOf(talent) / (rank.length - 1), 0) / talents.length }));
  return spreadOf(rows);
}

/** Up to twelve professions: no more than two of one direction and one creative. */
export function talentCareers(rank, directions = talentDirections(rank)) {
  const place = key => rank.indexOf(key) + 1, weight = key => { const at = place(key); return at <= 5 ? 6 : at <= 10 ? 4 : at <= 15 ? 2 : at <= 24 ? 0.5 : 0; };
  const near = Object.fromEntries(directions.map(row => [row.key, row.near]));
  return varied(CAREERS.map(career => ({ ...career, fit: career.talents.filter(key => place(key) <= 10).sort((a, b) => place(a) - place(b)), score: career.talents.reduce((sum, key) => sum + weight(key), 0) + 5 * near[career.field] }))
    .filter(career => career.fit.length).sort((a, b) => b.score - a.score));
}

// ---------- blocks
const mapBlock = rank => ({ kind: 'talentmap', heading: n('34 талантыңның картасы', 'Карта твоих 34 талантов', 'The map of your 34 talents'),
  note: n('Таланттар төрт топқа бөлінген, сан оның сендегі орнын көрсетеді. Қанық түспен боялғаны алғашқы он талантың.', 'Таланты разделены на четыре группы, число показывает место каждого у тебя. Яркие плитки: первые десять.', 'The talents are in four groups; the number is the place in your list. The bright ones are your first ten.'),
  hint: n('Талантты басып, толық сипаттамасын оқы.', 'Нажми на талант, чтобы прочитать о нём.', 'Tap a talent to read about it.'),
  groups: GROUPS.map(group => ({ name: say(DOMAINS[group].name), gallup: gallupName(group), color: DOMAINS[group].color, dark: DOMAINS[group].c2,
    items: rank.map((key, index) => ({ key, rank: index + 1, top: index < 10, name: nameOf(key), gallup: gallupName(key) })).filter(item => TALENTS[item.key].dom === group) })) });

function groupsBlock(rank) {
  const count = group => rank.slice(0, 10).filter(key => TALENTS[key].dom === group).length;
  return { kind: 'tiles', heading: n('Төрт топ: алғашқы он талантың қайда жатыр', 'Четыре группы: где твои первые десять', 'Four groups: where your first ten are'), columns: 4, small: 1,
    items: GROUPS.map(group => ({ color: DOMAINS[group].color, title: `${say(DOMAINS[group].name)}: ${count(group)}`, text: say(DOMAINS[group].about) })) };
}

const pageBase = (rank, index, book) => {
  const key = rank[index], group = DOMAINS[TALENTS[key].dom];
  return { kind: 'talent', key, rank: index + 1, name: nameOf(key), gallup: gallupName(key), group: say(group.name), color: group.color, dark: group.c2, tag: book[key].tag };
};
/** How the talent shows in this person: by its place in the list. */
function ownPart(rank, index, book) {
  const text = book[rank[index]], at = index + 1;
  return { title: n(`Ал сенде: ${at}-орын`, `А у тебя: ${at}-е место`, `In you: no. ${at}`), text: at <= 10 ? text.hi : at <= 24 ? text.mid : text.low,
    word: at <= 10 ? n('Ең күшті он талантыңның бірі', 'Один из десяти самых сильных', 'One of your ten strongest') : at <= 24 ? n('Керек кезде іске қосылады', 'Включается, когда нужно', 'It works when needed') : n('Саған көп күш түсіретін жері', 'Здесь тебе труднее', 'This takes you more effort') };
}
/** First what the talent is, then how it shows in the person. */
function talentPage(rank, index, book) {
  const text = book[rank[index]];
  return { ...pageBase(rank, index, book), lead: text.what, parts: [
    { title: n('Күнделікті өмірде', 'В обычной жизни', 'In everyday life'), text: text.life },
    { title: n('Оқу мен жұмыста', 'В учёбе и работе', 'In study and work'), text: text.work },
    { title: n('Сақ болатын жері', 'Чего остерегаться', 'What to watch for'), text: text.care },
  ], own: ownPart(rank, index, book) };
}
/** Half a page in the combined booklet. */
const halfTalent = (rank, index, book) => ({ ...pageBase(rank, index, book), half: true, slot: index % 2, lead: [book[rank[index]].what[0]], parts: [], own: ownPart(rank, index, book) });

/** The two talents of a paragraph that stand highest and the one that stands lowest, so that the text rests on this person's own list. */
const STANDOUT = [
  [a => n(`Іс үстінде ең алдымен ${a} көрінеді`, `В деле прежде всего видны ${a}`, `When you work, ${a} show first`), b => n(`, ал ${b} сирегірек іске қосылады`, `, а талант ${b} включается реже`, `, while ${b} comes into play less often`)],
  [a => n(`Адамдармен араласқанда алға шығатының ${a}`, `В общении вперёд выходят ${a}`, `Among people ${a} come forward`), b => n(`, ал ${b} саған көбірек күш түсіреді`, `, а талант ${b} требует от тебя больше сил`, `, while ${b} takes you more effort`)],
  [a => n(`Ойланғанда сүйенетінің ${a}`, `Когда ты думаешь, тебе помогают ${a}`, `When you think, you lean on ${a}`), b => n(`, ал ${b} кейінгі қатарда қалады`, `, а талант ${b} остаётся на втором плане`, `, while ${b} stays in the background`)],
  [a => n(`Ішкі тірегің ${a}`, `Внутри тебя держат ${a}`, `What holds you up inside is ${a}`), b => n(`, ал ${b} саған онша тән емес`, `, а талант ${b} выражен слабее`, `, while ${b} is less typical of you`)],
];
/** One connected text from all 34 talents. */
function portraitBlock(rank, book, name) {
  const place = key => rank.indexOf(key) + 1, mean = keys => keys.reduce((sum, key) => sum + place(key), 0) / keys.length;
  const order = GROUPS.map(group => ({ group, at: mean(rank.filter(key => TALENTS[key].dom === group)) })).sort((a, b) => a.at - b.at), quoted = keys => joined(keys.map(quote));
  const start = say(OPENING[`${order[0].group} ${order[1].group}`]), opening = name ? `${name}, ${start}` : capital(start), top = quoted(rank.slice(0, 3)), end = quoted(rank.slice(-3));
  const standout = (keys, index) => {
    const own = [...new Set(keys)].sort((a, b) => place(a) - place(b)), last = own.at(-1), [first, second] = STANDOUT[index];
    return `${first(quoted(own.slice(0, 2)))}${place(last) > 17 ? second(quoted([last])) : ''}.`;
  };
  const level = at => at <= 15.5 ? 'hi' : at >= 19.5 ? 'lo' : 'mid', tired = book[rank[0]].tired, fuel = rank.slice(0, 3).map(key => book[key].fuel).filter(Boolean);
  return { kind: 'portrait', whole: true, heading: n('Психологиялық портретің', 'Твой психологический портрет', 'Your psychological portrait'), paras: [
    `${opening} ${n(`Ең алдыңғы үш талантың: ${top}.`, `Три твоих главных таланта: ${top}.`, `Your three strongest talents are ${top}.`)}`,
    ...PARAGRAPHS.map((parts, index) => `${parts.map(part => say(part[level(mean(part.talents))])).join(' ')} ${standout(parts.flatMap(part => part.talents), index)}`),
    [fuel.length && n(`Саған күш беретін нәрселер: ${joined(fuel)}. Осының бірде-бірі жоқ аптада мотивацияң түсіп кетуі мүмкін.`, `Силы тебе придаёт вот что: ${joined(fuel)}. Если за неделю не случилось ничего из этого, на душе может стать пусто.`, `What gives you strength: ${joined(fuel)}. A week without any of these may leave you feeling empty.`), tired && n(`Шаршағаныңды мынадан біл: ${lower(tired)}`, `Усталость видна по такому знаку: ${lower(tired)}`, `This is how you can tell that you are tired: ${lower(tired)}`),
      n(`Тізіміңнің соңында ${end} тұр. Бұл кемшілік емес, тек осы қасиеттер күнде керек болатын жұмыс сені көбірек шаршатады. ==Өзіңді өзгертуге емес, күшті жағыңа сүйенуге тырыс, қалғанын қасыңдағы адамдар толықтырады.==`, `В конце твоего списка стоят ${end}. Это не недостаток, просто работа, где они нужны каждый день, утомит тебя сильнее. ==Не пытайся переделать себя, опирайся на сильное, а остальное дополнят люди рядом.==`, `At the end of your list are ${end}. This is not a flaw, but work that needs them every day will tire you more. ==Do not try to remake yourself: lean on your strengths and let the people around you complete the rest.==`)].filter(Boolean).join(' '),
  ], note: n('Портрет 34 талантыңның бәрінің орнын ескеріп жазылды.', 'Портрет составлен с учётом места каждого из 34 талантов.', 'The portrait takes the place of each of the 34 talents into account.') };
}

const catalog = careerGroups();
/** The paths inside a profession, the closest first. Up to two are marked; none when no talent of theirs stands high. */
export function pathsFor(id, rank, whole = false) {
  const place = key => rank.indexOf(key) + 1, weight = key => { if (whole) return (35 - place(key)) * 6 / 34; const at = place(key); return at <= 5 ? 6 : at <= 10 ? 4 : at <= 15 ? 2 : at <= 24 ? 0.5 : 0; };
  const rows = BRANCHES[id].map(path => ({ ...path, score: path.talents.reduce((sum, key) => sum + weight(key), 0), places: path.talents.reduce((sum, key) => sum + place(key), 0), fit: path.talents.filter(key => place(key) <= 15).sort((a, b) => place(a) - place(b)) }))
    .sort((a, b) => b.score - a.score || a.places - b.places);
  return rows.map((row, index) => ({ ...row, best: !row.fit.length ? 0 : index === 0 && row.score >= (whole ? 9 : 6) ? 1 : index === 1 && row.score >= (whole ? 10 : 8) && rows[0].score - row.score <= 2 ? 2 : 0 }));
}

// A subject teacher or a scientist chooses the group by the subject.
const BY_SUBJECT = {
  teacher: ['ҰБТ тобы пәніңе қарай: B009 математика, B010 физика, B012 химия, B013 биология, B016 қазақ тілі, B018 шет тілі', 'Группа ЕНТ зависит от предмета: B009 математика, B010 физика, B012 химия, B013 биология, B016 казахский язык, B018 иностранный язык', 'The UNT group depends on the subject: B009 mathematics, B010 physics, B012 chemistry, B013 biology, B016 Kazakh, B018 foreign language'],
  research: ['ҰБТ тобы ғылым саласына қарай: B050 биология, B053 химия, B054 физика, B055 математика', 'Группа ЕНТ зависит от науки: B050 биология, B053 химия, B054 физика, B055 математика', 'The UNT group depends on the science: B050 biology, B053 chemistry, B054 physics, B055 mathematics'],
};
function jobBlocks(careers, rank, adult, whole) {
  const placed = key => n(`«${nameOf(key)}» (${rank.indexOf(key) + 1}-орын)`, `«${nameOf(key)}» (${rank.indexOf(key) + 1}-е место)`, `“${nameOf(key)}” (no. ${rank.indexOf(key) + 1})`);
  const reason = fit => fit.length > 1 ? n(`Мұнда ${joined(fit.map(placed))} таланттарың күнде керек болады.`, `Здесь каждый день нужны твои таланты: ${joined(fit.map(placed))}.`, `Your talents ${joined(fit.map(placed))} are needed here every day.`)
    : n(`Мұнда ${placed(fit[0])} талантың күнде керек болады.`, `Здесь каждый день нужен твой талант ${placed(fit[0])}.`, `Your talent ${placed(fit[0])} is needed here every day.`);
  const items = careers.map((career, index) => {
    const [sheet, tile] = PICTURES[career.id], field = UNT_FIELDS[career.field], group = !adult && catalog.get(career.code);
    return { kind: 'job', number: index + 1, slot: index % 2, color: field.color, title: say(career.name), field: say(field.short), photo: { src: `./${sheet}.webp`, tile }, why: say(career.why),
      unt: group && BY_SUBJECT[career.id] ? say(BY_SUBJECT[career.id]) : group ? n(`ҰБТ тобы: ${career.code}, ${say(group.title)}`, `Группа ЕНТ: ${career.code}, ${say(group.title)}`, `UNT group: ${career.code}, ${say(group.title)}`) : '', code: BY_SUBJECT[career.id] ? '' : career.code,
      hard: career.hard?.length ? n(`Қиынырақ тиетіні: ${joined(career.hard.slice(0, 2).map(placed))}. Бұл жұмыста олар күнде керек, сондықтан алдымен байқап көр.`, `Что дастся труднее: ${joined(career.hard.slice(0, 2).map(placed))}. Здесь это нужно каждый день, поэтому сначала попробуй.`, `What will be harder: ${joined(career.hard.slice(0, 2).map(placed))}. This work needs it every day, so try it first.`) : '',
      talents: career.fit.slice(0, whole ? 5 : 4).map(key => ({ name: nameOf(key), rank: rank.indexOf(key) + 1 })),
      labels: { talents: n('Көмектесетін талантың', 'Какие таланты помогут', 'Talents that help'), paths: n('Ішіндегі бағыттар', 'Направления внутри профессии', 'Paths inside'), need: n('Керек таланттар', 'Нужные таланты', 'Talents needed'), open: n('Мамандық бетін ашу', 'Открыть страницу профессии', 'Open the profession page'), all: n('Мамандықтар тізімін ашу', 'Открыть список профессий', 'Open the list of professions') },
      paths: pathsFor(career.id, rank, whole).map(path => ({ name: say(path.name), text: say(path.text), best: path.best, mark: path.best === 1 ? n('Саған ең жақыны', 'Ближе всего тебе', 'Closest to you') : path.best ? n('Бұл да жақын', 'Тоже близко', 'Also close') : '',
        need: path.best ? reason(path.fit) : `${n('Керек таланттар', 'Нужные таланты', 'Talents needed')}: ${path.talents.map(key => lower(nameOf(key))).join(', ')}` })) };
  });
  // Only the head of the list is a clear match (checked with 20 invented people and two raters), so the rest is shown apart.
  const close = whole ? Math.max(CLOSE_MIN, careers.filter(career => career.score >= CLOSE).length) : items.length, near = items.slice(0, close), further = items.slice(close);
  return [
    { kind: 'note', heading: n('Мамандықтар тізімін қалай оқу керек', 'Как читать список профессий', 'How to read the list of professions'), text: (whole ? n('Әр мамандыққа 34 таланттың қайсысы өте керек, қайсысы көмектеседі, қайсысы онша қажет емес екенін белгілеп, сенің 34 талантыңмен түгел салыстырдық. Күшті талантың іске жарайтын мамандық жоғары шығады, ал өте керек қасиет тізіміңнің соңында тұрса, төмендейді. ', 'Для каждой профессии мы отметили, какие из 34 талантов необходимы, какие помогают, а какие почти не нужны, и сравнили это со всеми твоими 34 талантами. Выше стоят профессии, где пригодится твоё сильное, а если необходимое качество у тебя в конце списка, профессия опускается. ', 'For every profession we marked which of the 34 talents are essential, helpful or hardly needed, and compared this with all 34 of yours. Professions that use your strengths stand higher; if an essential talent is at the end of your list, the profession moves down. ') : '') + n('Талантыңа ең жақыны бірінші тұр. Әр мамандықтың ішінде бес бағыт бар, өзіңе жақынын жасылмен белгіледік. Талант саған не жеңіл келетінін көрсетеді, ал шешімді өзің қабылдайсың. Екі-үш мамандықты таңдап, сол жұмысты істейтін адаммен сөйлес немесе бір күн жанында болып көр.', 'Первой стоит профессия, самая близкая к твоим талантам. В каждой есть пять направлений, подходящее отмечено зелёным. Таланты показывают, что даётся легко, а решение за тобой. Выбери две-три профессии, поговори с тем, кто так работает, или проведи с ним день.', 'The closest profession comes first. Each has five paths, and the ones close to you are marked green. Talents show what comes easily, but you decide. Pick two or three and talk to people who do this work.') },
    { kind: 'cards', start: true, heading: n('Нәтижеңе сай келетін мамандықтар', 'Профессии, которые подходят к твоему результату', 'Professions that match your result'), items: near },
    ...(further.length ? [
      { kind: 'note', heading: n('Бұларға да қарап көр', 'Посмотри и на эти', 'Have a look at these too'), text: n('Бұл мамандықтар талантыңа жоғарыдағылардай жақын емес. Қызығушылығыңа сай келсе, оқып көр.', 'Эти профессии не так близки к твоим талантам, как те, что выше. Если они тебе интересны, прочитай о них.', 'These professions are not as close to your talents as the ones above. If they interest you, read about them.') },
      { kind: 'cards', items: further },
    ] : []),
    ...items,
  ];
}

function careerBlocks(result, rank, book, adult) {
  const whole = result.version === 2, legacy = talentDirections(rank), { directions, careers } = whole ? wholeMatch({ rank, pct: result.pct }) : { directions: legacy, careers: talentCareers(rank, legacy) }, place = new Map(directions.map((row, index) => [row.key, index + 1]));
  const reasons = row => row.talents.filter(key => rank.indexOf(key) < 15).slice(0, 3).map(key => `${quote(key)} (${n(`${rank.indexOf(key) + 1}-орын`, `${rank.indexOf(key) + 1}-е место`, `no. ${rank.indexOf(key) + 1}`)}): ${lower(book[key].plus[0])}`);
  return [
    { kind: 'figure', start: true, heading: n('Қай кәсіби бағыт саған жақын', 'Какое профессиональное направление тебе ближе', 'Which professional direction is closest'),
      figure: directionWeb(Object.keys(UNT_FIELDS).map(key => directions.find(row => row.key === key)).map(row => ({ short: say(row.field.short), near: row.near, color: row.field.color, place: place.get(row.key) }))),
      rows: directions.map((row, index) => ({ name: `${index + 1}. ${say(row.field.short)}`, score: Math.round(18 + 82 * row.near), word: say(NEAR_WORDS[row.level]), color: row.field.color })),
      note: whole ? n('Әр бағыттың жұмысына 34 таланттың қайсысы қаншалық керек екенін алып, сенің 34 талантыңмен түгел салыстырдық. Сызық ұзын болса, бағыт саған жақынырақ. Бұл таланттар бойынша ғана, сондықтан қызығушылығың мен ұнайтын пәндеріңді де ескер.', 'Мы взяли, насколько работе каждого направления нужен каждый из 34 талантов, и сравнили со всеми твоими. Чем длиннее линия, тем ближе направление. Это только таланты, поэтому подумай и о своих интересах, и о любимых предметах.', 'We took how much each direction needs each of the 34 talents and compared it with all of yours. A longer line means a closer direction. These are talents only, so think of your interests and favourite subjects too.') : n('Әр бағытта көбірек керек болатын алты талантты алып, олардың сендегі орнын салыстырдық. Сызық ұзын болса, сол бағытқа керек таланттарың тізімнің жоғарысында тұр. Бұл бағытты таланттар бойынша ғана көрсетеді, сондықтан қызығушылығың мен ұнайтын пәндеріңді де ескер.', 'Для каждого направления мы взяли шесть самых нужных талантов и посмотрели, на каком месте они у тебя. Чем длиннее линия, тем выше стоят эти таланты. Диаграмма учитывает только таланты, поэтому подумай и о своих интересах, и о любимых предметах.', 'For each direction we took the six talents it needs most and looked at their places in your list. A longer line means they stand higher. It covers talents only, so think of your interests and favourite subjects too.') },
    ...directions.slice(0, 5).map((row, index) => ({ kind: 'direction', number: index + 1, color: row.field.color, title: say(row.field.name), text: say(row.field.what), labels: { why: n('Қай талантың көмектеседі', 'Какие таланты помогут', 'Talents that help here') },
      why: reasons(row).length ? reasons(row) : [n('Бұл бағытқа керек таланттар тізіміңнің ортасында тұр.', 'Нужные здесь таланты стоят в середине твоего списка.', 'The talents it needs are in the middle of your list.')] })),
    ...jobBlocks(careers, rank, adult, whole),
  ];
}

/** { title, subtitle, short, blocks } for insight/test-report.js. The combined booklet has its own career part, so there it is shorter. */
export function talentSection({ result, plain, name, brief }) {
  const rank = (result.rank || []).filter(key => TALENTS[key]), book = plain.talents;
  if (rank.length < 34 || !book) return null;
  const top = rank.slice(0, 3).map(nameOf);
  const few = Number.isFinite(result.answered) && result.answered < 163 && { kind: 'note', heading: n('Жауап аз', 'Ответов мало', 'Few answers'), text: n(`204 сұрақтың ${result.answered} жауабы бар. Қалғанына уақыт жетпеген, сондықтан таланттардың ретін шамамен деп қабылда.`, `Из 204 вопросов есть ответ на ${result.answered}. На остальные не хватило времени, поэтому порядок талантов приблизительный.`, `${result.answered} of 204 questions were answered, so the order is approximate.`) };
  const first = rank.slice(0, 10).map((_, index) => brief ? halfTalent(rank, index, book) : talentPage(rank, index, book));
  first[0].heading = n('Алғашқы он талантың', 'Первые десять талантов', 'Your first ten talents');
  const rest = brief ? [] : rank.slice(10).map((_, index) => talentPage(rank, index + 10, book));
  if (rest.length) rest[0].heading = n('Қалған таланттарың: 11–34-орын', 'Остальные таланты: места 11–34', 'Your other talents: places 11–34');
  return { title: top.map((item, index) => index ? lower(item) : item).join(', '), subtitle: n('Ең күшті үш талантың', 'Три самых сильных таланта', 'Your three strongest talents'), short: top.map(lower).join(', '),
    blocks: [mapBlock(rank), groupsBlock(rank), few, ...first, ...rest, { ...portraitBlock(rank, book, name), start: true }, ...(brief ? [] : careerBlocks(result, rank, book, result.form === 'adult'))] };
}
