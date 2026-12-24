// The applicant's road from choosing subjects to enrolment. What a grant and the ҰБТ are is explained in grants.js.
import { tr } from './i18n.js?v=82';
import { compareNav } from './university-directory.js?v=83';
import { tests, admission, period, phase, todayBox, datesNote, sourceList, REGISTER, APPLY } from './admission-dates.js?v=82';

const store = {
  get: (key) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key, value) => { try { localStorage.setItem(key, value); } catch { /* The page works without saving. */ } },
};
const testOf = (key) => tests.find((x) => x.key === key);
const more = (title, body) => `<details class="tp-programme"><summary>${tr(title)}</summary><div class="tp-programme-inner">${body}</div></details>`;
const list = (rows) => `<ul class="ag-list">${rows.map((x) => `<li>${tr(x)}</li>`).join('')}</ul>`;

const WHO = [
  { key: '9', name: ['9-сынып', '9 класс', 'Year 9'], tips: [
    ['Саған әзірге құжат тапсырудың керегі жоқ, асықпай қызығатын саланы тап. Тест тапсырып, мамандықтарды оқып көр.', 'Документы подавать ещё рано. Спокойно ищи, что тебе интересно: пройди тесты и почитай о профессиях.', 'No paperwork yet. Find out what interests you: take the tests and read about careers.'],
    ['Мектепте қалсаң, 10-сыныпта бағыт таңдайсың. Ұнаған мамандығыңа қай екі пән керегін қазір қарап қой.', 'Если остаёшься в школе, в 10 классе выберешь направление. Посмотри уже сейчас, какие два предмета нужны для твоей профессии.', 'If you stay at school, you choose a direction in Year 10. Check now which two subjects your career needs.'],
    ['Колледжге барғың келсе, оқуды сонда бастап, кейін университетке түсуге де болады.', 'Можно пойти в колледж, а после него поступить в университет.', 'You can also go to college first and enter university later.'],
  ] },
  { key: '10', name: ['10-сынып', '10 класс', 'Year 10'], tips: [
    ['Екі бейіндік пәніңді осы жылы шешіп ал. Дайындалуға бір жарым жылдай уақытың бар.', 'Определись с двумя профильными предметами в этом году. На подготовку останется около полутора лет.', 'Settle your two profile subjects this year. That leaves about a year and a half to prepare.'],
    ['Ай сайын бір байқау тестін тапсырып, балыңды жазып жүр. Қай пән артта қалғанын сол көрсетеді.', 'Раз в месяц решай пробный тест и записывай баллы. Так видно, какой предмет отстаёт.', 'Take a practice test once a month and write down the scores to see which subject lags.'],
    ['Ұнаған екі-үш университеттің ашық есік күніне барып кел.', 'Сходи на дни открытых дверей двух-трёх вузов.', 'Visit the open days of two or three universities.'],
  ] },
  { key: '11', name: ['11-сынып', '11 класс', 'Year 11'], tips: [
    ['Қаңтарда немесе наурызда ҰБТ тапсырып көр. Нағыз емтиханның қалай өтетінін көресің, ол балмен ақылы оқуға да түсуге болады.', 'Попробуй сдать ЕНТ в январе или марте. Увидишь настоящий экзамен, а с этим баллом можно поступить на платное.', 'Try the UNT in January or March. You see the real exam, and the score is valid for paid study.'],
    ['Грантқа түскің келсе, 10–25 сәуірде негізгі ҰБТ-ға тіркелуді ұмытпа.', 'Если нужен грант, не пропусти регистрацию на основное ЕНТ 10–25 апреля.', 'If you want a grant, do not miss registration for the main UNT on 10–25 April.'],
    ['Маусымда мектептен аттестат аласың, шілдеде грантқа өтініш бересің.', 'В июне получишь аттестат, в июле подашь заявление на грант.', 'In June you get your certificate, in July you apply for a grant.'],
  ] },
  { key: 'college', name: ['Колледж бітіремін', 'После колледжа', 'After college'], tips: [
    ['Мамандығыңды жалғастырсаң, қысқартылған бағдарламаға түсесің. ҰБТ-да екі пән ғана болады: жалпы кәсіптік және арнайы пән.', 'Если продолжаешь свою специальность, поступаешь на сокращённую программу. На ЕНТ только два предмета: общепрофессиональный и специальный.', 'If you continue your specialty, you enter a shortened programme with only two UNT subjects: general professional and special.'],
    ['Ондайда кемінде 25 балл керек, педагогикада 35. Бұл ҰБТ-ға 10–25 сәуірде тіркеледі.', 'Нужно не меньше 25 баллов, в педагогике 35. Регистрация на это ЕНТ идёт 10–25 апреля.', 'You need at least 25 points, 35 for teaching. Registration for this UNT is 10–25 April.'],
    ['Мүлде басқа мамандық таңдасаң, мектеп түлегі сияқты бес пән тапсырасың.', 'Если меняешь специальность, сдаёшь пять предметов, как выпускник школы.', 'If you change fields, you take all five subjects like a school leaver.'],
  ] },
  { key: 'past', name: ['Мектепті бұрын бітіргенмін', 'Окончил школу раньше', 'Left school earlier'], tips: [
    ['Сен төрт ҰБТ-ның кез келгеніне тіркеле аласың. Грантқа негізгісі ғана жарайды.', 'Тебе доступны все четыре ЕНТ в году. Для гранта подходит только основное.', 'You can take any of the four UNTs. Only the main one counts for a grant.'],
    ['ҰБТ сертификаты тапсырған жылыңның 31 желтоқсанына дейін жарамды. Былтырғы балың биыл жүрмейді.', 'Сертификат ЕНТ действует до 31 декабря того же года. Прошлогодний балл уже не подойдёт.', 'A UNT certificate is valid until 31 December of the same year, so last year’s score no longer works.'],
  ] },
];

