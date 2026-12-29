// BAĞYT · ÄLEUET, the score of the third version. The same Bradley–Terry model as before with one more "player": the person's own bar.
// "Both are me" says that the two statements are over the bar, "Neither is me" that they are under it, and that the two are level.
// So these answers help to place a talent, while "both equal" of the earlier versions had to be thrown away.
// Checked by simulation only (invented people), not yet against people who took the test twice.
export const BOTH = 'both', NEITHER = 'neither';
const PRIOR = 0.4, BAR_PRIOR = 0.02, BAR_WEIGHT = 0.5; // the same prior as in the second version; the bar itself is almost free
const FEWEST_CHOICES = 51, FEWEST_MEETINGS = 6, CLOSE_POINTS = 1;
/** Below this the two halves of the answers hardly agree: random tapping gives about 0. A provisional border. */
export const STEADY_LOW = 0.2;

/** matches: [first, second, share of the first, weight]; the last player is the bar. */
function fit(matches, players, exact) {
  const power = Array(players).fill(0), by = power.map(() => []);
  matches.forEach(match => { by[match[0]].push(match); by[match[1]].push(match); });
  for (let round = 0; round < 1000; round++) {
    let moved = 0;
    for (let k = 0; k < players; k++) {
      const prior = k === players - 1 ? BAR_PRIOR : PRIOR;
      let slope = -prior * power[k], bend = prior;
      for (const [a, b, share, weight] of by[k]) {
        const p = 1 / (1 + Math.exp(power[b] - power[a]));
        slope += weight * (a === k ? share - p : p - share); bend += weight * p * (1 - p);
      }
      const step = slope / bend;
      power[k] += step; moved = Math.max(moved, Math.abs(step));
    }
    if (moved < exact) return power;
  }
  return null;
}
function likeness(x, y) {
  const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length, mx = mean(x), my = mean(y);
  let xy = 0, xx = 0, yy = 0;
  x.forEach((value, i) => { xy += (value - mx) * (y[i] - my); xx += (value - mx) ** 2; yy += (y[i] - my) ** 2; });
  return xx && yy ? xy / Math.sqrt(xx * yy) : 0;
}
/** How far one half of the answers agrees with the other: 1 is full agreement, about 0 is random. The mean of ten fixed ways to halve. */
function steadiness(evidence, size) {
  let state = 11, sum = 0;
  const next = () => (state = (state * 48271) % 2147483647) / 2147483647;
  for (let t = 0; t < 10; t++) {
    const half = [[], []], left = [0, 0];
    evidence.forEach(part => { const side = left[0] - left[1] > 1 ? 1 : left[1] - left[0] > 1 ? 0 : next() < 0.5 ? 0 : 1; left[side]++; half[side].push(...part); });
    const [x, y] = half.map(part => fit(part, size + 1, 1e-4)?.slice(0, size));
    if (!x || !y) return 0;
    sum += likeness(x, y);
  }
  return sum / 10;
}

/** questions: { id, ta, tb }; order: the 34 keys; answers: -2, -1, 1, 2, "both", "neither" or nothing. */
export function barScore(questions, order, answers) {
  const size = order.length, at = Object.fromEntries(order.map((key, i) => [key, i])), met = order.map(() => 0), evidence = [];
  const count = { decisive: 0, both: 0, neither: 0, left: 0, right: 0 };
  questions.forEach(q => {
    const answer = answers[q.id], a = at[q.ta], b = at[q.tb];
    if ([-2, -1, 1, 2].includes(answer)) {
      count.decisive++; count[answer < 0 ? 'left' : 'right']++;
      evidence.push([[a, b, (2 - answer) / 4, 1]]);
    } else if (answer === BOTH || answer === NEITHER) {
      const over = answer === BOTH ? 1 : 0;
      count[answer]++;
      evidence.push([[a, size, over, BAR_WEIGHT], [b, size, over, BAR_WEIGHT], [a, b, 0.5, BAR_WEIGHT]]);
    } else return;
    met[a]++; met[b]++;
  });
  const quality = { ...count, neutral: 0, unanswered: questions.length - evidence.length, coverage: Object.fromEntries(order.map((key, i) => [key, met[i]])), minEvidence: Math.min(...met), status: 'estimated' };
  const base = { scoreRevision: 4, answered: evidence.length, quality };
  const insufficient = reason => ({ ...base, pct: {}, rank: [], top: [], quality: { ...quality, status: 'insufficient', reason } });
  if (count.decisive < FEWEST_CHOICES) return insufficient('few_choices');
  if (!count.left || !count.right) return insufficient('one_sided_response_pattern');
  if (quality.minEvidence < FEWEST_MEETINGS) return insufficient('insufficient_coverage');
  const matches = evidence.flat(), power = fit(matches, size + 1, 1e-7);
  if (!power || !power.every(Number.isFinite)) return insufficient('model_not_converged');
  const wins = (i, j) => 1 / (1 + Math.exp(power[j] - power[i]));
  const raw = Object.fromEntries(order.map((key, i) => [key, 100 * order.reduce((sum, _, j) => sum + (j === i ? 0 : wins(i, j)), 0) / (size - 1)]));
  const rank = [...order].sort((a, b) => raw[b] - raw[a]);
  if (raw[rank[0]] - raw[rank.at(-1)] <= CLOSE_POINTS) return insufficient('undifferentiated');
  // Talents that share the border of a list: their order may change next time.
  const closeAt = place => {
    const upper = raw[rank[place - 1]], lower = raw[rank[place]];
    return upper - lower <= CLOSE_POINTS ? rank.filter(key => raw[key] >= lower - CLOSE_POINTS && raw[key] <= upper + CLOSE_POINTS) : [];
  };
  const steady = Number(steadiness(evidence, size).toFixed(3));
  return {
    ...base, pct: Object.fromEntries(order.map(key => [key, Math.round(raw[key])])), rank, top: rank.slice(0, 5),
    estimates: Object.fromEntries(order.map(key => [key, Number(raw[key].toFixed(4))])),
    quality: { ...quality, nearTopFive: closeAt(5), nearTopThree: closeAt(3), steady, agree: steady >= STEADY_LOW },
  };
}
