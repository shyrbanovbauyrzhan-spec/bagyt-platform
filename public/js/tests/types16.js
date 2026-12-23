// BAĞYT · «16 тұлға типі» — original items and original type portraits (steppe animals).
// Four axes: E–I (energy), S–N (information), T–F (decisions), J–P (lifestyle).
// Not affiliated with any commercial personality test; wording and descriptions are our own.

import { art, icon } from '../art.js?v=39';
const L = (kk, ru, en) => ({ kk, ru, en });
// [axis, pole that "agree" points to, kk, ru, en]
const ITEMS = [
  ['EI', 'E', 'Жаңа ортаға барсам, адамдармен бірінші болып өзім танысамын.', 'В новой компании я первым начинаю знакомиться.', 'In a new group, I’m the one who starts introductions.'],
  ['SN', 'S', 'Болжам айтқаннан гөрі, нақты мысал келтірсе, тезірек түсінемін.', 'Конкретные факты и примеры мне понятнее, чем предположения.', 'Concrete facts and examples make more sense to me than guesses.'],
  ['TF', 'T', 'Бірдеңе шешерде сезімге емес, ақылға салып ойланамын.', 'Принимая решение, я сначала опираюсь на логику.', 'When deciding, I rely on logic first.'],
  ['JP', 'J', 'Үй тапсырмасын соңғы күнге қалдырмай, ертерек жасап қоямын.', 'Я делаю домашнее задание заранее, а не в последний день.', 'I do my homework ahead of time, not on the last day.'],
  ['EI', 'I', 'Адамдармен ұзақ сөйлескен соң, біраз жалғыз қалып демалғым келеді.', 'После долгого общения мне нужно побыть одному и восстановиться.', 'After a lot of socialising, I need time alone to recharge.'],
  ['SN', 'N', '«Егер былай болса ше?» деп қиялдағанды жақсы көремін.', 'Я люблю фантазировать: «а что, если...?»', 'I love imagining “what if…?”'],
  ['TF', 'F', 'Бірдеңе шешерде «басқалар ренжіп қалмай ма?» деп ойлаймын.', 'Принимая решение, я учитываю чувства других.', 'When deciding, I consider how others will feel.'],
  ['JP', 'P', 'Көп шаруамды ең соңғы сәтте ғана бітіремін.', 'Многие дела я заканчиваю в последний момент.', 'I finish a lot of my work at the last minute.'],
  ['EI', 'E', 'Ойымды біреуге айтып отырып, өзім де жақсырақ түсінемін.', 'Я лучше понимаю свои мысли, когда проговариваю их вслух.', 'I understand my thoughts better when I say them out loud.'],
  ['SN', 'S', 'Тапсырманы көрсетілген ретімен, бірінен кейін бірін жасаған маған ыңғайлы.', 'Мне удобно выполнять задание шаг за шагом по инструкции.', 'I like doing tasks step by step, following instructions.'],
  ['TF', 'T', 'Досым қателессе, бетіне тура айтамын.', 'Если друг ошибается, я говорю ему об этом прямо.', 'If a friend is wrong, I tell them directly.'],
  ['JP', 'J', 'Күні бойы не істейтінімді алдын ала біліп отырғанды ұнатамын.', 'Мне нравится заранее планировать свой день.', 'I like planning my day in advance.'],

  ['EI', 'I', 'Көп адамның ортасынан гөрі, бір-екі жақын доспен отырған ұнайды.', 'Мне больше нравится проводить время с одним-двумя близкими друзьями, чем с большой компанией.', 'I prefer time with one or two close friends over a big group.'],
  ['SN', 'N', 'Маған ұсақ-түйегінен бұрын, істің жалпы ойы қызық.', 'Общая идея интересует меня больше, чем мелкие детали.', 'The big idea interests me more than small details.'],
  ['TF', 'F', 'Біреуді ренжітіп алмайын деп, әр сөзімді ойланып айтамын.', 'Я тщательно подбираю слова, чтобы никого не обидеть.', 'I choose my words carefully so I don’t hurt anyone.'],
  ['JP', 'P', 'Жоспар өзгеріп кетсе, ренжімеймін, қайта қызық болды деп қуанамын.', 'Если планы меняются, я не расстраиваюсь — наоборот, радуюсь новой возможности.', 'When plans change, I’m glad — it’s a new opportunity.'],
  ['EI', 'E', 'Мұғалім сұрақ қойса, бірінші болып жауап бергім келеді.', 'На уроке я стараюсь первым ответить на вопрос.', 'In class, I try to be the first to answer.'],
  ['SN', 'S', 'Бұрын істеп көріп, нәтиже берген тәсілге көбірек сенемін.', 'Я больше доверяю проверенным на практике способам.', 'I trust methods that have been tested in practice.'],
  ['TF', 'T', 'Дауласқанда кімнің дұрыс екенін анықтап алмай қоймаймын.', 'В споре мне важно выяснить, кто прав.', 'In an argument, finding out who is right matters to me.'],
  ['JP', 'J', 'Бөлмем жинаулы, заттарым орнында тұрғанын ұнатамын.', 'Мне нравится, когда в комнате и вещах порядок.', 'I like my room and things to be in order.'],
  ['EI', 'I', 'Бірдеңе айтпас бұрын іштей ұзақ ойланамын.', 'Прежде чем сказать, я долго обдумываю про себя.', 'I think things through for a while before I speak.'],
  ['SN', 'N', 'Ешкімнің ойына келмеген жаңа жолын тапқым келіп тұрады.', 'Я ищу новые способы, которые никто ещё не замечал.', 'I look for new approaches nobody has noticed yet.'],
  ['TF', 'F', 'Дауда жеңгеннен гөрі, араздаспай қалған маған маңызды.', 'В споре сохранить мир важнее, чем победить.', 'In an argument, keeping the peace matters more than winning.'],
  ['JP', 'P', 'Бірін бітірмей жатып, бірнеше істі қатар бастап кетемін.', 'Я часто начинаю несколько дел одновременно.', 'I often start several things at once.'],

  ['EI', 'E', 'Демалыс күні үйде жалғыз отырсам, ішім тез пысады.', 'Если в выходной сижу дома один, мне быстро становится скучно.', 'If I stay home alone on a day off, I get bored quickly.'],
  ['SN', 'S', 'Айналамда кішкене нәрсе өзгерсе де, бірден байқаймын.', 'Я сразу замечаю мелкие изменения вокруг.', 'I notice small changes around me right away.'],
  ['TF', 'T', 'Есеп шығарғанды, басқатырғыш шешкенді ұнатамын.', 'Мне нравятся задачи и логические головоломки.', 'I enjoy problems and logic puzzles.'],
  ['JP', 'J', 'Тез шешемін де, айтқанымнан қайтпаймын.', 'Я быстро принимаю решение и придерживаюсь его.', 'I decide quickly and stick to it.'],
  ['EI', 'I', 'Маған біреуге қоңырау шалғаннан гөрі, хабарлама жазған оңай.', 'Мне легче написать сообщение, чем позвонить.', 'Texting is easier for me than calling.'],
  ['SN', 'N', 'Кітап оқысам не кино көрсем, «мұнымен не айтқысы келді?» деп ойланамын.', 'Мне нравится искать скрытый смысл в книге или фильме.', 'I like looking for hidden meaning in books and films.'],
  ['TF', 'F', 'Адамның көңіл күйін бірден сезіп қоямын.', 'Я сразу чувствую настроение другого человека.', 'I sense other people’s moods right away.'],
  ['JP', 'P', 'Соңғы шешімді айтуды барынша кейінге созамын.', 'Я откладываю окончательное решение как можно дольше.', 'I keep my options open as long as possible.'],
  ['EI', 'E', 'Көпшіліктің алдына шығып сөйлесем, шабыттанып кетемін.', 'Выступление перед публикой меня вдохновляет.', 'Speaking in front of people energises me.'],
  ['SN', 'S', 'Тек тыңдап отырғаннан гөрі, өзім істеп көретін сабақ ұнайды.', 'Мне больше нравятся практические занятия, чем абстрактная теория.', 'I prefer hands-on lessons to abstract theory.'],
  ['TF', 'T', 'Меніңше, ереже бәріне бірдей болса ғана әділ.', 'Я считаю, что справедливость — это одинаковые правила для всех.', 'I think fairness means the same rules for everyone.'],
  ['JP', 'J', 'Істейтін шаруамды жазып алып, біткенін сызып отырамын.', 'Я составляю список дел и отмечаю выполненное.', 'I make to-do lists and tick things off.'],

  ['EI', 'I', 'Шулы, адам көп жерде тез шаршаймын.', 'В шумной людной обстановке я быстро устаю.', 'Noisy, crowded places tire me quickly.'],
  ['SN', 'N', 'Болашағымды жиі армандап, ойға кетіп қаламын.', 'Я часто мечтаю и думаю о будущем.', 'I often daydream about the future.'],
  ['TF', 'F', 'Меніңше, әр адамның жағдайына қарап шешкен әділ.', 'Я считаю, что справедливость — это учитывать ситуацию каждого.', 'I think fairness means considering each person’s situation.'],
  ['JP', 'P', 'Қатаң ереже мен кесте мені қысып тұрғандай көрінеді.', 'Правила и жёсткое расписание меня сковывают.', 'Rules and strict schedules feel limiting to me.'],
  ['EI', 'E', 'Танымайтын адаммен де тез тіл табысып кетемін.', 'Я легко нахожу общий язык с незнакомыми людьми.', 'I easily get along with strangers.'],
  ['SN', 'N', 'Бір-біріне қатысы жоқ көрінетін нәрселердің ұқсастығын тауып аламын.', 'Я нахожу связи между совсем разными вещами.', 'I find connections between very different things.'],
  ['TF', 'T', 'Сын айтса, көңіліме алмаймын, керегін алып қаламын.', 'Я не принимаю критику на свой счёт и ищу в ней пользу.', 'I don’t take criticism personally; I look for what’s useful.'],
  ['JP', 'J', 'Кешіккенді жек көремін, қайда болса да уақытында барамын.', 'Не люблю опаздывать и всегда прихожу вовремя.', 'I hate being late and always arrive on time.'],
  ['EI', 'I', 'Ешкім кедергі жасамай, оңаша отырып жұмыс істеген ұнайды.', 'Мне нравится работать в одиночку со своими мыслями.', 'I like working alone with my thoughts.'],
  ['SN', 'S', 'Жоспарды қиялмен емес, қолымда бар нәрсеге қарап құрамын.', 'Я строю планы, опираясь на конкретные данные.', 'I build plans based on concrete data.'],
  ['TF', 'F', 'Біреуге көмектессем, өзім де бақытты болып қаламын.', 'Помогая кому-то, я чувствую себя по-настоящему счастливым.', 'Helping someone makes me truly happy.'],
  ['JP', 'P', 'Саяхатқа шықсам, жоспарсыз, еркін жүрген қызық.', 'В путешествии интереснее без плана, свободно.', 'Travelling without a plan is more fun.'],

  ['EI', 'E', 'Достарым «сенсіз отырыс қызық болмайды» дейді.', 'Друзья называют меня «душой компании».', 'Friends call me the life of the party.'],
  ['SN', 'S', 'Нәтижесін көзбен көріп, қолмен ұстайтын жұмыс ұнайды.', 'Мне нравится работа с конкретным, видимым результатом.', 'I like work with a concrete, visible result.'],
  ['TF', 'T', 'Меніңше, көңіл күйге қарағанша, жұмыстың біткені маңызды.', 'Я считаю, что эффективность важнее настроения.', 'I think efficiency matters more than mood.'],
  ['JP', 'J', 'Бір істі бітірмей, екіншісін бастамаймын.', 'Не начинаю новое дело, пока не закончу предыдущее.', 'I don’t start something new until I finish the last thing.'],
  ['EI', 'I', 'Жаңа адамдарға бірден ашыла алмаймын, маған уақыт керек.', 'Чтобы раскрыться новым людям, мне нужно время.', 'I need time to open up to new people.'],
  ['SN', 'N', 'Үйреншікті нәрсені мүлде басқаша істеп көргім келіп тұрады.', 'Мне хочется сделать что-то совсем не так, как раньше.', 'I want to do things in a totally new way.'],
  ['TF', 'F', 'Біреу мақтап, жылы сөз айтса, қанаттанып қаламын.', 'Похвала и тёплые слова меня очень вдохновляют.', 'Praise and kind words really inspire me.'],
  ['JP', 'P', 'Дайындықсыз-ақ, жол-жөнекей ойлап тауып, істеп кете аламын.', 'Импровизация — моя сильная сторона.', 'Improvising is one of my strengths.'],
  ['EI', 'E', 'Бірнеше адаммен қатар әңгімелесу маған оңай.', 'Мне легко общаться со многими людьми одновременно.', 'Talking with lots of people at once is easy for me.'],
  ['SN', 'N', 'Идеяны ойлап табу маған оны істеп шығудан қызығырақ.', 'Придумать новую идею интереснее, чем её воплощать.', 'Coming up with ideas is more fun than carrying them out.'],
  ['TF', 'T', 'Қиын жағдайда абдырамай, сабыр сақтай аламын.', 'В трудной ситуации я могу сохранять хладнокровие.', 'In tough situations I can stay calm and unemotional.'],
  ['JP', 'J', 'Қашан бітуі керегі анық айтылған тапсырма маған ыңғайлы.', 'Мне удобны задания с чётким сроком.', 'I’m comfortable with tasks that have clear deadlines.'],
];

