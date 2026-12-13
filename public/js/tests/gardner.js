// BAĞYT · «Интеллект түрлері» — based on H. Gardner's theory of multiple intelligences.
// Original statements (6 per intelligence, 48 total). Theme: a galaxy of 8 planets.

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
};
const KEYS = Object.keys(INTEL);

// 6 statements per intelligence
const ITEMS = {
  ling: [
    ['Кітап оқығанды ұнатамын, оқыған соң оны басқаға қызықты етіп айтып бере аламын.', 'Люблю читать и могу интересно пересказать прочитанное.', 'I enjoy reading and can retell what I read in an interesting way.'],
    ['Шығарма немесе эссе жазу маған оңай.', 'Мне легко писать сочинения и эссе.', 'Writing essays comes easily to me.'],
    ['Жаңа сөздерді тез есте сақтаймын.', 'Я быстро запоминаю новые слова.', 'I remember new words quickly.'],
    ['Сөз ойындарын, жұмбақ пен ребусты ұнатамын.', 'Люблю игры со словами, загадки и ребусы.', 'I like word games, riddles and puzzles with words.'],
    ['Ойымды сөзбен дәл жеткізе аламын.', 'Я могу точно выразить мысль словами.', 'I can express my thoughts precisely in words.'],
    ['Шет тілін үйрену маған қызық.', 'Мне интересно изучать иностранные языки.', 'Learning foreign languages interests me.'],
  ],
  logic: [
    ['Математикалық есептерді шығарғанды ұнатамын.', 'Мне нравится решать математические задачи.', 'I enjoy solving maths problems.'],
    ['Бір нәрсенің неге солай болатынын білмей тынышталмаймын.', 'Не успокоюсь, пока не пойму, почему что-то происходит.', 'I can’t rest until I understand why something happens.'],
    ['Логикалық ойындар (шахмат, судоку) маған ұнайды.', 'Мне нравятся логические игры (шахматы, судоку).', 'I like logic games (chess, sudoku).'],
    ['Деректерді салыстырып, заңдылық табамын.', 'Сравнивая данные, я нахожу закономерности.', 'I find patterns when comparing data.'],
    ['Тәжірибе жасап, болжамымды тексергенді ұнатамын.', 'Люблю ставить опыты и проверять свои гипотезы.', 'I like running experiments to test my guesses.'],
    ['Ойша есептеу маған жеңіл.', 'Мне легко считать в уме.', 'Mental maths is easy for me.'],
  ],
  space: [
    ['Сызба, карта, схеманы мәтіннен оңай түсінемін.', 'Чертежи, карты и схемы мне понятнее текста.', 'Drawings, maps and diagrams are easier for me than text.'],
    ['Сурет салғанды немесе дизайн жасағанды ұнатамын.', 'Люблю рисовать или придумывать дизайн.', 'I enjoy drawing or designing things.'],
    ['Затты ойша әр қырынан айналдырып көре аламын.', 'Могу мысленно повернуть предмет и рассмотреть со всех сторон.', 'I can rotate an object in my mind and see it from all sides.'],
    ['Бір рет барған жердің жолын оңай табамын.', 'Легко нахожу дорогу туда, где был один раз.', 'I easily find my way to places I’ve been once.'],
    ['Түс пен пішіннің үйлесімін бірден байқаймын.', 'Сразу замечаю, как сочетаются цвета и формы.', 'I immediately notice how colours and shapes go together.'],
    ['Конструктор, Lego немесе 3D-модель құрастыру ұнайды.', 'Нравится собирать конструктор, Lego или 3D-модели.', 'I like building with Lego or making 3D models.'],
  ],
  body: [
    ['Ұзақ уақыт бір орында отыру маған қиын.', 'Мне трудно долго сидеть на одном месте.', 'It’s hard for me to sit still for long.'],
    ['Спортпен немесе бимен айналысқанды ұнатамын.', 'Люблю заниматься спортом или танцами.', 'I enjoy sport or dance.'],
    ['Бір нәрсені өз қолыммен жасап көргенде жақсы үйренемін.', 'Лучше всего учусь, когда делаю что-то своими руками.', 'I learn best by doing things with my hands.'],
    ['Жаңа қимылды (жаттығу, би) тез қайталай аламын.', 'Быстро повторяю новые движения (упражнения, танец).', 'I can copy new movements (exercises, dance) quickly.'],
    ['Құралмен жұмыс істеу, жөндеу маған қызық.', 'Мне интересно работать с инструментами и чинить вещи.', 'Working with tools and fixing things interests me.'],
    ['Сөйлегенде қолыммен көп ым-ишара жасаймын.', 'Когда говорю, много жестикулирую.', 'I use a lot of gestures when I talk.'],
  ],
  music: [
    ['Әуенді бір-екі рет естігеннен-ақ есте сақтаймын.', 'Запоминаю мелодию, услышав её раз-два.', 'I remember a melody after hearing it once or twice.'],
    ['Музыкасыз күнімді елестете алмаймын.', 'Не представляю свой день без музыки.', 'I can’t imagine my day without music.'],
    ['Жалған нотаны немесе ырғақтың бұзылғанын бірден сеземін.', 'Сразу слышу фальшивую ноту или сбитый ритм.', 'I immediately notice a wrong note or a broken rhythm.'],
    ['Музыкалық аспапта ойнаймын немесе үйренгім келеді.', 'Играю на музыкальном инструменте или хочу научиться.', 'I play an instrument or want to learn.'],
    ['Оқып отырғанда әуен ырғағымен қолымды қағып отырамын.', 'Во время занятий отстукиваю ритм.', 'I tap rhythms while I study.'],
    ['Дыбыстарға (құс, жаңбыр, қала шуы) мән беремін.', 'Обращаю внимание на звуки (птицы, дождь, шум города).', 'I pay attention to sounds — birds, rain, city noise.'],
  ],
  inter: [
    ['Достарым мәселесін айтып, менен кеңес сұрайды.', 'Друзья делятся со мной проблемами и просят совета.', 'Friends share problems with me and ask for advice.'],
    ['Топпен жұмыс істегенде өзімді жайлы сезінемін.', 'Мне комфортно работать в группе.', 'I feel comfortable working in a group.'],
    ['Адамның көңіл күйін оның сөзінсіз-ақ түсінемін.', 'Понимаю настроение человека без слов.', 'I understand people’s moods without words.'],
    ['Дауласқан адамдарды татуластыра аламын.', 'Умею мирить поссорившихся.', 'I can make peace between people who argue.'],
    ['Іс-шара ұйымдастыру маған ұнайды.', 'Мне нравится организовывать мероприятия.', 'I enjoy organising events.'],
    ['Басқаға бір нәрсе үйрету мені қуантады.', 'Мне приятно учить других.', 'Teaching others makes me happy.'],
  ],
  intra: [
    ['Өзімнің не қалайтынымды және неге екенін жақсы білемін.', 'Я хорошо знаю, чего хочу и почему.', 'I know well what I want and why.'],
    ['Ойланып, жалғыз уақыт өткізу маған қажет.', 'Мне нужно время побыть одному и подумать.', 'I need time alone to think.'],
    ['Өз сезімдерімді түсініп, атай аламын.', 'Я понимаю и могу назвать свои чувства.', 'I understand and can name my feelings.'],
    ['Өзіме мақсат қойып, оған өз бетімше жетемін.', 'Ставлю себе цели и сам их достигаю.', 'I set goals and reach them on my own.'],
    ['Қателігімнен сабақ алып, өзімді талдаймын.', 'Анализирую себя и учусь на своих ошибках.', 'I reflect on myself and learn from mistakes.'],
    ['Күнделік жүргізу немесе ойымды жазып отыру ұнайды.', 'Мне нравится вести дневник или записывать мысли.', 'I like keeping a journal or writing down thoughts.'],
  ],
  nature: [
    ['Жануарларға қарағанды немесе күткенді ұнатамын.', 'Люблю наблюдать за животными или ухаживать за ними.', 'I like watching or caring for animals.'],
    ['Табиғатта, далада болғанда өзімді жақсы сезінемін.', 'На природе я чувствую себя хорошо.', 'I feel good outdoors in nature.'],
    ['Өсімдік, тас, жәндіктердің түрін ажырата аламын.', 'Различаю виды растений, камней, насекомых.', 'I can tell types of plants, stones and insects apart.'],
    ['Ауа райы мен табиғаттағы өзгерістерді байқаймын.', 'Замечаю изменения погоды и природы.', 'I notice changes in weather and nature.'],
    ['Экология мәселелері мені алаңдатады.', 'Меня волнуют проблемы экологии.', 'Environmental problems concern me.'],
    ['Заттарды ортақ белгісі бойынша топтастырғанды ұнатамын.', 'Люблю группировать вещи по общим признакам.', 'I like sorting things by common features.'],
  ],
};

