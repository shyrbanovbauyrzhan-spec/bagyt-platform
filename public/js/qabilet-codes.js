// BAĞYT · promo codes for the QABILET test alone: the page where the admin gives them out,
// and the page an adult opens from the link (#/q/CODE). What app.js owns comes in as `site`.
import { t, tr, getLang } from './i18n.js?v=83';
import { isClean } from './clean.js?v=39';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = (code) => `${location.origin}${location.pathname}#/q/${code}`;
const message = (code) => tr([
  `Сәлеметсіз бе! QABILET тестін мына сілтемемен өтесіз: ${link(code)}\nПромокодыңыз: ${code}`,
  `Здравствуйте! Тест QABILET можно пройти по ссылке: ${link(code)}\nВаш промокод: ${code}`,
  `Hello! Take the QABILET test by this link: ${link(code)}\nYour code: ${code}`]);
const stageOf = (row) => (row.completed_at ? 'done' : row.activated_at ? 'active' : 'new');
const countOf = (rows) => ({ all: rows.length, active: rows.filter((r) => r.activated_at).length, done: rows.filter((r) => r.completed_at).length });
const load = (site) => site.allRows(() => site.sb.rpc('admin_qabilet_codes'));

const statsHtml = (n) => [[n.all, ['берілді', 'выдано', 'given']], [n.active, ['белсендірілді', 'активировано', 'activated']], [n.done, ['тест өтті', 'прошли тест', 'finished']]]
  .map(([value, label]) => `<span><b>${value}</b> ${tr(label)}</span>`).join('');

/** The large entry at the top of the admin page. */
export async function qabiletEntry(place, site) {
  place.innerHTML = `<a class="surface pad qc-entry" href="#/admin/qabilet"><span><b>${tr(['QABILET тестіне промокод беру', 'Промокоды на тест QABILET', 'QABILET test codes'])}</b>
    <small>${tr(['Бұл промокод тек QABILET тестін ашады', 'Такой промокод открывает только тест QABILET', 'Such a code opens only the QABILET test'])}</small></span><span class="qc-stats"></span><i aria-hidden="true">→</i></a>`;
  try { place.querySelector('.qc-stats').innerHTML = statsHtml(countOf(await load(site))); } catch (error) { console.warn(error); }
}