const SCALE = [
  { v: 1, label: L('Мүлде маған ұқсамайды', 'Совсем не про меня', 'Not me at all') },
  { v: 2, label: L('Көбіне маған ұқсамайды', 'Скорее не про меня', 'Mostly unlike me') },
  { v: 3, label: L('Кейде солаймын', 'Иногда про меня', 'Sometimes like me') },
  { v: 4, label: L('Көбіне солаймын', 'Скорее про меня', 'Mostly like me') },
  { v: 5, label: L('Дәл мен', 'Точно про меня', 'That’s me') },
];

const LEVELS = [
  ['🧭', '🌅', L('Компасты баптау', 'Настройка компаса', 'Tuning the compass')],
  ['🏕️', '🔥', L('Дала жолы', 'Степная тропа', 'Steppe trail')],
  ['⛰️', '🦅', L('Таулы асу', 'Горный перевал', 'Mountain pass')],
  ['🌊', '💧', L('Өзен өткелі', 'Речная переправа', 'River crossing')],
  ['🌌', '⭐', L('Жұлдызды түн', 'Звёздная ночь', 'Starry night')],
];
const CHEERS = [
  L('Компас бағытты сезе бастады!', 'Компас начал чувствовать направление!', 'The compass is finding its way!'),
  L('Жартысына жеттің, тамаша!', 'Ты на полпути, отлично!', 'Halfway there, great!'),
  L('Кейіпкерің біртіндеп көрініп келеді…', 'Твой персонаж начинает проявляться…', 'Your character is starting to appear…'),
  L('Тағы бір асу — нәтиже жақын!', 'Ещё один рывок — результат близко!', 'One more push — the result is close!'),
  L('Компас бағытты тапты!', 'Компас нашёл направление!', 'The compass has found its direction!'),
];