const STARS = [1, 2, 3, 4, 5].map((v) => ({ v, label: [L('Маған мүлде ұқсамайды', 'Совсем не про меня', 'Not me at all'), L('Аздап', 'Немного', 'A little'), L('Кейде', 'Иногда', 'Sometimes'), L('Көбіне', 'Часто', 'Often'), L('Дәл мен туралы!', 'Точно про меня!', 'That’s totally me!')][v - 1] }));

const PLANETS = [
  ['🪐', L('Сатурн шеңбері', 'Кольца Сатурна', 'Saturn’s rings')], ['🌍', L('Жер орбитасы', 'Орбита Земли', 'Earth orbit')],
  ['🌕', L('Ай базасы', 'Лунная база', 'Moon base')], ['☄️', L('Комета ізі', 'След кометы', 'Comet trail')],
  ['🌌', L('Құс жолы', 'Млечный путь', 'Milky Way')], ['✨', L('Жаңа жұлдыз', 'Новая звезда', 'New star')],
];

export const GARDNER = {
  key: 'gardner',
  theme: 'galaxy',
  guideIcon: '🚀',
  title: L('Интеллект түрлері', 'Типы интеллекта', 'Multiple intelligences'),
  intro: L(
    'Әр адамның санасы — 8 планетадан тұратын жеке галактика. Біреуінде тілдік планета жарқырайды, біреуінде — музыкалық не логикалық. Әр тұжырымға 1-ден 5-ке дейін жұлдыз қой: ол сен туралы қаншалықты дұрыс? Соңында өз галактикаңның картасын көресің. 48 тұжырым, 7–8 минут.',
    'Разум каждого — это собственная галактика из 8 планет. У кого-то ярче всех сияет языковая планета, у кого-то — музыкальная или логическая. Ставь каждому утверждению от 1 до 5 звёзд: насколько это про тебя? В конце увидишь карту своей галактики. 48 утверждений, 7–8 минут.',
    'Every mind is a galaxy of 8 planets. For some the language planet shines brightest, for others music or logic. Give each statement 1–5 stars: how true is it for you? At the end you’ll see your galaxy map. 48 statements, 7–8 minutes.'),
  levels: PLANETS.map(([icon, title], li) => ({
    id: 'g' + li, icon, badge: '⭐', title,
    cheer: L(`${li + 1}/6 бекет өтілді! Галактикаң жарқырай түсті.`, `Пройдено ${li + 1}/6 станций! Галактика стала ярче.`, `${li + 1}/6 stations done! Your galaxy is glowing brighter.`),
    q: KEYS.map((k) => ({ id: `${k}${li}`, type: 'stars', required: true, options: STARS, intel: k,
      text: L(...ITEMS[k][li]) })),
  })),
  score(answers) {
    const pct = {};
    for (const k of KEYS) {
      const vals = [0, 1, 2, 3, 4, 5].map((i) => answers[k + i]).filter((v) => v != null);
      pct[k] = vals.length ? Math.round(((vals.reduce((a, b) => a + b, 0) / vals.length) - 1) / 4 * 100) : 0;
    }
    const top = [...KEYS].sort((a, b) => pct[b] - pct[a]);
    return { pct, top };
  },
};
