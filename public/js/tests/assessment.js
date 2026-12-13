// Original BAĞYT self-report items. Results reflect the answers given in this session.
import { art } from '../art.js?v=25';
import { L, pctOf, stages } from '../profile.js?v=27';

const scale = [
  L('Мүлде сай келмейді', 'Совсем не про меня', 'Not like me at all'),
  L('Көбіне сай келмейді', 'Скорее не про меня', 'Mostly unlike me'),
  L('Кейде сай келеді', 'Иногда про меня', 'Sometimes like me'),
  L('Көбіне сай келеді', 'Скорее про меня', 'Mostly like me'),
  L('Толық сай келеді', 'Точно про меня', 'Very much like me'),
];

const responseArt = {
  egogram: ['cloud', 'moon', 'compass', 'sun', 'star'],
  motivation: ['moon', 'spark', 'bulb', 'flame', 'sun'],
  values: ['cloud', 'compass', 'leaf', 'heart', 'diamond'],
  work_prefs: ['moon', 'map', 'compass', 'briefcase', 'flag'],
  abilities: ['book', 'puzzle', 'tools', 'bolt', 'medal'],
};
const responseColors = [
  ['#8296b3', '#425573'], ['#7a80b8', '#484c86'], ['#589cb3', '#285b7b'],
  ['#3f9b94', '#225b61'], ['#f1bc51', '#956319'],
];

const stageTitles = [
  L('Бастау', 'Старт', 'Start'),
  L('Жол ортасы', 'Середина пути', 'Midpoint'),
  L('Мәреге жақын', 'Финиш', 'Final stretch'),
];

const note = L(
  'Ұпайлар өз жауаптарыңды жинақтайды. Нәтижені нақты жағдайлармен салыстырып көр.',
  'Баллы обобщают твои ответы. Сопоставь результат с конкретными ситуациями из жизни.',
  'Scores summarize your own answers. Compare them with specific situations from your life.',
);

const levels = {
  high: L('Осы бағыттағы тұжырымдар саған жиі сәйкес келді.', 'Утверждения по этой шкале часто совпадали с твоим опытом.', 'Statements on this scale often matched your experience.'),
  mid: L('Осы бағыттағы жауаптарың жағдайға қарай өзгерді.', 'Твои ответы по этой шкале зависели от ситуации.', 'Your answers on this scale varied across situations.'),
  low: L('Осы бағыттағы тұжырымдар саған сирек сәйкес келді.', 'Утверждения по этой шкале редко совпадали с твоим опытом.', 'Statements on this scale rarely matched your experience.'),
};

function makeAssessment(key, theme, style, title, intro, dimensions) {
  const ids = dimensions.map((_, index) => String(index));
  const options = scale.map((label, index) => {
    const [c1, c2] = responseColors[index];
    return { v: index + 1, label, art: art(responseArt[key][index], { shape: 'hex', c1, c2, size: 48 }) };
  });
  const rowCount = Math.max(...dimensions.map(({ items }) => items.length));
  const questions = Array.from({ length: rowCount }, (_, row) => ids.flatMap((id) => {
    const item = dimensions[id].items[row];
    if (!item) return [];
    return [{ id: `${key}-${id}-${row}`, type: 'pics', required: true, text: L(...item), options }];
  })).flat();

  return {
    key, theme, title, intro,
    levels: stages(questions, stageTitles, [note, note, note], ['compass', 'map', 'star'], 'star'),
    score(answers) {
      const pct = Object.fromEntries(ids.map((id) => [
        id, pctOf(answers, questions.filter((question) => question.id.startsWith(`${key}-${id}-`)).map((question) => question.id), 1, 5),
      ]));
      return { pct, top: [...ids].sort((a, b) => pct[b] - pct[a]) };
    },
    profile: {
      style, order: ids, shape: 'circle', heroTitle: title, heroArt: 'compass',
      hint: L('Толығырақ білу үшін көрсеткішті таңда.', 'Нажми на показатель, чтобы узнать больше.', 'Select a scale to read more.'),
      types: Object.fromEntries(ids.map((id) => {
        const item = dimensions[id];
        return [id, { ...item, lv: levels, plus: [item.about], grow: [item.tryIt] }];
      })),
      note, pdfIntro: intro, quote: [note, L('BAĞYT', 'BAĞYT', 'BAĞYT')],
      portrait(result) {
        const first = dimensions[result.top[0]];
        return [first.name, first.about, first.tryIt, note];
      },
    },
  };
}

const part = (name, about, tryIt, glyph, color, items) => ({
  name: L(...name), about: L(...about), tryIt: L(...tryIt), glyph, color, items,
});

