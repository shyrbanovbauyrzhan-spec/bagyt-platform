const assessmentScenes = {
  interests: { icon: '✦', portrait: 'direction.webp', title: ['Бағдар таңда','Выбери направление','Choose a direction'] },
  workstyle: { icon: '◈', portrait: 'friends/01.webp', title: ['Төрт таңдау','Четыре ориентира','Four preferences'] },
  gardner: { icon: '✺', portrait: 'curiosity.webp', title: ['Үйрену шеберханасы','Мастерская обучения','Learning workshop'] },
  klimov: { icon: '⌖', portrait: 'direction.webp', title: ['Бес жұмыс әлемі','Пять миров работы','Five worlds of work'] },
  ennea: { icon: '✶', portrait: 'friends/06.webp', title: ['Тоғыз түрткі','Девять мотивов','Nine motivations'] },
  holland: { icon: '◇', portrait: 'friends/03.webp', title: ['Қызығушылық картасы','Карта интересов','Interest map'] },
};

const assessmentSources = {
  workstyle: 'https://www.myersbriggs.org/type-in-my-life/personality-type-and-careers/',
  gardner: 'https://www.howardgardner.com/faq',
  klimov: 'https://www.kasbiy-metodika.uz/storage/professionaledus/June2023/YVZSM5IUwo8gzGyrztQp.pdf#page=188',
  ennea: 'https://pubmed.ncbi.nlm.nih.gov/33332604/',
};

const assessmentActions = {
  workstyle: [
    ['Алдымен өз бетіңше идея жазып, кейін жұбыңмен талқыла. Қай сәтте ойың анықталды?','Запиши идею самостоятельно, затем обсуди её в паре. На каком этапе мысль стала яснее?','Write an idea privately, then discuss it with a partner. When did it become clearer?'],
    ['Нақты мысалды талдап, кейін екі жаңа нұсқа ұсын. Қай қадам қызығырақ болды?','Разбери реальный пример, затем предложи два новых варианта. Какой этап увлёк сильнее?','Study a real example, then propose two new versions. Which part drew you in?'],
    ['Шешімді екі өлшеммен қара: қаншалықты әділ және әр адамға қалай әсер етеді?','Оцени решение по двум вопросам: насколько оно справедливо и как повлияет на каждого?','Evaluate one decision for fairness and for how it affects each person.'],
    ['Бір тапсырманы жоспармен баста, екіншісін сынап көруден баста. Нәтиже мен көңіл-күйіңді салыстыр.','Одну задачу начни с плана, другую — с пробы. Сравни результат и самочувствие.','Start one task with a plan and another with an experiment. Compare your results and how you felt.'],
  ],
  gardner: [
    ['Бір тақырыпты қысқа әңгімемен түсіндір.','Объясни тему коротким рассказом.','Explain a topic in a short story.'],
    ['Ережені үш мысалдан өзің шығарып көр.','Попробуй вывести правило из трёх примеров.','Try deriving a rule from three examples.'],
    ['Бір үдерісті төрт бөлімді сызбамен көрсет.','Изобрази процесс схемой из четырёх частей.','Show a process in a four-part diagram.'],
    ['Оқу үлгісін қолмен құрастырып көр.','Собери учебную модель руками.','Build a simple model by hand.'],
    ['Күрделі тізімге ырғақ ойлап тауып, ертең қайталап көр.','Придумай ритм для сложного списка и проверь себя завтра.','Set a tricky list to a rhythm and recall it tomorrow.'],
    ['Бірге тапсырма орындап, оған дейін және кейін не түсінгеніңді жаз.','Реши задачу в паре и отметь, что понял до и после разговора.','Solve a task with a partner and compare what you understood before and after discussing it.'],
    ['Бір тақырыпты өз қарқыныңмен оқып, соңында үш қорытынды жаз.','Изучи тему в своём темпе и запиши три вывода.','Study a topic at your own pace and write three takeaways.'],
    ['Табиғаттағы үш мысалды салыстырып, ортақ белгілерін тап.','Сравни три природных объекта и выдели их общие признаки.','Compare three objects from nature and note shared features.'],
  ],
  klimov: [
    ['Бір адамға жаңа дағдыны түсіндіріп, кері байланыс сұра.','Помоги человеку освоить новый навык и попроси обратную связь.','Teach someone a new skill and ask for feedback.'],
    ['Қауіпсіз оқу құрылғысының бөлшектерін анықта және қалай істейтінін түсіндір.','Разбери назначение деталей безопасного учебного устройства.','Identify the parts of a safe training device and explain their purpose.'],
    ['Табиғи ортаны бақылап, үш өзгерісті дерекпен сипатта.','Понаблюдай за природной средой и опиши три изменения по фактам.','Observe a natural setting and record three changes.'],
    ['Шағын кестені тексеріп, қатесін тауып, ережесін түсіндір.','Проверь небольшую таблицу, найди ошибку и объясни правило.','Check a small table, find an error and explain the rule.'],
    ['Бір ойды суретпен, мәтінмен немесе дыбыспен жеткіз.','Передай одну идею через рисунок, текст или звук.','Express one idea through a picture, words or sound.'],
  ],
  ennea: [
    ['Тапсырманың сапасын тексеруге үш өлшем белгіле.','Выбери три критерия качества для задачи.','Choose three quality criteria for a task.'],
    ['Командаға өзің ұсына алатын бір көмек түрін ата.','Назови один способ помочь команде.','Identify one way to support your team.'],
    ['Бір істің нәтижесін көруге болатын шағын мақсат қой.','Поставь небольшую цель с видимым результатом.','Set a small goal with a visible outcome.'],
    ['Ортақ тапсырманы өз тәсіліңмен орындап көр.','Попробуй выполнить общую задачу своим способом.','Approach a shared task in your own way.'],
    ['Қызық құбылыстың себебін зерттеп, дерекпен тексер.','Разбери причину интересного явления и проверь её по данным.','Investigate the cause of something that interests you and check it against evidence.'],
    ['Жаңа іске кіріспей тұрып, қолда бар тіректі анықта.','Перед новой задачей определи, к кому и к чему можно обратиться за помощью.','Before a new task, identify people and resources you can turn to.'],
    ['Бір тапсырмаға екі жаңа амал ойлап тап.','Придумай два новых подхода к одной задаче.','Invent two new approaches to a task.'],
    ['Ортақ шешімге бір дәлелді ұсыныс енгіз.','Внеси одно обоснованное предложение в решение команды.','Make one reasoned proposal for a team decision.'],
    ['Екі түрлі пікірден ортақ келісім тұсын тап.','Найди точку согласия между двумя разными мнениями.','Find common ground between two different views.'],
  ],
};

