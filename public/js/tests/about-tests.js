// BAĞYT · each test has its own colour and an honest introduction in plain words.
// what: кім ойлап тапқан, қандай тест; finds: нені көрсетеді; helps: неге пайдалы; limit: нені көрсете алмайды.
const L = (kk, ru, en) => ({ kk, ru, en });

export const ABOUT = {
  anketa: {
    color: '#2563b8', dark: '#173f7a', soft: '#e8f0fc',
    what: L('Бұл тест емес, танысу. Дұрыс не бұрыс жауап жоқ.', 'Это не тест, а знакомство. Правильных и неправильных ответов нет.', 'This is not a test but an introduction. There are no right or wrong answers.'),
    finds: L('Саған қай пән ұнайды, бос уақытта не істейсің, болашақта кім болғың келеді.', 'Какие предметы тебе нравятся, чем занимаешься в свободное время, кем хочешь стать.', 'Which subjects you like, what you do in your free time and who you want to become.'),
    helps: L('Тесттер мінезіңді көрсетеді, ал анкета өз қалауыңды айтады. Екеуі қосылғанда ғана мамандық дұрыс шығады.', 'Тесты показывают характер, а анкета — твои собственные желания. Вместе они дают точный список профессий.', 'Tests show your character, the questionnaire shows your own wishes. Together they give a better list of careers.'),
    limit: L('Ойың өзгерсе, профориентологыңа айт.', 'Если передумаешь, скажи профориентологу.', 'If you change your mind, tell your counsellor.'),
  },
  types16: {
    color: '#6d4bc3', dark: '#3f2a80', soft: '#f0ebfb',
    what: L('Интернетте MBTI деп аталатын тестке ұқсас. Негізі психолог Карл Юнгтің ойынан шыққан, кейін оны Изабель Майерс пен Кэтрин Бриггс дамытқан. Мұндағы сұрақтарды өзіміз жаздық.', 'Похож на тест, который в интернете называют MBTI. Он вырос из идей психолога Карла Юнга, их развили Изабель Майерс и Кэтрин Бриггс. Вопросы здесь написаны нами.', 'Similar to the test known online as MBTI. It grew from the ideas of psychologist Carl Jung, developed by Isabel Myers and Katharine Briggs. The questions here are our own.'),
    finds: L('Адамдармен жүргенді ме, жалғыз отырғанды ма ұнататыныңды, неге сенетініңді, қалай шешетініңді, жоспарды жақсы көретін-көрмейтініңді білесің.', 'Откуда берёшь силы, чему доверяешь, как принимаешь решения и любишь ли планы.', 'Where you get your energy, what you trust, how you decide and whether you like plans.'),
    helps: L('Қандай ортада оқу мен жұмыс жеңіл болатынын, адамдар сені неге кейде түсінбейтінін көресің. Мамандықтар тізіміне Холланд тестімен тең әсер етеді.', 'Увидишь, в какой обстановке тебе легче учиться и работать и почему люди иногда тебя не понимают. На список профессий влияет наравне с тестом Холланда.', 'You see where study and work feel easier and why people sometimes misread you. It shapes your list of careers as much as the Holland test.'),
    limit: L('Адам 16 қорапқа сыймайды, ғалымдар бұл үлгіні сол үшін сынайды. Нәтижені өзіңмен салыстырып оқы.', 'Человек не помещается в 16 коробочек, за это модель критикуют учёные. Читай результат и сверяй с собой.', 'People do not fit into 16 boxes, and scientists criticise the model for that. Compare the result with yourself.'),
  },
  gardner: {
    color: '#d97a16', dark: '#8a4708', soft: '#fdf1e2',
    what: L('Америкалық психолог Говард Гарднердің 1983 жылғы ойына сүйенеді: адам тек есеппен ғана ақылды болмайды, ақылдың түрі көп.', 'Основан на идее американского психолога Говарда Гарднера (1983): ум бывает разным, а не только математическим.', 'Based on an idea of the American psychologist Howard Gardner (1983): there are many ways to be smart, not only maths.'),
    finds: L('Тоғыз қабілеттің қайсысы саған жақын: сөз, сан, сурет, қимыл, музыка, адам, өзің, табиғат, өмірдің мәні.', 'Какая из девяти способностей тебе ближе: слово, число, образ, движение, музыка, люди, ты сам, природа, смысл жизни.', 'Which of nine abilities is closest to you: words, numbers, images, movement, music, people, yourself, nature, meaning.'),
    helps: L('Сабақты қалай оқысаң, тез түсінетініңді білесің.', 'Узнаешь, как тебе быстрее понимать уроки.', 'You learn which way of studying works faster for you.'),
    limit: L('Бұл IQ тесті емес. Мұнда өзіңді өзің бағалайсың, қабілетті тәжірибе өсіреді.', 'Это не тест IQ. Здесь ты сам себя оцениваешь, а способности растут от практики.', 'This is not an IQ test. You rate yourself, and abilities grow with practice.'),
  },
  riasec: {
    color: '#0f8a7e', dark: '#07544d', soft: '#e3f5f3',
    what: L('Америкалық психолог Джон Холландтың тесті. Мамандық таңдауда әлемде ең көп қолданылатын үлгінің бірі.', 'Модель американского психолога Джона Холланда. Одна из самых известных в мире для выбора профессии.', 'The model of American psychologist John Holland, one of the best known in the world for choosing a career.'),
    finds: L('Саған қай іс қызық: қолмен жасау, зерттеу, шығармашылық, адамға көмек, басқару немесе реттеу.', 'Какое дело тебе интересно: мастерить, исследовать, творить, помогать, руководить или наводить порядок.', 'Which activity interests you: making, researching, creating, helping, leading or organising.'),
    helps: L('Мамандықтар тізіміне ең көп әсер ететін екі тесттің бірі. Екіншісі «16 тұлға типі».', 'Один из двух тестов, которые сильнее всего влияют на список профессий. Второй — «16 типов личности».', 'One of the two tests that shape your list of careers most. The other is the 16 personality types.'),
    limit: L('Тест қызығуды көрсетеді, қолыңнан келетінін емес. Ұнаған істі алдымен байқап көр.', 'Тест показывает интерес, а не умение. Сначала попробуй то, что понравилось.', 'It shows interest, not skill. Try what you liked first.'),
  },
  enneagram: {
    color: '#c43d63', dark: '#7c1f3a', soft: '#fcebf0',
    what: L('Адамды тоғыз түрге бөлетін танымал жүйе. Ол «қалай істейсің?» емес, «не үшін істейсің?» деген сұраққа жауап іздейді.', 'Популярная система из девяти типов. Её вопрос не «как ты поступаешь?», а «ради чего?».', 'A popular system of nine types. It asks not how you act but why.'),
    finds: L('Саған не күш беретінін, неден қорқатыныңды, шаршасаң қалай өзгеретініңді.', 'Что даёт тебе силы, чего ты боишься и как меняешься, когда устаёшь.', 'What gives you strength, what you fear and how you change when tired.'),
    helps: L('Өз қылығыңның себебін түсінесің және жұмыстан не күтетініңді айта аласың.', 'Поймёшь причины своих поступков и сможешь сказать, чего ждёшь от работы.', 'You understand why you act as you do and what you expect from work.'),
    limit: L('Бұл жүйені ғылым толық дәлелдемеген. Оны өзің туралы ойлануға себеп деп қабылда.', 'Наука эту систему до конца не подтвердила. Относись к ней как к поводу подумать о себе.', 'Science has not fully confirmed this system. Treat it as a reason to think about yourself.'),
  },
  personality: {
    color: '#2b7fb0', dark: '#164a6b', soft: '#e6f2f9',
    what: L('Психологтар «Үлкен бестік» деп атайтын үлгі. Мінезді зерттеуде ең жақсы тексерілген үлгілердің бірі.', 'Модель, которую психологи называют «Большой пятёркой». Одна из лучше всего проверенных в изучении характера.', 'The model psychologists call the Big Five, one of the best tested in the study of character.'),
    finds: L('Бес қасиетің қаншалықты екенін көресің: көпшілдік, мейірім, жинақылық, сабыр, қиял.', 'Пять сторон: общительность, доброта, собранность, спокойствие, воображение.', 'Five sides: sociability, kindness, self-discipline, calm and imagination.'),
    helps: L('Саған қандай тәртіп, қандай ұжым, қандай жүктеме жарайтынын көресің.', 'Увидишь, какой режим, коллектив и нагрузка тебе подходят.', 'You see which routine, team and workload suit you.'),
    limit: L('Мінез өседі: бір жылдан кейін нәтиже басқа болуы мүмкін.', 'Характер растёт: через год результат может быть другим.', 'Character grows: a year later the result may differ.'),
  },
  klimov: {
    color: '#3f8f3a', dark: '#24591f', soft: '#eaf6e9',
    what: L('Психолог Евгений Климовтың тесті. Ол барлық мамандықты бес топқа бөлген.', 'Тест психолога Евгения Климова. Он разделил все профессии на пять групп.', 'A test by psychologist Evgeny Klimov, who sorted all careers into five groups.'),
    finds: L('Немен жұмыс істеген ұнайтынын: адам, техника, табиғат, сан мен мәтін, өнер.', 'С чем тебе нравится работать: люди, техника, природа, числа и тексты, искусство.', 'What you like to work with: people, technology, nature, numbers and texts, or art.'),
    helps: L('Мамандықтың үлкен тобын тез таңдайсың.', 'Быстро выберешь большую группу профессий.', 'You quickly choose a broad group of careers.'),
    limit: L('Көп мамандықта екі-үш топ қатар кездеседі.', 'Во многих профессиях сочетаются две-три группы.', 'Many careers combine two or three groups.'),
  },
  egogram: {
    color: '#b0476f', dark: '#6b2441', soft: '#fbebf2',
    what: L('Психиатр Эрик Бернның ойынан шыққан: әр адамның ішінде «Ата-ана», «Ересек» және «Бала» бар.', 'Выросла из идеи психиатра Эрика Берна: в каждом живут «Родитель», «Взрослый» и «Ребёнок».', 'Grew from psychiatrist Eric Berne’s idea that a Parent, an Adult and a Child live in each of us.'),
    finds: L('Адаммен сөйлескенде қай дауысың жиі шығатынын.', 'Какой голос чаще звучит, когда ты общаешься.', 'Which voice speaks most when you talk to people.'),
    helps: L('Неге кейде ұрысып қалатыныңды түсініп, басқаша сөйлеп көресің.', 'Поймёшь, почему случаются ссоры, и попробуешь говорить иначе.', 'You see why quarrels happen and can try speaking differently.'),
    limit: L('Үйде, мектепте, достармен бірге жауабың әртүрлі болуы мүмкін.', 'Дома, в школе и с друзьями ответы могут отличаться.', 'Answers may differ at home, at school and with friends.'),
  },
  motivation: {
    color: '#cf5a1d', dark: '#82330b', soft: '#fdeee6',
    what: L('Сені іске не итермелейтіні туралы қысқа сауалнама. Сұрақтарын өзіміз жаздық.', 'Короткий опрос о том, что подталкивает тебя к делу. Вопросы написаны нами.', 'A short survey about what pushes you to act. The questions are our own.'),
    finds: L('Қызық, өсу, пайда, мақтау, сынақ — қайсысы саған көбірек күш береді.', 'Что даёт больше сил: интерес, рост, польза, признание или вызов.', 'What gives you most energy: interest, growth, usefulness, recognition or challenge.'),
    helps: L('Қызықсыз сабаққа қалай кірісуге болатынын табасың.', 'Найдёшь, как взяться даже за скучный урок.', 'You find a way into even a boring lesson.'),
    limit: L('Көңіл күйге қарай өзгереді.', 'Зависит от настроения.', 'It changes with your mood.'),
  },
  values: {
    color: '#1b87a6', dark: '#0d5065', soft: '#e4f4f8',
    what: L('Жұмыстан не күтетінің туралы қысқа сауалнама. Сұрақтарын өзіміз жаздық.', 'Короткий опрос о том, чего ты ждёшь от работы. Вопросы написаны нами.', 'A short survey about what you expect from work. The questions are our own.'),
    finds: L('Еркіндік, тұрақтылық, пайда, табыс, даму — қайсысы бірінші орында.', 'Что на первом месте: свобода, стабильность, польза, доход или развитие.', 'What comes first: freedom, stability, usefulness, income or growth.'),
    helps: L('Екі мамандықтың арасында қалсаң, осы тізім шешуге көмектеседі.', 'Поможет выбрать, если сомневаешься между двумя профессиями.', 'It helps when you hesitate between two careers.'),
    limit: L('Өмір өзгерсе, маңызды нәрсе де ауысады.', 'Меняется жизнь, меняется и важное.', 'As life changes, so does what matters.'),
  },
  work_prefs: {
    color: '#3c7a80', dark: '#1f474b', soft: '#e7f3f4',
    what: L('Болашақ жұмысың туралы қысқа сауалнама. Сұрақтарын өзіміз жаздық.', 'Короткий опрос о твоём будущем рабочем дне. Вопросы написаны нами.', 'A short survey about your future working day. The questions are our own.'),
    finds: L('Саған қандай жұмыс жайлы: топпен бе, жалғыз ба, қозғалысы көп пе, ережесі анық па, әлде өзің басқаратын ба.', 'Что удобнее: команда, работа в одиночку, движение или чёткий порядок.', 'What suits you: a team, working alone, movement or a clear order.'),
    helps: L('Бір мамандықпен әр жерде жұмыс істеуге болады. Соның қайсысы саған жайлы екенін білесің.', 'Выберешь подходящее место внутри одной профессии.', 'You choose the right place within one career.'),
    limit: L('Жұмыс істеп көргенде ойың өзгеруі мүмкін, ол қалыпты.', 'Пока не поработаешь, всего не узнаешь.', 'You cannot know everything before trying real work.'),
  },
  abilities: {
    color: '#4b8b2b', dark: '#2a5314', soft: '#edf6e7',
    what: L('Қазір қолыңнан не келетіні туралы қысқа сауалнама. Сұрақтарын өзіміз жаздық.', 'Короткий опрос о том, что ты уже умеешь. Вопросы написаны нами.', 'A short survey about what you can already do. The questions are our own.'),
    finds: L('Бес дағдың: талдау, сөйлесу, қол еңбегі, шығармашылық, ұйымдастыру.', 'Пять навыков: анализ, общение, работа руками, творчество, организация.', 'Five skills: analysis, communication, practical work, creativity and organising.'),
    helps: L('Қай дағдыны өсіру керегін көресің.', 'Увидишь, какой навык стоит развивать.', 'You see which skill to grow.'),
    limit: L('Өз бағаң кейде тым қатал, кейде тым жұмсақ болады.', 'Своя оценка бывает слишком строгой или слишком мягкой.', 'Self-rating can be too strict or too generous.'),
  },
  psychotype: {
    color: '#7a4a9e', dark: '#48275f', soft: '#f3ebf8',
    what: L('Психиатр Виктор Пономаренконың мінезді жеті түрге бөлетін тәсіліне сүйенеді.', 'Опирается на методику «7 радикалов» психиатра Виктора Пономаренко. Радикал — это устойчивая черта поведения.', 'Based on the “7 radicals” of psychiatrist Viktor Ponomarenko. A radical is a stable habit of behaviour.'),
    finds: L('Мінезіңде қай қылық басым: жарқын, тәртіпті, мақсатшыл, жанашыр, ойшыл, шуақты, сақ.', 'Какая черта сильнее: яркость, порядок, цель, чуткость, мысль, веселье или осторожность.', 'Which trait is stronger: bright, orderly, driven, caring, thoughtful, cheerful or careful.'),
    helps: L('Адамдарға қалай көрінетініңді түсінесің.', 'Поймёшь, каким тебя видят люди.', 'You understand how people see you.'),
    limit: L('Бұл ауру анықтайтын тест емес. Ғылыми дәлелі де аз.', 'Это не медицинский тест, и научных подтверждений у него мало.', 'This is not a medical test, and its scientific support is limited.'),
  },
  qabilet: {
    color: '#1a6fae', dark: '#0d3f66', soft: '#e5f1fa',
    what: L('Әлеует – адамның бойындағы потенциал. Бұл – сол потенциалды тануға арналған өз тестіміз.', 'Әлеует по-казахски значит «потенциал». Это наш собственный тест, который помогает его узнать.', 'Әлеует is Kazakh for “potential”. This is our own test that helps you get to know it.'),
    finds: L('Қай таланттарың күшті екенін, саған не оңай келетінін және қай істе мықты бола алатыныңды көрсетеді.', 'Показывает, какие таланты у тебя сильнее, что даётся тебе легко и в каком деле ты можешь быть силён.', 'It shows which of your talents are strong, what comes easily to you and what you can be great at.'),
    helps: L('Потенциалыңды оқуда және мамандық таңдауда қалай қолдануға болатынын білесің.', 'Узнаешь, как использовать свой потенциал в учёбе и при выборе профессии.', 'You learn how to use your potential in study and in choosing a career.'),
    limit: L('Асықпай, шын жауап берсең ғана нәтиже дұрыс шығады.', 'Результат верен, только если отвечать честно.', 'The result is right only if you answer honestly.'),
  },
};
