import { getLang, tr, TESTS } from './i18n.js?v=39';
import { MAIN_TESTS, testName } from './test-plan.js?v=54';
import { suggestedCareers } from './career-catalog.js?v=55';

const text = value => Array.isArray(value) ? tr(value) : (value?.[getLang()] ?? value?.kk ?? value ?? '');
const esc = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

export function consultationReport(sessions, resources) {
  const latest = new Map();
  for (const session of sessions) {
    if (session.status === 'completed' && !latest.has(session.test_key)) latest.set(session.test_key, session);
  }

  const title = tr(['Толық кәсіби бағдар есебі', 'Полный отчёт по профориентации', 'Full career guidance report']);
  const missing = MAIN_TESTS.filter(test => !latest.has(test.key));
  const heading = `<p>${MAIN_TESTS.length - missing.length} / ${MAIN_TESTS.length} ${tr(['негізгі тест аяқталған', 'основных тестов завершено', 'core tests completed'])}</p>
    ${missing.length ? `<p class="muted">${tr(['Аяқталмаған тесттер', 'Осталось пройти', 'Tests remaining'])} · ${missing.map(test => esc(testName(test))).join(', ')}</p>` : ''}`;

  const questionnaire = latest.get('anketa')?.answers;
  const context = ['free_time', 'flow', 'fav_subjects', 'easy_subjects', 'unt_pair', 'dream_jobs', 'top_values', 'strengths', 'help_needed'].flatMap(id => {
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
    let detail = '';
    if (test.key === 'types16' && /^[EI][SN][TF][JP]$/.test(result?.code ?? '')) {
      const axes = resources.AXES;
      const mixed = Object.keys(axes).every(axis => result.pct?.[axis] === 50);
      summary = mixed ? tr(['Төрт шкала да тең', 'Все четыре шкалы равны', 'All four scales are equal']) : result.code;
      detail = Object.entries(axes).filter(([axis]) => Number.isFinite(result.pct?.[axis]))
        .map(([axis, names]) => {
          const value = result.pct[axis];
          return `<li>${esc(text(names[2]))} · ${esc(text(names[0]))} ${value}% / ${esc(text(names[1]))} ${100 - value}%</li>`;
        }).join('');
    }
    else if (test.key === 'qabilet' && result?.rank?.length) summary = resources.qabiletShort(result);
    else if (result?.pct) {
      const names = test.key === 'gardner' ? resources.INTEL : def?.profile?.types;
      const values = Object.entries(result.pct).filter(([key, score]) =>
        Object.prototype.hasOwnProperty.call(names ?? {}, key) && Number.isFinite(score)
      ).sort((a, b) => b[1] - a[1]);
      if (values.length && values.every(([, score]) => score === values[0][1])) {
        summary = tr(['Көрсеткіштер тең', 'Показатели равны', 'Equal scores']);
      } else {
        summary = values.slice(0, 3).map(([key, score]) => `${text(names[key].name)} · ${score}%`).join(' · ');
        detail = values.slice(0, 3).map(([key]) => {
          const description = text(names[key].study || names[key].about);
          return typeof description === 'string' && description ? `<li><strong>${esc(text(names[key].name))}</strong> · ${esc(description)}</li>` : '';
        }).join('');
      }
    }
    if (test.key === 'anketa') return [];
    return [{ title: testName(test), body: `<p>${esc(summary || tr(['Аяқталған', 'Завершено', 'Completed']))}</p>${detail ? `<ul>${detail}</ul>` : ''}` }];
  });
  const interest = latest.get('riasec')?.result;
  const abilities = latest.get('abilities')?.result;
  const careers = suggestedCareers(interest, questionnaire?.unt_pair, 12, abilities);
  const trait = latest.get('personality')?.result?.pct;
  const thinking = latest.get('gardner')?.result?.pct;
  const lead = (scores, definitions) => {
    const sorted = Object.entries(scores || {}).filter(([key, score]) =>
      Object.prototype.hasOwnProperty.call(definitions || {}, key) && Number.isFinite(score)).sort((a,b) => b[1]-a[1]);
    return sorted.length > 1 && sorted[0][1] > sorted[1][1] ? text(definitions[sorted[0][0]].name) : '';
  };
  const interestTitle = lead(interest?.pct, resources.DEFS.riasec.profile.types);
  const traitTitle = lead(trait, resources.DEFS.personality.profile.types);
  const thinkingTitle = lead(thinking, resources.INTEL);
  const skillTitle = lead(abilities?.pct, resources.DEFS.abilities?.profile?.types);
  const personal = [
    interestTitle && tr([
      `Қызығушылық сауалнамасында «${interestTitle}» бағыты көбірек көрінді. Оқушыдан осы бағыттағы қай әрекетті бұрын өз еркімен істегенін сұраңыз.`,
      `В опроснике интересов выделилось направление «${interestTitle}». Уточните, какие похожие дела ученик уже выбирал сам.`,
      `The interest questionnaire highlighted ${interestTitle}. Ask which related activities the student has already chosen independently.`
    ]),
    skillTitle && tr([
      `Өз дағдыларын бағалағанда оқушы «${skillTitle}» бағытын жоғары қойды. Мұны нақтылау үшін соңғы рет осы дағдыны қолданып, өз бетімен қандай нәтиже шығарғанын сұраңыз.`,
      `В самооценке навыков выделилось направление «${skillTitle}». Попросите привести недавний пример, в котором ученик самостоятельно применил этот навык и получил результат.`,
      `In the skills self-assessment, ${skillTitle} stood out. Ask for a recent example of using that skill independently and what the student achieved.`
    ]),
    traitTitle && tr([
      `Өзін сипаттағанда «${traitTitle}» көрсеткіші жоғары шықты. Мұның сабақта және сабақтан тыс жерде қалай көрінетінін бір мысалмен нақтылаңыз.`,
      `В самоописании выделился показатель «${traitTitle}». Уточните на примере, как это проявляется на уроках и вне школы.`,
      `The student’s self-description highlighted ${traitTitle}. Ask for a real example inside and outside class.`
    ]),
    thinkingTitle && tr([
      `Гарднер сауалнамасында «${thinkingTitle}» көрсеткіші алда. Қызығушылық пен дағдыны ажырату үшін осыған ұқсас бір қысқа тапсырма беруге болады.`,
      `В опроснике Гарднера выделился показатель «${thinkingTitle}». Короткое практическое задание поможет уточнить, что получается у ученика.`,
      `The Gardner questionnaire highlighted ${thinkingTitle}. A short task can help clarify what the student can do independently.`
    ]),
    latest.get('types16') && tr([
      '16 тип сауалнамасын талқылағанда оқушының қай сипаттамамен келісетінін және қандай жағдайда басқаша әрекет ететінін сұраңыз.',
      'Обсуждая опросник 16 типов, уточните, с чем ученик согласен и в каких ситуациях ведёт себя иначе.',
      'When discussing the personality-type questionnaire, ask what rings true and in what situations the student acts differently.'
    ]),
  ].filter(Boolean);
  const first = { title: tr(['Оқушының анкетасы', 'Анкета ученика', 'Student questionnaire']), body: heading +
    (context.length ? `<ul>${context.join('')}</ul>` : `<p>${tr(['Анкетадан көрсетуге дайын жауап жоқ.', 'Пока нет ответов анкеты для отчёта.', 'No questionnaire responses available for the report yet.'])}</p>`) };
  const portrait = { title: tr(['Оқушының психологиялық портреті', 'Психологический портрет ученика', 'Student profile']),
    body: personal.length ? personal.map(line => `<p>${esc(line)}</p>`).join('') :
      `<p>${tr(['Портретті нақтылау үшін оқушының қосымша жауабы мен әңгімелесу қажет.', 'Для уточнения портрета нужны ответы ученика и беседа.', 'Additional responses and a conversation are needed to develop this profile.'])}</p>` };
  const careerSection = {
    title: tr(['Зерттеп көруге ұсынылатын мамандықтар', 'Рекомендуемые направления для изучения', 'Career options to explore']),
    body: careers.length ? `<p>${tr([
      'Тізімнің негізі — RIASEC қызығушылықтары. Дағдыларын бағалау тесті аяқталса, ондағы айырмашылықтар да ретке әсер етеді. Анкетадағы ҰБТ пәндерінің сәйкестігі ескеріледі. Қалған тест нәтижелері консультацияда осы бағыттарды талқылауға көмектеседі.',
      'Основа списка — интересы по RIASEC. При пройденной самооценке различия в навыках тоже влияют на порядок. Учитываются указанные профильные предметы ЕНТ. Остальные результаты помогают обсуждать направления на консультации.',
      'RIASEC interests lead the ranking. Differences in self-assessed skills also influence the order if the student completed that assessment. The ranking takes stated UNT subjects into account. Other assessments provide context for counseling.'
    ])}</p><ol>${careers.map(career =>
      `<li><a href="#/specialties/${career.code}">${esc(tr(career.title))}</a> · ${career.interests.map(interest => esc(tr(interest))).join(', ')}
      ${career.subjectMatch === true ? `<small>· ${tr(['Таңдаған пәндеріне сай', 'Подходит к выбранным предметам', 'Matches selected subjects'])}</small>` : ''}</li>`).join('')}</ol>`
      : `<p>${tr(['RIASEC әлі аяқталмаған немесе көрсеткіштері бірдей. Консультацияда оқушыға ұнайтын нақты істерден бастаңыз.', 'RIASEC ещё не завершён или показатели равны. Начните с обсуждения конкретных занятий.', 'RIASEC is incomplete or flat. Start with concrete activities the student enjoys.'])}</p>`,
  };
  const sections = [first, ...cards, portrait, careerSection];
  const body = sections.map(section => `<section><h2>${esc(section.title)}</h2>${section.body}</section>`).join('');
  return { title, body, sections, hasResults: latest.size > 0 };
}
