// BAĞYT · 10–15 professions from different fields, ranked by all completed tests with fixed shares.
import { careerGroups } from '../career-catalog.js?v=89';
import { FAMILIES, FIELDS } from './families.js?v=65';
import { typeFit } from './type-fit.js?v=82';
import { talentFit } from './talent-fit.js?v=184';
import { directions, shiftOf, chosenObject, list } from './evidence.js?v=184';

export const TARGET = 12;
const LIMIT = 14;
// Share of every source in the ranking, set by the owner of the platform: RIASEC and the 16 types weigh the same.
// These four add up to 100. An additional test joins with its own share, and without a test the rest keep their proportions.
export const SHARES = { riasec: 38, types16: 38, anketa: 17, work_prefs: 7,
  abilities: 12, klimov: 12, gardner: 12, qabilet: 8, personality: 6, values: 5, motivation: 4, psychotype: 4, enneagram: 3, egogram: 3 };
// With ÄLEUET (second version, all 34 talents) the owner puts the emphasis on it. A missing test leaves its share to the rest in proportion.
export const TALENT_SHARES = { ...SHARES, qabilet: 40, riasec: 25, types16: 20, anketa: 10, work_prefs: 5 };
// Sources are measured in different units, so each is divided by its own spread over all programmes.
// A source that barely tells programmes apart is divided by at least this much and stays quiet.
const QUIET = { types16: 0.2, anketa: 4 }, QUIET_TALENTS = 0.12;
const QUIET_TEST = 5;
const catalog = careerGroups();
// Families that mix several school subjects: what this exact programme needs.
const OWN_SUBJECTS = { B009: ['math'], B010: ['physics'], B012: ['chem'], B013: ['bio'], B014: ['geo'], B015: ['hist'], B008: ['law'], B120: ['physics'],
  B016: ['kaz'], B017: ['rus'], B018: ['eng'], B050: ['bio'], B053: ['chem'], B054: ['physics'], B055: ['math'] };
const needs = (family, code) => OWN_SUBJECTS[code] || family.subjects;

/** What each source says about each programme, before the shares are applied. */
function rateOptions(latest, model, answers, types, talents) {
  const liking = [...new Set([...list(answers.fav_subjects), ...list(answers.easy_subjects)])], hardOnes = list(answers.hard_subjects);
  const wish = String(answers.dream_jobs || ''), shifts = {};
  for (const [dim, rows] of Object.entries(model.support)) for (const { test, shift } of rows) (shifts[test] ||= {})[dim] = shift;
  const extra = family => ({ gardner: shiftOf(latest, 'gardner', family.minds), klimov: shiftOf(latest, 'klimov', [family.object]),
    values: shiftOf(latest, 'values', family.values), work_prefs: shiftOf(latest, 'work_prefs', family.work) });
  return Object.entries(FAMILIES).flatMap(([key, family]) => {
    const dream = family.dream.test(wish), own = extra(family);
    return family.codes.map((code, order) => ({ ...catalog.get(code), order })).filter(group => group.code && group.profile?.length === 2).map(group => {
      const liked = needs(family, group.code).filter(subject => liking.includes(subject));
      const hard = needs(family, group.code).filter(subject => hardOnes.includes(subject) && !liking.includes(subject));
      const subjectMatch = answers.unt_pair && answers.unt_pair !== 'unknown' && group.known(answers.unt_pair) ? group.accepts(answers.unt_pair) : null;
      const named = group.title.some(title => wish.toLowerCase().includes(title.toLowerCase()));
      const interest = test => (2 * (shifts[test][group.profile[0]] || 0) + (shifts[test][group.profile[1]] || 0)) / 3;
      const parts = {};
      for (const test of Object.keys(shifts)) if (test !== 'types16') parts[test] = interest(test) + (own[test] || 0);
      if (types) parts.types16 = types[key];
      if (talents) parts.qabilet = talents[key];
      if (latest.has('anketa')) parts.anketa = 0.3 * (parts.anketa || 0) + Math.min(12, liked.length * 6) - Math.min(12, hard.length * 6)
        + (subjectMatch ? 5 : 0) + (named ? 4 : 0) + (dream ? 12 : 0) + (chosenObject(latest) === family.object ? 4 : 0);
      return { key, family, group: { ...group, liked, hard, subjectMatch }, dream, parts };
    });
  });
}

