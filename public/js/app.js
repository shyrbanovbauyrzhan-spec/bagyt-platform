import { preferences, pageSession, withDeadline, loadSupabase } from './startup.js?v=46';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js?v=39';
import { t, tr, getLang, setLang, TESTS } from './i18n.js?v=89';
import { MAIN_TESTS, testName, canOpenTest, isGuest, visibleTests, testQuestionCount, testPath } from './test-plan.js?v=89';
import { isClean, NICK_RE } from './clean.js?v=39';
import { fl } from './img.js?v=39';
import { art } from './art.js?v=39';
const TART = { anketa: ['map', 'ticket', '#5b8def', '#24499a'], types16: ['compass', 'shield', '#9b7ad8', '#3b2a6b'], gardner: ['globe', 'circle', '#6a5fd8', '#1b1f5c'], klimov: ['mountain', 'square', '#4caf7a', '#1f6f8b'], riasec: ['puzzle', 'hex', '#2fa7a0', '#175e6a'], egogram: ['mask', 'drop', '#e0607e', '#7a2a4b'], enneagram: ['star', 'star', '#3d4f9c', '#141b4d'], motivation: ['flame', 'drop', '#f08a3a', '#9a3a0c'], values: ['diamond', 'gem', '#3bb0c9', '#1d5f8a'], work_prefs: ['briefcase', 'square', '#7d8fa8', '#34465e'], qabilet: ['spark', 'circle', '#f4c765', '#b9841f'] };
const tArt = (k, size) => { const a = TART[k] || ['star', 'circle', '#5b8def', '#24499a']; return art(a[0], { shape: a[1], c1: a[2], c2: a[3], size }); };
import { audienceOf, ageText } from './audience.js?v=176';
import { CHARACTERS, THINGS, avatarHtml, gamesWon, hasThing, journey, lightFlame, loadOutfit, pickerHtml, setCharacter, visitToday, wearThing, winGame } from './avatar.js?v=89';
import { careerNames, careerPicks, cleanGoal, goalBar, goalHtml, loadGoal, saveGoal } from './goal.js?v=198';
import { coverOf, storyImage, workScene } from './test-stories.js?v=78';
let testsReady;
let testResources;
async function loadTestResources() {
  testsReady ??= import('./test-resources.js?v=198').catch(error => {
    testsReady = undefined;
    throw error;
  });
  return (testResources = await testsReady);
}

let sb = null;
let authStatus = 'loading';
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = () => $('#app');
const fmtDate = (d) => d ? new Date(d).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ru-RU') : '';
const untilDate = (d) => getLang() === 'kk' ? `${fmtDate(d)} ${t('until')}` : `${t('until')} ${fmtDate(d)}`;
const displayName = (p) => p ? `${esc(p.first_name || '—')}${p.last_initial ? ' ' + esc(p.last_initial) + '.' : ''}` : '—';

const state = { session: null, me: null, chatTimer: null, quest: null };

// ---------------------------------------------------------------- icons
const I = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  map: '<path d="M5 19c7 0 3-7 8-7s5-7 6-7"/><circle cx="5" cy="19" r="2"/><path d="M19 2v3"/><circle cx="19" cy="5" r="2"/>',
  puzzle: '<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.500v4M5 12.500h4M15.500 11.500h.01M18 14h.01"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  uni: '<path d="M3 10l9-6 9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18"/>',
  chart: '<path d="M4 20V10m6 10V4m6 16v-7m6 7H2"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
};
const icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

// ---------------------------------------------------------------- shell
function navItems() {
  const r = state.me?.role;
  const items = [
    ['#/', 'home', t('nav_home')],
    ...(countsDays() ? [['#/road', 'map', tr(['Жол картасы', 'Карта пути', 'Road map'])]] : []),
    ['#/tests', 'brain', t('nav_tests')],
    ['#/specialties', 'case', t('nav_specialties')],
    ['#/universities', 'uni', t('nav_universities')],
    ['#/abroad', 'globe', tr(['Шетелде оқу', 'Учёба за рубежом', 'Study abroad'])],
    ['#/applicant', 'uni', tr(['Талапкер', 'Абитуриент', 'Applicants'])],
    ['#/grants', 'chart', tr(['Грант және ҰБТ', 'Грант и ЕНТ', 'Grants and UNT'])],
    ['sim/', 'puzzle', tr(['Бағыт Сим', 'Бағыт Сим', 'Bagyt Sim'])],
  ];
  if (state.me) {
    items.push(['#/chat', 'chat', t('nav_chat')]);
    if (r === 'counselor' || r === 'admin') items.push(['#/counselor', 'users', t('nav_counselor')]);
    if (r === 'admin') items.push(['#/admin', 'shield', t('nav_admin')]);
    items.push(['#/cabinet', 'user', t('nav_cabinet')]);
  }
  return items;
}

function renderShell() {
  const here = location.hash || '#/';
  const active = (h) => (h === '#/' ? here === '#/' || here === '' : here.startsWith(h));
  $('#nav').innerHTML = navItems().map(([h, ic, label, separately]) =>
    `<a href="${h}" ${separately ? 'target="_blank" rel="noopener"' : ''} class="${active(h) ? 'active' : ''}" data-tip="${label}">${icon(ic)}<span>${label}</span></a>`).join('');
  // A student with a counsellor needs the chat at hand; the others need their account.
  const onPhone = !countsDays() ? ['#/', '#/tests', '#/specialties', '#/universities', '#/chat']
    : ['#/', '#/road', '#/tests', '#/specialties', state.me.counselor_id ? '#/chat' : '#/cabinet'];
  // The full names do not fit beside the character's seat.
  const short = { '#/road': ['Карта', 'Карта', 'Map'], '#/specialties': ['Мамандық', 'Профессии', 'Careers'], '#/universities': ['Универ', 'Вузы', 'Unis'] };
  $('#mobile-nav').innerHTML = navItems().filter(([h]) => onPhone.includes(h))
    .map(([h, ic, label]) => `<a href="${h}" class="${active(h) ? 'active' : ''}" aria-label="${label}">${icon(ic, 20)}<span>${short[h] ? tr(short[h]) : label}</span></a>`).join('');
  $('#brand-sub').textContent = t('brand_sub');
  $('#search').placeholder = t('search_ph');
  drawLang();
  const acc = $('#account');
  if (state.me) acc.innerHTML = `<span class="avatar">${esc((state.me.first_name || '?')[0])}</span><span id="profile-label">${displayName(state.me)}</span>`;
  else acc.innerHTML = `<span class="avatar">${icon('user', 18)}</span><span id="profile-label">${t('sign_in')}</span>`;
}