let show = 'all';
export async function qabiletAdmin(root, site) {
  const { sb, toast, fail, here } = site;
  let rows = await load(site), fresh = [];
  if (!here()) return;
  const date = (v) => site.fmtDate(v);
  root.innerHTML = `${site.head}
    <section class="surface pad"><h2>${tr(['QABILET тестіне промокод беру', 'Выдать промокод на QABILET', 'Give a QABILET code'])}</h2>
      <p class="muted">${tr(['Әр адамға бөлек промокод пен сілтеме жасалады. Адам сілтемені ашып, аты-жөнін жазады да, бірден QABILET тестін бастайды. Басқа тесттер ашылмайды.', 'Для каждого человека создаются свой промокод и ссылка. Он открывает ссылку, пишет имя и сразу начинает QABILET. Другие тесты не открываются.', 'Each person gets a code and a link of their own, writes a name and starts QABILET. No other test opens.'])}</p>
      <form class="form qc-new">
        <label>${tr(['Кімге (міндетті емес, тек өзіңіз көресіз)', 'Кому (необязательно, видите только вы)', 'For whom (optional, only you see it)'])}<input name="note" maxlength="120" autocomplete="off"></label>
        <div class="qc-pair"><label>${tr(['Неше промокод', 'Сколько промокодов', 'How many codes'])}<input name="n" type="number" min="1" max="500" value="1" required></label>
        <label>${tr(['Ашылғаннан кейінгі мерзімі', 'Срок после открытия', 'Valid after opening'])}<select name="d">${site.days.map((d) => `<option value="${d}" ${d === 365 ? 'selected' : ''}>${t('d' + d)}</option>`).join('')}</select></label></div>
        <button class="btn primary">${tr(['Промокод беру', 'Выдать промокод', 'Give a code'])}</button></form>
      <div class="qc-fresh" role="status"></div></section>
    <section class="surface pad"><div class="row between"><h2>${tr(['Берілген промокодтар', 'Выданные промокоды', 'Codes given'])}</h2>${site.refreshButton}</div>
      <div class="qc-filter"></div><div class="qc-list"></div></section>`;
  const form = root.querySelector('.qc-new'), freshBox = root.querySelector('.qc-fresh'), filter = root.querySelector('.qc-filter'), list = root.querySelector('.qc-list');

  const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(text); } };
  const sendButtons = (code) => `<button type="button" class="btn small primary" data-copy="${code}">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>
    ${navigator.share ? `<button type="button" class="btn small" data-share="${code}">${tr(['Жіберу', 'Отправить', 'Send'])}</button>` : ''}`;
  const rowHtml = (r, i) => {
    const stage = stageOf(r), name = [r.first_name, r.last_name].filter(Boolean).join(' ');
    const status = { new: ['wait', tr(['Әлі ашпаған', 'Ещё не открыт', 'Not opened yet'])],
      active: ['wait', tr([`Белсендірілді · ${r.progress || 0}%`, `Активирован · ${r.progress || 0}%`, `Activated · ${r.progress || 0}%`])], done: ['ok', tr(['Тест өтті', 'Прошёл тест', 'Finished'])] }[stage];
    const facts = [name && r.note, name && r.phone, `${tr(['берілді', 'выдан', 'given'])} ${date(r.created_at)}`, r.activated_at && `${tr(['ашты', 'открыт', 'opened'])} ${date(r.activated_at)}`,
      r.completed_at && `${tr(['бітірді', 'завершён', 'finished'])} ${date(r.completed_at)}`].filter(Boolean).map(esc).join(' · ');
    return `<li class="wrap"><span><b>${esc(name || r.note || r.code)}</b>${name || r.note ? ` <span class="qc-code">${r.code}</span>` : ''}<br><span class="muted">${facts}</span></span><span class="status ${status[0]}">${status[1]}</span>
      <span class="qc-do">${stage === 'done' ? `<a class="btn small primary" href="#/admin/qabilet/${r.person}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open the result'])}</a>` : sendButtons(r.code)} ${site.deleteButton(`data-del="${i}"`)}</span></li>`;
  };
  const bindSend = (box) => {
    box.querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copy(link(b.dataset.copy))));
    box.querySelectorAll('[data-share]').forEach((b) => (b.onclick = () => navigator.share({ text: message(b.dataset.share) }).catch(() => {})));
  };
  const draw = () => {
    const n = countOf(rows);
    const kinds = [['all', tr(['Берілді', 'Выдано', 'Given']), n.all], ['new', tr(['Әлі ашпаған', 'Не открыт', 'Not opened']), n.all - n.active],
      ['active', tr(['Белсендірілді', 'Активировано', 'Activated']), n.active], ['done', tr(['Тест өтті', 'Прошли тест', 'Finished']), n.done]];
    filter.innerHTML = kinds.map(([key, label, count]) => `<button type="button" data-show="${key}" aria-pressed="${key === show}"><b>${count}</b>${label}</button>`).join('');
    filter.querySelectorAll('button').forEach((b) => (b.onclick = () => { show = b.dataset.show; draw(); }));
    const shown = rows.map((r, i) => [r, i]).filter(([r]) => show === 'all' || (show === 'active' ? r.activated_at : stageOf(r) === show));
    list.innerHTML = shown.length ? `<ul class="list">${shown.map(([r, i]) => rowHtml(r, i)).join('')}</ul>` : `<p class="muted">${t('nothing_yet')}</p>`;
    bindSend(list);
    list.querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => {
      const r = rows[b.dataset.del];
      site.askDeleteCode(b.closest('li'), r.code, [r.first_name, r.last_name].filter(Boolean).join(' '), () => { if (here()) reload().catch(fail); });
    }));
    freshBox.innerHTML = fresh.length ? `<div class="qc-ready"><p><b>${fresh.length === 1 ? tr(['Промокод дайын. Мына сілтемені жіберіңіз:', 'Промокод готов. Отправьте эту ссылку:', 'The code is ready. Send this link:'])
      : tr([`${fresh.length} промокод дайын. Әр адамға бір сілтемеден жіберіңіз.`, `Готово промокодов: ${fresh.length}. Отправьте каждому свою ссылку.`, `${fresh.length} codes are ready. Send each person their own link.`])}</b></p>
      ${fresh.length === 1 ? `<input readonly value="${esc(link(fresh[0]))}"><div class="row">${sendButtons(fresh[0])}</div>`
      : `<textarea readonly rows="${Math.min(8, fresh.length)}">${fresh.map(link).join('\n')}</textarea><button type="button" class="btn small primary" data-all>${tr(['Бәрін көшіру', 'Скопировать все', 'Copy all'])}</button>`}</div>` : '';
    bindSend(freshBox);
    if (fresh.length > 1) freshBox.querySelector('[data-all]').onclick = () => copy(fresh.map(link).join('\n'));
  };
  const reload = async () => {
    const latest = await load(site);
    if (!here()) return;
    rows = latest;
    fresh = fresh.filter((code) => rows.some((r) => r.code === code));
    draw();
  };
  draw();
  site.bindRefresh(async () => { await reload(); root.querySelector('[data-refresh]').disabled = false; });
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    button.disabled = true;
    try {
      const { data, error } = await sb.rpc('admin_create_qabilet_codes', { p_qty: +form.n.value, p_days: +form.d.value, p_note: form.note.value });
      if (error) throw error;
      fresh = data;
      show = 'all';
      form.note.value = ''; form.n.value = 1;
      await reload();
    } catch (error) { fail(error); } finally { button.disabled = false; }
  };
}

