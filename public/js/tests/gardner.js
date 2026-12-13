// BAĞYT · «Интеллект түрлері» — based on H. Gardner's theory of multiple intelligences.
// Original statements (10 per intelligence, 80 total). Theme: a galaxy of 8 planets.

const L = (kk, ru, en) => ({ kk, ru, en });

export const INTEL = {
  ling: { icon: '📖', color: '#e0793f', name: L('Тілдік', 'Лингвистический', 'Linguistic'),
    about: L('Сөзбен ойлайсың: оқу, жазу, әңгімелеу, тіл үйрену саған оңай.', 'Ты мыслишь словами: читать, писать, рассказывать и учить языки тебе легко.', 'You think in words: reading, writing, storytelling and languages come easily.'),
    study: L('Конспект жаз, тақырыпты басқаға айтып бер, аудиокітап тыңда.', 'Пиши конспекты, пересказывай тему другим, слушай аудиокниги.', 'Write notes, retell topics to others, listen to audiobooks.'),
    careers: L('Журналист, аудармашы, заңгер, мұғалім, копирайтер, редактор, дипломат', 'Журналист, переводчик, юрист, учитель, копирайтер, редактор, дипломат', 'Journalist, translator, lawyer, teacher, copywriter, editor, diplomat') },
  logic: { icon: '🧮', color: '#3b7dd8', name: L('Логикалық-математикалық', 'Логико-математический', 'Logical-mathematical'),
    about: L('Заңдылық, сан, себеп-салдарды тез көресің. Есеп пен эксперимент — сенің әлемің.', 'Ты быстро видишь закономерности, числа, причины и следствия. Задачи и эксперименты — твой мир.', 'You quickly see patterns, numbers and cause and effect. Problems and experiments are your world.'),
    study: L('Тақырыпты кесте мен схемаға сал, «неге?» деп сұра, есеп шығарып бекіт.', 'Превращай тему в таблицы и схемы, спрашивай «почему?», закрепляй задачами.', 'Turn topics into tables and diagrams, ask “why?”, practise with problems.'),
    careers: L('Бағдарламашы, инженер, деректер талдаушысы, экономист, физик, аудитор, ғалым', 'Программист, инженер, аналитик данных, экономист, физик, аудитор, учёный', 'Programmer, engineer, data analyst, economist, physicist, auditor, scientist') },
  space: { icon: '🎨', color: '#9b59d0', name: L('Кеңістіктік-визуалды', 'Пространственно-визуальный', 'Visual-spatial'),
    about: L('Бейнемен ойлайсың: сурет, карта, форма, түс. Затты ойша айналдырып көре аласың.', 'Ты мыслишь образами: рисунок, карта, форма, цвет. Можешь мысленно вращать предметы.', 'You think in images — drawings, maps, shapes, colours — and can rotate objects in your mind.'),
    study: L('Ментальді карта сыз, түсті маркер қолдан, видео мен инфографика көр.', 'Рисуй ментальные карты, используй цветные маркеры, смотри видео и инфографику.', 'Draw mind maps, use colour markers, watch videos and infographics.'),
    careers: L('Сәулетші, дизайнер, инженер-конструктор, суретші, 3D-модельер, ұшқыш, хирург', 'Архитектор, дизайнер, инженер-конструктор, художник, 3D-моделлер, пилот, хирург', 'Architect, designer, design engineer, artist, 3D modeller, pilot, surgeon') },
  body: { icon: '🤸', color: '#2fa77a', name: L('Дене-кинестетикалық', 'Телесно-кинестетический', 'Bodily-kinesthetic'),
    about: L('Қозғалыс пен қол арқылы үйренесің: спорт, би, құрастыру, қолөнер.', 'Ты учишься через движение и руки: спорт, танец, сборка, ремесло.', 'You learn through movement and your hands: sport, dance, building, crafts.'),
    study: L('Оқып жатып жүр, модель құрастыр, тәжірибе жаса, үзіліс жаса.', 'Двигайся во время учёбы, собирай модели, делай опыты, делай перерывы.', 'Move while studying, build models, do experiments, take breaks.'),
    careers: L('Спортшы, жаттықтырушы, хирург, құтқарушы, актер, механик, аспаз, физиотерапевт', 'Спортсмен, тренер, хирург, спасатель, актёр, механик, повар, физиотерапевт', 'Athlete, coach, surgeon, rescuer, actor, mechanic, chef, physiotherapist') },
  music: { icon: '🎵', color: '#e05a8a', name: L('Музыкалық', 'Музыкальный', 'Musical'),
    about: L('Ырғақ пен дыбысты жақсы сезесің, әуенді тез есте сақтайсың.', 'Ты тонко чувствуешь ритм и звук, быстро запоминаешь мелодии.', 'You feel rhythm and sound deeply and remember melodies quickly.'),
    study: L('Ережені ырғақпен жатта, фонда тыныш музыка қой, дыбыстап қайтала.', 'Запоминай правила ритмично, включай спокойную музыку фоном, повторяй вслух.', 'Memorise rules with rhythm, play calm background music, repeat aloud.'),
    careers: L('Музыкант, дыбыс режиссері, композитор, музыка мұғалімі, әнші, аудио-продюсер', 'Музыкант, звукорежиссёр, композитор, учитель музыки, певец, аудиопродюсер', 'Musician, sound engineer, composer, music teacher, singer, audio producer') },
  inter: { icon: '🤝', color: '#f0a12e', name: L('Тұлғааралық', 'Межличностный', 'Interpersonal'),
    about: L('Адамдарды түсінесің, оларды біріктіріп, көмектесе аласың. Командада жарқырайсың.', 'Ты понимаешь людей, умеешь объединять и помогать. Ты раскрываешься в команде.', 'You understand people, unite them and help them. You shine in a team.'),
    study: L('Топпен оқы, досыңа түсіндір, пікірталасқа қатыс.', 'Учись в группе, объясняй другу, участвуй в дискуссиях.', 'Study in groups, explain to a friend, join discussions.'),
    careers: L('Мұғалім, психолог, менеджер, HR-маман, дәрігер, әлеуметтік қызметкер, сату маманы', 'Учитель, психолог, менеджер, HR-специалист, врач, социальный работник, специалист по продажам', 'Teacher, psychologist, manager, HR specialist, doctor, social worker, salesperson') },
  intra: { icon: '🧘', color: '#5b6fd6', name: L('Тұлғаішілік', 'Внутриличностный', 'Intrapersonal'),
    about: L('Өзіңді жақсы білесің: сезімің, мақсатың, күшті және әлсіз жағың. Терең ойланасың.', 'Ты хорошо знаешь себя: свои чувства, цели, сильные и слабые стороны. Ты глубоко размышляешь.', 'You know yourself well — your feelings, goals, strengths and weaknesses. You reflect deeply.'),
    study: L('Жеке мақсат қой, күнделік жүргіз, тыныш жерде өз қарқыныңмен оқы.', 'Ставь личные цели, веди дневник, учись в тишине в своём темпе.', 'Set personal goals, keep a journal, study quietly at your own pace.'),
    careers: L('Психолог, жазушы, ғалым, философ, кәсіпкер, коуч, зерттеуші', 'Психолог, писатель, учёный, философ, предприниматель, коуч, исследователь', 'Psychologist, writer, scientist, philosopher, entrepreneur, coach, researcher') },
  nature: { icon: '🌿', color: '#5aa83a', name: L('Натуралистік', 'Натуралистический', 'Naturalist'),
    about: L('Табиғатты, жануар мен өсімдікті бақылап, топтастырғанды ұнатасың.', 'Ты любишь наблюдать за природой, животными и растениями и классифицировать их.', 'You love observing and classifying nature, animals and plants.'),
    study: L('Тақырыпты топтарға бөл, далада бақыла, табиғаттағы мысалды ізде.', 'Раскладывай тему по группам, наблюдай на природе, ищи примеры в природе.', 'Sort topics into groups, observe outdoors, look for examples in nature.'),
    careers: L('Эколог, биолог, ветеринар, агроном, геолог, фармацевт, ландшафт дизайнері', 'Эколог, биолог, ветеринар, агроном, геолог, фармацевт, ландшафтный дизайнер', 'Ecologist, biologist, vet, agronomist, geologist, pharmacist, landscape designer') },
  exist: { icon: '🌠', color: '#22a6c9', name: L('Экзистенциалдық', 'Экзистенциальный', 'Existential'),
    about: L('Өмірдің мәні, әлемнің құрылысы, адамның орны туралы терең сұрақтар қоясың.', 'Ты задаёшь глубокие вопросы о смысле жизни, устройстве мира и месте человека в нём.', 'You ask deep questions about the meaning of life, the universe and our place in it.'),
    study: L('', '', ''), careers: L('', '', '') },
};
const KEYS = Object.keys(INTEL);