const ego = [
  part(['Талап қоятын Ата-ана', 'Требовательный Родитель', 'Structuring Parent'],
    ['Ортақ тәртіп пен жауапкершілікке мән беру.', 'Внимание к правилам и ответственности.', 'Paying attention to rules and responsibility.'],
    ['Топтық жұмыста ережені ұсынғанда оның не үшін керегін түсіндір.', 'Предложив правило в группе, объясни, зачем оно нужно.', 'When proposing a group rule, explain why it matters.'], 'shield', '#6463b0', [
      ['Ортақ ереже бұзылса, соны байқаймын.', 'Замечаю, когда нарушают общее правило.', 'I notice when a shared rule is broken.'],
      ['Уәде орындалмаса, бұл туралы ашық айтамын.', 'Открыто говорю, если обещание не выполнено.', 'I say so openly when a promise is broken.'],
      ['Топпен жұмыс бастағанда ортақ тәртіпті келісіп алуды ұсынамын.', 'Перед групповой работой предлагаю договориться о правилах.', 'I suggest agreeing on rules before group work.'],
      ['Өз міндетімнің уақытында орындалуын қадағалаймын.', 'Слежу, чтобы выполнить свою задачу вовремя.', 'I make sure my part is done on time.'],
      ['Қауіп байқасам, басқаларға ескерту жасаймын.', 'Предупреждаю других, если замечаю риск.', 'I warn others if I notice a risk.'],
      ['Алдын ала қойылған талаптарға сай жұмыс істегенді ұнатамын.', 'Мне удобно работать по заранее оговорённым требованиям.', 'I like working to requirements agreed up front.'],
      ['Жұмыстың сапасы төмен болса, нені түзету керегін айтамын.', 'Если работа слабая, говорю, что нужно исправить.', 'If work falls short, I say what needs fixing.'],
      ['Жұмысқа кіріспес бұрын міндеттерді бөліскенді қолдаймын.', 'Поддерживаю распределение обязанностей до начала работы.', 'I support assigning responsibilities before work starts.'],
      ['Кезек сақталмағанын көрсем, келісімді еске саламын.', 'Напоминаю о договорённости, если кто-то нарушает очередь.', 'I mention the agreement when someone jumps the queue.'],
      ['Жоба аяқталғанда талаптардың бәрін тексеремін.', 'В конце проекта сверяюсь со всеми требованиями.', 'I check all requirements when a project ends.'],
    ]),
  part(['Қамқор Ата-ана', 'Заботливый Родитель', 'Nurturing Parent'],
    ['Өзіңе және өзгелерге қолдау көрсету.', 'Поддержка себя и других.', 'Offering support to yourself and others.'],
    ['Көмек ұсынар алдында адамға нақты не керегін сұра.', 'Перед тем как помочь, спроси, какая помощь нужна.', 'Ask what would help before offering support.'], 'heart', '#287b7f', [
      ['Қиналып отырған адамнан көмек керек пе деп сұраймын.', 'Спрашиваю, нужна ли помощь тому, кому трудно.', 'I ask people who are struggling if they need help.'],
      ['Досым сәтсіздікке ұшыраса, алдымен тыңдаймын.', 'Если друг потерпел неудачу, сначала выслушиваю.', 'When a friend has a setback, I listen first.'],
      ['Топқа жаңадан келген адамды әңгімеге қосамын.', 'Помогаю новому человеку включиться в разговор.', 'I help a newcomer join the conversation.'],
      ['Біреудің еңбегін байқасам, соны айтып қуантып қоямын.', 'Замечаю чужие старания и говорю об этом.', 'I tell others when I notice their effort.'],
      ['Біреу қателессе, қайта байқап көруге жігерлендіремін.', 'Если кто-то ошибся, подбадриваю попробовать снова.', 'I encourage someone who makes a mistake to try again.'],
      ['Қиын нәрсені түсіндіргенде адамға уақыт беремін.', 'Даю человеку время, когда объясняю сложное.', 'I give people time when explaining something difficult.'],
      ['Шаршасам, өзіме үзіліс алуға рұқсат беремін.', 'Когда устаю, разрешаю себе сделать перерыв.', 'I let myself take a break when I feel tired.'],
      ['Досым жетістікке жетсе, онымен бірге қуанамын.', 'Радуюсь вместе с другом его успеху.', 'I share in a friend’s success.'],
      ['Біреу өз ойын айтуға қысылса, оған сабырмен уақыт беремін.', 'Терпеливо жду, если человек стесняется высказаться.', 'I wait patiently when someone hesitates to speak.'],
      ['Біреу ренжісе, оған қалай қолдау көрсете алатынымды сұраймын.', 'Спрашиваю расстроенного человека, как его поддержать.', 'I ask someone who is upset what support they would like.'],
    ]),
  part(['Ересек', 'Взрослый', 'Adult'],
    ['Қолда бар ақпаратты қарап, шешім қабылдау.', 'Решения с опорой на имеющуюся информацию.', 'Making decisions using the information available.'],
    ['Бір шешімнің екі нұсқасын және әрқайсының салдарын жазып көр.', 'Запиши два варианта решения и возможные последствия каждого.', 'Write down two options and the likely consequences of each.'], 'compass', '#3263a3', [
      ['Шешім қабылдамас бұрын қолдағы ақпаратты тексеремін.', 'Перед решением проверяю доступную информацию.', 'I check available information before deciding.'],
      ['Бір пікір естісем, оны растайтын мысал іздеймін.', 'Услышав мнение, ищу пример, который его подтверждает.', 'When I hear an opinion, I look for supporting examples.'],
      ['Жоспар өзгерсе, қолымдағы уақыт пен ресурсты қайта есептеймін.', 'При изменении плана заново оцениваю время и ресурсы.', 'When plans change, I reassess time and resources.'],
      ['Келіспеушілікте екі жақтың да айтқанын тыңдаймын.', 'При разногласии выслушиваю обе стороны.', 'In a disagreement, I listen to both sides.'],
      ['Екі нұсқаның артықшылығы мен қиындығын салыстырамын.', 'Сравниваю плюсы и трудности двух вариантов.', 'I compare the benefits and difficulties of two options.'],
      ['Ақпарат жетіспесе, нақтылау үшін сұрақ қоямын.', 'Если информации мало, задаю уточняющий вопрос.', 'I ask a clarifying question when information is missing.'],
      ['Жаңа дәлел табылса, пікірімді өзгерте аламын.', 'Могу изменить мнение, если появляются новые данные.', 'I can change my mind when new evidence appears.'],
      ['Күрделі тапсырманы бөліктерге бөліп жоспарлаймын.', 'Разбиваю сложную задачу на части.', 'I break a complicated task into parts.'],
      ['Қателіктен кейін қай жерде шатасқанымды іздеймін.', 'После ошибки выясняю, где именно запутался.', 'After an error, I look for where I got confused.'],
      ['Естігенімді өзім көрген нәрседен ажыратамын.', 'Различаю то, что видел сам, и то, что услышал.', 'I distinguish what I saw from what I heard.'],
    ]),
  part(['Еркін Бала', 'Свободный Ребёнок', 'Free Child'],
    ['Қызығушылық, ойын және еркін шығармашылық.', 'Любопытство, игра и спонтанное творчество.', 'Curiosity, play, and spontaneous creativity.'],
    ['Кәдімгі бір тапсырманы жаңа тәсілмен орындап көр.', 'Попробуй выполнить привычное задание новым способом.', 'Try doing a familiar task in a new way.'], 'spark', '#9b5b30', [
      ['Ойыма қызық идея келсе, оны дереу байқап көргім келеді.', 'Интересную идею хочется сразу попробовать.', 'I want to try an interesting idea right away.'],
      ['Жаңа ойынды ережесін біліп алғанша зерттей беремін.', 'С интересом исследую новую игру, пока не пойму правила.', 'I enjoy exploring a new game until I understand it.'],
      ['Бос уақытымда өзім ойлап тапқан іспен айналысамын.', 'В свободное время занимаюсь тем, что придумал сам.', 'In free time I do things I came up with myself.'],
      ['Топқа күтпеген идея айтқанды ұнатамын.', 'Люблю предлагать группе неожиданные идеи.', 'I enjoy bringing unexpected ideas to a group.'],
      ['Қуансам, оны ашық көрсетемін.', 'Когда радуюсь, показываю это открыто.', 'I show my excitement openly.'],
      ['Материалды қолыма алып, байқап көру маған қызық.', 'Мне интересно взять материалы и поэкспериментировать.', 'I enjoy picking up materials and experimenting.'],
      ['Дайын үлгі болса да, өз нұсқамды жасап көремін.', 'Даже с готовым образцом пробую сделать свой вариант.', 'Even with an example, I try making my own version.'],
      ['Жаңа ортада алдымен маған қызық тұсын іздеймін.', 'В новой обстановке сначала ищу то, что меня заинтересует.', 'In a new setting, I first look for something interesting.'],
      ['Істеп отырған жұмысымды ойынға айналдырып жіберемін.', 'Могу превратить текущее занятие в игру.', 'I can turn what I’m doing into a game.'],
      ['Бір тақырыпқа қызықсам, оған қосымша уақыт бөлемін.', 'Если тема меня захватывает, уделяю ей дополнительное время.', 'When a topic catches my interest, I spend extra time on it.'],
    ]),
  part(['Бейімделгіш Бала', 'Адаптирующийся Ребёнок', 'Adapting Child'],
    ['Ортаның талабын, келісімді және өзге адамның күтуін ескеру.', 'Внимание к ожиданиям других, обстановке и договорённостям.', 'Noticing expectations, context, and group agreements.'],
    ['Топтың шешіміне қосылғанда өз қалауыңды да бір сөйлеммен айт.', 'Соглашаясь с группой, назови и своё предпочтение одним предложением.', 'When going along with a group, state your own preference in one sentence.'], 'leaf', '#477b53', [
      ['Жаңа топта алдымен олардың қалай сөйлесетінін байқаймын.', 'В новой группе сначала наблюдаю, как принято общаться.', 'In a new group, I first notice how people communicate.'],
      ['Топ шешім қабылдаса, жоспарымды соған бейімдей аламын.', 'Если группа уже решила, могу подстроить свой план.', 'I can adapt my plan after a group decision.'],
      ['Өзім басқа нәрсе қаласам да, кейде ортақ нұсқаны қабылдаймын.', 'Иногда принимаю общий вариант, даже если хочу другого.', 'I sometimes go with the group even when I prefer something else.'],
      ['Міндет өзгерсе, жаңа талапқа бейімделемін.', 'Если задача меняется, подстраиваюсь под новые требования.', 'When a task changes, I adjust to the new requirements.'],
      ['Жаңа жерде нені қалай істеу керегін сұрап аламын.', 'На новом месте спрашиваю, как здесь принято действовать.', 'In a new place, I ask how things are done.'],
      ['Келіспесем, оны қалай жеткізетінімді ойланып аламын.', 'Если я не согласен, обдумываю, как это сказать.', 'When I disagree, I think about how to say so.'],
      ['Маған ескерту айтылса, әрекетімді қайта қараймын.', 'Получив замечание, пересматриваю своё поведение.', 'When I receive feedback, I reconsider what I did.'],
      ['Біреу сөйлескісі келмесе, оған орын беремін.', 'Если человек не хочет разговаривать, оставляю ему пространство.', 'When someone does not want to talk, I give them space.'],
      ['Бір тапсырманы әр мұғаліммен орындағанда тәсілімді бейімдеймін.', 'Подстраиваю способ работы под требования разных учителей.', 'I adapt how I work to different teachers’ requirements.'],
      ['Ортақ шешім табу үшін бастапқы ұсынысымды өзгерте аламын.', 'Могу изменить своё предложение, чтобы найти общий вариант.', 'I can revise my suggestion to reach a group agreement.'],
    ]),
];

