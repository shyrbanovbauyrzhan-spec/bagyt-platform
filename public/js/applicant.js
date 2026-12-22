import { tr } from './i18n.js?v=39';
import { compareNav } from './university-directory.js';

const stages = [
  {
    when: ['20–30 желтоқсан 2026 · 18:00-ге дейін','20–30 декабря 2026 · до 18:00','20–30 December 2026 · until 18:00'],
    name: ['Қаңтар ҰБТ-сына тіркелу','Регистрация на январское ЕНТ','Register for the January UNT'],
    info: ['ҰТО порталында тест тапсыратын орынды, күнді және уақытты таңда. Тіркелу мерзімі 30 желтоқсан күні сағат 18:00-де аяқталады.','На портале НЦТ выбери пункт, дату и время. Регистрация закрывается 30 декабря в 18:00.','Choose your test centre, date and time on the National Testing Centre portal. Registration closes at 18:00 on 30 December.'],
    source: 'https://www.gov.kz/org/zhetysu-oblysy/press/news/details/1352652?lang=kk',
    action: ['https://app.testcenter.kz/', ['Тіркелу порталы','Портал регистрации','Registration portal']],
  },
  {
    when: ['10 қаңтар – 10 ақпан 2027','10 января – 10 февраля 2027','10 January – 10 February 2027'],
    name: ['Қаңтар ҰБТ-сын тапсыру','Январское ЕНТ','Take the January UNT'],
    info: ['Шекті балл жинасаң, осы сертификатпен ақылы оқуға құжат тапсыра аласың. Мемлекеттік грантты көздесең, негізгі ҰБТ мен грант конкурсының хабарландыруларын бақыла.','При достижении порога сертификат подходит для поступления на платное обучение. Для гранта следи за объявлениями об основном ЕНТ и конкурсе.','If you meet the threshold, this certificate can be used to apply for paid study. For a state grant, follow the main UNT and grant competition announcements.'],
    source: 'https://www.gov.kz/org/zhetysu-oblysy/press/news/details/1352652?lang=kk',
  },
  {
    when: ['2026 жылғы мысал · 13–20 шілде','Пример 2026 года · 13–20 июля','2026 example · 13–20 July'],
    name: ['Грант конкурсына құжат тапсыру','Подать документы на конкурс грантов','Apply for the grant competition'],
    info: ['2026 жылы құжаттар осы аралықта қабылданды. 2027 жылғы науқанның хабарландыруынан күндерін, құжаттарды және өз санатыңа қойылатын талапты нақтыла.','В 2026 году документы принимались в этот период. Даты, документы и требования к твоей категории уточни в объявлении кампании 2027 года.','Applications ran during this period in 2026. Check the 2027 campaign notice for dates, documents and eligibility.'],
    source: 'https://www.gov.kz/org/sci/press/news/details/1256968',
    action: ['https://www.gov.kz/services/3070', ['Мемлекеттік қызмет','Государственная услуга','Government service']],
  },
];
const checklist = [
  ['Бейіндік екі пәнімді және бағдарлама тобын белгіледім.','Проверил два профильных предмета и код группы программ.','Checked my profile subjects and programme group code.'],
  ['ЖОО-ның өз құжат қабылдау шегін және қосымша емтиханын қарадым.','Проверил порог вуза и дополнительные экзамены.','Checked the university threshold and additional exams.'],
  ['Жеке куәлік, аттестат немесе диплом, ҰБТ сертификаты және фото дайын.','Подготовил удостоверение, аттестат или диплом, сертификат ЕНТ и фото.','Prepared ID, school certificate or diploma, UNT certificate and photo.'],
  ['Квотаға өтінсем, санатымды растайтын құжатты нақтыладым.','Проверил подтверждающий документ для квоты, если она применима.','Checked supporting documents for a quota if applicable.'],
  ['Ақылы нұсқаның оқу ақысы мен жатақхана шартын салыстырдым.','Сравнил стоимость платного обучения и условия общежития.','Compared tuition and housing terms.'],
];

