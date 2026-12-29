// BAĞYT · the profession a student is choosing: what they liked, what they chose and what they did about it.
// The device keeps everything at once; the account gets a copy in student_goals, which the counsellor can read.
import { getLang, tr } from './i18n.js?v=89';
import { preferences, withDeadline } from './startup.js?v=46';

export const LIKED_MAX = 6;
const NOTE_MAX = 1000;
const key = (userId) => `bagyt-goal-${userId}`;
const isCode = (code) => /^BM?\d{3}$/.test(code || '');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function cleanGoal(row) {
  return {
    code: isCode(row?.code) ? row.code : null,
    liked: [...new Set((row?.liked || []).filter(isCode))].slice(0, LIKED_MAX),
    steps: row?.steps && typeof row.steps === 'object' ? row.steps : {},
    updated_at: row?.updated_at || '',
  };
}
const onDevice = (userId) => { try { return JSON.parse(preferences.getItem(key(userId))); } catch { return null; } };

async function send(sb, userId, goal) {
  const { code, liked, steps, updated_at } = goal;
  const { error } = await withDeadline(sb.from('student_goals').upsert({ student_id: userId, code, liked, steps, updated_at }), 12000);
  if (error) throw error;
  // Something newer may have been written meanwhile; only this version counts as sent.
  if (onDevice(userId)?.updated_at === updated_at) preferences.setItem(key(userId), JSON.stringify({ ...goal, sent: true }));
}

/** The newer of the two copies. A copy that never reached the account is sent again. */
export async function loadGoal(sb, userId) {
  const mine = onDevice(userId);
  let stored = null, answered = false;
  try {
    const { data, error } = await withDeadline(sb.from('student_goals').select('*').eq('student_id', userId).maybeSingle(), 4500);
    answered = !error;
    stored = error ? null : data;
  } catch { /* The device copy is enough for now. */ }
  if (mine && (!stored || Date.parse(mine.updated_at) > Date.parse(stored.updated_at))) {
    if (answered && !mine.sent) send(sb, userId, cleanGoal(mine)).catch(() => {});
    return cleanGoal(mine);
  }
  return cleanGoal(stored);
}

export function saveGoal(sb, userId, change) {
  const goal = { ...cleanGoal(onDevice(userId)), ...change, updated_at: new Date().toISOString() };
  preferences.setItem(key(userId), JSON.stringify(goal));
  send(sb, userId, goal).catch(() => {});
  return goal;
}

export const likeChange = (goal, code) => ({ ...goal, liked: goal.liked.includes(code) ? goal.liked.filter((c) => c !== code) : [...goal.liked, code].slice(-LIKED_MAX) });
/** text is '' when the student only ticks the step, and null when the step is opened again. */
export function stepChange(goal, step, text) {
  const mine = { ...goal.steps[goal.code] };
  if (text === null) delete mine[step]; else mine[step] = text.trim().slice(0, NOTE_MAX);
  return { ...goal, steps: { ...goal.steps, [goal.code]: mine } };
}
export const stepNote = (goal, step) => goal?.steps?.[goal.code]?.[step];

// ---------- the four steps of the third stage
export const STEPS = [
  { key: 'day', color: '#ffb066', name: ['Жұмысын байқап көр', 'Попробуй работу', 'Try the work'],
    ask: ['Не ұнады, не қиын болды?', 'Что понравилось, что было трудно?', 'What did you like, what was hard?'] },
  { key: 'talk', color: '#7fc4ff', name: ['Маманмен сөйлес', 'Поговори со специалистом', 'Talk to a professional'],
    text: ['Осы жұмысты істейтін бір адамды тап. Ата-анаңнан, мұғаліміңнен сұра, көбіне танысы табылады. Мына сұрақтарды қой:', 'Найди человека, который делает эту работу. Спроси родителей или учителя, обычно знакомый находится. Задай ему эти вопросы:', 'Find someone who does this job. Ask your parents or a teacher, they often know someone. Ask these questions:'],
    list: [['Жұмыс күніңіз қалай өтеді?', 'Как проходит ваш рабочий день?', 'What is your working day like?'], ['Ең қиыны не?', 'Что самое трудное?', 'What is the hardest part?'], ['Мектепте қай пән керек болды?', 'Какой школьный предмет пригодился?', 'Which school subject helped you?'], ['Қайта таңдасаңыз, осыны таңдар ма едіңіз?', 'Выбрали бы вы эту профессию снова?', 'Would you choose it again?']],
    ask: ['Не білдің?', 'Что ты узнал(а)?', 'What did you learn?'] },
  { key: 'unt', color: '#c4a6ff', name: ['ҰБТ мен грант', 'ЕНТ и грант', 'UNT and grant'],
    text: ['Қай пәндерден тапсыратыныңды қара да, өзіңе мақсат балл қой.', 'Посмотри, какие предметы сдавать, и поставь себе цель по баллам.', 'See which subjects you need and set yourself a target score.'],
    ask: ['Менің мақсат балым және қай пәнге көбірек дайындаламын', 'Моя цель по баллам и какой предмет подтяну', 'My target score and the subject I will work on'] },
  { key: 'uni', color: '#86dca9', name: ['Университетің', 'Твой университет', 'Your university'],
    text: ['Осы мамандықты оқытатын екі-үш университетті салыстыр: қай қалада, оқу ақысы қанша, жатақханасы бар ма.', 'Сравни два-три университета с этой специальностью: город, стоимость, есть ли общежитие.', 'Compare two or three universities that teach it: city, fees, dormitory.'],
    ask: ['Қай университеттерді таңдадың?', 'Какие университеты ты выбрал(а)?', 'Which universities did you pick?'] },
];
export const stepsDone = (goal) => (goal?.code ? STEPS.filter((step) => stepNote(goal, step.key) !== undefined).length : 0);