const step = (at, title, text, link) => ({ at, title, text, link });
const steps = () => [
  step(null, ['Мамандық пен екі пәнді таңда', 'Выбери профессию и два предмета', 'Choose a career and two subjects'],
    ['Бейіндік екі пән мамандығыңа байланысты. Мысалы, медицинаға биология мен химия керек. Екі-үш мамандық белгілеп, қандай пән сұрайтынын салыстыр.', 'Два профильных предмета зависят от специальности: для медицины, например, нужны биология и химия. Отметь две-три профессии и сравни предметы.', 'The two profile subjects depend on your field: medicine, for example, needs biology and chemistry. Pick two or three careers and compare.'],
    ['#/specialties', ['Мамандықтарды қарау', 'Смотреть профессии', 'Browse careers']]),
  step(null, ['Университеттерді салыстыр', 'Сравни университеты', 'Compare universities'],
    ['Қай қалада оқисың, жатақхана бар ма, ақылы болса қанша тұрады, қандай балл сұрайды. Жауабын кемінде үш университеттен тап.', 'В каком городе учиться, есть ли общежитие, сколько стоит платное, какой нужен балл. Узнай это хотя бы о трёх вузах.', 'Which city, is there a dormitory, what does paid study cost, what score is needed? Find out for at least three universities.'],
    ['#/universities', ['Университеттерді қарау', 'Смотреть университеты', 'Browse universities']]),
  step([testOf('january').apply[0], testOf('march').sit[1]], ['Қаңтарда немесе наурызда сынап көр', 'Попробуй в январе или марте', 'Try it in January or March'],
    ['Міндетті емес, бірақ пайдалы: емтиханның ретін көресің. Бұл балл ақылы оқуға ғана жарайды.', 'Это необязательно, зато увидишь, как проходит экзамен. Балл подходит только для платного обучения.', 'Optional but useful: you see how the exam works. The score counts for paid study only.'],
    [REGISTER, ['Тіркелу', 'Регистрация', 'Register']]),
  step(testOf('main').apply, ['Негізгі ҰБТ-ға тіркел', 'Зарегистрируйся на основное ЕНТ', 'Register for the main UNT'],
    ['Сайтта немесе UTO қосымшасында ЖСН-іңді жазып, пәндерді, қаланы, күнді және уақытты таңдайсың. Ыңғайлы күндер тез бітеді, алғашқы күндері тіркелген дұрыс.', 'На сайте или в приложении UTO укажи ИИН, предметы, город, день и время. Удобные дни быстро разбирают, регистрируйся сразу.', 'On the site or in the UTO app enter your IIN, subjects, city, day and time. Good slots go fast, so register early.'],
    [REGISTER, ['Тіркелетін сайт', 'Сайт регистрации', 'Registration site']]),
  step(testOf('main').sit, ['Негізгі ҰБТ-ны тапсыр', 'Сдай основное ЕНТ', 'Take the main UNT'],
    ['Екі рет тапсыруға болады, конкурсқа жоғары балың барады.', 'Можно сдать дважды, в конкурс идёт лучший результат.', 'You can take it twice; the better score counts.'],
    ['#/grants', ['ҰБТ қалай өтеді', 'Как проходит ЕНТ', 'How the UNT works']]),
  step(['2027-06-20', '2027-08-24'], ['Қосымша емтихан керек пе, біл', 'Узнай про дополнительный экзамен', 'Check for an extra exam'],
    ['Болашақ мұғалім мен дәрігер университетте арнайы емтихан тапсырады, онда «рұқсат» немесе «рұқсат жоқ» деген баға қойылады. Дизайн, өнер, спорт сияқты бағыттарда шығармашылық емтихан бар. Грантқа қатыссаң, бұл емтиханды өтініш бергенше тапсырып үлгер. Күнін университеттен сұра.', 'Будущие учителя и врачи сдают в вузе специальный экзамен с оценкой «допуск» или «недопуск». В дизайне, искусстве, спорте есть творческий экзамен. Если идёшь на грант, сдай его до подачи заявления. Дату спроси в вузе.', 'Future teachers and doctors take a special pass-or-fail exam at the university. Design, arts and sport have a creative exam. For a grant, take it before you apply. Ask the university for the date.']),
  step(admission.grant, ['Грантқа өтініш бер', 'Подай на грант', 'Apply for a grant'],
    ['Төртке дейін таңдау жасайсың, ең қалағаныңды бірінші қоясың. Соңғы күнге қалдырма: сайт баяулап қалуы мүмкін.', 'Можно указать до четырёх вариантов, самый желанный первым. Не тяни до последнего дня, сайт может работать медленно.', 'You can list up to four choices, favourite first. Do not wait for the last day, the site may be slow.'],
    [APPLY, ['Өтініш беретін қызмет', 'Услуга подачи', 'Application service']]),
  step(['2027-08-01', '2027-08-10'], ['Нәтижені тексер', 'Проверь результат', 'Check the result'],
    ['2026 жылы грант иелерінің тізімі 7 тамызда шықты. 2027 жылғы күні әлі белгісіз, сондықтан тамыздың басынан бастап қарап жүр. Осы кезде әкімдік грантына да өтініш қабылданады (5–10 тамыз).', 'В 2026 году список вышел 7 августа. Дата на 2027 год пока неизвестна, следи с начала августа. В это же время принимают заявления на грант акимата (5–10 августа).', 'In 2026 the list came out on 7 August. The 2027 date is not known yet, so watch from early August. Local government grants also take applications then (5–10 August).'],
    ['https://grant.testcenter.kz/', ['Грант куәлігі шығатын сайт', 'Сайт со свидетельствами', 'Grant certificates']]),
  step(admission.documents, ['Университетке құжат тапсыр', 'Отнеси документы в вуз', 'Submit documents to the university'],
    ['Қабылдау 20 маусымда ашылып, 25 тамызда жабылады. Грант алсаң да, осы күнге дейін түпнұсқа құжаттарыңды апарып, тіркелуің керек. Ақылы оқитындар да осы кезде тапсырады.', 'Приём открывается 20 июня и закрывается 25 августа. Даже с грантом нужно успеть принести оригиналы. Платники подают в эти же сроки.', 'Admission opens on 20 June and closes on 25 August. Even with a grant you must bring the originals by then. Paid students apply in the same period.']),
];

