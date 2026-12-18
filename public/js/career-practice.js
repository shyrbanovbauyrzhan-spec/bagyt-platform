import { tr } from './i18n.js?v=39';
import { preferences } from './startup.js?v=46';

// Scenario, choices, and feedback are kept together so translations keep the same answer index.
const tasks = {
  R: {
    area: ['Техника және қолмен жұмыс', 'Техника и практическая работа', 'Technical and hands-on work'],
    role: ['Техника маманы', 'Технический специалист', 'Technical specialist'],
    prompt: ['Велосипедтің артқы дөңгелегі жүріп келе жатқанда дыбыс шығарды. Велосипедті тоқтаттың. Дыбыстың қай жерден шыққанын анықтау үшін алдымен не істейсің?', 'На ходу заднее колесо велосипеда стало шуметь. Ты остановился. Что сначала сделаешь, чтобы найти источник звука?', 'The rear wheel of a bicycle started making noise. You stopped. What would you do first to locate the source?'],
    choices: [
      ['Дөңгелекті қолмен баяу айналдырып, қай жерге тиетінін қараймын.', 'Медленно прокручу колесо рукой и посмотрю, за что оно задевает.', 'Turn the wheel slowly by hand and check where it rubs.'],
      ['Артқы дөңгелекті бірден ауыстырамын.', 'Сразу заменю заднее колесо.', 'Replace the rear wheel immediately.'],
      ['Дөңгелекке қарап шықпай, шынжырды майлаймын.', 'Смажу цепь, не осматривая колесо.', 'Oil the chain without checking the wheel.'],
    ],
    answer: 0,
    feedback: ['Дөңгелекті тоқтап тұрып айналдырсаң, дыбыстың қай тұстан шыққанын байқай аласың.', 'Медленное вращение на месте помогает определить, откуда исходит звук.', 'Turning the wheel slowly while stationary helps locate the noise.'],
  },
  I: {
    area: ['Зерттеу және талдау', 'Исследование и анализ', 'Research and analysis'],
    role: ['Зертхана маманы', 'Лабораторный специалист', 'Lab specialist'],
    prompt: ['Жарықтың өскінге әсерін тексергің келді. Екі бірдей өскін бар. Қай тәжірибе жарықтың әсерін жақсырақ көрсетеді?', 'Ты хочешь проверить влияние света на росток. У тебя есть два одинаковых ростка. Какой опыт лучше покажет влияние света?', 'You want to test the effect of light on seedlings. You have two similar seedlings. Which experiment best tests the effect of light?'],
    choices: [
      ['Біріне жарық пен су көп беремін, екіншісіне екеуін де аз беремін.', 'Одному дам больше света и воды, другому — меньше того и другого.', 'Give one more light and water, and the other less of both.'],
      ['Су мен топырақты бірдей қалдырып, екеуіне түсетін жарықты ғана өзгертемін.', 'Оставлю одинаковые полив и почву, изменю только освещение.', 'Keep water and soil the same and vary only the light.'],
      ['Екеуін бір жерге қойып, тек құмыраларын ауыстырамын.', 'Поставлю оба в одно место и поменяю только горшки.', 'Put both in the same place and change only their pots.'],
    ],
    answer: 1,
    feedback: ['Басқа жағдайлар бірдей болса, өскіндердің айырмасын жарықпен байланыстыруға негіз болады.', 'Если остальные условия одинаковы, разницу в росте можно связать с освещением.', 'Keeping the other conditions equal helps link any difference in growth to light.'],
  },
  A: {
    area: ['Шығармашылық', 'Творчество', 'Creative work'],
    role: ['Графикалық дизайнер', 'Графический дизайнер', 'Graphic designer'],
    prompt: ['Мектеп көрмесіне афиша дайындап жатырсың. Оқушы оны дәлізден өтіп бара жатып көреді. Қай нұсқадан негізгі ақпаратты тез оқиды?', 'Ты делаешь афишу школьной выставки. Ученик увидит её на ходу в коридоре. В каком варианте он быстрее прочитает главное?', 'You are making a school exhibition poster. A pupil will see it while walking by. Which layout makes the key information easiest to read?'],
    choices: [
      ['Атауы, күні мен орны суреттің бұрышында майда жазылады.', 'Название, дата и место мелко написаны в углу изображения.', 'Put the title, date and location in small type in an image corner.'],
      ['Атауы ірі, күні мен орны бөлек жолда, мәтін фоннан анық көрінеді.', 'Крупный заголовок, дата и место на отдельной строке, текст хорошо виден на фоне.', 'Use a large title, a separate date and location line, and good contrast.'],
      ['Көрме атауы мен ұзақ сипаттамасы бірдей көлемде жазылады.', 'Название и длинное описание набраны одинаковым шрифтом.', 'Set the title and long description at the same size.'],
    ],
    answer: 1,
    feedback: ['Ірі атау назар аудартады. Күні мен орны бөлек тұрса, оқушы оларды бір қарағанда табады.', 'Крупный заголовок привлекает внимание. Дату и место на отдельной строке легче найти.', 'A clear title draws attention and a separate line makes the date and location easy to find.'],
  },
  S: {
    area: ['Түсіндіру және көмектесу', 'Обучение и помощь', 'Teaching and helping'],
    role: ['Математика мұғалімі', 'Учитель математики', 'Maths teacher'],
    prompt: ['Оқушы «1/2 + 1/3 = 2/5» деп жазды. Бөлшектерді қосу жолын түсіндіру үшін қай әрекет көмектеседі?', 'Ученик написал «1/2 + 1/3 = 2/5». Как помочь ему понять сложение дробей?', 'A pupil wrote “1/2 + 1/3 = 2/5”. Which action helps explain how to add the fractions?'],
    choices: [
      ['Дұрыс жауабы 5/6 екенін айтып, келесі есепке өтемін.', 'Назову правильный ответ 5/6 и перейду к следующей задаче.', 'Give the correct answer, 5/6, and move on.'],
      ['Қосу ережесін дәптеріне үш рет көшіртемін.', 'Попрошу три раза переписать правило сложения.', 'Ask the pupil to copy the addition rule three times.'],
      ['Бөлшектерді алтыншы үлестермен суретте көрсетіп, оқушыдан үлестерді өзі санауын сұраймын.', 'Покажу дроби на рисунке в шестых долях и попрошу ученика самому их сосчитать.', 'Draw the fractions in sixths and ask the pupil to count the parts.'],
    ],
    answer: 2,
    feedback: ['Сурет бөліктердің бірдей көлемде екенін көрсетеді. Оқушы 3/6 мен 2/6-ны өзі қосып көреді.', 'Рисунок показывает одинаковые доли. Ученик сам пробует сложить 3/6 и 2/6.', 'The drawing shows equal parts. The pupil can add 3/6 and 2/6 independently.'],
  },
  E: {
    area: ['Ұйымдастыру және бастама', 'Организация и инициатива', 'Organising and initiative'],
    role: ['Жоба үйлестірушісі', 'Координатор проекта', 'Project coordinator'],
    prompt: ['Мектеп жәрмеңкесі ертең өтеді. Екі ерікті келе алмайды. Келушілерді қарсы алу мен тауарды жайғастыру жұмысын қалай реттейсің?', 'Школьная ярмарка завтра. Двое волонтёров не смогут прийти. Как распределишь встречу гостей и раскладку товаров?', 'The school fair is tomorrow. Two volunteers are unavailable. How would you organise greeting guests and setting up goods?'],
    choices: [
      ['Қалған топпен кімнің бос екенін анықтап, тауарды ертерек жайып, ашылғанда кіреберіске бір адам қоямын.', 'Уточню, кто свободен, разложу товары заранее и поставлю одного человека у входа к открытию.', 'Check who is available, set up goods early, and assign one person to the entrance at opening.'],
      ['Әркім сол күні қалаған жеріне барсын деп айтамын.', 'Попрошу всех в день ярмарки идти туда, куда захотят.', 'Ask everyone to pick a place on the day.'],
      ['Топтың бәрін кіреберіске жіберіп, тауарды кейін жайғастырамын.', 'Отправлю всю команду ко входу, а товары разложу позже.', 'Send everyone to the entrance and set up the goods later.'],
    ],
    answer: 0,
    feedback: ['Жұмыстарды уақытқа бөліп қойсаң, жәрмеңке ашылғанда екі міндет те қамтылады.', 'Если развести задачи по времени, к открытию обе будут под контролем.', 'Scheduling the two tasks separately makes sure both are covered at opening.'],
  },
  C: {
    area: ['Жүйелеу және дәлдік', 'Порядок и точность', 'Organisation and accuracy'],
    role: ['Дерекпен жұмыс істейтін маман', 'Специалист по работе с данными', 'Data operations specialist'],
    prompt: ['Сайыс тізімінде 27 адам жазылған. Бірдей тіркеу нөмірі бар екі жолды байқадың. Қатысушылардың жалпы санын жіберер алдында не істейсің?', 'В списке конкурса 27 строк. У двух строк одинаковый регистрационный номер. Что сделать перед отправкой числа участников?', 'A competition list has 27 rows. Two rows have the same registration number. What should you do before reporting the participant count?'],
    choices: [
      ['Кестеде 27 жол тұрғандықтан, 27 қатысушы деп жіберемін.', 'Отправлю число 27, потому что в таблице 27 строк.', 'Report 27 participants because there are 27 rows.'],
      ['Екі жолды да өшіріп, 25 деп жіберемін.', 'Удалю обе строки и отправлю число 25.', 'Remove both rows and report 25.'],
      ['Бастапқы тіркеу жазбасынан нөмір мен аты-жөнді салыстырып, қайталанса бір жолын ғана қалдырамын.', 'Сверю номер и имя с регистрацией и оставлю одну строку, если это дубль.', 'Check the original registration and keep one row if it is a duplicate.'],
    ],
    answer: 2,
    feedback: ['Бастапқы жазбамен салыстыру қайталанған жол мен қате жазылған нөмірді ажыратуға көмектеседі.', 'Сверка с регистрацией помогает отличить дубликат от ошибочного номера.', 'Checking the source distinguishes a true duplicate from a mistyped number.'],
  },
};

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const titleOfPractice = () => tr(['Кәсіби тапсырмалар', 'Попробуй себя в профессии', 'Try a career task']);

