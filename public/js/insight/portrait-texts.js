// BAĞYT · which tests each quality is read from. evidence is [test, scale] or [test, scale, true] when the scale
// points the other way. Kazakh and Russian texts live in plain-kk.js and plain-ru.js, English ones are here.
export const PERSONALITY_LEVELS = {
  extraversion: {
    high: ['Адам көп жерде көңілің көтеріліп жүреді: әңгімені өзің бастайсың, жаңа топқа тез үйренесің. Сабақ түсіндіру, адаммен келісу, көпшілік алдында сөйлеу саған жеңіл. Бірақ басқаны да тыңда: үндемей отырған адамның да айтары бар.', 'Среди людей у тебя прибавляется сил: ты сам начинаешь разговор и быстро входишь в новую группу. Легко даются презентации, переговоры, обучение. Специально оставляй время слушать: тем, кто молчит, тоже есть что сказать.', 'People give you energy: you start conversations and settle into new groups fast. Presenting, negotiating and teaching come easily. Leave time to listen on purpose, because quiet people have something to say too.'],
    mid: ['Топпен де, жалғыз да істей бересің. Бүгін қайсысы ұнайтыны қасыңда кім отырғанына, қаншалықты шаршағаныңа байланысты. Саған екеуі де бар жұмыс жақсы: таңертең адамдармен кездесесің, түстен кейін өз ісіңді істейсің.', 'Ты можешь работать и в группе, и один. Выбор часто зависит от людей рядом и от усталости. Ищи профессию, где есть и то и другое: утром встреча, после обеда своя работа.', 'You can work in a group or alone; the choice depends on who is around and how tired you are. Look for work that has both: a meeting in the morning, your own task in the afternoon.'],
    low: ['Тыныш жерде жақсы ойланасың, сөйлемес бұрын ойланып аласың. Зерттеу, код жазу, мәтін, сызу сияқты ұзақ отыратын іс саған сай. Көпшілік алдында сөйлейтін болсаң, үш сөйлемді алдын ала жазып ал.', 'Тебе лучше думается в тишине, и перед ответом ты собираешься с мыслями. Это помогает там, где нужна сосредоточенность: исследования, код, тексты, чертежи. Перед выступлением запиши заранее три предложения.', 'You think best in quiet and gather your thoughts before speaking. That helps in focused work such as research, code, writing or drawing. Before speaking to a group, write three sentences in advance.'],
  },
  agreeableness: {
    high: ['Қасыңдағы адамның көңіл күйін тез байқайсың, көмекке бірінші барасың. Сондықтан саған сенеді. Бірақ бәріне «иә» десең, өз ісің қалып қояды. Кейде сыпайы «жоқ» деп үйрен.', 'Ты быстро замечаешь настроение людей и первым приходишь на помощь. В команде тебе доверяют. Но если трудно сказать «нет», свои дела откладываются: учись вежливо отказывать хотя бы раз в месяц.', 'You notice how people feel and are first to help, so teams trust you. If saying no is hard, your own work slips, so practise one polite refusal a month.'],
    mid: ['Адамға көмектесесің, бірақ өз пікіріңді де айта аласың. Екеуі бірге болғаны жақсы: ренжітпей келісесің, керек жерде шыныңды айтасың.', 'Ты помогаешь людям, но и от своего мнения легко не отказываешься. Хорошо, что есть и то и другое: договариваешься без обид и можешь сказать правду.', 'You help people but do not give up your view easily. That balance suits both negotiation and honest feedback.'],
    low: ['Ойыңды тура айтасың, біреуге жағу үшін келісе салмайсың. Қате табу, тексеру, дауды шешу керек жерде бұл пайдалы. Сын айтсаң, алдымен жақсы жағын айт, сонда сені тыңдайды.', 'Ты говоришь прямо и не соглашаешься ради одобрения. Это полезно в проверке качества, анализе, разборе споров. Начинай критику с того, что получилось, тогда тебя услышат.', 'You speak directly and do not agree just to please. That is useful in quality control, analysis and settling disputes. Open criticism with what worked and people will hear you.'],
  },
  conscientiousness: {
    high: ['Айтқан уақытта бітіресің, затың да, жоспарың да орнында. Сондықтан саған маңызды істі сеніп тапсырады. Жоспарың бұзылса, ашуың келеді. Күн сайын бір сағатты бос қалдырсаң, жеңіл болады.', 'Ты заканчиваешь в срок, вещи и планы у тебя на месте. Тебе поручают ответственные дела. Сорванный план может злить, поэтому оставляй в расписании место для непредвиденного.', 'You finish on time and keep things and plans in place, so people hand you responsible jobs. Broken plans may annoy you, so leave room in the schedule for the unexpected.'],
    mid: ['Маңызды істі уақытында бітіресің, қызық емесін кейінге қалдырасың. Үлкен тапсырманы 25 минуттан бөліп істесең, бастау оңай.', 'В важном деле ты собран, а скучное откладываешь. Дели большое задание на части по 25 минут, так легче начать.', 'You are organised when it counts and put off what bores you. Split big tasks into 25-minute parts to make starting easier.'],
    low: ['Қатаң кестені ұнатпайсың, еркін жүргенің жақсы. Жаңа жағдайға тез үйренесің, бірақ уақытынан кешігіп қалуың мүмкін. Күніне үш іс жазып, біткенін сызып отыр.', 'Свободный темп тебе ближе строгого графика. Ты быстро подстраиваешься, но сроки могут сорваться. Веди один список: три дела в день, сделанное вычёркивай.', 'A free pace suits you better than a strict timetable. You adapt fast, but deadlines may slip. Keep one list with three tasks a day and cross them off.'],
  },
  stability: {
    high: ['Қиын сәтте саспайсың, бірдеңе болмай қалса, қайта бастайсың. Тез шешім керек жұмыста бұл көп көмектеседі. Бірақ басқалар сенен көбірек уайымдауы мүмкін, соны есіңде ұста.', 'Под давлением ты сохраняешь спокойствие и после неудачи быстро возвращаешься к делу. Это помогает там, где решения срочные и ответственные. Помни, что другие могут тревожиться сильнее тебя.', 'You stay calm under pressure and get back to work quickly after a setback. That helps where decisions are urgent. Remember that others may worry more than you do.'],
    mid: ['Күнде сабырлысың, ал емтихан не ұрыс болса, толқисың. Көп адам осындай. Маңызды күннің алдында ерте жат, нені қайталайтыныңды алдын ала жазып қой.', 'В обычный день ты спокоен, а на экзамене или в споре волнуешься. Так бывает у многих. Перед важным днём заранее реши, когда спишь и что повторяешь.', 'You are calm on ordinary days and nervous in exams or arguments, like many people. Before a big day, fix your sleep and revision plan in advance.'],
    low: ['Бәрін жүрегіңе жақын аласың, көңіл күйің тез өзгереді. Сондықтан адамды жақсы түсінесің, қауіпті де ерте сезесің. Уайымың көпке созылса, ішіңде сақтама: ата-анаңмен не мектеп психологымен сөйлес.', 'Ты глубоко переживаешь события, настроение быстро меняется. Такая чуткость помогает понимать людей и рано замечать риск. Если тревога затягивается, не держи её в себе: поговори с родителями или школьным психологом.', 'You feel events deeply and your mood shifts fast. That sensitivity helps you understand people and spot risks early. If worry lasts, do not keep it in: talk to your parents or the school psychologist.'],
  },
  imagination: {
    high: ['Басыңа идея көп келеді, «егер былай болса ше?» деп қиялдағанды ұнатасың. Жаңа нәрсе ойлап табатын жұмыста бұл өте керек. Идеяңды дәптерге жазып, айына біреуін соңына дейін жеткіз.', 'К тебе приходит много идей, ты любишь представлять, «а что, если?..». Это нужно там, где придумывают новое. Записывай идеи и раз в месяц доводи одну до конца.', 'Ideas come to you often and you enjoy abstract topics. Every field that looks for new solutions needs this. Write ideas down and finish one a month.'],
    mid: ['Жаңа ойды да, бұрынғы дайын жолды да қолдана бересің. Саған алдымен үлгіге қарап, кейін өзіңнен қосқан ыңғайлы.', 'Ты пользуешься и новыми идеями, и проверенными способами. Тебе удобно сначала посмотреть образец, а потом добавить своё.', 'You use both new ideas and proven methods. It suits you to look at an example first and then add your own touch.'],
    low: ['Көзбен көріп, қолмен ұстайтын нәрсе саған түсінікті. Мысалы жоқ теория жалықтырады. Жаңа тақырыпты есептен не тәжірибеден баста, ережесін кейін оқы.', 'Тебе понятнее работать с конкретным и видимым. Теория без примеров утомляет. Начинай новую тему с опыта или задачи, а определение читай потом.', 'Concrete, visible things make more sense to you, and theory without examples is tiring. Start new topics with an experiment or a problem and read the definition later.'],
  },
};