// 10 statements per intelligence
const ITEMS = {
  ling: [
    ['Кітап оқығанды ұнатамын, оқыған соң оны басқаға қызықты етіп айтып бере аламын.', 'Люблю читать и могу интересно пересказать прочитанное.', 'I enjoy reading and can retell what I read in an interesting way.'],
    ['Шығарма немесе эссе жазу маған оңай.', 'Мне легко писать сочинения и эссе.', 'Writing essays comes easily to me.'],
    ['Жаңа сөздерді тез есте сақтаймын.', 'Я быстро запоминаю новые слова.', 'I remember new words quickly.'],
    ['Сөз ойындарын, жұмбақ пен ребусты ұнатамын.', 'Люблю игры со словами, загадки и ребусы.', 'I like word games, riddles and puzzles with words.'],
    ['Ойымды сөзбен дәл жеткізе аламын.', 'Я могу точно выразить мысль словами.', 'I can express my thoughts precisely in words.'],
    ['Шет тілін үйрену маған қызық.', 'Мне интересно изучать иностранные языки.', 'Learning foreign languages interests me.'],
    ['Дауда өз пікірімді сөзбен дәлелдей аламын.', 'В споре я умею словами доказать свою точку зрения.', 'In a debate I can argue my point well with words.'],
    ['Өлең, мақал-мәтел немесе дәйексөзді оңай жаттаймын.', 'Мне легко запоминать стихи, пословицы и цитаты.', 'I easily memorise poems, proverbs and quotes.'],
    ['Сабақта жазбаша тапсырма ауызша тапсырмадан жеңіл.', 'Письменные задания даются мне легче устных.', 'Written tasks are easier for me than oral ones.'],
    ['Әңгіме, блог не пост жазып көргім келеді немесе жазамын.', 'Я пишу или хотел бы писать рассказы, блог или посты.', 'I write, or would like to write, stories, a blog or posts.'],
  ],
  logic: [
    ['Математикалық есептерді шығарғанды ұнатамын.', 'Мне нравится решать математические задачи.', 'I enjoy solving maths problems.'],
    ['Бір нәрсенің неге солай болатынын білмей тынышталмаймын.', 'Не успокоюсь, пока не пойму, почему что-то происходит.', 'I can’t rest until I understand why something happens.'],
    ['Логикалық ойындар (шахмат, судоку) маған ұнайды.', 'Мне нравятся логические игры (шахматы, судоку).', 'I like logic games (chess, sudoku).'],
    ['Деректерді салыстырып, заңдылық табамын.', 'Сравнивая данные, я нахожу закономерности.', 'I find patterns when comparing data.'],
    ['Тәжірибе жасап, болжамымды тексергенді ұнатамын.', 'Люблю ставить опыты и проверять свои гипотезы.', 'I like running experiments to test my guesses.'],
    ['Ойша есептеу маған жеңіл.', 'Мне легко считать в уме.', 'Mental maths is easy for me.'],
    ['Жоспар құрғанда әр қадамды ретімен ойластырамын.', 'Составляя план, продумываю шаги по порядку.', 'When planning, I think through each step in order.'],
    ['Ғылыми жаңалықтар мен ашылымдар қызықтырады.', 'Меня интересуют научные новости и открытия.', 'Scientific news and discoveries interest me.'],
    ['Бағдарламалау немесе алгоритм құру маған қызық.', 'Мне интересно программировать или составлять алгоритмы.', 'I find coding or building algorithms interesting.'],
    ['Біреу логикасыз сөйлесе, бірден байқаймын.', 'Сразу замечаю, если кто-то рассуждает нелогично.', 'I notice right away when someone’s reasoning is illogical.'],
  ],
  space: [
    ['Сызба, карта, схеманы мәтіннен оңай түсінемін.', 'Чертежи, карты и схемы мне понятнее текста.', 'Drawings, maps and diagrams are easier for me than text.'],
    ['Сурет салғанды немесе дизайн жасағанды ұнатамын.', 'Люблю рисовать или придумывать дизайн.', 'I enjoy drawing or designing things.'],
    ['Затты ойша әр қырынан айналдырып көре аламын.', 'Могу мысленно повернуть предмет и рассмотреть со всех сторон.', 'I can rotate an object in my mind and see it from all sides.'],
    ['Бір рет барған жердің жолын оңай табамын.', 'Легко нахожу дорогу туда, где был один раз.', 'I easily find my way to places I’ve been once.'],
    ['Түс пен пішіннің үйлесімін бірден байқаймын.', 'Сразу замечаю, как сочетаются цвета и формы.', 'I immediately notice how colours and shapes go together.'],
    ['Конструктор, Lego немесе 3D-модель құрастыру ұнайды.', 'Нравится собирать конструктор, Lego или 3D-модели.', 'I like building with Lego or making 3D models.'],
    ['Оқығанымды есте сақтау үшін көз алдыма сурет елестетемін.', 'Чтобы запомнить прочитанное, я представляю картинку.', 'To remember what I read, I picture it in my mind.'],
    ['Бөлмені немесе затты қалай әдемі орналастыруға болатынын ойлаймын.', 'Я думаю, как красиво расставить вещи или оформить комнату.', 'I think about how to arrange things or a room beautifully.'],
    ['Фотосурет түсіргенде ракурс пен композицияға мән беремін.', 'Когда фотографирую, обращаю внимание на ракурс и композицию.', 'When I take photos I pay attention to angle and composition.'],
    ['Дәптерімнің шетіне сурет, белгілер салып отырамын.', 'Рисую картинки и узоры на полях тетради.', 'I doodle pictures and patterns in my notebook margins.'],
  ],
  body: [
    ['Ұзақ уақыт бір орында отыру маған қиын.', 'Мне трудно долго сидеть на одном месте.', 'It’s hard for me to sit still for long.'],
    ['Спортпен немесе бимен айналысқанды ұнатамын.', 'Люблю заниматься спортом или танцами.', 'I enjoy sport or dance.'],
    ['Бір нәрсені өз қолыммен жасап көргенде жақсы үйренемін.', 'Лучше всего учусь, когда делаю что-то своими руками.', 'I learn best by doing things with my hands.'],
    ['Жаңа қимылды (жаттығу, би) тез қайталай аламын.', 'Быстро повторяю новые движения (упражнения, танец).', 'I can copy new movements (exercises, dance) quickly.'],
    ['Құралмен жұмыс істеу, жөндеу маған қызық.', 'Мне интересно работать с инструментами и чинить вещи.', 'Working with tools and fixing things interests me.'],
    ['Сөйлегенде қолыммен көп ым-ишара жасаймын.', 'Когда говорю, много жестикулирую.', 'I use a lot of gestures when I talk.'],
    ['Бір нәрсені түсіндіргенде көрсетіп, қимылмен жеткізгенді ұнатамын.', 'Объясняя, люблю показывать движениями.', 'When explaining, I like to show it with movement.'],
    ['Ойын-жарыстарда, эстафетада өзімді еркін сезінемін.', 'В подвижных играх и эстафетах я чувствую себя свободно.', 'I feel at ease in active games and relay races.'],
    ['Ұсақ, дәл қол жұмысы (тігу, құрастыру, жапсыру) маған жақсы беріледі.', 'Мне хорошо даётся тонкая ручная работа (шитьё, сборка, моделирование).', 'I’m good at fine hand work — sewing, assembling, modelling.'],
    ['Денемнің күйін (шаршау, күш, тепе-теңдік) жақсы сезінемін.', 'Я хорошо чувствую своё тело (усталость, силу, равновесие).', 'I sense my body well — tiredness, strength, balance.'],
  ],
  music: [
    ['Әуенді бір-екі рет естігеннен-ақ есте сақтаймын.', 'Запоминаю мелодию, услышав её раз-два.', 'I remember a melody after hearing it once or twice.'],
    ['Музыкасыз күнімді елестете алмаймын.', 'Не представляю свой день без музыки.', 'I can’t imagine my day without music.'],
    ['Жалған нотаны немесе ырғақтың бұзылғанын бірден сеземін.', 'Сразу слышу фальшивую ноту или сбитый ритм.', 'I immediately notice a wrong note or a broken rhythm.'],
    ['Музыкалық аспапта ойнаймын немесе үйренгім келеді.', 'Играю на музыкальном инструменте или хочу научиться.', 'I play an instrument or want to learn.'],
    ['Оқып отырғанда әуен ырғағымен қолымды қағып отырамын.', 'Во время занятий отстукиваю ритм.', 'I tap rhythms while I study.'],
    ['Дыбыстарға (құс, жаңбыр, қала шуы) мән беремін.', 'Обращаю внимание на звуки (птицы, дождь, шум города).', 'I pay attention to sounds — birds, rain, city noise.'],
    ['Көңіл күйіме қарай музыка таңдаймын.', 'Я выбираю музыку под своё настроение.', 'I choose music to match my mood.'],
    ['Ән айтқанды немесе ырғақ ойнағанды ұнатамын.', 'Люблю петь или отбивать ритм.', 'I like singing or keeping a beat.'],
    ['Адамдарды дауысының ерекшелігінен ажыратамын.', 'Узнаю людей по особенностям голоса.', 'I can recognise people by their voices.'],
    ['Фильмде фондағы музыка маған қатты әсер етеді.', 'Музыка в фильмах сильно на меня влияет.', 'Background music in films affects me strongly.'],
  ],
  inter: [
    ['Достарым мәселесін айтып, менен кеңес сұрайды.', 'Друзья делятся со мной проблемами и просят совета.', 'Friends share problems with me and ask for advice.'],
    ['Топпен жұмыс істегенде өзімді жайлы сезінемін.', 'Мне комфортно работать в группе.', 'I feel comfortable working in a group.'],
    ['Адамның көңіл күйін оның сөзінсіз-ақ түсінемін.', 'Понимаю настроение человека без слов.', 'I understand people’s moods without words.'],
    ['Дауласқан адамдарды татуластыра аламын.', 'Умею мирить поссорившихся.', 'I can make peace between people who argue.'],
    ['Іс-шара ұйымдастыру маған ұнайды.', 'Мне нравится организовывать мероприятия.', 'I enjoy organising events.'],
    ['Басқаға бір нәрсе үйрету мені қуантады.', 'Мне приятно учить других.', 'Teaching others makes me happy.'],
    ['Жаңа сыныпқа келген оқушыға бірінші болып көмектесемін.', 'Я первым помогаю новенькому в классе.', 'I’m the first to help a new student in class.'],
    ['Адамдарды бір іске жұмылдыра аламын.', 'Я умею вовлечь людей в общее дело.', 'I can get people involved in a shared task.'],
    ['Біреумен сөйлескенде оның не ойлап тұрғанын болжай аламын.', 'В разговоре я могу угадать, о чём думает собеседник.', 'In conversation I can guess what the other person thinks.'],
    ['Волонтерлік немесе қоғамдық істерге қатысқым келеді.', 'Мне хочется участвовать в волонтёрстве или общественных делах.', 'I want to take part in volunteering or community work.'],
  ],
  intra: [
    ['Өзімнің не қалайтынымды және неге екенін жақсы білемін.', 'Я хорошо знаю, чего хочу и почему.', 'I know well what I want and why.'],
    ['Ойланып, жалғыз уақыт өткізу маған қажет.', 'Мне нужно время побыть одному и подумать.', 'I need time alone to think.'],
    ['Өз сезімдерімді түсініп, атай аламын.', 'Я понимаю и могу назвать свои чувства.', 'I understand and can name my feelings.'],
    ['Өзіме мақсат қойып, оған өз бетімше жетемін.', 'Ставлю себе цели и сам их достигаю.', 'I set goals and reach them on my own.'],
    ['Қателігімнен сабақ алып, өзімді талдаймын.', 'Анализирую себя и учусь на своих ошибках.', 'I reflect on myself and learn from mistakes.'],
    ['Күнделік жүргізу немесе ойымды жазып отыру ұнайды.', 'Мне нравится вести дневник или записывать мысли.', 'I like keeping a journal or writing down thoughts.'],
    ['Шешім қабылдамас бұрын өз ішімде ой елегінен өткіземін.', 'Прежде чем решить, я всё обдумываю наедине с собой.', 'Before deciding I think it over on my own.'],
    ['Көңіл күйім неге өзгергенін түсіне аламын.', 'Я понимаю, почему у меня меняется настроение.', 'I understand why my mood changes.'],
    ['Өз құндылықтарым мен принциптерім нақты.', 'У меня есть чёткие ценности и принципы.', 'I have clear values and principles.'],
    ['Басқалардың пікіріне емес, өз шешіміме сенемін.', 'Я больше доверяю своему решению, чем мнению других.', 'I trust my own decision more than others’ opinions.'],
  ],
  nature: [
    ['Жануарларға қарағанды немесе күткенді ұнатамын.', 'Люблю наблюдать за животными или ухаживать за ними.', 'I like watching or caring for animals.'],
    ['Табиғатта, далада болғанда өзімді жақсы сезінемін.', 'На природе я чувствую себя хорошо.', 'I feel good outdoors in nature.'],
    ['Өсімдік, тас, жәндіктердің түрін ажырата аламын.', 'Различаю виды растений, камней, насекомых.', 'I can tell types of plants, stones and insects apart.'],
    ['Ауа райы мен табиғаттағы өзгерістерді байқаймын.', 'Замечаю изменения погоды и природы.', 'I notice changes in weather and nature.'],
    ['Экология мәселелері мені алаңдатады.', 'Меня волнуют проблемы экологии.', 'Environmental problems concern me.'],
    ['Заттарды ортақ белгісі бойынша топтастырғанды ұнатамын.', 'Люблю группировать вещи по общим признакам.', 'I like sorting things by common features.'],
    ['Үйде гүл өсіргенді немесе бақшада жұмыс істегенді ұнатамын.', 'Мне нравится выращивать цветы или работать в саду.', 'I like growing plants or working in a garden.'],
    ['Табиғат туралы деректі фильмдерді қызыға көремін.', 'С интересом смотрю документальные фильмы о природе.', 'I enjoy nature documentaries.'],
    ['Жұлдыздарға, бұлттарға, табиғат құбылыстарына қарап ойланамын.', 'Люблю смотреть на звёзды, облака, природные явления.', 'I like watching stars, clouds and natural phenomena.'],
    ['Қоқысты сұрыптап, табиғатты қорғауға тырысамын.', 'Я сортирую мусор и стараюсь беречь природу.', 'I sort waste and try to protect nature.'],
  ],
  exist: [
    ['«Мен неге өмір сүремін?» деген сұрақ туралы жиі ойланамын.', 'Я часто думаю над вопросом «зачем я живу?».', 'I often think about why I exist.'],
    ['Ғарыш, уақыт, шексіздік туралы ойлау мені қызықтырады.', 'Меня увлекают мысли о космосе, времени и бесконечности.', 'Thinking about space, time and infinity fascinates me.'],
    ['Жақсылық пен жамандық, әділдік туралы пікірталас ұнайды.', 'Мне нравятся споры о добре, зле и справедливости.', 'I enjoy discussing good, evil and justice.'],
    ['Философиялық кітаптар мен ұлы адамдардың өмірі қызықты.', 'Мне интересны философские книги и жизнь великих людей.', 'Philosophy books and great people’s lives interest me.'],
    ['Бір оқиғаның терең мағынасын іздеймін.', 'Я ищу глубокий смысл в событиях.', 'I look for the deeper meaning in events.'],
    ['Адамзаттың болашағы туралы ойланамын.', 'Я размышляю о будущем человечества.', 'I think about the future of humanity.'],
    ['Сұраққа жауап бергенде «бұл не үшін маңызды?» деп те ойлаймын.', 'Отвечая на вопрос, думаю ещё и «почему это важно?».', 'When answering, I also ask “why does this matter?”.'],
    ['Басқа мәдениеттер мен діндердің дүниетанымы қызықтырады.', 'Мне интересно мировоззрение других культур и религий.', 'Other cultures’ and religions’ worldviews interest me.'],
    ['Табиғат пен әлемнің үйлесімі мені таңғалдырады.', 'Меня восхищает гармония природы и мира.', 'The harmony of nature and the world amazes me.'],
    ['Өз өмірімде қандай із қалдыратынымды ойлаймын.', 'Я думаю о том, какой след оставлю в жизни.', 'I think about the mark I’ll leave on the world.'],
  ],
};

