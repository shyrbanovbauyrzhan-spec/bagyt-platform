// BAĞYT · 10–15 professions from different fields, ranked by all completed tests.
import { careerGroups } from '../career-catalog.js?v=80';
import { FAMILIES, FIELDS } from './families.js?v=65';
import { directions, shiftOf, chosenObject, list } from './evidence.js?v=80';

export const TARGET = 12;
const LIMIT = 14;
const catalog = careerGroups();
// Families that mix several school subjects: what this exact programme needs.
const OWN_SUBJECTS = { B009: ['math'], B010: ['physics'], B012: ['chem'], B013: ['bio'], B014: ['geo'], B015: ['hist'], B008: ['law'], B120: ['physics'],
  B016: ['kaz'], B017: ['rus'], B018: ['eng'], B050: ['bio'], B053: ['chem'], B054: ['physics'], B055: ['math'] };
const needs = (family, code) => OWN_SUBJECTS[code] || family.subjects;

function rateFamily(key, family, latest, model, answers) {
  const subjects = { liked: [...new Set([...list(answers.fav_subjects), ...list(answers.easy_subjects)])], hard: list(answers.hard_subjects) };
  const likedOf = code => needs(family, code).filter(subject => subjects.liked.includes(subject));
  const hardOf = code => needs(family, code).filter(subject => subjects.hard.includes(subject) && !subjects.liked.includes(subject));
  const dream = family.dream.test(String(answers.dream_jobs || ''));
  const options = family.codes.map((code, order) => ({ ...catalog.get(code), order })).filter(group => group.code && group.profile?.length === 2)
    .map(group => {
      const interest = (2 * model.pct[group.profile[0]] + model.pct[group.profile[1]]) / 3;
      const subjectMatch = answers.unt_pair && answers.unt_pair !== 'unknown' && group.known(answers.unt_pair)
        ? group.accepts(answers.unt_pair) : null;
      const named = group.title.some(title => String(answers.dream_jobs || '').toLowerCase().includes(title.toLowerCase()));
      const liked = likedOf(group.code), hard = hardOf(group.code);
      const subjectScore = Math.min(12, liked.length * 6) - Math.min(12, hard.length * 6);
      return { ...group, liked, hard, interest, subjectMatch, score: interest + subjectScore + (subjectMatch ? 5 : 0) + (named ? 4 : 0) - group.order * 1.2 };
    }).sort((a, b) => b.score - a.score);
  if (!options.length) return null;
  const minds = shiftOf(latest, 'gardner', family.minds);
  const object = shiftOf(latest, 'klimov', [family.object]) * 0.6 + (chosenObject(latest) === family.object ? 10 : 0);
  const values = shiftOf(latest, 'values', family.values);
  const work = shiftOf(latest, 'work_prefs', family.work);
  const extra = 0.4 * minds + 0.25 * object + 0.12 * values + 0.12 * work + (dream ? 12 : 0), score = options[0].score + extra;
  return { key, family, group: options[0], near: options.slice(1, 4), all: options.map(option => [option.code, option.score + extra]), score, liked: options[0].liked, hard: options[0].hard, dream, minds, object, values, work };
}

/** Careers for the report. An empty list means the answers give no reliable direction yet. */
export function recommend(latest) {
  const model = directions(latest);
  const answers = latest.get('anketa')?.answers || {};
  const measured = model.sources.filter(test => test !== 'anketa');
  const spread = model.pct[model.top[0]] - model.pct[model.top[5]];
  const enough = measured.includes('riasec') || measured.length >= 2;
  const answered = latest.get('riasec')?.result?.pct || measured.length;
  if (!enough || spread < 4) return { model, careers: [], reason: answered ? 'flat' : 'few' };
  const ranked = Object.entries(FAMILIES).map(([key, family]) => rateFamily(key, family, latest, model, answers))
    .filter(Boolean).sort((a, b) => b.score - a.score || a.key.localeCompare(b.key));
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
