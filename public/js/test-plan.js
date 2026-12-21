import { TESTS, tr } from './i18n.js?v=39';

export const MAIN_TESTS = ['anketa', 'riasec', 'personality', 'types16', 'gardner']
  .map(key => TESTS.find(test => test.key === key));

export const testName = test => tr(test.key === 'types16'
  ? ['16 тұлға типі (MBTI үлгісі)', '16 типов личности (модель MBTI)', '16 personality types (MBTI-style)']
  : test.name);

export function canOpenTest(role, codes, key) {
  if (key === 'anketa' || role === 'admin') return true;
  const kind = key === 'qabilet' ? 'qabilet' : 'tests';
  const core = MAIN_TESTS.some(test => test.key === key);
  if (kind === 'tests' && !TESTS.some(test => test.key === key)) return false;
  return codes.some(code => code.kind === kind &&
    (code.allowed_tests == null || code.allowed_tests.includes(key)) &&
    (kind !== 'tests' || core || (code.expanded_test_scope === true && code.allowed_tests?.includes(key))));
}

export function visibleTests(role, codes) {
  return [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))]
    .filter(test => canOpenTest(role, codes, test.key));
}

const updatedCounts = { anketa: 25, types16: 60, riasec: 48, enneagram: 63 };
export const testQuestionCount = test => updatedCounts[test.key] ?? test.n;
