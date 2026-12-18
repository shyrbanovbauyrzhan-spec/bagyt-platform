import { TESTS, tr } from './i18n.js?v=39';

export const MAIN_TESTS = ['anketa', 'riasec', 'personality', 'types16', 'gardner']
  .map(key => TESTS.find(test => test.key === key));

export const testName = test => tr(test.key === 'types16'
  ? ['16 тұлға типі (MBTI үлгісі)', '16 типов личности (модель MBTI)', '16 personality types (MBTI-style)']
  : test.name);