function toast(msg, bad = false) {
  const el = document.createElement('div');
  el.className = 'toast' + (bad ? ' bad' : '');
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
const fail = (e) => { console.error(e); toast(t('error') + (e?.message ? ': ' + e.message : ''), true); };

// ---------------------------------------------------------------- data
// Students and adults have a companion with a flame; counsellors and admins do not.
const countsDays = () => state.me?.consent_at && ['student', 'adult'].includes(state.me.role);
const onHome = () => ['', '#/', '#/home'].includes(location.hash);
const countToday = () => { if (countsDays()) visitToday(sb, state.me.id, () => { if (onHome() || location.hash === '#/road/bag') route(); }); };

async function loadMe() {
  if (!sb || !state.session) { state.me = null; return; }
  const userId = state.session.user.id;
  const [{ data, error: profileError }, { data: av, error }] = await Promise.all([
    sb.from('profiles').select('*').eq('id', userId).maybeSingle(),
    sb.from('avatars').select('species').eq('user_id', userId).maybeSingle(),
  ]);
  if (state.session?.user?.id !== userId) return;
  if (profileError) throw profileError;
  state.me = data;
  state.needsCharacter = false;
  if (data) {
    state.species = CHARACTERS.some((character) => character.id === av?.species) ? av.species : null;
    state.needsCharacter = !error && !state.species && data.role === 'student';
    setCharacter(state.species || 'Leopard');
    countToday();
  }
  rememberMe();
}

// The last known profile lets a returning user see their page at once; loadMe() then refreshes it.
const ME_KEY = 'bagyt-me';
const meSnapshot = () => JSON.stringify({ me: state.me, species: state.species });
function rememberMe() {
  if (state.me?.consent_at && !state.needsCharacter) preferences.setItem(ME_KEY, meSnapshot());
  else preferences.removeItem(ME_KEY);
}
function recallMe() {
  try {
    const saved = JSON.parse(preferences.getItem(ME_KEY));
    if (saved?.me?.id !== state.session.user.id) return false;
    state.me = saved.me;
    state.species = saved.species;
    state.needsCharacter = false;
    setCharacter(state.species || 'Leopard');
    countToday();
    return true;
  } catch { return false; }
}
const needsOnboarding = () => state.me && !state.me.consent_at;

async function myAccess() {
  const { data } = await sb.from('promo_codes').select('*').eq('assigned_to', state.me.id);
  const now = Date.now();
  return (data || []).filter((c) => !c.revoked && c.expires_at && Date.parse(c.expires_at) > now);
}

// ---------------------------------------------------------------- views
const views = {};

async function showLanding() {
  const { landing } = await import('./landing.js?v=198');
  if (!onHome() || state.me) return;
  document.body.classList.add('landing');
  landing(app(), { onLang: (code) => { setLang(code); route(); } });
}

// Tasks came with a later migration, and a list that did not load must not hide the tests: both count as "no tasks".
const myTasks = async (id) => (await sb.from('tasks').select('*').eq('student_id', id).order('created_at').order('id')).data || [];

/** What the home page, the road map and the bag know about the student. sessions is null when the account did not answer. */
async function studentRoad() {
  const { id, role } = state.me;
  const road = { userId: id, role, sessions: null, access: [], tasks: [], xp: 0, goal: null };
  try {
    const [{ data, error }, { data: av }, access, tasks, goal] = await withDeadline(Promise.all([
      sb.from('test_sessions').select('test_key,status,progress').eq('user_id', id),
      sb.from('avatars').select('xp').eq('user_id', id).maybeSingle(),
      myAccess(), myTasks(id).catch(() => []), loadGoal(sb, id),
    ]), 5000);
    road.goal = goal;
    if (!error) Object.assign(road, { sessions: data || [], access, tasks, xp: av?.xp || 0 });
  } catch { /* The pages stay usable without progress. */ }
  return road;
}

async function showStudentHome() {
  const { id, first_name: name } = state.me;
  const hash = location.hash;
  const [road, { studentHome }] = await Promise.all([studentRoad(), import('./student-home.js?v=198')]);
  if (location.hash !== hash || state.me?.id !== id) return;
  studentHome(app(), { ...road, name, onLight: () => lightFlame(sb, id) });
}

views.road = async (tab) => {
  if (!countsDays()) { location.hash = state.me ? '#/' : '#/auth'; return; }
  const { id } = state.me;
  const hash = location.hash;
  const [road, { roadMap, bag }] = await Promise.all([studentRoad(), withDeadline(import('./road.js?v=198'), 20000)]);
  if (location.hash !== hash || state.me?.id !== id) return;
  if (tab === 'bag') return bag(app(), road, (slot, thing) => wearThing(sb, id, slot, thing));
  const onGoal = (goal, walk) => { saveGoal(sb, id, goal); if (walk && location.hash === hash) route(); };
  roadMap(app(), road, { onGoal, picks: () => careerPicks(sb, id), onAnswer: async (task, answer) => {
    try {
      const { error } = await withDeadline(sb.rpc('answer_task', { p_task: task, p_answer: answer }), 15000);
      if (error) throw error;
      toast(tr(['Жауабың жіберілді', 'Ответ отправлен', 'Your answer is sent']));
      if (location.hash === hash) route();
      return true;
    } catch (error) { fail(error); return false; }
  } });
};

// Open to everyone, signed in or not.
views.games = async (id) => {
  const hash = location.hash;
  const [{ GAME_LIST, gameMenu, playGame }, { roadTabs }] = await withDeadline(Promise.all([import('./games.js?v=89'), import('./road.js?v=198')]), 20000);
  if (location.hash !== hash) return;
  if (!countsDays()) loadOutfit(null);
  if (GAME_LIST.some((game) => game.id === id)) {
    return playGame(app(), id, (won) => {
      const facts = () => ({ games: gamesWon().length }), before = facts();
      winGame(sb, countsDays() ? state.me.id : null, won);
      return THINGS.find((thing) => thing.after.games && !hasThing(thing, before) && hasThing(thing, facts()));
    });
  }
  app().innerHTML = `${countsDays() ? roadTabs('games') : ''}<div class="page-head"><h1>${tr(['Ойнап ал', 'Отдохни и поиграй', 'Take a break and play'])}</h1><p class="muted">${tr(['Ойындар тест нәтижесіне әсер етпейді.', 'Игры не влияют на результаты тестов.', 'Games do not affect your test results.'])}</p></div><div id="games"></div>`;
  gameMenu($('#games'), gamesWon());
};

views.home = async () => {
  if (!state.me) {
    // A returning visitor sees their own page a moment later; do not flash the public one.
    if (authStatus === 'loading' && preferences.getItem(ME_KEY)) return;
    return showLanding();
  }
  if (countsDays()) return showStudentHome();
  const { staffHome } = await import('./student-home.js?v=198');
  if (onHome() && state.me) staffHome(app(), { name: state.me.first_name, role: state.me.role });
};

// ---------- auth
// A student code is the whole login: the account behind it was made together with the code.
// People type it with a Cyrillic keyboard too, so look-alike letters are accepted.
const CODE_LOOKALIKES = { А: 'A', В: 'B', С: 'C', Е: 'E', Н: 'H', К: 'K', М: 'M', Р: 'P', Т: 'T', Х: 'X', У: 'Y', Ү: 'Y' };
const cleanCode = (value) => String(value || '').toUpperCase().replace(/[А-ЯҮ]/g, (c) => CODE_LOOKALIKES[c] || c).replace(/[^A-Z0-9]/g, '');
const isStudentCode = (value) => /^[2-9A-HJKMNP-Z]{8}$/.test(cleanCode(value));
const CODE_MAIL = '@kod.bagyt.invalid';
const signedInByCode = () => !!state.session?.user?.email?.endsWith(CODE_MAIL);

async function signInByCode(value, onWait) {
  const code = cleanCode(value);
  for (let attempt = 0; ; attempt++) {
    const { error } = await withDeadline(sb.auth.signInWithPassword({ email: code.toLowerCase() + CODE_MAIL, password: code }), 40000)
      .catch((late) => ({ error: Object.assign(late, { status: 503 }) }));
    if (!error) return;
    // Many students behind one school address: Supabase asks to wait, so wait and try again.
    const busy = error.status === 429 || error.status >= 500 || error.name === 'AuthRetryableFetchError';
    if (!busy || attempt >= 12) throw error;
    onWait();
    await new Promise((done) => setTimeout(done, 8000 + Math.random() * 12000));
  }
}

views.code = (code) => views.auth(code);

const codeInput = (value = '') => `<input name="code" required maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX" value="${esc(value)}" class="code-input">`;

// Fills a code form with its behaviour. Used on the sign-in page and on a group link.
function bindCodeForm(form, note) {
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    if (!isStudentCode(form.code.value)) {
      note.textContent = tr(['Код 8 таңбадан тұрады. Қайта тексеріп жазшы.', 'В коде 8 символов. Проверь и введи ещё раз.', 'The code has 8 characters. Check it and try again.']);
      return;
    }
    const label = button.textContent;
    button.disabled = true;
    button.textContent = tr(['Кіріп жатырмыз…', 'Входим…', 'Signing in…']);
    try {
      await enterByCode(form.code.value, note);
    } catch (error) {
      console.warn(error);
      // A ÄLEUET code that nobody has opened yet has no account: it begins with the name.
      if (error?.code === 'invalid_credentials' || error?.status === 400) {
        const { data: found } = await sb.rpc('qabilet_code_state', { p_code: form.code.value });
        if (found === 'new') { location.hash = '#/q/' + cleanCode(form.code.value).replace(/^(.{4})/, '$1-'); return; }
      }
      note.textContent = error?.code === 'invalid_credentials' || error?.status === 400
        ? tr(['Мұндай код жоқ. Әріптері мен сандарын тексеріп, қайта жазшы.', 'Такого кода нет. Проверь буквы и цифры и введи ещё раз.', 'There is no such code. Check the letters and digits.'])
        : tr(['Кіре алмадық. Интернетіңді тексеріп, қайта басып көр.', 'Войти не получилось. Проверь интернет и нажми ещё раз.', 'Could not sign in. Check your connection and try again.']);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  };
}
let goTo;  // where a new sign-in leads when it is not the list of tests
const homeOfCode = () => (state.me?.role === 'counselor' ? '#/counselor/codes' : '#/tests');
async function enterByCode(code, note, target) {
  goTo = target;
  await signInByCode(code, () => {
    note.textContent = tr(['Қазір кіріп жатқандар көп. Бетті жаппа, өзі қайта кіріп көреді.', 'Сейчас входит много людей. Не закрывай страницу, вход повторится сам.', 'Many people are signing in. Keep this page open, it will try again by itself.']);
  });
  // syncSession() opens the tests for a new sign-in; the same student signing in again gets there from here.
  if (state.me && signedInByCode() && !/^#\/(tests?|counselor)/.test(location.hash)) location.hash = target || homeOfCode();
}

// ---------- group link: #/s/SLUG  (name, school, gender -> a code of one's own -> tests)
const CLAIM_KEY = 'bagyt-claim';
// '' when nothing was written, null when it cannot be a phone number. Kazakh numbers become +7XXXXXXXXXX.
function cleanPhone(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return value.trim() ? null : '';
  if (digits.length === 10 && digits[0] === '7') return '+7' + digits;
  if (digits.length === 11 && /^[78]/.test(digits)) return '+7' + digits.slice(1);
  return value.trim().startsWith('+') && digits.length >= 11 && digits.length <= 15 ? '+' + digits : null;
}
views.s = async (slug) => {
  if (!sb) return;
  const hash = location.hash;
  const { data, error } = await withDeadline(sb.rpc('link_info', { p_slug: slug || '' }), 20000);
  if (hash !== location.hash) return;
  if (error) throw error;
  const link = data[0];
  const returning = `<details class="surface pad" ${link?.available ? '' : 'open'}><summary>${tr(['Кодың бар ма? Осымен кір', 'Уже есть код? Войди по нему', 'Already have a code? Use it here'])}</summary>
    <form id="code-form" class="form"><label>${tr(['Промокодың', 'Твой промокод', 'Your code'])}${codeInput()}</label><button class="btn">${tr(['Кіру', 'Войти', 'Sign in'])}</button><p class="muted" id="code-note" role="status"></p></form></details>`;
  if (!link?.available) {
    app().innerHTML = `<div class="narrow"><section class="surface pad"><h1>${link ? tr(['Бұл сілтемемен тіркелу аяқталды', 'Запись по этой ссылке закончилась', 'This link is no longer taking students']) : tr(['Сілтеме табылмады', 'Ссылка не найдена', 'Link not found'])}</h1>
      <p>${tr(['Сілтемені жіберген адамнан сұра. Бұрын код алған болсаң, төменнен кір.', 'Спроси того, кто её прислал. Если код уже есть, войди ниже.', 'Ask the person who sent it. If you already have a code, sign in below.'])}</p></section>${returning}</div>`;
    bindCodeForm($('#code-form'), $('#code-note'));
    return;
  }
  // Joining would replace the counselor's own session with the new student's.
  if (['admin', 'counselor'].includes(state.me?.role)) {
    app().innerHTML = `<section class="surface pad narrow"><h1>${esc(link.name)}</h1><p>${tr(['Сілтеме жұмыс істеп тұр. Оқушы не көретінін байқау үшін сілтемені браузердің жасырын терезесінде не басқа телефоннан ашыңыз, әйтпесе өз аккаунтыңыздан шығып кетесіз.', 'Ссылка работает. Чтобы увидеть её глазами ученика, откройте её в окне инкогнито или на другом телефоне, иначе вы выйдете из своего аккаунта.', 'The link works. To see it as a student does, open it in a private window or on another phone, otherwise you would be signed out.'])}</p>
      <a class="btn primary" href="#/admin/links">← ${t('back')}</a></section>`;
    return;
  }
  const names = [...MAIN_TESTS, ...TESTS].filter((test, i, all) => link.tests.includes(test.key) && all.indexOf(test) === i).map(testName);
  app().innerHTML = `<div class="narrow">
    ${state.me ? `<section class="surface pad"><p>${tr([`Сен қазір ${displayName(state.me)} болып кіріп тұрсың.`, `Сейчас открыт аккаунт: ${displayName(state.me)}.`, `You are signed in as ${displayName(state.me)}.`])}</p>
      <a class="btn primary" href="#/tests">${tr(['Тестімді жалғастыру', 'Продолжить мои тесты', 'Continue my tests'])}</a>
      ${signedInByCode() ? `<p class="muted">${tr(['Басқа оқушы болсаң, төмендегіні толтыр.', 'Если ты другой ученик, заполни форму ниже.', 'If you are another student, fill in the form below.'])}</p>` : ''}</section>` : ''}
    <section class="surface pad"><h1>${t('ob_title')}</h1>
      <p class="muted">${tr(['Пошта да, құпиясөз де керек емес. Төмендегі жолдарды толтырып, «Тестке кіру» түймесін бас. Тесттер бірден ашылады.', 'Почта и пароль не нужны. Заполни строки ниже и нажми «Перейти к тестам», тесты сразу откроются.', 'No email or password needed. Fill this in and the tests open.'])}</p>
      <form id="claim" class="form">
        <label>${tr(['Атың', 'Имя', 'First name'])}<input name="first" required maxlength="40" autocomplete="given-name"></label>
        <label>${tr(['Тегің', 'Фамилия', 'Surname'])}<input name="last" required maxlength="60" autocomplete="family-name"></label>
        <label>${tr(['Мектебің (атын не нөмірін жаз)', 'Школа (название или номер)', 'School (name or number)'])}<input name="school" required maxlength="120"></label>
        <label>${tr(['Телефон нөмірің (міндетті емес)', 'Номер телефона (необязательно)', 'Phone number (optional)'])}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="+7 7__ ___ __ __"><small class="muted">${tr(['Нөміріңді тек консультация өткізетін маман көреді.', 'Номер увидит только специалист, который проводит консультацию.', 'Only the specialist who gives the consultation sees it.'])}</small></label>
        <fieldset class="roles g2"><legend>${tr(['Ұлсың ба, қызсың ба?', 'Мальчик или девочка?', 'Boy or girl?'])}</legend>${['m', 'f'].map((g) => `<label class="role-card small"><input type="radio" name="gender" value="${g}" required><span class="rc-ic">${icon('user', 32)}</span><b>${t('gender_' + g)}</b></label>`).join('')}</fieldset>
        <label class="check"><input type="checkbox" name="ok" required> <span>${t('consent')}</span></label>
        <label class="check"><input type="checkbox" name="live"> <span>${tr(['Нәтижемді тікелей эфирде талдауға өзім де, ата-анам да келісеміз. (Міндетті емес, белгілемесең де тест ашылады.)', 'Я и мои родители согласны на разбор моего результата в прямом эфире. (Необязательно, тесты откроются и без этого.)', 'My parents and I agree to my result being discussed live on air. (Optional, the tests open either way.)'])}</span></label>
        <button class="btn primary">${tr(['Тестке кіру', 'Перейти к тестам', 'Go to the tests'])}</button>
        <p class="muted" id="claim-note" role="status"></p>
      </form>
      <p class="muted">${names.map(esc).join(' · ')}</p></section>${returning}</div>`;
  bindCodeForm($('#code-form'), $('#code-note'));
  const form = $('#claim'), note = $('#claim-note');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    const person = [slug, form.first.value.trim(), form.last.value.trim()].join('|');
    if (!isClean(form.first.value) || !isClean(form.last.value)) { note.textContent = t('bad_words'); return; }
    const phone = cleanPhone(form.phone.value);
    if (phone === null) {
      note.textContent = tr(['Телефон нөмірін қайта тексерші. Жазғың келмесе, бос қалдыра бер.', 'Проверь номер телефона. Если не хочешь указывать, оставь поле пустым.', 'Check the phone number, or leave it empty.']);
      form.phone.focus();
      return;
    }
    // The key lets a repeated request return the same code instead of using up a second one.
    let claim;
    try { claim = JSON.parse(preferences.getItem(CLAIM_KEY)); } catch { /* A new key is made below. */ }
    if (claim?.person !== person) {
      claim = { person, key: crypto.randomUUID?.() || '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16)) };
      preferences.setItem(CLAIM_KEY, JSON.stringify(claim));
    }
    const label = button.textContent;
    button.disabled = true;
    button.textContent = tr(['Тесттер ашылып жатыр…', 'Открываем тесты…', 'Opening the tests…']);
    note.textContent = '';
    try {
      let code;
      for (let attempt = 0; !code; attempt++) {
        const { data: given, error: failed } = await withDeadline(sb.rpc('join_link', {
          p_slug: slug, p_key: claim.key, p_first: form.first.value, p_last: form.last.value, p_school: form.school.value,
          p_gender: form.gender.value, p_live: form.live.checked, p_lang: getLang(), p_phone: phone,
        }), 30000).catch((late) => ({ error: late }));
        if (given) code = given;
        else if (/NO_CODES|LINK_CLOSED|FILL_REQUIRED/.test(failed?.message)) throw failed;
        else if (attempt >= 8) throw failed;
        else {
          note.textContent = tr(['Қазір кіріп жатқандар көп. Бетті жаппа, өзі қайта көреді.', 'Сейчас заходит много людей. Не закрывай страницу, попытка повторится сама.', 'Many people are joining. Keep this page open, it will try again by itself.']);
          await new Promise((done) => setTimeout(done, 2000 + Math.random() * 5000));
        }
      }
      await enterByCode(code, note);
      preferences.removeItem(CLAIM_KEY);
    } catch (error) {
      console.warn(error);
      note.textContent = /NO_CODES|LINK_CLOSED/.test(error?.message)
        ? tr(['Бұл сілтемедегі орын бітті. Сілтемені жіберген адамға хабарлас.', 'Места по этой ссылке закончились. Напиши тому, кто её прислал.', 'This link has no places left. Contact the person who sent it.'])
        : /FILL_REQUIRED/.test(error?.message) ? t('fill_required')
        : tr(['Ашылмай қалды. Интернетіңді тексеріп, қайта бас. Жазғаның сақталып тұр.', 'Не получилось. Проверь интернет и нажми ещё раз. Данные на месте.', 'It did not work. Check your connection and press again. Your entries are kept.']);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  };
};

// ---------- a ÄLEUET code for one adult: #/q/CODE
// ---------- a link with a code of one's own: #/q/CODE for one person, #/b/BATCH for many
const joinSite = (hash) => ({ sb, me: state.me, here: () => hash === location.hash, preferences, withDeadline, cleanPhone, enterByCode, codeInput, bindCodeForm, fail,
  ownCode: async () => (await myAccess()).find((c) => c.sign_in)?.code || '' });
views.q = async (code) => {
  if (!sb) return;
  const hash = location.hash, own = isStudentCode(code) ? cleanCode(code).replace(/^(.{4})/, '$1-') : String(code || '');
  if (signedInByCode() && state.session.user.email === cleanCode(own).toLowerCase() + CODE_MAIL) { location.hash = '#/tests'; return; }
  const { personJoin } = await import('./code-join.js?v=193');
  if (hash === location.hash) await personJoin(app(), { code: own }, joinSite(hash));
};
// ---------- an invitation for a career counsellor: #/k/SLUG
views.k = async (slug) => {
  if (!sb) return;
  const hash = location.hash;
  const { counselorJoin } = await import('./counselor-invite.js?v=195');
  if (hash === location.hash) await counselorJoin(app(), String(slug || ''), joinSite(hash));
};
views.b = async (batch) => {
  if (!sb) return;
  const hash = location.hash;
  const { personJoin } = await import('./code-join.js?v=193');
  if (hash === location.hash) await personJoin(app(), { batch: String(batch || '') }, joinSite(hash));
};

views.auth = async (givenCode) => {
  if (!sb) { app().innerHTML = `<section class="surface pad"><p>${t('setup_needed')}</p></section>`; return; }
  if (state.me && !(givenCode && isStudentCode(givenCode))) { location.hash = '#/cabinet'; return; }
  app().innerHTML = `<section class="surface pad narrow auth"><h1>${tr(['Тестке кіру', 'Вход к тестам', 'Go to the tests'])}</h1>
    <form id="code-form" class="form"><label>${tr(['Промокодың', 'Твой промокод', 'Your code'])}${codeInput(givenCode ? decodeURIComponent(givenCode) : '')}</label>
      <button class="btn primary">${tr(['Кіру', 'Войти', 'Sign in'])}</button>
      <p class="muted" id="code-note" role="status">${tr(['Пошта да, құпиясөз де керек емес. Промокод болмаса, профориентологың жіберген сілтемені аш.', 'Почта и пароль не нужны. Если кода нет, открой ссылку от профориентолога.', 'No email or password needed. Without a code, open the link your counselor sent.'])}</p></form>
    <p>${tr(['Мамандықтар мен университеттер промокодсыз-ақ ашық:', 'Профессии и университеты открыты без кода:', 'Professions and universities are open without a code:'])} <a class="link" href="#/specialties">${t('nav_specialties')}</a> · <a class="link" href="#/universities">${t('nav_universities')}</a></p>
    <p><a class="muted" href="#/staff">${tr(['Профориентологтарға кіру', 'Вход для профориентологов', 'Counselor sign-in'])}</a> · <a class="muted" href="#/admin">${tr(['Әкімші', 'Администратор', 'Admin'])}</a></p></section>`;
  bindCodeForm($('#code-form'), $('#code-note'));
};

// A password field with an eye button that shows or hides what is typed.
const eyeIcon = (open) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>${open ? '' : '<path d="M4 20 20 4"/>'}</svg>`;
const eyeLabel = (shown) => (shown ? tr(['Құпия сөзді жасыру', 'Скрыть пароль', 'Hide the password']) : tr(['Құпия сөзді көрсету', 'Показать пароль', 'Show the password']));
const passwordInput = (attributes) => `<span class="with-eye"><input type="password" required maxlength="72" autocapitalize="none" spellcheck="false" ${attributes}><button type="button" class="eye" aria-label="${eyeLabel(false)}">${eyeIcon(false)}</button></span>`;
const bindEyes = (form) => form.querySelectorAll('.eye').forEach((button) => (button.onclick = () => {
  const input = button.previousElementSibling, shown = input.type === 'password';
  input.type = shown ? 'text' : 'password';
  button.innerHTML = eyeIcon(shown);
  button.setAttribute('aria-label', eyeLabel(shown));
}));

// ---------- admin sign-in by password alone. The server checks it (supabase/011_admin_password.sql) and answers
// with a one-time token, which is exchanged here for a normal session.
function adminSignIn() {
  if (!sb) return;
  app().innerHTML = `<section class="surface pad narrow auth"><h1>${tr(['Әкімші', 'Администратор', 'Admin'])}</h1>
    <form id="admin-in" class="form"><input type="text" name="username" value="admin" autocomplete="username" hidden>
      <label>${t('password')}${passwordInput('name="password" autocomplete="current-password" autofocus')}</label>
      <button type="submit" class="btn primary">${t('sign_in')}</button><p class="muted" id="admin-note" role="status"></p></form>
    <p><a class="muted" href="#/staff">${tr(['Google арқылы кіру', 'Войти через Google', 'Sign in with Google'])}</a></p></section>`;
  const note = $('#admin-note');
  bindEyes($('#admin-in'));
  $('#admin-in').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const button = form.querySelector('[type=submit]');
    if (button.disabled) return;
    button.disabled = true;
    note.textContent = tr(['Тексеріп жатырмыз…', 'Проверяем…', 'Checking…']);
    try {
      const { data, error } = await withDeadline(sb.rpc('admin_enter', { p_password: form.password.value }), 15000);
      if (error) throw error;
      if (data.status === 'ok') {
        const { error: refused } = await withDeadline(sb.auth.verifyOtp({ token_hash: data.token, type: 'magiclink' }), 15000);
        if (refused) throw refused;
        return;
      }
      note.textContent = {
        wrong: tr(['Құпия сөз дұрыс емес.', 'Неверный пароль.', 'Wrong password.']),
        wait: tr(['Қате көп терілді. 15 минуттан кейін қайта көріңіз немесе Google арқылы кіріңіз.', 'Слишком много неверных попыток. Попробуйте через 15 минут или войдите через Google.', 'Too many wrong tries. Try again in 15 minutes or sign in with Google.']),
        not_set: tr(['Құпия сөз әлі қойылмаған. Алдымен Google арқылы кіріп, «Әкімші» бетінде құпия сөз қойыңыз.', 'Пароль ещё не задан. Сначала войдите через Google и задайте его на странице «Админ».', 'No password is set yet. Sign in with Google first and set one on the Admin page.']),
      }[data.status] || tr(['Қайта басып көріңіз.', 'Нажмите ещё раз.', 'Press again.']);
      form.password.select();
    } catch (error) {
      console.warn(error);
      note.textContent = tr(['Кіре алмадық. Интернетті тексеріп, қайта басып көріңіз.', 'Не получилось войти. Проверьте интернет и попробуйте ещё раз.', 'Could not sign in. Check your connection and try again.']);
    } finally { button.disabled = false; }
  };
}

// The form on the Admin page where the admin sets or changes that password.
async function adminPasswordForm(place) {
  const { data: setAt, error } = await sb.rpc('admin_password_set_at');
  if (error || !place.isConnected) { if (error) console.warn(error); return; }
  place.innerHTML = `<section class="surface pad"><h2>${tr(['Кіру құпия сөзі', 'Пароль для входа', 'Sign-in password'])}</h2>
    <p class="muted">${setAt ? tr([`Құпия сөз қойылған: ${fmtDate(setAt)}. Жаңасын жазсаңыз, ескісі жарамай қалады, басқа құрылғылардан шығып кетесіз.`, `Пароль задан: ${fmtDate(setAt)}. Новый пароль отменит старый и завершит вход на других устройствах.`, `Password set: ${fmtDate(setAt)}. A new one replaces it and signs you out on other devices.`])
      : tr(['Құпия сөз қойсаңыз, Google-сыз, тек сол сөзбен кіресіз.', 'Задайте пароль, чтобы входить только с ним, без Google.', 'Set a password to sign in with it alone, without Google.'])}</p>
    <form id="admin-pass" class="form"><input type="text" name="username" value="admin" autocomplete="username" hidden>
      <label>${tr(['Жаңа құпия сөз', 'Новый пароль', 'New password'])}${passwordInput('name="one" minlength="8" autocomplete="new-password"')}</label>
      <label>${tr(['Тағы бір рет жазыңыз', 'Повторите пароль', 'Repeat the password'])}${passwordInput('name="two" autocomplete="new-password"')}</label>
      <p class="muted">${tr(['Кемінде 8 таңба. Бір-біріне қатысы жоқ 3–4 сөзді қатар жазған сенімді. Атыңызды, туған жылыңызды қоспаңыз.', 'Не меньше 8 символов. Надёжнее всего 3–4 не связанных слова подряд, без имени и года рождения.', 'At least 8 characters. Three or four unrelated words are safest; leave out your name and birth year.'])}</p>
      <button type="submit" class="btn primary">${t('save')}</button><p class="muted" id="admin-pass-note" role="status"></p></form></section>`;
  if (!setAt) $('#qabilet-entry').after(place);
  bindEyes($('#admin-pass'));
  $('#admin-pass').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const note = $('#admin-pass-note');
    if (form.one.value !== form.two.value) { note.textContent = tr(['Екі құпия сөз бірдей емес.', 'Пароли не совпадают.', 'The two passwords differ.']); return; }
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    const { error: failed } = await sb.rpc('admin_set_password', { p_password: form.one.value });
    button.disabled = false;
    if (failed) {
      if (!/BAD_LENGTH/.test(failed.message)) return fail(failed);
      note.textContent = tr(['Құпия сөз тым қысқа не тым ұзын.', 'Пароль слишком короткий или слишком длинный.', 'The password is too short or too long.']);
      return;
    }
    toast(t('saved'));
    adminPasswordForm(place);
  };
}

// ---------- staff sign-in. Registration by email is off for now; existing accounts keep working.
views.staff = async () => {
  if (!sb) return;
  if (state.me) { location.hash = '#/cabinet'; return; }
  app().innerHTML = `
    <section class="surface pad narrow auth">
      <h1>${tr(['Профориентологтар мен әкімшіге кіру', 'Вход для профориентологов и администратора', 'Counselor and admin sign-in'])}</h1>
      <p><a class="link" href="#/auth">${tr(['Кіру кодыңыз болса, осы жерден кіріңіз', 'Если у вас есть код для входа, войдите здесь', 'If you have a sign-in code, use it here'])}</a></p>
      <button class="btn google" id="g">${googleLogo} ${t('with_google')}</button>
      <div class="sep"><span>${t('or_email')}</span></div>
      <form id="f" class="form">
        <label>${t('email')}<input type="email" name="email" required autocomplete="email"></label>
        <label>${t('password')}<input type="password" name="password" minlength="8" required autocomplete="current-password"></label>
        <button class="btn primary">${t('sign_in')}</button>
      </form>
      <p class="row"><button class="link" id="fg">${t('forgot')}</button></p>
    </section>`;
  const google = $('#g');
  google.onclick = async () => {
    const label = google.innerHTML;
    google.disabled = true;
    google.textContent = tr(['Google ашылып жатыр…', 'Подключение к Google…', 'Connecting to Google…']);
    try {
      const { error } = await withDeadline(sb.auth.signInWithOAuth({
        provider: 'google', options: { redirectTo: location.origin + location.pathname },
      }), 12000);
      if (error) throw error;
    } catch (error) {
      fail(error);
    } finally {
      google.disabled = false;
      google.innerHTML = label;
    }
  };
  $('#fg').onclick = async () => {
    const email = $('#f').email.value.trim();
    if (!email) { $('#f').email.focus(); return; }
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname + '#/reset' });
    error ? fail(error) : toast(t('reset_sent'));
  };
  $('#f').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const submit = form.querySelector('button');
    if (submit.disabled) return;
    submit.disabled = true;
    submit.textContent = tr(['Қосылып жатырмыз…', 'Подключение…', 'Connecting…']);
    try {
      const { error } = await withDeadline(sb.auth.signInWithPassword({ email: form.email.value.trim(), password: form.password.value }), 12000);
      if (error) throw error;
    } catch (error) {
      fail(error);
    } finally {
      submit.disabled = false;
      submit.textContent = t('sign_in');
    }
  };
};

views.reset = async () => {
  app().innerHTML = `<section class="surface pad narrow"><h1>${t('new_password')}</h1>
    <form id="f" class="form"><label>${t('new_password')}<input type="password" name="p" minlength="8" required autocomplete="new-password"></label>
    <button class="btn primary">${t('save')}</button></form></section>`;
  $('#f').onsubmit = async (e) => {
    e.preventDefault();
    const { error } = await sb.auth.updateUser({ password: e.target.p.value });
    if (error) return fail(error);
    toast(t('saved')); location.hash = '#/cabinet';
  };
};

// ---------- invite links: #/join/CODE  (stored until the user finishes sign-up)
views.join = async (code) => {
  if (code) preferences.setItem('bagyt-invite', code);
  if (!state.me) { location.hash = '#/staff'; return; }
  if (needsOnboarding()) { location.hash = '#/onboarding'; return; }
  const { error } = await sb.rpc('join_by_invite', { p_code: code });
  preferences.removeItem('bagyt-invite');
  if (error) return fail(error);
  toast(t('invite_joined'));
  location.hash = '#/cabinet';
};

// ---------- onboarding
views.onboarding = async () => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const invite = preferences.getItem('bagyt-invite');
  const thisYear = new Date().getFullYear();
  let role = state.me.role === 'admin' ? 'counselor' : 'student';
  const draw = () => {
    const isStudent = role === 'student', isCounselor = role === 'counselor';
    app().innerHTML = `
    <section class="surface pad narrow">
      <h1>${t('ob_title')}</h1><p class="muted">${t('ob_lead')}</p>
      <form id="f" class="form">
        ${state.me.role === 'admin' ? '' : `<fieldset class="roles"><legend>${t('i_am')}</legend>
          ${['student', ...(invite ? [] : ['counselor']), 'adult'].map((r) => `<label class="role-card"><input type="radio" name="role" value="${r}" ${r === role ? 'checked' : ''}><span class="rc-ic">${fl({ student: 'Backpack', adult: 'Seedling', counselor: 'Compass' }[r], 48)}</span><b>${t('role_' + r)}</b><small>${t('role_' + r + '_d')}</small></label>`).join('')}
        </fieldset>`}
        ${role !== 'counselor' && state.me.role !== 'admin' ? `<fieldset class="roles g2"><legend>${t('gender')}</legend>${['m', 'f'].map((g) => `<label class="role-card small"><input type="radio" name="gender" value="${g}" required ${state.me.gender === g ? 'checked' : ''}><span class="rc-ic">${icon('user', 32)}</span><b>${t((isStudent ? 'gender_' : 'gender_adult_') + g)}</b></label>`).join('')}</fieldset>` : ''}
        <label>${t('first_name')}<input name="first" required maxlength="40" value="${esc(state.me.first_name)}"></label>
        <label>${t('last_name')}<input name="last" maxlength="60"></label>
        <label>${t('birth_year')}<input name="by" type="date" min="1940-01-01" max="${thisYear - 10}-12-31" value="${esc(state.me.birth_date || '')}" required></label>
        ${isStudent ? `<label>${t('grade')}<select name="grade" required><option value="">—</option>${[8, 9, 10, 11].map((g) => `<option>${g}</option>`).join('')}</select></label>` : ''}
        ${isStudent || isCounselor ? `<label>${t('school')}<input name="school" maxlength="120" ${isStudent ? 'required' : ''}></label>` : ''}
        <label>${t('city')}<input name="city" maxlength="80" required></label>
        ${isCounselor || state.me.role === 'admin' ? `<label>${t('nickname')}<input name="nick" minlength="3" maxlength="30" required value="${esc(state.me.nickname || '')}"></label>` : ''}
        <label class="check"><input type="checkbox" name="ok" required> <span>${t('consent')}</span></label>
        <button class="btn primary">${t('continue')}</button>
      </form>
    </section>`;
    app().querySelectorAll('input[name=role]').forEach((r) => (r.onchange = () => { role = r.value; draw(); }));
    $('#f').onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      if (!f.ok.checked) return toast(t('fill_required'), true);
      if (f.nick && !NICK_RE.test(f.nick.value.trim())) return toast(t('nick_bad'), true);
      if (f.nick && !isClean(f.nick.value)) return toast(t('bad_words'), true);
      const { error } = await sb.rpc('complete_profile', {
        p_first: f.first.value.trim(), p_last: f.last.value.trim(), p_birth_date: f.by.value,
        p_grade: isStudent ? +f.grade.value : null, p_school: f.school?.value.trim() || null,
        p_city: f.city.value.trim(), p_lang: getLang(), p_invite: invite || null,
      });
      if (error) return fail(error);
      preferences.removeItem('bagyt-invite');
      if (f.gender?.value) await sb.from('profiles').update({ gender: f.gender.value }).eq('id', state.me.id);
      if (f.nick) {
        const r = state.me.role === 'admin'
          ? await sb.from('profiles').update({ nickname: f.nick.value.trim().toLowerCase() }).eq('id', state.me.id)
          : await sb.rpc('become_counselor', { p_nickname: f.nick.value.trim() });
        if (r.error) return fail(r.error);
      }
      await loadMe();
      if (invite) toast(t('invite_joined'));
      location.hash = state.me.role === 'counselor' || state.me.role === 'admin' ? '#/counselor' : '#/avatar';
    };
  };
  draw();
};

// ---------- character picker
views.avatar = async () => {
  if (!state.me) { location.hash = '#/auth'; return; }
  app().innerHTML = `<section class="surface pad"><h1>${t('pick_char')}</h1><p class="muted">${t('pick_char_lead')}</p>${pickerHtml(state.species || '')}</section>`;
  app().querySelectorAll('.char').forEach((b) => (b.onclick = async () => {
    const buttons = [...app().querySelectorAll('.char')];
    buttons.forEach((item) => { item.disabled = true; });
    const { error } = await withDeadline(sb.from('avatars').upsert({ user_id: state.me.id, species: b.dataset.c }, { onConflict: 'user_id' }), 8000).catch((late) => ({ error: late }));
    // A whole class may be joining at once: a character that was not stored must not keep anyone from the tests.
    if (error && !(state.needsCharacter && signedInByCode())) { buttons.forEach((item) => { item.disabled = false; }); return fail(error); }
    buttons.forEach((item) => {
      item.classList.toggle('on', item === b);
      item.setAttribute('aria-pressed', String(item === b));
    });
    state.species = b.dataset.c; state.needsCharacter = false; setCharacter(b.dataset.c); toast(t('saved'));
    setTimeout(() => { location.hash = countsDays() ? '#/tests' : '#/'; }, 600);
  }));
};

// ---------- personal cabinet (student / adult)
views.cabinet = async () => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const me = state.me;
  const hash = location.hash;
  const [{ data: counselor }, access, { data: av }, { count: doneN }] = await withDeadline(Promise.all([
    me.counselor_id
      ? sb.from('profiles').select('first_name,last_initial,nickname').eq('id', me.counselor_id).maybeSingle()
      : { data: null },
    myAccess(),
    sb.from('avatars').select('*').eq('user_id', me.id).maybeSingle(),
    sb.from('test_sessions').select('id', { count: 'exact', head: true }).eq('user_id', me.id).eq('status', 'completed'),
  ]), 12000);
  if (hash !== location.hash || state.me?.id !== me.id) return;
  app().innerHTML = `
  <div class="page-head"><h1>${displayName(me)}</h1><span class="badge">${t('role_name_' + me.role)}</span></div>
  <div class="grid2">
    ${me.role === 'student' || me.role === 'adult' ? `
    <section class="surface pad">
      <h2>${t('my_counselor')}</h2>
      ${counselor ? `<p class="big">${displayName(counselor)} <span class="muted">@${esc(counselor.nickname || '')}</span></p>
        <p><span class="status ${me.counselor_confirmed ? 'ok' : 'wait'}">${me.counselor_confirmed ? t('confirmed') : t('pending_confirm')}</span></p>`
        : `<p class="muted">${t('no_counselor')}</p>`}
      <form id="cc" class="inline"><input name="nick" placeholder="@nickname" required><button class="btn">${counselor ? t('change') : t('choose')}</button></form>
    </section>` : ''}
    <section class="surface pad">
      <h2>${t('my_access')}</h2>
      ${access.length ? `<ul class="list">${access.map((c) => `<li><b>${t('kind_' + c.kind)}</b><span class="muted">${untilDate(c.expires_at)}</span></li>`).join('')}</ul>` : `<p class="muted">${t('no_access')}</p>`}
      <details><summary>${t('have_code')}</summary>
        <form id="rc" class="inline"><input name="code" placeholder="BGT-XXXXXXXX" required><button class="btn">${t('activate')}</button></form>
      </details>
    </section>
    <section class="surface pad xp"><h2>${tr(['Менің серігім', 'Мой спутник', 'My companion'])}</h2>${avatarHtml(doneN, av?.xp || 0)}</section>
  </div>
  ${loginCode()}<p><button class="btn ghost" id="out">${t('sign_out')}</button></p>`;
  const cc = $('#cc');
  if (cc) cc.onsubmit = async (e) => {
    e.preventDefault();
    const { error } = await sb.rpc('choose_counselor', { p_nickname: e.target.nick.value.replace('@', '').trim() });
    if (error) return toast(t('not_found'), true);
    await loadMe(); route();
  };
  $('#rc').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const submit = form.querySelector('button');
    if (submit.disabled) return;
    if (isStudentCode(form.code.value)) { location.hash = '#/code/' + cleanCode(form.code.value); return; }
    submit.disabled = true;
    submit.textContent = tr(['Тексеріліп жатыр…', 'Проверяем код…', 'Checking code…']);
    try {
      const { data: kind, error } = await withDeadline(sb.rpc('redeem_code', { p_code: form.code.value.trim() }), 12000);
      if (!form.isConnected) return;
      if (error) return toast(t('code_bad'), true);
      toast(t('code_ok'));
      if (kind === 'tests' || kind === 'qabilet') location.hash = '#/tests';
      else route();
    } catch (error) {
      if (form.isConnected) fail(error);
    } finally {
      submit.disabled = false;
      submit.textContent = t('activate');
    }
  };
  $('#out').onclick = async () => { await sb.auth.signOut(); };
};

const consultationLabel = () => tr(['Толық кәсіби бағдар есебі', 'Полный отчёт по профориентации', 'Full career guidance report']);

// Which finished tests go into the report. The tests left out last time are remembered on this device;
// the choice itself stays with the page in the history, so going back or changing the language does not ask again.
const leftOutKey = (id) => 'bagyt-report-without-' + id;
const leftOut = (id) => { try { return JSON.parse(preferences.getItem(leftOutKey(id))) || []; } catch { return []; } };
const pickedTests = (id) => (history.state?.report?.id === id ? history.state.report.keys : null);
const keepPicked = (id, keys) => history.replaceState({ ...history.state, report: keys && { id, keys } }, '');

function chooseTests(tests, id, onReady) {
  const without = leftOut(id), all = tests.every((x) => without.includes(x.key));
  app().insertAdjacentHTML('beforeend', `<form class="surface pad report-tests"><fieldset><legend>${tr(['Есепке қай тесттер кірсін?', 'Какие тесты включить в отчёт?', 'Which tests go into the report?'])}</legend>
    <p class="muted">${tr(['Портрет те, мамандықтар да тек белгіленген тесттер бойынша шығады. Белгіленбеген тесттің нәтижесі өшпейді, өз орнында сақталады.', 'Портрет и профессии будут построены только по отмеченным тестам. Результаты остальных тестов не удалятся.', 'The portrait and the professions will rest only on the tests you tick. The results of the others are kept.'])}</p>
    ${tests.map((x) => `<label><input type="checkbox" name="t" value="${x.key}" ${all || !without.includes(x.key) ? 'checked' : ''}><span>${testName(x)}</span></label>`).join('')}</fieldset>
    <button class="btn primary"></button></form>`);
  const form = $('.report-tests'), button = form.querySelector('button'), picked = () => [...form.querySelectorAll('input:checked')].map((box) => box.value);
  const count = form.onchange = () => {
    const n = picked().length;
    button.disabled = !n;
    button.textContent = n ? tr([`Есепті ашу: ${n} тест`, `Открыть отчёт, тестов: ${n}`, `Open the report, tests: ${n}`]) : tr(['Кемінде бір тест керек', 'Нужен хотя бы один тест', 'Tick at least one test']);
  };
  count();
  form.onsubmit = (e) => {
    e.preventDefault();
    const keys = picked();
    if (!keys.length) return;
    preferences.setItem(leftOutKey(id), JSON.stringify(tests.map((x) => x.key).filter((key) => !keys.includes(key))));
    keepPicked(id, keys);
    button.disabled = true;
    onReady();
  };
}

views.consultation = async (studentId, draw) => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const me = state.me;
  const hash = location.hash;
  const id = studentId || me.id;
  if (id !== me.id && !['admin', 'counselor'].includes(me.role)) { location.hash = '#/tests'; return; }
  const [{ data: owner, error: profileError }, { data: sessions, error }, resources, { fullReport }, { reportHtml, bindReport }, { cardHtml, bindCard }, { data: given }] =
    await withDeadline(Promise.all([
      id === me.id ? { data: me } : sb.from('profiles').select('id,first_name,last_initial,counselor_id,counselor_confirmed').eq('id', id).maybeSingle(),
      sb.from('test_sessions').select('test_key,status,result,answers,completed_at').eq('user_id', id).eq('status', 'completed').order('completed_at', { ascending: false }),
      loadTestResources(),
      import('./insight/report.js?v=198'), import('./insight/blocks.js?v=190'), import('./insight/share-card.js?v=89'),
      sb.from('promo_codes').select('allowed_tests').eq('assigned_to', id).eq('kind', 'tests'),
    ]), 20000);
  if (location.hash !== hash || state.me?.id !== me.id) return;
  if (profileError || error) throw profileError || error;
  if (!owner || (id !== me.id && me.role !== 'admin' && (owner.counselor_id !== me.id || !owner.counselor_confirmed))) {
    app().textContent = t('not_found');
    return;
  }
  // From the random draw the way back leads to the draw: the student's own page shows the phone number.
  const back = id === me.id ? '#/tests' : draw === 'codes' ? (me.role === 'admin' ? '#/admin/counselor/' + encodeURIComponent(owner.counselor_id || id) : '#/counselor/codes')
    : me.role === 'admin' && draw ? (draw === 'person' ? '#/admin/person' : '#/admin/draw/' + encodeURIComponent(draw)) : '#/counselor/student/' + encodeURIComponent(id);
  const download = `<button type="button" class="btn primary consultation-pdf">${tr(['Толық есепті PDF жүктеп алу', 'Скачать полный отчёт в PDF', 'Download the full report PDF'])}</button>`;
  const finished = [...MAIN_TESTS, ...TESTS.filter((x) => !MAIN_TESTS.includes(x))].filter((x) => sessions?.some((s) => s.test_key === x.key));
  const keys = finished.length > 1 ? pickedTests(id)?.filter((key) => finished.some((x) => x.key === key)) : finished.map((x) => x.key);
  const again = () => views.consultation(studentId, draw).then(() => { if (location.hash === hash) scrollTo(0, 0); }).catch(fail);
  if (finished.length > 1 && !keys?.length) {
    app().innerHTML = `<p><a class="link" href="${back}">← ${t('back')}</a></p><div class="page-head"><h1>${consultationLabel()}</h1><span class="badge">${displayName(owner)}</span></div>`;
    chooseTests(finished, id, again);
    return;
  }
  // A test left out on purpose is not one that is still to be taken, so the report does not ask for it.
  const omitted = finished.filter((x) => !keys.includes(x.key)).map((x) => x.key);
  const opened = given?.length && given.every((c) => c.allowed_tests) ? given.flatMap((c) => c.allowed_tests) : MAIN_TESTS.map((x) => x.key);
  const report = await fullReport((sessions || []).filter((s) => keys.includes(s.test_key)), resources, owner, opened.filter((key) => !omitted.includes(key)));
  if (location.hash !== hash || state.me?.id !== me.id) return;
  const chosen = finished.length > 1 ? `<div class="report-chosen"><p>${tr(['Есепке кірген тесттер', 'Тесты в отчёте', 'Tests in this report'])}: <b>${finished.filter((x) => keys.includes(x.key)).map(testName).join(', ')}</b></p>
    <button type="button" class="btn small" id="report-tests">${tr(['Тесттерді өзгерту', 'Изменить тесты', 'Change the tests'])}</button></div>` : '';
  app().innerHTML = `<div class="consultation"><p><a class="link" href="${back}">← ${t('back')}</a></p>
    <div class="page-head"><h1>${report.title}</h1><span class="badge">${displayName(owner)}</span></div>${chosen}
    ${report.card ? cardHtml() : ''}${report.hasResults ? `<p>${download}</p>` : ''}${reportHtml(report)}${report.hasResults ? `<p>${download}</p>` : ''}</div>`;
  bindReport(app());
  if (report.card) bindCard(app(), report.card);
  if (chosen) $('#report-tests').onclick = () => { keepPicked(id, null); again(); };
  app().querySelectorAll('.consultation-pdf').forEach(button =>
    bindPdf(button, report, owner, { date: fmtDate(new Date()), filename: 'BAGYT-report.pdf' }));
};

// ---------- tests hub
views.tests = async () => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const { id, role } = state.me;
  const hash = location.hash;
  const [{ data: sessions }, access] = await withDeadline(Promise.all([
    sb.from('test_sessions').select('test_key,status,progress').eq('user_id', id), myAccess()]), 12000);
  if (location.hash !== hash || state.me?.id !== id) return;
  const st = (k) => (sessions || []).find((s) => s.test_key === k && s.status !== 'reset');
  const anketaDone = st('anketa')?.status === 'completed' || role !== 'student';
  const renderTest = (x) => {
    const s = st(x.key);
    let tag, cls = '';
    if (s?.status === 'completed') { tag = '✓ ' + t('done'); cls = 'done'; }
    else if (x.key !== 'anketa' && !anketaDone) { tag = t('locked_anketa'); cls = 'locked'; }
    else if (s) tag = t('in_progress') + ` · ${s.progress}%`;
    else tag = t('start_test') + ' →';
    const href = cls !== 'locked' ? `#/test/${x.key}` : '';
    const tag2 = href ? 'a' : 'article';
    return `<${tag2} ${href ? `href="${href}"` : ''} class="test-card ${cls} t-${x.key} ${href ? 'go' : ''}">${storyImage(coverOf(x.key), 'test-cover')}<h3>${testName(x)}</h3><p>${tr(x.lead)}</p><small>${testQuestionCount(x)} ${t('questions')}</small><em>${tag}</em></${tag2}>`;
  };
  const tests = visibleTests(role, access);
  const ownCode = access.find((c) => c.sign_in)?.code, guest = isGuest(role, access), polite = guest && audienceOf(state.me) === 'adult', alone = guest && tests.length === 1 && tests[0].key === 'qabilet';
  const path = testPath(role, access, (sessions || []).filter((s) => s.status === 'completed').map((s) => s.test_key));
  const primary = tests.filter(test => MAIN_TESTS.includes(test));
  const extra = tests.filter(test => !MAIN_TESTS.includes(test));
  app().innerHTML = `<div class="page-head"><h1>${t('tests_title')}</h1></div>
    ${ownCode ? `<section class="surface pad own-code"><p>${polite ? tr(['Сіздің промокодыңыз', 'Ваш промокод', 'Your code']) : tr(['Сенің промокодың', 'Твой промокод', 'Your code'])}: <b>${esc(ownCode)}</b> <button type="button" class="btn small" id="own-copy">${t('copy')}</button></p>
      <p class="muted">${polite ? tr(['Жазып алыңыз не скриншот жасаңыз. Бет жабылып қалса не басқа телефоннан кірсеңіз, осы кодпен жалғастырасыз.', 'Запишите его или сделайте скриншот. С ним вы продолжите, если страница закроется или сменится телефон.', 'Write it down or take a screenshot. You can continue with it on any device.']) : tr(['Жазып ал не скриншот жаса. Бет жабылып қалса не басқа телефоннан кірсең, осы кодпен жалғастырасың. Ешкімге берме.', 'Запиши его или сделай скриншот. С ним продолжишь, если страница закроется или сменится телефон. Никому не давай.', 'Write it down or take a screenshot. You can continue with it on any device. Do not share it.'])}</p></section>` : ''}
    ${role === 'student' || (guest && !alone) ? nextStep(path) : ''}
    <p class="muted">${guest ? tr(polite ? ['Тестті ашу үшін төмендегі суретті басыңыз. Жауаптарыңыз сақталып отырады.', 'Нажмите на карточку ниже, чтобы открыть тест. Ответы сохраняются.', 'Press the card below to open the test. Your answers are saved.'] : ['Тестті ашу үшін төмендегі суретті бас. Жауаптарың сақталып отырады.', 'Нажми на карточку ниже, чтобы открыть тест. Ответы сохраняются.', 'Press the card below to open the test. Your answers are saved.']) : tests.length === 1 ? tr([
      'Әзірге анкетаны толтыра бер. Қалған тесттерді профориентологың ашады.',
      'Анкета доступна. Остальные тесты появятся после выдачи доступа.',
      'The questionnaire is available. Other tests appear when access is granted.'
    ]) : t('tests_lead')}</p>
    <div class="test-grid">${(role === 'admin' ? primary : tests).map(renderTest).join('')}</div>
    ${role === 'admin' && extra.length ? `<details class="surface pad" style="margin-top:20px">
      <summary>${tr(['Қосымша тесттер', 'Дополнительные тесты', 'Additional tests'])}</summary>
      <div class="test-grid" style="margin-top:16px">${extra.map(renderTest).join('')}</div></details>` : ''}
    ${alone ? '' : `<section class="surface pad" style="margin-top:20px"><h2>${consultationLabel()}</h2>
      <a class="btn primary" href="#/consultation">${tr(['Есепті ашу', 'Открыть отчёт', 'Open report'])}</a></section>`}`;
  if (ownCode) $('#own-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(ownCode); toast(t('copied')); } catch { toast(ownCode); }
  };
};

// ---------- one test (game runner)
// A Supabase query is only sent once it is awaited (or .then is called).
async function autosave(sid, answers, progress) {
  try {
    const { error } = await withDeadline(sb.rpc('save_test', { p_session: sid, p_answers: answers, p_progress: progress }), 15000);
    if (!error) return true;
    console.warn('Autosave failed', error);
  } catch (error) { console.warn('Autosave failed', error); }
  return false;
}

// Every answer is kept on the device at once; the database gets them in portions,
// so a thousand students answering together do not send a thousand requests a second.
const SAVE_EVERY = 15000;
const draftKey = (sid) => 'bagyt-draft-' + sid;
function answerSaver(sid, every = SAVE_EVERY) {
  let timer, latest;
  // What could not be sent stays in line and is sent again, also when the connection comes back.
  const send = async () => {
    clearTimeout(timer);
    timer = undefined;
    if (!latest) return;
    const sending = latest;
    latest = undefined;
    if (!await autosave(sid, ...sending) && !finished) { latest ??= sending; timer ??= setTimeout(send, SAVE_EVERY); }
  };
  let finished = false;
  const onHide = () => { if (document.visibilityState === 'hidden') send(); };
  const stop = () => { finished = true; clearTimeout(timer); timer = latest = undefined; document.removeEventListener('visibilitychange', onHide); removeEventListener('online', send); };
  document.addEventListener('visibilitychange', onHide);
  addEventListener('online', send);
  return {
    save(answers, progress) {
      preferences.setItem(draftKey(sid), JSON.stringify(answers));
      latest = [answers, progress];
      timer ??= setTimeout(send, every * (0.8 + Math.random() * 0.4));
    },
    // Leaving the test page: send what is waiting, then stop listening.
    leave() { send(); stop(); },
    stop,
    done() { stop(); preferences.removeItem(draftKey(sid)); },
  };
}
function withDraft(sid, stored) {
  try {
    const draft = JSON.parse(preferences.getItem(draftKey(sid)));
    if (draft && Object.keys(draft).length >= Object.keys(stored).length) return draft;
  } catch { /* A damaged draft is ignored; the stored answers are used. */ }
  return stored;
}
// The quest is disposed when the student opens another page, which also hands over the unsent answers.
function savingQuest(quest, saver) {
  return { ...quest, dispose() { saver.leave(); quest.dispose?.(); } };
}

// Resolves once the finished test is stored; keeps the answers and offers a retry when the connection fails.
async function finishTest(sid, answers, result, xp) {
  for (;;) {
    try {
      const { error } = await withDeadline(sb.rpc('save_test', { p_session: sid, p_answers: answers, p_progress: 100, p_finish: true, p_result: result, p_xp: xp }), 15000);
      if (!error) return;
      console.warn(error);
    } catch (error) { console.warn(error); }
    const waiting = app().innerHTML;
    await new Promise((retry) => {
      app().innerHTML = `<section class="surface pad"><h2>${tr(['Нәтиже әлі сақталмады', 'Результат ещё не сохранён', 'Your result is not saved yet'])}</h2>
        <p>${tr(['Жауаптарың жоғалған жоқ, осы бетте тұр. Интернетіңді тексеріп, батырманы қайта бас. Бетті жаппа.', 'Твои ответы остались на этой странице. Проверь интернет и сохрани ещё раз. Не закрывай страницу.', 'Your answers are still on this page. Check your connection and save again. Keep this page open.'])}</p>
        <button type="button" class="btn primary" id="retry-save">${tr(['Қайта сақтау', 'Сохранить ещё раз', 'Save again'])}</button></section>`;
      $('#retry-save').onclick = retry;
    });
    app().innerHTML = waiting;
  }
}

views.test = async (key) => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const { id, role } = state.me;
  const hash = location.hash;
  const current = () => location.hash === hash && state.me?.id === id;
  if (!TESTS.some(test => test.key === key)) { location.hash = '#/tests'; return; }
  const access = (key === 'anketa' && !signedInByCode()) || role === 'admin' ? [] : await withDeadline(myAccess(), 12000);
  if (!current()) return;
  if (!canOpenTest(role, access, key)) {
    toast(key === 'qabilet' ? t('qabilet_no_code') : t('locked_code'), true);
    location.hash = '#/tests';
    return;
  }
  const [{ data: done }, resources] = await withDeadline(Promise.all([
    sb.from('test_sessions').select('*').eq('user_id', id).eq('test_key', key).eq('status', 'completed').order('completed_at', { ascending: false }).limit(1),
    loadTestResources(),
  ]), 20000);
  const def = resources.DEFS[key];
  if (!current()) return;
  if (done?.length) return showResult(def, done[0]);
  const { data: sid, error } = await withDeadline(sb.rpc('start_test', { p_test: key }), 12000);
  if (!current()) return;
  if (error) { toast(error.message.includes('ANKETA_FIRST') ? t('locked_anketa') : error.message.includes('NO_ACCESS') ? t('locked_code') : error.message, true); location.hash = '#/tests'; return; }
  const { data: sess, error: readError } = await withDeadline(sb.from('test_sessions').select('answers').eq('id', sid).maybeSingle(), 12000);
  if (!current()) return;
  if (readError) return fail(readError);
  const answers = withDraft(sid, sess?.answers || {});
  const form = key === 'qabilet' ? testResources.qabiletForSession(audienceOf(state.me), answers) : def;
  // People who came by a code of their own, not by a group link, are few enough to be saved more often.
  const own = access.find((code) => code.sign_in && !code.link)?.code;
  const saver = answerSaver(sid, own ? 4000 : SAVE_EVERY);
  state.quest = savingQuest(testResources.runQuest(app(), form, {
    answers,
    onSave: saver.save,
    onFinish: async (answers, xp) => {
      saver.stop();
      const result = form.score ? form.score(answers) : { answered: Object.values(answers).filter((v) => v !== null).length };
      await finishTest(sid, answers, result, xp);
      saver.done();
      if (!current()) return;
      const { data: fin } = await sb.from('test_sessions').select('*').eq('id', sid).maybeSingle();
      const { data: finished } = await sb.from('test_sessions').select('test_key').eq('user_id', state.me.id).eq('status', 'completed');
      const count = finished?.length;
      if (!current()) return;
      state.quest = null;
      document.querySelector('.qc-mine')?.remove();
      if (key === 'qabilet') {
        // A few words about the test itself. Whatever goes wrong here, the result opens.
        try {
          const { ASK, askFeedback } = await withDeadline(import('./aleuet-feedback.js?v=176'), 5000);
          if (ASK && current()) await askFeedback(app(), sid, { sb, preferences, me: id, young: result.form === 'student' });
        } catch (error) { console.warn(error); }
        if (!current()) return;
      }
      showResult(def, fin, finished && access.length ? testPath(role, access, finished.map((row) => row.test_key)) : null);
      journey(Math.max(0, (count || 1) - 1), count || 1, xp, tr([def.title.kk, def.title.ru, def.title.en]), key);
    },
  }), saver);
  if (own) app().insertAdjacentHTML('afterend', `<p class="qc-mine">${tr(['Жауаптар өзі сақталып тұрады. Басқа телефоннан жалғастыру коды', 'Ответы сохраняются сами. Код, чтобы продолжить на другом телефоне', 'Answers are saved as you go. The code to continue on another phone'])}: <b>${esc(own)}</b></p>`);
  // The name has just been written on the page of the link, so the questions come straight away.
  if (goTo === hash) { goTo = undefined; if (!Object.keys(answers).length) $('#qs')?.click(); }
};

