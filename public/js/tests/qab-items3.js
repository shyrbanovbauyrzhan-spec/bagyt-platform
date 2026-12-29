// BAĞYT · ÄLEUET, third version of the questions: statements corrected after two full rereads, and new pairs.
// The second version (qab-items2.js) stays as it is: tests begun with it are finished and scored with it.
import { newItem } from './qab-items2.js?v=184';

// talent: { round: [kk, ru, en] or [[student], [adult]] }. A statement that is not here is the same as in the second version.
const FIXED = {
  achiever: {
    3: ["Күніне көп іс бітірсем ғана, жақсы күн болды деймін.","День считаю удачным, только если многое успеваю.","I call it a good day only if I got a lot done."],
    5: ["Басқалар шаршап тоқтағанда да, мен істей беремін.","Другие устали и остановились, а я продолжаю.","When others get tired and stop, I keep going."],
    6: ["Бос өткен күннің кешінде көңілім толмайды.","Если день прошёл впустую, вечером на душе неприятно.","If I got nothing done in a day, I feel dissatisfied in the evening."],
    10: ["Бір іс бітсе, көп отырмай, келесісіне кірісемін.","Закончив одно дело, почти сразу берусь за следующее.","When I finish one thing, I soon start the next."],
  },
  activator: {
    2: ["«Кеттік!» деп бәрін орнынан мен тұрғызамын.","Именно я говорю «Пошли!» и поднимаю всех с места.","I am the one who says “Let’s go!” and gets everyone up."],
    8: ["«Қатесін істеп жүріп түзеймін» деп бастап кетемін.","Начинаю сразу, а ошибки исправляю по ходу.","I start now and fix mistakes along the way."],
  },
  adaptability: {
    8: ["Ойламаған жағдай шықса, қолымда барымен-ақ реттеп кетемін.","Если случается неожиданное, справляюсь с тем, что есть под рукой.","When something unexpected happens, I manage with what I have."],
    10: ["Бәрін алдын ала білмесем де, «істей келе реттеледі» деймін.","Даже если не всё ясно заранее, говорю: «По ходу разберёмся».","Even when not everything is clear in advance, I say, “We’ll sort it out as we go.”"],
  },
  analytical: {
    9: ["Екі оқиға қатар болса, араларында байланыс бар ма деп тексеремін.","Если два события совпали, проверяю, есть ли между ними связь.","When two things happen together, I check whether they are really linked."],
    11: ["Таңдау қиын болса, әр нұсқаның жақсы-жаманын салыстырып шығамын.","Когда трудно выбрать, сравниваю плюсы и минусы каждого варианта.","When a choice is hard, I compare the pros and cons of each option."],
  },
  arranger: {
    10: ["Бірнеше жерге баратын болсам, қайсысына бірінші барған дұрыс екенін ойлап аламын.","Если надо зайти в несколько мест, сначала прикидываю, куда выгоднее пойти раньше.","If I have several places to go, I first work out the best order."],
  },
  belief: {
    1: ["Ата-анам үйреткен адалдықты қайда жүрсем де ұстанамын.","Всегда и везде живу честно, как научили родители.","Wherever I am, I stay honest, as my parents taught me."],
    4: ["Оңай келген ақшадан гөрі, еңбекпен тапқаным мені қуантады.","Заработанное трудом радует меня больше, чем лёгкие деньги.","What I earn by work makes me happier than easy money."],
    10: ["Дұрыс деп санайтын нәрсемді сөзбен емес, іспен көрсетемін.","То, что считаю правильным, показываю делом, а не словами.","I show what I believe is right by actions, not words."],
  },
  communication: {
    3: ["Сөйлегенде сөз іздеп қиналмаймын, сөз өзі келе береді.","Когда говорю, слова находятся сами.","When I speak, the words come easily."],
    6: ["Біреудің айтқанын жеткізсем, даусы мен қимылын да келтіремін.","Пересказывая чужие слова, изображаю и голос, и жесты.","When I repeat what someone said, I copy the voice and gestures too."],
    9: ["Ұзақ оқиғаны адамдар жалықпайтындай етіп айтып беремін.","Даже длинную историю рассказываю так, что никто не скучает.","I can tell even a long story without anyone getting bored."],
  },
  connectedness: {
    5: ["Бүгін істегенім ертең басқа біреуге әсер етеді деп ойлаймын.","Думаю, что мой сегодняшний поступок завтра повлияет на кого-то ещё.","I think that what I do today will affect someone else tomorrow."],
    6: ["Суды бекер ағызып қойса, обал деп ойлаймын.","Когда вода льётся зря, думаю, что это грех.","When water runs for nothing, I feel that it is wrong."],
    10: ["Қай елдің адамымен сөйлессем де, ортақ жеріміз бар екенін сеземін.","С человеком из любой страны чувствую, что у нас есть что-то общее.","With a person from any country, I feel that we have something in common."],
  },
  consistency: {
    6: ["Жақыным болса да, басқаға қойған талапты соған да қоямын.","С близких спрашиваю так же, как со всех остальных.","I hold people close to me to the same rules as everyone else."],
  },
  context: {
    5: ["Жаңа нәрсе естісем, оның қайдан шыққанын білгім келеді.","Услышав что-то новое, хочу узнать, откуда это пошло.","When I hear of something new, I want to know where it came from."],
  },
  empathy: {
    1: ["Досым қиналса, оның жағдайын өз басымдай сеземін.","Когда другу плохо, чувствую это как своё.","When a friend is in trouble, I feel it as if it were my own."],
    3: ["Досым айтпай тұрып-ақ, қиналып жүргенін сеземін.","Чувствую, что другу тяжело, ещё до того, как он скажет.","I sense that a friend is struggling before they say a word."],
    8: ["Бейтаныс адам қиналып тұрса да, жаным ашиды.","Даже когда плохо незнакомому человеку, мне больно за него.","Even when a stranger is suffering, I feel for them."],
  },
  focus: {
    3: ["Бірнеше іске қатар кіріспей, біреуіне ғана көңіл бөлемін.","Не берусь за несколько дел сразу, занимаюсь одним.","I do not take on several things at once; I give my attention to one."],
    10: ["Ара-арасында «мақсатыма жақындап келемін бе?» деп тексеріп қоямын.","Время от времени проверяю: «Приближаюсь ли я к цели?»","From time to time I check whether I am getting closer to my goal."],
  },
  futuristic: {
    5: ["Бір жаңалық көрсем, он жылдан кейін не өзгеретінін ойлаймын.","Увидев новинку, думаю, что изменится через десять лет.","When I see something new, I think about what will change in ten years."],
  },
  harmony: {
    4: [["Сыныпта реніш болса, алдымен соны шешейік деймін.","Если в классе кто-то в обиде, предлагаю сначала уладить это.","If there are hard feelings in class, I say we should settle them first."],["Ұжымда реніш болса, алдымен соны шешейік деймін.","Если в коллективе кто-то в обиде, предлагаю сначала уладить это.","If there are hard feelings in the team, I say we should settle them first."]],
  },
  ideation: {
    0: ["Жуынып тұрсам да, жолда келе жатсам да, басыма жаңа ой келе береді.","Новые мысли приходят и под душем, и в дороге.","New ideas come to me in the shower and on the road."],
  },
  includer: {
    1: ["Қонақта жалғыз отырған адамды көрсем, қасына барамын.","Если в гостях кто-то сидит один, подсаживаюсь к нему.","If someone sits alone at a party, I go over to them."],
  },
  individualization: {
    6: ["Бір кеңес бәріне жарай бермейді деп ойлаймын.","Думаю, что один и тот же совет подходит не всем.","I think the same advice does not work for everyone."],
    8: ["Әр досыммен оның мінезіне қарай сөйлесемін.","С каждым другом разговариваю по-своему, с учётом его характера.","I talk to each friend in the way that suits their character."],
    9: ["Әр адамның жүрісі мен сөзіндегі ерекшелікті бірден байқаймын.","Сразу замечаю, чем особенны походка и речь каждого человека.","I notice at once what is special in the way each person walks and talks."],
  },
  intellection: {
    4: ["Менен «не ойлап отырсың?» деп жиі сұрайды.","Меня часто спрашивают: «О чём думаешь?»","People often ask me what I am thinking about."],
    6: ["Күрделі ой айтылса, оны түбіне дейін ойлап шыққым келеді.","Услышав сложную мысль, хочу обдумать её до конца.","When I hear a complex idea, I want to think it all the way through."],
  },
  learner: {
    1: ["Күніне бір жаңа нәрсе білмесем, бірдеңе жетпей тұрады.","Если за день не узнаю ничего нового, чего-то не хватает.","If I learn nothing new in a day, something feels missing."],
    10: [["Үйрену маған ойын сияқты қызық.","Учиться мне интересно, как играть.","Learning is as much fun for me as a game."],["Жаңа нәрсе үйреніп отырсам, демалып қалғандай боламын.","Когда учусь новому, будто отдыхаю.","Learning something new feels like a rest to me."]],
  },
  maximizer: {
    1: ["Дайын жұмысыма тағы бір қарап, одан да жақсартамын.","Просматриваю готовую работу ещё раз и делаю её ещё лучше.","I go over my finished work once more and make it even better."],
  },
  positivity: {
    1: ["Жаман күні де бір жақсы жағын тауып, қасымдағыларға айтып жүремін.","Даже в плохой день нахожу что-то хорошее и говорю об этом тем, кто рядом.","Even on a bad day I find something good and tell the people around me."],
    8: ["Әңгіме мұңға кетсе, бір жылы сөзбен көңілді көтеремін.","Если разговор становится грустным, поднимаю настроение тёплым словом.","When a conversation turns sad, I lift the mood with a warm word."],
  },
  responsibility: {
    10: ["Бірдеңені ұмытып кетсем, ақталмай, бірден істеймін.","Если что-то забуду, не оправдываюсь, а сразу делаю.","If I forget something, I make no excuses and do it right away."],
    11: ["Біреу маған іс тапсырса, бітпейінше ойымнан шықпайды.","Если мне что-то поручили, думаю об этом, пока не сделаю.","If someone gives me a task, it stays on my mind until it is done."],
  },
  restorative: {
    1: ["Біреудің ісі шатасып қалса, түзетуге маған келеді.","Если у кого-то дело запуталось, исправлять его идут ко мне.","When someone’s work gets into a mess, they come to me to fix it."],
    9: ["Жұмыс істемей тұрған нәрсені қайта жүргізіп жібергенді ұнатамын.","Люблю заставить снова работать то, что перестало работать.","I like getting something that has stopped working going again."],
    11: ["Дайын істі жүргізгеннен гөрі, шатасқан істі түзеген маған қызық.","Разбирать запутанное дело мне интереснее, чем вести готовое.","I find fixing a tangled job more interesting than running a smooth one."],
  },
  self_assurance: {
    9: ["Қателессем де, өзіме деген сенімім азаймайды.","Даже после ошибки продолжаю верить в себя.","Even after a mistake I keep believing in myself."],
    10: ["Бәрінен басқаша шешім қабылдасам да, қысылмаймын.","Не смущаюсь, даже если моё решение не такое, как у всех.","I am not embarrassed when my decision is different from everyone else’s."],
  },
  significance: {
    0: ["Адамдар мені жақсы ісіммен білсе екен деймін.","Хочу, чтобы люди знали меня по хорошим делам.","I want people to know me for the good things I do."],
    6: ["Бір күні мені көп адам танитын болса деп армандаймын.","Мечтаю, что однажды меня будут знать многие.","I dream that one day many people will know who I am."],
  },
  strategic: {
    3: ["Жұмыс көп болса, тезірек бітірудің жолын табамын.","Когда работы много, нахожу способ сделать её быстрее.","When there is a lot of work, I find a way to get it done faster."],
    6: ["Бір жерге барсам, жолдың ең қысқасын тауып аламын.","Когда куда-то иду, нахожу самую короткую дорогу.","When I go somewhere, I find the shortest way."],
    8: ["Іс басталмай жатып, немен бітетінін болжап тұрамын.","Дело ещё не началось, а я уже предполагаю, чем оно кончится.","Before something even starts, I can guess how it will end."],
    9: ["Бірнеше жолдың ішінен ең тиімдісін тез таңдаймын.","Из нескольких путей быстро выбираю самый удачный.","I quickly pick the best of several ways."],
    11: ["Жоспарым іске аспай қалса деп, екінші жолын да дайындап қоямын.","На случай, если план не сработает, готовлю и второй путь.","I prepare a second way in case my plan does not work."],
  },
  woo: {
    10: ["Біреуге жақсы маман керек болса, «менің бір танысым бар» деймін.","Если кому-то нужен хороший специалист, говорю: «У меня есть знакомый».","If someone needs a good specialist, I say, “I know someone.”"],
  },
};

