// Average pay by occupation: Bureau of National Statistics, sample survey, April 2026, before taxes.
// Groups that are not listed have no matching occupation in the survey and show only the industry average.
export const wageSource = ['kapital.kz · Ұлттық статистика бюросы, 2026 ж. сәуір', 'https://kapital.kz/economic/154288/skolko-poluchayut-vrachi-inzhenery-i-direktora-v-kazahstane.html'];
const occupations = [
  [702000, ['Инженер', 'Инженер', 'Engineer'], 'B059 B061 B063 B064 B065 B066 B067 B071 B074 B082 B126 B165 B166 B173 B175 B176 B183 B265'],
  [617000, ['Инженер-технолог', 'Инженер-технолог', 'Process engineer'], 'B060 B068 B069 B070 B072 B161 B171 B172'],
  [615100, ['Инженер-энергетик', 'Инженер-энергетик', 'Power engineer'], 'B062 B162'],
  [645000, ['Еңбекті қорғау және қауіпсіздік инженері', 'Инженер по охране труда и технике безопасности', 'Occupational safety engineer'], 'B094'],
  [491400, ['Дәрігер', 'Врач', 'Doctor'], 'BM086 BM087 BM088 BM089'],
  [264600, ['Мейіргер', 'Медсестра и медбрат', 'Nurse'], 'B084'],
  [347700, ['Фармацевт', 'Фармацевт', 'Pharmacist'], 'B085'],
  [398600, ['Бухгалтер', 'Бухгалтер', 'Accountant'], 'B045 B145'],
  [1101100, ['Ұйым басшысы', 'Руководитель организации', 'Head of an organisation'], 'B044'],
];
const note = ['Осы мамандар бойынша орташа, салық ұсталғанға дейін', 'Среднее по этой профессии, до вычета налогов', 'Average for this occupation, before tax'];
export function occupationWage(code) {
  const row = occupations.find(([, , codes]) => codes.split(' ').includes(code));
  return row ? [row[1], row[0], 'occupations', note] : null;
}