const CLAIM = 'bagyt-qabilet-claim';
const newKey = () => crypto.randomUUID?.() || '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));

/** The page an adult opens from the link: name, an optional phone number, and straight to the test. */
export async function qabiletJoin(root, code, site) {
  const { sb, here, preferences } = site;
  const { data: state, error } = await site.withDeadline(sb.rpc('qabilet_code_state', { p_code: code }), 20000);
  if (!here()) return;
  if (error) throw error;
  if (['admin', 'counselor'].includes(site.me?.role)) {  // joining would replace the admin's own session
    root.innerHTML = `<section class="surface pad narrow"><h1>QABILET · ${esc(code)}</h1><p>${state === 'new' ? tr(['Сілтеме жұмыс істеп тұр, оны адамға жіберіңіз. Өзіңіз байқап көргіңіз келсе, браузердің жасырын терезесінде ашыңыз.', 'Ссылка работает, отправьте её человеку. Чтобы попробовать самому, откройте её в окне инкогнито.', 'The link works, send it to the person. To try it yourself, open it in a private window.'])
      : tr(['Бұл промокодты біреу ашып қойған немесе ол жойылған.', 'Этот промокод уже открыт или удалён.', 'This code has been opened or deleted.'])}</p><a class="btn primary" href="#/admin/qabilet">← ${t('back')}</a></section>`;
    return;
  }
  if (state === 'none') {
    root.innerHTML = `<section class="surface pad narrow"><h1>${tr(['Промокод табылмады', 'Промокод не найден', 'Code not found'])}</h1><p>${tr(['Сілтеме толық көшірілгенін тексеріңіз немесе оны жіберген адамға хабарласыңыз.', 'Проверьте, что ссылка скопирована полностью, или напишите тому, кто её прислал.', 'Check that the whole link was copied, or contact the person who sent it.'])}</p></section>`;
    return;
  }
  const busy = (button, on, label) => { button.disabled = on; button.textContent = label; };
  if (state === 'used') {
    root.innerHTML = `<section class="surface pad narrow"><h1>QABILET</h1><p>${tr(['Бұл промокодпен тіркеліп қойған. Өз промокодыңыз болса, тестті тоқтаған жерінен жалғастырыңыз.', 'По этому промокоду уже зарегистрировались. Если он ваш, продолжите тест с того же места.', 'This code is already registered. If it is yours, continue where you stopped.'])}</p>
      <button type="button" class="btn primary">${tr(['Жалғастыру', 'Продолжить', 'Continue'])}</button><p class="muted" role="status"></p></section>`;
    const button = root.querySelector('button'), note = root.querySelector('[role=status]'), label = button.textContent;
    button.onclick = async () => {
      busy(button, true, tr(['Кіріп жатырмыз…', 'Входим…', 'Signing in…']));
      try { await site.enterByCode(code, note); } catch (failed) {
        console.warn(failed);
        note.textContent = failed?.code === 'invalid_credentials' ? tr(['Бұл промокод басқа аккаунтқа тіркелген. Сол аккаунтыңызбен кіріңіз.', 'Этот промокод привязан к другому аккаунту. Войдите в него.', 'This code belongs to another account. Sign in to that account.'])
          : tr(['Кіре алмадық. Интернетіңізді тексеріп, қайта басып көріңіз.', 'Войти не получилось. Проверьте интернет и нажмите ещё раз.', 'Could not sign in. Check your connection and try again.']);
      } finally { busy(button, false, label); }
    };
    return;
  }
  root.innerHTML = `<section class="surface pad narrow"><h1>${tr(['QABILET тесті', 'Тест QABILET', 'The QABILET test'])}</h1>
    <p>${tr(['34 таланттың қайсысы сізге тән екенін көрсетеді. 204 сұрақ, 45–50 минут. Үзіліс жасап, кейін жалғастыруға болады.', 'Покажет, какие из 34 талантов вам ближе. 204 вопроса, 45–50 минут. Можно прерваться и продолжить позже.', 'Shows which of 34 talents are yours. 204 questions, 45–50 minutes. You can pause and continue later.'])}</p>
    <form class="form">
      <label>${tr(['Атыңыз', 'Имя', 'First name'])}<input name="first" required maxlength="40" autocomplete="given-name"></label>
      <label>${tr(['Тегіңіз', 'Фамилия', 'Surname'])}<input name="last" required maxlength="60" autocomplete="family-name"></label>
      <label>${tr(['Телефон нөміріңіз (міндетті емес)', 'Номер телефона (необязательно)', 'Phone number (optional)'])}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="+7 7__ ___ __ __"></label>
      <label class="check"><input type="checkbox" required> <span>${tr(['«Бағыт» платформасы тест нәтижесін дайындау үшін жеке деректерімді өңдеуіне келісемін.', 'Согласен(на) на обработку моих персональных данных платформой «Бағыт» для подготовки результата теста.', 'I agree that Бағыт processes my personal data to prepare my test result.'])}</span></label>
      <button class="btn primary">${tr(['Тестке кіру', 'Перейти к тесту', 'Go to the test'])}</button><p class="muted" role="status"></p></form></section>`;
  const form = root.querySelector('form'), note = root.querySelector('[role=status]'), button = form.querySelector('button'), label = button.textContent;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    if (!isClean(form.first.value) || !isClean(form.last.value)) { note.textContent = t('bad_words'); return; }
    const phone = site.cleanPhone(form.phone.value);
    if (phone === null) {
      note.textContent = tr(['Телефон нөмірін тексеріңізші. Жазғыңыз келмесе, бос қалдырыңыз.', 'Проверьте номер телефона или оставьте поле пустым.', 'Check the phone number, or leave it empty.']);
      form.phone.focus();
      return;
    }
    // The key lets a repeated request from the same device succeed instead of finding its own code used.
    let claim;
    try { claim = JSON.parse(preferences.getItem(CLAIM)); } catch { /* A new key is made below. */ }
    if (claim?.code !== code) preferences.setItem(CLAIM, JSON.stringify(claim = { code, key: newKey() }));
    busy(button, true, tr(['Тест ашылып жатыр…', 'Открываем тест…', 'Opening the test…']));
    note.textContent = '';
    try {
      for (let attempt = 0; ; attempt++) {
        const { error: failed } = await site.withDeadline(sb.rpc('claim_qabilet_code', { p_code: code, p_key: claim.key, p_first: form.first.value, p_last: form.last.value, p_lang: getLang(), p_phone: phone }), 30000)
          .catch((late) => ({ error: late }));
        if (!failed) break;
        if (/CODE_|FILL_REQUIRED/.test(failed.message) || attempt >= 3) throw failed;
        await new Promise((done) => setTimeout(done, 2000));
      }
      await site.enterByCode(code, note);
      preferences.removeItem(CLAIM);
    } catch (failed) {
      console.warn(failed);
      note.textContent = /CODE_/.test(failed?.message) ? tr(['Бұл промокод қолданылып қойған. Сілтемені жіберген адамға хабарласыңыз.', 'Этот промокод уже использован. Напишите тому, кто его прислал.', 'This code has been used. Contact the person who sent it.'])
        : /FILL_REQUIRED/.test(failed?.message) ? t('fill_required')
        : tr(['Ашылмай қалды. Интернетіңізді тексеріп, қайта басыңыз. Жазғаныңыз сақталып тұр.', 'Не получилось. Проверьте интернет и нажмите ещё раз. Данные на месте.', 'It did not work. Check your connection and press again. Your entries are kept.']);
    } finally { busy(button, false, label); }
  };
}