export function mountCareerPractice(root, result, sessionKey) {
  const keys = Object.keys(tasks).filter(key => Number.isFinite(result?.pct?.[key]) && result.pct[key] >= 0 && result.pct[key] <= 100);
  if (!root || keys.length < 2) return false;
  if (new Set(keys.map(key => result.pct[key])).size > 1) {
    playPractice(root, keys.sort((a, b) => result.pct[b] - result.pct[a]).slice(0, 3), sessionKey);
    return true;
  }
  const key = sessionKey && 'bagyt-career-practice-picks-v1:' + sessionKey;
  const previous = key && (preferences.getItem(key) || '').split('').filter(code => keys.includes(code));
  if (previous?.length >= 2 && previous.length <= 3 && new Set(previous).size === previous.length) {
    playPractice(root, previous, sessionKey);
    return true;
  }
  root.innerHTML = `<h2>${titleOfPractice()}</h2>
    <p>${tr(['Қызығушылық балдары тең шықты. Байқап көргің келетін екі немесе үш бағытты таңда.', 'Баллы интересов совпали. Выбери два или три направления, которые хочешь попробовать.', 'Your interest scores are tied. Choose two or three areas to try.'])}</p>
    <div class="career-practice-options">${keys.map(code => `<label><input type="checkbox" value="${code}"> ${esc(tr(tasks[code].area))}</label>`).join('')}</div>
    <button class="btn primary" disabled>${tr(['Тапсырмаларды бастау', 'Начать задания', 'Start the tasks'])}</button>`;
  const options = [...root.querySelectorAll('input')];
  const start = root.querySelector('button');
  const selected = () => options.filter(option => option.checked).map(option => option.value);
  for (const option of options) option.onchange = () => {
    const size = selected().length;
    start.disabled = size < 2 || size > 3;
    for (const input of options) input.disabled = size === 3 && !input.checked;
  };
  start.onclick = () => {
    const picks = selected();
    if (key) preferences.setItem(key, picks.join(''));
    playPractice(root, picks, sessionKey, true);
  };
  return true;
}