const STARS = [1, 2, 3, 4, 5].map((v) => ({ v, label: [L('Мүлде емес', 'Совсем нет', 'Not at all'), L('Аздап', 'Немного', 'A little'), L('Кейде', 'Иногда', 'Sometimes'), L('Көбіне', 'Часто', 'Often'), L('Дәл мен!', 'Точно я!', 'Totally me!')][v - 1] }));

const PLANETS = [
  ['🪐', L('Сатурн шеңбері', 'Кольца Сатурна', 'Saturn’s rings')], ['🌍', L('Жер орбитасы', 'Орбита Земли', 'Earth orbit')],
  ['🌕', L('Ай базасы', 'Лунная база', 'Moon base')], ['🔴', L('Марс шөлі', 'Пустыня Марса', 'Martian desert')],
  ['☄️', L('Комета ізі', 'След кометы', 'Comet trail')], ['🌀', L('Юпитер құйыны', 'Вихрь Юпитера', 'Jupiter storm')],
  ['💫', L('Астероид белдеуі', 'Пояс астероидов', 'Asteroid belt')], ['🌌', L('Құс жолы', 'Млечный путь', 'Milky Way')],
  ['🔭', L('Обсерватория', 'Обсерватория', 'Observatory')], ['✨', L('Жаңа жұлдыз', 'Новая звезда', 'New star')],
];

