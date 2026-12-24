// BAĞYT · how the 16 personality types speak about families of professions.
// The type is the heaviest source of the profession list, interests (RIASEC) come second.
// Student letters are never cut at 50: a result near the middle counts partly for both neighbouring types.
const L = (kk, ru, en) => [kk, ru, en];
const AXES = ['EI', 'SN', 'TF', 'JP'];

// What the working day asks for: [E, S, T, J]. A minus means the opposite letter (I, N, F, P).
const NEEDS = {
  code: [-0.5, -0.6, 1, 0], digitalTeaching: [0.3, 0, 0.2, 0.4], counseling: [0.2, -0.7, -1, 0.2], childhood: [0.3, 0.5, -1, 0.4],
  languageTeaching: [0.5, -0.4, -0.7, 0.4], metricsTeaching: [0, -0.1, 0.4, 0.6], language: [0, -0.7, -0.6, -0.2], diplomacy: [0.9, -0.5, 0.2, 0.5],
  culture: [-0.3, -0.7, -0.5, 0.1], electrical: [-0.5, 0.3, 1, 0.3], quantitative: [-0.8, -0.8, 1, 0], vehicleEngineering: [-0.4, 0.8, 1, -0.3],
  pilot: [0, 0.7, 0.9, -0.3], construction: [0.4, 0.8, 0.9, 0.4], architecture: [-0.3, -0.7, 0.4, 0.3], materials: [-0.5, 0.4, 0.9, 0.4],
  manufacturing: [-0.1, 0.8, 0.8, 0.5], extraction: [-0.2, 0.8, 0.9, 0.1], water: [-0.4, 0.7, 0.5, 0.3], land: [-0.4, 0.7, 0.5, 0.7],
  agriculture: [-0.2, 0.9, 0, 0.2], ecology: [-0.4, -0.2, -0.3, 0], safety: [0.5, 1, 0.8, -0.1], markets: [1, -0.4, 0.4, 0],
  audits: [-0.4, 0.8, 0.7, 1], logistics: [0.4, 0.8, 0.7, 0.8], law: [0.5, 0, 0.7, 0.7], publicResearch: [0.3, -0.6, -0.1, 0.1],
  heritage: [-0.7, -0.1, -0.2, 0.2], hospitality: [1, 0.7, -0.6, 0.2], lifeScience: [-0.7, -0.3, 0.6, 0.3], veterinary: [-0.5, 0.7, -0.6, 0],
  medicine: [-0.2, 0.2, -0.3, 0.8], publicHealth: [0.1, 0.6, -0.7, 0.7], pharmacy: [-0.7, 0.7, 0, 0.9], sports: [0.9, 1, 0, -0.4],
  artTeaching: [0.2, -0.4, -0.8, 0], music: [-0.2, -0.1, -0.8, -0.5], performance: [1, 0.2, -0.7, -0.7], mediaProduction: [0.4, -0.4, -0.2, -0.7],
  design: [-0.5, -0.3, -0.5, -0.7], mediaWriting: [0.6, -0.8, -0.4, -0.3],
};
// Families named in the description of the type ("fits" in plain-kk.js and plain-ru.js), so the list never argues with that text.
const NAMED = {
  INTJ: ['code', 'electrical', 'quantitative', 'architecture', 'audits', 'lifeScience'], INTP: ['code', 'quantitative', 'lifeScience', 'electrical'],
  ENTJ: ['markets', 'law', 'diplomacy', 'logistics'], ENTP: ['markets', 'mediaWriting', 'law', 'code'],
  INFJ: ['counseling', 'languageTeaching', 'medicine', 'publicResearch'], INFP: ['language', 'design', 'counseling', 'childhood', 'mediaWriting'],
  ENFJ: ['languageTeaching', 'counseling', 'mediaWriting', 'publicResearch'], ENFP: ['mediaWriting', 'markets', 'languageTeaching', 'counseling', 'hospitality'],
  ISTJ: ['audits', 'law', 'manufacturing', 'pharmacy', 'safety', 'land'], ISFJ: ['medicine', 'publicHealth', 'pharmacy', 'childhood'],
  ESTJ: ['logistics', 'manufacturing', 'law', 'safety', 'audits', 'construction'], ESFJ: ['childhood', 'publicHealth', 'hospitality', 'counseling'],
  ISTP: ['vehicleEngineering', 'electrical', 'pilot', 'medicine', 'safety'], ISFP: ['design', 'veterinary', 'hospitality', 'mediaProduction'],
  ESTP: ['sports', 'safety', 'markets', 'construction'], ESFP: ['performance', 'hospitality', 'sports', 'childhood'],
};
const TYPES = Object.keys(NAMED);
const letters = latest => {
  const pct = latest.get('types16')?.result?.pct;
  return pct && AXES.every(axis => Number.isFinite(pct[axis])) ? AXES.map(axis => pct[axis]) : null;
};
const sign = (type, index) => type[index] === 'ESTJ'[index] ? 1 : -1;

