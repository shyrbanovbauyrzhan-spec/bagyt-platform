// The 2027 admission calendar: one list of dates for the grants page and the applicant page.
// Windows of the test: points 74 and 74-1 of the ҰБТ rules (adilet V1700015173). The January window is also announced officially.
// Grant applications: point 6 of the grant rules (V2300033345). Admission and enrolment: points 16, 18 and 33 of the admission rules (V1800017650).
import { getLang, tr } from './i18n.js?v=84';

export const SOURCES = {
  untRules: ['https://old.adilet.zan.kz/rus/docs/V1700015173', ['ҰБТ өткізу ережесі', 'Правила проведения ЕНТ', 'UNT rules']],
  grantRules: ['https://old.adilet.zan.kz/rus/docs/V2300033345', ['Грант беру ережесі', 'Правила присуждения гранта', 'Grant award rules']],
  admissionRules: ['https://old.adilet.zan.kz/rus/docs/V1800017650', ['Университетке қабылдау ережесі', 'Типовые правила приёма в вузы', 'University admission rules']],
  medicine: ['https://old.adilet.zan.kz/rus/docs/V2600040366', ['Медицинаға қабылдау ережесі, 2026 жылғы 6 қараша', 'Правила приёма на медицину, 6 ноября 2026', 'Medical admission rules, 6 November 2026']],
  january: ['https://www.gov.kz/org/sci/press/news/details/1352540?lang=ru', ['Министрлік: қаңтардағы ҰБТ-2027', 'Министерство: январское ЕНТ-2027', 'Ministry: January UNT 2027']],
  admission2026: ['https://www.gov.kz/org/sci/press/news/details/1243733?lang=ru', ['Министрлік: 2026 жылғы қабылдау', 'Министерство: приём 2026 года', 'Ministry: 2026 admission']],
  grants2026: ['https://www.gov.kz/org/sci/press/news/details/1256968', ['Министрлік: 2026 жылғы грант конкурсы', 'Министерство: конкурс грантов 2026', 'Ministry: 2026 grant competition']],
  winners2026: ['https://24.kz/ru/news/obrazovanie-i-nauka/784426-opublikovan-polnyj-spisok-obladatelej-obrazovatelnykh-grantov', ['24KZ: 2026 жылғы грант иелері', '24KZ: обладатели грантов 2026', '24KZ: 2026 grant holders']],
  counts2026: ['https://el.kz/ru/89-457-grantov-v-kazahstane-gde-i-kak-vypuskniku-uchitsya-besplatno-v-2026-godu_400048843/', ['El.kz: 2026 жылғы грант саны', 'El.kz: число грантов 2026', 'El.kz: number of grants in 2026']],
  choices: ['https://el.kz/ru/kak-postupit-na-grant-v-kazahstane-v-2026-godu-sroki-dokumenty-i-pravila_400049663/', ['El.kz: грантқа қалай тапсырады', 'El.kz: как подать на грант', 'El.kz: how to apply for a grant']],
  quotas: ['https://liter.kz/v-kazakhstane-deistvuet-10-vidov-kvot-v-konkurse-obrazovatelnykh-grantov-1782228328/', ['Liter.kz: Ұлттық тестілеу орталығы квоталар туралы', 'Liter.kz: НЦТ о квотах', 'Liter.kz: testing centre on quotas']],
  stipend: ['https://digitalbusiness.kz/2026-03-13/stipendii-studentov-v-kazahstane-v-2026-godu-skolko-poluchayut-i-komu-mogut-povisit/', ['Digital Business: 2026 жылғы стипендия', 'Digital Business: стипендии 2026', 'Digital Business: 2026 stipends']],
  work: ['https://tengrinews.kz/tengri-education/vyipusknikov-trebuyut-vernut-dengi-nujno-znat-otrabotke-597211/', ['Tengrinews: грантты өтеу', 'Tengrinews: отработка гранта', 'Tengrinews: working off a grant']],
  workAviation: ['https://tarap.kz/ru/news/minobrazovaniya-razyasnilo-novye-pravila-otrabotki-gosudarstvennogo-granta-v-2026-godu-GskrL', ['Tarap.kz: өтеудің 2026 жылғы ережесі', 'Tarap.kz: правила отработки 2026', 'Tarap.kz: 2026 work rules']],
  fee: ['https://tengrinews.kz/newseducation/ent-2027-registratsiya-skolko-stoit-kakie-ballyi-nujnyi-615662/', ['Tengrinews: ҰБТ-2027 бағасы мен тіркелу', 'Tengrinews: ЕНТ-2027, цена и регистрация', 'Tengrinews: UNT 2027 fee and registration']],
  feeFree: ['https://el.kz/2027-zhyly-ubt-qay-kunderi-otedi_400056014/', ['El.kz: ҰБТ-2027 күндері', 'El.kz: даты ЕНТ-2027', 'El.kz: UNT 2027 dates']],
  main2026: ['https://dknews.kz/kz/kazak-tilindegi-makalalar/392623-kazakstanda-negizgi-ubt-2026-bastaldy-neni-bilu-kerek', ['DKNews: негізгі ҰБТ-2026', 'DKNews: основное ЕНТ-2026', 'DKNews: main UNT 2026']],
  loan: ['https://stan.kz/qazaqstanda-bilim-alu-usin-kimder-nesie-rasimdei-alady-441632', ['Stan.kz: оқу несиесін кім ала алады', 'Stan.kz: кто может взять кредит на учёбу', 'Stan.kz: who can get a student loan']],
  stipend2027: ['https://bizmedia.kz/2026-12-23-stipendii-v-kazahstane-v-2027-godu-komu-zaplatyat-bolshe-i-za-chto-mogut-lishit-vyplat/', ['Bizmedia.kz: 2027 жылғы стипендия', 'Bizmedia.kz: стипендии 2027 года', 'Bizmedia.kz: stipends in 2027']],
  college2026: ['https://time.kz/news/society/2026/06/22/v-kazahstane-25-iyunya-startuet-priem-dokumentov-v-kolledzhi', ['Time.kz: колледждерге қабылдау, 2026', 'Time.kz: приём в колледжи, 2026', 'Time.kz: college admission, 2026']],
  otherGrants: ['https://orda.kz/gosgrant-ne-dostalsja-kakie-esche-varianty-uchitsja-besplatno-est-u-abiturientov-kazahstana-417590/', ['Orda.kz: мемлекеттік гранттан бөлек тегін жолдар, 2026', 'Orda.kz: бесплатная учёба без госгранта, 2026', 'Orda.kz: free study without the state grant, 2026']],
  fundGrants: ['https://qazaqstanhalqyna.kz/ru/press/1163-qh_press_grants_kz.html', ['«Қазақстан халқына» қорының гранттары', 'Гранты фонда «Қазақстан халқына»', 'Qazaqstan Khalqyna fund grants']],
  attempts2026: ['https://ru.elordainfo.kz/obrazovaniye/stali-izvestny-daty-osnovnogo-ent-2026', ['Elorda Info: негізгі ҰБТ-ның екі мүмкіндігі', 'Elorda Info: две попытки основного ЕНТ', 'Elorda Info: two attempts at the main UNT']],
};
export const REGISTER = 'https://app.testcenter.kz/';
export const APPLY = 'https://www.gov.kz/services/3070';