export const GARDNER = {
  key: 'gardner',
  theme: 'galaxy',
  guideImg: 'Rocket',
  title: L('Интеллект түрлері', 'Типы интеллекта', 'Multiple intelligences'),
  intro: L(
    'Әр адамның санасы — 9 планетадан тұратын жеке галактика. Біреуінде тілдік планета жарқырайды, біреуінде — музыкалық не логикалық. Әр тұжырымға 1-ден 5-ке дейін жұлдыз қой: ол сен туралы қаншалықты дұрыс? Соңында өз галактикаңның картасын көресің. 90 тұжырым, шамамен 13 минут.',
    'Разум каждого — это собственная галактика из 9 планет. У кого-то ярче всех сияет языковая планета, у кого-то — музыкальная или логическая. Ставь каждому утверждению от 1 до 5 звёзд: насколько это про тебя? В конце увидишь карту своей галактики. 90 утверждений, около 13 минут.',
    'Every mind is a galaxy of 9 planets. For some the language planet shines brightest, for others music or logic. Give each statement 1–5 stars: how true is it for you? At the end you’ll see your galaxy map. 90 statements, about 13 minutes.'),
  levels: (() => {
    const all = PLANETS.flatMap((_, li) => KEYS.map((k) => ({ id: `${k}${li}`, type: 'stars', required: true, options: STARS, intel: k, text: L(...ITEMS[k][li]) })));
    const T = [L('Ішкі планеталар', 'Внутренние планеты', 'Inner planets'), L('Астероид белдеуі', 'Пояс астероидов', 'Asteroid belt'), L('Алыс жұлдыздар', 'Далёкие звёзды', 'Distant stars')];
    const C = [L('Галактиканың үштен бірі жарқырады! Сәл демал.', 'Треть галактики засияла! Немного отдохни.', 'A third of your galaxy is shining! Take a short break.'), L('Тағы бір бөлігі ашылды — соңғы сапар қалды!', 'Открыта ещё часть — остался последний полёт!', 'Another part revealed — one last flight to go!'), L('Галактикаң толық жарқырады!', 'Твоя галактика сияет целиком!', 'Your whole galaxy is shining!')];
    return [0, 1, 2].map((li) => ({ id: 'g' + li, icon: ['🪐', '☄️', '✨'][li], badge: '⭐', title: T[li], cheer: C[li], q: all.slice(li * 30, li * 30 + 30) }));
  })(),
  score(answers) {
    const pct = {};
    for (const k of KEYS) {
      const vals = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => answers[k + i]).filter((v) => v != null);
      pct[k] = vals.length ? Math.round(((vals.reduce((a, b) => a + b, 0) / vals.length) - 1) / 4 * 100) : 0;
    }
    const top = [...KEYS].sort((a, b) => pct[b] - pct[a]);
    return { pct, top };
  },
};