function answerText(def, qid, v) {
  const q = def.levels.flatMap((l) => l.q).find((x) => x.id === qid);
  if (!q || v === null || v === undefined) return '—';
  const lab = (val) => { const o = (q.options || []).find((x) => String(x.v) === String(val)); return o ? tr([o.label.kk, o.label.ru, o.label.en]) : val; };
  if (Array.isArray(v)) return v.map((x, i) => (q.type === 'rank' ? `${i + 1}. ` : '') + lab(x)).join(q.type === 'rank' ? '  ' : ', ');
  if (q.type === 'scale') return `${v} / ${q.max}`;
  if (q.options) return lab(v);
  return v;
}

function answersTable(def, answers) {
  return def.levels.map((lv) => `<h3 class="group-h">${lv.icon} ${tr([lv.title.kk, lv.title.ru, lv.title.en])}</h3><dl class="ans">${lv.q.map((q) =>
    `<dt>${esc(tr([q.text.kk, q.text.ru, q.text.en]))}</dt><dd>${esc(answerText(def, q.id, answers?.[q.id]))}</dd>`).join('')}</dl>`).join('');
}

const PDF_LABEL = ['PDF жүктеп алу', 'Скачать PDF', 'Download PDF'];
/** After a result: the road so far and one clear button to the next test, or to the combined analysis at the end. */
function nextStep(path) {
  const next = path.find((stop) => !stop.done), left = path.filter((stop) => !stop.done).length;
  if (!next && path.length === 1 && path[0].test.key !== 'anketa') return '';
  const you = state.me?.role === 'adult' && audienceOf(state.me) === 'adult';  // a grown-up guest is addressed politely
  const only = path.length === 1 && state.me?.role !== 'adult', first = next && !path.some((stop) => stop.done);
  const [title, href, label] = first ? [tr([you ? `Алғашқы тест: ${testName(next.test)}` : `Анкетадан баста`, `${you ? 'Начните' : 'Начни'} с теста «${testName(next.test)}»`, `Start with: ${testName(next.test)}`]), `#/test/${next.test.key}`, tr(['Бастау', 'Начать', 'Start'])]
    : next ? [tr([`Келесі тест: ${testName(next.test)}`, `Следующий тест: ${testName(next.test)}`, `Next test: ${testName(next.test)}`]), `#/test/${next.test.key}`,
    tr(['Келесі тестке өту', 'Перейти к следующему тесту', 'Go to the next test'])]
    : only ? [tr(['Анкета дайын', 'Анкета готова', 'The questionnaire is done']), '#/cabinet', tr(['Промокодты енгізу', 'Ввести промокод', 'Enter a promo code'])]
    : [tr([you ? 'Бәрін бітірдіңіз! Толық профиліңіз дайын' : 'Бәрін бітірдің! Ортақ талдауың дайын', 'Всё пройдено! Общий анализ готов', 'All done! Your combined analysis is ready']), '#/consultation', tr(['Ортақ талдауды ашу', 'Открыть общий анализ', 'Open the combined analysis'])];
  const lead = next ? tr([`${testQuestionCount(next.test)} сұрақ. Барлығы ${left} тест қалды, соңында ортақ талдау ашылады.`, `Вопросов: ${testQuestionCount(next.test)}. Осталось тестов: ${left}, в конце откроется общий анализ.`, `${testQuestionCount(next.test)} questions. Tests left: ${left}, then the combined analysis opens.`])
    : only ? tr(['Қалған тесттер промокодпен ашылады.', 'Остальные тесты откроются по промокоду.', 'The other tests open with a promo code.'])
    : tr([you ? 'Онда портретіңіз, сізге жақын бағыттар мен мамандықтар бар.' : 'Онда сенің портретің, саған жақын бағыттар мен мамандықтар бар.', you ? 'Там ваш портрет, близкие направления и профессии.' : 'Там твой портрет, близкие направления и профессии.', 'It has your portrait, directions and careers.']);
  return `<section class="next-step"><ol>${path.map((stop, index) => `<li class="${stop.done ? 'done' : stop === next ? 'now' : ''}"><i>${stop.done ? '✓' : index + 1}</i><span>${testName(stop.test)}</span></li>`).join('')}</ol>
    <h2>${title}</h2><p>${lead}</p><a class="btn primary" href="${href}">${label} →</a></section>`;
}
/** null when the account does not answer: the result itself is still shown. */
async function loadPath(key) {
  try {
    const [{ data }, access] = await withDeadline(Promise.all([
      sb.from('test_sessions').select('test_key').eq('user_id', state.me.id).eq('status', 'completed'), myAccess()]), 8000);
    return testPath(state.me.role, access, [key, ...(data || []).map((row) => row.test_key)]);
  } catch (error) { console.warn(error); return null; }
}

