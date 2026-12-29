// BAĞYT · game-format questionnaire engine (levels → cards, XP, badges, autosave)
import { getLang } from './i18n.js?v=89';
import { fl } from './img.js?v=39';
import { coverOf, storyImage, workScene } from './test-stories.js?v=78';
import { icon } from './art.js?v=39';
import { myPet } from './avatar.js?v=89';
import { act } from './pets.js?v=75';
import { face } from './faces.js?v=75';
import { ABOUT } from './tests/about-tests.js?v=89';

const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = (o) => (o && typeof o === 'object' ? o[getLang()] ?? o.kk : o ?? '');
const UI = {
  start: { kk: 'Бастау', ru: 'Начать', en: 'Start' },
  next: { kk: 'Әрі қарай', ru: 'Дальше', en: 'Next' },
  back: { kk: 'Артқа', ru: 'Назад', en: 'Back' },
  cont: { kk: 'Жалғастыру', ru: 'Продолжить', en: 'Continue' },
  rest: { kk: 'Кішкене демал', ru: 'Немного отдохни', en: 'Take a short break' },
  restNote: { kk: 'Көзіңді жұмып, терең дем ал, су іш. Дайын болсаң, жалғастыр.', ru: 'Закрой глаза, вдохни поглубже, выпей воды. Когда отдохнёшь, продолжай.', en: 'Close your eyes, breathe, have some water. Continue when you are ready.' },
  // What to do on this card, in plain words. A question can bring its own note.
  one: { kk: 'Бір жауапты бас.', ru: 'Нажми один ответ.', en: 'Tap one answer.' },
  write: { kk: 'Осы жолға өз сөзіңмен қысқа жаз. Жазып болған соң «Әрі қарай» түймесін бас.', ru: 'Напиши здесь коротко своими словами, потом нажми «Дальше».', en: 'Write a few words of your own here, then press “Next”.' },
  like: { kk: 'Осыны істеген саған ұнай ма?', ru: 'Тебе понравилось бы это делать?', en: 'Would you like doing this?' },
  same: { kk: 'Бұл саған ұқсай ма?', ru: 'Это похоже на тебя?', en: 'Does this sound like you?' },
  // Questions above the items of the additional tests.
  leads: {
    egogram: { kk: 'Бұл саған ұқсай ма?', ru: 'Это похоже на тебя?', en: 'Does this sound like you?' },
    motivation: { kk: 'Бұл саған ұқсай ма?', ru: 'Это похоже на тебя?', en: 'Does this sound like you?' },
    psychotype: { kk: 'Бұл саған ұқсай ма?', ru: 'Это похоже на тебя?', en: 'Does this sound like you?' },
    gardner: { kk: 'Бұл саған ұқсай ма?', ru: 'Это похоже на тебя?', en: 'Does this sound like you?' },
    enneagram: { kk: 'Бұл саған ұқсай ма?', ru: 'Это похоже на тебя?', en: 'Does this sound like you?' },
    values: { kk: 'Болашақ жұмысыңда мынау саған қаншалықты маңызды?', ru: 'Насколько это важно для тебя в будущей работе?', en: 'How important is this to you in your future work?' },
    abilities: { kk: 'Мынау қолыңнан келе ме?', ru: 'Получается ли это у тебя?', en: 'Can you do this?' },
  },
  required: { kk: 'Алдымен жауап таңда', ru: 'Сначала выбери ответ', en: 'Choose an answer first' },
  resume: { kk: 'Тоқтаған жеріңнен жалғасады', ru: 'Продолжишь с того же места', en: 'You’ll continue where you left off' },
  questions: { kk: 'сұрақ', ru: 'вопросов', en: 'questions' },
  minutes: { kk: 'минут', ru: 'минут', en: 'minutes' },
  honest: { kk: 'дұрыс не бұрыс жауап жоқ', ru: 'нет правильных и неправильных ответов', en: 'no right or wrong answers' },
  // The first lines of a test: what appears on the screen and what to do with it.
  whatToDo: {
    anketa: { kk: 'Өзің туралы қысқа сұрақтарға жауап бересің. Әр сұрақтың астында не істеу керегі жазылған.', ru: 'Ответишь на короткие вопросы о себе. Под каждым вопросом написано, что делать.', en: 'You answer short questions about yourself. Each one says what to do.' },
    riasec: { kk: 'Экранға бір-бірден түрлі істер шығады. Әрқайсысын істеген саған ұнай ма, соны бас. Бұрын істеп көрмесең де, ұнайтын-ұнамайтынын ойлап жауап бер.', ru: 'На экране по одному появляются разные дела. Нажимай, понравилось бы тебе это делать. Пробовать раньше не обязательно, просто представь.', en: 'Different activities appear one by one. Tap how much you would like doing each. You need not have tried it, just imagine.' },
    values: { kk: 'Экранға жұмыстың бір-бір жағы шығады: жалақы, еркіндік, пайда деген сияқты. Әрқайсысы саған қаншалықты маңызды, соны бас.', ru: 'На экране по одному появляются стороны работы: зарплата, свобода, польза и другие. Нажми, насколько каждая важна для тебя.', en: 'Sides of work appear one by one: pay, freedom, usefulness and others. Tap how important each is to you.' },
    abilities: { kk: 'Экранға бір-бір іс шығады. Оны қазір қалай істей алатыныңды бас. Қолыңнан келмесе, ұялма, солай деп жауап бер.', ru: 'На экране по одному появляются дела. Нажми, как у тебя это получается сейчас. Если пока не получается, так и отвечай.', en: 'Tasks appear one by one. Tap how well you can do each now. If you cannot do it yet, just say so.' },
    klimov: { kk: 'Экранға екі іс шығады. Екеуінің қайсысы көбірек ұнаса, соны бас. Қолыңнан келе ме, ақшасы көп пе, оны ойлама.', ru: 'На экране появляются два дела. Нажми то, которое нравится больше. Не думай о том, умеешь ли ты это и сколько за это платят.', en: 'Two activities appear. Tap the one you like more. Do not think about skill or pay.' },
    same: { kk: 'Экранға бір-бірден қысқа сөйлемдер шығады. Әрқайсысын оқып, саған қаншалықты ұқсайтынын бас.', ru: 'На экране по одному появляются короткие фразы. Прочитай каждую и нажми, насколько она похожа на тебя.', en: 'Short sentences appear one by one. Read each and tap how much it sounds like you.' },
  },
  how: { kk: 'Көп ойланба, бірден ойыңа келгенін бас. Жауапты басқанда келесі сұрақ өзі ашылады. Қателессең, «Артқа» түймесімен қайтып, өзгерте аласың.', ru: 'Не думай долго, нажимай то, что пришло первым. После ответа следующий вопрос откроется сам. Нажалось не то — вернись кнопкой «Назад» и поменяй.', en: 'Do not think too long, tap what comes first. The next question opens by itself. To change an answer, go back.' },
  about: { kk: 'Бұл қандай тест?', ru: 'Что это за тест?', en: 'What is this test?' },
  what: { kk: 'Қайдан шыққан', ru: 'Откуда он', en: 'Where it comes from' },
  finds: { kk: 'Нені көрсетеді', ru: 'Что показывает', en: 'What it shows' },
  helps: { kk: 'Саған не береді', ru: 'Что даст тебе', en: 'What you gain' },
  quarter: { kk: 'Төрттен бірі артта!', ru: 'Четверть позади!', en: 'A quarter done!' },
  half: { kk: 'Жартысына жеттік!', ru: 'Уже половина!', en: 'Halfway there!' },
  almost: { kk: 'Аз қалды!', ru: 'Осталось немного!', en: 'Almost there!' },
  limit: { kk: 'Есіңде болсын', ru: 'Помни', en: 'Keep in mind' },
};