// How each intelligence shows up at a high (70%+), medium (40–69%) and lower (<40%) level.
export const LEVEL_TEXT = {
  ling: {
    high: L('Сөз — сенің күшті құралың. Ойыңды еркін әрі әдемі жеткізесің, оқу мен жазу саған ләззат береді. Мұғалімдер шығармаңды мақтап, достарың сенен «қалай айтсам екен?» деп кеңес сұрауы мүмкін.', 'Слово — твой сильный инструмент. Ты свободно и красиво выражаешь мысли, чтение и письмо тебе в радость. Учителя могут хвалить твои сочинения, а друзья — спрашивать, «как лучше сказать?».', 'Words are your strong tool. You express yourself freely and beautifully and enjoy reading and writing. Teachers may praise your essays and friends ask you “how should I put this?”.'),
    mid: L('Сөйлеу мен жазуды жақсы меңгергенсің, бірақ бұл саған әрдайым шабыт бермейді. Қызықты тақырып болса, ойыңды анық жеткізесің. Көбірек оқу мен жазу бұл қабілетті тез күшейтеді.', 'Ты неплохо владеешь речью и письмом, но это не всегда тебя вдохновляет. На интересную тему ты выражаешься ясно. Больше чтения и письма быстро усилят этот навык.', 'You handle speaking and writing well, though it doesn’t always inspire you. On an interesting topic you express yourself clearly. More reading and writing will grow this fast.'),
    low: L('Ұзақ мәтін оқу не жазу саған қиын немесе жалықтыруы мүмкін — сен ақпаратты басқа жолмен (сурет, іс-әрекет, сан) жақсырақ қабылдайсың. Бұл кемшілік емес: қысқа конспект, аудио мен бейне саған көмектеседі.', 'Длинные тексты могут казаться тебе трудными или скучными — ты лучше воспринимаешь информацию иначе (картинки, действия, числа). Это не недостаток: помогут короткие конспекты, аудио и видео.', 'Long texts may feel hard or boring — you take in information better in other ways (images, action, numbers). That’s not a flaw: short notes, audio and video will help.') },
  logic: {
    high: L('Сенің санаң — нақты есептеу машинасы. Заңдылықты бірден көресің, есеп пен жұмбақ сені қызықтырады, «неге?» деген сұраққа жауап таппай тынышталмайсың. Ғылым, IT, инженерия саған табиғи жақын.', 'Твой ум — точная вычислительная машина. Ты сразу видишь закономерности, тебя увлекают задачи и головоломки, и ты не успокоишься, пока не ответишь на «почему?». Наука, IT и инженерия тебе естественно близки.', 'Your mind is a precise engine. You spot patterns instantly, love problems and puzzles, and can’t rest until you answer “why?”. Science, IT and engineering come naturally.'),
    mid: L('Логикалық есептерді шеше аласың, бірақ оларды тек қажет болғанда ғана шешесің. Нақты мысалмен түсіндірілсе, күрделі тақырыпты да меңгересің. Логикалық ойындар бұл қабілетті шыңдайды.', 'Ты умеешь решать логические задачи, но берёшься за них, когда нужно. С конкретными примерами осваиваешь и сложные темы. Логические игры отточат этот навык.', 'You can solve logic problems but do so mainly when needed. With concrete examples you master complex topics too. Logic games will sharpen this.'),
    low: L('Сандар мен формулалар саған қызық емес немесе қиын көрінуі мүмкін — сен әлемді сезім, бейне не адамдар арқылы көбірек түсінесің. Математиканы өмірлік мысалдармен, ойын арқылы үйренсең, әлдеқайда жеңіл болады.', 'Числа и формулы могут казаться тебе скучными или трудными — ты больше понимаешь мир через чувства, образы или людей. Математика станет легче через жизненные примеры и игры.', 'Numbers and formulas may seem dull or hard — you understand the world more through feelings, images or people. Maths gets easier through real-life examples and games.') },
  space: {
    high: L('Сен бейнемен ойлайсың: көз алдыңа сурет, сызба, бөлме жоспарын оңай елестетесің. Түс пен пішінді жақсы сезінесің, картадан жол табу, дизайн жасау саған оңай. Сәулет, дизайн, инженерия сенің бағытың болуы мүмкін.', 'Ты мыслишь образами: легко представляешь рисунок, чертёж, план комнаты. Хорошо чувствуешь цвет и форму, легко ориентируешься по карте и создаёшь дизайн. Архитектура, дизайн, инженерия могут быть твоим путём.', 'You think in pictures: you easily imagine drawings, plans and layouts, sense colour and form, read maps and design with ease. Architecture, design and engineering may be your path.'),
    mid: L('Схема мен суретті жақсы түсінесің, кейде өзің де сызып көресің. Көрнекі материал саған оқуды жеңілдетеді. Ментальді карта сызу бұл қабілетті дамытады.', 'Ты хорошо понимаешь схемы и картинки и иногда сам рисуешь. Наглядность облегчает тебе учёбу. Ментальные карты разовьют этот навык.', 'You understand diagrams and pictures well and sometimes draw yourself. Visuals make study easier. Mind maps will develop this further.'),
    low: L('Сызба мен картаны түсіну, затты ойша айналдыру саған қиынырақ болуы мүмкін — сен ақпаратты сөз не іс-әрекет арқылы жақсы қабылдайсың. Түрлі-түсті белгілер мен қарапайым сызбалар қолдансаң, бұл қабілет біртіндеп өседі.', 'Чертежи и карты, мысленное вращение предметов могут даваться тебе сложнее — ты лучше воспринимаешь через слова или действия. Цветные пометки и простые схемы постепенно разовьют этот навык.', 'Diagrams, maps and mental rotation may be harder for you — you take things in better through words or action. Colour coding and simple sketches will gradually build this.') },
  body: {
    high: L('Сен қозғалыс арқылы үйренесің: қолмен жасап, денемен сезінгенде бәрі есте қалады. Спорт, би, құрастыру саған оңай, ұзақ отыру қиын. Қолыңнан іс келеді — бұл үлкен күш.', 'Ты учишься через движение: всё запоминается, когда делаешь руками и чувствуешь телом. Спорт, танцы, сборка даются легко, а долго сидеть трудно. У тебя золотые руки — это большая сила.', 'You learn through movement: things stick when you do them with your hands and body. Sport, dance and building come easily; sitting still is hard. Skilled hands are a real strength.'),
    mid: L('Қозғалыс пен қол жұмысы саған жат емес, бірақ ол басты қабілетің емес. Тәжірибелік сабақтарда жақсы нәтиже көрсетесің. Оқу кезінде қысқа қозғалыс үзілістері пайдалы.', 'Движение и ручной труд тебе не чужды, но это не главный твой талант. На практических занятиях ты показываешь хорошие результаты. Короткие разминки во время учёбы полезны.', 'Movement and hands-on work suit you, though they aren’t your main gift. You do well in practical lessons. Short movement breaks while studying help.'),
    low: L('Ақпаратты қозғалыстан гөрі ойлау, тыңдау не көру арқылы қабылдайсың. Спорт не қол жұмысы саған ерекше қызық болмауы мүмкін. Дегенмен денсаулық пен зейін үшін күнделікті қозғалыс пайдалы.', 'Ты воспринимаешь информацию больше через мышление, слух или зрение, чем через движение. Спорт и ручной труд могут быть тебе не особенно интересны. Но ежедневное движение полезно для здоровья и концентрации.', 'You take in information more by thinking, listening or seeing than by moving. Sport or crafts may not excite you. Still, daily movement helps health and focus.') },
  music: {
    high: L('Сенде музыкалық құлақ бар: әуенді тез ұстап, ырғақты дәл сезінесің. Музыка көңіл күйіңді басқарады, ал дыбыс әлемі саған басқаларға естілмейтін нәрселерді ашады. Бұл қабілет оқуда да (ырғақпен жаттау) көмектеседі.', 'У тебя музыкальный слух: ты быстро ловишь мелодию и точно чувствуешь ритм. Музыка управляет твоим настроением, а мир звуков открывает то, чего не слышат другие. Это помогает и в учёбе (запоминание с ритмом).', 'You have a musical ear: you catch melodies fast and feel rhythm precisely. Music shapes your mood and sound reveals things others miss. This helps learning too — memorise with rhythm.'),
    mid: L('Музыканы жақсы көресің, кейде ырғақпен ойнап, әуен айтып отырасың. Бұл саған демалуға және зейін қоюға көмектеседі. Аспапта ойнауды үйренсең, бұл қабілет айқын ашылады.', 'Ты любишь музыку, иногда напеваешь и отбиваешь ритм. Это помогает тебе отдыхать и сосредотачиваться. Игра на инструменте раскроет этот талант ярче.', 'You love music and sometimes hum or tap along. It helps you relax and focus. Learning an instrument would bring this out more.'),
    low: L('Музыка сенің өміріңде басты орын алмайды — сен үшін мағына, бейне не іс-әрекет маңыздырақ. Бұл қалыпты жағдай. Тыныш фондық музыка кейде оқуға зейін қоюға көмектесуі мүмкін.', 'Музыка не занимает главного места в твоей жизни — для тебя важнее смысл, образы или действия. Это нормально. Иногда спокойная фоновая музыка помогает сосредоточиться.', 'Music isn’t central for you — meaning, images or action matter more. That’s normal. Calm background music may still help you focus.') },
  inter: {
    high: L('Сен адамдарды жақсы түсінесің: олардың көңіл күйін сезіп, қалай көмектесу керегін білесің. Командада жарқырайсың, достарың сені сенімді әрі жанашыр деп біледі. Мұғалім, психолог, менеджер сияқты мамандықтарда бұл — алтын қасиет.', 'Ты хорошо понимаешь людей: чувствуешь их настроение и знаешь, как помочь. Ты раскрываешься в команде, друзья считают тебя надёжным и отзывчивым. Для учителя, психолога, менеджера это золотое качество.', 'You understand people well: you sense their mood and know how to help. You shine in teams, and friends see you as reliable and caring. For teachers, psychologists and managers this is gold.'),
    mid: L('Адамдармен жақсы араласасың, бірақ кейде жалғыз жұмыс істегенді де қалайсың. Жақын ортаңда сені түсінеді әрі сыйлайды. Топтық жобаларға қатысу бұл қабілетті дамытады.', 'Ты хорошо общаешься, но иногда предпочитаешь работать один. Близкие тебя понимают и уважают. Участие в групповых проектах разовьёт этот навык.', 'You get along well with people but sometimes prefer working alone. Those close to you understand and respect you. Group projects will develop this.'),
    low: L('Үлкен топта жұмыс істеу саған қиын немесе шаршатуы мүмкін — сен өз бетіңше, тыныш ортада тиімдірек жұмыс істейсің. Бұл жақсы қасиет. Дегенмен бір-екі адаммен бірге жұмыс істеу дағдысы болашақта пайдалы.', 'Работа в большой группе может быть для тебя трудной или утомительной — ты эффективнее работаешь сам, в тишине. Это хорошее качество. Но навык работать с одним-двумя людьми пригодится в будущем.', 'Big-group work may be hard or tiring — you’re more effective alone and in calm settings. That’s a strength. Still, practising work with one or two others will pay off.') },
  intra: {
    high: L('Сен өзіңді терең білесің: сезіміңді, мақсатыңды, күшті және әлсіз жағыңды. Өз бетіңше шешім қабылдап, мақсатқа табанды түрде жетесің. Бұл — кез келген мамандықта табыстың негізі.', 'Ты глубоко знаешь себя: свои чувства, цели, сильные и слабые стороны. Принимаешь решения самостоятельно и упорно идёшь к цели. Это основа успеха в любой профессии.', 'You know yourself deeply — feelings, goals, strengths and weaknesses. You decide independently and pursue goals persistently. That’s the foundation of success in any career.'),
    mid: L('Өзіңді біршама түсінесің, бірақ кейде не қалайтыныңды анықтау қиын болады. Күнделік жүргізу немесе күн соңында «бүгін не үйрендім?» деп ойлану бұл қабілетті күшейтеді.', 'Ты неплохо понимаешь себя, но иногда сложно определить, чего хочешь. Дневник или вопрос в конце дня «чему я научился?» усилят этот навык.', 'You understand yourself fairly well, though it’s sometimes hard to know what you want. Journaling or asking “what did I learn today?” will strengthen this.'),
    low: L('Өз сезімің мен қалауыңды анықтау саған әзірге қиын болуы мүмкін — сен көбіне сыртқы әлемге, іске не адамдарға назар аударасың. Бұл жасыңа тән қалыпты нәрсе. Профориентологпен әңгіме мен осы тесттер өзіңді тануға көмектеседі.', 'Понять свои чувства и желания тебе пока может быть сложно — ты больше смотришь на внешний мир, дела или людей. Это нормально для твоего возраста. Беседа с профориентологом и эти тесты помогут узнать себя.', 'Naming your feelings and wishes may be hard for now — you focus more on the outside world, action or people. That’s normal at your age. Talking with your counselor and these tests will help you know yourself.') },
  nature: {
    high: L('Табиғат — сенің әлемің: жануар, өсімдік, ауа райы, экология сені шын қызықтырады. Заттарды байқап, топтастыруға шеберсің. Биология, экология, ветеринария, агрономия сенің бағытың болуы мүмкін.', 'Природа — твой мир: животные, растения, погода и экология тебя искренне интересуют. Ты умеешь наблюдать и классифицировать. Биология, экология, ветеринария, агрономия могут быть твоим путём.', 'Nature is your world: animals, plants, weather and ecology truly interest you. You observe and classify well. Biology, ecology, veterinary science or agronomy could be your path.'),
    mid: L('Табиғатты ұнатасың, онда өзіңді жақсы сезінесің, бірақ ол басты қызығушылығың емес. Бақылау мен топтастыру дағдың бар. Табиғатқа жиі шығу мен жоба жасау бұл қабілетті ашады.', 'Ты любишь природу и хорошо себя там чувствуешь, но это не главный твой интерес. У тебя есть навык наблюдать и группировать. Прогулки и проекты на природе раскроют его.', 'You like nature and feel good outdoors, though it isn’t your main interest. You can observe and group things. Time outdoors and nature projects will develop this.'),
    low: L('Табиғат туралы тақырыптар саған онша қызық болмауы мүмкін — сенің назарың адамдарға, техникаға не идеяларға көбірек ауады. Бұл қалыпты. Дегенмен топтастыру мен бақылау дағдысы кез келген ғылымда пайдалы.', 'Темы о природе могут быть тебе не очень интересны — твоё внимание больше направлено на людей, технику или идеи. Это нормально. Но навык группировать и наблюдать полезен в любой науке.', 'Nature topics may not grab you — your attention goes more to people, technology or ideas. That’s fine. Still, observing and classifying are useful in any science.') },
  exist: {
    high: L('Сен терең ойшылсың: өмірдің мәні, әлемнің құрылысы, адамның мақсаты туралы сұрақтар сені шын толғандырады. Құбылыстың «неге?» және «не үшін?» деген түп-тамырын іздейсің. Философия, ғылым, психология, педагогика саған жақын болуы мүмкін.', 'Ты глубокий мыслитель: вопросы о смысле жизни, устройстве мира и предназначении человека по-настоящему тебя волнуют. Ты ищешь корень явлений — «почему?» и «зачем?». Философия, наука, психология, педагогика могут быть тебе близки.', 'You are a deep thinker: questions about life’s meaning, the universe and human purpose truly move you. You look for the roots of things — “why?” and “what for?”. Philosophy, science, psychology and teaching may suit you.'),
    mid: L('Кейде өмір мен әлем туралы терең сұрақтарға ойланасың, бірақ көбіне нақты істерге көңіл бөлесің. Бұл теңгерімді көзқарас. Кітап оқу мен пікірталас бұл қабілетті ашады.', 'Иногда ты задумываешься о глубоких вопросах жизни и мира, но чаще сосредоточен на конкретных делах. Это сбалансированный взгляд. Чтение и дискуссии раскроют этот навык.', 'You sometimes ponder deep questions about life, but mostly focus on concrete things — a balanced view. Reading and discussion will develop this.'),
    low: L('Философиялық сұрақтардан гөрі нақты, практикалық істер саған қызығырақ — «қалай істеу керек?» сұрағы «неге?» сұрағынан маңыздырақ. Бұл қалыпты жағдай. Уақыт өте келе мұндай сұрақтар өзінен-өзі туындайды.', 'Тебе интереснее конкретные практические дела, чем философские вопросы — «как сделать?» важнее, чем «зачем?». Это нормально. Со временем такие вопросы появляются сами.', 'Concrete practical things interest you more than philosophical questions — “how?” matters more than “why?”. That’s normal; such questions often come with time.') },
};
export const levelOf = (p) => (p >= 70 ? 'high' : p >= 40 ? 'mid' : 'low');

