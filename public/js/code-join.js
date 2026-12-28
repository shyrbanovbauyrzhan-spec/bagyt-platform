// BAĞYT · the page a person opens from a link with a promo code: #/b/BATCH, one link for many people, each of whom
// takes the next free code, or #/q/CODE, one link for one person. A name, and the first test opens at once.
// What app.js owns comes in as `site`.
import { t, tr, getLang, TESTS } from './i18n.js?v=89';
import { MAIN_TESTS, testName, testQuestionCount } from './test-plan.js?v=89';
import { isClean } from './clean.js?v=39';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ALL_TESTS = [...MAIN_TESTS, ...TESTS.filter((test) => !MAIN_TESTS.includes(test))];

const CLAIM = 'bagyt-qabilet-claim';
const newKey = () => crypto.randomUUID?.() || '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));

/** from: { code } or { batch }. */
export async function personJoin(root, { code, batch }, site) {
  const { sb, here, preferences } = site;
  const { data, error } = await site.withDeadline(batch ? sb.rpc('batch_info', { p_batch: batch }) : sb.rpc('code_info', { p_code: code }), 20000);
  if (!here()) return;
  if (error) throw error;
  const { tests, counselor, student, mine } = data[0] || {}, state = !batch ? data[0].state : !data[0] ? 'none' : data[0].available ? 'new' : 'full';
  const chosen = ALL_TESTS.filter((test) => tests?.includes(test.key)), alone = chosen.length === 1 && chosen[0].key === 'qabilet';
  const start = chosen[0] && '#/test/' + chosen[0].key;
  // A school student is addressed as "сен", an adult as "сіз".
  const say = (adult, young) => tr(student ? young : adult);
  if (['admin', 'counselor'].includes(site.me?.role)) {  // joining would replace the admin's own session
    root.innerHTML = `<section class="surface pad narrow"><h1>${esc(code || tr(['Бұл сілтеме жұмыс істеп тұр', 'Ссылка работает', 'The link works']))}</h1><p>${state === 'new' ? tr(['Сілтемені адамға жібере беріңіз. Өзіңіз байқап көргіңіз келсе, браузердің жасырын терезесінде ашыңыз.', 'Ссылка работает, отправьте её человеку. Чтобы попробовать самому, откройте её в окне инкогнито.', 'The link works, send it to the person. To try it yourself, open it in a private window.'])
      : tr(['Бұл промокодты біреу ашып қойған немесе ол жойылған.', 'Этот промокод уже открыт или удалён.', 'This code has been opened or deleted.'])}</p><a class="btn primary" href="#/${site.me.role === 'counselor' ? 'counselor/codes' : counselor ? 'admin/counselor' : !tests || alone ? 'admin/qabilet' : 'admin/person'}">← ${t('back')}</a></section>`;
    return;
  }
  if (state === 'none') {
    root.innerHTML = `<section class="surface pad narrow"><h1>${batch ? tr(['Сілтеме табылмады', 'Ссылка не найдена', 'Link not found']) : tr(['Промокод табылмады', 'Промокод не найден', 'Code not found'])}</h1><p>${tr(['Сілтеме толық көшірілгенін тексеріңіз немесе оны жіберген адамға хабарласыңыз.', 'Проверьте, что ссылка скопирована полностью, или напишите тому, кто её прислал.', 'Check that the whole link was copied, or contact the person who sent it.'])}</p></section>`;
    return;
  }
  const busy = (button, on, label) => { button.disabled = on; button.textContent = label; };
  if (state === 'used') {
    root.innerHTML = `<section class="surface pad narrow"><h1>${say(['Қайта келдіңіз', 'С возвращением', 'Welcome back'], ['Қайта келдің', 'С возвращением', 'Welcome back'])}</h1><p>${say(['Бұл промокодпен тіркеліп қойған. Өз промокодыңыз болса, тестті тоқтаған жерінен жалғастырыңыз.', 'По этому промокоду уже зарегистрировались. Если он ваш, продолжите тест с того же места.', 'This code is already registered. If it is yours, continue where you stopped.'], ['Бұл промокодпен тіркеліп қойған. Өз промокодың болса, тестті тоқтаған жерінен жалғастыр.', 'По этому промокоду уже зарегистрировались. Если он твой, продолжай тест с того же места.', 'This code has been registered. If it is yours, continue where you stopped.'])}</p>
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
  const returning = `<details class="surface pad" ${state === 'full' ? 'open' : ''}><summary>${say(['Бұрын бастап қойғансыз ба? Жалғастырыңыз', 'Уже начинали? Продолжите', 'Already started? Continue'], ['Бұрын бастап қойғансың ба? Жалғастыр', 'Уже начинал(а)? Продолжи', 'Already started? Continue'])}</summary>
    <form class="form" id="code-form"><label>${say(['Промокодыңыз', 'Ваш промокод', 'Your code'], ['Промокодың', 'Твой промокод', 'Your code'])}${site.codeInput()}</label><button class="btn">${tr(['Жалғастыру', 'Продолжить', 'Continue'])}</button><p class="muted" id="code-note" role="status"></p></form></details>`;
  const bindReturning = () => { if (batch) site.bindCodeForm(root.querySelector('#code-form'), root.querySelector('#code-note')); };
  // The same person on the same device goes on where they stopped; somebody else may start with a code of their own.
  if (mine && site.me && !site.another) {
    const own = await site.ownCode();
    if (!here()) return;
    const name = [site.me.first_name, site.me.last_name].filter(Boolean).join(' ');
    root.innerHTML = `<section class="surface pad narrow"><h1>${say(['Қайта келдіңіз', 'С возвращением', 'Welcome back'], ['Қайта келдің', 'С возвращением', 'Welcome back'])}, ${esc(name)}!</h1>
      <p>${say(['Жауаптарыңыз сақтаулы, тоқтаған жерден жалғастырыңыз.', 'Ваши ответы сохранены, продолжите с того же места.', 'Your answers are saved. Continue where you stopped.'], ['Жауаптарың сақтаулы, тоқтаған жерден жалғастыр.', 'Твои ответы сохранены, продолжай с того же места.', 'Your answers are saved. Continue where you stopped.'])}</p>
      <a class="btn primary" href="${alone ? start : '#/tests'}">${tr(['Жалғастыру', 'Продолжить', 'Continue'])}</a>
      ${state === 'new' ? `<details class="qc-other"><summary>${say(['Мен басқа адаммын', 'Я другой человек', 'I am somebody else'], ['Мен басқа адаммын', 'Я другой человек', 'I am somebody else'])}</summary>
        <p>${tr([`Алдымен ${esc(name)} өз промокодын жазып алсын: <b>${esc(own)}</b>. Кейін тестін сол кодпен жалғастырады.`, `Сначала ${esc(name)} пусть запишет свой промокод: <b>${esc(own)}</b>. По нему можно продолжить тест позже.`, `First let ${esc(name)} write down their code: <b>${esc(own)}</b>. They can continue with it later.`])}</p>
        <button type="button" class="btn">${tr(['Жазып алды, мен бастаймын', 'Записано, начинаю я', 'Done, now it is my turn'])}</button></details>` : ''}</section>`;
    const other = root.querySelector('.qc-other button');
    if (other) other.onclick = () => personJoin(root, { batch }, { ...site, another: true }).catch(site.fail);
    return;
  }
  if (state === 'full') {
    root.innerHTML = `<div class="narrow"><section class="surface pad"><h1>${tr(['Орын бітті', 'Места закончились', 'No places left'])}</h1><p>${say(['Бұл сілтемемен кіретін адам саны толды. Сілтемені жіберген адамға хабарласыңыз.', 'По этой ссылке больше нет мест. Напишите тому, кто её прислал.', 'This link has no places left. Contact the person who sent it.'], ['Бұл сілтемемен кіретін адам саны толды. Сілтемені жіберген адамға жаз.', 'По этой ссылке больше нет мест. Напиши тому, кто её прислал.', 'This link has no places left. Contact the person who sent it.'])}</p></section>${returning}</div>`;
    bindReturning();
    return;
  }
  const withAge = tests?.includes('qabilet');  // ÄLEUET has a version for students and one for adults
  const withPhone = alone && !counselor;  // only the admin sees the number, so it is not asked for a counsellor's people
  const total = chosen.reduce((n, test) => n + testQuestionCount(test), 0);
  root.innerHTML = `<div class="narrow"><section class="surface pad"><h1>${alone ? tr(['ÄLEUET тесті', 'Тест ÄLEUET', 'The ÄLEUET test']) : say(['Өзіңізді таныңыз', 'Узнайте себя', 'Get to know yourself'], ['Өзіңді таны', 'Узнай себя', 'Get to know yourself'])}</h1>
    <p>${alone ? tr(['<b>Ішіңіздегі мүмкіндікті ашыңыз.</b> Әлеует – адамның бойындағы әлі толық ашылмаған мүмкіндік. Бұл тест сізге не оңай келетінін, қай істе күшіңіз көбірек ашылатынын көрсетеді. 204 сұрақ, 45–50 минут. Үзіліс жасап, кейін жалғастыруға болады.', '<b>Раскройте свои возможности.</b> Әлеует по-казахски значит «потенциал». Тест покажет, что даётся вам легко и в каком деле ваша сила раскрывается больше. 204 вопроса, 45–50 минут. Можно прерваться и продолжить позже.', '<b>Find what is inside you.</b> Әлеует is Kazakh for “potential”. The test shows what comes easily to you and where your strength shows most. 204 questions, 45–50 minutes. You can pause and continue later.'])
      : say([`${chosen.length} тест, барлығы ${total} сұрақ. Үзіліс жасап, кейін жалғастыруға болады. Соңында толық профиліңіз ашылады.`, `Тестов: ${chosen.length}, вопросов: ${total}. Можно прерваться и продолжить позже. В конце откроется ваш полный профиль.`, `${chosen.length} tests, ${total} questions. You can pause and continue later. Your full profile opens at the end.`], [`${chosen.length} тест, барлығы ${total} сұрақ. Үзіліс жасап, кейін жалғастыра аласың. Соңында толық профилің ашылады.`, `Тестов: ${chosen.length}, вопросов: ${total}. Можно прерваться и продолжить позже. В конце откроется твой полный профиль.`, `${chosen.length} tests, ${total} questions. You can pause and continue later. Your full profile opens at the end.`])}</p>
    ${alone ? '' : `<p class="muted">${chosen.map((test) => esc(testName(test))).join(' · ')}</p>`}
    <form class="form">
      <label>${say(['Атыңыз', 'Имя', 'First name'], ['Атың', 'Имя', 'First name'])}<input name="first" required maxlength="40" autocomplete="given-name"></label>
      <label>${say(['Тегіңіз', 'Фамилия', 'Surname'], ['Тегің', 'Фамилия', 'Surname'])}<input name="last" required maxlength="60" autocomplete="family-name"></label>
      ${withAge ? `<label>${say(['Жасыңыз', 'Возраст', 'Age'], ['Жасың', 'Возраст', 'Age'])}<input name="age" type="number" inputmode="numeric" required min="7" max="99" autocomplete="off"></label>` : ''}
      ${student ? `<label>${tr(['Мектебің (міндетті емес)', 'Школа (необязательно)', 'School (optional)'])}<input name="school" maxlength="120"></label>`
    : withPhone ? `<label>${tr(['Телефон нөміріңіз', 'Номер телефона', 'Phone number'])}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" required placeholder="+7 7__ ___ __ __"></label>`
    : counselor || batch ? '' : `<label>${tr(['Телефон нөміріңіз (міндетті емес)', 'Номер телефона (необязательно)', 'Phone number (optional)'])}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="+7 7__ ___ __ __"></label>`}
      <label class="check"><input type="checkbox" name="ok" required> <span>${tr(['«Бағыт» платформасы тест нәтижесін дайындау үшін жеке деректерімді өңдеуіне келісемін.', 'Согласен(на) на обработку моих персональных данных платформой «Бағыт» для подготовки результата теста.', 'I agree that Бағыт processes my personal data to prepare my test result.'])}</span></label>
      <button class="btn primary">${tr(['Тестті бастау', 'Начать тест', 'Start the test'])}</button><p class="muted" role="status"></p></form></section>${batch ? returning : ''}</div>`;
  bindReturning();
  const form = root.querySelector('form'), note = root.querySelector('[role=status]'), button = form.querySelector('button'), label = button.textContent;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    if (!isClean(form.first.value) || !isClean(form.last.value)) { note.textContent = t('bad_words'); return; }
    const phone = form.phone ? site.cleanPhone(form.phone.value) : '';  // a counsellor would see a number nowhere, so it is not asked
    if (phone === null || (withPhone && !phone)) {
      note.textContent = withPhone ? tr(['Телефон нөмірін тексеріңізші.', 'Проверьте номер телефона.', 'Check the phone number.']) : tr(['Телефон нөмірін тексеріңізші. Жазғыңыз келмесе, бос қалдырыңыз.', 'Проверьте номер телефона или оставьте поле пустым.', 'Check the phone number, or leave it empty.']);
      form.phone.focus();
      return;
    }
    // The key lets a repeated request from the same device succeed instead of finding its own code used.
    let claim;
    try { claim = JSON.parse(preferences.getItem(CLAIM)); } catch { /* A new key is made below. */ }
    // Another name on the same device is another person and gets a key, and so a code, of their own.
    const who = [batch || code, form.first.value.trim().toLowerCase(), form.last.value.trim().toLowerCase()].join('|');
    if (claim?.who !== who) preferences.setItem(CLAIM, JSON.stringify(claim = { who, key: newKey() }));
    let own;
    busy(button, true, tr(['Тест ашылып жатыр…', 'Открываем тест…', 'Opening the test…']));
    note.textContent = '';
    try {
      for (let attempt = 0; ; attempt++) {
        const { data: made, error: failed } = await site.withDeadline(sb.rpc(withAge ? 'join_with_age' : batch ? 'claim_batch' : 'claim_person_code', { ...(withAge ? { p_batch: batch || null, p_code: code || null, p_age: +form.age.value } : batch ? { p_batch: batch } : { p_code: code }), p_key: claim.key, p_first: form.first.value, p_last: form.last.value, p_lang: getLang(), p_phone: phone, p_school: form.school?.value }), 30000)
          .catch((late) => ({ error: late }));
        if (!failed) { own = made; break; }
        if (/CODE_|BATCH_|FILL_REQUIRED/.test(failed.message) || attempt >= 3) throw failed;
        await new Promise((done) => setTimeout(done, 2000));
      }
      await site.enterByCode(own, note, start);
      preferences.removeItem(CLAIM);
    } catch (failed) {
      console.warn(failed);
      note.textContent = /BATCH_/.test(failed?.message) ? tr(['Осы арада орын бітіп қалды. Сілтемені жіберген адамға хабарласыңыз.', 'Места только что закончились. Напишите тому, кто прислал ссылку.', 'The last place has just been taken. Contact the person who sent the link.'])
        : /CODE_/.test(failed?.message) ? say(['Бұл промокод қолданылып қойған. Сілтемені жіберген адамға хабарласыңыз.', 'Этот промокод уже использован. Напишите тому, кто его прислал.', 'This code has been used. Contact the person who sent it.'], ['Бұл промокод қолданылып қойған. Сілтемені жіберген адамға жаз.', 'Этот промокод уже использован. Напиши тому, кто его прислал.', 'This code has been used. Contact the person who sent it.'])
        : /FILL_REQUIRED/.test(failed?.message) ? t('fill_required')
        : say(['Ашылмай қалды. Интернетіңізді тексеріп, қайта басыңыз. Жазғаныңыз сақталып тұр.', 'Не получилось. Проверьте интернет и нажмите ещё раз. Данные на месте.', 'It did not work. Check your connection and press again. Your entries are kept.'], ['Ашылмай қалды. Интернетіңді тексеріп, қайта бас. Жазғаның сақталып тұр.', 'Не получилось. Проверь интернет и нажми ещё раз. Данные на месте.', 'It did not work. Check your connection and press again. Your entries are kept.']);
    } finally { busy(button, false, label); }
  };
}