function assessmentInsight(run) {
  const profile = assessmentProfile(run);
  const bipolar = !!assessmentBank[run.module]?.bipolar;
  const weight = entry => bipolar ? Math.abs(entry.value - entry.max / 2) : entry.value;
  const priorities = [...profile].sort((a,b) => weight(b)-weight(a));
  const first = priorities[0];
  const tied = priorities.filter(entry => weight(entry) === weight(first));
  const hasLead = bipolar ? weight(first) > 0 : tied.length < priorities.length;
  const names = hasLead ? tied.slice(0,3).map(entry => {
    if (!bipolar) return entry.title;
    return entry.title.split(' ↔ ')[entry.value < entry.max/2 ? 0 : 1];
  }) : [];
  const lead = names.length ? t(
    'Жауаптарда көбірек байқалғаны: ', 'В ответах сильнее проявилось: ', 'Most prominent in your answers: ') + names.join(', ') + '.'
    : t('Жауаптарың бір бағытты айқын бөліп көрсетпеді.',
      'В этих ответах нет одного выраженного направления.',
      'Your answers did not point strongly to one direction.');
  const practice = hasLead ? assessmentActions[run.module]?.[first.index]?.[L] : undefined;
  return {profile, bipolar, names, lead, practice};
}

function assessmentInsightMarkup(run) {
  const {profile,bipolar,lead,practice} = assessmentInsight(run);
  const meaning = bipolar
    ? t('Орта белгісі екі қалаудың тең екенін көрсетеді.','Середина шкалы означает баланс между двумя предпочтениями.','The middle of the scale indicates a balance between two preferences.')
    : t('Пайыз өз жауаптарыңның осы шкаладағы мүмкін ұпайға қатынасын көрсетеді.',
      'Процент показывает долю набранных баллов от максимума шкалы.',
      'Each percentage is your share of the possible points on that scale.');
  return `<p>${esc(lead)}</p><p>${esc(meaning)}</p><ul class="assessment-scales">${profile.map(entry => {
    const percent = Math.round(entry.value / entry.max * 100);
    return `<li><span>${esc(entry.title)}</span><strong>${bipolar ? entry.value + '/' + entry.max : percent + '%'}</strong>
      <meter min="0" max="${entry.max}" value="${entry.value}" aria-label="${esc(entry.title)}"></meter></li>`;
  }).join('')}</ul>${practice ? `<p><b>${t('Байқап көр','Попробуй','Try it')}</b> · ${esc(practice)}</p>` : ''}`;
}