// Richer report content: everyday signs, how to develop it, how to use it in study.
export const DEEP = {
  ling: {
    signs: [L('Кітап, мақала, пост оқығанды ұнатасың', 'Любишь читать книги, статьи, посты', 'You enjoy reading books, articles, posts'), L('Әзіл, сөз ойыны, жұмбақ саған оңай', 'Тебе легко даются шутки, игра слов, загадки', 'Jokes, wordplay and riddles come easily'), L('Ойыңды жазып не айтып жеткізу жеңіл', 'Легко выражаешь мысли устно и письменно', 'You express thoughts easily in speech and writing')],
    develop: [L('Күніне 20 минут кітап оқы', 'Читай по 20 минут в день', 'Read 20 minutes a day'), L('Апта сайын қысқа эссе не пост жаз', 'Каждую неделю пиши короткое эссе или пост', 'Write a short essay or post every week'), L('Пікірсайыс не шешендік үйірмесіне қатыс', 'Участвуй в дебатах или кружке ораторского искусства', 'Join debates or a public-speaking club')],
    study: [L('Тақырыпты өз сөзіңмен қысқа конспектіле', 'Конспектируй тему своими словами', 'Summarise topics in your own words'), L('Оқығаныңды досыңа дауыстап түсіндір', 'Объясняй прочитанное другу вслух', 'Explain what you read to a friend aloud'), L('Терминдер сөздігін жүргіз', 'Веди словарик терминов', 'Keep a glossary of key terms')] },
  logic: {
    signs: [L('«Неге?» деп сұрағанды жақсы көресің', 'Любишь спрашивать «почему?»', 'You love asking “why?”'), L('Есеп пен жұмбақ сені қызықтырады', 'Тебя увлекают задачи и головоломки', 'Problems and puzzles excite you'), L('Жоспарды қадамдап құрасың', 'Строишь планы по шагам', 'You plan step by step')],
    develop: [L('Шахмат, судоку, логикалық ойындар ойна', 'Играй в шахматы, судоку, логические игры', 'Play chess, sudoku, logic games'), L('Қарапайым бағдарламалау курсын бастап көр', 'Попробуй простой курс программирования', 'Try a beginner coding course'), L('Күнделікті шығынды кестеге түсіріп талда', 'Записывай расходы в таблицу и анализируй', 'Track daily spending in a table and analyse it')],
    study: [L('Тақырыпты схема не кестеге айналдыр', 'Превращай тему в схему или таблицу', 'Turn topics into diagrams or tables'), L('Әр ережеге «неге солай?» деп сұрақ қой', 'К каждому правилу задавай вопрос «почему так?»', 'Ask “why?” about every rule'), L('Теорияны есеп шығарып бекіт', 'Закрепляй теорию решением задач', 'Lock in theory by solving problems')] },
  space: {
    signs: [L('Дәптердің шетіне сурет салып отырасың', 'Рисуешь на полях тетради', 'You doodle in notebook margins'), L('Картадан жол табу саған оңай', 'Легко ориентируешься по карте', 'You read maps easily'), L('Түс пен пішін үйлесімін бірден көресің', 'Сразу видишь сочетание цветов и форм', 'You instantly see colour and shape harmony')],
    develop: [L('Ментальді карта сызуды үйрен', 'Научись рисовать ментальные карты', 'Learn to draw mind maps'), L('Сурет, фото, 3D-модельдеу бағдарламасын сынап көр', 'Попробуй рисование, фото или 3D-моделирование', 'Try drawing, photography or 3D modelling'), L('Lego, конструктор, оригами жаса', 'Собирай Lego, конструктор, оригами', 'Build Lego, models, origami')],
    study: [L('Тақырыпты түрлі-түсті ментальді картаға сал', 'Делай цветные ментальные карты по теме', 'Make colourful mind maps of topics'), L('Видео, инфографика, сызбалармен оқы', 'Учись по видео, инфографике, схемам', 'Study with videos, infographics, diagrams'), L('Маңызды сөзді түспен белгіле', 'Выделяй ключевые слова цветом', 'Highlight key words in colour')] },
  body: {
    signs: [L('Ұзақ отыру саған қиын', 'Тебе трудно долго сидеть', 'Sitting still is hard for you'), L('Қолмен жасағанды тез үйренесің', 'Быстро учишься, делая руками', 'You learn fast by doing'), L('Спорт пен қозғалыс көңіл күйіңді көтереді', 'Спорт и движение поднимают настроение', 'Sport and movement lift your mood')],
    develop: [L('Тұрақты спорт не би үйірмесіне жазыл', 'Запишись в спортивную секцию или на танцы', 'Join a regular sport or dance class'), L('Қолөнер, құрастыру, тамақ әзірлеуді сына', 'Пробуй ремёсла, сборку, кулинарию', 'Try crafts, building, cooking'), L('Ғылыми тәжірибені үйде жасап көр', 'Ставь простые научные опыты дома', 'Do simple science experiments at home')],
    study: [L('25 минут оқып, 5 минут қозғал', '25 минут учёбы — 5 минут движения', 'Study 25 minutes, move 5 minutes'), L('Тақырыпты модель, макет арқылы түсін', 'Разбирай тему через модели и макеты', 'Understand topics through models'), L('Жаттағанда жүріп немесе ым-ишарамен қайтала', 'Повторяй на ходу или с жестами', 'Repeat while walking or with gestures')] },
  music: {
    signs: [L('Әуенді тез есте сақтайсың', 'Быстро запоминаешь мелодии', 'You remember melodies fast'), L('Музыкамен көңіл күйіңді басқарасың', 'Управляешь настроением с помощью музыки', 'You use music to manage your mood'), L('Ырғақ пен дыбысқа сезімталсың', 'Чувствителен к ритму и звукам', 'You’re sensitive to rhythm and sound')],
    develop: [L('Музыкалық аспапты үйрен', 'Освой музыкальный инструмент', 'Learn an instrument'), L('Хорға не ансамбльге қатыс', 'Пой в хоре или ансамбле', 'Sing in a choir or band'), L('Подкаст не дыбыс монтажын сынап көр', 'Попробуй подкаст или монтаж звука', 'Try podcasting or audio editing')],
    study: [L('Ережені ырғақпен не әнмен жатта', 'Запоминай правила ритмом или песней', 'Memorise rules with rhythm or song'), L('Оқығанда тыныш фондық музыка қос', 'Включай спокойную музыку фоном', 'Play calm background music while studying'), L('Конспектіні дауыстап оқып, жазып ал', 'Начитывай конспект на диктофон', 'Record your notes and listen back')] },
  inter: {
    signs: [L('Достарың саған сырын айтады', 'Друзья делятся с тобой секретами', 'Friends confide in you'), L('Топта жұмыс істегенде шабыттанасың', 'Вдохновляешься в группе', 'You’re energised by group work'), L('Дауды татуластыра аласың', 'Умеешь мирить людей', 'You can resolve conflicts')],
    develop: [L('Волонтерлік жобаға қатыс', 'Участвуй в волонтёрском проекте', 'Join a volunteer project'), L('Мектептегі іс-шараны ұйымдастырып көр', 'Организуй школьное мероприятие', 'Organise a school event'), L('Кіші сыныптарға тәлімгер бол', 'Стань наставником для младших', 'Mentor younger students')],
    study: [L('Топпен, достарыңмен бірге оқы', 'Учись в группе с друзьями', 'Study with friends in a group'), L('Тақырыпты басқаға үйретіп көр', 'Попробуй научить тему другого', 'Teach the topic to someone'), L('Пікірталас пен рөлдік ойын пайдалан', 'Используй дискуссии и ролевые игры', 'Use debates and role-play')] },
  intra: {
    signs: [L('Ойлануға оңаша уақыт керек', 'Тебе нужно время наедине для размышлений', 'You need alone time to think'), L('Өз сезіміңді жақсы түсінесің', 'Хорошо понимаешь свои чувства', 'You understand your feelings well'), L('Өз бетіңше мақсат қоясың', 'Сам ставишь себе цели', 'You set your own goals')],
    develop: [L('Күнделік не ой-жазба жүргіз', 'Веди дневник или заметки', 'Keep a journal'), L('Апталық мақсат қойып, қорытынды жаса', 'Ставь цели на неделю и подводи итоги', 'Set weekly goals and review them'), L('Психология, философия кітаптарын оқы', 'Читай книги по психологии, философии', 'Read psychology and philosophy books')],
    study: [L('Тыныш жерде өз қарқыныңмен оқы', 'Учись в тишине в своём темпе', 'Study quietly at your own pace'), L('Әр тақырыптан кейін «не түсіндім?» деп жаз', 'После темы записывай «что я понял?»', 'After each topic write “what did I learn?”'), L('Оқуды өз мақсатыңмен байланыстыр', 'Связывай учёбу со своими целями', 'Link study to your personal goals')] },
  nature: {
    signs: [L('Табиғатта өзіңді жақсы сезінесің', 'На природе тебе хорошо', 'You feel good in nature'), L('Жануарлар мен өсімдіктерге қызығасың', 'Интересуешься животными и растениями', 'Animals and plants interest you'), L('Заттарды топтастырғанды ұнатасың', 'Любишь группировать и классифицировать', 'You like sorting and classifying')],
    develop: [L('Үйде өсімдік өсір не жануар күт', 'Выращивай растения или ухаживай за животным', 'Grow plants or care for a pet'), L('Экологиялық жобаға қатыс', 'Участвуй в экологическом проекте', 'Join an eco project'), L('Табиғатты бақылау күнделігін жүргіз', 'Веди дневник наблюдений за природой', 'Keep a nature observation diary')],
    study: [L('Тақырыпты топ-топқа бөліп жаз', 'Раскладывай тему по группам', 'Sort topics into groups'), L('Табиғаттан, өмірден мысал ізде', 'Ищи примеры в природе и жизни', 'Look for examples in nature and life'), L('Мүмкіндігінше далада, ашық ауада оқы', 'По возможности учись на свежем воздухе', 'Study outdoors when you can')] },
  exist: {
    signs: [L('Өмірдің мәні туралы жиі ойланасың', 'Часто думаешь о смысле жизни', 'You often think about life’s meaning'), L('«Неге?» және «не үшін?» деп сұрайсың', 'Спрашиваешь «почему?» и «зачем?»', 'You ask “why?” and “what for?”'), L('Ғарыш пен уақыт туралы ойлар қызықтырады', 'Тебя увлекают мысли о космосе и времени', 'Thoughts about space and time fascinate you')],
    develop: [L('Философия мен ұлы тұлғалар туралы кітап оқы', 'Читай о философии и великих людях', 'Read philosophy and biographies'), L('«Өмірдің мәні» туралы эссе жазып көр', 'Напиши эссе о смысле жизни', 'Write an essay on the meaning of life'), L('Пікірсайыс клубына не ғылыми үйірмеге қатыс', 'Участвуй в дебатном клубе или научном кружке', 'Join a debate or science club')],
    study: [L('Әр тақырыптың «өмірге қандай қатысы бар?» деп сұра', 'Спрашивай, как тема связана с жизнью', 'Ask how each topic relates to life'), L('Үлкен сұрақтан бастап, нақтыға қарай жүр', 'Начинай с большого вопроса и иди к конкретному', 'Start with the big question, then go specific'), L('Тақырып туралы пікірталас ұйымдастыр', 'Обсуждай тему в формате дискуссии', 'Discuss topics in a debate format')] },
};

