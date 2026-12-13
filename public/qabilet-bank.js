const qabiletBank = (() => {
  const rows = source => source.trim().split('\n').map(row => row.split('|'));
  const behaviors = rows(`
алдымен қай нәтиже ең маңызды екенін анықтаймын|сначала определяю, какой результат важнее всего|first identify which outcome matters most
түсініксіз нәрсе туралы қосымша сұрақ қоямын|задаю уточняющий вопрос о том, чего не понимаю|ask another question about what I don't understand
қателік жіберсем, оны түзетуді өз мойныма аламын|берусь исправить свою ошибку|take responsibility for correcting my mistakes
әдеттегі тәсілден бөлек жаңа шешім ұсынамын|предлагаю новый подход вместо привычного|suggest an approach different from the usual one
топқа келесі қадамды таңдауға көмектесемін|помогаю группе выбрать следующий шаг|help the group decide what to do next
өзгенің көңіл күйі өзгергенін байқап, себебін сұраймын|замечаю изменение настроения человека и спрашиваю, что случилось|notice when someone's mood shifts and ask what happened
қорытынды жасамас бұрын деректерді салыстырамын|сопоставляю факты, прежде чем сделать вывод|compare evidence before drawing a conclusion
жағдай өзгергенде жұмысымды жаңа талапқа бейімдеймін|перестраиваю работу под изменившиеся условия|adjust my work when the situation changes
бір тәсіл нәтиже бермесе, тағы бір рет басқа жолмен байқап көремін|если один способ не сработал, снова пробую другим способом|try again with another approach when the first one fails
күрделі ойды түсінікті мысалмен жеткіземін|объясняю сложную мысль понятным примером|explain a difficult idea with a clear example
керек материалдарды кейін тез табатындай реттеймін|раскладываю материалы так, чтобы их было легко найти|organize materials so I can find them easily later
нұсқау келмей тұрып, пайдалы алғашқы қадамды жасаймын|делаю полезный первый шаг до того, как получу указания|take a useful first step before anyone gives directions
ортақ жұмысқа өз үлесімді басқалардың жұмысымен үйлестіремін|согласовываю свой вклад с работой остальных|coordinate my contribution with everyone else's work
істің негізгі қадамдарын алдын ала белгілеймін|намечаю основные этапы заранее|outline the main steps in advance
өзгелер аттап өткен ұсақ белгілерді байқаймын|замечаю мелкие признаки, которые другие пропускают|notice small clues that others overlook
уәде еткенімді келісілген уақытта орындаймын|выполняю обещанное в согласованный срок|deliver what I promised at the agreed time
өз ұсынысымды ортақ шешімге сай өзгерте аламын|готов изменить своё предложение ради общего решения|adapt my proposal to support a shared decision
бар мәлімет жеткілікті болса, бір нұсқаны таңдаймын|выбираю вариант, когда имеющихся сведений достаточно|choose an option once I have enough information
бір әрекеттің кейін қандай салдары болатынын ойлаймын|обдумываю, к каким последствиям приведёт действие|think ahead about the consequences of an action
адамдарға ортақ мақсаттың не үшін маңызды екенін көрсетемін|помогаю людям увидеть, зачем важна общая цель|help people see why a shared goal matters
жауап бермес бұрын басқаның ойын толық тыңдаймын|дослушиваю чужую мысль до конца, прежде чем ответить|hear the other person out before answering
қалай жұмыс істейтінімді өзім таңдағанды ұнатамын|предпочитаю самостоятельно выбирать, как работать|prefer to decide for myself how to work
әр тараптың қажетіне сай келетін шарт ұсынамын|предлагаю условия, которые учитывают потребности обеих сторон|propose terms that meet both sides' needs
жауапты табу үшін бірнеше дереккөзді қараймын|изучаю несколько источников, чтобы найти ответ|look through several sources to find an answer
жұмысымды өткізер алдында ұсақ қателерді тексеремін|проверяю работу на мелкие ошибки перед сдачей|check for small mistakes before handing in work
қиналған адамға нақты көмек ұсынамын|предлагаю конкретную помощь тому, кому трудно|offer practical help when someone is struggling
өз ойымды маған тән тәсілмен жеткіземін|выражаю свою мысль в свойственной мне манере|express an idea in a way that feels like my own
дәйектің қандай болжамға сүйенетінін тексеремін|проверяю, на каком предположении держится довод|check what assumption an argument relies on
көңіл күйім өзгерсе де жұмыс тәртібін сақтаймын|соблюдаю рабочий распорядок, даже если настроение меняется|keep my work routine even when my mood changes
басқа адамға істі өз қарқынымен аяқтауға уақыт беремін|даю человеку закончить дело в его темпе|give someone time to finish at their own pace
қолдау аз болса да маңызды мәселені көтеремін|поднимаю важный вопрос, даже если поддержки мало|raise an important issue even if few people back me
бірдей жағдайларда ережені бәріне бірдей қолданамын|применяю правило одинаково к людям в одинаковой ситуации|apply the same rule to people in the same situation
күнделікті әрекетімді ұзақ мерзімді мақсатыма сай таңдаймын|выбираю ежедневные действия с учётом долгосрочной цели|choose daily actions with my long-term goal in mind
ұсыныстың пайдасын нақты дәлелмен көрсетемін|показываю пользу своего предложения на конкретном примере|make a case for my proposal with a concrete example
`);
  const contexts = rows(`
Топтық жобада мен|В групповом проекте я|In a group project, I
Жаңа ортада мен|В новой обстановке я|In a new setting, I
Сабақта не жұмыста мен|На учёбе или работе я|At school or work, I
Шағын тапсырмада мен|В небольшом задании я|On a small assignment, I
Ортақ мақсатқа жету үшін мен|Работая над общей целью, я|When working toward a shared goal, I
Үйреніп жүрген кезде мен|Когда я осваиваю что-то новое, я|When learning something new, I
`);
  const dimensions = {
    values: rows(`
Дербестік|Самостоятельность|Autonomy|Өз шешіміме өзім ие болғым келеді|Мне важно самому принимать решения|I value making my own decisions
Әділдік|Справедливость|Fairness|Ереже бәріне бірдей қолданылғаны маңызды|Мне важно, чтобы правило одинаково действовало для всех|I value rules that apply equally to everyone
Қамқорлық|Забота|Care|Шешімнің басқа адамдарға қалай әсер ететіні маңызды|Мне важно, как решение повлияет на других|I care about how decisions affect other people
Тұрақтылық|Стабильность|Stability|Алдымда не күтіп тұрғанын білген маңызды|Мне важно знать, чего ожидать|I value knowing what to expect
Даму|Развитие|Growth|Жаңа нәрсе үйреніп, алға жылжу маңызды|Мне важно учиться новому и расти|I value learning and growing
`),
    motivation: rows(`
Қызығушылық|Любопытство|Curiosity|Сұрақтың жауабын білгім келгенде іске кірісемін|Я берусь за дело, когда хочу найти ответ на вопрос|I get started when I want to answer a question
Нәтиже|Результат|Achievement|Нақты нәтижеге жете алатынымды көрсем, күш саламын|Я стараюсь активнее, когда вижу конкретную цель|I put in more effort when I can see a concrete goal
Ортақ іс|Общее дело|Belonging|Маған сенетін топпен бірге жұмыс істеу жігер береді|Меня вдохновляет работа с группой, которая мне доверяет|Working with a group that trusts me motivates me
Пайда келтіру|Польза другим|Contribution|Ісімнің біреуге пайдасы тиетінін білсем, ынтам артады|Мне легче включиться, когда моя работа кому-то поможет|I feel motivated when my work will help someone
Таңдау еркі|Свобода выбора|Choice|Тәсілді өзім таңдасам, жұмысты ықыласпен орындаймын|Я охотнее работаю, когда выбираю способ сам|I am more motivated when I can choose how to work
`),
    interests: rows(`
Техника|Техника|Technology|Құрылғының қалай жұмыс істейтінін түсінгім келеді|Мне интересно, как устроены устройства|I enjoy finding out how devices work
Шығармашылық|Творчество|Creative work|Сурет, әуен немесе оқиға құрастырған ұнайды|Мне нравится придумывать рисунки, музыку или истории|I enjoy making images, music or stories
Адамдар|Люди|People|Адамға бір нәрсені түсіндіру не көмектесу ұнайды|Мне нравится объяснять что-то человеку или помогать ему|I enjoy explaining things to people or helping them
Деректер|Данные|Data|Сандар мен кестелерден заңдылық іздеген ұнайды|Мне нравится искать закономерности в числах и таблицах|I enjoy spotting patterns in numbers and tables
Ұйымдастыру|Организация|Organizing|Іс-шара ұйымдастырып, міндеттерді бөлген ұнайды|Мне нравится организовывать события и распределять задачи|I enjoy organizing events and assigning tasks
`),
  };
  const questions = [];
  // Pair each trait once as the left and once as the right option in each
  // complete block. The final block adds balanced exposure to ten traits.
  for (let block = 0; block < 6; block++) {
    const count = block === 5 ? 10 : behaviors.length;
    const offset = [7, 13, 19, 25, 29, 3][block];
    for (let index = 0; index < count; index++) {
      const left = (index * 11 + block) % count;
      const right = (left + offset) % count;
      questions.push({
        group: 'talents', left: left + 1, right: right + 1,
        statements: [left, right].map(id => contexts[block].map(
          (context, lang) => context + ' ' + behaviors[id][lang] + '.',
        )),
      });
    }
  }
  for (const [group, options] of Object.entries(dimensions)) {
    // The two circular offsets cover every unordered pair exactly once.
    for (const offset of [1, 2]) {
      options.forEach((option, index) => {
        const other = (index + offset) % options.length;
        questions.push({ group, left: index + 1, right: other + 1,
          statements: [option.slice(3), options[other].slice(3)] });
      });
    }
  }
  return { questions, dimensions, behaviors };
})();
