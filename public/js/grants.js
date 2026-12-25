// Grants and the ҰБТ explained for students, parents and teachers. Open to everyone, no promo code.
import { tr } from './i18n.js?v=89';
import { compareNav } from './university-directory.js?v=89';
import { tests, period, phase, todayBox, datesNote, sourceList, REGISTER, APPLY } from './admission-dates.js?v=89';

const out = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${tr(text)} ↗</a>`;
const list = (rows) => `<ul class="ag-list">${rows.map((x) => `<li>${tr(x)}</li>`).join('')}</ul>`;
const more = (title, body) => `<details class="tp-programme"><summary>${tr(title)}</summary><div class="tp-programme-inner">${body}</div></details>`;

const PARTS = [
  ['ag-grant', ['Грант деген не', 'Что такое грант', 'What a grant is']],
  ['ag-score', ['Балымды тексеру', 'Проверить балл', 'Check my score']],
  ['ag-unt', ['ҰБТ', 'ЕНТ', 'The UNT']],
  ['ag-dates', ['Күндер', 'Даты', 'Dates']],
  ['ag-apply', ['Грантқа тапсыру', 'Подача на грант', 'Applying']],
  ['ag-quota', ['Квота', 'Квоты', 'Quotas']],
];

const SUBJECTS = [
  ['history', 20, 5, ['Қазақстан тарихы', 'История Казахстана', 'History of Kazakhstan']],
  ['reading', 10, 3, ['Оқу сауаттылығы', 'Грамотность чтения', 'Reading literacy']],
  ['maths', 10, 3, ['Математикалық сауаттылық', 'Математическая грамотность', 'Mathematical literacy']],
  ['first', 50, 5, ['1-бейіндік пән', 'Профильный предмет 1', 'Profile subject 1']],
  ['second', 50, 5, ['2-бейіндік пән', 'Профильный предмет 2', 'Profile subject 2']],
];
const LIMITS = [
  [50, ['Университеттердің көбі', 'Большинство вузов', 'Most universities']],
  [65, ['Ұлттық университеттер', 'Национальные вузы', 'National universities']],
  [75, ['Педагогика және құқық', 'Педагогика и право', 'Teaching and law']],
  [80, ['Педиатрия, мейіргер ісі, фармация, қоғамдық денсаулық, медициналық-профилактикалық іс', 'Педиатрия, сестринское дело, фармация, общественное здоровье, медико-профилактическое дело', 'Paediatrics, nursing, pharmacy, public health, preventive medicine']],
  [90, ['Медицина және стоматология', 'Медицина и стоматология', 'Medicine and dentistry']],
];

const QUOTAS = [
  ['35%', ['Ауыл жастары. Бұл квота ауылға керек мамандықтарда ғана бар.', 'Сельская молодёжь. Действует только на специальностях, которые нужны селу.', 'Rural youth, only in fields that villages need.']],
  ['5%', ['Кәмелетке толмаған төрт немесе одан көп бала өсіп жатқан отбасының балалары', 'Дети из семей, где четверо и больше несовершеннолетних детей', 'Children from families with four or more under-age children']],
  ['4%', ['Қазақстан азаматтығын алмаған қандастар', 'Этнические казахи без гражданства Казахстана', 'Ethnic Kazakhs without Kazakhstan citizenship']],
  ['3%', ['Толық емес отбасының балалары. Отбасының бұл мәртебесі кемінде үш жыл болуы керек.', 'Дети из неполных семей, если этот статус есть не меньше трёх лет', 'Children of single-parent families that have had this status for at least three years']],
  ['3%', ['«Серпін»: үкімет белгілеген өңірлерге барып оқитын ауыл жастары', '«Серпін»: сельская молодёжь, которая едет учиться в регионы из списка правительства', 'Serpin: rural youth who move to study in regions named by the government']],
  ['2,5%', ['Мерзімді әскери қызметін өтеп келгендер', 'Отслужившие срочную службу', 'Those who completed conscript service']],
  ['2%', ['І және ІІ топтағы мүгедектігі бар адамдар, бала кезінен мүгедектігі бар адамдар, мүгедектігі бар балалар', 'Люди с инвалидностью I и II группы, с инвалидностью с детства, дети с инвалидностью', 'People with group I or II disability, disability since childhood, and children with a disability']],
  ['2%', ['Мүгедектігі бар бала немесе бала кезінен І, ІІ топтағы мүгедектігі бар адам тәрбиелеп отырған отбасының балалары', 'Дети из семей, где растёт ребёнок с инвалидностью или живёт человек с инвалидностью I, II группы с детства', 'Children from families raising a child, or caring for a person, with a disability since childhood']],
  ['1%', ['Жетім балалар, ата-анасының қамқорлығынсыз қалғандар, кәмелетке толғанша ата-анасынан айырылған жастар', 'Дети-сироты, оставшиеся без попечения родителей, и те, кто потерял родителей до совершеннолетия', 'Orphans, children without parental care, and those who lost their parents before adulthood']],
  ['0,2%', ['Басқа мемлекеттердегі ұрыс қимылдарының ардагерлері және жеңілдігі соғыс ардагерлерімен теңестірілген адамдар', 'Ветераны боевых действий в других странах и приравненные к ветеранам войны', 'Veterans of combat in other countries and those with equal status']],
];

const testCard = (x) => {
  const state = phase(x.apply) === 'open' ? ['open', ['Тіркелу жүріп жатыр', 'Идёт регистрация', 'Registration is open']]
    : phase(x.sit) === 'open' ? ['open', ['Тест өтіп жатыр', 'Идёт тестирование', 'Tests are running']]
    : phase(x.sit) === 'over' ? ['over', ['Өтті', 'Прошло', 'Over']] : null;
  return `<li class="ag-test ${x.grant ? 'main' : ''} ${state?.[0] || ''}"><h3>${tr(x.name)}${state ? ` <small>${tr(state[1])}</small>` : ''}</h3>
    <dl><dt>${tr(['Тіркелу', 'Регистрация', 'Registration'])}</dt><dd>${period(x.apply)}</dd><dt>${tr(['Тест', 'Тест', 'Test'])}</dt><dd>${period(x.sit)}</dd></dl>
    <p>${x.grant ? tr(['Грантқа да, ақылы оқуға да жарайды.', 'Подходит и для гранта, и для платного.', 'Counts for a grant and for paid study.']) : tr(['Ақылы оқуға ғана жарайды.', 'Подходит только для платного.', 'Counts for paid study only.'])}</p></li>`;
};

export function showGrants(root) {
  root.innerHTML = `<div class="tp-wrap ag">${compareNav('#/grants')}
    <header class="surface pad tp-hero"><h1>${tr(['Грант және ҰБТ', 'Грант и ЕНТ', 'Grants and the UNT'])}</h1>
      <p>${tr(['Грант дегеніміз не, оған қанша балл керек, ҰБТ қашан және қайда өтеді. Бәрін жай тілмен түсіндірдік.', 'Что такое грант, сколько баллов нужно, когда и где сдают ЕНТ. Объясняем простыми словами.', 'What a grant is, what score you need, when and where the UNT takes place, in plain words.'])}</p>
      <div class="tp-quick">${PARTS.map(([id, name]) => `<button type="button" class="btn ghost" data-go="${id}">${tr(name)}</button>`).join('')}</div></header>
    ${todayBox()}

    <section class="surface pad" id="ag-grant"><h2>${tr(['Грант деген не?', 'Что такое грант?', 'What is a grant?'])}</h2>
      <p>${tr(['Грант алсаң, университеттегі оқу ақыңды мемлекет төлейді. Оны ҰБТ балы бойынша конкурспен береді: бір мамандықты таңдағандардың ішінен балы жоғарысы алады. Грантта оқитын студент ай сайын стипендия да алады.', 'Если ты получил грант, за учёбу в вузе платит государство. Гранты распределяют по конкурсу: среди тех, кто выбрал одну специальность, получают те, у кого балл ЕНТ выше. Студенту на гранте каждый месяц платят стипендию.', 'With a grant the state pays your university tuition. Grants go by competition: among those who chose the same field, the higher UNT scores win. Grant students also get a monthly stipend.'])}</p>
      <ul class="ag-facts">
        <li><b>${tr(['75 371', '75 371', '75,371'])}</b><span>${tr(['бакалавриатқа бөлінген грант, 2026 жыл', 'гранта на бакалавриат в 2026 году', 'bachelor’s grants in 2026'])}</span></li>
        <li><b>${tr(['127 000', '127 000', '127,000'])}</b><span>${tr(['шамамен осынша өтініш түсті, 2026 жыл', 'примерно столько заявлений подали в 2026 году', 'applications in 2026, approximately'])}</span></li>
        <li><b>${tr(['52 372 ₸', '52 372 ₸', '52,372 ₸'])}</b><span>${tr(['айлық стипендия. Болашақ мұғалім мен дәрігерге 84 000 ₸ (2026 жыл)', 'стипендия в месяц. Будущим учителям и врачам 84 000 ₸ (2026 год)', 'monthly stipend; 84,000 ₸ for future teachers and doctors (2026)'])}</span></li></ul>
      <p>${tr(['2026 жылғы гранттың шамамен 60 пайызы инженерлік-техникалық және ауыл шаруашылығы мамандықтарына, 21 пайызы педагогикаға бөлінді. Сондықтан бірдей балмен бір мамандықта грант аласың, екіншісінде алмай қалуың мүмкін.', 'В 2026 году около 60% грантов отдали инженерным, техническим и сельскохозяйственным специальностям, 21% педагогике. Поэтому с одним и тем же баллом на одной специальности грант дадут, а на другой его может не хватить.', 'In 2026 about 60% of grants went to engineering, technical and agricultural fields and 21% to teaching. The same score can win a grant in one field and miss it in another.'])}</p>
      ${more(['Грантпен оқысам, кейін жұмыс істеуге міндеттімін бе?', 'Нужно ли потом отработать грант?', 'Do I have to work afterwards?'], `<p>${tr(['Иә. Оқуды бітірген соң көп мамандық иесі Қазақстанда кемінде үш жыл жұмыс істейді. Мемлекеттік мекеме болсын, жеке компания болсын, есепке алынады.', 'Да. После выпуска большинство отрабатывает в Казахстане не меньше трёх лет, в государственной или частной организации.', 'Yes. Most graduates must work in Kazakhstan for at least three years, in a public or private organisation.'])}</p>${list([
        ['Мұғалім мектепте не басқа білім беру орнында, дәрігер денсаулық сақтау мекемесінде істейді.', 'Учителя работают в сфере образования, врачи в медицинских организациях.', 'Teachers work in education, doctors in healthcare.'],
        ['Ауыл квотасымен түскендер ауылда істейді.', 'Поступившие по сельской квоте работают в селе.', 'Rural quota graduates work in a village.'],
        ['«Серпін» бойынша мерзім екі жыл, авиация мамандықтарында 2026 жылғы тамыздан бастап бес жыл.', 'По «Серпіну» срок два года, на авиационных специальностях с августа 2026 года пять лет.', 'Serpin requires two years; aviation requires five years since August 2026.'],
        ['Себепсіз жұмыс істемесең, оқуыңа кеткен ақшаны қайтаруды талап етеді.', 'Если не отработать без уважительной причины, потребуют вернуть деньги за обучение.', 'If you skip it without a valid reason, you will be asked to repay the tuition.'],
      ])}`)}
      ${more(['Аудандық, облыстық грант та бар ма?', 'Бывают ли другие гранты?', 'Are there other grants?'], list([
        ['Әкімдік гранты. Өңірге керек мамандыққа беріледі, өтініш 5–10 тамызда қабылданады. Өз облысыңның білім басқармасынан сұра.', 'Грант акимата: на специальности, которые нужны региону. Заявления принимают 5–10 августа, спроси в управлении образования своей области.', 'Local government grants for fields the region needs. Applications run 5–10 August; ask your regional education department.'],
        ['Университеттің өз гранты мен жеңілдігі. Шартын әр университет өзі қояды.', 'Собственные гранты и скидки вузов. Условия у каждого вуза свои.', 'University grants and discounts, each with its own terms.'],
        ['Босаған грант. Ақылы оқып жүріп, бағаң жоғары болса, босаған орынға ауыса аласың. Конкурс қысқы және жазғы каникулда өтеді.', 'Освободившийся грант. Если учишься платно и хорошо, можно перейти на освободившееся место. Конкурс проходит в зимние и летние каникулы.', 'Vacant grants. Paid students with high marks can move to a freed place; the competition runs in the winter and summer holidays.'],
      ]))}</section>

    <section class="surface pad" id="ag-score"><h2>${tr(['Балың жете ме?', 'Хватает ли баллов?', 'Is your score enough?'])}</h2>
      <p>${tr(['Байқау тестінде жинаған балыңды жаз. Қай жерге құжат тапсыра алатыныңды бірден көресің.', 'Впиши баллы с пробного теста и сразу увидишь, куда можно подать документы.', 'Enter your practice test scores to see where you could apply.'])}</p>
      <form class="ag-calc" id="ag-calc">${SUBJECTS.map(([key, max, , name]) => `<label><span>${tr(name)}</span><input type="number" inputmode="numeric" name="${key}" min="0" max="${max}" step="1" placeholder="0–${max}"></label>`).join('')}</form>
      <div id="ag-verdict" role="status"></div>
      <p>${tr(['Бұл балдар құжат тапсыруға рұқсат береді, ал грант кімге тиетінін конкурс шешеді. Университет өз талабын бұдан жоғары қоя алады. 2026 жылы грантқа қанша баллмен түскенін әр мамандықтың бетінен қара.', 'Этих баллов достаточно, чтобы подать документы, а кому достанется грант, решает конкурс. Вуз может поставить планку выше. С какими баллами прошли на грант в 2026 году, смотри на странице каждой профессии.', 'These scores let you apply; the competition decides who gets a grant. A university may ask for more. Each profession page shows the 2026 grant scores.'])}</p>
      <p><a class="btn ghost" href="#/specialties">${tr(['Мамандықтардың грант балын көру', 'Баллы на грант по профессиям', 'Grant scores by profession'])}</a></p></section>

    <section class="surface pad" id="ag-unt"><h2>${tr(['ҰБТ деген не?', 'Что такое ЕНТ?', 'What is the UNT?'])}</h2>
      <p>${tr(['ҰБТ, яғни ұлттық бірыңғай тестілеу, Қазақстандағы университеттерге түсу үшін тапсырылады. Компьютерде өтеді, 120 тапсырма бар, 4 сағат беріледі. Ең жоғары балл 140. Нәтижең тест біткен бойда шығады.', 'ЕНТ, единое национальное тестирование, сдают для поступления в вузы Казахстана. Тест проходит на компьютере: 120 заданий, 4 часа, максимум 140 баллов. Результат видно сразу после теста.', 'The UNT, the Unified National Test, is taken to enter universities in Kazakhstan. It is computer-based: 120 tasks, 4 hours, up to 140 points. You see the result right after the test.'])}</p>
      <div class="ag-scroll"><table><thead><tr><th>${tr(['Пән', 'Предмет', 'Subject'])}</th><th>${tr(['Тапсырма', 'Заданий', 'Tasks'])}</th><th>${tr(['Ең көп балл', 'Максимум', 'Maximum'])}</th><th>${tr(['Ең аз балл', 'Минимум', 'Minimum'])}</th></tr></thead><tbody>
        ${SUBJECTS.map(([, max, min, name]) => `<tr><td>${tr(name)}</td><td>${max === 50 ? 40 : max}</td><td>${max}</td><td>${min}</td></tr>`).join('')}</tbody></table></div>
      <p>${tr(['Екі бейіндік пәнді өзің таңдайсың, олар мамандығыңа сай келуі керек. Бір пәннен ең аз балды жинай алмасаң, жалпы балың жоғары болса да өтпейсің.', 'Два профильных предмета выбираешь сам, под свою специальность. Если по одному предмету не набрать минимум, высокий общий балл не поможет.', 'You choose two profile subjects to match your field. If you miss the minimum in one subject, a high total will not help.'])}</p>
      ${more(['ҰБТ-ны қайда тапсырады?', 'Где сдают ЕНТ?', 'Where is it held?'], `<p>${tr(['Ұлттық тестілеу орталығының пункттерінде және олар белгілеген университеттерде. 2026 жылғы негізгі ҰБТ еліміздегі 45 пунктте өтті. Тіркелгенде қаланы, пунктті, күнді және сағатты өзің таңдайсың, мекенжайы сол жерде көрсетіледі.', 'В пунктах Национального центра тестирования и вузах, которые он назначает. В 2026 году основное ЕНТ проходило в 45 пунктах по стране. Город, пункт, день и время выбираешь сам при регистрации, адрес указан там же.', 'At National Testing Centre sites and universities it appoints. In 2026 the main UNT ran at 45 sites. You pick the city, site, day and time when you register, and the address is shown there.'])}</p><p>${out(REGISTER, ['Тіркелетін сайт', 'Сайт регистрации', 'Registration site'])}</p>`)}
      ${more(['Қанша тұрады?', 'Сколько стоит?', 'What does it cost?'], `<p>${tr(['Қаңтарда, наурызда және тамызда бір тапсыру 5 640 теңге. Тіркелген соң бір сағат ішінде төлеу керек, әйтпесе өтінішің жойылады. Негізгі ҰБТ биыл мектеп бітіретіндерге тегін. 2027 жылғы нақты шартын тіркелер кезде тексер.', 'В январе, марте и августе одна попытка стоит 5 640 тенге. Оплатить нужно в течение часа после заявки, иначе она удалится. Основное ЕНТ для выпускников этого года бесплатное. Точные условия 2027 года проверь при регистрации.', 'In January, March and August one attempt costs 5,640 tenge. Pay within an hour of applying or the application is deleted. The main UNT is free for this year’s school leavers. Check the exact 2027 terms when you register.'])}</p>`)}
      ${more(['Тест күні не істеймін?', 'Что делать в день теста?', 'What happens on the day?'], list([
        ['Жеке куәлігіңді ал. eGov-тағы цифрлық құжат та жарайды.', 'Возьми удостоверение личности. Подойдёт и цифровой документ.', 'Bring your ID; a digital document also works.'],
        ['Телефон, смарт-сағат, құлаққап, жазба кітапша алып кіруге болмайды. Кіреберісте металл іздегішпен тексереді.', 'Телефон, смарт-часы, наушники и записи проносить нельзя. На входе проверяют металлоискателем.', 'Phones, smart watches, earphones and notes are not allowed. There is a metal detector at the entrance.'],
        ['Калькулятор, Менделеев кестесі және тұздардың ерігіштік кестесі экранның өзінде бар.', 'Калькулятор, таблица Менделеева и таблица растворимости есть на экране.', 'A calculator, the periodic table and a solubility table are on the screen.'],
        ['Сұрақ қате деп ойласаң, тест біткен соң 30 минут ішінде апелляция бер. Кейін қабылданбайды.', 'Если считаешь вопрос ошибочным, подай апелляцию в течение 30 минут после теста. Позже её не примут.', 'If you think a question is wrong, appeal within 30 minutes after the test. Later appeals are not accepted.'],
        ['Мүгедектігі бар адамдарға қосымша 40 минут беріледі.', 'Людям с инвалидностью дают ещё 40 минут.', 'People with a disability get 40 extra minutes.'],
      ]))}</section>

    <section class="surface pad" id="ag-dates"><h2>${tr(['ҰБТ 2027 жылы қашан?', 'Когда ЕНТ в 2027 году?', 'When is the UNT in 2027?'])}</h2>
      <p>${tr(['ҰБТ жылына төрт рет өтеді. Грантқа түскің келсе, негізгісін тапсыру міндетті.', 'ЕНТ проводят четыре раза в год. Для гранта нужно сдать основное.', 'The UNT runs four times a year. For a grant you must take the main one.'])}</p>
      <ul class="ag-tests">${tests.map(testCard).join('')}</ul>
      <p>${tr(['Негізгі ҰБТ-ны екі рет тапсыруға болады, грант конкурсына жоғары балың есептеледі. Бейіндік пәндер екеуінде де бірдей болады.', 'Основное ЕНТ можно сдать дважды, в конкурс идёт лучший результат. Профильные предметы в обеих попытках одни и те же.', 'You can take the main UNT twice and the better result counts. The profile subjects stay the same both times.'])}</p>
      ${datesNote()}</section>

    <section class="surface pad" id="ag-apply"><h2>${tr(['Грантқа қалай тапсырады?', 'Как подать на грант?', 'How do you apply for a grant?'])}</h2>
      <p>${tr(['Ереже бойынша өтініш 13–20 шілдеде қабылданады. ҰБТ тапсырғаныңмен, өтініш бермесең, конкурсқа қатыспайсың.', 'По правилам заявления принимают 13–20 июля. Сдать ЕНТ мало: без заявления в конкурс ты не попадёшь.', 'Under the rules, applications run 13–20 July. Taking the UNT does not enter you automatically: you must apply.'])}</p>
      <ol class="ag-steps">${[
        ['eGov.kz сайтынан немесе кез келген университеттің қабылдау комиссиясынан өтініш бер. Комиссияның онлайн түрі де бар.', 'Подай заявление на eGov.kz или в приёмной комиссии любого вуза, можно и онлайн.', 'Apply on eGov.kz or at any university’s admissions office, in person or online.'],
        ['Төртке дейін мамандық тобы мен университет таңда. Бәрінің бейіндік пәндері бірдей болуы керек.', 'Выбери до четырёх групп программ с вузами. Профильные предметы у них должны совпадать.', 'Choose up to four programme groups with universities. They must share the same profile subjects.'],
        ['Ең қалағаныңды бірінші қой. Алдымен бірінші таңдауыңды қарайды, балың жетпесе, келесісіне өтеді.', 'Самый желанный вариант поставь первым. Сначала смотрят его, а если баллов не хватило, переходят к следующему.', 'Put your favourite first. It is checked first, and if your score is too low, the next one is considered.'],
        ['20 шілдеден кейін таңдауыңды өзгерте алмайсың.', 'После 20 июля изменить выбор нельзя.', 'After 20 July you cannot change your choices.'],
        ['Нәтижені күт. 2026 жылы тізім 7 тамызда шықты, грант куәлігі grant.testcenter.kz сайтында берілді.', 'Жди результат. В 2026 году список вышел 7 августа, а свидетельства появились на grant.testcenter.kz.', 'Wait for the results. In 2026 the list came out on 7 August and certificates were on grant.testcenter.kz.'],
        ['Грант тисе, түпнұсқа құжаттарыңды университетке 25 тамызға дейін апар.', 'Если грант твой, отнеси оригиналы документов в вуз до 25 августа.', 'If you win, bring your original documents to the university by 25 August.'],
      ].map((x) => `<li>${tr(x)}</li>`).join('')}</ol>
      <p>${out(APPLY, ['Грантқа өтініш беретін қызмет', 'Услуга подачи на грант', 'Grant application service'])} · <a href="#/applicant">${tr(['Керек құжаттар мен қадамдар', 'Документы и шаги по порядку', 'Documents and steps'])}</a></p>
      ${more(['Балымыз тең болса, грант кімге беріледі?', 'Кому дадут грант при равных баллах?', 'Who wins if scores are equal?'], `<p>${tr(['Алдымен артықшылығы бар адамға: «Алтын белгі» иесіне, халықаралық және республикалық олимпиада жеңімпазына, колледжден кейін кемінде бір жыл мамандығы бойынша жұмыс істегенге, жетімге, мүгедектігі бар адамға. Ондай артықшылық болмаса, аттестаттың орташа бағасына, одан кейін бейіндік пәндердің балына қарайды.', 'Сначала тем, у кого есть преимущество: обладателям «Алтын белгі», победителям международных и республиканских олимпиад, выпускникам колледжей со стажем от года, сиротам, людям с инвалидностью. Если преимущества нет, смотрят средний балл аттестата, потом баллы по профильным предметам.', 'First those with priority: Altyn Belgi holders, winners of international and national olympiads, college graduates with a year of work, orphans, people with a disability. Otherwise the average school mark decides, then the profile subject scores.'])}</p>`)}
      ${more(['Грант тимесе ше?', 'А если грант не достался?', 'What if I do not get one?'], list([
        ['Әкімдік пен университеттің өз гранттарын қара, оларға тамызда да үлгересің.', 'Узнай о грантах акимата и самого вуза, на них можно успеть в августе.', 'Look at local government and university grants; there is still time in August.'],
        ['Ақылы бөлімге құжатты 25 тамызға дейін тапсыруға болады. Балың жетпей қалса, тамызда ҰБТ-ны қайта тапсыр.', 'На платное документы принимают до 25 августа. Если не хватило порогового балла, пересдай ЕНТ в августе.', 'Paid places accept documents until 25 August. If you missed the threshold, retake the UNT in August.'],
        ['Ақылы оқып жүріп, босаған грантқа ауысу мүмкіндігі бар.', 'Во время платной учёбы можно претендовать на освободившийся грант.', 'While studying for a fee you can compete for a vacant grant.'],
        ['Келер жылы негізгі ҰБТ-ны қайта тапсырып, грант конкурсына тағы қатыса аласың.', 'На следующий год можно снова сдать основное ЕНТ и участвовать в конкурсе.', 'Next year you can take the main UNT and compete again.'],
      ]))}</section>

    <section class="surface pad" id="ag-quota"><h2>${tr(['Квота деген не?', 'Что такое квота?', 'What is a quota?'])}</h2>
      <p>${tr(['Гранттың бір бөлігі кейбір топтарға бөлек сақталады. Квота балыңа балл қоспайды: сен сол топтағы талапкерлермен ғана жарысасың. Оны растайтын құжат керек, сондықтан анықтаманы шілдеге дейін дайындап қой.', 'Часть грантов отложена для отдельных групп. Квота не добавляет баллов: ты соревнуешься внутри своей группы. Её нужно подтвердить документом, поэтому подготовь справку до июля.', 'Some grants are set aside for certain groups. A quota adds no points: you compete within your group. You need a document to prove it, so prepare it before July.'])}</p>
      ${more(['Қандай квоталар бар (2026 жыл)', 'Какие есть квоты (2026 год)', 'List of quotas (2026)'], `<dl class="ag-quota">${QUOTAS.map(([share, who]) => `<div><dt>${tr([share, share, share.replace(',', '.')])}</dt><dd>${tr(who)}</dd></div>`).join('')}</dl>`)}</section>

    <section class="surface pad ag-end"><h2>${tr(['Енді не істеймін?', 'Что делать дальше?', 'What next?'])}</h2>
      <p>${tr(['Қай айда не істеу керегін «Талапкер» бөлімінде ретімен жаздық.', 'Что и в каком месяце делать, по порядку расписано в разделе «Абитуриент».', 'The Applicants section lists what to do month by month.'])}</p>
      <p class="tp-quick"><a class="btn" href="#/applicant">${tr(['Қадамдарды көру', 'Посмотреть шаги', 'See the steps'])}</a><a class="btn ghost" href="#/universities">${tr(['Университет таңдау', 'Выбрать университет', 'Choose a university'])}</a></p></section>
    ${sourceList(['untRules', 'grantRules', 'admissionRules', 'medicine', 'january', 'admission2026', 'grants2026', 'winners2026', 'counts2026', 'choices', 'quotas', 'stipend', 'work', 'workAviation', 'fee', 'feeFree', 'main2026', 'attempts2026'])}</div>`;

  for (const button of root.querySelectorAll('[data-go]')) {
    button.onclick = () => root.querySelector('#' + button.dataset.go).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  const form = root.querySelector('#ag-calc');
  const verdict = root.querySelector('#ag-verdict');
  form.onsubmit = (event) => event.preventDefault();
  form.oninput = () => { verdict.innerHTML = judge(form); };
}

function judge(form) {
  const rows = SUBJECTS.map(([key, max, min, name]) => ({ name, max, min, text: form[key].value, value: Number(form[key].value) }));
  const wrong = rows.find((x) => x.text !== '' && (!Number.isInteger(x.value) || x.value < 0 || x.value > x.max));
  if (wrong) return `<p class="ag-bad">${tr(wrong.name)}: ${tr([`0 мен ${wrong.max} арасындағы сан жаз.`, `впиши число от 0 до ${wrong.max}.`, `enter a number from 0 to ${wrong.max}.`])}</p>`;
  if (rows.some((x) => x.text === '')) return '';
  const total = rows.reduce((sum, x) => sum + x.value, 0);
  const low = rows.filter((x) => x.value < x.min);
  return `<p class="ag-total"><b>${total}</b> / 140</p>${low.length
    ? `<p class="ag-bad">${tr(['Мына пәннен ең аз балл жиналмады:', 'Не набран минимум по предмету:', 'Below the minimum in:'])} ${low.map((x) => `${tr(x.name)} (${tr([`кемінде ${x.min} керек`, `нужно от ${x.min}`, `at least ${x.min}`])})`).join(', ')}. ${tr(['Осыны жинамай, құжат қабылданбайды.', 'Без него документы не примут.', 'Without it you cannot apply.'])}</p>` : ''}
    <ul class="ag-limits">${LIMITS.map(([need, name]) => { const ok = !low.length && total >= need;
      return `<li class="${ok ? 'ok' : ''}"><b>${need}</b><span>${tr(name)}</span><em>${ok ? tr(['құжат тапсыра аласың', 'можно подавать', 'you can apply']) : total >= need ? tr(['пән балы жетпейді', 'не хватает по предмету', 'a subject is too low']) : tr([`тағы ${need - total} балл керек`, `не хватает: ${need - total}`, `${need - total} more needed`])}</em></li>`; }).join('')}</ul>`;
}