// ---------- Psychological portrait (built from the whole profile) ----------
const TRAIT = {
  ling: L('сөзге шебер, ойын анық әрі бейнелі жеткізе алатын', 'владеющий словом, умеющий ясно и образно выражать мысли', 'skilled with words, able to express ideas clearly and vividly'),
  logic: L('жүйелі ойлайтын, себеп пен салдарды тез көретін', 'мыслящий системно, быстро видящий причины и следствия', 'a systematic thinker who quickly sees cause and effect'),
  space: L('бейнемен ойлайтын, әсемдік пен пішінді жақсы сезетін', 'мыслящий образами, тонко чувствующий форму и красоту', 'a visual thinker with a fine sense of form and beauty'),
  body: L('іс-әрекет арқылы үйренетін, қолынан іс келетін', 'учащийся через действие, с умелыми руками', 'learning by doing, with skilful hands'),
  music: L('ырғақ пен көңіл күйге сезімтал', 'чуткий к ритму и настроению', 'sensitive to rhythm and mood'),
  inter: L('адамдарды түсінетін, топты біріктіре алатын', 'понимающий людей и умеющий объединять группу', 'understanding people and able to unite a group'),
  intra: L('өзін жақсы білетін, ішкі тәртібі мықты', 'хорошо знающий себя, с крепкой внутренней дисциплиной', 'self-aware with strong inner discipline'),
  nature: L('бақылағыш, табиғат пен жүйелерге қызығатын', 'наблюдательный, интересующийся природой и системами', 'observant and curious about nature and systems'),
  exist: L('терең ойлайтын, өмірдің мәнін іздейтін', 'глубоко мыслящий, ищущий смысл жизни', 'a deep thinker searching for meaning'),
};
const GROUP = { ling: 'mind', logic: 'mind', space: 'create', body: 'act', music: 'create', inter: 'people', intra: 'self', nature: 'world', exist: 'self' };
const GROUP_TEXT = {
  mind: L('Сенің негізгі күшің — ақыл-ой: ақпаратты талдау, түсіндіру және дәлелдеу. Оқу орнында бұл саған үлкен артықшылық береді.', 'Твоя главная сила — ум: анализировать, объяснять и доказывать. В учёбе это даёт тебе большое преимущество.', 'Your core strength is the intellect: analysing, explaining and proving. This is a big advantage in study.'),
  create: L('Сенде шығармашылық бастау басым: әлемді бейне, түс, дыбыс арқылы қабылдап, жаңа нәрсе жасауға ұмтыласың.', 'В тебе сильно творческое начало: ты воспринимаешь мир через образы, цвета и звуки и стремишься создавать новое.', 'Your creative side is strong: you take in the world through images, colours and sounds and like to create.'),
  act: L('Сен — әрекет адамысың: ойлағаныңды бірден іске асырып, нақты нәтижені көргенді ұнатасың.', 'Ты — человек действия: сразу воплощаешь задуманное и любишь видеть конкретный результат.', 'You are a person of action: you turn ideas into deeds and like seeing concrete results.'),
  people: L('Сенің күшің — адамдар: олармен бірге жұмыс істегенде, көмектескенде, бағыттағанда ең жақсы қырыңды көрсетесің.', 'Твоя сила — люди: лучшие качества проявляются, когда ты работаешь с ними, помогаешь и ведёшь их.', 'Your strength is people: you show your best side when working with, helping and guiding others.'),
  self: L('Сен ішкі әлемі бай, терең ойлайтын адамсың: шешімді асықпай, өз құндылығыңа сүйеніп қабылдайсың.', 'Ты человек с богатым внутренним миром и глубоким мышлением: принимаешь решения не спеша, опираясь на свои ценности.', 'You have a rich inner world and think deeply: you decide calmly, guided by your own values.'),
  world: L('Сен әлемді бақылап, оның заңдылықтарын түсінуге ұмтыласың: табиғат, жүйелер, топтастыру сенің ойлау тәсіліңе тән.', 'Ты наблюдаешь за миром и стремишься понять его законы: природа, системы, классификация свойственны твоему мышлению.', 'You observe the world and seek its laws: nature, systems and classification shape how you think.'),
};
const fill = (o, vars) => ({ kk: o.kk.replace(/\{(\w+)\}/g, (_, k) => vars[k]?.kk ?? vars[k] ?? ''), ru: o.ru.replace(/\{(\w+)\}/g, (_, k) => vars[k]?.ru ?? vars[k] ?? ''), en: o.en.replace(/\{(\w+)\}/g, (_, k) => vars[k]?.en ?? vars[k] ?? '') });