export function showApplicant(root) {
  root.innerHTML=`<div class="ad-wrap">${compareNav('#/applicant')}
    <header class="surface pad ad-hero"><h1>${tr(['Талапкер','Абитуриент','Applicants'])}</h1>
      <p>${tr(['ҰБТ-ға тіркелуден бастап, мамандық пен ЖОО таңдау және құжат тапсыруға дейінгі қадамдар.','От регистрации на ЕНТ до выбора программы, вуза и подачи документов.','From UNT registration to choosing a programme and university and submitting documents.'])}</p></header>
    <section class="surface pad"><h2>${tr(['Қабылдау күнтізбесі','Календарь поступления','Admissions calendar'])}</h2>
      <ol class="ad-timeline">${stages.map(stage=>`<li><span class="ad-time">${tr(stage.when)}</span><h3>${tr(stage.name)}</h3>
        <p>${tr(stage.info)}</p><div class="ad-source-row">${stage.action?`<a href="${stage.action[0]}" target="_blank" rel="noopener noreferrer">${tr(stage.action[1])} ↗</a>`:''}
        <a href="${stage.source}" target="_blank" rel="noopener noreferrer">${tr(['Ресми хабарлама','Официальное объявление','Official notice'])} ↗</a></div></li>`).join('')}</ol>
    </section><div class="ad-columns">
    <section class="surface pad"><h2>${tr(['Құжаттар мен шешімдерді тексер','Проверь документы и решения','Check documents and choices'])}</h2>
      <ul class="ad-checklist">${checklist.map((item,index)=>`<li><label><input type="checkbox" data-ad-check="${index}"> <span>${tr(item)}</span></label></li>`).join('')}</ul>
      <p><a href="https://www.gov.kz/services/3070" target="_blank" rel="noopener noreferrer">${tr(['Құжаттардың ресми тізімі','Официальный список документов','Official document list'])} ↗</a></p>
    </section><section class="surface pad"><h2>${tr(['Баллдың үш түрлі мағынасы','Три разных значения балла','Three different scores'])}</h2>
    <dl class="ad-terms"><dt>${tr(['Құжат тапсыру шегі','Порог подачи','Application threshold'])}</dt><dd>${tr(['Өтініш қабылдау үшін қажет ең төменгі балл. ЖОО-ның нақты талабын қара.','Минимум для подачи заявления. Проверь требования конкретного вуза.','The minimum required to apply. Check the rules of the specific university.'])}</dd>
    <dt>${tr(['Грантқа өткен балл','Проходной балл на грант','Historical grant score'])}</dt><dd>${tr(['Белгілі бір жыл, конкурс түрі және бағдарлама бойынша грант иеленгендердің ең төменгі балы.','Минимум среди обладателей гранта за конкретный год, вид конкурса и группу программ.','The lowest score among grant recipients for a given year, competition and programme group.'])}</dd>
    <dt>${tr(['Ақылы бөлімге шек','Порог на платное обучение','Paid admission threshold'])}</dt><dd>${tr(['Таңдаған ЖОО белгілеген қабылдау талабы. Оқу бағасы бөлек көрсетіледі.','Условие приёма в выбранный вуз. Стоимость обучения приводится отдельно.','A requirement set by the university. Tuition is listed separately.'])}</dd></dl>
    <p><a class="btn ghost" href="#/specialties">${tr(['Бейіндік пәндер бойынша мамандық таңдау','Выбрать профессию по профильным предметам','Choose by profile subjects'])}</a></p></section></div></div>`;
  for (const box of root.querySelectorAll('[data-ad-check]')) {
    const key='bagyt-admission-check-'+box.dataset.adCheck;
    try { box.checked=localStorage.getItem(key)==='yes'; } catch {}
    box.onchange=()=>{try { localStorage.setItem(key,box.checked?'yes':'no'); } catch {}};
  }
}