const DOCS = [
  ['id', ['Жеке куәлік', 'Удостоверение личности', 'ID card']],
  ['school', ['Аттестат немесе колледж дипломы, қосымшасымен', 'Аттестат или диплом колледжа с приложением', 'School certificate or college diploma with transcript']],
  ['unt', ['ҰБТ сертификаты', 'Сертификат ЕНТ', 'UNT certificate']],
  ['photo', ['3×4 фото, бірнеше дана', 'Несколько фото 3×4', 'Several 3×4 photos']],
  ['health', ['Медициналық анықтама. Қандай түрі керегін университеттен сұра', 'Медицинская справка. Какая именно, уточни в вузе', 'Medical certificate; ask the university which one']],
  ['quota', ['Квотаң болса, оны растайтын құжат', 'Документ для квоты, если она есть', 'Proof of your quota, if you have one']],
];

const stepHtml = ({ at, title, text, link }) => {
  const now = at ? phase(at) : '';
  const badge = { open: ['Қазір', 'Сейчас', 'Now'], over: ['Өтті', 'Прошло', 'Over'] }[now];
  const outside = link?.[0].startsWith('http');
  return `<li class="${now}"><span class="tp-time">${at ? period(at) : tr(['Қазірден бастап', 'Уже сейчас', 'From now'])}${badge ? ` <em>${tr(badge)}</em>` : ''}</span><h3>${tr(title)}</h3><p>${tr(text)}</p>${link ? `<p><a href="${link[0]}"${outside ? ' target="_blank" rel="noopener noreferrer"' : ''}>${tr(link[1])} ${outside ? '↗' : '→'}</a></p>` : ''}</li>`;
};

