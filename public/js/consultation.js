import { getLang, tr, TESTS } from './i18n.js?v=39';
import { MAIN_TESTS, testName } from './test-plan.js?v=51';
import { suggestedCareers } from './career-catalog.js?v=53';

const text = value => Array.isArray(value) ? tr(value) : (value?.[getLang()] ?? value?.kk ?? value ?? '');
const esc = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

export function consultationReport(sessions, resources) {
  const latest = new Map();
  for (const session of sessions) {
    if (session.status === 'completed' && !latest.has(session.test_key)) latest.set(session.test_key, session);
  }

  const title = tr(['Кәсіби бағдар қорытындысы', 'Итог профориентации', 'Career guidance report']);
  const missing = MAIN_TESTS.filter(test => !latest.has(test.key));
  const heading = `<p>${MAIN_TESTS.length - missing.length} / ${MAIN_TESTS.length} ${tr(['негізгі тест аяқталған', 'основных тестов завершено', 'core tests completed'])}</p>
    ${missing.length ? `<p class="muted">${tr(['Аяқталмаған тесттер', 'Осталось пройти', 'Tests remaining'])} · ${missing.map(test => esc(testName(test))).join(', ')}</p>` : ''}`;

  const questionnaire = latest.get('anketa')?.answers;
  const context = ['fav_subjects', 'unt_pair', 'dream_jobs', 'top_values', 'strengths'].flatMap(id => {
    const question = resources.ANKETA.levels.flatMap(level => level.q).find(q => q.id === id);
    const value = questionnaire?.[id];
    if (!question || value == null || value === '') return [];
    const answer = (Array.isArray(value) ? value : [value]).map(item =>
      text(question.options?.find(option => String(option.v) === String(item))?.label ?? item)
    ).filter(Boolean).join(', ');
    return answer ? [`<li><strong>${esc(text(question.text))}</strong> ${esc(answer)}</li>`] : [];
  });

  const cards = [...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))].flatMap(test => {
    const row = latest.get(test.key);
    if (!row) return [];
    const def = resources.DEFS[test.key];
    const result = row.result;
    let summary = '';
    if (test.key === 'types16' && /^[EI][SN][TF][JP]$/.test(result?.code ?? '')) summary = result.code;
    else if (test.key === 'qabilet' && result?.rank?.length) summary = resources.qabiletShort(result);
    else if (result?.pct) {
      const names = test.key === 'gardner' ? resources.INTEL : def?.profile?.types;
      const values = Object.entries(result.pct).filter(([key, score]) =>
        Object.prototype.hasOwnProperty.call(names ?? {}, key) && Number.isFinite(score)
      ).sort((a, b) => b[1] - a[1]);
      if (values.length && values.every(([, score]) => score === values[0][1])) {
        summary = tr(['Көрсеткіштер тең', 'Показатели равны', 'Equal scores']);
      } else summary = values.slice(0, 3).map(([key, score]) => `${text(names[key].name)} · ${score}%`).join(' · ');
    }
    return [`<li><strong>${esc(testName(test))}</strong> ${esc(summary || tr(['Аяқталған', 'Завершено', 'Completed']))}</li>`];
  });
  const careers = suggestedCareers(latest.get('riasec')?.result);
  const body = `${heading}
    ${context.length ? `<h2>${tr(['Оқушы анкетаға не жазды?', 'Что указал ученик в анкете?', 'What did the student say?'])}</h2><ul>${context.join('')}</ul>` : ''}
    ${cards.length ? `<h2>${tr(['Тест нәтижелері', 'Результаты тестов', 'Test results'])}</h2><ul>${cards.join('')}</ul>` : ''}
    <h2>${tr(['Зерттеп көруге болатын бағыттар', 'Направления для изучения', 'Fields to explore'])}</h2>
    ${careers.length ? `<p>${tr(['Бұл бағыттар кәсіби қызығушылық тестіне сүйеніп ұсынылды.', 'Эти направления предложены на основе теста профессиональных интересов.', 'These suggestions come from the career interest assessment.'])}</p><ol>${careers.map(career =>
      `<li><a href="#/specialties/${career.code}">${esc(tr(career.title))}</a> · ${career.interests.map(interest => esc(tr(interest))).join(', ')}</li>`).join('')}</ol>`
      : `<p>${tr(['Қызығушылық нәтижесі шыққанда осы жерден бағыттарды қараңыз. Көрсеткіштер тең болса, бағытты маманмен бірге талқылаған дұрыс.', 'После теста интересов здесь появятся направления. При равных баллах обсудите выбор с консультантом.', 'Check back after the interest test. If scores are equal, discuss the options with a counselor.'])}</p>`}
    ${cards.length ? `<h2>${tr(['Консультацияда не талқылаймыз?', 'Что обсудить на консультации?', 'Discussion prompts'])}</h2>
    <ol><li>${tr(['Саған қай іс ұнайды? Оны істеген бір нақты жағдайды айт.', 'Какое дело тебе нравится? Приведи конкретный пример.', 'What activity do you enjoy? Give a concrete example.'])}</li>
    <li>${tr(['Ұнаған екі бағыттың оқу пәндері мен күнделікті жұмысын салыстыр.', 'Сравни учебные предметы и работу по двум интересным направлениям.', 'Compare the subjects and daily work in two fields.'])}</li>
    <li>${tr(['Бір бағыттан шағын тапсырма орындап көр. Не оңай, не қиын болғанын талқыла.', 'Возьми небольшую задачу из одной области и обсуди, что было легко или сложно.', 'Try a small task from one field and discuss what felt easy or difficult.'])}</li></ol>
    <p>${tr(['Тұлғалық сауалнамалар оқушының өзін қалай сипаттайтынын көрсетеді. Нақты дағдыны тапсырма орындау арқылы тексеріңіз.', 'Личностные опросники описывают самооценку ученика. Проверяйте навыки на практических задачах.', 'Personality questionnaires reflect self-description. Check skills with practical tasks.'])}</p>` : ''}`;
  return { title, body, hasResults: cards.length > 0 };
}
