import { TESTS, tr } from './i18n.js?v=84';

// The questionnaire comes first, then five required tests in the order in which students take them.
export const MAIN_TESTS = ['anketa', 'riasec', 'personality', 'types16', 'gardner', 'enneagram']
  .map(key => TESTS.find(test => test.key === key));

export const testName = test => tr(test.key === 'types16'
  ? ['16 тұлға типі (MBTI үлгісі)', '16 типов личности (модель MBTI)', '16 personality types (MBTI-style)']
  : test.name);

// Tests that public.has_test_access() opens with any test code. Keep in step with supabase/*.sql.
const OPEN_WITH_ANY_CODE = ['anketa', 'riasec', 'personality', 'types16', 'gardner'];

export function canOpenTest(role, codes, key) {
  if (key === 'anketa' || role === 'admin') return true;
  const kind = key === 'qabilet' ? 'qabilet' : 'tests';
  const core = OPEN_WITH_ANY_CODE.includes(key);
  if (kind === 'tests' && !TESTS.some(test => test.key === key)) return false;
  return codes.some(code => code.kind === kind &&
    (code.allowed_tests == null || code.allowed_tests.includes(key)) &&
    (kind !== 'tests' || core || (code.expanded_test_scope === true && code.allowed_tests?.includes(key))));
}

export function visibleTests(role, codes) {
  return [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))]
    .filter(test => canOpenTest(role, codes, test.key));
}

/** The student's tests in order, each with done. A test that is not open is left out. */
export function testPath(role, codes, doneKeys) {
  const open = visibleTests(role, codes);
  return (role === 'admin' ? MAIN_TESTS : open).map(test => ({ test, done: doneKeys.includes(test.key) }));
}

const updatedCounts = { anketa: 25, types16: 60, riasec: 48, enneagram: 63 };
export const testQuestionCount = test => updatedCounts[test.key] ?? test.n;