// The lines that address a grown-up as "сіз" and "вы", for a test with `polite`.
const POLITE = {
  rest: { kk: 'Кішкене демалыңыз', ru: 'Немного отдохните', en: 'Take a short break' },
  restNote: { kk: 'Көзіңізді жұмып, терең дем алыңыз, су ішіңіз. Дайын болсаңыз, жалғастырыңыз.', ru: 'Закройте глаза, вдохните поглубже, выпейте воды. Когда отдохнёте, продолжайте.', en: 'Close your eyes, breathe, have some water. Continue when you are ready.' },
  required: { kk: 'Алдымен жауап таңдаңыз', ru: 'Сначала выберите ответ', en: 'Choose an answer first' },
  resume: { kk: 'Тоқтаған жеріңізден жалғасады', ru: 'Продолжите с того же места', en: 'You’ll continue where you left off' },
  helps: { kk: 'Сізге не береді', ru: 'Что даст вам', en: 'What you gain' },
  limit: { kk: 'Есіңізде болсын', ru: 'Помните', en: 'Keep in mind' },
};

// With four answers the second one is "all the same", "a little" or "rarely": a calm face, not a sad one.
const FACE_LEVELS = { 4: [0, 0.5, 0.75, 1] };

/** Marks where a long Kazakh or Russian word may break in a narrow column; the mark shows only at a break. */
const VOWEL = 'аәеёиіоөуұүыэюя', SOUND = 'бвгғдйжзкқлмнңпрстфхһцчшщь';
const SYLLABLE = new RegExp(`([${VOWEL}][${SOUND}]{0,2})(?=[${SOUND}][${VOWEL}])`, 'gi');
const hyphenate = (text) => text.replace('Sometimes', 'Some\u00adtimes').replace(/[а-яёәғқңөұүһі]{7,}/gi, (word) =>
  word.replace(SYLLABLE, (part, _, at) => (at + part.length < 3 || at + part.length > word.length - 3 ? part : `${part}\u00ad`)));