const resultActions = (key, alone) => `<div class="result-actions">
  <button type="button" class="btn primary" id="dl">${tr(PDF_LABEL)}</button>
  ${alone ? '' : `<a class="btn ghost" href="#/consultation">${consultationLabel()}</a>`}
  <a class="btn ghost" href="#/tests">${t('nav_tests')}</a>
  ${state.me?.role === 'admin' ? `<button class="btn ghost" id="retake" data-k="${key}">${tr(['Қайта тапсыру (әкімші сынағы)', 'Пройти заново (тест админа)', 'Retake (admin test)'])}</button>` : ''}</div>`;
// The button stays disabled while the file is being made.
function bindPdf(button, report, owner, options) {
  if (button) button.onclick = async () => {
    if (button.disabled) return;
    button.disabled = true;
    const label = button.textContent;
    button.textContent = tr(['PDF дайындалып жатыр…', 'PDF готовится…', 'Preparing PDF…']);
    try {
      const { saveReportPdf } = await import('./report-pdf.js?v=190');
      const student = [owner.first_name || '—', owner.last_initial ? owner.last_initial + '.' : ''].filter(Boolean).join(' ');
      await saveReportPdf(report, { student, ...options });
    } catch (error) { fail(error); }
    finally { button.disabled = false; button.textContent = label; }
  };
}
function bindRetake() {
  const b = $('#retake'); if (!b) return;
  b.onclick = async () => {
    const def = b.dataset.k === 'qabilet' ? testResources.qabiletForSession(audienceOf(state.me)) : testResources.DEFS[b.dataset.k];
    const { data: sid, error } = await sb.rpc('start_test', { p_test: b.dataset.k });
    if (error) return fail(error);
    const saver = answerSaver(sid);
    state.quest = savingQuest(testResources.runQuest(app(), def, { answers: {}, onSave: saver.save,
      onFinish: async (answers, xp) => { saver.stop(); const result = def.score ? def.score(answers) : {}; await finishTest(sid, answers, result, xp); saver.done(); route(); } }), saver);
  };
}

/** `known` is the road of tests when the caller has it already, which saves two requests. */
async function showResult(def, sess, known) {
  const hash = location.hash, owner = state.me;
  const [{ testReport }, { sectionHtml, bindReport }, { comboBox, bindCombos }] = await withDeadline(Promise.all([import('./insight/report.js?v=198'), import('./insight/blocks.js?v=190'), import('./insight/combo-box.js?v=190')]), 20000);
  const [report, path] = await Promise.all([testReport(def.key, sess, testResources, owner), known || loadPath(def.key)]);
  const alone = path?.length === 1 && def.key === 'qabilet';  // nothing follows a ÄLEUET code
  const step = path && !alone ? nextStep(path) : '';
  if (location.hash !== hash || state.me?.id !== owner.id) return;
  app().innerHTML = `<div class="consultation">${step}
    ${report ? (report.page || report.sections).map(sectionHtml).join('') + comboBox(report.combos) : `<section class="surface pad"><h1>${testName(TESTS.find(test => test.key === def.key))}</h1><p>${t('done')}</p>${answersTable(def, sess.answers)}</section>`}
    ${step}${resultActions(def.key, alone)}</div>`;
  bindReport(app()); bindRetake();
  const button = $('#dl');
  bindCombos(app());
  if (report?.combos) bindPdf($('#combo-pdf'), report.combos, owner, { date: fmtDate(sess.completed_at), filename: 'BAGYT-ALEUET-kombinaciya.pdf', cover: false });
  if (report) bindPdf(button, report, owner, { date: fmtDate(sess.completed_at), filename: `BAGYT-${def.key === 'qabilet' ? 'ALEUET' : def.key}.pdf`, cover: false });
  else button.remove();
}

// ---------- public education catalogues
// Professions with a playable world in public/sim (its address is sim/#b091).
const SIM_WORLDS = ['B038', 'B044', 'B045', 'B046', 'B047', 'B048', 'B052', 'B067', 'B074', 'B075', 'B091', 'B093', 'B095', 'B141', 'B145', 'B011', 'B057', 'B058', 'B157', 'B158', 'B016', 'B037', 'B043', 'B017', 'B049', 'B096', 'B008', 'B014', 'B015', 'B032', 'B034', 'B134', 'B018', 'B036', 'B040', 'B140', 'B035', 'B039', 'B135', 'B234', 'B001', 'B041', 'B051', 'B079', 'B090', 'B020', 'B019', 'B002', 'B003', 'BM086', 'BM087', 'BM088', 'B084', 'B085', 'B083', 'B072', 'B050', 'B053', 'BM089', 'B060', 'B068', 'B077', 'B078', 'B080', 'B089', 'B012', 'B013', 'B009', 'B010', 'B054', 'B055', 'B056', 'B059', 'B061', 'B062', 'B063', 'B064', 'B065', 'B066', 'B069', 'B070', 'B071', 'B076', 'B081', 'B082', 'B094', 'B097', 'B120', 'B126', 'B161', 'B162', 'B165', 'B166', 'B167', 'B171', 'B172', 'B173', 'B175', 'B176', 'B183', 'B265', 'B004', 'B005', 'B006', 'B007', 'B021', 'B022', 'B023', 'B024', 'B025', 'B026', 'B027'];
views.specialties = async (mode, next, detail) => {
  const hash = location.hash;
  if (/^BM?\d{3}$/.test(mode || '')) {
    const { specGroups, specPage } = await import('./spec/view.js?v=89');
    if (hash !== location.hash) return;
    if (specGroups().some(group => group.code === mode)) {
      const lang = getLang();
      const [profiles, response, maxima, counts] = await Promise.all([
        lang === 'en' ? null : withDeadline(fetch(`./js/spec/profiles/${mode}.json?v=77`).then(response =>
          response.ok ? response.json() : null), 6000).catch(() => null),
        withDeadline(fetch(`./js/spec/eduser/${mode}.json?v=75`).then(response =>
          response.ok ? response.json() : null), 2500).catch(() => null),
        withDeadline(fetch('./js/spec/quota-maxima.json?v=61').then(response =>
          response.ok ? response.json() : {}), 2500).catch(() => ({})),
        withDeadline(fetch('./js/spec/grant-counts.json?v=67').then(response =>
          response.ok ? response.json() : {}), 2500).catch(() => ({})),
      ]);
      if (hash !== location.hash) return;
      specPage(app(), mode, response, profiles?.[lang], maxima[mode], counts[mode]);
      if (SIM_WORLDS.includes(mode)) app().querySelector('.sp-hero2')?.insertAdjacentHTML('afterend', `<a class="sim-go" href="sim/#${mode.toLowerCase()}">
        <span><b>${tr(['Осы мамандықта бір күн істеп көр', 'Проживи один день в этой профессии', 'Try a day in this career'])}</b>
        <small>${tr(['3D ойын: маманның жұмыс орнына барып, тапсырмасын өзің орында', '3D-игра на казахском: приди на рабочее место и выполни задания сам', 'A 3D game in Kazakh: go to the workplace and do the tasks yourself'])}</small></span>
        <span class="btn">${tr(['Ойнау', 'Играть', 'Play'])}</span></a>`);
      if (!countsDays()) return;
      const { id } = state.me, goal = await loadGoal(sb, id), hero = app().querySelector('.sp-hero2');
      if (hash !== location.hash || !hero?.isConnected) return;
      goalBar(hero, mode, goal, (change, chosen) => {
        saveGoal(sb, id, change);
        if (chosen) { toast(tr(['Таңдауың жол картасына түсті', 'Выбор добавлен на карту пути', 'Your choice is on the road map'])); location.hash = '#/road'; }
      });
      return;
    }
  }
  const { careerCatalog } = await import('./career-catalog60.js?v=89');
  const byInterest = mode === 'riasec';
  let result;
  if (byInterest && sb && state.me) {
    try {
      const { data } = await withDeadline(sb.from('test_sessions').select('result')
        .eq('user_id', state.me.id).eq('test_key', 'riasec').eq('status', 'completed')
        .order('completed_at', { ascending: false }).limit(1).maybeSingle(), 3500);
      result = data?.result;
    } catch { /* The subject filters still work if results are unavailable. */ }
  }
  if (hash === location.hash) careerCatalog(app(), result, byInterest, byInterest ? next : mode, byInterest ? detail : next);
};
views.universities = async (id, group) => {
  const hash = location.hash;
  const { showUniversities } = await import('./university-directory.js?v=89');
  if (hash === location.hash) await showUniversities(app(), id, group);
};
views.abroad = async () => {
  const hash = location.hash;
  const { showAbroad } = await import('./abroad.js?v=89');
  if (hash === location.hash) showAbroad(app());
};
views.applicant = async () => {
  const hash = location.hash;
  const { showApplicant } = await import('./applicant.js?v=89');
  if (hash === location.hash) showApplicant(app());
};
views.grants = async () => {
  const hash = location.hash;
  const { showGrants } = await import('./grants.js?v=89');
  if (hash === location.hash) showGrants(app());
};

