// BAĞYT · career counsellors: the admin's list with invitation links (#/admin/counselor) and the page an invited person
// opens (#/k/SLUG). What app.js owns comes in as `site`.
import { t, tr, getLang } from './i18n.js?v=89';
import { isClean } from './clean.js?v=39';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inviteLink = (slug) => `${location.origin}${location.pathname}#/k/${slug}`;

export async function counselorList(place, site) {
  const { sb, toast, fail, here } = site;
  const load = () => site.allRows(() => sb.rpc('admin_counselors'));
  let rows = await load();
  if (!here()) return;
  place.innerHTML = `<div class="qc-list"></div>
    <section class="surface pad"><h2>${tr(['Жаңа профориентолог шақыру', 'Пригласить профориентолога', 'Invite a counsellor'])}</h2>
      <p class="muted">${tr(['Сілтемені жібересіз. Адам атын жазады да, бірден профориентолог болып кіреді. Бір сілтеме бір адамға арналған.', 'Отправляете ссылку. Человек пишет имя и сразу входит как профориентолог. Одна ссылка для одного человека.', 'You send a link. The person writes a name and is a counsellor at once. One link is for one person.'])}</p>
      <form class="form"><div class="qc-pair"><label>${tr(['Кімге (өзіңізге белгі, міндетті емес)', 'Кому (для себя, необязательно)', 'For whom (for yourself, optional)'])}<input name="note" maxlength="120" autocomplete="off"></label>
        <label>${tr(['Оқушыларына неше промокод бірге берілсін', 'Сколько промокодов дать сразу', 'How many codes to give with it'])}<input name="n" type="number" min="0" max="500" value="10" required></label></div>
        <button class="btn primary">${tr(['Шақыру сілтемесін жасау', 'Создать приглашение', 'Create an invitation'])}</button></form><div class="qc-fresh" role="status"></div></section>`;
  const form = place.querySelector('form'), list = place.querySelector('.qc-list'), fresh = place.querySelector('.qc-fresh');
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(text); } };
  const reload = async () => { const latest = await load(); if (here()) { rows = latest; draw(); } };
  const run = async (button, call) => {
    button.disabled = true;
    const { error } = await call;
    if (error) { button.disabled = false; return fail(error); }
    reload().catch(fail);
  };
  const draw = () => {
    const people = rows.filter((r) => r.id && !r.switched_off), off = rows.filter((r) => r.switched_off), waiting = rows.filter((r) => !r.id);
    const name = (r) => esc([r.first_name, r.last_name].filter(Boolean).join(' ') || r.nickname);
    const login = (r) => (r.login_code ? `<button type="button" class="btn small ghost" data-copy="${esc(r.login_code)}">${tr(['Кіру коды', 'Код входа', 'Sign-in code'])}</button>` : '');
    list.innerHTML = `<section class="surface pad"><h2>${tr(['Қай профориентологқа?', 'Какому профориентологу?', 'To which counsellor?'])}</h2>
      ${people.length ? `<ul class="list qc-people">${people.map((r) => `<li class="wrap"><a href="#/admin/counselor/${r.id}"><b>${name(r)}</b> <span class="muted">${esc([r.nickname && '@' + r.nickname, r.school, r.note].filter(Boolean).join(' · '))}<br>
          ${tr(['берілген промокод', 'выдано промокодов', 'codes given'])}: ${r.given}, ${tr(['ашылғаны', 'открыто', 'opened'])}: ${r.opened}</span></a>
        <span class="qc-do"><a class="btn small primary" href="#/admin/counselor/${r.id}">${tr(['Промокод беру', 'Выдать промокоды', 'Give codes'])}</a>${login(r)}
          <button type="button" class="btn small ghost" data-off="${r.id}">${tr(['Өшіріп қою', 'Отключить', 'Switch off'])}</button></span></li>`).join('')}</ul>` : `<p class="muted">${tr(['Әзірге профориентолог жоқ. Төменнен шақырыңыз.', 'Профориентологов пока нет. Пригласите ниже.', 'No counsellors yet. Invite one below.'])}</p>`}
      ${waiting.length ? `<h3>${tr(['Шақырылғандар, әлі кірмеген', 'Приглашены, ещё не вошли', 'Invited, not in yet'])}</h3><ul class="list">${waiting.map((r) => `<li class="wrap"><span><b>${esc(r.note || site.fmtDate(r.created_at))}</b></span>
        <span class="qc-do"><button type="button" class="btn small primary" data-copy="${inviteLink(r.slug)}">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button><button type="button" class="btn small danger" data-cancel="${r.slug}">${tr(['Қайтарып алу', 'Отозвать', 'Take back'])}</button></span></li>`).join('')}</ul>` : ''}
      ${off.length ? `<h3>${tr(['Өшірулі тұрғандар', 'Отключены', 'Switched off'])}</h3><ul class="list">${off.map((r) => `<li class="wrap"><span><b>${name(r)}</b></span><span class="qc-do"><button type="button" class="btn small" data-on="${r.id}">${tr(['Қайта қосу', 'Включить', 'Switch on'])}</button></span></li>`).join('')}</ul>` : ''}</section>`;
    list.querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copy(b.dataset.copy)));
    list.querySelectorAll('[data-cancel]').forEach((b) => (b.onclick = () => run(b, sb.rpc('admin_cancel_invite', { p_slug: b.dataset.cancel }))));
    list.querySelectorAll('[data-on]').forEach((b) => (b.onclick = () => run(b, sb.rpc('admin_switch_counselor', { p_user: b.dataset.on, p_on: true }))));
    list.querySelectorAll('[data-off]').forEach((b) => (b.onclick = () => site.askDelete(b.closest('li'),
      tr(['Бұл адам енді профориентолог бөлімін де, оқушыларын да көрмейді. Оқушылардың нәтижелері сақталады, кейін қайта қоса аласыз.', 'Этот человек больше не увидит раздел профориентолога и учеников. Результаты учеников останутся, позже можно включить снова.', 'This person will no longer see the counsellor’s section or the students. The results stay, and you can switch the person on again.']),
      [{ soft: true, label: tr(['Иә, өшіріп қою', 'Да, отключить', 'Yes, switch off']), done: tr(['Өшірілді', 'Отключён', 'Switched off']), run: () => sb.rpc('admin_switch_counselor', { p_user: b.dataset.off, p_on: false }) }], () => reload().catch(fail))));
  };
  draw();
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    button.disabled = true;
    try {
      const { data, error } = await sb.rpc('admin_invite_counselor', { p_note: form.note.value, p_codes: +form.n.value });
      if (error) throw error;
      form.note.value = '';
      const url = inviteLink(data);
      await reload();
      if (!here()) return;
      fresh.innerHTML = `<div class="qc-ready"><p><b>${tr(['Дайын. Мына сілтемені жіберіңіз:', 'Готово. Отправьте эту ссылку:', 'Ready. Send this link:'])}</b></p><input readonly value="${esc(url)}">
        <div class="row"><button type="button" class="btn primary" data-do="copy">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>${navigator.share ? `<button type="button" class="btn" data-do="share">${tr(['Жіберу', 'Отправить', 'Send'])}</button>` : ''}</div></div>`;
      fresh.querySelector('[data-do=copy]').onclick = () => copy(url);
      const share = fresh.querySelector('[data-do=share]');
      if (share) share.onclick = () => navigator.share({ text: tr([`Сәлеметсіз бе! «Бағыт» платформасына профориентолог болып мына сілтемемен кіресіз: ${url}`, `Здравствуйте! Войдите на платформу «Бағыт» как профориентолог по ссылке: ${url}`, `Hello! Join Бағыт as a career counsellor by this link: ${url}`]) }).catch(() => {});
    } catch (error) { fail(error); } finally { button.disabled = false; }
  };
}