/** Items answered from "not me at all" to "exactly me". */
const options5 = (q) => q.options?.length === 5 && q.options[4].label?.kk === 'Дәл мен';
const scaleNote = (q) => { const [low, high] = q.labels.map((x) => tx(x).toLowerCase()); return tx({ kk: `${q.min} мен ${q.max} аралығынан бір санды бас: ${q.min} — ${low}, ${q.max} — ${high}.`, ru: `Нажми одно число от ${q.min} до ${q.max}: ${q.min} — ${low}, ${q.max} — ${high}.`, en: `Tap one number from ${q.min} to ${q.max}: ${q.min} is “${low}”, ${q.max} is “${high}”.` }); };

/** Breaks: none up to 50 questions, one after question 25 up to 75, two evenly spaced in longer tests. */
const breaksFor = (total) => (total <= 50 ? [] : total <= 75 ? [25] : [Math.round(total / 3), Math.round((total * 2) / 3)]);

/** The honest introduction of a test, also shown under its result. */
export function aboutTest(key, picture = true, polite = null) {
  const about = polite || ABOUT[key], label = (part) => tx((polite && POLITE[part]) || UI[part]);
  if (!about) return '';
  return `<section class="q-about" style="--t:${about.color};--ts:${about.soft}"><h2>${tx(UI.about)}</h2><div class="${picture ? 'q-about-row' : ''}">${picture ? storyImage(coverOf(key), 'q-about-art') : ''}
    <dl>${['what', 'finds', 'helps', 'limit'].map((part) => `<div><dt>${label(part)}</dt><dd>${esc(tx(about[part]))}</dd></div>`).join('')}</dl></div></section>`;
}

/**
 * runQuest(root, def, {answers, onSave(answers, progress), onFinish(answers, xp)})
 */