export function showApplicant(root) {
  root.innerHTML = `<div class="tp-wrap ag">${compareNav('#/applicant')}
    <header class="surface pad tp-hero"><h1>${tr(['Талапкер', 'Абитуриент', 'Applicants'])}</h1>
      <p>${tr(['Мамандық таңдаудан студент болғанға дейін қай айда не істейсің, ретімен жаздық.', 'Что и когда делать, от выбора профессии до зачисления, по порядку.', 'What to do and when, from choosing a career to enrolment.'])}</p></header>
    ${todayBox()}
    <section class="surface pad"><h2>${tr(['Сен қай кезеңдесің?', 'На каком ты этапе?', 'Where are you now?'])}</h2>
      <div class="tp-quick" id="ap-who">${WHO.map((x) => `<button type="button" class="btn ghost" data-who="${x.key}">${tr(x.name)}</button>`).join('')}</div>
      <div id="ap-tips" aria-live="polite"></div></section>
    <section class="surface pad"><h2>${tr(['2027 жылы түсетіндерге жол', 'Путь поступающих в 2027 году', 'The road for 2027 entrants'])}</h2>
      <ol class="tp-timeline">${steps().map(stepHtml).join('')}</ol>${datesNote()}</section>
    <div class="tp-columns">
      <section class="surface pad"><h2>${tr(['Құжаттарым дайын ба?', 'Все ли документы готовы?', 'Are my documents ready?'])}</h2>
        <p id="ap-count" role="status"></p>
        <ul class="tp-checklist">${DOCS.map(([key, name]) => `<li><label><input type="checkbox" data-doc="${key}"> <span>${tr(name)}</span></label></li>`).join('')}</ul>
        <p class="ag-note">${tr(['Белгілерің осы құрылғыда сақталады. Толық тізімді өз университетіңнен сұра.', 'Отметки хранятся на этом устройстве. Полный список уточни в своём вузе.', 'Your ticks are saved on this device. Ask your university for the full list.'])}</p></section>
      <section class="surface pad"><h2>${tr(['Үш балды шатастырма', 'Не путай три балла', 'Three different scores'])}</h2>
        <dl class="tp-terms"><dt>${tr(['Шекті балл', 'Пороговый балл', 'Threshold'])}</dt><dd>${tr(['Бұдан төмен болса, құжатыңды алмайды. Көп университетте 50, ұлттық университеттерде 65.', 'Ниже него документы не примут. В большинстве вузов 50, в национальных 65.', 'Below it you cannot apply: 50 at most universities, 65 at national ones.'])}</dd>
          <dt>${tr(['Грантқа өткен балл', 'Проходной балл на грант', 'Grant score'])}</dt><dd>${tr(['Осы мамандыққа грантпен түскендердің ең төменгі балы. Жыл сайын өзгереді, алдын ала ешкім білмейді.', 'Самый низкий балл среди получивших грант на эту специальность. Каждый год он новый, заранее его никто не знает.', 'The lowest score that won a grant in this field. It changes every year and nobody knows it in advance.'])}</dd>
          <dt>${tr(['Университеттің өз балы', 'Балл самого вуза', 'The university’s own score'])}</dt><dd>${tr(['Кей университет ақылы оқуға да, грантқа да шекті балдан жоғары талап қояды.', 'Некоторые вузы требуют больше порогового балла и на грант, и на платное.', 'Some universities ask for more than the threshold, for grants and paid places alike.'])}</dd></dl>
        <p><a class="btn ghost" href="#/grants">${tr(['Балымды тексеру', 'Проверить мой балл', 'Check my score'])}</a></p></section></div>
    <section class="surface pad"><h2>${tr(['Жиі сұрайды', 'Частые вопросы', 'Common questions'])}</h2>
      ${more(['Университетке барғанда не сұраймын?', 'Что спросить в университете?', 'What should I ask a university?'], list([
        ['Менің мамандығыма биыл қандай балл керек? Қосымша емтихан бар ма, қай күні?', 'Какой балл нужен на мою специальность в этом году? Есть ли дополнительный экзамен и когда?', 'What score does my field need this year? Is there an extra exam, and when?'],
        ['Жылдық ақысы қанша, бөліп төлеуге бола ма, жеңілдік кімге беріледі?', 'Сколько стоит год, можно ли платить частями, кому дают скидку?', 'What is the yearly fee, can I pay in parts, who gets a discount?'],
        ['Жатақхана бірінші курстың бәріне жете ме, айына қанша?', 'Хватает ли общежития всем первокурсникам, сколько стоит месяц?', 'Is there a dormitory place for every first-year, and what does it cost a month?'],
        ['Студенттер практиканы қайда өтеді, түлектер қайда жұмыс істеп жүр?', 'Где студенты проходят практику и где работают выпускники?', 'Where do students do placements, and where do graduates work?'],
      ]))}
      ${more(['Көп адам қай жерде қателеседі?', 'Где чаще всего ошибаются?', 'What are the common mistakes?'], list([
        ['Қаңтардағы балмен грантқа тапсырам деп ойлайды. Грантқа негізгі ҰБТ ғана жарайды.', 'Думают, что с январским баллом можно подать на грант. Для гранта нужно основное ЕНТ.', 'They think the January score works for a grant. Only the main UNT does.'],
        ['Бейіндік пәнді мамандыққа қарамай таңдайды, кейін құжат тапсыра алмай қалады.', 'Выбирают предметы, не глядя на специальность, и потом не могут подать документы.', 'They choose subjects without checking the field and then cannot apply.'],
        ['ҰБТ тапсырған соң грантқа бөлек өтініш беру керегін ұмытады.', 'Забывают, что после ЕНТ на грант нужно подать отдельное заявление.', 'They forget that a grant needs a separate application after the UNT.'],
        ['Грант тиген соң құжатты 25 тамызға дейін апармайды.', 'Получают грант, но не приносят документы до 25 августа.', 'They win a grant but do not bring documents by 25 August.'],
      ]))}
      ${more(['Ата-ана мен мұғалім қалай көмектеседі?', 'Как помочь родителям и учителям?', 'How can parents and teachers help?'], list([
        ['Оқушымен бірге екі бейіндік пәнін мамандығының талабымен салыстырыңыз.', 'Сверьте вместе с учеником два профильных предмета с требованиями специальности.', 'Check the two profile subjects against the field’s requirements together.'],
        ['Тіркелу және өтініш күндерін күнтізбеге белгілеп, бір апта бұрын еске салыңыз.', 'Отметьте даты регистрации и подачи в календаре и напомните за неделю.', 'Mark the registration and application dates and remind the student a week before.'],
        ['Квотаға құқығы бар-жоғын ерте анықтап, анықтамаларды жинауға көмектесіңіз.', 'Заранее выясните, есть ли право на квоту, и помогите собрать справки.', 'Find out early whether a quota applies and help collect the papers.'],
        ['Оқушы 16-ға толмаса, тестке жеке куәліктің орнына не апару керегін тестілеу орталығынан алдын ала сұраңыз.', 'Если ученику нет 16 лет, заранее узнайте в центре тестирования, какие документы взять на тест.', 'If the student is under 16, ask the testing centre in advance which documents to bring.'],
      ]))}</section>
    ${sourceList(['untRules', 'grantRules', 'admissionRules', 'january', 'admission2026', 'grants2026', 'winners2026', 'choices', 'fee', 'attempts2026'])}</div>`;

  const tips = root.querySelector('#ap-tips');
  const choose = (key) => {
    const who = WHO.find((x) => x.key === key);
    if (!who) return;
    for (const b of root.querySelectorAll('[data-who]')) { b.classList.toggle('tp-active', b.dataset.who === key); b.setAttribute('aria-pressed', b.dataset.who === key); }
    tips.innerHTML = list(who.tips);
    store.set('bagyt-applicant-who', key);
  };
  for (const b of root.querySelectorAll('[data-who]')) b.onclick = () => choose(b.dataset.who);
  choose(store.get('bagyt-applicant-who') || '11');

  const boxes = [...root.querySelectorAll('[data-doc]')];
  const count = () => { const n = boxes.filter((x) => x.checked).length; root.querySelector('#ap-count').textContent = tr([`Дайыны: ${boxes.length} құжаттың ішінен ${n}`, `Готово: ${n} из ${boxes.length}`, `${n} of ${boxes.length} ready`]); };
  for (const box of boxes) {
    const key = 'bagyt-applicant-doc-' + box.dataset.doc;
    box.checked = store.get(key) === 'yes';
    box.onchange = () => { store.set(key, box.checked ? 'yes' : 'no'); count(); };
  }
  count();
}