// ---------- chat
views.chat = async (peerId) => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const me = state.me;
  const hash = location.hash;
  let peers = [];
  if (me.role === 'student' || me.role === 'adult') {
    if (!me.counselor_confirmed) { app().innerHTML = `<section class="surface pad"><p>${t('chat_locked')}</p></section>`; return; }
    const { data } = await sb.from('profiles').select('id,first_name,last_initial,nickname,role').eq('id', me.counselor_id);
    peers = data || [];
  } else if (me.role === 'counselor') {
    const { data } = await sb.from('profiles').select('id,first_name,last_initial,nickname,role,counselor_confirmed')
      .or(`counselor_id.eq.${me.id},role.eq.admin`);
    peers = (data || []).filter((p) => p.role === 'admin' || p.counselor_confirmed);
  } else if (me.role === 'admin') {
    const { data } = await sb.from('profiles').select('id,first_name,last_initial,nickname,role,counselor_id,counselor_confirmed')
      .or(`role.eq.counselor,counselor_id.eq.${me.id}`);
    peers = (data || []).filter((p) => p.role === 'counselor' || p.counselor_confirmed);
  }
  if (hash !== location.hash) return;
  const peer = peers.find((p) => p.id === peerId) || (peers.length === 1 ? peers[0] : null);
  app().innerHTML = `
  <div class="page-head"><h1>${t('chat_title')}</h1></div>
  <div class="chat">
    <aside class="surface chat-list">${peers.length ? peers.map((p) => `<a href="#/chat/${p.id}" class="${peer?.id === p.id ? 'active' : ''}">${displayName(p)}<small>${p.role === 'admin' ? t('role_name_admin') : p.role === 'counselor' ? '@' + esc(p.nickname || '') : ''}</small></a>`).join('') : `<p class="muted pad">${t('nothing_yet')}</p>`}</aside>
    <section class="surface chat-box">${peer ? `<div class="msgs" id="msgs"></div>
      <form id="mf" class="chat-form"><input name="m" maxlength="4000" placeholder="${t('chat_ph')}" autocomplete="off" required><button class="btn primary">${t('send')}</button></form>` : ''}</section>
  </div>`;
  if (!peer) return;
  const load = async () => {
    const { data } = await sb.from('messages').select('*')
      .or(`and(sender_id.eq.${me.id},receiver_id.eq.${peer.id}),and(sender_id.eq.${peer.id},receiver_id.eq.${me.id})`)
      .order('created_at', { ascending: false }).limit(300);
    const box = $('#msgs'); if (!box || !data || hash !== location.hash) return;
    data.reverse();
    const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
    box.innerHTML = (data || []).map((m) => `<div class="msg ${m.sender_id === me.id ? 'mine' : ''}"><p>${esc(m.body)}</p><time>${new Date(m.created_at).toLocaleString(getLang() === 'en' ? 'en-GB' : 'ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</time></div>`).join('');
    if (atBottom) box.scrollTop = box.scrollHeight;
    const unread = (data || []).filter((m) => m.receiver_id === me.id && !m.read_at).map((m) => m.id);
    if (unread.length) sb.from('messages').update({ read_at: new Date().toISOString() }).in('id', unread).then(() => {});
  };
  await load();
  if (hash !== location.hash) return;
  $('#msgs').scrollTop = 1e9;
  state.chatTimer = setInterval(load, 4000);
  $('#mf').onsubmit = async (e) => {
    e.preventDefault();
    const body = e.target.m.value.trim(); if (!body) return;
    const { error } = await sb.from('messages').insert({ sender_id: me.id, receiver_id: peer.id, body });
    if (error) return fail(error);
    e.target.m.value = ''; await load(); $('#msgs').scrollTop = 1e9;
  };
};

// ---------- counselor cabinet
const DAYS = [7, 14, 30, 90, 365];
// A counsellor who came by an invitation signs in on another device with this code.
const loginCode = () => (signedInByCode() && state.me?.role === 'counselor' ? `<section class="surface pad own-code"><p>${tr(['Сіздің кіру кодыңыз', 'Ваш код для входа', 'Your sign-in code'])}: <b>${esc(state.session.user.email.split('@')[0].toUpperCase().replace(/^(.{4})/, '$1-'))}</b></p>
  <p class="muted">${tr(['Жазып алыңыз не скриншот жасаңыз, ешкімге бермеңіз. Басқа құрылғыда сайттың «Кіру» бетіне осы кодты жазасыз.', 'Запишите его или сделайте скриншот и никому не передавайте. На другом устройстве введите его на странице входа.', 'Write it down or take a screenshot and keep it to yourself. On another device, type it on the sign-in page.'])}</p></section>` : '');
views.counselor = async (sub, id) => {
  const me = state.me;
  if (!me || (me.role !== 'counselor' && me.role !== 'admin')) { location.hash = '#/'; return; }
  if (sub === 'student') return counselorStudent(id);
  if (sub === 'qabilet') return qabiletResult(id, true);
  const hash = location.hash;
  const tab = sub || 'codes';
  const tabs = [['codes', tr(['Оқушыны шақыру', 'Пригласить', 'Invite'])], ['students', tr(['Оқушыларым', 'Мои ученики', 'My students'])], ['tasks', tr(['Тапсырмалар', 'Задания', 'Tasks'])], ['diary', t('c_diary')]];
  const head = `<div class="page-head"><h1>${t('nav_counselor')}</h1></div>
    <nav class="tabs">${tabs.map(([k, l]) => `<a href="#/counselor/${k}" class="${k === tab ? 'active' : ''}">${l}</a>`).join('')}</nav>`;

  if (tab === 'students') {
    const [{ data: studs }, { data: groups }, codes] = await Promise.all([
      sb.from('profiles').select('*').eq('counselor_id', me.id).order('created_at', { ascending: false }),
      sb.from('class_groups').select('*').eq('counselor_id', me.id).order('name'),
      allRows(() => sb.rpc('counselor_code_list'))]);
    const codeOf = Object.fromEntries(codes.filter((c) => c.person).map((c) => [c.person, c]));
    const ids = (studs || []).filter((s) => s.counselor_confirmed).map((s) => s.id);
    const sess = (await Promise.all(Array.from({ length: Math.ceil(ids.length / 100) }, (_, i) =>
      allRows(() => sb.from('test_sessions').select('user_id,test_key,status').in('user_id', ids.slice(i * 100, i * 100 + 100)).order('id'))))).flat();
    if (hash !== location.hash) return;
    // Those who came by a code have the tests of that code, the others the main ones.
    const testsOf = (uid) => codeOf[uid]?.tests || MAIN_TESTS.map((test) => test.key);
    const doneCount = (uid) => testsOf(uid).filter((key) => (sess || []).some((s) => s.user_id === uid && s.test_key === key && s.status === 'completed')).length;
    const resultOf = (uid) => (testsOf(uid).join() === 'qabilet' ? '#/counselor/qabilet/' : '#/consultation/') + uid;
    const fullName = (s) => [s.first_name, s.last_name].filter(Boolean).map(esc).join(' ');
    const pending = (studs || []).filter((s) => !s.counselor_confirmed);
    const confirmed = (studs || []).filter((s) => s.counselor_confirmed);
    const byGroup = {};
    confirmed.forEach((s) => { (byGroup[s.class_group_id || ''] ||= []).push(s); });
    app().innerHTML = head + `
    ${pending.length ? `<section class="surface pad"><h2>${t('c_pending')} · ${pending.length}</h2><ul class="list">${pending.map((s) => `
      <li><span>${displayName(s)} <span class="muted">${s.grade ? s.grade + ' · ' : ''}${esc(s.school || '')} · ${esc(s.city || '')}</span></span>
      <span><button class="btn small primary" data-ok="${s.id}">${t('c_confirm')}</button> <button class="btn small ghost" data-no="${s.id}">${t('c_reject')}</button></span></li>`).join('')}</ul></section>` : ''}
    <section class="surface pad"><div class="row between"><h2>${t('c_students')} · ${confirmed.length}</h2>
      <form id="ng" class="inline wrap"><input name="n" placeholder="${t('c_group_name')}" required maxlength="40"><button class="btn small">${t('c_new_group')}</button></form></div>
      ${confirmed.length ? `<input type="search" id="mine" autocomplete="off" placeholder="${tr(['Аты не промокоды бойынша іздеу', 'Поиск по имени или промокоду', 'Search by name or code'])}" aria-label="${tr(['Аты не промокоды бойынша іздеу', 'Поиск по имени или промокоду', 'Search by name or code'])}">` : ''}
      ${confirmed.length ? Object.entries(byGroup).map(([gid, list]) => `
        <div class="group-of"><h3 class="group-h">${esc(groups?.find((g) => g.id === gid)?.name || t('c_no_group'))}</h3>
        <ul class="list">${list.map((s) => `<li class="wrap" data-find="${esc([s.first_name, s.last_name, codeOf[s.id]?.code.replaceAll('-', '')].filter(Boolean).join(' ').toLowerCase())}">
          <span><b>${fullName(s)}</b>${codeOf[s.id] ? ` <span class="qc-code">${codeOf[s.id].code}</span>` : ''}<br><span class="muted">${[ageText(s.age), s.grade && s.grade + tr(['-сынып', ' класс', ' grade']), s.school, `${doneCount(s.id)}/${testsOf(s.id).length} ${tr(['тест бітті', 'тестов пройдено', 'tests done'])}`].filter(Boolean).map(esc).join(' · ')}</span></span>
          <span class="qc-do">${doneCount(s.id) ? `<a class="btn small primary" href="${resultOf(s.id)}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open the result'])}</a>` : ''}<a class="btn small ghost" href="#/counselor/student/${s.id}">${tr(['Толығырақ', 'Подробнее', 'Details'])}</a>
          ${groups?.length ? `<select data-g="${s.id}" aria-label="${t('c_groups')}"><option value="">${t('c_no_group')}</option>${groups.map((g) => `<option value="${g.id}" ${g.id === s.class_group_id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>` : ''}</span></li>`).join('')}
        </ul></div>`).join('') + `<p class="muted" id="none" hidden>${tr(['Ондай оқушы табылмады.', 'Такого ученика нет.', 'No such student.'])}</p>` : `<p class="muted">${tr(['Әзірге оқушы жоқ.', 'Учеников пока нет.', 'No students yet.'])} <a class="link" href="#/counselor/codes">${tr(['Оқушыны шақыру', 'Пригласить', 'Invite students'])} →</a></p>`}
    </section>`;
    if ($('#mine')) $('#mine').oninput = (e) => {
      const words = e.target.value.toLowerCase().replaceAll('-', '').split(/\s+/).filter(Boolean);
      app().querySelectorAll('[data-find]').forEach((row) => (row.hidden = !words.every((word) => row.dataset.find.includes(word))));
      app().querySelectorAll('.group-of').forEach((group) => (group.hidden = !group.querySelector('[data-find]:not([hidden])')));
      $('#none').hidden = !!app().querySelector('.group-of:not([hidden])');
    };
    app().querySelectorAll('[data-ok],[data-no]').forEach((b) => (b.onclick = async () => {
      const { error } = await sb.rpc('confirm_student', { p_student: b.dataset.ok || b.dataset.no, p_ok: !!b.dataset.ok });
      error ? fail(error) : route();
    }));
    app().querySelectorAll('[data-g]').forEach((s) => (s.onchange = async () => {
      const { error } = await sb.from('profiles').update({ class_group_id: s.value || null }).eq('id', s.dataset.g);
      error ? fail(error) : toast(t('saved'));
    }));
    $('#ng').onsubmit = async (e) => {
      e.preventDefault();
      const { error } = await sb.from('class_groups').insert({ counselor_id: me.id, name: e.target.n.value.trim(), school: me.school });
      error ? fail(error) : route();
    };
  }

  if (tab === 'tasks') {
    const [{ taskListHtml, bindTaskList, taskFormHtml, bindTaskForm }, students, classes, { data: tasks, error }] = await Promise.all([
      import('./tasks.js?v=89'),
      allRows(() => sb.from('profiles').select('id,first_name,last_initial,class_group_id').eq('counselor_id', me.id).eq('counselor_confirmed', true).order('first_name').order('id')),
      sb.from('class_groups').select('id,name').eq('counselor_id', me.id).order('name'),
      sb.from('tasks').select('*').eq('made_by', me.id).neq('status', 'done').order('answered_at', { ascending: true, nullsFirst: false }).limit(500)]);
    if (hash !== location.hash) return;
    if (error) throw error;
    const missing = [...new Set(tasks.map((task) => task.student_id))].filter((id) => !students.some((s) => s.id === id));
    const { data: others } = missing.length ? await sb.from('profiles').select('id,first_name,last_initial').in('id', missing.slice(0, 200)) : { data: [] };
    if (hash !== location.hash) return;
    const names = Object.fromEntries([...students, ...(others || [])].map((s) => [s.id, displayName(s)]));
    const sent = tasks.filter((task) => task.status === 'sent'), open = tasks.filter((task) => task.status === 'open');
    const block = (title, list) => `<section class="surface pad"><h2>${title} · ${list.length}</h2>${list.length ? taskListHtml(list, names) : `<p class="muted">${t('nothing_yet')}</p>`}</section>`;
    app().innerHTML = `${head}${block(tr(['Жауабы келгендер', 'Есть ответы', 'Answers to read']), sent)}
      <section class="surface pad">${students.length ? `<label>${tr(['Кімге', 'Кому', 'For whom'])} <select id="who"><option value="">${tr(['Барлық оқушыма', 'Всем моим ученикам', 'All my students'])} · ${students.length}</option>${(classes.data || []).map((g) => `<option value="${g.id}">${esc(g.name)} · ${students.filter((s) => s.class_group_id === g.id).length}</option>`).join('')}</select></label>${taskFormHtml(tr(['Жаңа тапсырма', 'Новое задание', 'New task']))}` : `<p class="muted">${tr(['Алдымен оқушыларыңызды шақырыңыз.', 'Сначала пригласите учеников.', 'Invite your students first.'])}</p>`}</section>
      ${block(tr(['Орындап жүргендер', 'В работе', 'In progress']), open)}`;
    const after = () => { if (hash === location.hash) route(); };
    bindTaskList(app(), { sb, fail, after });
    if (students.length) bindTaskForm($('.tk-form'), { sb, toast, fail, after, students: () => students.filter((s) => !$('#who').value || s.class_group_id === $('#who').value).map((s) => s.id) });
  }

  if (tab === 'codes') {
    const [{ codeFolders }, { data: reqs }] = await Promise.all([import('./code-folders.js?v=195'),
      sb.from('promo_requests').select('*').eq('counselor_id', me.id).order('created_at', { ascending: false }).limit(10)]);
    if (hash !== location.hash) return;
    if (goTo === hash) goTo = undefined;
    const own = loginCode(), keep = 'bagyt-login-kept', kept = preferences.getItem(keep) === me.id;
    app().innerHTML = head + (kept ? '' : own) + `<div id="cc"></div>${kept ? own : ''}
    ${me.role === 'admin' ? '' : `<section class="surface pad"><h2>${tr(['Тағы промокод керек пе?', 'Нужны ещё промокоды?', 'Need more codes?'])}</h2>
      <form id="rq" class="inline wrap"><select name="k" aria-label="${t('c_which_tests')}">${['tests', 'qabilet'].map((k) => `<option value="${k}">${t('kind_' + k)}</option>`).join('')}</select>
      <input name="q" type="number" min="1" max="500" value="10" aria-label="${t('c_qty')}"><input name="n" placeholder="${t('c_note')}" maxlength="200"><button class="btn">${t('c_send_request')}</button></form>
      ${reqs?.length ? `<ul class="list">${reqs.map((r) => `<li><span>${t('kind_' + r.kind)} × ${r.quantity}</span><span class="status ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'bad' : 'wait'}">${t('request_' + r.status)}</span></li>`).join('')}</ul>` : ''}
    </section>`}`;
    // Once written down, the sign-in code moves below the work.
    if (own && !kept) {
      $('.own-code').insertAdjacentHTML('beforeend', `<button type="button" class="btn small">${tr(['Жазып алдым', 'Записано', 'Written down'])}</button>`);
      $('.own-code button').onclick = (e) => { preferences.setItem(keep, me.id); e.target.remove(); $('#cc').after($('.own-code')); };
    }
    if ($('#rq')) $('#rq').onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const { error } = await sb.from('promo_requests').insert({ counselor_id: me.id, kind: f.k.value, quantity: +f.q.value, note: f.n.value || null });
      error ? fail(error) : (toast(t('c_request_sent')), route());
    };
    await codeFolders($('#cc'), { mode: 'counselor', owner: me.id }, codesSite(hash));
  }

  if (tab === 'diary') {
    const { data: entries } = await sb.from('diary_entries').select('*').eq('counselor_id', me.id).order('due_on', { ascending: true, nullsFirst: false }).limit(200);
    if (hash !== location.hash) return;
    const today = new Date().toISOString().slice(0, 10);
    const todays = (entries || []).filter((e) => e.due_on === today && !e.done);
    app().innerHTML = head + `
    <section class="surface pad today"><h2>☀️ ${t('c_today')}</h2>${todays.length ? `<ul class="list">${todays.map((e) => `<li><span>${esc(e.title)}</span></li>`).join('')}</ul>` : `<p class="muted">${t('nothing_yet')}</p>`}</section>
    <section class="surface pad"><h2>${t('c_new_entry')}</h2>
      <form id="de" class="form grid-form"><select name="k">${['plan', 'report', 'note'].map((k) => `<option value="${k}">${t('k_' + k)}</option>`).join('')}</select>
      <input name="ti" placeholder="${t('title')}" required maxlength="140"><input name="d" type="date" value="${today}">
      <textarea name="b" placeholder="${t('text')}" rows="3"></textarea><button class="btn primary">${t('add')}</button></form></section>
    <section class="surface pad"><ul class="list diary">${(entries || []).map((e) => `
      <li class="${e.done ? 'is-done' : ''}"><label class="check"><input type="checkbox" data-done="${e.id}" ${e.done ? 'checked' : ''}> <span><b>${esc(e.title)}</b> <span class="tag">${t('k_' + e.kind)}</span><br><span class="muted">${fmtDate(e.due_on)} ${esc(e.body || '')}</span></span></label></li>`).join('') || `<li class="muted">${t('nothing_yet')}</li>`}</ul></section>`;
    $('#de').onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const { error } = await sb.from('diary_entries').insert({ counselor_id: me.id, kind: f.k.value, title: f.ti.value.trim(), body: f.b.value || null, due_on: f.d.value || null });
      error ? fail(error) : route();
    };
    app().querySelectorAll('[data-done]').forEach((c) => (c.onchange = async () => {
      await sb.from('diary_entries').update({ done: c.checked }).eq('id', c.dataset.done); route();
    }));
  }
};