const CLAIM = 'bagyt-counselor-claim';
const newKey = () => crypto.randomUUID?.() || '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));

/** #/k/SLUG: a name, and the person is a counsellor. */
export async function counselorJoin(root, slug, site) {
  const { sb, here, preferences } = site;
  const { data: state, error } = await site.withDeadline(sb.rpc('counselor_invite_state', { p_slug: slug }), 20000);
  if (!here()) return;
  if (error) throw error;
  if (['admin', 'counselor'].includes(site.me?.role)) {  // joining would replace the session that is open
    root.innerHTML = `<section class="surface pad narrow"><h1>${tr(['Профориентологқа шақыру', 'Приглашение профориентолога', 'Counsellor invitation'])}</h1><p>${state === 'new' ? tr(['Сілтеме жұмыс істеп тұр, оны адамға жібере беріңіз. Өзіңіз байқап көргіңіз келсе, браузердің жасырын терезесінде ашыңыз.', 'Ссылка работает, отправьте её человеку. Чтобы попробовать самому, откройте её в приватном окне.', 'The link works, send it to the person. To try it yourself, open it in a private window.'])
      : tr(['Бұл сілтеме қолданылып қойған.', 'Эта ссылка уже использована.', 'This link has been used.'])}</p><a class="btn primary" href="#/counselor/codes">${t('nav_counselor')} →</a></section>`;
    return;
  }
  if (state !== 'new') {
    root.innerHTML = `<section class="surface pad narrow"><h1>${state === 'used' ? tr(['Бұл сілтеме қолданылып қойған', 'Эта ссылка уже использована', 'This link has been used']) : tr(['Сілтеме табылмады', 'Ссылка не найдена', 'Link not found'])}</h1>
      <p>${tr(['Тіркеліп қойған болсаңыз, кіру кодыңызбен кіріңіз. Кодыңызды ұмытсаңыз, сілтемені жіберген адамнан сұраңыз.', 'Если вы уже зарегистрированы, войдите по своему коду. Если забыли код, спросите того, кто прислал ссылку.', 'If you have joined, sign in with your code. If you forgot it, ask the person who sent the link.'])}</p><a class="btn primary" href="#/auth">${tr(['Кодпен кіру', 'Войти по коду', 'Sign in with the code'])}</a></section>`;
    return;
  }
  root.innerHTML = `<section class="surface pad narrow"><h1>${tr(['Профориентолог болып кіру', 'Вход для профориентолога', 'Join as a career counsellor'])}</h1>
    <p>${tr(['Аты-жөніңізді жазсаңыз болды. Оқушыларыңызға жіберетін промокодтар мен олардың нәтижелері бірден ашылады.', 'Достаточно написать имя. Сразу откроются промокоды для ваших учеников и их результаты.', 'Just write your name. The codes for your students and their results open at once.'])}</p>
    <form class="form"><label>${tr(['Атыңыз', 'Имя', 'First name'])}<input name="first" required maxlength="40" autocomplete="given-name"></label>
      <label>${tr(['Тегіңіз', 'Фамилия', 'Surname'])}<input name="last" required maxlength="60" autocomplete="family-name"></label>
      <label>${tr(['Мектебіңіз не мекемеңіз (міндетті емес)', 'Школа или организация (необязательно)', 'School or organisation (optional)'])}<input name="school" maxlength="120"></label>
      <label class="check"><input type="checkbox" name="ok" required> <span>${tr(['Жеке деректерімнің өңделуіне келісемін. Оқушылардың нәтижелерін бөтен адамға бермеймін.', 'Согласен(на) на обработку моих данных. Результаты учеников не буду передавать посторонним.', 'I agree to the processing of my data and will not pass on students’ results to others.'])}</span></label>
      <button class="btn primary">${tr(['Кіру', 'Войти', 'Join'])}</button><p class="muted" role="status"></p></form></section>`;
  const form = root.querySelector('form'), note = form.querySelector('[role=status]'), button = form.querySelector('button'), label = button.textContent;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    if (!isClean(form.first.value) || !isClean(form.last.value)) { note.textContent = t('bad_words'); return; }
    // The key lets a repeated request from the same device succeed instead of finding the link used.
    let claim;
    try { claim = JSON.parse(preferences.getItem(CLAIM)); } catch { /* A new key is made below. */ }
    if (claim?.slug !== slug) preferences.setItem(CLAIM, JSON.stringify(claim = { slug, key: newKey() }));
    button.disabled = true;
    button.textContent = tr(['Ашылып жатыр…', 'Открываем…', 'Opening…']);
    note.textContent = '';
    try {
      let code;
      for (let attempt = 0; ; attempt++) {
        const { data, error: failed } = await site.withDeadline(sb.rpc('claim_counselor_invite', { p_slug: slug, p_key: claim.key, p_first: form.first.value, p_last: form.last.value, p_school: form.school.value, p_lang: getLang() }), 30000)
          .catch((late) => ({ error: late }));
        if (!failed) { code = data; break; }
        if (/CODE_|FILL_REQUIRED/.test(failed.message) || attempt >= 3) throw failed;
        await new Promise((done) => setTimeout(done, 2000));
      }
      await site.enterByCode(code, note, '#/counselor/codes');
      preferences.removeItem(CLAIM);
    } catch (failed) {
      console.warn(failed);
      note.textContent = /CODE_/.test(failed?.message) ? tr(['Бұл сілтеме қолданылып қойған. Жіберген адамға хабарласыңыз.', 'Эта ссылка уже использована. Напишите тому, кто её прислал.', 'This link has been used. Contact the person who sent it.'])
        : tr(['Ашылмай қалды. Интернетіңізді тексеріп, қайта басыңыз. Жазғаныңыз сақталып тұр.', 'Не получилось. Проверьте интернет и нажмите ещё раз. Данные на месте.', 'It did not work. Check your connection and press again. Your entries are kept.']);
    } finally { button.disabled = false; button.textContent = label; }
  };
}
