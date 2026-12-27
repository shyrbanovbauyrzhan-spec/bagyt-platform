// BAĞYT · who gets which version of ÄLEUET: students or adults. The age is written beside the name when joining.
import { tr } from './i18n.js?v=89';

/** The oldest age that still gets the student version. */
export const STUDENT_AGE = 18;
/** 'student' or 'adult': by the age, or by the role of those who joined without one. A test already begun keeps its version. */
export const audienceOf = (person) => (person?.age ? (person.age <= STUDENT_AGE ? 'student' : 'adult') : person?.role === 'student' ? 'student' : 'adult');
export const ageText = (age) => (age ? tr([`${age} жаста`, `возраст: ${age}`, `aged ${age}`]) : '');