async function counselorStudent(id) {
  const hash = location.hash;
  const [{ data: s }, { data: sess }, { data: codes }, { data: unt }, { data: contact }, { data: tasks }, { data: goal, error: noGoals }, careerName, taskForms] = await Promise.all([
    sb.from('profiles').select('*').eq('id', id).maybeSingle(),
    sb.from('test_sessions').select('*').eq('user_id', id).order('started_at'),
    sb.from('promo_codes').select('*').eq('assigned_to', id),
    sb.from('unt_scores').select('*').eq('student_id', id).order('created_at', { ascending: false }),
    state.me.role === 'admin' ? sb.from('student_contacts').select('phone').eq('user_id', id).maybeSingle() : { data: null },
    sb.from('tasks').select('*').eq('student_id', id).order('created_at', { ascending: false }),
    sb.from('student_goals').select('*').eq('student_id', id).maybeSingle(),
    careerNames().catch(() => (code) => code),
    import('./tasks.js?v=89'),
    loadTestResources()]);
  if (location.hash !== hash) return;
  if (!s) { app().innerHTML = `<p>${t('not_found')}</p>`; return; }
  const live = (codes || []).filter((c) => !c.revoked && Date.parse(c.expires_at) > Date.now());
  app().innerHTML = `
  <p><a href="#/counselor/students" class="link">← ${t('back')}</a></p>
  <div class="page-head"><h1>${displayName(s)}</h1><span class="badge">${s.grade ? s.grade + ' · ' : ''}${esc(s.school || '')} · ${esc(s.city || '')}</span></div>
  <p class="row"><a class="btn ghost" href="#/consultation/${encodeURIComponent(s.id)}">${consultationLabel()}</a>
    ${contact ? `<a class="btn ghost" href="tel:${esc(contact.phone)}">${tr(['Телефоны', 'Телефон', 'Phone'])}: ${esc(contact.phone)}</a>` : ''}</p>
  ${noGoals ? '' : `<section class="surface pad"><h2>${tr(['Мамандық таңдауы', 'Выбор профессии', 'Career choice'])}</h2>${goalHtml(cleanGoal(goal), careerName)}</section>`}
  ${tasks ? `<div class="grid2"><section class="surface pad">${taskForms.taskFormHtml(tr(['Тапсырма беру', 'Дать задание', 'Give a task']))}</section>
    <section class="surface pad"><h2>${tr(['Тапсырмалары', 'Задания', 'Tasks'])} · ${tasks.length}</h2>${tasks.length ? taskForms.taskListHtml(tasks) : `<p class="muted">${tr(['Берілген тапсырма оқушының жол картасында шығады.', 'Задание появится на карте пути ученика.', 'A task appears on the student’s road map.'])}</p>`}</section></div>` : ''}
  <div class="grid2">
    <section class="surface pad"><h2>${t('c_give_access')}</h2>
      ${live.length ? `<ul class="list">${live.map((c) => `<li class="wrap"><b>${t('kind_' + c.kind)}</b><span class="muted">${untilDate(c.expires_at)}</span>
      ${c.code ? `<button type="button" class="btn small ghost" data-share-promo="${esc(c.code)}">${tr(['Кодты жіберу', 'Отправить код', 'Share code'])}</button>` : ''}</li>`).join('')}</ul>` : ''}
      <form id="ga" class="form">
        <label>${t('kind_tests')}/ÄLEUET/${t('kind_grant')}<select name="k">${['tests', 'qabilet', 'grant'].map((k) => `<option value="${k}">${t('kind_' + k)}</option>`).join('')}</select></label>
        <label>${t('c_validity')}<select name="d">${DAYS.map((d) => `<option value="${d}" ${d === 30 ? 'selected' : ''}>${t('d' + d)}</option>`).join('')}</select></label>
        <fieldset id="tl"><legend>${t('c_which_tests')}</legend>${[...MAIN_TESTS, ...TESTS.filter(test => !MAIN_TESTS.includes(test))].filter(x => !['anketa', 'qabilet'].includes(x.key)).map((x) => `<label class="check"><input type="checkbox" role="switch" name="t" value="${x.key}" ${MAIN_TESTS.includes(x) ? 'checked' : ''}> ${testName(x)}</label>`).join('')}</fieldset>
        <button class="btn primary">${tr(['Промокод беру', 'Выдать промокод', 'Issue promo code'])}</button>
      </form>
      <div id="issued-code" hidden style="margin-top:14px"></div></section>
    <section class="surface pad"><h2>${t('c_progress')}</h2><ul class="list">${TESTS.map((x) => {
      const ss = (sess || []).filter((q) => q.test_key === x.key && q.status !== 'reset').pop();
      return `<li><span>${tArt(x.key, 24)} ${testName(x)}${ss?.status === 'completed' && x.key === 'qabilet' && ss.result?.rank ? ` · <b>${esc(testResources.qabiletShort(ss.result))}</b>` : ''}${ss?.status === 'completed' && x.key === 'types16' && ss.result?.code ? ` · <b>${esc(testResources.t16Short(ss.result))}</b>` : ''}${ss?.status === 'completed' && testResources.DEFS[x.key]?.profile && ss.result?.pct ? ` · <b>${esc(testResources.profileShort(testResources.DEFS[x.key], ss.result))}</b>` : ''}${ss?.status === 'completed' && x.key === 'gardner' && ss.result?.top ? ` · <b>${ss.result.top.slice(0, 3).map((k) => testResources.INTEL[k].icon + ' ' + ss.result.pct[k] + '%').join('  ')}</b>` : ''}</span><span>${ss ? (ss.status === 'completed' ? '✓ ' + t('done') : `${ss.progress}% <button class="btn small ghost" data-rs="${ss.id}">${t('c_allow_restart')}</button>`) : '—'}</span></li>`; }).join('')}</ul></section>
    <section class="surface pad"><h2>${t('c_unt')}</h2>
      ${(unt || []).map((u) => `<p><b>${u.total ?? ''}</b> <span class="muted">${esc(u.subject_pair || '')} · ${fmtDate(u.taken_on || u.created_at)}</span></p>`).join('') || `<p class="muted">${t('nothing_yet')}</p>`}
      <form id="un" class="inline wrap"><input name="p" placeholder="math-physics" maxlength="40"><input name="tot" type="number" min="0" max="140" placeholder="Σ" required><input name="d" type="date"><button class="btn">${t('add')}</button></form></section>
  </div>
  ${(() => { const a = (sess || []).find((q) => q.test_key === 'anketa' && q.status === 'completed'); return a ? `<section class="surface pad"><h2>📝 ${tr(testResources.ANKETA.title ? [testResources.ANKETA.title.kk, testResources.ANKETA.title.ru, testResources.ANKETA.title.en] : 'Анкета')}</h2>${answersTable(testResources.ANKETA, a.answers)}</section>` : ''; })()}`;
  const sharePromo = async (code, scope = [], kind = 'tests') => {
    const url = new URL(isStudentCode(code) ? '#/code/' + code : '#/cabinet', location.href).href;
    const names = TESTS.filter(test => scope.includes(test.key)).map(testName);
    const instruction = isStudentCode(code) ? tr(['Сәлем! Мына сілтемемен «Бағыт» сайтына кір, кодың:', 'Привет! Войди на сайт «Бағыт» по ссылке, твой код:', 'Hi! Sign in to Бағыт with this link. Your code:']) : tr([
      'Сәлем! «Бағыт» сайтындағы кабинетіңе кіріп, «Промокодым бар» дегенді бас та, мына кодты жаз.',
      'Привет! Войди в личный кабинет на сайте «Бағыт» и введи код в разделе «У меня есть промокод».',
      'Hi! Sign in to your Бағыт account and enter the code under “I have a promo code”.',
    ]);
    const message = [instruction, code, names.length ? names.join(' · ') : t('kind_' + kind), url].join('\n');
    if (typeof navigator.share === 'function') {
      try { await navigator.share({ title: 'Бағыт – кәсіби бағдар', text: message }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(message); toast(tr(['Мәтін көшірілді, енді оқушыға жіберіңіз.', 'Сообщение для отправки скопировано.', 'The ready-to-send message was copied.'])); }
    catch {
      if (location.hash !== hash) return;
      $('#promo-share-fallback')?.remove();
      const copy = document.createElement('textarea');
      copy.id = 'promo-share-fallback'; copy.readOnly = true; copy.rows = 5; copy.value = message;
      copy.setAttribute('aria-label', tr(['Жіберетін хабарлама', 'Сообщение для отправки', 'Message to share']));
      const shareBox = $('#issued-code');
      shareBox.hidden = false; shareBox.append(copy); copy.focus(); copy.select();
    }
  };
  app().querySelectorAll('[data-share-promo]').forEach(button => button.onclick = () => {
    const row = live.find(code => code.code === button.dataset.sharePromo);
    if (row) sharePromo(row.code, row.allowed_tests || [], row.kind);
  });
  const ga = $('#ga');
  ga.k.onchange = () => { $('#tl').hidden = ga.k.value !== 'tests'; };
  ga.onsubmit = async (e) => {
    e.preventDefault();
    const tests = [...ga.querySelectorAll('input[name=t]:checked')].map((c) => c.value);
    const kind = ga.k.value;
    if (kind === 'tests' && !tests.length) return toast(tr(['Кемінде бір тест таңдаңыз.', 'Выберите хотя бы один тест.', 'Choose at least one test.']), true);
    const submit = ga.querySelector('button');
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      const { data: code, error } = await sb.rpc('grant_access', { p_person: id, p_kind: kind, p_days: +ga.d.value, p_tests: kind === 'tests' ? ['anketa', ...tests] : null });
      if (error) return toast(error.message.includes('NO_CODES') ? t('c_no_codes') : error.message, true);
      if (location.hash !== hash || !ga.isConnected) return;
      const box = $('#issued-code');
      box.hidden = false;
      box.innerHTML = `<h3>${tr(['Оқушыға жіберетін промокод', 'Промокод для ученика', 'Promo code for the student'])}</h3>
        <div class="inline wrap"><input readonly value="${esc(code)}" aria-label="${tr(['Промокод', 'Промокод', 'Promo code'])}">
        <button type="button" class="btn ghost" data-copy-code>${t('copy')}</button>
        <button type="button" class="btn primary" data-send-code>${tr(['Оқушыға жіберу', 'Отправить ученику', 'Share with student'])}</button></div>
        ${kind === 'tests' ? `<p>${TESTS.filter(x => x.key === 'anketa' || tests.includes(x.key)).map(test => esc(testName(test))).join(' · ')}</p>` : ''}
        <p class="muted">${tr(['Бұл код тек осы оқушыға жарайды.', 'Код привязан к аккаунту этого ученика.', 'The code is assigned to this student’s account.'])}</p>`;
      box.querySelector('[data-send-code]').onclick = () => sharePromo(code, kind === 'tests' ? ['anketa', ...tests] : [], kind);
      if (!live.some(entry => entry.code === code)) live.push({ code, kind, allowed_tests: kind === 'tests' ? ['anketa', ...tests] : [] });
      box.querySelector('[data-copy-code]').onclick = async () => {
        try { await navigator.clipboard.writeText(code); toast(t('copied')); }
        catch { box.querySelector('input').select(); }
      };
    } catch (error) { fail(error); }
    finally { submit.disabled = false; }
  };
  if (tasks) {
    const after = () => { if (hash === location.hash) route(); };
    taskForms.bindTaskForm($('.tk-form'), { sb, toast, fail, after, students: () => [id] });
    taskForms.bindTaskList(app(), { sb, fail, after });
  }
  app().querySelectorAll('[data-rs]').forEach((b) => (b.onclick = async () => {
    const { error } = await sb.rpc('allow_restart', { p_session: b.dataset.rs }); error ? fail(error) : route();
  }));
  $('#un').onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    const { error } = await sb.from('unt_scores').insert({ student_id: id, subject_pair: f.p.value || null, total: +f.tot.value, scores: {}, taken_on: f.d.value || null, entered_by: state.me.id });
    error ? fail(error) : route();
  };
}

// ---------- admin
async function allRows(query) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await query().range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}

// The pages where codes are given are opened from the cards of the overview and lead back to it.
const adminHead = (tab) => `<div class="page-head"><h1>${t('nav_admin')}</h1></div>
  <nav class="tabs">${[['', tr(['Промокод беру', 'Выдать промокод', 'Give codes'])], ['counselor', tr(['Профориентологтар', 'Профориентологи', 'Counsellors'])], ['find', tr(['Оқушыны іздеу', 'Найти ученика', 'Find a student'])]]
    .map(([key, label]) => `<a href="#/admin${key && '/' + key}" class="${key === (tab === 'counselor-one' ? 'counselor' : ['find', 'counselor'].includes(tab) ? tab : '') ? 'active' : ''}">${label}</a>`).join('')}</nav>
  ${tab && !['find', 'counselor'].includes(tab) ? `<p><a class="link" href="#/admin${tab === 'counselor-one' ? '/counselor' : ''}">← ${t('back')}</a></p>` : ''}`;

// Search by name. Starts empty on purpose: the page may be on air.
// ---------- deleting codes for good
const deleteButton = (data) => `<button type="button" class="btn small danger" ${data} aria-label="${tr(['Біржола жою', 'Удалить навсегда', 'Delete for good'])}" title="${tr(['Біржола жою', 'Удалить навсегда', 'Delete for good'])}">${tr(['Өшіру', 'Удалить', 'Delete'])}</button>`;

// Shows what will be lost, inside the row itself. choices: [{ label, run, word }]; with a word, it has to be typed first.
function askDelete(place, text, choices, done) {
  app().querySelector('.delete-ask')?.remove();
  const box = document.createElement('div');
  box.className = 'delete-ask';
  box.setAttribute('role', 'alertdialog');
  box.innerHTML = `<p tabindex="-1">${text}</p>${choices.map((c, i) => `<div class="row">${c.word ? `<label>${tr([`Растау үшін ${c.word} деп жазыңыз`, `Для подтверждения введите ${c.word}`, `Type ${c.word} to confirm`])} <input data-word="${i}" inputmode="numeric" autocomplete="off" size="6"></label>` : ''}
    <button type="button" class="btn small ${c.soft ? '' : 'danger'}" data-choice="${i}" ${c.word ? 'disabled' : ''}>${c.label}</button></div>`).join('')}
    <button type="button" class="btn small ghost" data-cancel>${tr(['Жоймаймын', 'Не удалять', 'Keep it'])}</button>`;
  place.append(box);
  box.querySelector('p').focus();
  box.querySelector('[data-cancel]').onclick = () => box.remove();
  box.querySelectorAll('[data-word]').forEach((input) => (input.oninput = () => {
    box.querySelector(`[data-choice="${input.dataset.word}"]`).disabled = input.value.trim() !== choices[input.dataset.word].word;
  }));
  box.querySelectorAll('[data-choice]').forEach((button) => (button.onclick = async () => {
    const buttons = box.querySelectorAll('button');
    buttons.forEach((b) => { b.disabled = true; });
    const { error } = await choices[button.dataset.choice].run();
    if (!error) { toast(choices[button.dataset.choice].done || tr(['Жойылды', 'Удалено', 'Deleted'])); return done(); }
    if (/CHANGED/.test(error.message)) {
      toast(tr(['Осы арада оқушы тест тапсырды не жаңа оқушы қосылды. Ештеңе жойылған жоқ, қайта басып көріңіз.', 'За это время появились новые результаты или ученики. Ничего не удалено, попробуйте ещё раз.', 'New results or students appeared meanwhile. Nothing was deleted, try again.']), true);
      box.remove();
    } else { fail(error); buttons.forEach((b) => { b.disabled = false; }); }
  }));
}

async function askDeleteCode(place, code, name, done) {
  const { data, error } = await sb.rpc('admin_delete_info', { p_code: code });
  if (error) return fail(error);
  if (!place.isConnected) return;
  const { students, results, sign_in: own } = data[0];
  const who = esc(name || code);
  const text = own && students
    ? tr([`<b>${who}</b> біржола жойылады: промокоды да, ${results ? `${results} тестінің нәтижесі де` : 'аккаунты да'}. Қайтару мүмкін емес, бұл кодпен енді ешкім кіре алмайды.`,
      `<b>${who}</b> удалится навсегда: промокод и ${results ? `результаты (тестов: ${results})` : 'аккаунт'}. Вернуть нельзя, войти по этому коду больше нельзя.`,
      `<b>${who}</b> will be deleted for good: the code and ${results ? `${results} test result(s)` : 'the account'}. This cannot be undone and nobody can sign in with the code any more.`])
    : students ? tr([`<b>${esc(code)}</b> жойылады. Оқушы бітірмеген тесттерін аша алмайды, ал аккаунты мен дайын нәтижелері сақталады.`,
      `<b>${esc(code)}</b> удалится. Непройденные тесты закроются, аккаунт и готовые результаты ученика останутся.`,
      `<b>${esc(code)}</b> will be deleted. Unfinished tests close; the student’s account and results stay.`])
      : tr([`<b>${esc(code)}</b> жойылады. Оны әлі ешкім қолданған жоқ.`, `<b>${esc(code)}</b> удалится. Им ещё никто не пользовался.`, `<b>${esc(code)}</b> will be deleted. Nobody has used it yet.`]);
  askDelete(place, text, [{ label: tr(['Иә, жою', 'Да, удалить', 'Yes, delete']), run: () => sb.rpc('admin_delete_code', { p_code: code, p_results: results }) }], done);
}

async function askDeleteLink(place, link, done) {
  const { data, error } = await sb.rpc('admin_delete_info', { p_slug: link.slug });
  if (error) return fail(error);
  if (!place.isConnected) return;
  const { students, results } = data[0];
  const remove = (all) => () => sb.rpc('admin_delete_link', { p_slug: link.slug, p_students: all, p_expected: students });
  const name = esc(link.name);
  const open = link.open ? ' ' + tr(['<b>Бұл сілтеме қазір ашық.</b> Оқушыларға жіберіп қойған болсаңыз, олар енді кіре алмайды.', '<b>Эта ссылка сейчас открыта.</b> Если вы её уже отправили, ученики не смогут по ней войти.', '<b>This link is open.</b> If you have already sent it, students will no longer be able to join.']) : '';
  if (!students) return askDelete(place, tr([`«${name}» сілтемесі жойылады. Онымен әлі ешкім кірген жоқ.`, `Ссылка «${name}» удалится. По ней ещё никто не заходил.`, `The link “${name}” will be deleted. Nobody has used it yet.`]) + open,
    [{ label: tr(['Иә, жою', 'Да, удалить', 'Yes, delete']), run: remove(false) }], done);
  askDelete(place, tr([`«${name}» сілтемесімен <b>${students} оқушы</b> кірді, <b>${results} нәтиже</b> бар. Не жоямыз?`, `По ссылке «${name}» зашло учеников: <b>${students}</b>, результатов: <b>${results}</b>. Что удалить?`, `<b>${students} students</b> joined by “${name}”, with <b>${results} results</b>. What should be deleted?`]) + open, [
    { soft: true, label: tr(['Тек сілтемені жою, оқушылар мен нәтижелер қалсын', 'Только ссылку, ученики и результаты останутся', 'Only the link; keep students and results']), run: remove(false) },
    { word: String(students), label: tr(['Бәрін біржола жою, қайтару мүмкін емес', 'Удалить всё навсегда, вернуть нельзя', 'Delete everything for good']), run: remove(true) },
  ], done);
}

// The code itself is a sign-in, so it is only copied, never shown: these lists may be on air.
const studentRow = (s, i) => {
  const keys = s.tests || MAIN_TESTS.map((test) => test.key);
  const count = keys.filter((key) => s.done.includes(key)).length;
  const where = [ageText(s.age), s.grade && s.grade + tr(['-сынып', ' класс', ' grade']), s.school, s.city, s.link_name].filter(Boolean).map(esc).join(' · ');
  return `<li class="wrap"><span><b>${esc([s.first_name, s.last_name].filter(Boolean).join(' '))}</b><br><span class="muted">${where}</span></span>
    <span class="status ${count === keys.length ? 'ok' : 'wait'}">${count}/${keys.length} ${tr(['тест бітті', 'тестов пройдено', 'tests done'])}</span>
    <span class="status ${s.live_ok ? 'ok' : 'bad'}">${s.live_ok ? tr(['Эфирге келіскен', 'Согласен на эфир', 'Agreed to go on air']) : tr(['Эфирге келіспеген', 'Нет согласия на эфир', 'No consent for air'])}</span>
    <span><a class="btn small primary" href="${keys.join() === 'qabilet' ? '#/admin/qabilet/' : '#/consultation/'}${s.id}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open results'])}</a> ${s.code && typeof i !== 'number' ? `<button type="button" class="btn small" data-enter="${esc(s.code)}">${tr(['Кіру сілтемесі', 'Ссылка для входа', 'Sign-in link'])}</button> ` : ''}<a class="btn small ghost" href="#/counselor/student/${s.id}">${tr(['Толығырақ', 'Подробнее', 'Details'])}</a>${typeof i === 'number' && s.code ? ' ' + deleteButton(`data-del="${i}"`) : ''}</span></li>`;
};

// { person: age } of those who have told it, of everybody the viewer may see or of the given few. Lists do without it when it fails.
async function agesOf(ids) {
  try {
    const rows = await allRows(() => { const all = sb.from('profiles').select('id,age').not('age', 'is', null).order('id'); return ids ? all.in('id', ids) : all; });
    return Object.fromEntries(rows.map((r) => [r.id, r.age]));
  } catch (error) { console.warn(error); return {}; }
}

