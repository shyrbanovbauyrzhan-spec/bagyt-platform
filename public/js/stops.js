// BAĞYT · the stops of a student's road: tests, the report, tasks from the counsellor and the star.
import { MAIN_TESTS, canOpenTest, testName, testQuestionCount, visibleTests } from './test-plan.js?v=68';

export const STOP_COLORS = { anketa: '#f4c765', types16: '#a594ff', gardner: '#f49a45', riasec: '#35b597', enneagram: '#f0719d', personality: '#5fb0f5' };

/** sessions is null when the account did not answer in time; tasks is [] when there are none. */
export function readStops({ sessions, role, access, tasks = [] }) {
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
  const kind = !known ? 'list' : next ? next.key : openTask && allDone ? 'task' : allDone ? 'report' : 'code';
  return { known, stops, next, kind, allDone, openTask, facts: { tests: doneTests, tasks: tasks.filter((task) => task.status === 'done').length } };
}
