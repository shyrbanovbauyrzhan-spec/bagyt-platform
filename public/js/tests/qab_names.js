// ÄLEUET · the shown names of the four groups and of every talent (kk/ru/en). They are Бағыт's own wording.
// The keys are internal: saved results and the career lists refer to them, so they never change and are never shown.

// Bauyrzhan asked (26 December 2026) for the matching Gallup names in brackets. They are Gallup's trademarks:
// put false here and they disappear from the site, the PDF and the pictures at once.
export const SHOW_GALLUP = true;

export const GROUP_NAMES = {
  exe: ['Іскерлік', 'Деловитость', 'Getting things done', 'Executing'],
  inf: ['Жетекшілік', 'Лидерство', 'Leading people', 'Influencing'],
  rel: ['Тіл табысу', 'Общение', 'Getting on with people', 'Relationship Building'],
  str: ['Ойлау', 'Мышление', 'Mind and ideas', 'Strategic Thinking'],
};
export const TALENT_NAMES = {
  achiever: ['Еңбекқорлық', 'Трудолюбие', 'Tireless work', 'Achiever'],
  arranger: ['Ұйымдастыра білу', 'Умение организовать', 'Making it all fit', 'Arranger'],
  belief: ['Берік ұстаным', 'Твёрдые принципы', 'Firm principles', 'Belief'],
  consistency: ['Әділдік', 'Равный подход', 'Treating all alike', 'Consistency'],
  deliberative: ['Байыптылық', 'Осторожность', 'Thinking twice', 'Deliberative'],
  discipline: ['Жинақылық', 'Собранность', 'Orderliness', 'Discipline'],
  focus: ['Мақсаттан таймау', 'Верность цели', 'Staying on target', 'Focus'],
  responsibility: ['Сөзде тұру', 'Верность слову', 'Keeping your word', 'Responsibility'],
  restorative: ['Қиынның шешімін табу', 'Умение исправить', 'Putting things right', 'Restorative'],
  activator: ['Іске тез кірісу', 'Быстрый старт', 'Quick start', 'Activator'],
  command: ['Батыл шешім', 'Смелые решения', 'Taking the wheel', 'Command'],
  communication: ['Сөз шеберлігі', 'Мастерство слова', 'A way with words', 'Communication'],
  competition: ['Жеңіске ұмтылу', 'Стремление к победе', 'Drive to win', 'Competition'],
  maximizer: ['Сапаға талап', 'Высокая планка', 'Polishing skills', 'Maximizer'],
  self_assurance: ['Өзіне сену', 'Вера в себя', 'Trust in yourself', 'Self-Assurance'],
  significance: ['Із қалдыру', 'Желание оставить след', 'Leaving a mark', 'Significance'],
  woo: ['Тез танысу', 'Лёгкость знакомства', 'Making friends fast', 'Woo'],
  adaptability: ['Икемділік', 'Гибкость', 'Flexibility', 'Adaptability'],
  connectedness: ['Ортақтықты сезіну', 'Чувство общности', 'Seeing the links', 'Connectedness'],
  developer: ['Ұстаздық', 'Умение учить', 'Helping others grow', 'Developer'],
  empathy: ['Жанашырлық', 'Чуткость', 'Sensing feelings', 'Empathy'],
  harmony: ['Татуластыру', 'Умение мирить', 'Peacemaking', 'Harmony'],
  includer: ['Бауырмалдық', 'Место для каждого', 'Room for everyone', 'Includer'],
  individualization: ['Адам тани білу', 'Знание людей', 'Seeing each person', 'Individualization'],
  positivity: ['Жайдарылық', 'Весёлый нрав', 'Lifting spirits', 'Positivity'],
  relator: ['Шынайы достық', 'Крепкая дружба', 'Close friendship', 'Relator'],
  analytical: ['Дәлелге сүйену', 'Опора на факты', 'Relying on facts', 'Analytical'],
  context: ['Өткеннен сабақ алу', 'Уроки прошлого', 'Learning from the past', 'Context'],
  futuristic: ['Алысты болжау', 'Взгляд вдаль', 'Looking far ahead', 'Futuristic'],
  ideation: ['Жаңа ой табу', 'Рождение идей', 'Finding new ideas', 'Ideation'],
  input: ['Ақпарат жинау', 'Сбор знаний', 'Gathering knowledge', 'Input'],
  intellection: ['Терең ойлану', 'Глубокие раздумья', 'Deep reflection', 'Intellection'],
  learner: ['Білімге құштарлық', 'Жажда учиться', 'Love of learning', 'Learner'],
  strategic: ['Жол таба білу', 'Выбор верного пути', 'Finding the way', 'Strategic'],
};

/** The Gallup name of a talent or a group, or an empty string when it is switched off. */
export const gallupName = key => SHOW_GALLUP ? (TALENT_NAMES[key] || GROUP_NAMES[key])?.[3] || '' : '';