/** Families from the closest to the farthest. */
function rank(options, talents) {
  const shares = talents ? TALENT_SHARES : SHARES;
  const sources = [...new Set(options.flatMap(option => Object.keys(option.parts)))].filter(test => shares[test]);
  // The owner splits what is left after the questionnaire and work_prefs equally between two main tests.
  // On a link with the Klimov test in place of the 16 types, Klimov is the second main test.
  const shareOf = test => test === 'klimov' && !sources.includes('types16') ? shares.types16 : shares[test];
  const total = sources.reduce((sum, test) => sum + shareOf(test), 0);
  const scales = sources.map(test => {
    const values = options.map(option => option.parts[test]), average = values.reduce((sum, value) => sum + value, 0) / values.length;
    const spread = Math.sqrt(values.reduce((sum, value) => sum + (value - average) ** 2, 0) / values.length);
    return { test, average, size: Math.max(spread, talents && test === 'qabilet' ? QUIET_TALENTS : QUIET[test] || QUIET_TEST), share: shareOf(test) / total };
  });
  const families = new Map();
  for (const option of options) {
    option.score = 10 * scales.reduce((sum, { test, average, size, share }) => sum + share * (option.parts[test] - average) / size, 0) - option.group.order * 0.6;
    families.set(option.key, [...(families.get(option.key) || []), option]);
  }
  return [...families.values()].map(rows => {
    const [best, ...near] = rows.sort((a, b) => b.score - a.score);
    return { key: best.key, family: best.family, group: best.group, near: near.slice(0, 3).map(row => row.group), all: rows.map(row => [row.group.code, row.score]),
      score: best.score, liked: best.group.liked, hard: best.group.hard, dream: best.dream };
  }).sort((a, b) => b.score - a.score || a.key.localeCompare(b.key));
}

/** Careers for the report. An empty list means the answers give no reliable direction yet. */
export function recommend(latest) {
  const model = directions(latest);
  const answers = latest.get('anketa')?.answers || {};
  const measured = model.sources.filter(test => test !== 'anketa');
  const spread = model.pct[model.top[0]] - model.pct[model.top[5]];
  const types = typeFit(latest), talents = talentFit(latest);
  const enough = Boolean(types) || measured.includes('riasec') || measured.length >= 2 || Boolean(talents);
  const answered = types || talents || latest.get('riasec')?.result?.pct || measured.length;
  if (!enough || (spread < 4 && !talents)) return { model, careers: [], reason: answered ? 'flat' : 'few' };
  const ranked = rank(rateOptions(latest, model, answers, types, talents), talents);
  const used = {};
  const picked = [];
  const take = item => { picked.push(item); used[item.family.field] = (used[item.family.field] || 0) + 1; };
  const floor = ranked[0].score - 0.6 * (ranked[0].score - ranked.at(-1).score);
  // 1. The best profession of each field. 2. A second one from strong fields; arts and design never get a second place.
  for (const item of ranked) if (!used[item.family.field] && (item.score >= floor || picked.length < 8) && picked.length < TARGET) take(item);
  const second = ranked.filter(item => !picked.includes(item) && item.family.field !== 'creative');
  for (const item of second) if (picked.length < TARGET && used[item.family.field] < 2 && item.score >= floor) take(item);
  for (const item of second) if (picked.length < 10 && !picked.includes(item) && used[item.family.field] < 2) take(item);
  // The student's own idea is always discussed, unless arts already have their single place.
  for (const item of ranked) {
    if (item.dream && !picked.includes(item) && picked.length < LIMIT && !(item.family.field === 'creative' && used.creative)) take(item);
  }
  const careers = picked.sort((a, b) => b.score - a.score).map((item, index) =>
    ({ ...item, fieldName: FIELDS[item.family.field], tier: index < 4 ? 0 : index < 8 ? 1 : 2 }));
  return { model, careers, reason: null, weak: spread < 12, ranked, groups: new Map(ranked.flatMap(item => item.all).sort((a, b) => a[1] - b[1])) };
}