export function runQuest(root, def, { answers = {}, onSave, onFinish }) {
  const flat = def.levels.flatMap((lv, li) => lv.q.map((q, qi) => ({ ...q, li, qi })));
  const total = flat.length;
  const breakAt = breaksFor(total);
  const look = ABOUT[def.key] || ABOUT.anketa, say = (part) => tx((def.polite && POLITE[part]) || UI[part]);
  const theme = `style="--t:${look.color};--td:${look.dark};--ts:${look.soft}"`;
  const cover = coverOf(def.key);
  let i = Math.min(flat.findIndex((q) => !(q.id in answers)), total);
  if (i < 0) i = total;
  const xpOf = () => Object.values(answers).filter((v) => v !== null).length * 10 + Object.values(answers).filter((v) => v === null).length * 3;
  let started = Object.keys(answers).length > 0;
  let screen = () => intro();
  const draft = {};

  let walked = null;
  // One character lives through the whole test: it walks on after every answer and is glad on the way, whatever the answer was.
  const hero = document.createElement('div');
  const said = {};
  const cheerFor = () => ['quarter', 'half', 'almost'].find((part, n) => i === Math.ceil((total * (n + 1)) / 4) && !said[part] && (said[part] = true));
  const hud = (word) => {
    const at = Math.round((i / total) * 1000) / 10, from = walked ?? at;
    walked = at;
    return `<div class="q-hud"><div class="q-hud-top"><b>${tx(def.title)}</b><span>${Math.min(i + 1, total)} / ${total}</span></div>
      <div class="q-path" style="--at:${at};--from:${from}"><div class="q-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${i}"><i style="width:${at}%"></i></div>${word ? `<p class="q-say${at > 60 ? ' left' : ''}" role="status">${tx(UI[word])}</p>` : ''}<div class="q-pet${from === at ? '' : ' walk'}"></div>${icon('star', 34)}</div></div>`;
  };

  function intro() {
    clearTimeout(tmr);
    screen = intro;
    const task = UI.whatToDo[def.key] || (options5(flat[0]) || UI.leads[def.key] || def.key === 'work_prefs' ? UI.whatToDo.same : null);
    const minutes = def.key === 'anketa' ? 8 : Math.max(3, Math.round(total * (def.timer ? 10 : 9) / 60));
    root.innerHTML = `<section class="quest" ${theme}><div class="q-intro">
        ${storyImage(cover, 'q-story-cover')}
        <div><h1>${tx(def.title)}</h1><p class="q-facts"><span>${total} ${tx(UI.questions)}</span><span>≈ ${def.minutes || minutes} ${tx(UI.minutes)}</span><span>${tx(UI.honest)}</span></p>
          ${def.key === 'qabilet' ? `<p>${tx(def.intro)}</p>` : `${task ? `<p>${tx(task)}</p>` : ''}<p>${tx(UI.how)}</p>`}
          ${started ? `<p>${say('resume')}</p>` : ''}
          <button class="gold-action" id="qs">${started ? tx(UI.cont) : tx(UI.start)} →</button>
        </div>
      </div>${aboutTest(def.key, false, def.polite)}</section>`;
    $('#qs', root).onclick = () => { started = true; card(); };
  }

  function rest(moveFocus = false) {
    clearTimeout(tmr);
    screen = rest;
    root.innerHTML = `<section class="quest" ${theme}><div class="q-level-done">
      ${storyImage(cover, 'q-break-art')}
      <h2 tabindex="-1">${say('rest')}</h2><p>${say('restNote')}</p><p class="q-facts"><span>${i} / ${total}</span></p>
      <button type="button" class="gold-action" id="qc">${tx(UI.cont)} →</button></div></section>`;
    $('#qc', root).onclick = () => card(true);
    if (moveFocus) $('h2', root).focus();
  }

  async function finish() {
    screen = () => {};
    root.innerHTML = `<section class="quest" ${theme}><div class="q-level-done"><div class="q-badge spin">${icon('star', 36)}</div></div></section>`;
    await onFinish?.(answers, xpOf());
  }

  let tmr = null, shownAt = 0;
  // The second tap of a double tap lands on the next question; nobody can answer that fast on purpose.
  const strayTap = () => performance.now() - shownAt < 220;
  const P5 = [{ kk: 'Толық осы', ru: 'Полностью это', en: 'Strongly this' }, { kk: 'Көбіне осы', ru: 'Скорее это', en: 'Somewhat this' }, { kk: 'Екеуі тең', ru: 'Поровну', en: 'Neutral' }, { kk: 'Көбіне осы', ru: 'Скорее это', en: 'Somewhat this' }, { kk: 'Толық осы', ru: 'Полностью это', en: 'Strongly this' }];
  // Third version of ÄLEUET (q.bar): "both fit" and "neither fits" are two different answers under the four choices.
  const BAR5 = [['both', 'A + B', { kk: 'Екеуі де мен', ru: 'Оба про меня', en: 'Both are me' }], ['neither', '✕', { kk: 'Екеуі де мен емес', ru: 'Оба не про меня', en: 'Neither is me' }]];
  const barAnswer = (value) => value === 'both' || value === 'neither';
  function card(moveFocus = false) {
    clearTimeout(tmr);
    if (i >= total) return finish();
    screen = card;
    const q = flat[i];
    const val = draft[q.id] ?? answers[q.id];
    const rating = ['likert', 'stars', 'pics', 'emoji'].includes(q.type);
    const manual = ['text', 'multi', 'rank'].includes(q.type);
    // Numbered answers run from "no" to "yes" and get faces; the others are plain choices.
    const ratingOptions = (options) => {
      const faces = options.every((o) => typeof o.v === 'number');
      // Short answers stand side by side on every screen; long ones without a face stay in a list, where they can be read.
      const row = faces || options.every((o) => tx(o.label).length <= 14);
      const levels = FACE_LEVELS[options.length];
      return `<div class="q-rating${faces ? '' : ' plain'}${row ? ' row' : ''}" style="--rating-count:${options.length}">${options.map((o, n) =>
        `<button type="button" data-v="${esc(o.v)}" aria-pressed="${val === o.v}" aria-label="${esc(tx(o.label))}">${faces ? face(levels ? levels[n] : n / (options.length - 1)) : ''}<span>${esc(row ? hyphenate(tx(o.label)) : tx(o.label))}</span></button>`).join('')}</div>`;
    };
    let body = '';
    if (q.type === 'single') body = `<div class="q-opts">${q.options.map((o) => `<button class="q-opt ${val === o.v ? 'on' : ''}" data-v="${esc(o.v)}">${esc(tx(o.label))}</button>`).join('')}</div>`;
    if (q.type === 'multi' || q.type === 'rank') {
      const sel = Array.isArray(val) ? val : [];
      const note = q.type === 'rank'
        ? { kk: `Ең маңызды ${q.max} жауапты бас: алдымен ең маңыздысын, сосын қалғанын. Соңында «Әрі қарай» түймесін бас.`, ru: `Нажми ${q.max} самых важных ответа: сначала самый важный, потом остальные. Затем нажми «Дальше».`, en: `Tap the ${q.max} most important answers, the most important first. Then press “Next”.` }
        : { kk: `Өзіңе келетін жауаптарды бас, ең көбі ${q.max}. Сосын «Әрі қарай» түймесін бас.`, ru: `Нажми подходящие ответы, не больше ${q.max}. Затем нажми «Дальше».`, en: `Tap the answers that fit you, ${q.max} at most. Then press “Next”.` };
      body = `<p class="q-note">${tx(note)} <b>${tx({ kk: 'Таңдағаның', ru: 'Выбрано', en: 'Chosen' })}: ${sel.length}/${q.max}</b></p>
        <div class="q-opts chips">${q.options.map((o) => `<button class="q-opt ${sel.includes(o.v) ? 'on' : ''}" data-v="${esc(o.v)}">${sel.includes(o.v) && q.type === 'rank' ? `<b class="rank">${sel.indexOf(o.v) + 1}</b>` : ''}${esc(tx(o.label))}</button>`).join('')}</div>`;
    }
    if (q.type === 'scale') {
      const options = Array.from({ length: q.max - q.min + 1 }, (_, index) => q.min + index);
      body = `<div class="q-scale"><div class="q-numeric">${options.map(value => `<button type="button" data-v="${value}" aria-pressed="${val === value}">${value}</button>`).join('')}</div>
        <div class="q-scale-l"><span>${esc(tx(q.labels[0]))}</span><span>${esc(tx(q.labels[1]))}</span></div></div>`;
    }
    if (rating) body = ratingOptions(q.options);
    if (q.type === 'pair') body = `<div class="q-pair">${q.options.map((o, k) => `${k ? `<span class="q-or">${tx({ kk: 'немесе', ru: 'или', en: 'or' })}</span>` : ''}<button class="pair-card ${val === o.v ? 'on' : ''}" data-v="${esc(o.v)}">${def.key === 'klimov' ? storyImage(o.scene || workScene(o.v), 'pair-scene') : o.art ? `<span class="pc-art">${o.art}</span>` : o.img ? fl(o.img, 84, 'pc-img') : `<span class="pc-ic">${k ? 'B' : 'A'}</span>`}<b>${esc(tx(o.label))}</b></button>`).join('')}</div>`;
    if (q.type === 'pair5') body = `<div class="q-p5"><div class="p5-st a ${val < 0 || val === 'both' ? 'on' : ''}"><span class="p5-tag">A</span>${esc(tx(q.a))}</div><div class="p5-st b ${val > 0 || val === 'both' ? 'on' : ''}"><span class="p5-tag">B</span>${esc(tx(q.b))}</div></div>
      <div class="q-rating q-p5-options" style="--rating-count:${q.bar ? 4 : 5}">${[-2, -1, 0, 1, 2].map((value, n) => q.bar && !value ? '' : `<button type="button" data-v="${value}" aria-pressed="${val === value}"><b>${value < 0 ? 'A' : value > 0 ? 'B' : '—'}</b><span>${tx(P5[n])}</span></button>`).join('')}</div>${q.bar ? `<div class="q-rating q-p5-options q-p5-bar" style="--rating-count:2">${BAR5.map(([value, mark, label]) => `<button type="button" data-v="${value}" aria-pressed="${val === value}"><b>${mark}</b><span>${tx(label)}</span></button>`).join('')}</div>` : ''}`;
    if (q.type === 'text') body = `<textarea id="qt" maxlength="${q.max}" rows="3" placeholder="${esc(tx(q.hint))}">${esc(typeof val === 'string' ? val : '')}</textarea><small class="q-count"><span id="qn">${(typeof val === 'string' ? val : '').length}</span>/${q.max}</small>`;

    // Interests are deeds and character items are sentences: a short question above them says what is asked.
    const lead = def.key === 'riasec' ? UI.like : UI.leads[def.key] ? UI.leads[def.key] : options5(q) || def.key === 'work_prefs' ? UI.same : null;
    const note = q.note || (q.type === 'text' ? UI.write : q.type === 'scale' ? scaleNote(q) : ['single', 'pics', 'emoji'].includes(q.type) && !lead ? UI.one : null);
    if (note && !['multi', 'rank'].includes(q.type)) body = `<p class="q-note">${esc(tx(note))}</p>${body}`;
    const answered = q.id in answers, word = moveFocus && cheerFor();
    root.innerHTML = `<section class="quest" ${theme}>${hud(word)}
      ${def.timer ? `<div class="q-timer"><i style="animation-duration:${def.timer}s"></i></div>` : ''}<div class="q-card" data-type="${q.type}">
        ${q.art ? `<div class="q-scene">${q.art}</div>` : ''}${lead ? `<p class="q-lead">${tx(lead)}</p>` : ''}<h2 tabindex="-1">${esc(tx(q.text))}</h2>${body}
      </div>
      <div class="q-nav">
        <button class="btn ghost" id="qb" ${i === 0 ? 'disabled' : ''}>← ${tx(UI.back)}</button>
        ${manual || answered ? `<button class="btn ${manual ? 'primary' : 'ghost'}" id="qn2">${tx(UI.next)} →</button>` : ''}
      </div></section>`;

    if (!hero.firstChild) hero.innerHTML = myPet('burn');
    const pet = $('.q-pet', root);
    pet.append(hero);
    pet.onanimationend = ({ target }) => { if (target === pet) { pet.classList.remove('walk'); if (word) act(hero.firstElementChild, 'cheer'); } };

    let cur = Array.isArray(val) ? [...val] : val, picked = false;
    root.querySelectorAll('.chips .q-opt').forEach((b) => (b.onclick = () => {
      const v = b.dataset.v;
      cur = Array.isArray(cur) ? cur : [];
      if (cur.includes(v)) cur = cur.filter((x) => x !== v);
      else if (cur.length < q.max) cur.push(v);
      else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
      answers[q.id] = cur; card();
    }));
    root.querySelectorAll('.q-opts:not(.chips) .q-opt, .q-rating button, .q-numeric button, .pair-card').forEach(button => {
      button.onclick = event => {
        if (event.detail > 1 || strayTap()) return;
        const raw = button.dataset.v;
        const option = q.options?.find(o => String(o.v) === raw);
        if (picked) return;
        picked = true;
        button.parentElement.querySelectorAll('[aria-pressed]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        clearTimeout(tmr);
        // The chosen face finishes its movement, then the next question opens by itself.
        tmr = setTimeout(() => commit(option ? option.v : barAnswer(raw) ? raw : Number(raw)), button.querySelector('.q-face') ? 330 : 170);
      };
    });
    const ta = $('#qt', root);
    if (ta) { ta.oninput = () => { $('#qn', root).textContent = ta.value.length; cur = ta.value; draft[q.id] = ta.value; }; if (draft[q.id] != null) { ta.value = draft[q.id]; cur = draft[q.id]; } ta.focus(); }

    if (def.timer) tmr = setTimeout(() => { if (flat[i] === q && root.isConnected && root.querySelector('.q-card')) commit(answers[q.id] ?? null); }, def.timer * 1000);
    $('#qb', root).onclick = () => { if (i > 0) { i--; card(true); } };
    const next = $('#qn2', root);
    if (next) next.onclick = () => {
      if (strayTap()) return;
      const empty = cur == null || cur === '' || (Array.isArray(cur) && !cur.length);
      if (empty && q.type !== 'text') { toastMsg(say('required')); return; }
      commit(empty ? null : (typeof cur === 'string' ? cur.trim() : cur));
    };
    if (moveFocus && !ta) {
      const heading = $('.q-card h2', root);
      heading.focus({ preventScroll: true });
      const position = heading.getBoundingClientRect();
      if (position.top < 72 || position.bottom > window.innerHeight - 64) {
        // The new question appears in place, without the page sliding under the finger.
        heading.scrollIntoView({ block: 'center', behavior: 'instant' });
      }
    }
  }

  function commit(v) {
    clearTimeout(tmr);
    const q = flat[i];
    answers[q.id] = v;
    delete draft[q.id];
    i++;
    shownAt = performance.now();
    onSave?.(answers, Math.round((i / total) * 100));
    if (breakAt.includes(i)) rest(true);
    else card(true);
  }

  function toastMsg(m) {
    const el = document.createElement('div'); el.className = 'toast bad'; el.textContent = m;
    document.body.appendChild(el); setTimeout(() => el.remove(), 2500);
  }

  // Inside a test, pulling the page down must not reload it and two fingers must not resize it.
  let startY = 0;
  const onTouchStart = (event) => { startY = event.touches[0].clientY; };
  const onTouchMove = (event) => {
    if (!event.cancelable || event.target.closest?.('textarea, aside, dialog')) return;
    if (event.touches.length > 1 || (window.scrollY <= 0 && event.touches[0].clientY > startY)) event.preventDefault();
  };
  const onGesture = (event) => event.preventDefault();
  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: false });
  document.addEventListener('gesturestart', onGesture);

  intro();
  return {
    rerender: () => screen(),
    dispose: () => {
      clearTimeout(tmr);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('gesturestart', onGesture);
    },
  };
}