export const tests = [
  { key: 'january', name: ['Қаңтар', 'Январь', 'January'], apply: ['2026-12-20', '2026-12-30T18:00'], sit: ['2027-01-10', '2027-02-10'], grant: false, announced: true },
  { key: 'march', name: ['Наурыз', 'Март', 'March'], apply: ['2027-02-15', '2027-02-25'], sit: ['2027-03-01', '2027-04-06'], grant: false },
  { key: 'main', name: ['Негізгі', 'Основное', 'Main'], apply: ['2027-04-10', '2027-04-25'], sit: ['2027-05-10', '2027-07-10'], grant: true },
  { key: 'august', name: ['Тамыз', 'Август', 'August'], apply: ['2027-07-25', '2027-08-05'], sit: ['2027-08-10', '2027-08-20'], grant: false },
];
export const admission = { documents: ['2027-06-20', '2027-08-25'], grant: ['2027-07-13', '2027-07-20'], local: ['2027-08-05', '2027-08-10'] };

const MONTHS = {
  kk: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const day = (iso) => [+iso.slice(8, 10), MONTHS[getLang()][+iso.slice(5, 7) - 1]];
export const period = ([from, to]) => {
  const [a, b] = [day(from), day(to)];
  return a[1] === b[1] ? `${a[0]}–${b[0]} ${b[1]}` : `${a.join(' ')} – ${b.join(' ')}`;
};

// Kazakhstan has one time zone, UTC+5; comparing ISO strings keeps the phone's own zone out of it.
const now = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 16);
const end = (iso) => iso.includes('T') ? iso : iso + 'T23:59';
/** Where today stands against a window: 'before', 'open' or 'over'. */
export const phase = ([from, to]) => { const n = now(); return n < from ? 'before' : n <= end(to) ? 'open' : 'over'; };
const daysTo = (iso) => Math.round((Date.parse(iso.slice(0, 10)) - Date.parse(now().slice(0, 10))) / 864e5);