// steppe journey: a traveller walks from the first hill to the yurt as answers are given
function steppe(i, total) {
  const x = 30 + (i / total) * 540;
  return `<svg viewBox="0 0 620 90" width="100%" height="80" aria-hidden="true">
    <circle cx="560" cy="22" r="13" fill="#f4c765" opacity=".85"/>
    <path d="M0 70 Q80 40 160 62 T330 58 T480 52 T620 60 V90 H0Z" fill="#9b7ad8" opacity=".25"/>
    <path d="M0 78 Q120 60 240 74 T470 70 T620 72 V90 H0Z" fill="#2fa77a" opacity=".3"/>
    <path d="M30 76 L570 70" stroke="#6f5bd3" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <path d="M30 76 L${x} ${76 - (x - 30) / 90}" stroke="#f0a12e" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(572 50)"><path d="M-16 20c2-12 30-12 32 0z M-16 20h32" fill="#fff" stroke="#6f5bd3" stroke-width="2"/><path d="M-3 20v-7h6v7" fill="#f4c765"/></g>
    <g transform="translate(${x} ${70 - (x - 30) / 90})"><circle r="9" fill="#f0a12e" stroke="#fff" stroke-width="3"/><circle class="q-now" r="15" fill="none" stroke="#f0a12e" stroke-opacity=".5" stroke-width="2"/></g></svg>`;
}