// Search by name. Starts empty on purpose: the page may be on air.
function adminFind() {
  app().innerHTML = `${adminHead('find')}
    <section class="surface pad"><h2>${tr(['Аты-жөнін не промокодын жазыңыз', 'Введите имя или промокод', 'Type a name or a code'])}</h2>
      <form id="find" class="inline"><input name="q" type="search" autocomplete="off" required minlength="2" placeholder="${tr(['Аты, тегі немесе промокоды', 'Имя, фамилия или промокод', 'Name, surname or code'])}" style="flex:1"><button class="btn primary">${tr(['Іздеу', 'Найти', 'Search'])}</button></form>
      <p class="muted">${tr(['Нәтижесін жоғалтқан адамнан аты мен промокодын сұраңыз. Тапқан соң нәтижесін өзіңіз ашасыз не оған кіру сілтемесін жібересіз.', 'Если человек потерял результат, спросите имя и промокод. Найдя его, откройте результат или отправьте ему ссылку для входа.', 'If somebody lost their result, ask for the name and the code. Then open the result or send them a link to sign in.'])}</p>
      <div id="found" role="status" style="margin-top:16px"></div></section>`;
  const form = $('#find'), box = $('#found');
  let timer, turn = 0;
  const search = async () => {
    clearTimeout(timer);
    const query = form.q.value.trim(), mine = ++turn;
    if (query.length < 2) { box.innerHTML = ''; return; }
    const { data, error } = await sb.rpc('admin_find_students', { p_query: query });
    if (mine !== turn || !box.isConnected) return;
    if (error) return fail(error);
    const ages = await agesOf(data.map((s) => s.id));
    if (mine !== turn || !box.isConnected) return;
    data.forEach((s) => { s.age = ages[s.id]; });
    if (!data.length) { box.innerHTML = `<p class="muted">${tr(['Ондай оқушы табылмады. Атын не тегін ғана жазып көріңіз.', 'Такого ученика нет. Попробуйте только имя или только фамилию.', 'No such student. Try only the first or last name.'])}</p>`; return; }
    box.onclick = async (e) => {
      const code = e.target.dataset?.enter;
      if (!code) return;
      const text = tr(['Бағыт сайтындағы өз бетіңізге осы сілтемемен кіресіз:', 'Вход на вашу страницу на сайте Бағыт:', 'Sign in to your page on Бағыт:']) + `\n${location.origin}${location.pathname}#/q/${code}`;
      try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(text); }
    };
    box.innerHTML = `<ul class="list">${data.map((s) => studentRow(s)).join('')}</ul>
      ${data.length === 30 ? `<p class="muted">${tr(['Алғашқы 30 оқушы көрсетілді. Тегін қосып жазыңыз.', 'Показаны первые 30. Уточните фамилию.', 'The first 30 are shown. Add the surname.'])}</p>` : ''}`;
  };
  form.q.oninput = () => { clearTimeout(timer); timer = setTimeout(search, 350); };
  form.onsubmit = (e) => { e.preventDefault(); search(); };
  form.q.focus();
}

function saveFile(name, text) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
// Names are typed by strangers: a leading = + - @ would run as a formula in Excel.
const csvCell = (value) => { const text = String(value ?? ''); return `"${(/^[=+\-@\t]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"`; };

const linkAddress = (slug) => `${location.origin}${location.pathname}#/s/${slug}`;
/** The link is copied with a few words, so that students know what they were sent. */
const linkMessage = (slug) => tr(['Сәлем! Бұл – өзіңді тануға және мамандық таңдауға көмектесетін тесттер. Сілтемені ашып, аты-жөніңді жазсаң, бірінші тест ашылады. Нәтижеңді бірден көресің:', 'Привет! Это тесты, которые помогут узнать себя и выбрать профессию. Открой ссылку, напиши имя, и откроется первый тест. Результат увидишь сразу:', 'Hi! These tests help you get to know yourself and choose a career. Open the link, write your name, and the first test opens. You see your result at once:']) + '\n' + linkAddress(slug);

const refreshButton = () => `<button type="button" class="btn small ghost" data-refresh>↻ ${tr(['Жаңарту', 'Обновить', 'Refresh'])}</button>`;
function bindRefresh(load) {
  const button = app().querySelector('[data-refresh]');
  button.onclick = async () => {
    const top = scrollY;
    button.disabled = true;
    try { await load(); scrollTo(0, top); toast(tr(['Жаңартылды', 'Обновлено', 'Updated'])); } catch (error) { button.disabled = false; fail(error); }
  };
}

const linkTests = () => [...MAIN_TESTS, ...TESTS.filter((test) => !MAIN_TESTS.includes(test))].filter((test) => test.key !== 'anketa');
const testChecks = (chosen) => `<fieldset><legend>${tr(['Қай тесттер ашылады', 'Какие тесты откроются', 'Which tests open'])}</legend>
  <label class="check"><input type="checkbox" checked disabled> ${testName(MAIN_TESTS[0])} (${tr(['әрқашан бірінші', 'всегда первая', 'always first'])})</label>
  ${linkTests().map((x) => `<label class="check"><input type="checkbox" name="t" value="${x.key}" ${chosen(x) ? 'checked' : ''}> ${testName(x)} · ${testQuestionCount(x)} ${t('questions')}</label>`).join('')}</fieldset>`;

// The settings of a link that already exists, opened inside its card.
function linkSettings(place, link, done) {
  const opened = place.querySelector('.link-settings');
  if (opened) return opened.remove();
  const form = document.createElement('form');
  form.className = 'form link-settings';
  form.innerHTML = `<label>${tr(['Атауы', 'Название', 'Name'])}<input name="b" maxlength="80" required value="${esc(link.name)}"></label>
    <label>${tr(['Промокод саны', 'Сколько промокодов', 'Number of codes'])}<input name="n" type="number" min="${Math.max(1, link.used)}" max="20000" required value="${link.max_codes}"></label>
    ${testChecks((x) => link.tests.includes(x.key))}
    <p class="muted">${link.used ? tr([`Өзгеріс сілтемемен кіріп қойған ${link.used} оқушыға да бірден әсер етеді. Берген жауаптары мен дайын нәтижелері жоғалмайды.`, `Изменение сразу коснётся и тех, кто уже вошёл (${link.used}). Ответы и готовые результаты не пропадут.`, `The change also applies to the ${link.used} students who have joined. Their answers and results are kept.`])
      : tr(['Бұл сілтемемен әлі ешкім кірген жоқ.', 'По этой ссылке ещё никто не заходил.', 'Nobody has joined by this link yet.'])}</p>
    <div class="row"><button type="submit" class="btn primary">${t('save')}</button> <button type="button" class="btn ghost" data-cancel>${tr(['Болдырмау', 'Отмена', 'Cancel'])}</button></div>`;
  place.append(form);
  form.b.focus();
  form.querySelector('[data-cancel]').onclick = () => form.remove();
  form.onsubmit = async (e) => {
    e.preventDefault();
    const chosen = [...form.querySelectorAll('input[name=t]:checked')].map((c) => c.value);
    if (!chosen.length) return toast(tr(['Кемінде бір тест таңдаңыз.', 'Выберите хотя бы один тест.', 'Choose at least one test.']), true);
    // Tests this form does not list are kept as they were.
    const tests = ['anketa', ...chosen, ...link.tests.filter((key) => key !== 'anketa' && !linkTests().some((x) => x.key === key))];
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    const { error } = await sb.rpc('admin_edit_link', { p_slug: link.slug, p_name: form.b.value.trim(), p_tests: tests, p_max: +form.n.value });
    button.disabled = false;
    if (error) return /BAD_COUNT/.test(error.message) ? toast(tr(['Промокод саны кірген оқушылардан аз болмауы керек.', 'Промокодов не может быть меньше, чем вошедших учеников.', 'There cannot be fewer codes than students who have joined.']), true) : fail(error);
    toast(t('saved'));
    done();
  };
}

async function adminLinks() {
  const hash = location.hash;
  const [{ data: links, error }, { count: unused }] = await Promise.all([sb.rpc('admin_links'),
    sb.from('promo_codes').select('code', { count: 'exact', head: true }).eq('owner_id', state.me.id).is('assigned_to', null).is('link', null).eq('sign_in', false)]);
  if (hash !== location.hash) return;
  if (error) throw error;
  app().innerHTML = `${adminHead('links')}
    <p>${refreshButton()}</p>
    <section class="surface pad"><h2>${tr(['Жаңа сілтеме жасау', 'Новая ссылка', 'New link'])}</h2>
      <p class="muted">${tr(['Бір сілтемені бәріне жібересіз. Оны ашқан әр оқушы аты-жөнін, мектебін, жынысын жазады да, өз промокодын алады.', 'Одна ссылка для всех. Каждый ученик пишет имя, школу и пол и получает свой промокод.', 'One link for everybody. Each student writes a name, school and gender and gets a code of their own.'])}</p>
      <form id="mk" class="form">
        <label>${tr(['Атауы (мысалы, мекеме не мектеп аты)', 'Название (например, школа или организация)', 'Name (for example, a school)'])}<input name="b" maxlength="80" required></label>
        <label>${tr(['Промокод саны', 'Сколько промокодов', 'Number of codes'])}<input name="n" type="number" min="1" max="20000" value="1000" required></label>
        <label>${t('c_validity')}<select name="d">${DAYS.map((d) => `<option value="${d}" ${d === 30 ? 'selected' : ''}>${t('d' + d)}</option>`).join('')}</select></label>
        ${testChecks((x) => MAIN_TESTS.includes(x))}
        <button class="btn primary">${tr(['Сілтеме жасау', 'Создать ссылку', 'Create link'])}</button></form></section>
    ${links.map((l, i) => `<section class="surface pad" data-link="${i}"><div class="row between"><h2>${esc(l.name)}</h2><span class="status ${l.open ? 'ok' : 'bad'}">${l.open ? tr(['Ашық', 'Открыта', 'Open']) : tr(['Жабық', 'Закрыта', 'Closed'])}</span> ${deleteButton('data-do="delete"')}</div>
      <div class="inline"><input readonly value="${esc(linkAddress(l.slug))}"><button class="btn primary" data-do="copy">${t('copy')}</button></div>
      <p><b>${l.used}</b> / ${l.max_codes} ${tr(['промокод алынды', 'промокодов выдано', 'codes given'])} · <b>${l.finished}</b> ${tr(['оқушы бәрін бітірді', 'прошли все тесты', 'finished everything'])}</p>
      <p class="muted">${tr(['Жасалған күні', 'Создана', 'Created'])}: ${fmtDate(l.created_at)}</p>
      <p class="muted">${l.tests.map((key) => testName(TESTS.find((test) => test.key === key))).map(esc).join(' · ')}</p>
      <p class="row"><a class="btn small" href="#/admin/link/${l.slug}">${tr(['Оқушылар тізімі', 'Список учеников', 'Students'])}</a>
        <button class="btn small ghost" data-do="settings">⚙ ${tr(['Баптау', 'Настроить', 'Settings'])}</button>
        <button class="btn small ghost" data-do="toggle">${l.open ? tr(['Жабу', 'Закрыть', 'Close']) : tr(['Қайта ашу', 'Открыть снова', 'Reopen'])}</button></p></section>`).join('')}
    ${unused ? `<section class="surface pad" id="unused"><div class="row between"><h2>${tr(['Қолданылмаған промокодтар', 'Неиспользованные промокоды', 'Unused codes'])} · ${unused}</h2>
      <button type="button" class="btn small danger">${tr(['Бәрін жою', 'Удалить все', 'Delete all'])}</button></div>
      <p class="muted">${tr(['Сілтемесіз жасалған, әлі ешкім қолданбаған өз промокодтарыңыз. Профориентологтарға берілгендері бұған кірмейді.', 'Ваши промокоды без ссылки, которыми ещё никто не пользовался. Промокоды профориентологов сюда не входят.', 'Your own codes made without a link that nobody has used. Codes given to counselors are not included.'])}</p></section>` : ''}`;
  bindRefresh(adminLinks);
  const unusedBox = $('#unused');
  if (unusedBox) unusedBox.querySelector('.danger').onclick = () => askDelete(unusedBox,
    tr([`<b>${unused} промокод</b> біржола жойылады. Біреуге беріп қойған болсаңыз, ол енді ашылмайды.`, `Промокодов удалится навсегда: <b>${unused}</b>. Если вы их кому-то отдали, они перестанут работать.`, `<b>${unused} codes</b> will be deleted for good. Any you have handed out will stop working.`]),
    [{ label: tr(['Иә, жою', 'Да, удалить', 'Yes, delete']), run: () => sb.rpc('admin_delete_unused_codes', { p_expected: unused }) }],
    () => { if (hash === location.hash) adminLinks().catch(fail); });
  $('#mk').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, button = form.querySelector('button');
    const tests = [...form.querySelectorAll('input[name=t]:checked')].map((c) => c.value);
    if (!tests.length) return toast(tr(['Кемінде бір тест таңдаңыз.', 'Выберите хотя бы один тест.', 'Choose at least one test.']), true);
    button.disabled = true;
    const { error: failed } = await sb.rpc('admin_create_link', { p_name: form.b.value.trim(), p_tests: ['anketa', ...tests], p_max: +form.n.value, p_days: +form.d.value });
    button.disabled = false;
    if (failed) return fail(failed);
    if (hash === location.hash) { await adminLinks().catch(fail); app().querySelector('[data-link]')?.scrollIntoView({ block: 'center' }); }
  };
  app().querySelectorAll('[data-do]').forEach((button) => (button.onclick = async () => {
    const box = button.closest('[data-link]'), l = links[box.dataset.link];
    if (button.dataset.do === 'copy') {
      try { await navigator.clipboard.writeText(linkMessage(l.slug)); toast(t('copied')); } catch { box.querySelector('input').select(); }
      return;
    }
    if (button.dataset.do === 'delete') return askDeleteLink(box, l, () => { if (hash === location.hash) adminLinks().catch(fail); });
    if (button.dataset.do === 'settings') return linkSettings(box, l, () => { if (hash === location.hash) adminLinks().catch(fail); });
    button.disabled = true;
    const { error: failed } = await sb.rpc('admin_set_link', { p_slug: l.slug, p_max: l.max_codes, p_open: !l.open });
    button.disabled = false;
    if (failed) return fail(failed);
    if (hash === location.hash) adminLinks().catch(fail);
  }));
}

async function adminLinkStudents(slug) {
  const hash = location.hash;
  const [students, { taskFormHtml, bindTaskForm }, { data: links }, { finishedAll }] = await Promise.all([
    allRows(() => sb.rpc('admin_find_students', { p_query: '', p_slug: slug })), import('./tasks.js?v=89'), sb.rpc('admin_links'), import('./draw.js?v=89')]);
  if (hash !== location.hash) return;
  const link = links?.find((l) => l.slug === slug), finished = students.filter(finishedAll).length;
  app().innerHTML = `<p><a class="link" href="#/admin/links">← ${t('back')}</a></p>
    <section class="surface pad"><div class="row between"><h2>${esc(link?.name || students[0]?.link_name || '')}</h2>
      ${refreshButton()} ${link ? `<button type="button" class="btn small ghost" id="settings">⚙ ${tr(['Баптау', 'Настроить', 'Settings'])}</button>` : ''}
      ${students.length ? `<button class="btn small" id="csv">${tr(['Excel-ге жүктеу', 'Скачать для Excel', 'Download for Excel'])}</button>` : ''}</div>
      <p>${tr(['Кірген оқушы', 'Вошли', 'Joined'])}: <b>${students.length}</b> · ${link ? `${tr(['Бос промокод', 'Свободных промокодов', 'Unused codes'])}: <b>${Math.max(0, link.max_codes - link.used)}</b> · ` : ''}${tr(['Барлық тестті бітірді', 'Прошли все тесты', 'Finished every test'])}: <b>${finished}</b></p>
      <p><a class="btn primary" href="#/admin/draw/${esc(slug)}">${tr(['Рандомайзер', 'Рандомайзер', 'Random draw'])}</a> <span class="muted">${tr(['Тестті бітіргендердің арасынан кездейсоқ таңдайды', 'Случайный выбор среди прошедших все тесты', 'Picks at random among those who finished'])}</span></p><div id="settings-place"></div>
      ${students.length ? `<ul class="list">${students.map((s, i) => studentRow(s, i)).join('')}</ul>` : `<p class="muted">${t('nothing_yet')}</p>`}</section>
    ${students.length ? `<section class="surface pad">${taskFormHtml(tr([`Осы ${students.length} оқушының бәріне тапсырма`, `Задание для всех (${students.length})`, `A task for all ${students.length} students`]))}</section>` : ''}`;
  bindRefresh(() => adminLinkStudents(slug));
  if (link) $('#settings').onclick = () => linkSettings($('#settings-place'), link, () => { if (hash === location.hash) adminLinkStudents(slug).catch(fail); });
  app().querySelectorAll('[data-del]').forEach((button) => (button.onclick = () => {
    const s = students[button.dataset.del];
    askDeleteCode(button.closest('li'), s.code, [s.first_name, s.last_name].filter(Boolean).join(' '), () => { if (hash === location.hash) adminLinkStudents(slug).catch(fail); });
  }));
  if (students.length) bindTaskForm($('.tk-form'), { sb, toast, fail, students: () => students.map((s) => s.id) });
  if (students.length) $('#csv').onclick = async () => {
    let phones;
    try { phones = new Map((await allRows(() => sb.from('student_contacts').select('user_id,phone').order('user_id'))).map((c) => [c.user_id, c.phone])); }
    catch (error) { return fail(error); }
    const head = [['Тегі', 'Фамилия', 'Surname'], ['Аты', 'Имя', 'First name'], ['Мектебі', 'Школа', 'School'], ['Промокод', 'Промокод', 'Code'], ['Біткен тест', 'Пройдено тестов', 'Tests done'], ['Эфирге келісім', 'Согласие на эфир', 'Consent for air'], ['Телефоны', 'Телефон', 'Phone']];
    saveFile('bagyt-oqushylar.csv', [head.map((h) => csvCell(tr(h))), ...students.map((s) => [s.last_name, s.first_name, s.school, s.code,
      `${s.done.length} (${s.tests?.length ?? ''})`, s.live_ok ? tr(['иә', 'да', 'yes']) : tr(['жоқ', 'нет', 'no']), phones.get(s.id)?.slice(1)].map(csvCell))].map((line) => line.join(';')).join('\r\n'));
  };
}

async function adminDraw(slug) {
  const hash = location.hash;
  const [{ drawPage }, { data: links, error }] = await Promise.all([import('./draw.js?v=89'), sb.rpc('admin_links')]);
  if (hash !== location.hash) return;
  if (error) throw error;
  await drawPage(app(), { slug, name: links.find((l) => l.slug === slug)?.name || '', toast, here: () => hash === location.hash,
    load: () => allRows(() => sb.rpc('admin_find_students', { p_query: '', p_slug: slug })) });
}

const codesSite = (hash) => ({ sb, me: state.me, toast, fail, allRows, agesOf, fmtDate, days: DAYS, refreshButton: refreshButton(), bindRefresh, deleteButton, askDelete, askDeleteCode, here: () => hash === location.hash });
async function adminPerson() {
  const hash = location.hash;
  const { codeFolders } = await import('./code-folders.js?v=195');
  if (hash !== location.hash) return;
  app().innerHTML = `${adminHead('person')}<div id="cc"></div>`;
  await codeFolders($('#cc'), { mode: 'person' }, codesSite(hash));
}

async function adminAleuet() {
  const hash = location.hash;
  const { aleuetAdmin } = await import('./aleuet-admin.js?v=195');
  if (hash !== location.hash) return;
  app().innerHTML = `<div class="al"><h1><a href="#/admin" aria-label="${t('back')}">←</a> ÄLEUET</h1><div id="stats"></div><div id="cc"></div></div>`;
  const site = codesSite(hash);
  // The numbers come beside the codes: if they fail, the codes still work.
  let renew;
  import('./aleuet-stats.js?v=189').then(({ aleuetStats }) => aleuetStats($('#stats'), site)).then((again) => { renew = again; }).catch(console.warn);
  site.renewStats = () => renew?.().catch(console.warn);
  await aleuetAdmin($('#cc'), site);
}

async function adminCounselors() {
  const hash = location.hash;
  const { counselorList } = await import('./counselor-invite.js?v=195');
  if (hash !== location.hash) return;
  app().innerHTML = `${adminHead('counselor')}<div id="cc"></div>`;
  await counselorList($('#cc'), codesSite(hash));
}

async function qabiletResult(id, ofCounselor) {
  const hash = location.hash;
  const [{ data: owner }, { data: sessions, error }, { data: contact }, resources, { testReport }, { sectionHtml, bindReport }, { comboBox, bindCombos }] = await withDeadline(Promise.all([
    sb.from('profiles').select('id,first_name,last_name,last_initial,counselor_id').eq('id', id).maybeSingle(),
    sb.from('test_sessions').select('*').eq('user_id', id).eq('test_key', 'qabilet').eq('status', 'completed').order('completed_at', { ascending: false }).limit(1),
    sb.from('student_contacts').select('phone').eq('user_id', id).maybeSingle(),
    loadTestResources(), import('./insight/report.js?v=198'), import('./insight/blocks.js?v=190'), import('./insight/combo-box.js?v=190')]), 20000);
  if (hash !== location.hash) return;
  if (error) throw error;
  const sess = sessions[0], back = !ofCounselor ? '#/admin/qabilet' : state.me.role === 'admin' ? '#/admin/counselor/' + (owner?.counselor_id || id) : '#/counselor/codes';
  if (!owner || !sess?.result?.rank) { app().innerHTML = `<p>${t('not_found')}</p><a class="link" href="${back}">← ${t('back')}</a>`; return; }
  const report = await testReport('qabilet', sess, resources, owner);
  if (hash !== location.hash) return;
  app().innerHTML = `<div class="consultation"><p><a class="link" href="${back}">← ${t('back')}</a></p>
    <div class="page-head"><h1>${esc([owner.first_name, owner.last_name].filter(Boolean).join(' '))}</h1><span class="badge">ÄLEUET · ${fmtDate(sess.completed_at)}</span></div>
    <p class="row"><button type="button" class="btn primary" id="dl">${tr(PDF_LABEL)}</button>${contact ? ` <a class="btn ghost" href="tel:${esc(contact.phone)}">${esc(contact.phone)}</a>` : ''}</p>
    ${report ? (report.page || report.sections).map(sectionHtml).join('') + comboBox(report.combos) : ''}</div>`;
  bindReport(app());
  bindCombos(app());
  if (report?.combos) bindPdf($('#combo-pdf'), report.combos, owner, { date: fmtDate(sess.completed_at), filename: 'BAGYT-ALEUET-kombinaciya.pdf', cover: false });
  if (report) bindPdf($('#dl'), report, owner, { date: fmtDate(sess.completed_at), filename: 'BAGYT-ALEUET.pdf', cover: false });
  else $('#dl').remove();
}