function playPractice(root, chosen, sessionKey, moveFocus = false) {
  const activity = chosen.map(key => tasks[key]);
  const storageKey = sessionKey ? 'bagyt-career-practice-v1:' + sessionKey + ':' + chosen.join('') : '';
  let saved = [];
  try {
    const stored = storageKey && JSON.parse(preferences.getItem(storageKey) || '[]');
    if (Array.isArray(stored)) saved = stored;
  } catch { /* An unreadable draft can start again. */ }
  const answers = activity.map((task, index) => (
    Number.isInteger(saved[index]) && saved[index] >= 0 && saved[index] < task.choices.length ? saved[index] : null
  ));
  const pending = answers.indexOf(null);
  let index = pending < 0 ? activity.length : pending;
  const title = titleOfPractice();

  function draw(moveFocus = false) {
    const heading = `<h2 tabindex="-1">${title}</h2>`;
    if (index === activity.length) {
      root.innerHTML = `${heading}<p>${tr(['Жауаптарыңды жұмыс үлгісімен салыстыр.', 'Сравни свои ответы с примером рабочего решения.', 'Compare your answers with the suggested approach.'])}</p>
        <div class="career-practice-feedback">${activity.map((task, n) => `<article><h3>${esc(tr(task.role))}</h3>
          <p><b>${tr(['Сенің жауабың', 'Твой ответ', 'Your answer'])}</b> ${esc(tr(task.choices[answers[n]]))}</p>
          <p><b>${tr(['Жұмыс үлгісі', 'Пример решения', 'Suggested approach'])}</b> ${esc(tr(task.choices[task.answer]))}</p><p>${esc(tr(task.feedback))}</p></article>`).join('')}</div>
        <button class="btn ghost" data-back>${tr(['Жауаптарды қайта қарау', 'Пересмотреть ответы', 'Review answers'])}</button>`;
    } else {
      const task = activity[index];
      root.innerHTML = `${heading}<div class="career-practice-progress"><span>${esc(tr(task.area))}</span><span>${index + 1} / ${activity.length}</span></div>
        <p class="career-practice-role">${esc(tr(task.role))}</p><h3 id="career-practice-question" tabindex="-1">${esc(tr(task.prompt))}</h3>
        <div class="career-practice-options" role="group" aria-labelledby="career-practice-question">${task.choices.map((choice, n) =>
          `<button type="button" data-choice="${n}" aria-pressed="${answers[index] === n}">${esc(tr(choice))}</button>`).join('')}</div>
        ${index ? `<button class="btn ghost" data-back>${tr(['Артқа', 'Назад', 'Back'])}</button>` : ''}`;
    }
    root.querySelectorAll('[data-choice]').forEach(button => {
      button.onclick = event => {
        if (event.detail > 1) return;
        answers[index++] = Number(button.dataset.choice);
        if (storageKey) preferences.setItem(storageKey, JSON.stringify(answers));
        draw(true);
      };
    });
    const back = root.querySelector('[data-back]');
    if (back) back.onclick = () => { index = index === activity.length ? 0 : index - 1; draw(true); };
    if (moveFocus) (root.querySelector('h3[tabindex]') || root.querySelector('h2')).focus({ preventScroll: true });
  }
  draw(moveFocus);
}