export const TYPES16 = {
  key: 'types16',
  theme: 'compass',
  guideArt: art('compass', { shape: 'circle', c1: '#9b7ad8', c2: '#3b2a6b', size: 110, ring: true }),
  progressArt: steppe,
  title: L('16 тұлға типі', '16 типов личности', '16 personality types'),
  intro: L(
    'Сен — дала жолаушысысың, ал қолыңда сиқырлы компас бар. Әр тұжырымға қаншалықты келісетініңді белгіле — компас сенің мінезіңді көрсетіп, далалық 16 кейіпкердің қайсысына ұқсайтыныңды табады. Ойланбай, алғашқы сезімің бойынша жауап бер. 60 тұжырым, шамамен 10 минут.',
    'Ты — путник в степи с волшебным компасом. Отмечай, насколько каждое утверждение про тебя — компас прочитает твой характер и покажет, на кого из 16 степных героев ты похож. Отвечай по первому ощущению. 60 утверждений, около 10 минут.',
    'You are a traveller in the steppe with a magic compass. Mark how much you agree with each statement — the compass will read your character and show which of 16 steppe heroes you resemble. Go with your first feeling. 60 statements, about 10 minutes.'),
  levels: [0, 1, 2].map((li) => ({
    id: 'l' + li, icon: icon(['compass', 'mountain', 'moon'][li], 22), badge: art(['compass', 'mountain', 'star'][li], { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 72 }), title: [LEVELS[0][2], LEVELS[2][2], LEVELS[4][2]][li], cheer: [CHEERS[1], CHEERS[3], CHEERS[4]][li],
    q: ITEMS.slice(li * 20, li * 20 + 20).map((it, k) => ({
      id: 'q' + (li * 20 + k), type: 'likert', required: true, options: SCALE,
      text: L(it[2], it[3], it[4]), axis: it[0], pole: it[1],
    })),
  })),
  score(answers) {
    const sums = { EI: 0, SN: 0, TF: 0, JP: 0 }, max = { EI: 0, SN: 0, TF: 0, JP: 0 };
    ITEMS.forEach((it, idx) => {
      const v = answers['q' + idx];
      if (v == null) return;
      const first = it[0][0];               // E, S, T, J
      const sign = it[1] === first ? 1 : -1;
      sums[it[0]] += sign * (v - 3);
      max[it[0]] += 2;
    });
    const pct = {}; let code = '';
    for (const ax of ['EI', 'SN', 'TF', 'JP']) {
      const p = max[ax] ? Math.round(50 + (sums[ax] / max[ax]) * 50) : 50; // % toward first letter
      pct[ax] = p;
      code += p >= 50 ? ax[0] : ax[1];
    }
    return { code, pct };
  },
};

// ---------- type portraits ----------
export const AXES = {
  EI: [L('Экстраверсия', 'Экстраверсия', 'Extraversion'), L('Интроверсия', 'Интроверсия', 'Introversion'), L('Энергия қайдан келеді', 'Откуда берётся энергия', 'Where energy comes from')],
  SN: [L('Сенсорика', 'Сенсорика', 'Sensing'), L('Интуиция', 'Интуиция', 'Intuition'), L('Ақпаратты қалай қабылдайсың', 'Как воспринимаешь информацию', 'How you take in information')],
  TF: [L('Логика', 'Логика', 'Thinking'), L('Сезім', 'Чувства', 'Feeling'), L('Шешімді қалай қабылдайсың', 'Как принимаешь решения', 'How you decide')],
  JP: [L('Жоспар', 'Планирование', 'Judging'), L('Икемділік', 'Гибкость', 'Perceiving'), L('Өмір салтың', 'Образ жизни', 'Your lifestyle')],
};