export const PORTRAITS = [
  {
    id: 'character',
    traits: [
      { id: 'energy',
        evidence: [['personality', 'extraversion'], ['types16', 'EI'], ['psychotype', 'G'], ['enneagram', '7']],
        en: { name: 'Social energy', high: 'People wake you up. A full day alone would tire you quickly, while talk, movement and new faces give you strength. You think by speaking, so talk important decisions through with someone.',
          mid: 'You need both company and time alone, and a week with both goes well. Before choosing a job that is all meetings or all screen, watch one ordinary day of it.',
          low: 'You recharge in quiet. You prefer deep talk with a few people and long focus on one thing. Needing rest after a noisy evening is a normal part of you. When choosing a workplace, ask whether it has a quiet corner.' } },
      { id: 'order',
        evidence: [['personality', 'conscientiousness'], ['types16', 'JP'], ['work_prefs', '3'], ['psychotype', 'E'], ['enneagram', '1'], ['qabilet', 'dom:exe']],
        en: { name: 'Order and planning', high: 'You like to lay work out in advance and finish it in order. Your word holds: Friday means Friday. Fields where mistakes are costly, such as medicine, engineering, finance and law, need this. The weak spot is unease when plans change suddenly.',
          mid: 'You plan what is important and handle the rest as it comes, which helps in projects. For distant deadlines, mark two checkpoints so nothing slides to the last night.',
          low: 'A strict timetable slows you down; at a free pace you find interesting solutions. Work that changes daily is easy for you, while long monotonous tasks may stay unfinished. A partner who reminds you of deadlines or a simple list will help.' } },
      { id: 'calm',
        evidence: [['personality', 'stability'], ['psychotype', 'T', true]],
        en: { name: 'Calm', high: 'You keep your head in hard moments. After a mistake you fix it without blaming yourself for long. That supports you wherever nerves run high: emergencies, piloting, negotiation, the stage.',
          mid: 'You are calm in daily matters and nervous at key moments. You need not remove the nerves; turn them into preparation by sitting several timed mock exams.',
          low: 'You sense risk early and think events over for a long time, which is useful where careful checking is needed. Constant rush and shouting would be hard on you. If worry disturbs sleep or study, see the school psychologist; that is a normal step.' } },
      { id: 'novelty',
        evidence: [['personality', 'imagination'], ['types16', 'SN', true], ['work_prefs', '2'], ['psychotype', 'S'], ['qabilet', 'dom:str']],
        en: { name: 'Openness to the new', high: '“What if we did it differently?” is your question. New tools, cities and topics attract you. The start of a project is your ground; for the final check you will need a system.',
          mid: 'You enjoy new things but do not break what works. People like you can introduce change in a way the team understands.',
          low: 'You trust proven ways and do quality work with a clear guide, an advantage in precise jobs. Once a month try something new on purpose: another genre, an unfamiliar sport.' } },
    ],
  },
  {
    id: 'mind',
    traits: [
      { id: 'logic',
        evidence: [['gardner', 'logic'], ['abilities', '0'], ['riasec', 'I'], ['enneagram', '5'], ['egogram', '2'], ['qabilet', 'dom:str']],
        en: { name: 'Analysis', high: 'You do not rest until you know the cause. You compare data and find what does not add up. Problems, labs, code and diagnosis rely on this. Even when right, practise saying it briefly and simply.',
          mid: 'You dig deep into topics you like and tire of pure calculation. Tie maths to something real: sports statistics, a budget, game mechanics.',
          low: 'Long calculation and abstract analysis are not close to you yet. Topics open up through examples, stories and practice. If your career needs maths, train in short 20-minute sessions daily.' } },
      { id: 'words',
        evidence: [['gardner', 'ling'], ['abilities', '1']],
        en: { name: 'Thinking in words', high: 'You retell what you read in your own words and find the right one fast. Jobs that involve writing, explaining and persuading use this daily. Telling someone works better for you than taking notes.',
          mid: 'You are clear on familiar topics and search for words on new ones. Once a week retell a news story in five sentences.',
          low: 'Pictures, diagrams and action are clearer to you than long text. Look at the questions at the end of a chapter first, then search for the answers.' } },
      { id: 'images',
        evidence: [['gardner', 'space'], ['abilities', '3'], ['riasec', 'A'], ['klimov', 'A'], ['egogram', '3']],
        en: { name: 'Visual imagination', high: 'You see the result before making it; colour, shape and space tell you a lot. Artists share this with architects, surgeons, engineers and game developers. Turn topics into coloured diagrams.',
          mid: 'You enjoy creative work, though it may not become your main path. Keep it as an extra skill: a clear slide or drawing helps in any job.',
          low: 'Artistic tasks do not interest you much and a ready template is easier. Leave fields that need drawing or the stage for last.' } },
      { id: 'practice',
        evidence: [['gardner', 'body'], ['abilities', '2'], ['riasec', 'R'], ['klimov', 'T']],
        en: { name: 'Learning by doing', high: 'You understand by doing. Tools, equipment and movement feel natural. When choosing a university, look for labs, workshops and early placements.',
          mid: 'Alternating theory and practice suits you. Right after a new topic, solve a problem or run a small experiment.',
          low: 'Mental work is closer to you than tools, and machinery need not excite you. In lab lessons split roles with a partner: you record and calculate.' } },
    ],
  },
  {
    id: 'people',
    traits: [
      { id: 'care',
        evidence: [['personality', 'agreeableness'], ['types16', 'TF', true], ['riasec', 'S'], ['egogram', '1'], ['psychotype', 'M'], ['enneagram', '2'], ['values', '2'], ['qabilet', 'dom:rel']],
        en: { name: 'Care for people', high: 'You cannot walk past someone in difficulty, and people confide in you because you listen. For doctors, teachers, psychologists and social workers this is the core of the job. Do not burn out helping everyone: put a rest day in the calendar.',
          mid: 'You care for those close to you and at work look at the task first. Roles with both people and tasks fit: project lead, consulting engineer, lawyer.',
          low: 'You decide by argument more than feeling, which brings fairness to analysis and control. Listening to people’s troubles all day could drain you, so test such jobs through volunteering first.' } },
      { id: 'influence',
        evidence: [['work_prefs', '4'], ['riasec', 'E'], ['abilities', '4'], ['psychotype', 'P'], ['enneagram', '8'], ['motivation', '4'], ['qabilet', 'dom:inf']],
        en: { name: 'Influence and initiative', high: 'When a group stalls, you start. You can set a goal and draw people to it, which business, management, law and public work require. Good leaders hand work out: in your next project trust others with three tasks.',
          mid: 'You take responsibility when needed without always wanting to be in front. Start by coordinating a small group of three or four for a month.',
          low: 'Managing and persuading do not energise you; doing your own work well does. The path of an expert, researcher or craftsperson also leads high. Do not let your ideas go unseen: put them in writing at least.' } },
      { id: 'team',
        evidence: [['work_prefs', '0'], ['work_prefs', '1', true], ['gardner', 'inter'], ['abilities', '1']],
        en: { name: 'Teamwork', high: 'Your ideas grow in discussion. Group projects, debates and volunteering bring you out. Working alone from home may not be enough.',
          mid: 'You work well in a team when your part is clear. At the start of a project, suggest writing down who does what.',
          low: 'You do your best work on your own, at your own pace. A team still needs you, as long as you own a separate part. Look for places where one short meeting a week is enough.' } },
    ],
  },
];

// English names of the six directions and what people do there.
export const DIRECTIONS_EN = {
  R: ['Practical work', 'making real things with tools, equipment and materials'],
  I: ['Investigation', 'looking for causes, analysing data, testing ideas'],
  A: ['Creativity', 'inventing texts, images, sound or new solutions'],
  S: ['Helping people', 'teaching, healing, listening, supporting'],
  E: ['Initiative and leadership', 'setting goals, persuading, organising people and resources'],
  C: ['Order and accuracy', 'keeping tables, records and documents, making sure rules are followed'],
};
