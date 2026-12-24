// Pilot adaptation of Goldberg's public-domain IPIP 50-item Factor Markers.
// Source: https://ipip.ori.org/newBigFive5broadKey.htm
import { art } from '../art.js?v=39';
import { L, stages } from '../profile.js?v=80';

const dimensions = [
  {
    key: 'extraversion', direct: 5, glyph: 'people', color: '#426a9f',
    name: L('Көпшілдік', 'Общительность', 'Extraversion'),
    about: L('Адамдармен араласу, әңгімені бастау және топта өзіңді еркін сезіну.',
      'Готовность вступать в разговор и ощущение свободы в компании.',
      'Comfort in company and willingness to start conversations.'),
    items: [
      ['Көп адамның ортасында жұрттың көңілін көтеріп жүремін.', 'В компании я часто задаю настроение.', 'I often bring energy to a gathering.'],
      ['Адамдардың арасында қысылмаймын.', 'Среди людей я чувствую себя непринуждённо.', 'I feel at ease around other people.'],
      ['Әңгімені көбіне өзім бастаймын.', 'Я часто начинаю разговор.', 'I often get conversations started.'],
      ['Көпшілік жиналған жерде көп адаммен сөйлесіп шығамын.', 'На встречах я общаюсь со многими людьми.', 'At gatherings I chat with many different people.'],
      ['Жұрттың назары маған ауғанда қысылмаймын.', 'Мне комфортно, когда внимание обращено на меня.', 'I am comfortable being in the spotlight.'],
      ['Әдетте көп сөйлемеймін.', 'Обычно я говорю немного.', 'I tend to speak little.'],
      ['Топта көбіне шетте, көзге түспей отырамын.', 'В компании я обычно держусь в стороне.', 'In a group I tend to stay in the background.'],
      ['Әңгіме кезінде не айтарымды білмей қаламын.', 'В разговоре мне обычно немногое хочется сказать.', 'I usually have little to add to a conversation.'],
      ['Бәрі маған қарап тұрғанын ұнатпаймын.', 'Мне не нравится привлекать к себе внимание.', 'I prefer to avoid drawing attention to myself.'],
      ['Танымайтын адамдардың қасында үндемей отырамын.', 'С незнакомыми людьми я обычно молчу.', 'I tend to be quiet with people I do not know.'],
    ],
  },
  {
    key: 'agreeableness', direct: 6, glyph: 'heart', color: '#36786f',
    name: L('Тіл табысу', 'Доброжелательность', 'Agreeableness'),
    about: L('Басқаның сезімі мен жағдайына көңіл бөлу, жанашырлық таныту.',
      'Внимание к чувствам и обстоятельствам других людей, готовность проявить участие.',
      'Attentiveness to other people’s feelings and a willingness to show care.'),
    items: [
      ['Басқа адамдардың өмірі қалай екенін білген маған қызық.', 'Мне интересно узнавать о других людях.', 'I take an interest in other people.'],
      ['Басқа адамның жағдайын түсінуге тырысамын.', 'Я с сочувствием отношусь к чувствам других.', 'I sympathize with how other people feel.'],
      ['Біреудің қиналғанын көрсем, жаным ашып кетеді.', 'Чужие трудности легко трогают меня.', 'I am easily moved by other people’s troubles.'],
      ['Басқа адамдарға уақыт бөлемін.', 'Я нахожу время для других людей.', 'I make time for other people.'],
      ['Қасымдағы адам мұңайса да, қуанса да, маған бірден сезіледі.', 'Я улавливаю эмоции других людей.', 'I pick up on how other people are feeling.'],
      ['Менің қасымда адамдар қысылмай, еркін отырады.', 'Рядом со мной люди чувствуют себя спокойнее.', 'I help people feel comfortable around me.'],
      ['Басқа адамдардың өмірі маған онша қызық емес.', 'Я редко интересуюсь другими людьми.', 'I rarely take much interest in other people.'],
      ['Басқаларға ауыр сөз айтып қоямын.', 'Я позволяю себе задевать людей словами.', 'I sometimes say insulting things to people.'],
      ['Басқа адамдардың мәселесі маған онша қызық емес.', 'Проблемы других людей меня мало интересуют.', 'Other people’s problems do not usually interest me.'],
      ['Басқалардың жағдайы қалай екенін көп ойламаймын.', 'Я мало беспокоюсь о том, как дела у других.', 'I feel little concern about how others are doing.'],
    ],
  },
  {
    key: 'conscientiousness', direct: 6, glyph: 'check', color: '#806136',
    name: L('Ұйымшылдық', 'Организованность', 'Conscientiousness'),
    about: L('Алдын ала дайындалу, ұсақ-түйекке мән беру және міндетті уақытында орындау.',
      'Подготовка, внимание к деталям и привычка выполнять дела вовремя.',
      'Preparation, attention to detail and keeping up with responsibilities.'),
    items: [
      ['Кез келген іске алдын ала дайындалып аламын.', 'Обычно я заранее готовлюсь к делам.', 'I generally make sure I am prepared.'],
      ['Істің ұсақ-түйегіне дейін мән беремін.', 'Я замечаю детали.', 'I pay close attention to small details.'],
      ['Күнделікті шаруамды кейінге қалдырмаймын.', 'Обычные дела я делаю сразу.', 'I get everyday chores done promptly.'],
      ['Бәрі ретімен тұрғанын ұнатамын.', 'Мне нравится порядок.', 'I enjoy having things in order.'],
      ['Белгіленген кесте бойынша жүремін.', 'Я придерживаюсь расписания.', 'I keep to a schedule.'],
      ['Жұмысым жақсы шықсын деп тырысамын.', 'Я внимательно отношусь к качеству своей работы.', 'I hold my work to a high standard.'],
      ['Заттарымды әр жерде қалдырып кетемін.', 'Я оставляю вещи где попало.', 'I tend to leave my things lying around.'],
      ['Бір нәрсе істеп жүріп, айналамды шашып жіберемін.', 'Я часто развожу беспорядок, пока чем-то занимаюсь.', 'I tend to make a mess while doing things.'],
      ['Алған затымды орнына қоюды жиі ұмытамын.', 'Я часто забываю убирать вещи на место.', 'I often forget to put things back where they belong.'],
      ['Міндетті жұмысымды істемей, жалтарып кететінім бар.', 'Бывает, я уклоняюсь от своих обязанностей.', 'I sometimes avoid responsibilities I am supposed to handle.'],
    ],
  },
  {
    key: 'stability', direct: 2, glyph: 'wave', color: '#516b8a',
    name: L('Эмоциялық орнықтылық', 'Эмоциональная устойчивость', 'Emotional stability'),
    about: L('Күнделікті жағдайларда мазасыздық пен көңіл күйдің өзгеруін қалай сезінетінің.',
      'Как часто ты замечаешь напряжение, переживания и перемены настроения в обычной жизни.',
      'Your experience of everyday tension, worry and changes in mood.'),
    items: [
      ['Көбіне ішім тыныш, сабырлы жүремін.', 'Большую часть времени я чувствую себя спокойно.', 'I feel relaxed much of the time.'],
      ['Көңілім сирек түседі.', 'Я редко грущу.', 'I seldom feel down.'],
      ['Кішкене қиындықтан-ақ мазасызданып кетемін.', 'Я легко начинаю нервничать.', 'I become stressed easily.'],
      ['Болар-болмас нәрсені де жиі уайымдаймын.', 'Я часто переживаю о разных вещах.', 'I tend to worry about things.'],
      ['Мені ренжіту немесе ашуландыру оңай.', 'Меня легко вывести из душевного равновесия.', 'I can be unsettled easily.'],
      ['Ұсақ нәрседен де көңілім түсіп қалады.', 'Я легко расстраиваюсь.', 'It does not take much to upset me.'],
      ['Көңіл күйім жиі өзгереді.', 'Моё настроение часто меняется.', 'My mood changes a great deal.'],
      ['Көңіл күйім бірде көтеріліп, бірде түсіп кетеді.', 'У меня бывают частые перепады настроения.', 'I frequently experience ups and downs in my mood.'],
      ['Тез ашуланып қаламын.', 'Меня легко раздражают мелочи.', 'I become irritated easily.'],
      ['Көңілім жиі түсіп жүреді.', 'Я часто чувствую грусть.', 'I often feel down.'],
    ],
  },
  {
    key: 'imagination', direct: 7, glyph: 'bulb', color: '#695b93',
    name: L('Қиял мен идеялар', 'Воображение и идеи', 'Imagination and ideas'),
    about: L('Ойша бейнелеу, идея ұсыну және абстрактілі тақырыптарды талқылауға қызығу.',
      'Интерес к воображению, новым идеям и размышлениям об абстрактных вещах.',
      'Interest in imagination, generating ideas and thinking about abstract topics.'),
    items: [
      ['Сөздік қорым бай: көп сөздің мағынасын білемін.', 'У меня богатый словарный запас.', 'I have a wide vocabulary.'],
      ['Бірдеңені ойласам, көз алдыма анық келеді.', 'Я легко представляю яркие картины в воображении.', 'My imagination is vivid.'],
      ['Ойыма жақсы идеялар жиі келеді.', 'У меня часто появляются удачные идеи.', 'I often come up with good ideas.'],
      ['Жаңа нәрсені тез түсінемін.', 'Я быстро схватываю суть нового.', 'I grasp new things quickly.'],
      ['Сөйлегенде сирек айтылатын сөздерді де қолданамын.', 'В речи я использую и сложные слова.', 'I sometimes use complex words.'],
      ['Бір нәрсе туралы ұзақ ойланғанды ұнатамын.', 'Я уделяю время размышлениям.', 'I set aside time to reflect on things.'],
      ['Басыма үнемі жаңа ойлар келіп жүреді.', 'У меня обычно много идей.', 'I tend to have lots of ideas.'],
      ['Көзбен көріп, қолмен ұстауға келмейтін ұғымдарды түсіну маған қиын.', 'Абстрактные идеи даются мне с трудом.', 'I find abstract ideas difficult to understand.'],
      ['Теория, философия сияқты жалпы ойлар маған қызық емес.', 'Абстрактные идеи меня мало интересуют.', 'I have little interest in abstract ideas.'],
      ['Бірдеңені көз алдыма елестету маған қиын.', 'Мне обычно трудно что-то вообразить.', 'I do not find it easy to imagine things.'],
    ],
  },
];