export const EXTRA_ASSESSMENTS = {
  egogram: makeAssessment('egogram', 'map', 'ego', L('Эгограмма', 'Эгограмма', 'Egogram'),
    L('Күнделікті жағдайларда қай әрекет тәсілі саған тән екенін байқа. Соңында бес көрсеткіш ашылады.',
      'Посмотри, какие способы реагирования тебе свойственны в повседневных ситуациях. В конце откроются пять шкал.',
      'Explore how you respond in everyday situations. Your results show five scales.'), ego),
};

const general = [
  ['motivation', ['Мотивация', 'Мотивация', 'Motivation'],
    ['Қандай себеп жұмысқа кірісуге және оны аяқтауға күш береді?', 'Что помогает тебе начинать дело и доводить его до конца?', 'What helps you start a task and see it through?'],
    [
      [['Қызығушылық', 'Интерес', 'Curiosity'], 'bulb', [
        ['Қызық тақырыпты ешкім тапсырмаса да зерттеймін.', 'Изучаю интересную тему, даже если её не задали.', 'I explore an interesting topic even if it is not assigned.'],
        ['Нәтиже белгісіз болса да, тәжірибе жасап көргім келеді.', 'Мне хочется экспериментировать, даже когда результат неизвестен.', 'I want to experiment even when the outcome is unknown.'],
        ['Бір нәрсенің қалай жұмыс істейтінін түсіну маған күш береді.', 'Понимание того, как что-то устроено, придаёт мне сил.', 'Understanding how something works energizes me.'],
        ['Жаңа әдісті үйрену үшін таныс тапсырманы қайта орындауға дайынмын.', 'Готов повторить знакомую задачу, чтобы освоить новый подход.', 'I would repeat a familiar task to learn a new method.'],
        ["Тапсырманың артындағы сұрақ мені қызықтырса, оған өзім қайта ораламын.", "Возвращаюсь к заданию сам, если меня зацепил вопрос, который за ним стоит.", "I return to a task on my own if its underlying question interests me."],
        ["Неге бір әдіс жұмыс істемегенін түсінгім келсе, екінші әдісті байқап көремін.", "Пробую другой способ, когда хочу понять, почему первый не сработал.", "I try another approach when I want to understand why the first one did not work."],
        ["Жаңа тақырыптан өзіме қызық байланыс тапсам, оны әрі қарай зерттеймін.", "Продолжаю изучать новую тему, когда нахожу в ней интересную для себя связь.", "I keep exploring a new topic when I find a connection that interests me."],
      ]],
      [['Ілгерілеу', 'Прогресс', 'Progress'], 'mountain', [
        ['Кішкентай жетістігімді байқағанда жалғастырғым келеді.', 'Когда вижу небольшой прогресс, хочется продолжать.', 'Small signs of progress make me want to continue.'],
        ['Өзіме нақты меже қойсам, іске тезірек кірісемін.', 'Начинаю быстрее, если ставлю конкретную цель.', 'I start faster when I have a specific goal.'],
        ['Бұрын қиын болған істің жеңілдей бастағаны жігер береді.', 'Меня вдохновляет, когда трудное дело даётся легче.', 'I feel motivated when a difficult task starts to get easier.'],
        ['Не үйренгенімді белгілеп отыру істі аяқтауға көмектеседі.', 'Записи о том, чему научился, помогают довести дело до конца.', 'Tracking what I learn helps me finish a task.'],
        ["Үлкен жұмысты шағын межелерге бөлсем, өзіме кірісу оңайырақ.", "Мне проще начать большое дело, если я делю его на короткие этапы.", "I find it easier to start a big task when I divide it into small milestones."],
        ["Бүгін кешегіге қарағанда не жақсы шыққанын көрсем, жаттығуды жалғастырамын.", "Продолжаю тренироваться, если вижу, что сегодня получается лучше, чем вчера.", "I keep practicing when I can see what went better today than yesterday."],
        ["Нақты кері байланыс алсам, келесі жолы нені жақсартқым келетінін білемін.", "Конкретная обратная связь помогает мне выбрать, что улучшить в следующий раз.", "Specific feedback helps me decide what to improve next time."],
      ]],
      [['Пайда келтіру', 'Польза другим', 'Helping others'], 'heart', [
        ['Жұмысым біреуге көмектесетінін білсем, ықыласпен кірісемін.', 'Охотнее начинаю, если знаю, что моя работа кому-то поможет.', 'I am more eager to start when I know my work will help someone.'],
        ['Ортақ іске үлес қосу қосымша күш береді.', 'Вклад в общее дело даёт мне дополнительную энергию.', 'Contributing to a shared goal gives me energy.'],
        ['Біреу менен көмек күтсе, бастаған жұмысымды аяқтауға тырысамын.', 'Стараюсь закончить дело, если кто-то рассчитывает на мою помощь.', 'I try to finish when someone is counting on my help.'],
        ['Жұмысымның адамдарға нақты пайдасын көргім келеді.', 'Мне важно видеть конкретную пользу своего труда для людей.', 'I want to see a concrete benefit from my work for others.'],
        ["Мектептегі жұмыстың нәтижесін басқа сынып пайдалана алса, оған ынтам артады.", "Мне интереснее школьный проект, если его результат пригодится другому классу.", "A school project motivates me more when another class can use what I make."],
        ["Бір тапсырма ортақ қиындықты жеңілдетсе, оған бос уақытымды бөлуге дайынмын.", "Готов уделить свободное время задаче, если она помогает решить общую проблему.", "I am willing to use my free time for a task that helps solve a shared problem."],
      ]],
    ]],
  ['values', ['Құндылықтар', 'Ценности', 'Values'],
    ['Болашақ жұмыста нені сақтап қалғың келетінін белгіле.', 'Отметь, что ты хочешь сохранить в своей будущей работе.', 'Reflect on what you want to preserve in your future work.'],
    [
      [['Дербестік', 'Самостоятельность', 'Autonomy'], 'compass', [
        ['Жұмысты өзіме ыңғайлы тәсілмен орындау мен үшін маңызды.', 'Мне важно самостоятельно выбирать способ работы.', 'It matters to me to choose how I work.'],
        ['Өз идеяма уақыт қалатындай жұмыс іздер едім.', 'Я бы искал работу, где остаётся время на свои идеи.', 'I would look for work that leaves time for my ideas.'],
        ['Тапсырмадағы шешімге өзім ықпал ете алғым келеді.', 'Мне важно влиять на решения по своей задаче.', 'I want to influence decisions on my task.'],
        ['Күндік жұмысымды өзім жоспарлау мен үшін құнды.', 'Для меня важно самостоятельно планировать рабочий день.', 'I value being able to plan my own working day.'],
        ["Қандай жобаны қолға алатыныма өзімнің де дауысым болғанын қалаймын.", "Хочу иметь право голоса при выборе проектов, которыми буду заниматься.", "I want a say in choosing the projects I will work on."],
        ["Қажет болса, жұмыста бұрынғы тәсілді өзгертуге еркіндігім болғаны маңызды.", "Мне важно иметь возможность изменить привычный способ работы, если потребуется.", "I value the freedom to change an established way of working when needed."],
        ["Шешімім үшін өзім жауап бере алатын жұмыс маған құнды.", "Мне ценна работа, где можно самостоятельно отвечать за свои решения.", "I value work where I can take responsibility for my own decisions."],
      ]],
      [['Тұрақтылық', 'Стабильность', 'Stability'], 'shield', [
        ['Алдын ала белгілі кесте менің жұмыс таңдауыма әсер етеді.', 'Предсказуемый график влияет на мой выбор работы.', 'A predictable schedule affects my career choice.'],
        ['Міндетімнің басынан түсінікті болғанын қалаймын.', 'Я хочу, чтобы мои обязанности были ясны с самого начала.', 'I want my responsibilities to be clear from the start.'],
        ['Тұрақты табыс мен үшін маңызды шарт.', 'Стабильный доход для меня важен.', 'A steady income matters to me.'],
        ['Ұзақ уақыт бір ортада дамуға мүмкіндік болғанын қалаймын.', 'Ценю возможность долго развиваться на одном месте.', 'I value being able to develop in one place over time.'],
        ["Шарттары өзгерер алдында алдын ала ескертетін жұмыс орнын бағалаймын.", "Ценю работу, где об изменении условий предупреждают заранее.", "I value a workplace that gives notice before changing conditions."],
        ["Болашақ жұмысымды таңдағанда, апталық жүктеменің шамасын алдын ала білгім келеді.", "Выбирая будущую работу, хочу заранее понимать недельную нагрузку.", "When choosing future work, I want to know the likely weekly workload in advance."],
        ["Таныс міндеттерге біртіндеп жаңа жауапкершілік қосылатын орта мен үшін маңызды.", "Для меня важна среда, где новая ответственность добавляется постепенно.", "I value a workplace where new responsibilities are added gradually."],
      ]],
      [['Адамдарға үлес', 'Вклад в жизнь других', 'Contribution'], 'heart', [
        ['Басқа адамдарға пайдасы тиетін жұмыс мен үшін маңызды.', 'Для меня важна работа, полезная другим.', 'Work that benefits others matters to me.'],
        ['Қоғамға пайдалы мәселені шешуге үлес қосқым келеді.', 'Мне хочется помогать решать задачи, важные для общества.', 'I want to help solve problems that matter to society.'],
        ['Жұмыс орнында бір-біріне көмектесу мәдениетін бағалаймын.', 'Ценю культуру взаимопомощи на работе.', 'I value a workplace culture of mutual support.'],
        ['Еңбегімнің айналамдағы ортаға қалай әсер ететіні маңызды.', 'Мне важно, как моя работа влияет на окружающих.', 'It matters how my work affects those around me.'],
        ["Жұмысымның нәтижесі қызмет көрсетілмей жүрген адамдарға да жеткенін қалаймын.", "Хочу, чтобы результат моей работы был доступен и тем, кому трудно получить помощь.", "I want my work to reach people who have difficulty getting help."],
        ["Жұмыста адамдарға әділ қарау менің шешімдеріме әсер етеді.", "Справедливое отношение к людям на работе влияет на мои решения.", "Fair treatment of people at work matters in the decisions I make."],
      ]],
    ]],
  ['work_prefs', ['Жұмыс қалаулары', 'Рабочие предпочтения', 'Work preferences'],
    ['Қандай жағдайларда жұмыс істеу өзіңе ыңғайлы екенін байқап көр.', 'Подумай, в каких условиях тебе удобнее работать.', 'Consider which working conditions feel comfortable for you.'],
    [
      [['Команда', 'Команда', 'Teamwork'], 'people', [
        ['Идеяны бірге талқылап бастаған маған ыңғайлы.', 'Мне удобно начинать с совместного обсуждения идеи.', 'I like starting by discussing the idea together.'],
        ['Басқалармен міндет бөліскенде жұмысым жеңіл жүреді.', 'Мне проще работать, когда задачи распределены в команде.', 'I work more easily when tasks are shared.'],
        ['Жұмыс барысында пікір алмасып отырғанды қалаймын.', 'Мне нравится обмениваться мнениями в процессе.', 'I like exchanging views while working.'],
        ['Ортақ нәтижені бірге таныстырғанды ұнатамын.', 'Мне нравится вместе представлять общий результат.', 'I like presenting a shared result together.'],
        ["Қиындық туғанда, топтағы әркімнің ойын тыңдап барып шешкен ыңғайлы.", "Когда возникает трудность, мне удобно сначала выслушать идеи команды.", "When a problem comes up, I prefer to hear the team’s ideas first."],
        ["Тапсырманың бір бөлігін жұппен орындау маған қолайлы.", "Мне удобно выполнять часть задания в паре.", "I find it comfortable to do part of a task with a partner."],
        ["Топ болып қысқа жиналып, істің қалай жүріп жатқанын бөлісуді ұнатамын.", "Мне нравятся короткие встречи, где команда делится ходом работы.", "I like short team check-ins where we share how the work is going."],
      ]],
      [['Тыныш жеке жұмыс', 'Спокойная самостоятельная работа', 'Quiet independent work'], 'moon', [
        ['Ойымды жинақтау үшін маған тыныш уақыт керек.', 'Мне нужно тихое время, чтобы собраться с мыслями.', 'I need quiet time to gather my thoughts.'],
        ['Күрделі тапсырманы алдымен өзім қарап шыққанды ұнатамын.', 'Сложную задачу предпочитаю сначала изучить самостоятельно.', 'I like reviewing a complex task on my own first.'],
        ['Бір міндетке ұзақ уақыт бөлгенде жақсы жұмыс істеймін.', 'Мне удобно долго сосредотачиваться на одной задаче.', 'I work well when I can focus on one task for a while.'],
        ['Нәтижені толық дайындап барып көрсеткен маған ыңғайлы.', 'Мне удобнее сначала подготовить результат и потом показать его.', 'I prefer to prepare a result before showing it.'],
        ["Тапсырмаға кіріспес бұрын нұсқаулықты өз бетімше оқыған ыңғайлы.", "Прежде чем начать, мне удобно самостоятельно прочитать инструкцию.", "Before starting, I prefer to read the instructions on my own."],
        ["Ұзақ хабарламалар үзбей келетін ортадан гөрі тыныш бұрышта жұмыс істеген ыңғайлы.", "Мне удобнее работать в тихом месте, где меня редко отвлекают сообщения.", "I work more comfortably in a quiet place with few message interruptions."],
        ["Жеке жұмыс істеп, тек келісілген уақытта нәтижені бөліскен маған ыңғайлы.", "Мне удобно работать самостоятельно и делиться результатом в заранее оговорённое время.", "I am comfortable working on my own and sharing results at an agreed time."],
      ]],
      [['Қозғалыс пен өзгеріс', 'Движение и смена задач', 'Variety and movement'], 'bolt', [
        ['Күн ішінде әртүрлі міндетке ауысқан ұнайды.', 'Мне нравится переключаться между разными задачами в течение дня.', 'I enjoy switching between different tasks during the day.'],
        ['Кейде жұмыс орнымды ауыстырсам, өзімді сергек сезінемін.', 'Меня бодрит возможность иногда менять рабочую обстановку.', 'Changing where I work sometimes makes me feel more alert.'],
        ['Отырып істейтін жұмысты қозғалыспен алмастырғанды ұнатамын.', 'Мне нравится чередовать работу за столом с активностью.', 'I like alternating desk work with active tasks.'],
        ['Жаңа жобаға бейімделу маған қызық.', 'Мне интересно приспосабливаться к новому проекту.', 'I enjoy adapting to a new project.'],
        ["Бір аптада зерттеу, талқылау және тәжірибе сияқты әртүрлі жұмыстар болғанын ұнатамын.", "Люблю, когда за неделю успеваю исследовать, обсуждать и пробовать на практике.", "I like a week that includes research, discussion, and hands-on work."],
        ["Кей тапсырманы сыныптан немесе кеңседен тыс орындау маған ұнайды.", "Мне нравится выполнять часть задач за пределами класса или офиса.", "I enjoy doing some tasks outside a classroom or office."],
      ]],
    ]],
  ['abilities', ['Қабілеттерді өзіндік бағалау', 'Самооценка навыков', 'Skills self-assessment'],
    ['Өзің істеп көрген жұмыстарды есіңе түсір. Жауаптарың өз тәжірибеңді қалай бағалайтыныңды көрсетеді.', 'Вспомни задачи, которые ты уже пробовал. Ответы показывают твою оценку собственного опыта.', 'Think about tasks you have already tried. Your answers reflect your view of your own experience.'],
    [
      [['Талдау', 'Анализ', 'Analysis'], 'chart', [
        ['Кестедегі екі көрсеткішті өзім салыстыра аламын.', 'Могу самостоятельно сравнить два показателя в таблице.', 'I can compare two figures in a table on my own.'],
        ['Қате жауап шыққанда, есептің қай қадамында шатасқанымды таба аламын.', 'При неверном ответе могу найти, на каком шаге ошибся.', 'When an answer is wrong, I can identify the step where I went astray.'],
        ['Екі ақпарат көзінің айырмасын түсіндіре аламын.', 'Могу объяснить, чем различаются два источника информации.', 'I can explain how two sources of information differ.'],
        ['Тапсырманы орындауға қажет ақпаратты өзім іріктей аламын.', 'Могу сам отобрать информацию, нужную для задачи.', 'I can select the information a task requires.'],
        ["Диаграммаға қарап, қай көрсеткіштің көбірек өзгергенін анықтай аламын.", "Могу по диаграмме определить, какой показатель изменился сильнее.", "I can use a chart to tell which measure changed the most."],
        ["Тапсырмада қандай ақпарат жетіспейтінін өзім анықтай аламын.", "Могу самостоятельно определить, какой информации не хватает в задании.", "I can identify what information a task is missing."],
        ["Жұмыстың соңында нәтижені бастапқы талаппен салыстыра аламын.", "Могу в конце работы сверить результат с исходными требованиями.", "I can check a finished result against the original requirements."],
      ]],
      [['Қарым-қатынас', 'Общение', 'Communication'], 'people', [
        ['Таныс тақырыпты сыныптасыма мысалмен түсіндіре аламын.', 'Могу объяснить знакомую тему однокласснику на примере.', 'I can explain a familiar topic to a classmate using an example.'],
        ['Топтық жұмыста кім не істейтінін келісуге көмектесе аламын.', 'Могу помочь группе договориться, кто что делает.', 'I can help a group agree on who does what.'],
        ['Түсінбеген жерімді нақты сұрақпен айта аламын.', 'Могу сформулировать точный вопрос о том, чего не понял.', 'I can ask a specific question about what I did not understand.'],
        ['Басқа адамның ойын қысқаша өз сөзіммен қайталай аламын.', 'Могу кратко пересказать чужую мысль своими словами.', 'I can briefly restate someone else’s point in my own words.'],
        ["Келіспеген кезде өз ойымды мысалмен әрі сабырмен түсіндіре аламын.", "Могу спокойно объяснить своё несогласие и привести пример.", "I can calmly explain a disagreement and give an example."],
        ["Бірнеше ұсынысты тыңдап, ортақ ойды қысқаша айта аламын.", "Могу выслушать несколько предложений и коротко сформулировать, что в них общего.", "I can listen to several ideas and summarize what they have in common."],
        ["Нақты көмек керек болғанда, не істеп көргенімді және қай тұста тоқтағанымды айта аламын.", "Когда мне нужна помощь, могу объяснить, что уже пробовал и на чём остановился.", "When I need help, I can explain what I have tried and where I got stuck."],
      ]],
      [['Жасап көру', 'Практическая работа', 'Making things'], 'tools', [
        ['Сызбаға қарап қарапайым үлгі құрастыра аламын.', 'Могу собрать простой макет по схеме.', 'I can build a simple model from a diagram.'],
        ['Құралды қолдану жолын нұсқаулықтан тауып, байқап көре аламын.', 'Могу найти в инструкции, как пользоваться инструментом, и попробовать.', 'I can look up how to use a tool and try it.'],
        ['Бұйымымның қай жерін жақсартуға болатынын байқаймын.', 'Могу заметить, что улучшить в сделанном предмете.', 'I can spot what needs improving in something I made.'],
        ['Бір материал жетпесе, жарайтын баламасын таба аламын.', 'Могу найти подходящую замену недостающему материалу.', 'I can find a suitable substitute for a missing material.'],
        ["Үлгінің бір жері жұмыс істемесе, оны қайта құрастырып байқап көре аламын.", "Если часть модели не работает, могу пересобрать её и проверить.", "If part of a model does not work, I can rebuild and test it."],
        ["Жұмыс бастамас бұрын қажет материалдарды жинап, құралдарды дайындай аламын.", "Могу собрать материалы и подготовить инструменты до начала работы.", "I can gather materials and prepare tools before starting work."],
      ]],
    ]],
];

for (const [key, name, intro, sections] of general) {
  const dimensions = sections.map(([title, glyph, items], index) => part(
    title, intro,
    ['Бұл көрсеткішке қатысты бір нақты мысалды есіңе түсір.', 'Вспомни один конкретный пример, связанный с этой шкалой.', 'Think of one concrete example related to this scale.'],
    glyph, ['#4269a1', '#397d78', '#9c603e'][index], items,
  ));
  EXTRA_ASSESSMENTS[key] = makeAssessment(key, 'map', 'gauge', L(...name), L(...intro), dimensions);
}
