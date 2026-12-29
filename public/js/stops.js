// BAĞYT · the student's road in three stages: know yourself (all tests), choose a profession, work on it.
import { tr } from './i18n.js?v=89';
import { STEPS, cleanGoal, stepNote, stepsDone } from './goal.js?v=198';
import { MAIN_TESTS, canOpenTest, testName, testQuestionCount, visibleTests } from './test-plan.js?v=89';

export const STOP_COLORS = { anketa: '#f4c765', types16: '#a594ff', gardner: '#f49a45', riasec: '#35b597', enneagram: '#f0719d', personality: '#5fb0f5' };

/** sessions is null when the account did not answer in time; tasks is [] when there are none. */
export function readStops({ sessions, role, access, tasks = [], goal }) {
  const known = Array.isArray(sessions);
  const isDone = (key) => (sessions || []).some((s) => s.test_key === key && s.status === 'completed');
  const anketaDone = role !== 'student' || isDone('anketa');
  // A student who joined by a group link sees only the tests of that link.
  const byLink = (access || []).some((code) => code.sign_in);
  const extra = visibleTests(role, access).filter((test) => !MAIN_TESTS.includes(test));
  const stops = [...MAIN_TESTS, ...extra].map((test) => {
    const session = (sessions || []).find((s) => s.test_key === test.key && s.status !== 'reset');
    const done = isDone(test.key), open = canOpenTest(role, access, test.key);
    return { key: test.key, name: testName(test), n: testQuestionCount(test), done, open, ready: open && (test.key === 'anketa' || anketaDone), progress: session && !done ? session.progress || 0 : null, main: MAIN_TESTS.includes(test) };
  }).filter((stop) => !byLink || stop.open || stop.done);
  const doneTests = [...new Set((sessions || []).filter((s) => s.status === 'completed').map((s) => s.test_key))];
  const next = stops.find((s) => !s.done && s.ready);
  const allDone = stops.filter((s) => byLink || s.main).every((s) => s.done);
  const openTask = tasks.find((task) => task.status === 'open');
  const mine = cleanGoal(goal);
  const steps = stepsDone(mine), tasksDone = tasks.filter((task) => task.status === 'done').length;
  const allTasks = tasksDone === tasks.length;
  const kind = !known ? 'list' : next ? next.key : openTask && allDone ? 'task' : !mine.code && allDone ? 'choose' : !allDone ? 'code'
    : steps < STEPS.length ? 'step' : allTasks ? 'end' : 'wait';
  const counted = stops.filter((s) => byLink || s.main || s.done);
  const passed = counted.filter((s) => s.done).length;
  // Without a promo code the tests cannot be finished, but the student may already look for a profession.
  const mayChoose = !known || allDone || !!mine.code || !next;
  const state = (done, open) => (done ? 'done' : open ? 'open' : 'shut');
  const stages = [
    { name: tr(['Өзіңді таны', 'Узнай себя', 'Know yourself']), note: known ? tr([`${passed}/${counted.length} тест`, `Тесты: ${passed}/${counted.length}`, `Tests: ${passed}/${counted.length}`]) : '', stops: [
      { type: 'tests', state: state(allDone && known, !known || next), count: `${passed}/${counted.length}` },
      { type: 'report', state: state(allDone && known) }] },
    { name: tr(['Мамандық таңда', 'Выбери профессию', 'Choose a career']), note: '', stops: [
      { type: 'compare', state: state(mine.code || mine.liked.length > 1, mayChoose) },
      { type: 'choose', state: state(mine.code, mayChoose) }] },
    { name: tr(['Мамандықпен жұмыс', 'Работа над профессией', 'Work on your career']), note: mine.code ? `${steps}/${STEPS.length}` : '', stops: [
      ...STEPS.map((step) => ({ type: 'step', step, state: state(stepNote(mine, step.key) !== undefined, mine.code) })),
      tasks.length ? { type: 'tasks', state: openTask ? 'open' : allTasks ? 'done' : 'wait', count: `${tasksDone}/${tasks.length}` } : { type: 'later', state: 'shut' },
      { type: 'star', state: state(mine.code && steps === STEPS.length && allTasks) }] },
  ];
  // A stage is over when its own stops are; a missing task from the counsellor does not hold the student back.
  stages.forEach((stage) => { stage.done = stage.stops.every((s) => s.state === 'done' || s.type === 'later'); });
  const at = stages.findIndex((stage) => !stage.done);
  stages.forEach((stage, i) => { stage.now = i === (at < 0 ? 2 : at); });
  return { known, stops, next, kind, allDone, openTask, stages, goal: mine, facts: { tests: doneTests, tasks: tasksDone + steps } };
}