const T = (emoji, name, tag, about, strengths, growth, careers) => ({ emoji, name, tag, about, strengths, growth, careers });
export const PORTRAITS = {
  INTJ: T('🦅', L('Бүркіт', 'Беркут', 'Golden Eagle'), L('Стратег-жоспаршы', 'Стратег-планировщик', 'Strategic planner'),
    L('Бүркіт биіктен бүкіл даланы көреді. Сен де алысқа қарап, күрделі мәселенің шешімін іштей жоспарлайсың. Тәуелсізсің, білімге құмарсың, бастаған ісіңді жүйелі түрде аяғына жеткізесің.', 'Беркут видит всю степь с высоты. Ты тоже смотришь далеко вперёд и продумываешь решение сложной задачи. Ты независим, жаждешь знаний и доводишь начатое до конца системно.', 'An eagle sees the whole steppe from above. You also look far ahead and plan solutions to complex problems. You are independent, hungry for knowledge and finish what you start systematically.'),
    [L('Ұзақ мерзімді жоспар құру', 'Долгосрочное планирование', 'Long-term planning'), L('Терең талдау', 'Глубокий анализ', 'Deep analysis'), L('Өз бетімен үйрену', 'Самообучение', 'Self-learning'), L('Шешімділік', 'Решительность', 'Decisiveness')],
    [L('Басқалардың сезімін ескеру', 'Учитывать чувства других', 'Considering others’ feelings'), L('Командамен бөлісу', 'Делиться с командой', 'Sharing with a team'), L('Кемелдікке тым жабысып қалмау', 'Не застревать на идеальности', 'Letting go of perfectionism')],
    L('Бағдарламашы, деректер талдаушысы, инженер, ғалым-зерттеуші, сәулетші, қаржы талдаушысы, жүйелік архитектор, стратегиялық менеджер', 'Программист, аналитик данных, инженер, учёный-исследователь, архитектор, финансовый аналитик, системный архитектор, стратегический менеджер', 'Software developer, data analyst, engineer, research scientist, architect, financial analyst, systems architect, strategy manager')),
  INTP: T('🦉', L('Үкі', 'Сова', 'Owl'), L('Ойшыл-зерттеуші', 'Мыслитель-исследователь', 'Thinker-explorer'),
    L('Үкі түнде бәрі ұйықтағанда ойланады. Сен де «неге?» және «қалай жұмыс істейді?» деген сұрақтарға жауап іздейсің. Идеялар мен теориялар әлемінде еркін жүзесің, логикалық қайшылықты бірден байқайсың.', 'Сова размышляет, пока все спят. Ты тоже ищешь ответы на вопросы «почему?» и «как это устроено?». Ты свободно плаваешь в мире идей и теорий и сразу замечаешь логические противоречия.', 'The owl thinks while everyone sleeps. You too look for answers to “why?” and “how does it work?”. You move freely among ideas and theories and spot logical contradictions instantly.'),
    [L('Логикалық ойлау', 'Логическое мышление', 'Logical thinking'), L('Қызығушылық', 'Любознательность', 'Curiosity'), L('Түпнұсқа идеялар', 'Оригинальные идеи', 'Original ideas'), L('Күрделі жүйені түсіну', 'Понимание сложных систем', 'Understanding complex systems')],
    [L('Бастаған істі аяқтау', 'Доводить дело до конца', 'Finishing what you start'), L('Мерзімді сақтау', 'Соблюдать сроки', 'Meeting deadlines'), L('Ойыңды қарапайым түсіндіру', 'Объяснять мысли просто', 'Explaining ideas simply')],
    L('Бағдарламашы, математик, физик, ғылыми қызметкер, ойын әзірлеушісі, киберқауіпсіздік маманы, философ, экономист-талдаушы', 'Программист, математик, физик, научный сотрудник, разработчик игр, специалист по кибербезопасности, философ, экономист-аналитик', 'Programmer, mathematician, physicist, researcher, game developer, cybersecurity specialist, philosopher, economic analyst')),
  ENTJ: T('🐆', L('Барыс', 'Ирбис', 'Snow Leopard'), L('Батыл көшбасшы', 'Смелый лидер', 'Bold leader'),
    L('Барыс — таудың қожасы, күшті әрі сенімді. Сен де мақсат қойып, адамдарды соған жетелейсің. Ұйымдастыру, шешім қабылдау, жауапкершілік алу саған табиғи нәрсе.', 'Ирбис — хозяин гор, сильный и уверенный. Ты тоже ставишь цели и ведёшь к ним людей. Организовывать, решать и брать ответственность для тебя естественно.', 'The snow leopard rules the mountains — strong and confident. You set goals and lead people toward them. Organising, deciding and taking responsibility come naturally to you.'),
    [L('Көшбасшылық', 'Лидерство', 'Leadership'), L('Мақсаттылық', 'Целеустремлённость', 'Drive'), L('Ұйымдастыру', 'Организаторство', 'Organising'), L('Сенімді сөйлеу', 'Уверенная речь', 'Confident speaking')],
    [L('Тыңдауды үйрену', 'Учиться слушать', 'Learning to listen'), L('Шыдамдылық', 'Терпение', 'Patience'), L('Басқалардың қарқынын ескеру', 'Учитывать темп других', 'Respecting others’ pace')],
    L('Менеджер, кәсіпкер, заңгер, жоба жетекшісі, мемлекеттік қызметкер, бизнес-талдаушы, қаржы директоры, инженер-ұйымдастырушы', 'Менеджер, предприниматель, юрист, руководитель проектов, госслужащий, бизнес-аналитик, финансовый директор, инженер-организатор', 'Manager, entrepreneur, lawyer, project lead, civil servant, business analyst, finance director, engineering manager')),
  ENTP: T('🦊', L('Түлкі', 'Лиса', 'Fox'), L('Тапқыр өнертапқыш', 'Находчивый изобретатель', 'Resourceful inventor'),
    L('Түлкі қай жағдайдан да шығар жол табады. Сен де жаңа идеяларға толысың, пікірталасты ұнатасың, ескі тәсілді жаңаша қарастырасың. Сенімен ешқашан жалықпайды.', 'Лиса найдёт выход из любой ситуации. Ты тоже полон новых идей, любишь дискуссии и смотришь на старое по-новому. С тобой никогда не скучно.', 'A fox finds a way out of any situation. You are full of fresh ideas, enjoy debate and see old things in new ways. Nobody is ever bored around you.'),
    [L('Креативтілік', 'Креативность', 'Creativity'), L('Тапқырлық', 'Находчивость', 'Resourcefulness'), L('Пікірталас', 'Умение спорить', 'Debating'), L('Тез үйрену', 'Быстрое обучение', 'Learning fast')],
    [L('Бір іске назар тоқтату', 'Сосредоточиться на одном', 'Focusing on one thing'), L('Рутинаға шыдау', 'Терпеть рутину', 'Tolerating routine'), L('Уәдені орындау', 'Выполнять обещания', 'Keeping promises')],
    L('Кәсіпкер, маркетолог, журналист, өнім менеджері, заңгер, стартап негізін қалаушы, жарнама маманы, UX-дизайнер', 'Предприниматель, маркетолог, журналист, продакт-менеджер, юрист, основатель стартапа, специалист по рекламе, UX-дизайнер', 'Entrepreneur, marketer, journalist, product manager, lawyer, startup founder, advertising specialist, UX designer')),
  INFJ: T('🦢', L('Аққу', 'Лебедь', 'Swan'), L('Терең көреген', 'Глубокий провидец', 'Insightful visionary'),
    L('Аққу — тазалық пен адалдықтың белгісі. Сен адамдарды іштей түсінесің, олардың ішкі әлемін сезесің. Әлемді жақсартуға шын ниетпен ұмтыласың, жоспарың мен құндылығың берік.', 'Лебедь — символ чистоты и верности. Ты глубоко понимаешь людей и чувствуешь их внутренний мир. Ты искренне стремишься сделать мир лучше, у тебя твёрдые ценности и планы.', 'The swan symbolises purity and loyalty. You understand people deeply and sense their inner world. You sincerely want to make the world better and hold firm values.'),
    [L('Эмпатия', 'Эмпатия', 'Empathy'), L('Көрегендік', 'Дальновидность', 'Foresight'), L('Жазу қабілеті', 'Умение писать', 'Writing'), L('Адалдық', 'Преданность', 'Loyalty')],
    [L('Өзіңе де көңіл бөлу', 'Заботиться и о себе', 'Caring for yourself too'), L('«Жоқ» деп айта білу', 'Умение сказать «нет»', 'Saying “no”'), L('Мінсіздікті талап етпеу', 'Не требовать идеала', 'Not demanding perfection')],
    L('Психолог, мұғалім, жазушы, дәрігер, әлеуметтік қызметкер, HR-маман, дизайнер, ғылыми зерттеуші', 'Психолог, учитель, писатель, врач, социальный работник, HR-специалист, дизайнер, научный исследователь', 'Psychologist, teacher, writer, doctor, social worker, HR specialist, designer, researcher')),
  INFP: T('🦌', L('Бұғы', 'Олень', 'Deer'), L('Нәзік арманшыл', 'Чуткий мечтатель', 'Gentle dreamer'),
    L('Бұғы ормандағы ең нәзік әрі сұлу жан. Сенің ішкі әлемің бай, қиялың ұшқыр, құндылықтарың терең. Шынайылық пен мағына сен үшін ақшадан да маңызды.', 'Олень — самое нежное и красивое существо леса. У тебя богатый внутренний мир, яркое воображение и глубокие ценности. Искренность и смысл для тебя важнее денег.', 'The deer is the gentlest, most graceful being in the forest. Your inner world is rich, your imagination vivid and your values deep. Authenticity and meaning matter more to you than money.'),
    [L('Қиял', 'Воображение', 'Imagination'), L('Шынайылық', 'Искренность', 'Authenticity'), L('Шығармашылық', 'Творчество', 'Creativity'), L('Басқаны түсіну', 'Понимание других', 'Understanding others')],
    [L('Армандарды жоспарға айналдыру', 'Превращать мечты в план', 'Turning dreams into plans'), L('Сынды жеңіл қабылдау', 'Спокойнее принимать критику', 'Taking criticism lightly'), L('Тәртіп', 'Дисциплина', 'Discipline')],
    L('Жазушы, дизайнер, психолог, аудармашы, суретші, музыкант, кітапханашы, әлеуметтік жоба үйлестірушісі', 'Писатель, дизайнер, психолог, переводчик, художник, музыкант, библиотекарь, координатор социальных проектов', 'Writer, designer, psychologist, translator, artist, musician, librarian, social project coordinator')),
  ENFJ: T('🐎', L('Тұлпар', 'Тулпар', 'Tulpar'), L('Шабыт беруші', 'Вдохновитель', 'Inspirer'),
    L('Тұлпар — қанатты арғымақ, басқаларды алға сүйрейді. Сен адамдарды біріктіріп, олардың ең жақсы қасиетін ашуға көмектесесің. Сөзің жүрекке жетеді, топ сенің жаныңда өседі.', 'Тулпар — крылатый конь, ведущий других вперёд. Ты объединяешь людей и помогаешь раскрыть их лучшие качества. Твои слова доходят до сердца, команда рядом с тобой растёт.', 'Tulpar is the winged horse that carries others forward. You unite people and help them bring out their best. Your words reach hearts and teams grow around you.'),
    [L('Шабыттандыру', 'Вдохновлять', 'Inspiring'), L('Команданы біріктіру', 'Сплачивать команду', 'Uniting teams'), L('Шешендік', 'Ораторство', 'Public speaking'), L('Қамқорлық', 'Забота', 'Care')],
    [L('Өз қажетіңді ұмытпау', 'Не забывать о своих нуждах', 'Remembering your own needs'), L('Бәріне жақпауға үйрену', 'Не стараться угодить всем', 'Not pleasing everyone'), L('Сынды қабылдау', 'Принимать критику', 'Accepting criticism')],
    L('Мұғалім, психолог, HR-менеджер, коуч, журналист, тренер, ұйым жетекшісі, қоғаммен байланыс маманы', 'Учитель, психолог, HR-менеджер, коуч, журналист, тренер, руководитель организации, специалист по связям с общественностью', 'Teacher, psychologist, HR manager, coach, journalist, trainer, organisation leader, PR specialist')),
  ENFP: T('🐦', L('Қарлығаш', 'Ласточка', 'Swallow'), L('Шабытты еркін құс', 'Вдохновлённая свободная птица', 'Free-spirited enthusiast'),
    L('Қарлығаш көктемнің хабаршысы — жарқын әрі еркін. Сен жаңа адамдар мен идеяларға қуанасың, айналаңа энергия сыйлайсың. Мүмкіндікті бәрінен бұрын көресің.', 'Ласточка — вестница весны, яркая и свободная. Ты радуешься новым людям и идеям и заряжаешь всех энергией. Ты раньше всех видишь возможности.', 'The swallow heralds spring — bright and free. You delight in new people and ideas and energise everyone around you. You see possibilities before anyone else.'),
    [L('Энергия', 'Энергичность', 'Energy'), L('Қиял мен идея', 'Воображение и идеи', 'Imagination and ideas'), L('Адамдармен байланыс', 'Общение', 'Connecting with people'), L('Икемділік', 'Гибкость', 'Flexibility')],
    [L('Істі аяғына жеткізу', 'Доводить до конца', 'Following through'), L('Уақытты жоспарлау', 'Планировать время', 'Time planning'), L('Бір бағытта тұрақтау', 'Держаться одного курса', 'Staying on course')],
    L('Журналист, маркетолог, актер, блогер, педагог, дизайнер, туризм маманы, ивент-менеджер', 'Журналист, маркетолог, актёр, блогер, педагог, дизайнер, специалист по туризму, ивент-менеджер', 'Journalist, marketer, actor, blogger, educator, designer, tourism specialist, event manager')),
  ISTJ: T('🐫', L('Түйе', 'Верблюд', 'Camel'), L('Сенімді тірек', 'Надёжная опора', 'Reliable pillar'),
    L('Түйе ең ұзақ жолда да жүгін жеткізеді. Сен жауапкершілігі мол, тиянақты, уәдесінде тұратын адамсың. Ереже мен тәртіпті құрметтейсің, саған сенуге болады.', 'Верблюд донесёт груз даже по самому долгому пути. Ты ответственный, аккуратный и держишь слово. Ты уважаешь правила и порядок, на тебя можно положиться.', 'A camel delivers its load on the longest road. You are responsible, thorough and keep your word. You respect rules and order — people can count on you.'),
    [L('Жауапкершілік', 'Ответственность', 'Responsibility'), L('Ұқыптылық', 'Аккуратность', 'Precision'), L('Табандылық', 'Упорство', 'Persistence'), L('Тәртіп', 'Дисциплина', 'Discipline')],
    [L('Өзгерістерге ашық болу', 'Открытость переменам', 'Openness to change'), L('Сезімді білдіру', 'Выражать чувства', 'Expressing feelings'), L('Жаңа тәсілді сынау', 'Пробовать новое', 'Trying new methods')],
    L('Бухгалтер, аудитор, инженер, заңгер, әскери/құқық қорғау маманы, логист, банк қызметкері, мемлекеттік қызметкер', 'Бухгалтер, аудитор, инженер, юрист, военный/силовые структуры, логист, банковский работник, госслужащий', 'Accountant, auditor, engineer, lawyer, military/law enforcement, logistician, banker, civil servant')),
  ISFJ: T('🐻', L('Аю', 'Медведь', 'Bear'), L('Қамқор қорғаушы', 'Заботливый защитник', 'Caring protector'),
    L('Аю өз ұясын қорғап, жақындарына қамқор болады. Сен де мейірімді, сабырлы, басқаларға үнсіз көмектесетін адамсың. Отбасы, достар және дәстүр сен үшін маңызды.', 'Медведь защищает свой дом и заботится о близких. Ты добрый, спокойный и тихо помогаешь другим. Семья, друзья и традиции для тебя важны.', 'A bear guards its home and cares for its own. You are kind, calm and help others quietly. Family, friends and traditions matter to you.'),
    [L('Қамқорлық', 'Забота', 'Care'), L('Сенімділік', 'Надёжность', 'Reliability'), L('Шыдамдылық', 'Терпение', 'Patience'), L('Бөлшекке мұқияттық', 'Внимание к деталям', 'Attention to detail')],
    [L('Өз пікіріңді айту', 'Высказывать своё мнение', 'Speaking up'), L('Тым көп жүк алмау', 'Не брать на себя слишком много', 'Not overloading yourself'), L('Өзгерістен қорықпау', 'Не бояться перемен', 'Not fearing change')],
    L('Мейірбике, дәрігер, мұғалім, әлеуметтік қызметкер, фармацевт, бастауыш сынып мұғалімі, кітапханашы, әкімші', 'Медсестра, врач, учитель, социальный работник, фармацевт, учитель начальных классов, библиотекарь, администратор', 'Nurse, doctor, teacher, social worker, pharmacist, primary teacher, librarian, administrator')),
  ESTJ: T('🐺', L('Бөрі', 'Волк', 'Wolf'), L('Тәртіпті ұйымдастырушы', 'Организатор порядка', 'Orderly organiser'),
    L('Бөрі үйірін нақты ережемен басқарады. Сен де жоспар құрып, жұмысты ұйымдастырып, нәтижеге жеткізесің. Ашық, шешімді, сөзі мен ісі бір адамсың.', 'Волк ведёт стаю по чётким правилам. Ты тоже составляешь план, организуешь работу и добиваешься результата. Ты прямой, решительный, твои слова не расходятся с делом.', 'The wolf leads its pack by clear rules. You plan, organise work and deliver results. You are direct, decisive, and your words match your actions.'),
    [L('Ұйымдастыру', 'Организация', 'Organising'), L('Шешімділік', 'Решительность', 'Decisiveness'), L('Тиімділік', 'Эффективность', 'Efficiency'), L('Әділдік', 'Справедливость', 'Fairness')],
    [L('Икемділік', 'Гибкость', 'Flexibility'), L('Басқа пікірді тыңдау', 'Слушать другое мнение', 'Hearing other views'), L('Сезімге көңіл бөлу', 'Внимание к чувствам', 'Attending to feelings')],
    L('Менеджер, мемлекеттік қызметкер, әскери офицер, заңгер, қаржы маманы, жоба менеджері, өндіріс басшысы, аудитор', 'Менеджер, госслужащий, военный офицер, юрист, финансист, проектный менеджер, руководитель производства, аудитор', 'Manager, civil servant, military officer, lawyer, finance specialist, project manager, production head, auditor')),
  ESFJ: T('🐕', L('Төбет', 'Тобет', 'Tobet dog'), L('Мейірімді жанашыр', 'Добрый помощник', 'Warm helper'),
    L('Қазақтың төбеті — адал дос әрі үйдің қорғаны. Сен адамдарға жылулық сыйлап, бәрінің жайлы болуын қадағалайсың. Ұжымда татулық сақтау — сенің ерекше қабілетің.', 'Казахский тобет — верный друг и защитник дома. Ты даришь людям тепло и следишь, чтобы всем было хорошо. Сохранять мир в коллективе — твой особый дар.', 'The Kazakh tobet is a loyal friend and guardian of the home. You give people warmth and make sure everyone is comfortable. Keeping harmony in a group is your special gift.'),
    [L('Жанашырлық', 'Отзывчивость', 'Kindness'), L('Командада жұмыс', 'Работа в команде', 'Teamwork'), L('Ұйымдастыру', 'Организация', 'Organising'), L('Адалдық', 'Верность', 'Loyalty')],
    [L('Сынды жеке қабылдамау', 'Не принимать критику лично', 'Not taking criticism personally'), L('Өз қалауыңды айту', 'Говорить о своих желаниях', 'Voicing your own wishes'), L('Жаңа идеяға ашықтық', 'Открытость новому', 'Openness to new ideas')],
    L('Мұғалім, мейірбике, дәрігер, HR-маман, қонақүй менеджері, әлеуметтік қызметкер, тәрбиеші, клиенттермен жұмыс менеджері', 'Учитель, медсестра, врач, HR-специалист, менеджер гостиницы, социальный работник, воспитатель, менеджер по работе с клиентами', 'Teacher, nurse, doctor, HR specialist, hotel manager, social worker, educator, client manager')),
  ISTP: T('🐈', L('Сілеусін', 'Рысь', 'Lynx'), L('Шебер шешуші', 'Мастер на все руки', 'Skilled problem-solver'),
    L('Сілеусін тыныш, бірақ әр қимылы дәл. Сен заттардың қалай жұмыс істейтінін қолмен ұстап түсінесің, қиын жағдайда сабырлы әрекет етесің. Нақты мәселені жылдам шешесің.', 'Рысь тиха, но каждое её движение точно. Ты понимаешь, как устроены вещи, через практику и сохраняешь спокойствие в трудной ситуации. Ты быстро решаешь конкретные задачи.', 'The lynx is quiet but precise. You understand how things work by getting hands-on and stay calm under pressure. You solve concrete problems fast.'),
    [L('Практикалық шеберлік', 'Практические навыки', 'Practical skills'), L('Салқынқандылық', 'Хладнокровие', 'Composure'), L('Техниканы түсіну', 'Понимание техники', 'Tech sense'), L('Тәуелсіздік', 'Независимость', 'Independence')],
    [L('Ұзақ жоспар құру', 'Долгосрочное планирование', 'Long-term planning'), L('Сезімді бөлісу', 'Делиться чувствами', 'Sharing feelings'), L('Тұрақтылық', 'Постоянство', 'Consistency')],
    L('Инженер-механик, автомеханик, ұшқыш, электрик, IT-жүйе әкімшісі, құтқарушы, хирург, робототехник', 'Инженер-механик, автомеханик, пилот, электрик, системный администратор, спасатель, хирург, робототехник', 'Mechanical engineer, car mechanic, pilot, electrician, IT systems admin, rescuer, surgeon, robotics engineer')),
  ISFP: T('🎨', L('Қарақұйрық', 'Джейран', 'Gazelle'), L('Нәзік суретші', 'Тонкий художник', 'Gentle artist'),
    L('Қарақұйрық даланың сұлулығы — жеңіл әрі нәзік. Сен әсемдікті сезінесің, өз ойыңды сурет, музыка не қолөнер арқылы жеткізесің. Бүгінгі сәтті бағалап, тыныш та мейірімді өмір сүресің.', 'Джейран — красота степи, лёгкая и изящная. Ты чувствуешь прекрасное и выражаешь себя через рисунок, музыку или ремесло. Ты ценишь настоящий момент и живёшь спокойно и по-доброму.', 'The gazelle is the beauty of the steppe — light and graceful. You sense beauty and express yourself through art, music or crafts. You value the present and live calmly and kindly.'),
    [L('Эстетикалық талғам', 'Эстетический вкус', 'Aesthetic taste'), L('Мейірім', 'Доброта', 'Kindness'), L('Қолөнер', 'Мастерство рук', 'Craftsmanship'), L('Бейімделу', 'Адаптивность', 'Adaptability')],
    [L('Болашақты жоспарлау', 'Планировать будущее', 'Planning ahead'), L('Өзіңді таныстыру', 'Заявлять о себе', 'Promoting yourself'), L('Қақтығыстан қашпау', 'Не избегать конфликтов', 'Facing conflict')],
    L('Дизайнер, суретші, фотограф, аспаз, ветеринар, музыкант, сән дизайнері, флорист', 'Дизайнер, художник, фотограф, повар, ветеринар, музыкант, дизайнер одежды, флорист', 'Designer, artist, photographer, chef, veterinarian, musician, fashion designer, florist')),
  ESTP: T('⚡', L('Сұңқар', 'Сокол', 'Falcon'), L('Жылдам әрекетшіл', 'Быстрый деятель', 'Quick doer'),
    L('Сұңқар бір сәтте шешім қабылдап, нысанаға дөп түседі. Сен де әрекетті ұнатасың, тәуекелден қорықпайсың, жағдайды тез бағалап, бірден іске кірісесің.', 'Сокол мгновенно принимает решение и бьёт точно в цель. Ты тоже любишь действовать, не боишься риска, быстро оцениваешь ситуацию и сразу берёшься за дело.', 'The falcon decides in a flash and hits the target. You love action, aren’t afraid of risk, size up situations quickly and get straight to work.'),
    [L('Батылдық', 'Смелость', 'Courage'), L('Жылдамдық', 'Скорость', 'Speed'), L('Келіссөз жүргізу', 'Переговоры', 'Negotiating'), L('Практикалық ақыл', 'Практичный ум', 'Practical mind')],
    [L('Салдарын ойлау', 'Думать о последствиях', 'Thinking of consequences'), L('Шыдамдылық', 'Терпение', 'Patience'), L('Ұзақ оқуға төзу', 'Выдерживать долгую учёбу', 'Sticking with long study')],
    L('Кәсіпкер, сатушы-менеджер, спорт жаттықтырушысы, полиция/құтқарушы, журналист, туризм маманы, брокер, құрылыс прорабы', 'Предприниматель, менеджер по продажам, спортивный тренер, полиция/спасатель, журналист, специалист по туризму, брокер, прораб', 'Entrepreneur, sales manager, sports coach, police/rescuer, journalist, tourism specialist, broker, site foreman')),
  ESFP: T('🦜', L('Тотықұс', 'Попугай', 'Parrot'), L('Жарқын әртіс', 'Яркий артист', 'Bright performer'),
    L('Тотықұс — түсті әрі көңілді, қайда барса да назар аударады. Сен өмірді сүйесің, айналаңа қуаныш сыйлайсың, адамдармен оңай араласасың. Сахна мен қозғалыс — сенің әлемің.', 'Попугай — яркий и весёлый, везде привлекает внимание. Ты любишь жизнь, даришь радость и легко общаешься с людьми. Сцена и движение — твой мир.', 'The parrot is colourful and cheerful and draws attention everywhere. You love life, spread joy and connect with people easily. The stage and movement are your world.'),
    [L('Көңілділік', 'Жизнерадостность', 'Cheerfulness'), L('Әртістік', 'Артистичность', 'Showmanship'), L('Қарым-қатынас', 'Общительность', 'Sociability'), L('Практикалық көмек', 'Практическая помощь', 'Practical help')],
    [L('Болашақты жоспарлау', 'Планировать будущее', 'Planning ahead'), L('Ақшаны басқару', 'Управлять деньгами', 'Managing money'), L('Ұзақ мерзімді мақсат', 'Долгосрочные цели', 'Long-term goals')],
    L('Актер, ивент-менеджер, тур-гид, спорт жаттықтырушысы, әнші, блогер, тәрбиеші, сату маманы', 'Актёр, ивент-менеджер, гид, спортивный тренер, певец, блогер, воспитатель, специалист по продажам', 'Actor, event manager, tour guide, sports coach, singer, blogger, educator, sales specialist')),
};