const daysRu = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'дня' : 'дней'}`;

const events = () => [
  ...tests.flatMap((x) => [
    { at: x.apply, text: { january: ['Қаңтардағы ҰБТ-ға тіркелу', 'Регистрация на январское ЕНТ', 'Registration for the January UNT'], march: ['Наурыздағы ҰБТ-ға тіркелу', 'Регистрация на мартовское ЕНТ', 'Registration for the March UNT'], main: ['Негізгі ҰБТ-ға тіркелу', 'Регистрация на основное ЕНТ', 'Registration for the main UNT'], august: ['Тамыздағы ҰБТ-ға тіркелу', 'Регистрация на августовское ЕНТ', 'Registration for the August UNT'] }[x.key], link: REGISTER },
    { at: x.sit, text: { january: ['Қаңтардағы ҰБТ', 'Январское ЕНТ', 'January UNT'], march: ['Наурыздағы ҰБТ', 'Мартовское ЕНТ', 'March UNT'], main: ['Негізгі ҰБТ', 'Основное ЕНТ', 'Main UNT'], august: ['Тамыздағы ҰБТ', 'Августовское ЕНТ', 'August UNT'] }[x.key] },
  ]),
  { at: admission.grant, text: ['Грант конкурсына құжат тапсыру', 'Приём заявлений на грант', 'Grant applications'], link: APPLY },
];

/** The box at the top of both pages: what is open today and what comes next. */
export function todayBox() {
  const list = events();
  const open = list.filter((x) => phase(x.at) === 'open').sort((a, b) => a.at[1].localeCompare(b.at[1]));
  const next = list.filter((x) => phase(x.at) === 'before').sort((a, b) => a.at[0].localeCompare(b.at[0]))[0];
  if (!open.length && !next) return `<section class="surface pad ag-now"><p>${tr(['2027 жылғы қабылдаудың күндері өтіп кетті. Төмендегі күндерді бағдар ретінде қара, жаңасын Ұлттық тестілеу орталығының сайтынан тексер.', 'Сроки приёма 2027 года прошли. Используй даты ниже как ориентир, а новые проверь на сайте Национального центра тестирования.', 'The 2027 admission dates have passed. Use the dates below as a guide and check the National Testing Centre site for new ones.'])}</p></section>`;
  const left = (n) => n === 0 ? tr(['бүгін соңғы күн', 'сегодня последний день', 'today is the last day']) : tr([`${n} күн қалды`, `ещё ${daysRu(n)}`, `${n} ${n === 1 ? 'day' : 'days'} left`]);
  return `<section class="surface pad ag-now">
    ${open.map((x) => `<p><small>${tr(['Қазір жүріп жатыр', 'Сейчас идёт', 'Open now'])}</small><b>${tr(x.text)}</b><span>${period(x.at)}${x.at[1].includes('T') ? ', ' + tr(['соңғы күні 18:00-ге дейін', 'в последний день до 18:00', 'until 18:00 on the last day']) : ''} · ${left(daysTo(x.at[1]))}</span>${x.link ? `<a class="btn" href="${x.link}" target="_blank" rel="noopener noreferrer">${x.link === REGISTER ? tr(['Тіркелу', 'Зарегистрироваться', 'Register']) : tr(['Құжат тапсыру', 'Подать заявление', 'Apply'])} ↗</a>` : ''}</p>`).join('')}
    ${next ? `<p><small>${tr(['Келесі', 'Дальше', 'Next'])}</small><b>${tr(next.text)}</b><span>${period(next.at)} · ${tr([`${daysTo(next.at[0])} күннен кейін`, `через ${daysRu(daysTo(next.at[0]))}`, `in ${daysTo(next.at[0])} ${daysTo(next.at[0]) === 1 ? 'day' : 'days'}`])}</span></p>` : ''}</section>`;
}

/** Says how firm the 2027 dates are; both pages show it next to the calendar. */
export const datesNote = () => `<p class="ag-note">${tr(['Қаңтардың күндері ресми жарияланды. Қалған күндер қазіргі ережеден алынды, 2027 жылға бөлек хабарландыру әлі шыққан жоқ. Тіркелер алдында testcenter.kz сайтынан тексеріп ал.', 'Январские даты объявлены официально. Остальные взяты из действующих правил, отдельного объявления на 2027 год пока нет. Перед регистрацией проверь их на testcenter.kz.', 'The January dates are officially announced. The rest come from the current rules; there is no separate 2027 notice yet. Check testcenter.kz before you register.'])}</p>`;

export const sourceList = (keys, sources = SOURCES) => `<details class="sp-sources"><summary>${tr(['Дереккөздер', 'Источники', 'Sources'])}</summary><ul>${keys.map((k) => `<li><a href="${sources[k][0]}" target="_blank" rel="noopener noreferrer">${tr(sources[k][1])} ↗</a></li>`).join('')}</ul><p>${tr(['Мәлімет 2026 жылғы 24 желтоқсанда тексерілді.', 'Сведения проверены 24 декабря 2026 года.', 'Checked on 24 December 2026.'])}</p></details>`;
