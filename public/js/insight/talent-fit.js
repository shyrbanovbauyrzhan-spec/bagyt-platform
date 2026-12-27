// BAĞYT · how well all 34 talents of ÄLEUET fit a piece of work: for its own profession list (talent-report.js) and for
// the list made from several tests (recommend.js). Only the second version of the test (result.version 2) counts this way;
// the lists of people who took the first version stay as they were.
import { TALENTS } from '../tests/qabilet.js?v=184';
import { WEIGHTS } from '../tests/qab-weights.js?v=184';

const KEYS = Object.keys(TALENTS), ESSENTIAL = 3, HELPFUL = 1.5, LOW = 26, GAP = 0.12;
export const needIn = (row, key) => row.essential.includes(key) ? ESSENTIAL : row.helpful.includes(key) ? HELPFUL : 0;
/** Correlation: 1 when what the work needs is exactly what the person is strong in, below 0 when it is the opposite. */
export function likeness(one, two) {
  const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length, a = mean(one), b = mean(two);
  const sum = (left, right, x, y) => left.reduce((total, value, index) => total + (value - x) * (right[index] - y), 0);
  return sum(one, two, a, b) / (Math.sqrt(sum(one, one, a, a) * sum(two, two, b, b)) || 1);
}
/** Essential talents that stand near the end of the list, the lowest first; each of them takes GAP off the score. */
export const hardIn = (row, rank) => row.essential.filter(key => rank.indexOf(key) + 1 >= LOW).sort((a, b) => rank.indexOf(b) - rank.indexOf(a));
export const penalty = hard => GAP * hard.length;

// Families of recommend.js: professions of qab-weights.js with a similar working day, or a row of their own [essential, helpful].
const own = (essential, helpful) => ({ essential: essential.split(' '), helpful: helpful.split(' ') });
const FAMILY = {
  code: ['soft', 'cyber'], digitalTeaching: ['teacher', 'soft'], counseling: ['psych', 'social'], childhood: ['presch'], languageTeaching: ['teacher', 'transl'], metricsTeaching: ['teacher', 'research'],
  language: ['transl'], diplomacy: [own('communication strategic deliberative input', 'harmony context woo responsibility command adaptability analytical self_assurance')],
  culture: [own('context input connectedness communication', 'intellection learner responsibility ideation discipline maximizer includer')],
  electrical: ['energy', 'mech'], quantitative: ['data', 'research'], vehicleEngineering: [own('restorative focus discipline responsibility', 'analytical adaptability achiever learner consistency arranger')],
  pilot: [own('discipline focus self_assurance responsibility', 'deliberative adaptability command analytical learner strategic consistency')],
  construction: ['civil'], architecture: ['arch'], materials: ['mech', 'energy'], manufacturing: [own('discipline analytical consistency achiever', 'arranger restorative responsibility focus learner deliberative')],
  extraction: ['geo', 'energy'], water: ['eco', 'energy'], land: [own('discipline analytical focus input', 'context responsibility consistency deliberative achiever connectedness')],
  agriculture: ['agro'], ecology: ['eco'], safety: ['rescue'], markets: ['entre', 'market', 'fin'], audits: ['fin'], logistics: ['logist'], law: ['law'],
  publicResearch: [own('intellection input analytical context', 'learner communication connectedness belief individualization ideation')], heritage: [own('context input intellection learner', 'analytical focus connectedness communication deliberative')],
  hospitality: ['tour'], lifeScience: ['research', 'pharm'], veterinary: ['vet'], medicine: ['doctor', 'surgeon', 'nurse'], publicHealth: [own('responsibility analytical discipline connectedness', 'deliberative input communication consistency learner empathy belief')],
  pharmacy: ['pharm'], sports: ['coach'], artTeaching: [own('developer ideation communication maximizer', 'positivity individualization empathy includer significance')],
  music: [own('achiever significance maximizer focus', 'discipline empathy ideation competition connectedness self_assurance')], performance: [own('communication significance empathy self_assurance', 'adaptability ideation positivity woo maximizer achiever')],
  mediaProduction: [own('ideation maximizer adaptability input', 'communication futuristic achiever significance activator focus')], design: ['ux', 'arch'], mediaWriting: ['journ'],
};
const ROWS = Object.fromEntries(Object.entries(FAMILY).map(([key, rows]) => [key, rows.map(row => typeof row === 'string' ? WEIGHTS[row] : row)]));
const needOf = (family, key) => ROWS[family].reduce((sum, row) => sum + needIn(row, key), 0) / ROWS[family].length;
const resultOf = latest => { const result = latest.get('qabilet')?.result; return result?.version === 2 && KEYS.every(key => result.rank?.includes(key) && Number.isFinite(result.pct?.[key])) ? result : null; };

/** Fit of every family, about -1..1; null without the second version of ÄLEUET. */
export function talentFit(latest) {
  const result = resultOf(latest);
  if (!result) return null;
  const person = KEYS.map(key => result.pct[key]);
  return Object.fromEntries(Object.keys(FAMILY).map(key => [key, likeness(KEYS.map(talent => needOf(key, talent)), person) - penalty(ROWS[key].flatMap(row => hardIn(row, result.rank))) / ROWS[key].length]));
}
/** Up to three talents of the student that this family needs most, and the one it needs that stands near the end. */
export function talentReasons(latest, family) {
  const result = resultOf(latest);
  if (!result) return { near: [], far: [] };
  const place = key => result.rank.indexOf(key) + 1, needed = KEYS.filter(key => needOf(family, key) >= HELPFUL);
  return { near: needed.filter(key => place(key) <= 12).sort((a, b) => needOf(family, b) * (35 - place(b)) - needOf(family, a) * (35 - place(a))).slice(0, 3), far: needed.filter(key => needOf(family, key) > HELPFUL && place(key) >= LOW).sort((a, b) => place(b) - place(a)).slice(0, 1) };
}