views.admin = async (sub, id) => {
  const me = state.me;
  if (!me) return adminSignIn();
  if (me.role !== 'admin') { location.hash = '#/'; return; }
  const hash = location.hash;
  if (sub === 'find') return adminFind();
  if (sub === 'links') return adminLinks();
  if (sub === 'link') return adminLinkStudents(id);
  if (sub === 'draw') return adminDraw(id);
  if (sub === 'qabilet') return id ? qabiletResult(id) : adminAleuet();
  if (sub === 'person') return adminPerson();
  if (sub === 'counselor' && !id) return adminCounselors();
  // Supabase returns at most 1000 rows at a time, so long lists are read page by page.
  const [people, { data: reqs }, codes] = await Promise.all([
    allRows(() => sb.from('profiles').select('*').order('created_at', { ascending: false }).order('id')),
    sb.from('promo_requests').select('*').eq('status', 'pending').order('created_at'),
    allRows(() => sb.from('promo_codes').select('kind,owner_id,assigned_to,expires_at,revoked').order('code'))]);
  if (hash !== location.hash) return;
  const counselors = (people || []).filter((p) => p.role === 'counselor' || p.role === 'admin');
  const byId = Object.fromEntries((people || []).map((p) => [p.id, p]));
  if (sub === 'counselor') {
    const c = byId[id];
    if (!c) { app().innerHTML = `${adminHead('counselor-one')}<p>${t('not_found')}</p>`; return; }
    const studs = (people || []).filter((p) => p.counselor_id === id);
    app().innerHTML = `${adminHead('counselor-one')}<h2>${displayName(c)} <span class="muted">${c.nickname ? '@' + esc(c.nickname) : ''}</span></h2>
      <div id="cc"></div>
      <details class="surface pad"><summary>${tr(['Оқушылары', 'Ученики', 'Students'])} · ${studs.length}</summary><table class="tbl"><thead><tr><th>${t('first_name')}</th><th>${t('grade')}</th><th>${t('school')}</th><th>${t('city')}</th><th></th><th>${t('a_move')}</th></tr></thead><tbody>
      ${studs.map((s) => `<tr><td>${displayName(s)}</td><td>${s.grade || '—'}</td><td>${esc(s.school || '')}</td><td>${esc(s.city || '')}</td><td>${s.counselor_confirmed ? '✓' : '…'}</td>
        <td><select data-mv="${s.id}"><option value="">—</option>${counselors.filter((x) => x.id !== id).map((x) => `<option value="${x.id}">${displayName(x)} @${esc(x.nickname || '')}</option>`).join('')}</select></td></tr>`).join('') || `<tr><td colspan="6" class="muted">${t('nothing_yet')}</td></tr>`}
      </tbody></table></details>`;
    app().querySelectorAll('[data-mv]').forEach((s) => (s.onchange = async () => {
      if (!s.value) return;
      const { error } = await sb.rpc('admin_move_student', { p_student: s.dataset.mv, p_counselor: s.value });
      error ? fail(error) : route();
    }));
    const { codeFolders } = await import('./code-folders.js?v=195');
    if (hash === location.hash) await codeFolders($('#cc'), { mode: 'counselor', owner: c.id }, codesSite(hash));
    return;
  }
  const count = (role) => (people || []).filter((p) => p.role === role).length;
  app().innerHTML = `
  ${adminHead('')}
  <div id="qabilet-entry"></div>
  <div class="grid4">${['counselor', 'student', 'adult'].map((r) => `<section class="surface pad stat"><p>${t('role_name_' + r)}</p><b>${count(r)}</b></section>`).join('')}
    <section class="surface pad stat"><p>${t('c_codes')}</p><b>${(codes || []).length}</b></section></div>
  <section class="surface pad"><h2>${t('a_requests')}</h2>${reqs?.length ? `<ul class="list">${reqs.map((r) => `
    <li><span><b>${displayName(byId[r.counselor_id])}</b> — ${t('kind_' + r.kind)} × ${r.quantity}<br><span class="muted">${esc(r.note || '')}</span></span>
    <span><button class="btn small primary" data-ap="${r.id}">${t('a_approve')}</button> <button class="btn small ghost" data-rj="${r.id}">${t('a_reject')}</button></span></li>`).join('')}</ul>` : `<p class="muted">${t('nothing_yet')}</p>`}</section>
  <section class="surface pad"><h2>${t('a_counselors')}</h2><table class="tbl"><thead><tr><th>${t('first_name')}</th><th>@</th><th>${t('school')}</th><th>${t('c_students')}</th><th>${t('c_free')}</th><th>${t('a_editor')}</th><th></th></tr></thead><tbody>
    ${counselors.map((c) => `<tr><td>${displayName(c)}</td><td>${esc(c.nickname || '')}</td><td>${esc(c.school || '')}</td>
      <td>${(people || []).filter((p) => p.counselor_id === c.id).length}</td>
      <td>${(codes || []).filter((x) => x.owner_id === c.id && !x.assigned_to).length}</td>
      <td>${c.role === 'admin' ? '★' : `<input type="checkbox" data-ed="${c.id}" ${c.is_editor ? 'checked' : ''}>`}</td>
      <td><a class="btn small primary" href="#/admin/counselor/${c.id}">${tr(['Промокод беру', 'Промокоды', 'Codes'])}</a> <a class="btn small ghost" href="#/chat/${c.id}">${icon('chat', 16)}</a></td></tr>`).join('')}
  </tbody></table></section><div id="admin-pass-place" style="margin-block:16px"></div>`;
  adminPasswordForm($('#admin-pass-place'));
  import('./code-folders.js?v=195').then(({ codesEntry }) => { const place = $('#qabilet-entry'); if (place) return codesEntry(place, { sb, allRows }); }).catch(console.warn);
  app().querySelectorAll('[data-ap]').forEach((b) => (b.onclick = async () => {
    const r = reqs.find((x) => x.id === b.dataset.ap);
    const { error } = r.kind === 'grant' ? await sb.rpc('admin_issue_codes', { p_counselor: r.counselor_id, p_kind: r.kind, p_qty: r.quantity, p_request: r.id })
      : await sb.rpc('admin_issue_counselor_codes', { p_counselor: r.counselor_id, p_tests: r.kind === 'qabilet' ? ['qabilet'] : MAIN_TESTS.map((test) => test.key), p_qty: r.quantity, p_days: 365, p_request: r.id });
    error ? fail(error) : (toast(t('a_issued')), route());
  }));
  app().querySelectorAll('[data-rj]').forEach((b) => (b.onclick = async () => {
    const { error } = await sb.from('promo_requests').update({ status: 'rejected', decided_at: new Date().toISOString() }).eq('id', b.dataset.rj);
    error ? fail(error) : route();
  }));
  app().querySelectorAll('[data-ed]').forEach((c) => (c.onchange = async () => {
    const { error } = await sb.rpc('admin_set_editor', { p_user: c.dataset.ed, p_on: c.checked }); error ? fail(error) : toast(t('saved'));
  }));
};

// ---------------------------------------------------------------- router
let backTo = 0;
async function route() {
  clearInterval(state.chatTimer);
  state.quest?.dispose();
  state.quest = null;
  document.querySelector('.qc-mine')?.remove();
  const [, name = '', a, b, c] = (location.hash || '#/').split('/');
  const isEducation = ['specialties', 'universities', 'abroad', 'applicant', 'grants'].includes(name);
  // The catalogue is open to everyone, also to an account that has not finished signing up.
  const openAnyway = isEducation || name === 'join' || name === 'reset';
  if (needsOnboarding() && name !== 'onboarding' && !openAnyway) { location.hash = '#/onboarding'; return; }
  if (state.me && state.needsCharacter && !needsOnboarding() && name !== 'avatar' && !openAnyway) {
    location.hash = '#/avatar'; return;
  }
  renderShell();
  document.body.classList.toggle('landing', !!document.querySelector('#app > .ld') && !state.me && onHome());
  const view = views[name || 'home'] || views.home;
  const hash = location.hash;
  const isPublic = isEducation || ['', 'home', 'games'].includes(name);
  if (!isPublic && authStatus !== 'ready') {
    const pending = authStatus === 'loading';
    app().innerHTML = `<section class="surface pad"><p role="status">${pending
      ? tr(['Қосылып жатырмыз…', 'Подключение…', 'Connecting…'])
      : tr(['Аккаунтқа кіре алмадық. Бетті қайта ашып көр.', 'Не удалось подключиться к аккаунту. Перезагрузите страницу.', 'Could not connect to your account. Reload the page to try again.'])}</p>${pending ? '' : `<button class="btn primary" id="retry-startup">${tr(['Қайта жүктеу','Перезагрузить','Reload'])}</button>`}</section>`;
    $('#retry-startup')?.addEventListener('click', () => location.reload());
    return;
  }
  if (isEducation && !app().firstElementChild) {
    app().innerHTML = `<section class="surface pad"><p role="status">${tr(['Ашылып жатыр…','Загружаем каталог…','Loading the catalog…'])}</p></section>`;
  }
  const inTests = name === 'test' || name === 'tests' || name === 'consultation';
  if (name === 'cabinet') app().innerHTML = `<section class="surface pad"><p role="status">${tr([
    'Кабинетің ашылып жатыр…', 'Открываем личный кабинет…', 'Opening your account…'
  ])}</p></section>`;
  if (inTests) app().innerHTML = `<section class="surface pad"><p role="status">${tr([
    'Тест ашылып жатыр…', 'Загружаем тест…', 'Loading the test…'
  ])}</p></section>`;
  // Until the new view draws, the old page stays on screen; say so instead of looking frozen.
  const previous = app().firstElementChild;
  const loading = setTimeout(() => {
    if (hash !== location.hash || app().firstElementChild !== previous) return;
    app().innerHTML = `<section class="surface pad" id="route-loading"><p role="status">${tr(['Жүктеліп жатыр…', 'Загружаем…', 'Loading…'])}</p></section>`;
  }, 150);
  try { await view(a, b, c); } catch (e) {
    if (hash !== location.hash) return;
    fail(e);
    if (isEducation) app().innerHTML = `<section class="surface pad"><p>${tr(['Бөлім ашылмады.', 'Каталог не загрузился.', 'The catalog could not load.'])}</p><button class="btn" id="retry-catalog">${tr(['Қайталау','Повторить','Retry'])}</button></section>`;
    $('#retry-catalog')?.addEventListener('click', () => location.reload());
    if (inTests || name === 'cabinet') {
      const message = name === 'cabinet'
        ? tr(['Кабинет ашылмады.', 'Не удалось открыть личный кабинет.', 'Could not open your account.'])
        : tr(['Тест ашылмады.', 'Не удалось загрузить тест.', 'Could not load the test.']);
      app().innerHTML = `<section class="surface pad"><p>${message}</p><button type="button" class="btn primary" id="retry-test">${tr(['Қайталап көру', 'Повторить', 'Try again'])}</button></section>`;
      $('#retry-test').onclick = route;
    }
    if ($('#route-loading')) {
      app().innerHTML = `<section class="surface pad"><p>${tr(['Бет ашылмады. Интернетіңді тексер.', 'Страница не загрузилась. Проверьте интернет.', 'The page could not load. Check your connection.'])}</p><button type="button" class="btn primary" id="retry-route">${tr(['Қайталау', 'Повторить', 'Retry'])}</button></section>`;
      $('#retry-route').onclick = route;
    }
  } finally { clearTimeout(loading); }
  if (hash !== location.hash) return;
  window.scrollTo(0, backTo);
  backTo = 0;
  import('./companion.js?v=89').then(({ companion }) => { if (hash === location.hash) companion(name === 'home' ? '' : name); }).catch(() => {});
}

const googleLogo = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

// ---------------------------------------------------------------- boot
const FLAGS = {
  kk: '<svg viewBox="0 0 30 20" width="26" height="17"><rect width="30" height="20" fill="#00afca"/><circle cx="15" cy="9" r="3.4" fill="#fec50c"/><g stroke="#fec50c" stroke-width=".7">' + Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<line x1="${15 + Math.cos(a) * 4.3}" y1="${9 + Math.sin(a) * 4.3}" x2="${15 + Math.cos(a) * 5.6}" y2="${9 + Math.sin(a) * 5.6}"/>`; }).join('') + '</g><path d="M10 14.5 Q15 12 20 14.5 Q15 13.4 10 14.5Z" fill="#fec50c"/><rect x="1.2" y="1" width="1.6" height="18" fill="none" stroke="#fec50c" stroke-width=".8" stroke-dasharray="1.2 .8"/></svg>',
  ru: '<svg viewBox="0 0 30 20" width="26" height="17"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/></svg>',
  en: '<svg viewBox="0 0 60 40" width="26" height="17"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"/><path d="M30 0V40M0 20H60" stroke="#c8102e" stroke-width="7"/></svg>',
};
const LNAME = { kk: 'Қазақша', ru: 'Русский', en: 'English' };
function drawLang() {
  const l = getLang();
  $('#langBtn').innerHTML = `${FLAGS[l]}<span>${{ kk: 'ҚАЗ', ru: 'РУС', en: 'ENG' }[l]}</span><i>▾</i>`;
  $('#langMenu').innerHTML = ['kk', 'ru', 'en'].map((x) => `<button data-l="${x}" class="${x === l ? 'on' : ''}">${FLAGS[x]}<span>${LNAME[x]}</span></button>`).join('');
  $('#langMenu').querySelectorAll('button').forEach((b) => (b.onclick = () => {
    $('#langMenu').hidden = true; setLang(b.dataset.l);
    if (state.quest && location.hash.startsWith('#/test/')) { renderShell(); state.quest.rerender(); } else route();
  }));
}
$('#langBtn').onclick = (e) => { e.stopPropagation(); $('#langMenu').hidden = !$('#langMenu').hidden; };
document.addEventListener('click', () => { $('#langMenu').hidden = true; });
$('#brand').onclick = () => { document.body.classList.toggle('side-open'); $('#side').classList.toggle('open'); };
$('#theme').onclick = () => { document.body.classList.toggle('dark'); preferences.setItem('bagyt-dark', document.body.classList.contains('dark') ? '1' : ''); };
$('#menu').onclick = () => $('#side').classList.toggle('open');
$('#account').onclick = () => { location.hash = state.me ? '#/cabinet' : '#/auth'; };
$('#search').onkeydown = (e) => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  pageSession.setItem('bagytCatalogSearch', e.currentTarget.value.trim());
  if (location.hash === '#/specialties') route();
  else location.hash = '#/specialties';
};
document.body.classList.toggle('dark', !!preferences.getItem('bagyt-dark'));
setLang(getLang());
// Going back returns to the place in the list where the person left it; a new page opens at its top.
history.scrollRestoration = 'manual';
let pageNumber = history.state?.page ?? 0, lastPage = pageNumber;
const leftAt = new Map();
const stampPage = () => {
  leftAt.set(pageNumber, window.scrollY);
  if (history.state?.page != null) pageNumber = history.state.page;
  else { pageNumber = ++lastPage; history.replaceState({ page: pageNumber }, ''); leftAt.delete(pageNumber); }
  backTo = leftAt.get(pageNumber) ?? 0;
};
history.replaceState({ ...history.state, page: pageNumber }, '');
// A tab may stay open for days, while its pages load parts of a newer release. The number of the live release is asked
// for when the tab comes back into sight and when a page is opened, at most once a minute. If it differs, the new page
// opens with a reload: never by itself, never on leaving a test (its last answers are being sent) or while signing in.
const RELOADED = 'bagyt-reloaded';
let versionAsked = 0, liveVersion;
async function askVersion() {
  if (Date.now() - versionAsked < 60000) return;
  versionAsked = Date.now();
  try { liveVersion = (await (await fetch('version.json', { cache: 'no-store' })).json()).v; } catch { /* Asked again later. */ }
}
const outdated = () => liveVersion && liveVersion !== window.BAGYT_V
  && Date.now() - (+pageSession.getItem(RELOADED) || 0) > 180000;  // for a minute a release may be served in part, so no second try at once
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') askVersion(); });
window.addEventListener('hashchange', async () => {
  stampPage(); $('#side').classList.remove('open'); document.body.classList.remove('side-open');
  const hash = location.hash;
  if (!state.quest && !goTo && !/^#\/(reset|join|onboarding)/.test(hash)) {
    // Pages must open at once: the answer is waited for, briefly, only when the last one is old. Otherwise the next page uses it.
    const old = Date.now() - versionAsked > 600000, asked = askVersion();
    if (old) await Promise.race([asked, new Promise((done) => setTimeout(done, 600))]);
    if (hash !== location.hash) return;
    if (outdated()) { pageSession.setItem(RELOADED, String(Date.now())); location.reload(); return; }
  }
  route();
});

window.BAGYT_APP_READY = true;
route();

async function syncSession(event, session) {
  const changed = (session?.user?.id || null) !== (state.session?.user?.id || null);
  state.session = session;
  if (!session) preferences.removeItem(ME_KEY);
  if (event === 'PASSWORD_RECOVERY') { location.hash = '#/reset'; return; }
  if (!changed) return;
  for (let attempt = 0; attempt < 4; attempt++) {
    try { await withDeadline(loadMe(), 12000); break; } catch (error) { console.warn(error); }
    await new Promise((done) => setTimeout(done, 2000 + Math.random() * 3000));
    if (state.session?.user?.id !== session?.user?.id) return;
  }
  if (state.session?.user?.id !== session?.user?.id) return;
  const invite = preferences.getItem('bagyt-invite');
  const target = state.me
    ? (needsOnboarding() ? '#/onboarding' : invite ? '#/join/' + invite : signedInByCode() ? goTo || homeOfCode() : state.me.role === 'admin' && location.hash === '#/admin' ? '#/admin' : '#/cabinet')
    : '#/';
  if (location.hash === target) route();
  else location.hash = target;
}

// What somebody wrote about a test without a connection goes out later.
function sendWaitingFeedback() {
  if (state.me && preferences.getItem('bagyt-feedback')) import('./aleuet-feedback.js?v=176').then(({ sendFeedback }) => sendFeedback({ sb, preferences, me: state.me.id })).catch(console.warn);
}
addEventListener('online', sendWaitingFeedback);

async function startAuth() {
  try {
    if (!SUPABASE_KEY) throw new Error('Missing Supabase configuration');
    const createClient = await loadSupabase(24000);
    sb = createClient(SUPABASE_URL, SUPABASE_KEY);
    sb.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') return;
      setTimeout(() => syncSession(event, session), 0);
    });
    const { data, error } = await withDeadline(sb.auth.getSession(), 16000);
    if (error) throw error;
    state.session = data.session;
    if (state.session && recallMe()) {
      const before = meSnapshot();
      withDeadline(loadMe(), 12000).then(() => { if (meSnapshot() !== before && !state.quest) route(); }).catch(error => console.warn(error));
    } else if (state.session) {
      try { await withDeadline(loadMe(), 5000); } catch (error) { console.warn(error); }
    } else preferences.removeItem(ME_KEY);
    authStatus = 'ready';
    sendWaitingFeedback();
  } catch (error) {
    authStatus = 'unavailable';
    console.warn(error);
  }
  const name = (location.hash || '#/').split('/')[1];
  if (['specialties','universities','abroad','applicant','grants','games'].includes(name) && !state.me) return;
  if (['', 'home'].includes(name) && !state.me && document.body.classList.contains('landing')) return;
  route();
}
startAuth();

// Once the first page is up, fetch the sections people open next, so they appear without a wait.
window.addEventListener('load', () => setTimeout(async () => {
  if (navigator.connection?.saveData) return;
  try {
    await import('./university-directory.js?v=89');
    await import('./career-catalog60.js?v=89');
    if (state.me) await loadTestResources();
  } catch { /* Each section loads its own files when it is opened. */ }
}, 2500));