/** Fit of every family with the student's type, about -1..1.4; null without the 16 types test. */
export function typeFit(latest) {
  const pct = letters(latest);
  if (!pct) return null;
  const chance = pct.map(value => 1 / (1 + Math.exp((50 - value) / 10)));
  const share = Object.fromEntries(TYPES.map(type => [type, chance.reduce((all, value, index) => all * (sign(type, index) > 0 ? value : 1 - value), 1)]));
  return Object.fromEntries(Object.entries(NEEDS).map(([key, needs]) => {
    const size = 2 * Math.hypot(...needs);
    return [key, TYPES.reduce((sum, type) =>
      sum + share[type] * (needs.reduce((all, need, index) => all + need * sign(type, index), 0) / size + (NAMED[type].includes(key) ? 0.5 : 0)), 0)];
  }));
}

const FEELS = {
  E: L('күнде адаммен көп сөйлесесің', 'каждый день много общения', 'you talk with people every day'), I: L('тыныш отырып, өзің ойланып істейтін жұмыс көп', 'много спокойной самостоятельной работы', 'much of the work is quiet and independent'),
  S: L('нақты іс істеп, нәтижесін көзбен көресің', 'дела конкретные, и результат видно сразу', 'the tasks are concrete and you see the result'), N: L('жаңа ой ойлап табу керек', 'нужно придумывать новое', 'you need to come up with new ideas'),
  T: L('шешімді есеп пен дәлелге қарап қабылдайсың', 'решения принимают по расчёту и фактам', 'decisions rest on logic and facts'), F: L('адамның көңілін түсіну керек', 'важно чувствовать людей', 'you need to understand how people feel'),
  J: L('жоспар мен тәртіп маңызды', 'важны план и порядок', 'planning and order are important'), P: L('жағдай жиі өзгереді, соған тез бейімделесің', 'всё часто меняется, и нужно быстро подстраиваться', 'things change often and you adapt quickly'),
};
/** Letters of the student that this work uses (`near`) and the ones it goes against (`far`). */
export function typeReasons(latest, key) {
  const pct = letters(latest), near = [], far = [];
  if (!pct) return { near, far };
  const order = AXES.map((_, index) => index).sort((a, b) => Math.abs(NEEDS[key][b]) - Math.abs(NEEDS[key][a]));
  for (const index of order) {
    const need = NEEDS[key][index], lean = pct[index] - 50, letter = 'ESTJ'[index], other = 'INFP'[index];
    if (Math.abs(lean) < 6 || Math.abs(need) < 0.4) continue;
    if (need * lean > 0) near.push(FEELS[need > 0 ? letter : other]);
    else if (Math.abs(need) >= 0.6) far.push(FEELS[need > 0 ? letter : other]);
  }
  return { near: near.slice(0, 2), far: far.slice(0, 1) };
}