/** The statement of a talent for a round, in three languages. */
export function fixedItem(key, index, audience) {
  const item = FIXED[key]?.[index];
  if (!item) return newItem(key, index, audience);
  const words = Array.isArray(item[0]) ? item[audience === 'adult' ? 1 : 0] : item;
  return { kk: words[0], ru: words[1], en: words[2] };
}

// Twelve rounds of seventeen pairs, one letter for a talent in the order below (A is the first). Every talent is met once in a round and
// no two talents twice; 36 pairs of similar talents are compared directly. Two statements of one meaning are never in one pair nor
// within six questions of each other, and a talent comes back after nine questions at the earliest.
const TALENT_ORDER = 'achiever arranger belief consistency deliberative discipline focus responsibility restorative activator command communication competition maximizer self_assurance significance woo adaptability connectedness developer empathy harmony includer individualization positivity relator analytical context futuristic ideation input intellection learner strategic'.split(' ');
const ROUNDS = [
  "BUQEZGYITSMKdhaWNcODegbRXPHVFLCfAJ",
  "EaOWTUeRKNZVMbFDdCYHcAPhIQXLfgBGSJ",
  "UMbdTeNVRcQFfYLZXOKhgBPCAaGIEJDHSW",
  "FbchKQfMaVNXJILHGOETBRWUCSYeZdgPDA",
  "QcTHEIFMBbJCheZgAGVDOPUaKWdXfSRNLY",
  "AZMHFhEOVcQbadNfYDeJRWSICLgTXUGKPB",
  "OFecWEDQHALaIbgGXYVRCZUNhfPSKJTdMB",
  "aGgAWVDUYEbNCQRZhTHFPLeKBScdIfJOMX",
  "WbVCRgZYSHhEfDAOGFINQLUeaBdKcTPMJX",
  "HCVFfZRUEBLbKSAeXTYhgcONIaPdDMGJWQ",
  "RXZEBFhUOKcCbedGNMHWgIVAJPQYLSTDaf",
  "UEdWbCIANBFPYReLMTGVhaXKcDJfSgHQOZ",
];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefgh';
/** [[[first talent, second talent], …17], …12] */
export const PAIRS3 = ROUNDS.map(row => row.match(/../g).map(pair => [...pair].map(letter => TALENT_ORDER[LETTERS.indexOf(letter)])));