const labels = [
  L('Мүлде маған ұқсамайды', 'Совсем не про меня', 'Very unlike me'),
  L('Көбіне маған ұқсамайды', 'Скорее не про меня', 'Mostly unlike me'),
  L('Кейде солаймын', 'Когда как', 'It depends'),
  L('Көбіне солаймын', 'Скорее про меня', 'Mostly like me'),
  L('Дәл мен', 'Точно про меня', 'Very much like me'),
];
const scaleColors = ['#536987', '#39718c', '#4a7781', '#397963', '#9e6b2b'];
const options = labels.map((label, i) => ({
  v: i + 1, label,
  art: art(['moon', 'cloud', 'compass', 'leaf', 'sun'][i], { shape: 'circle', c1: scaleColors[i], c2: '#173455', size: 43 }),
}));
const questions = dimensions[0].items.flatMap((_, index) => dimensions.map((scale) => ({
  id: `personality-${scale.key}-${index + 1}`,
  type: 'pics', required: true, options, scale: scale.key, reversed: index >= scale.direct,
  text: L(...scale.items[index]),
})));
const title = L('Тұлғалық қасиеттер', 'Черты личности', 'Personality traits');
const note = L('Бұл — IPIP негізіндегі сынақ нұсқасы. Ұпай өз жауаптарыңнан есептеледі. Оны басқа оқушылардың нәтижесімен немесе жас нормасымен салыстырма.',
  'Это пилотная адаптация IPIP. Балл рассчитан по твоим ответам. Возрастные нормы для этой версии пока не установлены.',
  'This is a pilot IPIP adaptation. Scores summarize your own answers. Age norms have not been established for this version.');
