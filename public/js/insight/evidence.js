// BAĞYT · turns the results of all completed tests into comparable evidence.
// Scores of different tests are never compared directly. Inside each test we look at how far a scale
// is from the student's own average, so a student who rates everything high gains no extra points.
import { TALENTS } from '../tests/qabilet.js?v=175';

export const DIMS = ['R', 'I', 'A', 'S', 'E', 'C'];
const ok = value => Number.isFinite(value) && value >= 0 && value <= 100;
const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length;

/** One scale of one test, 0..100. `dom:str` is the average of a QABILET domain. */
export function scale(latest, test, key, inverted) {
  const pct = latest.get(test)?.result?.pct;
  if (!pct) return null;
  let value = pct[key];
  if (key.startsWith?.('dom:')) {
    const values = Object.entries(TALENTS).filter(([, talent]) => talent.dom === key.slice(4)).map(([id]) => pct[id]).filter(ok);
    value = values.length ? Math.round(mean(values)) : null;
  }
  return ok(value) ? (inverted ? 100 - value : value) : null;
}

const strong = values => (2 * Math.max(...values) + mean(values)) / 3;
// How each test speaks about the six directions of work: [scales, inverted scales marked with "-"].
const LINKS = {
  riasec: [3, { R: ['R'], I: ['I'], A: ['A'], S: ['S'], E: ['E'], C: ['C'] }],
  abilities: [1, { I: ['0'], S: ['1'], R: ['2'], A: ['3'], E: ['4'], C: ['4'] }],
  klimov: [1, { R: ['T'], I: ['N', 'S'], A: ['A'], S: ['H'], C: ['S'] }],
  gardner: [1, { R: ['body'], I: ['logic', 'nature'], A: ['space', 'music', 'ling'], S: ['inter'] }],
  qabilet: [0.6, { I: ['dom:str'], S: ['dom:rel'], E: ['dom:inf'], C: ['dom:exe'] }],
  personality: [0.5, { A: ['imagination'], S: ['agreeableness'], E: ['extraversion'], C: ['conscientiousness'] }],
  types16: [0.5, { R: ['SN', 'TF'], I: ['-SN', 'TF'], A: ['-SN', '-JP'], S: ['-TF', 'EI'], E: ['EI', 'JP'], C: ['SN', 'JP'] }],
  values: [0.4, { A: ['0'], C: ['1'], S: ['2'], E: ['3'], I: ['4'] }],
  motivation: [0.3, { I: ['0'], S: ['2'], E: ['3', '4'] }],
  work_prefs: [0.3, { S: ['0'], I: ['1'], C: ['3'], E: ['4'] }],
  psychotype: [0.3, { A: ['H', 'S'], C: ['E'], E: ['P'], S: ['M'], I: ['S'] }],
  enneagram: [0.2, { C: ['1', '6'], S: ['2'], E: ['3', '8'], A: ['4'], I: ['5'] }],
  egogram: [0.2, { C: ['0'], S: ['1'], I: ['2'], A: ['3'] }],
};
const ANSWERS = {
  free_time: { sport: 'R', read: 'I', draw: 'A', music: 'A', code: 'I', video: 'A', help: 'S', make: 'R', nature: 'R', learn: 'I', friends: 'S' },
  strengths: { logic: 'I', words: 'A', hands: 'R', people: 'S', art: 'A', sport: 'R', order: 'C', ideas: 'A', help: 'S', tech: 'R', lead: 'E', memory: 'I' },
  fav_subjects: { math: 'I', physics: 'I', chem: 'I', bio: 'I', it: 'I', law: 'E', kaz: 'A', rus: 'A', art: 'A', music: 'A', pe: 'R' },
  object: { people: 'S', tech: 'R', nature: 'R', signs: 'C', art: 'A' },
  lead: { leader: 'E', ideas: 'A', doer: 'R', checker: 'C', peace: 'S', presenter: 'E' },
};
const OBJECTS = { people: 'H', tech: 'T', nature: 'N', signs: 'S', art: 'A' };
export const list = value => value == null || value === '' ? [] : (Array.isArray(value) ? value : [value]).map(String);

/** Six directions from every completed test. 50 is the student's own average. */
export function directions(latest) {
  const sums = Object.fromEntries(DIMS.map(dim => [dim, 0]));
  const weights = Object.fromEntries(DIMS.map(dim => [dim, 0]));
  const support = Object.fromEntries(DIMS.map(dim => [dim, []]));
  const sources = [];
  const add = (test, weight, values) => {
    const entries = Object.entries(values);
    if (entries.length < 2) return;
    const average = mean(entries.map(([, value]) => value));
    if (Math.max(...entries.map(([, value]) => Math.abs(value - average))) < 3) return;
    sources.push(test);
    for (const [dim, value] of entries) {
      const shift = value - average;
      sums[dim] += weight * shift;
      weights[dim] += weight;
      support[dim].push({ test, value: Math.round(value), shift });
    }
  };
  for (const [test, [weight, map]] of Object.entries(LINKS)) {
    const values = {};
    for (const [dim, keys] of Object.entries(map)) {
      const found = keys.map(key => key[0] === '-' ? scale(latest, test, key.slice(1), true) : scale(latest, test, key));
      if (found.every(value => value != null)) values[dim] = test === 'types16' || test === 'klimov' ? mean(found) : strong(found);
    }
    add(test, weight, values);
  }
  const answers = latest.get('anketa')?.answers || {};
  const hits = Object.fromEntries(DIMS.map(dim => [dim, 0]));
  for (const [question, map] of Object.entries(ANSWERS)) {
    for (const answer of list(answers[question])) if (map[answer]) hits[map[answer]]++;
  }
  const most = Math.max(...Object.values(hits));
  if (most >= 2) add('anketa', 0.8, Object.fromEntries(DIMS.map(dim => [dim, 100 * hits[dim] / most])));
  // A direction covered by one light source moves less than one confirmed by many.
  const pct = Object.fromEntries(DIMS.map(dim =>
    [dim, Math.max(0, Math.min(100, Math.round(50 + sums[dim] / (weights[dim] + 0.6))))]));
  return { pct, support, sources, top: [...DIMS].sort((a, b) => pct[b] - pct[a]) };
}

/** Distance of chosen scales from the student's own average in that test. */
export function shiftOf(latest, test, keys) {
  const pct = latest.get(test)?.result?.pct;
  const all = Object.values(pct || {}).filter(ok);
  const chosen = keys.map(key => pct?.[key]).filter(ok);
  return all.length > 1 && chosen.length ? mean(chosen) - mean(all) : 0;
}
export const chosenObject = latest => OBJECTS[latest.get('anketa')?.answers?.object] || null;