// ---------- names of the profession groups and careers from the tests, loaded only when needed
let groups;
export async function careerNames() {
  if (!groups) groups = (await withDeadline(import('./career-catalog.js?v=89'), 20000)).careerGroups();
  return (code) => { const title = groups.get(code)?.title; return title ? tr(title) : code; };
}
/** Up to six careers the finished tests point to; [] when the answers give no clear direction. */
export async function careerPicks(sb, userId) {
  const [{ recommend }, { data, error }] = await withDeadline(Promise.all([import('./insight/recommend.js?v=198'),
    sb.from('test_sessions').select('test_key,status,answers,result,completed_at').eq('user_id', userId).eq('status', 'completed').order('completed_at', { ascending: false })]), 20000);
  if (error) throw error;
  const latest = new Map();
  for (const row of data) if (!latest.has(row.test_key)) latest.set(row.test_key, row);
  return recommend(latest).careers.slice(0, LIKED_MAX).map((career) => career.group.code);
}
const files = new Map();
const file = (path) => { if (!files.has(path)) files.set(path, withDeadline(fetch(path).then((r) => (r.ok ? r.json() : null)), 6000).catch(() => { files.delete(path); return null; })); return files.get(path); };
/** What the pages of the profession say that a step needs: a small task to try, or last year's lowest grant score. */
export async function stepFacts(code, step) {
  if (step === 'day') {
    const profile = getLang() === 'en' ? null : (await file(`./js/spec/profiles/${code}.json?v=77`))?.[getLang()];
    return { task: profile?.exercise || '', example: profile?.example || '' };
  }
  if (step === 'unt') return { score: (await file('./js/spec/career-index.json?v=75'))?.[code]?.score || null };
  return {};
}

// ---------- the strip on a profession's page
export function goalBar(page, code, goal, onChange) {
  const bar = document.createElement('section');
  bar.className = 'gb';
  const draw = () => {
    const chosen = goal.code === code, liked = goal.liked.includes(code);
    bar.innerHTML = `<p>${chosen ? tr(['Бұл сенің таңдаған мамандығың.', 'Это выбранная тобой профессия.', 'This is the career you chose.']) : tr(['Ұнап тұр ма? Жол картаңа қос.', 'Нравится? Добавь на свою карту пути.', 'Do you like it? Add it to your road map.'])}</p>
      ${chosen ? `<a class="sh-btn" href="#/road">${tr(['Жолымды жалғастыру', 'Продолжить путь', 'Continue my road'])}</a>`
    : `<button type="button" class="sh-btn" data-choose>${tr(['Осы мамандықты таңдадым', 'Выбираю эту профессию', 'I choose this career'])}</button><button type="button" class="gb-like" aria-pressed="${liked}">${liked ? tr(['Салыстыру тізімінде', 'В списке для сравнения', 'On my compare list']) : tr(['Салыстыруға қосу', 'Добавить к сравнению', 'Add to compare'])}</button>`}`;
  };
  bar.onclick = ({ target }) => {
    if (target.closest('[data-choose]')) onChange({ ...goal, code }, true);
    else if (target.closest('.gb-like')) { goal = likeChange(goal, code); onChange(goal, false); draw(); }
  };
  draw();
  page.after(bar);
}

/** For the counsellor and the admin: the choice and the notes of one student. */
export function goalHtml(goal, name) {
  const link = (code) => `<a class="link" href="#/specialties/${code}">${esc(name(code))}</a>`;
  if (!goal.code && !goal.liked.length) return `<p class="muted">${tr(['Оқушы әлі мамандық таңдаған жоқ.', 'Ученик ещё не выбрал профессию.', 'The student has not chosen a career yet.'])}</p>`;
  const others = goal.liked.filter((code) => code !== goal.code);
  return `${goal.code ? `<p>${tr(['Таңдағаны', 'Выбор', 'Choice'])}: <b>${link(goal.code)}</b></p>` : ''}${others.length ? `<p>${tr(['Салыстырып жүр', 'Сравнивает', 'Comparing'])}: ${others.map(link).join(', ')}</p>` : ''}
    ${goal.code ? `<ul class="list">${STEPS.map((step) => { const note = stepNote(goal, step.key); return `<li class="wrap"><span><b>${tr(step.name)}</b>${note ? `<br>${esc(note)}` : ''}</span><span class="badge">${note === undefined ? tr(['Әлі жоқ', 'Ещё нет', 'Not yet']) : tr(['Орындады', 'Сделано', 'Done'])}</span></li>`; }).join('')}</ul>` : ''}`;
}