const intro = L('Күнделікті өмірде өзіңді қалай ұстайтыныңды есіңе түсір. Әр тұжырымға қаншалық сай келетініңді белгіле. 50 тұжырым, үш кезең.',
  'Вспомни, как ты обычно ведёшь себя в повседневной жизни, и отметь, насколько каждое утверждение про тебя. Всего 50 утверждений в трёх этапах.',
  'Think about how you usually act and mark how much each statement fits you. There are 50 statements in three stages.');

export const PERSONALITY = {
  key: 'personality', theme: 'personality', title, intro,
  levels: stages(questions, [L('Бастау', 'Начало', 'Start'), L('Жол ортасы', 'Середина пути', 'Midpoint'), L('Соңғы қадам', 'Последний шаг', 'Final stretch')],
    [note, note, note], ['compass', 'map', 'star'], 'star'),
  score(answers) {
    const pct = Object.fromEntries(dimensions.map(({ key }) => {
      const rated = questions.filter((q) => q.scale === key && options.some((option) => option.v === answers[q.id]));
      const total = rated.reduce((sum, q) => sum + (q.reversed ? 6 - answers[q.id] : answers[q.id]), 0);
      return [key, rated.length ? Math.round((total / rated.length - 1) * 25) : 0];
    }));
    return { pct, top: dimensions.map(({ key }) => key) };
  },
  profile: {
    style: 'trait-bars', shape: 'circle', showRank: false,
    order: dimensions.map(({ key }) => key), heroTitle: title, heroArt: 'compass',
    hint: L('Сипаттамасын оқу үшін шкаланы таңда.', 'Нажми на шкалу, чтобы прочитать её описание.', 'Select a scale to read what it describes.'),
    types: Object.fromEntries(dimensions.map((scale) => [scale.key, {
      ...scale, grow: [L('Осы қасиеттің қалай көрінгенін бір нақты жағдайдан есіңе түсір.',
        'Вспомни один конкретный случай, в котором эта черта проявилась.',
        'Think of one specific situation where you noticed this trait.')],
    }])),
    note, pdfIntro: intro, quote: [note, L('Бағыт', 'Бағыт', 'Бағыт')],
    portrait: () => [L('Оқу мен топтық жұмыстың қай жағдайында өзіңді еркін сезінетініңді ойлап көр.',
      'Подумай, в каких ситуациях на учёбе и в команде тебе было комфортно.',
      'Think about which situations in learning and teamwork felt comfortable to you.'), note],
  },
};
