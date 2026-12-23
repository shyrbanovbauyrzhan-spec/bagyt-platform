import { preferences, pageSession, withDeadline, loadSupabase } from './startup.js?v=46';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js?v=39';
import { t, tr, getLang, setLang, TESTS } from './i18n.js?v=39';
import { MAIN_TESTS, testName, canOpenTest, visibleTests, testQuestionCount } from './test-plan.js?v=54';
import { isClean, NICK_RE } from './clean.js?v=39';
import { fl } from './img.js?v=39';
import { art } from './art.js?v=39';
const TART = { anketa: ['map', 'ticket', '#5b8def', '#24499a'], types16: ['compass', 'shield', '#9b7ad8', '#3b2a6b'], gardner: ['globe', 'circle', '#6a5fd8', '#1b1f5c'], klimov: ['mountain', 'square', '#4caf7a', '#1f6f8b'], riasec: ['puzzle', 'hex', '#2fa7a0', '#175e6a'], egogram: ['mask', 'drop', '#e0607e', '#7a2a4b'], enneagram: ['star', 'star', '#3d4f9c', '#141b4d'], motivation: ['flame', 'drop', '#f08a3a', '#9a3a0c'], values: ['diamond', 'gem', '#3bb0c9', '#1d5f8a'], work_prefs: ['briefcase', 'square', '#7d8fa8', '#34465e'], qabilet: ['spark', 'circle', '#f4c765', '#b9841f'] };
const tArt = (k, size) => { const a = TART[k] || ['star', 'circle', '#5b8def', '#24499a']; return art(a[0], { shape: a[1], c1: a[2], c2: a[3], size }); };
import { CHARACTERS, avatarHtml, journey, pickerHtml, setCharacter } from './avatar.js?v=39';
import { coverOf, storyImage, workScene } from './test-stories.js?v=39';
let testsReady;
let testResources;
async function loadTestResources() {
  testsReady ??= import('./test-resources.js?v=65').catch(error => {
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
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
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
    ['#/tests', 'brain', t('nav_tests')],
    ['#/specialties', 'case', t('nav_specialties')],
    ['#/universities', 'uni', t('nav_universities')],
    ['#/applicant', 'uni', tr(['Талапкер', 'Абитуриент', 'Applicants'])],
    ['#/grants', 'chart', t('nav_grants')],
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
  $('#nav').innerHTML = navItems().map(([h, ic, label]) =>
    `<a href="${h}" class="${active(h) ? 'active' : ''}" data-tip="${label}">${icon(ic)}<span>${label}</span></a>`).join('');
  $('#mobile-nav').innerHTML = navItems().filter((x) => ['home', 'brain', 'chat', 'user', 'case'].includes(x[1])).slice(0, 4)
    .map(([h, ic, label]) => `<a href="${h}" class="${active(h) ? 'active' : ''}">${icon(ic, 20)}<span>${label}</span></a>`).join('');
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
    setCharacter(state.species || 'Leopard'); }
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

views.home = async () => {
  let done = [], avXp = 0, access = [];
  const userId = state.me?.id;
  const homeHash = location.hash;
  if (userId) {
    try {
      const [{ data }, { data: av }, codes] = await withDeadline(Promise.all([
        sb.from('test_sessions').select('test_key,status').eq('user_id', userId),
        sb.from('avatars').select('xp').eq('user_id', userId).maybeSingle(),
        myAccess(),
      ]), 3500);
      done = (data || []).filter((s) => s.status === 'completed').map((s) => s.test_key);
      avXp = av?.xp || 0;
      access = codes;
    } catch { /* The home page remains usable without progress totals. */ }
    if (location.hash !== homeHash || state.me?.id !== userId) return;
  }
  const shown = state.me ? visibleTests(state.me.role, access).map(test => test.key) : MAIN_TESTS.map(test => test.key);
  const pct = Math.round(shown.filter(key => done.includes(key)).length / shown.length * 100);
  app().innerHTML = `
  <div class="bento">
    <section class="opening">
      <h1>${t('hero_title')}</h1>
      <a class="gold-action" href="${state.me ? '#/tests' : '#/auth'}">${t('hero_cta')} ${icon('arrow', 19)}</a>
    </section>
    <section class="surface bento-progress">
      <h2>${t('my_progress')}</h2>
      <div class="progress-body">
        <div class="progress-ring" style="--progress:${pct}%"><b>${pct}%</b></div>
        <ul>${shown.map((k) => `<li><span class="${done.includes(k) ? 'complete' : ''}"></span>${testName(TESTS.find((x) => x.key === k))}</li>`).join('')}</ul>
      </div>
    </section>
    <div class="bento-shortcuts">
      ${[['#/tests', 'brain', 'nav_tests', 'tile_tests', 'blue'], ['#/specialties', 'case', 'nav_specialties', 'tile_specialties', 'gold'],
         ['#/universities', 'uni', 'nav_universities', 'tile_universities', 'violet'], ['#/grants', 'chart', 'nav_grants', 'tile_grants', 'sky']]
        .map(([h, ic, a, b, tone]) => `<a class="bento-link tone-${tone}" href="${h}"><span class="tile-icon">${icon(ic, 40)}</span><strong>${t(a)}</strong><small>${t(b)}</small><span class="arrow">${icon('arrow', 18)}</span></a>`).join('')}
    </div>
    <div class="bento-middle">
      ${!state.me || canOpenTest(state.me.role, access, 'qabilet') ? `<section class="bento-qabilet">
        <div class="qabilet-logo">${storyImage(coverOf('qabilet'))}</div>
        <div><h2>QABILET</h2><p>${t('qabilet_lead')}</p><a class="gold-action" href="#/tests">${t('start_test')}</a></div>
      </section>` : ''}
      <section class="surface bento-direction"><h2>${t('my_direction')}</h2>${state.me ? avatarHtml(done.length, avXp) : `<p>${t('my_direction_lead')}</p>`}</section>
    </div>
  </div>`;
};

// ---------- auth
views.auth = async () => {
  if (!sb) { app().innerHTML = `<section class="surface pad"><p>${t('setup_needed')}</p></section>`; return; }
  if (state.me) { location.hash = '#/cabinet'; return; }
  let mode = 'signin';
  const draw = () => {
    app().innerHTML = `
    <section class="surface pad narrow auth">
      <h1>${t('auth_title')}</h1>
      <p class="muted">${t('auth_lead')}</p>
      <button class="btn google" id="g">${googleLogo} ${t('with_google')}</button>
      <div class="sep"><span>${t('or_email')}</span></div>
      <form id="f" class="form">
        <label>${t('email')}<input type="email" name="email" required autocomplete="email"></label>
        <label>${t('password')}<input type="password" name="password" minlength="8" required autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}"></label>
        <button class="btn primary">${mode === 'signup' ? t('create_account') : t('sign_in')}</button>
      </form>
      <p class="row"><button class="link" id="sw">${mode === 'signup' ? t('have_account') : t('no_account')}</button>
      <button class="link" id="fg">${t('forgot')}</button></p>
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
    $('#sw').onclick = () => { mode = mode === 'signup' ? 'signin' : 'signup'; draw(); };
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
      const label = submit.textContent;
      const email = form.email.value.trim(), password = form.password.value;
      submit.disabled = true;
      submit.textContent = tr(['Қосылып жатырмыз…', 'Подключение…', 'Connecting…']);
      try {
        const signingUp = mode === 'signup';
        const request = signingUp
          ? sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
          : sb.auth.signInWithPassword({ email, password });
        const { data, error } = await withDeadline(request, 12000);
        if (error) throw error;
        if (signingUp && !data.session) toast(t('confirm_sent'));
      } catch (error) {
        fail(error);
      } finally {
        submit.disabled = false;
        submit.textContent = label;
      }
    };
  };
  draw();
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
  if (!state.me) { location.hash = '#/auth'; return; }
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
    const { error } = await sb.from('avatars').upsert({ user_id: state.me.id, species: b.dataset.c }, { onConflict: 'user_id' });
    if (error) { buttons.forEach((item) => { item.disabled = false; }); return fail(error); }
    buttons.forEach((item) => {
      item.classList.toggle('on', item === b);
      item.setAttribute('aria-pressed', String(item === b));
    });
    state.species = b.dataset.c; state.needsCharacter = false; setCharacter(b.dataset.c); toast(t('saved'));
    setTimeout(() => { location.hash = '#/tests'; }, 600);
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
  <p><button class="btn ghost" id="out">${t('sign_out')}</button></p>`;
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

views.consultation = async (studentId) => {
  if (!state.me) { location.hash = '#/auth'; return; }
  const me = state.me;
  const hash = location.hash;
  const id = studentId || me.id;
  if (id !== me.id && !['admin', 'counselor'].includes(me.role)) { location.hash = '#/tests'; return; }
  const [{ data: owner, error: profileError }, { data: sessions, error }, resources, { fullReport }] =
    await withDeadline(Promise.all([
      id === me.id ? { data: me } : sb.from('profiles').select('id,first_name,last_initial,counselor_id,counselor_confirmed').eq('id', id).maybeSingle(),
      sb.from('test_sessions').select('test_key,status,result,answers,completed_at').eq('user_id', id).eq('status', 'completed').order('completed_at', { ascending: false }),
      loadTestResources(),
      import('./insight/report.js?v=65'),
    ]), 20000);
  if (location.hash !== hash || state.me?.id !== me.id) return;
  if (profileError || error) throw profileError || error;
  if (!owner || (id !== me.id && me.role !== 'admin' && (owner.counselor_id !== me.id || !owner.counselor_confirmed))) {
    app().textContent = t('not_found');
    return;
  }
  const report = await fullReport(sessions || [], resources, owner);
  if (location.hash !== hash || state.me?.id !== me.id) return;
  const back = id === me.id ? '#/tests' : '#/counselor/student/' + encodeURIComponent(id);
  app().innerHTML = `<p><a class="link" href="${back}">← ${t('back')}</a></p>
    <section class="surface pad consultation" style="overflow-wrap:anywhere"><h1>${report.title}</h1><p><b>${displayName(owner)}</b></p>
    ${report.hasResults ? `<p><button type="button" class="btn primary" id="consultation-pdf">${tr(['Қорытындыны PDF жүктеу', 'Скачать итог в PDF', 'Download report PDF'])}</button></p>` : ''}
    ${report.body}</section>`;
  app().querySelectorAll('[data-consult-jump]').forEach(control => control.onclick = () =>
    document.getElementById('consult-page-' + control.dataset.consultJump)?.scrollIntoView({ block: 'start' }));
  const button = $('#consultation-pdf');
  if (button) button.onclick = async () => {
    if (button.disabled) return;
    button.disabled = true;
    const label = button.textContent;
    button.textContent = tr(['PDF дайындалып жатыр…', 'PDF готовится…', 'Preparing PDF…']);
    try {
      const { saveConsultationPdf } = await import('./consultation-pdf.js?v=65');
      const student = [owner.first_name || '—', owner.last_initial ? owner.last_initial + '.' : ''].filter(Boolean).join(' ');
      await saveConsultationPdf(report, student, fmtDate(new Date()));
    } catch (error) { fail(error); }
    finally { button.disabled = false; button.textContent = label; }
  };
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
  const primary = tests.filter(test => MAIN_TESTS.includes(test));
  const extra = tests.filter(test => !MAIN_TESTS.includes(test));
  app().innerHTML = `<div class="page-head"><h1>${t('tests_title')}</h1></div>
    <p class="muted">${tests.length === 1 ? tr([
      'Әзірге анкетаны толтыра бер. Қалған тесттерді профориентологың ашады.',
      'Анкета доступна. Остальные тесты появятся после выдачи доступа.',
      'The questionnaire is available. Other tests appear when access is granted.'
    ]) : t('tests_lead')}</p>
    <div class="test-grid">${(role === 'admin' ? primary : tests).map(renderTest).join('')}</div>
    ${role === 'admin' && extra.length ? `<details class="surface pad" style="margin-top:20px">
      <summary>${tr(['Қосымша тесттер', 'Дополнительные тесты', 'Additional tests'])}</summary>
      <div class="test-grid" style="margin-top:16px">${extra.map(renderTest).join('')}</div></details>` : ''}
    <section class="surface pad" style="margin-top:20px"><h2>${consultationLabel()}</h2>
      <a class="btn primary" href="#/consultation">${tr(['Есепті ашу', 'Открыть отчёт', 'Open report'])}</a></section>`;
};

// ---------- one test (game runner)
// A Supabase query is only sent once it is awaited (or .then is called).
async function autosave(sid, answers, progress) {
  const { error } = await sb.rpc('save_test', { p_session: sid, p_answers: answers, p_progress: progress });
  if (error) console.warn('Autosave failed', error);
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
  const access = key === 'anketa' || role === 'admin' ? [] : await withDeadline(myAccess(), 12000);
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
  const answers = sess?.answers || {};
  const form = key === 'qabilet' ? testResources.qabiletForSession(state.me.role, answers) : def;
  let timer;
  state.quest = testResources.runQuest(app(), form, {
    answers,
    onSave: (answers, progress) => { clearTimeout(timer); timer = setTimeout(() => autosave(sid, answers, progress), 400); },
    onFinish: async (answers, xp) => {
      clearTimeout(timer);
      const result = form.score ? form.score(answers) : { answered: Object.values(answers).filter((v) => v !== null).length };
      await finishTest(sid, answers, result, xp);
      if (!current()) return;
      const { data: fin } = await sb.from('test_sessions').select('*').eq('id', sid).maybeSingle();
      const { count } = await sb.from('test_sessions').select('id', { count: 'exact', head: true }).eq('user_id', state.me.id).eq('status', 'completed');
      state.quest = null;
      showResult(def, fin);
      journey(Math.max(0, (count || 1) - 1), count || 1, xp, tr([def.title.kk, def.title.ru, def.title.en]));
    },
  });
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

const L3 = (o) => (o && typeof o === 'object' && 'kk' in o ? tr([o.kk, o.ru, o.en]) : o);
function types16Result(res) {
  const p = testResources.PORTRAITS[res.code];
  if (!p) return '';
  const bar = (ax) => { const v = res.pct[ax]; const [a, b, what] = testResources.AXES[ax]; const left = v >= 50;
    return `<div class="ax"><small>${L3(what)}</small><div class="ax-row"><b class="${left ? 'win' : ''}">${L3(a)} ${v}%</b><div class="ax-bar"><i style="width:${v}%"></i></div><b class="${left ? '' : 'win'}">${100 - v}% ${L3(b)}</b></div></div>`; };
  return `<section class="t16-hero"><div class="t16-animal">${p.emoji}</div><div><p class="t16-code">${res.code}</p><h1>${L3(p.name)}</h1><p class="big">${L3(p.tag)}</p></div></section>
  <section class="surface pad"><p class="lead">${L3(p.about)}</p>${['EI', 'SN', 'TF', 'JP'].map(bar).join('')}</section>
  <div class="grid2"><section class="surface pad"><h2>💪 ${tr(['Күшті жақтарың', 'Сильные стороны', 'Strengths'])}</h2><ul class="pill-list">${p.strengths.map((x) => `<li>${L3(x)}</li>`).join('')}</ul></section>
  <section class="surface pad"><h2>🌱 ${tr(['Дамытатын тұстарың', 'Зоны роста', 'Growth areas'])}</h2><ul class="pill-list soft">${p.growth.map((x) => `<li>${L3(x)}</li>`).join('')}</ul></section></div>
  <section class="surface pad"><h2>🧭 ${tr(['Саған жақын мамандықтар', 'Близкие тебе профессии', 'Careers that fit you'])}</h2><p>${L3(p.careers)}</p>
  <p class="muted small">${tr(['Бұл нәтиже — бағыт қана. Мамандық таңдау тек бір тестпен шектелмейді: оны басқа тесттермен және профориентологпен бірге талда.', 'Этот результат — лишь ориентир. Выбор профессии не ограничивается одним тестом: обсуди его вместе с другими тестами и профориентологом.', 'This result is a pointer, not a verdict. Choosing a career goes beyond one test — discuss it with your other results and your counselor.'])}</p></section>`;
}

const LVL_NAME = { high: ['Жоғары деңгей', 'Высокий уровень', 'High level'], mid: ['Орташа деңгей', 'Средний уровень', 'Medium level'], low: ['Дамып келе жатқан деңгей', 'Развивающийся уровень', 'Developing level'] };
const ul = (arr) => `<ul class="tips">${arr.map((x) => `<li>${L3(x)}</li>`).join('')}</ul>`;
const GT = {
  what: ['Бұл интеллект не?', 'Что это за интеллект?', 'What is it?'],
  you: ['Сенде қалай көрінеді', 'Как это проявляется у тебя', 'How it shows in you'],
  signs: ['Күнделікті өмірдегі белгілері', 'Признаки в повседневной жизни', 'Everyday signs'],
  dev: ['Қалай дамытуға болады', 'Как развивать', 'How to develop it'],
  study: ['Оқуда қалай пайдаланасың', 'Как использовать в учёбе', 'How to use it when studying'],
};
function gardnerDetail(k, p) {
  const lv = testResources.levelOf(p), d = testResources.DEEP[k];
  return `<div class="g-detail" style="--c:${testResources.INTEL[k].color}"><div class="g-detail-head">${testResources.planetSvg(k, 64)}<div><h3>${L3(testResources.INTEL[k].name)} — ${p}%</h3><span class="tag">${tr(LVL_NAME[lv])}</span></div></div>
    <p><b>${tr(GT.what)}</b> ${L3(testResources.INTEL[k].about)}</p>
    <p><b>${tr(GT.you)}:</b> ${L3(testResources.LEVEL_TEXT[k][lv])}</p>
    <div class="g-cols"><div><h4>${tr(GT.signs)}</h4>${ul(d.signs)}</div><div><h4>${tr(GT.dev)}</h4>${ul(d.develop)}</div><div><h4>${tr(GT.study)}</h4>${ul(d.study)}</div></div></div>`;
}

function gardnerPdf(res, sess) {
  const order = res.top, who = displayName(state.me), date = fmtDate(sess.completed_at);
  const top3 = order.slice(0, 3), low2 = order.slice(-2);
  const head = (n) => `<header class="pdf-top"><b>BAĞYT</b><span>${tr(['Интеллект түрлері', 'Типы интеллекта', 'Multiple intelligences'])}</span><span>${n}</span></header>`;
  const cover = `<section class="pdf-page pdf-cover">
    <div class="pdf-brand">BAĞYT<small>${t('brand_sub')}</small></div>
    <h1>${tr(['Менің галактикам', 'Моя галактика', 'My galaxy'])}</h1>
    <p class="pdf-sub">${tr(['Интеллект түрлері бойынша жеке есеп', 'Личный отчёт по типам интеллекта', 'Personal multiple-intelligences report'])}</p>
    <p class="pdf-who">${who} · ${date}</p>
    <div class="pdf-planets">${order.map((k) => `<div>${testResources.planetSvg(k, Math.round(84 + res.pct[k] * 0.5), false)}<b>${res.pct[k]}%</b><small>${L3(testResources.INTEL[k].name)}</small></div>`).join('')}</div>
    <p class="pdf-intro">${tr([
      'Психолог Говард Гарднердің теориясы бойынша әр адамда бірнеше интеллект түрі бар. Біз оларды 9 планета ретінде көрсеттік: біреулері жарқырап тұр, енді біреулері әлі жанып келеді. Бұл есеп сенің қай жолмен жақсы ойлап, үйренетініңді көрсетеді.',
      'По теории психолога Говарда Гарднера у каждого человека есть несколько видов интеллекта. Мы показали их как 9 планет твоей галактики: одни уже ярко сияют, другие только разгораются. Этот отчёт показывает, как ты лучше всего думаешь и учишься.',
      'According to psychologist Howard Gardner, everyone has several kinds of intelligence. We show them as 9 planets of your galaxy: some already shine, others are still lighting up. This report shows how you think and learn best.'])}</p>
  </section>`;
  const stats = `<section class="pdf-page">${head(2)}
    <h2>${tr(['Сенің интеллект профилің', 'Твой профиль интеллекта', 'Your intelligence profile'])}</h2>
    <div class="pdf-stats"><div class="pdf-radar">${testResources.radarSvg(order.map((k, index) => ({ v: res.pct[k], icon: String(index + 1), color: testResources.INTEL[k].color })), 360)}</div>
      <div class="pdf-summary">
        <div class="ps top"><h3>${tr(['Ең күшті 3 интеллект', 'Три сильнейших интеллекта', 'Top 3 intelligences'])}</h3>${top3.map((k) => `<p><b>${L3(testResources.INTEL[k].name)} — ${res.pct[k]}%</b></p>`).join('')}</div>
        <div class="ps low"><h3>${tr(['Дамыту аймағы', 'Зона развития', 'Growth zone'])}</h3>${low2.map((k) => `<p><b>${L3(testResources.INTEL[k].name)} — ${res.pct[k]}%</b></p>`).join('')}</div>
      </div></div>
    <div class="pdf-cols">${colChart(order, res)}</div>
    <p class="pdf-note">${tr(['Ең айқын көрінетіні', 'Наиболее ярко выражены', 'Most pronounced'])}: <b>${L3(testResources.INTEL[order[0]].name)}</b> ${tr(['және', 'и', 'and'])} <b>${L3(testResources.INTEL[order[1]].name)}</b>.</p>
    <div class="pdf-legend"><span><i style="background:#2fa77a"></i>70–100% · ${tr(LVL_NAME.high)}</span><span><i style="background:#f0a12e"></i>40–69% · ${tr(LVL_NAME.mid)}</span><span><i style="background:#9fb2c9"></i>0–39% · ${tr(LVL_NAME.low)}</span></div>
  </section>`;
  const block = (k) => { const p = res.pct[k], lv = testResources.levelOf(p), d = testResources.DEEP[k];
    return `<article class="pdf-intel" style="--c:${testResources.INTEL[k].color}"><div class="pi-head">${testResources.planetSvg(k, 66, false)}<div><h3>${L3(testResources.INTEL[k].name)}</h3><div class="pi-pct"><div><i style="width:${p}%"></i></div><b>${p}%</b><span class="tag">${tr(LVL_NAME[lv])}</span></div></div></div>
      <p><b>${tr(GT.what)}</b> ${L3(testResources.INTEL[k].about)}</p><p><b>${tr(GT.you)}:</b> ${L3(testResources.LEVEL_TEXT[k][lv])}</p>
      <div class="pi-cols"><div><h4>${tr(GT.signs)}</h4>${ul(d.signs)}</div><div><h4>${tr(GT.dev)}</h4>${ul(d.develop)}</div><div><h4>${tr(GT.study)}</h4>${ul(d.study)}</div></div></article>`; };
  const chunks = []; for (let i = 0; i < order.length; i += 3) chunks.push(order.slice(i, i + 3));
  const detail = chunks.map((ks, n) => `<section class="pdf-page">${head(n + 3)}${n === 0 ? `<h2>${tr(['Әр интеллект туралы', 'О каждом интеллекте', 'About each intelligence'])}</h2>` : ''}${ks.map(block).join('')}</section>`).join('');
  const pPage = chunks.length + 3;
  const portraitPage = `<section class="pdf-page pdf-portrait">${head(pPage)}<h2>${tr(['Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'])}</h2>${portraitHtml(res)}
    <div class="pdf-mini">${order.slice(0, 3).map((k) => `<div style="--c:${testResources.INTEL[k].color}">${testResources.planetSvg(k, 74, false)}<b>${L3(testResources.INTEL[k].name)}</b><small>${res.pct[k]}%</small></div>`).join('')}</div></section>`;
  const end = `<section class="pdf-page pdf-end">${head(pPage + 1)}
    <h2>${tr(['Есіңде болсын', 'Помни', 'Remember'])}</h2>
    <p>${tr(['Интеллект түрлері — тұрақты «жапсырма» емес. Ми өмір бойы дамиды: бүгін әлсіз планетаң ертең ең жарқыны болуы мүмкін. Мамандық таңдау тек бір тестпен шектелмейді — бұл нәтижені басқа тесттермен, анкетаңмен және профориентологпен бірге талда.', 'Типы интеллекта — не постоянный «ярлык». Мозг развивается всю жизнь: сегодняшняя слабая планета завтра может стать самой яркой. Выбор профессии не ограничивается одним тестом — обсуди этот результат вместе с другими тестами, анкетой и профориентологом.', 'Intelligence types are not fixed labels. The brain grows all your life: today’s faint planet may be tomorrow’s brightest. Choosing a career is more than one test — discuss this with your other results, your questionnaire and your counselor.'])}</p>
    <blockquote>${tr(['«Әр адам — данышпан. Бірақ балықты ағашқа өрмелеу қабілетіне қарап бағаласаң, ол өмір бойы өзін ақымақ санайды».', '«Каждый человек — гений. Но если судить рыбу по её способности лазить по деревьям, она всю жизнь будет считать себя глупой».', '“Everybody is a genius. But if you judge a fish by its ability to climb a tree, it will live its whole life believing that it is stupid.”'])}<cite>${tr(['— танымал нақыл сөз', '— известное изречение', '— popular saying'])}</cite></blockquote>
    <p class="pdf-foot">BAĞYT · ${t('brand_sub')} · ${date}</p></section>`;
  return cover + stats + detail + portraitPage + end;
}

const colChart = (order, res) => `<div class="hbars only-narrow">${order.map((k) => `<div class="hbar">${testResources.planetSvg(k, 26, false)}<span class="hb-name">${L3(testResources.INTEL[k].name)}</span><span class="hb-track"><i style="width:${Math.max(res.pct[k], 2)}%;background:${testResources.INTEL[k].color}"></i></span><b>${res.pct[k]}%</b></div>`).join('')}</div><div class="cols only-wide">${order.map((k) => `<div class="col"><b>${res.pct[k]}%</b><div class="col-bar"><i style="height:${Math.max(res.pct[k], 3)}%;background:linear-gradient(${testResources.INTEL[k].color}cc,${testResources.INTEL[k].color})"></i></div><span>${testResources.planetSvg(k, 28, false)}<br>${L3(testResources.INTEL[k].name)}</span></div>`).join('')}</div>`;
const portraitHtml = (res) => testResources.portrait(res, state.me?.first_name || '').map((p) => `<p>${esc(L3(p))}</p>`).join('');
function gardnerResult(res) {
  const order = res.top;
  setTimeout(() => {
    document.querySelectorAll('.g-cell').forEach((c) => (c.onclick = () => {
      document.querySelectorAll('.g-cell').forEach((x) => x.classList.toggle('active', x === c));
      c.classList.remove('boost'); void c.offsetWidth; c.classList.add('boost');
      $('#g-detail').innerHTML = gardnerDetail(c.dataset.k, res.pct[c.dataset.k]);
      $('#g-detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }));
  });
  return `<section class="g-hero"><h1>${tr(['Сенің галактикаң', 'Твоя галактика', 'Your galaxy'])}</h1>
    <p class="g-hint">${tr(['Планетаны бас — сол интеллект туралы толық ақпарат ашылады', 'Нажми на планету — откроется подробное описание интеллекта', 'Tap a planet to see the full description'])}</p>
    <div class="g-grid">${order.map((k, i) => `<button class="g-cell ${i === 0 ? 'active' : ''}" data-k="${k}">
      <span class="g-name">${L3(testResources.INTEL[k].name)}</span>
      <span class="g-orbit">${testResources.planetSvg(k, Math.round(70 + res.pct[k] * 0.55))}</span>
      <span class="g-pct" style="color:${testResources.INTEL[k].color}">${res.pct[k]}%</span></button>`).join('')}</div></section>
  <section class="surface pad" id="g-detail">${gardnerDetail(order[0], res.pct[order[0]])}</section>
  <section class="surface pad"><h2>${tr(['Барлық интеллект түрлері', 'Все типы интеллекта', 'All intelligence types'])}</h2>${colChart(order, res)}
    <p class="muted">${tr(['Ең айқын көрінетіні', 'Наиболее ярко выражены', 'Most pronounced'])}: <b>${L3(testResources.INTEL[order[0]].name)}</b>, <b>${L3(testResources.INTEL[order[1]].name)}</b>.</p></section>
  <section class="surface pad portrait"><h2>${tr(['Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'])}</h2>${portraitHtml(res)}</section>
  <p class="muted small">${tr(['Интеллект түрлері — тұрақты «жапсырма» емес: оларды дамытуға болады. Нәтижені басқа тесттермен бірге талда.', 'Типы интеллекта — не постоянный «ярлык»: их можно развивать. Смотри результат вместе с другими тестами.', 'Intelligence types are not fixed labels — they can grow. Read this together with your other results.'])}</p>`;
}

const resultActions = (key) => `<div class="result-actions no-print">
  <button class="btn primary" id="dl" data-k="${key}">${tr(['Есепті жүктеу (PDF)', 'Скачать отчёт (PDF)', 'Download report (PDF)'])}</button>
  ${state.me?.role === 'admin' ? `<button class="btn ghost" id="retake" data-k="${key}">🔁 ${tr(['Қайта тапсыру (әкімші сынағы)', 'Пройти заново (тест админа)', 'Retake (admin test)'])}</button>` : ''}
  <a class="btn ghost" href="#/consultation">${consultationLabel()}</a>
  <a class="gold-action" href="#/tests">${t('nav_tests')} →</a></div>`;
function bindDownload(def, sess) {
  if (state.me?.role === 'admin') window.__bagytPages = () => (def.key === 'gardner' ? gardnerPdf(sess.result, sess) : def.key === 'klimov' ? klimovPdf(sess.result, sess) : '');
  const b = $('#dl'); if (!b) return;
  b.onclick = async () => {
    const label = b.innerHTML;
    const who = displayName(state.me), date = fmtDate(sess.completed_at);
    let pages;
    if (def.key === 'qabilet' && sess.result?.rank) pages = testResources.qabiletPdf(sess.result, { who, date, name: state.me?.first_name || '' });
    else if (def.profile && sess.result?.pct) pages = testResources.profilePdf(def, sess.result, { who, date, name: state.me?.first_name || '' });
    else if (def.key === 'types16' && sess.result?.code) pages = testResources.t16Pdf(sess.result, { who, date });
    else if (def.key === 'gardner') pages = gardnerPdf(sess.result, sess);
    else if (def.key === 'klimov') pages = klimovPdf(sess.result, sess);
    else {
      const clone = app().cloneNode(true); clone.querySelectorAll('.no-print').forEach((x) => x.remove());
      pages = testResources.simplePages(tr([def.title.kk, def.title.ru, def.title.en]), who, date, clone.innerHTML);
    }
    const name = `BAGYT-${def.key}-${(state.me.first_name || 'report').replace(/[^\p{L}\p{N}]+/gu, '')}.pdf`;
    try { await testResources.downloadPdf(pages, name, (on) => { b.disabled = on; b.innerHTML = on ? '⏳ …' : label; }); }
    catch (e) { fail(e); }
  };
}
function bindRetake() {
  const b = $('#retake'); if (!b) return;
  b.onclick = async () => {
    const def = b.dataset.k === 'qabilet' ? testResources.qabiletForSession(state.me.role) : testResources.DEFS[b.dataset.k];
    const { data: sid, error } = await sb.rpc('start_test', { p_test: b.dataset.k });
    if (error) return fail(error);
    let timer;
    state.quest = testResources.runQuest(app(), def, { answers: {},
      onSave: (answers, progress) => { clearTimeout(timer); timer = setTimeout(() => autosave(sid, answers, progress), 400); },
      onFinish: async (answers, xp) => { clearTimeout(timer); const result = def.score ? def.score(answers) : {}; await finishTest(sid, answers, result, xp); route(); } });
  };
}

// ---------- Klimov result + generic designed PDF ----------
const pTag = (o) => o.map((p) => `<p>${esc(L3(p))}</p>`).join('');
function typeCols(keys, map, res) { return `<div class="cols">${keys.map((k) => `<div class="col"><b>${res.pct[k]}%</b><div class="col-bar"><i style="height:${Math.max(res.pct[k], 3)}%;background:linear-gradient(${map[k].color}cc,${map[k].color})"></i></div><span>${storyImage(workScene(k), 'result-thumb')}<br>${L3(map[k].name)}</span></div>`).join('')}</div>`; }
function klimovDetail(k, res) {
  const T = testResources.KTYPES[k], lv = testResources.K_LEVEL(res.count[k]);
  return `<div class="g-detail" style="--c:${T.color}"><div class="g-detail-head">${storyImage(workScene(k), 'result-thumb')}<div><h3>${L3(T.land)} · ${L3(T.name)} — ${res.pct[k]}%</h3><span class="tag">${tr(LVL_NAME[lv])}</span></div></div>
    <p><b>${tr(['Бұл бағыт', 'Это направление', 'This field'])}:</b> ${L3(T.about)}</p><p><b>${tr(GT.you)}:</b> ${L3(testResources.K_LEVEL_TEXT[lv])}</p>
    <div class="g-cols"><div><h4>${tr(['Қажетті қасиеттер', 'Нужные качества', 'Key qualities'])}</h4>${ul(T.qualities)}</div><div style="grid-column:span 2"><h4>${tr(['Осы бағыттағы мамандықтар', 'Профессии этого направления', 'Careers in this field'])}</h4><p>${L3(T.fields)}</p></div></div></div>`;
}
function bindKlimov(res) {
  const cards = [...app().querySelectorAll('.land-story')];
  cards.forEach((card) => (card.onclick = () => {
    cards.forEach((item) => item.setAttribute('aria-pressed', String(item === card)));
    $('#k-detail').innerHTML = klimovDetail(card.dataset.k, res);
  }));
}

function klimovResult(res) {
  const order = res.top;
  return `<section class="k-hero klimov-map">
    <h1>${tr(['Еңбек бағыттарының картасы', 'Карта направлений труда', 'Map of work interests'])}</h1>
    <p class="g-hint">${tr(['Сипаттамасын оқу үшін бағытты таңда.', 'Выбери направление, чтобы прочитать описание.', 'Choose a field to read its description.'])}</p>
    <div class="klimov-lands">${['N', 'T', 'H', 'S', 'A'].map((k) => `<button class="land-story" data-k="${k}" aria-pressed="${k === order[0]}">
      ${storyImage(workScene(k))}<strong>${L3(testResources.KTYPES[k].land)}</strong><span>${res.count[k]}/16</span></button>`).join('')}</div></section>
  <section class="surface pad" id="k-detail" aria-live="polite">${klimovDetail(order[0], res)}</section>
  <section class="surface pad"><h2>${tr(['Барлық бағыттар', 'Все направления', 'All fields'])}</h2>${typeCols(order, testResources.KTYPES, res)}
    <p class="muted">${tr(['Ұпай әр бағыттағы істі қанша рет таңдағаныңды көрсетеді. Нәтижені мамандықтарды зерттеуге және профориентологпен талқылауға пайдалан.', 'Баллы показывают, сколько раз ты выбирал занятия каждого направления. Используй результат, чтобы изучать профессии и обсудить их с профориентологом.', 'Scores show how often you chose each field. Use them to explore careers and discuss them with your counselor.'])}</p></section>
  <section class="surface pad portrait"><h2>${tr(['Жауаптарыңа шолу', 'Что видно по твоим ответам', 'A closer look at your answers'])}</h2>${pTag(testResources.kPortrait(res, state.me?.first_name || ''))}</section>`;
}
function standardPdf({ title, theme, coverHtml, statsHtml, blocks, portraitParas, sess }) {
  const who = displayName(state.me), date = fmtDate(sess.completed_at);
  const head = (n) => `<header class="pdf-top"><b>BAĞYT</b><span>${title}</span><span>${n}</span></header>`;
  const pages = [`<section class="pdf-page pdf-cover theme-${theme}"><div class="pdf-brand">BAĞYT<small>${t('brand_sub')}</small></div><h1>${title}</h1><p class="pdf-sub">${tr(['Жеке есеп', 'Личный отчёт', 'Personal report'])}</p><p class="pdf-who">${who} · ${date}</p>${coverHtml}</section>`,
    `<section class="pdf-page">${head(2)}${statsHtml}</section>`];
  for (let i = 0; i < blocks.length; i += 3) pages.push(`<section class="pdf-page">${head(pages.length + 1)}${blocks.slice(i, i + 3).join('')}</section>`);
  pages.push(`<section class="pdf-page pdf-portrait">${head(pages.length + 1)}<h2>${tr(['Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'])}</h2>${pTag(portraitParas)}<p class="pdf-foot">BAĞYT · ${t('brand_sub')} · ${date}</p></section>`);
  return pages.join('');
}
function klimovPdf(res, sess) {
  const order = res.top;
  return standardPdf({ sess, theme: 'lands', title: tr([testResources.KLIMOV.title.kk, testResources.KLIMOV.title.ru, testResources.KLIMOV.title.en]),
    coverHtml: `<div class="pdf-lands">${['N', 'T', 'H', 'S', 'A'].map((k) => `<div style="--c:${testResources.KTYPES[k].color};--h:${30 + res.pct[k] * 0.7}%"><span class="land-hill"><span class="land-ic">${storyImage(workScene(k), 'result-thumb')}</span></span><b>${res.count[k]}/16</b><small>${L3(testResources.KTYPES[k].land)}</small></div>`).join('')}</div>
      <p class="pdf-intro">${tr(['Психолог Е. А. Климовтың жіктемесі бойынша кез келген мамандық бес түрлі еңбек нысанының біріне жатады: табиғат, техника, адам, белгі жүйесі немесе көркем бейне. Бұл есеп сені қай бағыт көбірек тартатынын көрсетеді.', 'По классификации психолога Е. А. Климова любая профессия относится к одному из пяти предметов труда: природа, техника, человек, знаковая система или художественный образ. Этот отчёт показывает, какое направление тебя притягивает сильнее.', 'According to psychologist E. A. Klimov, every career relates to one of five objects of work: nature, technology, people, sign systems or artistic images. This report shows which draws you most.'])}</p>`,
    statsHtml: `<h2>${tr(['Бағыттар бойынша нәтиже', 'Результат по направлениям', 'Results by field'])}</h2><div class="pdf-cols">${typeCols(order, testResources.KTYPES, res)}</div>
      <div class="pdf-summary" style="grid-template-columns:1fr 1fr;margin-top:24px"><div class="ps top"><h3>${tr(['Ең жақын бағыт', 'Самое близкое направление', 'Closest field'])}</h3><p><b>${L3(testResources.KTYPES[order[0]].name)}</b><br>${L3(testResources.KTYPES[order[0]].about)}</p></div>
      <div class="ps low"><h3>${tr(['Екінші бағыт', 'Второе направление', 'Second field'])}</h3><p><b>${L3(testResources.KTYPES[order[1]].name)}</b><br>${L3(testResources.KTYPES[order[1]].about)}</p></div></div>`,
    blocks: order.map((k) => `<article class="pdf-intel" style="--c:${testResources.KTYPES[k].color}">${klimovDetail(k, res)}</article>`),
    portraitParas: testResources.kPortrait(res, state.me?.first_name || '') });
}

// The full written analysis is added under the picture result, above the action buttons.
async function addFullAnalysis(def, sess) {
  const hash = location.hash, actions = $('.result-actions');
  if (!actions || !sess.result) return;
  try {
    const { testResultHtml } = await import('./insight/report.js?v=65');
    if (location.hash !== hash || !actions.isConnected) return;
    actions.insertAdjacentHTML('beforebegin', testResultHtml(def.key, sess.result, testResources, state.me?.first_name || ''));
  } catch (error) { console.error(error); }
}
function showResult(def, sess) {
  drawResult(def, sess);
  addFullAnalysis(def, sess);
}
function drawResult(def, sess) {
  if (def.key === 'qabilet' && sess.result?.rank) {
    app().innerHTML = testResources.qabiletView(sess.result, state.me?.first_name || '') + resultActions(def.key);
    testResources.bindQabilet(sess.result); bindRetake(); bindDownload(def, sess);
    return;
  }
  if (def.profile && sess.result?.pct) {
    const careerLink = def.key === 'riasec' ? `<p><a class="btn primary" href="#/specialties/riasec">${tr(['Мамандықтарды зерттеу', 'Посмотреть профессии', 'Explore careers'])}</a></p>` : '';
    app().innerHTML = testResources.profileView(def, sess.result, state.me?.first_name || '') + careerLink + resultActions(def.key);
    testResources.bindProfile(def, sess.result); bindRetake(); bindDownload(def, sess);
    return;
  }
  if (def.key === 'klimov' && sess.result?.count) {
    app().innerHTML = klimovResult(sess.result) + resultActions(def.key); bindKlimov(sess.result); bindRetake(); bindDownload(def, sess);
    return;
  }
  if (def.key === 'gardner' && sess.result?.pct) {
    app().innerHTML = `<div class="report-head print-only"><b>BAĞYT</b> · ${displayName(state.me)} · ${fmtDate(sess.completed_at)}</div>` + gardnerResult(sess.result) + resultActions(def.key); bindRetake(); bindDownload(def, sess);
    return;
  }
  if (def.key === 'types16' && sess.result?.code) {
    app().innerHTML = testResources.t16View(sess.result) + resultActions(def.key); bindRetake(); bindDownload(def, sess);
    return;
  }
  app().innerHTML = `<section class="quest q-level-done">${storyImage(coverOf(def.key), 'q-break-art')}
    <h1>${tr([def.title.kk, def.title.ru, def.title.en])}</h1>
    <p class="big">${icon('star', 18)} ${sess.xp_earned} XP · ✓ ${t('done')}</p>
    </section>
    <section class="surface pad">${answersTable(def, sess.answers)}</section>${resultActions(def.key)}`; bindRetake(); bindDownload(def, sess);
}

// ---------- public education catalogues
views.specialties = async (mode, next, detail) => {
  const hash = location.hash;
  if (/^BM?\d{3}$/.test(mode || '')) {
    const { specGroups, specPage } = await import('./spec/view.js?v=67');
    if (hash !== location.hash) return;
    if (specGroups().some(group => group.code === mode)) {
      const lang = getLang();
      const [profiles, response, maxima, counts] = await Promise.all([
        lang === 'en' ? null : withDeadline(fetch(`./js/spec/profiles/${mode}.json?v=67`).then(response =>
          response.ok ? response.json() : null), 6000).catch(() => null),
        withDeadline(fetch(`./js/spec/eduser/${mode}.json?v=67`).then(response =>
          response.ok ? response.json() : null), 2500).catch(() => null),
        withDeadline(fetch('./js/spec/quota-maxima.json?v=61').then(response =>
          response.ok ? response.json() : {}), 2500).catch(() => ({})),
        withDeadline(fetch('./js/spec/grant-counts.json?v=67').then(response =>
          response.ok ? response.json() : {}), 2500).catch(() => ({})),
      ]);
      if (hash === location.hash) return specPage(app(), mode, response, profiles?.[lang], maxima[mode], counts[mode]);
      return;
    }
  }
  const { careerCatalog } = await import('./career-catalog60.js?v=61');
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
  const { showUniversities } = await import('./university-directory.js?v=64');
  if (hash === location.hash) await showUniversities(app(), id, group);
};
views.applicant = async () => {
  const hash = location.hash;
  const { showApplicant } = await import('./applicant.js?v=61');
  if (hash === location.hash) showApplicant(app());
};
views.grants = async () => {
  const hash = location.hash;
  const ok = state.me && (state.me.role === 'admin' || (await myAccess()).some((c) => c.kind === 'grant'));
  if (hash !== location.hash) return;
  app().innerHTML = `<div class="page-head"><h1>${t('nav_grants')}</h1></div>
    <section class="surface pad"><p>${ok ? t('catalog_soon') : '🔒 ' + t('grant_locked')}</p></section>`;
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
views.counselor = async (sub, id) => {
  const me = state.me;
  if (!me || (me.role !== 'counselor' && me.role !== 'admin')) { location.hash = '#/'; return; }
  if (sub === 'student') return counselorStudent(id);
  const hash = location.hash;
  const tab = sub || 'students';
  const tabs = [['students', t('c_students')], ['codes', t('c_codes')], ['diary', t('c_diary')]];
  const head = `<div class="page-head"><h1>${t('nav_counselor')}</h1></div>
    <nav class="tabs">${tabs.map(([k, l]) => `<a href="#/counselor/${k}" class="${k === tab ? 'active' : ''}">${l}</a>`).join('')}</nav>`;

  if (tab === 'students') {
    let { data: inv } = await sb.from('invites').select('*').eq('counselor_id', me.id).eq('kind', 'student').eq('active', true).limit(1);
    if (!inv?.length) ({ data: inv } = await sb.from('invites').insert({ counselor_id: me.id, kind: 'student' }).select());
    const link = `${location.origin}${location.pathname}#/join/${inv?.[0]?.code || ''}`;
    const [{ data: studs }, { data: groups }] = await Promise.all([
      sb.from('profiles').select('*').eq('counselor_id', me.id).order('created_at', { ascending: false }),
      sb.from('class_groups').select('*').eq('counselor_id', me.id).order('name')]);
    const ids = (studs || []).filter((s) => s.counselor_confirmed).map((s) => s.id);
    const { data: sess } = ids.length ? await sb.from('test_sessions').select('user_id,test_key,status').in('user_id', ids) : { data: [] };
    if (hash !== location.hash) return;
    const doneCount = (uid) => MAIN_TESTS.filter((test) => (sess || []).some((s) => s.user_id === uid && s.test_key === test.key && s.status === 'completed')).length;
    const pending = (studs || []).filter((s) => !s.counselor_confirmed);
    const confirmed = (studs || []).filter((s) => s.counselor_confirmed);
    const byGroup = {};
    confirmed.forEach((s) => { (byGroup[s.class_group_id || ''] ||= []).push(s); });
    app().innerHTML = head + `
    <section class="surface pad invite"><h2>${t('c_invite')}</h2><p class="muted">${t('c_invite_lead')}</p>
      <div class="inline"><input readonly value="${esc(link)}" id="il"><button class="btn" id="cp">${t('copy')}</button></div></section>
    ${pending.length ? `<section class="surface pad"><h2>${t('c_pending')} · ${pending.length}</h2><ul class="list">${pending.map((s) => `
      <li><span>${displayName(s)} <span class="muted">${s.grade ? s.grade + ' · ' : ''}${esc(s.school || '')} · ${esc(s.city || '')}</span></span>
      <span><button class="btn small primary" data-ok="${s.id}">${t('c_confirm')}</button> <button class="btn small ghost" data-no="${s.id}">${t('c_reject')}</button></span></li>`).join('')}</ul></section>` : ''}
    <section class="surface pad"><div class="row between"><h2>${t('c_students')} · ${confirmed.length}</h2>
      <form id="ng" class="inline"><input name="n" placeholder="${t('c_group_name')}" required maxlength="40"><button class="btn small">${t('c_new_group')}</button></form></div>
      ${confirmed.length ? Object.entries(byGroup).map(([gid, list]) => `
        <h3 class="group-h">${esc(groups?.find((g) => g.id === gid)?.name || t('c_no_group'))}</h3>
        <table class="tbl"><thead><tr><th>${t('first_name')}</th><th>${t('grade')}</th><th>${t('school')}</th><th>${t('c_progress')}</th><th>${t('c_groups')}</th><th></th></tr></thead><tbody>
        ${list.map((s) => `<tr><td>${displayName(s)}</td><td>${s.grade || '—'}</td><td>${esc(s.school || '—')}</td>
          <td><div class="mini-bar"><i style="width:${Math.round(doneCount(s.id) / MAIN_TESTS.length * 100)}%"></i></div> ${doneCount(s.id)}/${MAIN_TESTS.length}</td>
          <td><select data-g="${s.id}"><option value="">—</option>${(groups || []).map((g) => `<option value="${g.id}" ${g.id === s.class_group_id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></td>
          <td><a class="btn small" href="#/counselor/student/${s.id}">${t('open')}</a></td></tr>`).join('')}
        </tbody></table>`).join('') : `<p class="muted">${t('nothing_yet')}</p>`}
    </section>`;
    $('#cp').onclick = async () => {
      if (!inv?.[0]?.code) return fail(new Error(tr(['Сілтеме әлі дайын емес. Бетті қайта ашып көріңіз.', 'Ссылка для приглашения пока недоступна.', 'The invite link is not available yet.'])));
      try {
        await navigator.clipboard.writeText(link);
        toast(t('copied'));
      } catch {
        const input = $('#il');
        input.focus();
        input.select();
        input.setSelectionRange(0, input.value.length);
        toast(tr(['Сілтеме белгіленді, көшіріп алыңыз.', 'Ссылка выделена. Скопируйте её.', 'The link is selected. Copy it to share.']));
      }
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

  if (tab === 'codes') {
    const [{ data: codes }, { data: reqs }] = await Promise.all([
      sb.from('promo_codes').select('*').eq('owner_id', me.id).order('created_at', { ascending: false }),
      sb.from('promo_requests').select('*').eq('counselor_id', me.id).order('created_at', { ascending: false }).limit(10)]);
    const holderIds = [...new Set((codes || []).map((c) => c.assigned_to).filter(Boolean))];
    const { data: holders } = holderIds.length ? await sb.from('profiles').select('id,first_name,last_initial').in('id', holderIds) : { data: [] };
    if (hash !== location.hash) return;
    const statusOf = (c) => c.revoked ? 'expired' : !c.assigned_to ? 'free' : Date.parse(c.expires_at) < Date.now() ? 'expired' : 'active';
    const count = (k) => (codes || []).filter((c) => c.kind === k && statusOf(c) === 'free').length;
    app().innerHTML = head + `
    <div class="grid3">${['tests', 'grant', 'qabilet'].map((k) => `<section class="surface pad stat"><p>${t('kind_' + k)} · ${t('c_free')}</p><b>${count(k)}</b></section>`).join('')}</div>
    <section class="surface pad"><h2>${t('c_request')}</h2>
      <form id="rq" class="inline wrap"><select name="k">${['tests', 'grant', 'qabilet'].map((k) => `<option value="${k}">${t('kind_' + k)}</option>`).join('')}</select>
      <input name="q" type="number" min="1" max="500" value="30" aria-label="${t('c_qty')}"><input name="n" placeholder="${t('c_note')}" maxlength="200"><button class="btn primary">${t('c_send_request')}</button></form>
      ${reqs?.length ? `<ul class="list">${reqs.map((r) => `<li><span>${t('kind_' + r.kind)} × ${r.quantity}</span><span class="status ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'bad' : 'wait'}">${t('request_' + r.status)}</span></li>`).join('')}</ul>` : ''}
    </section>
    <section class="surface pad"><h2>${t('c_codes')}</h2>
      ${codes?.length ? `<table class="tbl"><thead><tr><th>Code</th><th></th><th></th><th></th><th></th></tr></thead><tbody>${codes.map((c) => {
        const s = statusOf(c), h = holders?.find((x) => x.id === c.assigned_to);
        return `<tr><td><code>${esc(c.code)}</code></td><td>${t('kind_' + c.kind)}</td><td><span class="status ${s === 'free' ? 'ok' : s === 'active' ? 'wait' : 'bad'}">${t(s === 'free' ? 'c_free' : s === 'active' ? 'c_active' : 'c_expired')}</span></td>
        <td>${h ? displayName(h) : ''}</td><td>${c.expires_at ? fmtDate(c.expires_at) : ''}</td></tr>`; }).join('')}</tbody></table>` : `<p class="muted">${t('nothing_yet')}</p>`}
    </section>`;
    $('#rq').onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const { error } = await sb.from('promo_requests').insert({ counselor_id: me.id, kind: f.k.value, quantity: +f.q.value, note: f.n.value || null });
      error ? fail(error) : (toast(t('c_request_sent')), route());
    };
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
  const [{ data: s }, { data: sess }, { data: codes }, { data: unt }] = await Promise.all([

    sb.from('profiles').select('*').eq('id', id).maybeSingle(),
    sb.from('test_sessions').select('*').eq('user_id', id).order('started_at'),
    sb.from('promo_codes').select('*').eq('assigned_to', id),
    sb.from('unt_scores').select('*').eq('student_id', id).order('created_at', { ascending: false }),
    loadTestResources()]);
  if (location.hash !== hash) return;
  if (!s) { app().innerHTML = `<p>${t('not_found')}</p>`; return; }
  const live = (codes || []).filter((c) => !c.revoked && Date.parse(c.expires_at) > Date.now());
  app().innerHTML = `
  <p><a href="#/counselor/students" class="link">← ${t('back')}</a></p>
  <div class="page-head"><h1>${displayName(s)}</h1><span class="badge">${s.grade ? s.grade + ' · ' : ''}${esc(s.school || '')} · ${esc(s.city || '')}</span></div>
  <p><a class="btn ghost" href="#/consultation/${encodeURIComponent(s.id)}">${consultationLabel()}</a></p>
  <div class="grid2">
    <section class="surface pad"><h2>${t('c_give_access')}</h2>
      ${live.length ? `<ul class="list">${live.map((c) => `<li class="wrap"><b>${t('kind_' + c.kind)}</b><span class="muted">${untilDate(c.expires_at)}</span>
      ${c.code ? `<button type="button" class="btn small ghost" data-share-promo="${esc(c.code)}">${tr(['Кодты жіберу', 'Отправить код', 'Share code'])}</button>` : ''}</li>`).join('')}</ul>` : ''}
      <form id="ga" class="form">
        <label>${t('kind_tests')}/QABILET/${t('kind_grant')}<select name="k">${['tests', 'qabilet', 'grant'].map((k) => `<option value="${k}">${t('kind_' + k)}</option>`).join('')}</select></label>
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
    const url = new URL('#/cabinet', location.href).href;
    const names = TESTS.filter(test => scope.includes(test.key)).map(testName);
    const instruction = tr([
      'Сәлем! BAĞYT-тағы кабинетіңе кіріп, «Промокодым бар» дегенді бас та, мына кодты жаз.',
      'Привет! Войди в личный кабинет BAĞYT и введи код в разделе «У меня есть промокод».',
      'Hi! Sign in to your BAĞYT account and enter the code under “I have a promo code”.',
    ]);
    const message = [instruction, code, names.length ? names.join(' · ') : t('kind_' + kind), url].join('\n');
    if (typeof navigator.share === 'function') {
      try { await navigator.share({ title: 'BAĞYT', text: message }); return; }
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
views.admin = async (sub, id) => {
  const me = state.me;
  if (me?.role !== 'admin') { location.hash = '#/'; return; }
  const hash = location.hash;
  const [{ data: people }, { data: reqs }, { data: codes }] = await Promise.all([
    sb.from('profiles').select('*').order('created_at', { ascending: false }).limit(2000),
    sb.from('promo_requests').select('*').eq('status', 'pending').order('created_at'),
    sb.from('promo_codes').select('kind,owner_id,assigned_to,expires_at,revoked')]);
  if (hash !== location.hash) return;
  const counselors = (people || []).filter((p) => p.role === 'counselor' || p.role === 'admin');
  const byId = Object.fromEntries((people || []).map((p) => [p.id, p]));
  if (sub === 'counselor') {
    const c = byId[id];
    const studs = (people || []).filter((p) => p.counselor_id === id);
    app().innerHTML = `<p><a class="link" href="#/admin">← ${t('back')}</a></p>
      <div class="page-head"><h1>${displayName(c)} <span class="muted">@${esc(c?.nickname || '')}</span></h1></div>
      <section class="surface pad"><table class="tbl"><thead><tr><th>${t('first_name')}</th><th>${t('grade')}</th><th>${t('school')}</th><th>${t('city')}</th><th></th><th>${t('a_move')}</th></tr></thead><tbody>
      ${studs.map((s) => `<tr><td>${displayName(s)}</td><td>${s.grade || '—'}</td><td>${esc(s.school || '')}</td><td>${esc(s.city || '')}</td><td>${s.counselor_confirmed ? '✓' : '…'}</td>
        <td><select data-mv="${s.id}"><option value="">—</option>${counselors.filter((x) => x.id !== id).map((x) => `<option value="${x.id}">${displayName(x)} @${esc(x.nickname || '')}</option>`).join('')}</select></td></tr>`).join('') || `<tr><td colspan="6" class="muted">${t('nothing_yet')}</td></tr>`}
      </tbody></table></section>`;
    app().querySelectorAll('[data-mv]').forEach((s) => (s.onchange = async () => {
      if (!s.value) return;
      const { error } = await sb.rpc('admin_move_student', { p_student: s.dataset.mv, p_counselor: s.value });
      error ? fail(error) : route();
    }));
    return;
  }
  const count = (role) => (people || []).filter((p) => p.role === role).length;
  app().innerHTML = `
  <div class="page-head"><h1>${t('nav_admin')}</h1></div>
  <div class="grid4">${['counselor', 'student', 'adult'].map((r) => `<section class="surface pad stat"><p>${t('role_name_' + r)}</p><b>${count(r)}</b></section>`).join('')}
    <section class="surface pad stat"><p>${t('c_codes')}</p><b>${(codes || []).length}</b></section></div>
  <section class="surface pad"><h2>${t('a_requests')}</h2>${reqs?.length ? `<ul class="list">${reqs.map((r) => `
    <li><span><b>${displayName(byId[r.counselor_id])}</b> — ${t('kind_' + r.kind)} × ${r.quantity}<br><span class="muted">${esc(r.note || '')}</span></span>
    <span><button class="btn small primary" data-ap="${r.id}">${t('a_approve')}</button> <button class="btn small ghost" data-rj="${r.id}">${t('a_reject')}</button></span></li>`).join('')}</ul>` : `<p class="muted">${t('nothing_yet')}</p>`}</section>
  <section class="surface pad"><h2>${t('a_issue')}</h2>
    <form id="is" class="inline wrap"><select name="c">${counselors.map((c) => `<option value="${c.id}">${displayName(c)} @${esc(c.nickname || '')}</option>`).join('')}</select>
    <select name="k">${['tests', 'grant', 'qabilet'].map((k) => `<option value="${k}">${t('kind_' + k)}</option>`).join('')}</select>
    <input name="q" type="number" min="1" max="500" value="10"><button class="btn primary">${t('a_issue')}</button></form></section>
  <section class="surface pad"><h2>${t('a_counselors')}</h2><table class="tbl"><thead><tr><th>${t('first_name')}</th><th>@</th><th>${t('school')}</th><th>${t('c_students')}</th><th>${t('c_free')}</th><th>${t('a_editor')}</th><th></th></tr></thead><tbody>
    ${counselors.map((c) => `<tr><td>${displayName(c)}</td><td>${esc(c.nickname || '')}</td><td>${esc(c.school || '')}</td>
      <td>${(people || []).filter((p) => p.counselor_id === c.id).length}</td>
      <td>${(codes || []).filter((x) => x.owner_id === c.id && !x.assigned_to).length}</td>
      <td>${c.role === 'admin' ? '★' : `<input type="checkbox" data-ed="${c.id}" ${c.is_editor ? 'checked' : ''}>`}</td>
      <td><a class="btn small" href="#/admin/counselor/${c.id}">${t('open')}</a> <a class="btn small ghost" href="#/chat/${c.id}">${icon('chat', 16)}</a></td></tr>`).join('')}
  </tbody></table></section>`;
  app().querySelectorAll('[data-ap]').forEach((b) => (b.onclick = async () => {
    const r = reqs.find((x) => x.id === b.dataset.ap);
    const { error } = await sb.rpc('admin_issue_codes', { p_counselor: r.counselor_id, p_kind: r.kind, p_qty: r.quantity, p_request: r.id });
    error ? fail(error) : (toast(t('a_issued')), route());
  }));
  app().querySelectorAll('[data-rj]').forEach((b) => (b.onclick = async () => {
    const { error } = await sb.from('promo_requests').update({ status: 'rejected', decided_at: new Date().toISOString() }).eq('id', b.dataset.rj);
    error ? fail(error) : route();
  }));
  app().querySelectorAll('[data-ed]').forEach((c) => (c.onchange = async () => {
    const { error } = await sb.rpc('admin_set_editor', { p_user: c.dataset.ed, p_on: c.checked }); error ? fail(error) : toast(t('saved'));
  }));
  $('#is').onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    const { error } = await sb.rpc('admin_issue_codes', { p_counselor: f.c.value, p_kind: f.k.value, p_qty: +f.q.value });
    error ? fail(error) : (toast(t('a_issued')), route());
  };
};

// ---------------------------------------------------------------- router
async function route() {
  clearInterval(state.chatTimer);
  state.quest?.dispose();
  state.quest = null;
  const [, name = '', a, b, c] = (location.hash || '#/').split('/');
  if (state.me && needsOnboarding() && name !== 'onboarding' && name !== 'join' && name !== 'reset') { location.hash = '#/onboarding'; return; }
  if (state.me && state.needsCharacter && name !== 'avatar' && name !== 'join' && name !== 'reset') {
    location.hash = '#/avatar'; return;
  }
  renderShell();
  const view = views[name || 'home'] || views.home;
  const hash = location.hash;
  const isEducation = ['specialties','universities','applicant'].includes(name);
  const isPublic = isEducation || ['', 'home'].includes(name);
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
  if (hash === location.hash) window.scrollTo(0, 0);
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
window.addEventListener('hashchange', () => { $('#side').classList.remove('open'); document.body.classList.remove('side-open'); route(); });

window.BAGYT_APP_READY = true;
route();

async function syncSession(event, session) {
  const changed = (session?.user?.id || null) !== (state.session?.user?.id || null);
  state.session = session;
  if (!session) preferences.removeItem(ME_KEY);
  if (event === 'PASSWORD_RECOVERY') { location.hash = '#/reset'; return; }
  if (!changed) return;
  try { await withDeadline(loadMe()); } catch (error) { console.warn(error); }
  if (state.session?.user?.id !== session?.user?.id) return;
  const invite = preferences.getItem('bagyt-invite');
  const target = state.me
    ? (needsOnboarding() ? '#/onboarding' : invite ? '#/join/' + invite : '#/cabinet')
    : '#/';
  if (location.hash === target) route();
  else location.hash = target;
}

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
  } catch (error) {
    authStatus = 'unavailable';
    console.warn(error);
  }
  const name = (location.hash || '#/').split('/')[1];
  if (['specialties','universities','applicant'].includes(name) && !state.me) return;
  if (['', 'home'].includes(name) && !state.me) return;
  route();
}
startAuth();

// Once the first page is up, fetch the sections people open next, so they appear without a wait.
window.addEventListener('load', () => setTimeout(async () => {
  if (navigator.connection?.saveData) return;
  try {
    await import('./university-directory.js?v=64');
    await import('./career-catalog60.js?v=61');
    if (state.me) await loadTestResources();
  } catch { /* Each section loads its own files when it is opened. */ }
}, 2500));