/** returns an array of {kk,ru,en} paragraphs */
const low_ = (o) => ({ kk: o.kk.toLowerCase(), ru: o.ru.toLowerCase(), en: o.en });
export function portrait(res, name) {
  const [a, b, c] = res.top, low = res.top.slice(-2);
  const spread = res.pct[res.top[0]] - res.pct[res.top[res.top.length - 1]];
  const avg = Math.round(res.top.reduce((x, k) => x + res.pct[k], 0) / res.top.length);
  const out = [];
  out.push(fill(L(
    '{name}, сенің ойлау стилің ең алдымен {A} және {B} интеллектке сүйенеді. Бұл сені {TA} әрі {TB} адам ретінде сипаттайды. Үшінші орындағы {C} интеллект осы қасиеттерді толықтырады: сен сондай-ақ {TC} адамсың.',
    '{name}, твой стиль мышления прежде всего опирается на {A} и {B} интеллект. Главные черты твоего склада ума: {TA}; {TB}. Третий по силе — {C} интеллект — добавляет ещё одну черту: {TC}.',
    '{name}, your thinking style rests above all on {A} and {B} intelligence. Key traits of your mind: {TA}; {TB}. Your third strongest, {C} intelligence, adds one more: {TC}.'),
    { name, A: low_(INTEL[a].name), B: low_(INTEL[b].name), C: low_(INTEL[c].name), TA: TRAIT[a], TB: TRAIT[b], TC: TRAIT[c] }));
  out.push(GROUP_TEXT[GROUP[a]]);
  if (GROUP[b] !== GROUP[a]) out.push(fill(L('Сонымен қатар {X}', 'Кроме того, {X}', 'Also, {X}'), { X: { kk: GROUP_TEXT[GROUP[b]].kk.charAt(0).toLowerCase() + GROUP_TEXT[GROUP[b]].kk.slice(1), ru: GROUP_TEXT[GROUP[b]].ru.charAt(0).toLowerCase() + GROUP_TEXT[GROUP[b]].ru.slice(1), en: GROUP_TEXT[GROUP[b]].en.charAt(0).toLowerCase() + GROUP_TEXT[GROUP[b]].en.slice(1) } }));
  out.push(spread <= 25
    ? L('Сенің интеллект профилің біркелкі дамыған: бірнеше бағытта қатар табысқа жете аласың. Бұл — әмбебаптықтың белгісі, бірақ бір-екі негізгі бағытты таңдап, соған тереңірек көңіл бөлу маңызды.', 'Твой профиль интеллекта развит равномерно: ты можешь добиться успеха сразу в нескольких направлениях. Это признак универсальности, но важно выбрать одно-два главных направления и углубиться в них.', 'Your profile is evenly developed: you can succeed in several directions at once. That’s versatility — but choose one or two main paths and go deeper.')
    : L('Сенің профиліңде айқын басым бағыттар бар: күшті интеллектілерің әлсіздерінен анық озып тұр. Бұл — нақты бағыт таңдауға жақсы негіз: күшті жағыңа сүйенген мамандық саған қуаныш әрі табыс әкеледі.', 'В твоём профиле есть явные ведущие направления: сильные интеллекты заметно опережают остальные. Это хорошая основа для выбора: профессия, опирающаяся на сильные стороны, принесёт радость и успех.', 'Your profile has clear leading strengths that stand well above the rest — a good basis for choosing: a career built on them will bring joy and success.'));
  out.push(fill(L(
    'Оқуда саған ең тиімді тәсілдер: «{S1}» және «{S2}».',
    'В учёбе тебе подходят такие приёмы: «{S1}» и «{S2}».',
    'Study methods that suit you best: “{S1}” and “{S2}”.'),
    { S1: DEEP[a].study[0], S2: DEEP[b].study[0] }));
  out.push(fill(L(
    'Дамыту аймағың — {L1} және {L2} интеллект. Бұл әлсіздік емес, әлі ашылмаған мүмкіндік. Бастау үшін кеңес: «{D1}».',
    'Твоя зона развития — {L1} и {L2} интеллект. Это не слабость, а ещё не раскрытая возможность. Совет для начала: «{D1}».',
    'Your growth zone is {L1} and {L2} intelligence. It’s not a weakness but an untapped opportunity. A tip to start: “{D1}”.'),
    { L1: low_(INTEL[low[0]].name), L2: low_(INTEL[low[1]].name), D1: DEEP[low[1]].develop[0] }));
  out.push(avg >= 60
    ? L('Жалпы алғанда, сен көп салада өзіңді сенімді сезінесің. Ең бастысы — қызығушылығыңды сақтап, күшті жақтарыңды мақсатты түрде дамыту.', 'В целом ты уверенно чувствуешь себя во многих областях. Главное — сохранять любопытство и целенаправленно развивать сильные стороны.', 'Overall you feel confident in many areas. The key is to stay curious and develop your strengths on purpose.')
    : L('Сенің көп қабілетің әлі ашылу үстінде — бұл жасыңа тән қалыпты нәрсе. Жаңа үйірме, жоба, тәжірибе сынап көру өз-өзіңді тануға көмектеседі.', 'Многие твои способности ещё раскрываются — это нормально для твоего возраста. Новые кружки, проекты и опыт помогут лучше узнать себя.', 'Many of your abilities are still unfolding — normal at your age. New clubs, projects and experiences will help you discover yourself.'));
  return out;
}
