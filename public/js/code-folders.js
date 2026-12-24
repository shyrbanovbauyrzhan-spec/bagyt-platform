// BAĞYT · giving promo codes. Codes made together are a folder with one link (#/b/BATCH): everybody who opens the link
// writes a name and starts the tests. The folder shows which codes are opened, by whom, and the results.
// A code made alone gets no folder, only its link (#/q/CODE).
// Three pages use it: QABILET (#/admin/qabilet), chosen tests (#/admin/person) and one counsellor
// (#/admin/counselor/ID for the admin, #/counselor/codes for the counsellor). What app.js owns comes in as `site`.
import { t, tr, TESTS } from './i18n.js?v=84';
import { MAIN_TESTS, testName, testQuestionCount } from './test-plan.js?v=87';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const address = (hash) => `${location.origin}${location.pathname}${hash}`;
const batchLink = (batch) => address('#/b/' + batch), codeLink = (code) => address('#/q/' + code);
const ALL_TESTS = [...MAIN_TESTS, ...TESTS.filter((test) => !MAIN_TESTS.includes(test))];
const namesOf = (keys) => ALL_TESTS.filter((test) => keys.includes(test.key)).map(testName);

const MODES = {
  qabilet: {
    kind: 'qabilet',
    title: ['QABILET тестіне', 'На тест QABILET', 'For the QABILET test'],
    short: ['Бір сілтеме жібересіз. Адам атын жазады, тест бірден ашылады', 'Отправляете одну ссылку. Человек пишет имя, и тест сразу открывается', 'You send one link. The person writes a name and the test opens'],
    message: ['QABILET тестін мына сілтемемен өтесіз', 'Тест QABILET можно пройти по ссылке', 'Take the QABILET test by this link'],
    result: (person) => `#/admin/qabilet/${person}`,
  },
  person: {
    kind: 'tests',
    title: ['Басқа тесттерге', 'На другие тесты', 'For other tests'],
    short: ['Қай тесттер ашылатынын өзіңіз таңдайсыз. Адам атын жазып, тесттерді өтеді, соңында толық профилін көреді', 'Тесты выбираете вы. Человек пишет имя, проходит их и видит свой полный профиль', 'You choose the tests. The person writes a name, takes them and sees a full profile'],
    message: ['Тесттерді мына сілтемемен өтесіз, соңында толық профиліңіз шығады', 'Тесты можно пройти по ссылке, в конце откроется ваш полный профиль', 'Take the tests by this link, your full profile opens at the end'],
    result: (person) => `#/consultation/${person}/person`,
  },
  counselor: {
    title: ['Профориентологқа', 'Профориентологу', 'To a career counsellor'],
    short: ['Мысалы, 10 промокод бересіз. Оқушыларына өзі таратады, нәтижесін екеуіңіз де көресіз', 'Например, 10 промокодов. Он раздаёт их ученикам, результаты видите вы оба', 'For example, 10 codes. The counsellor hands them out, you both see the results'],
    message: ['Тесттерді мына сілтемемен өтесің', 'Тесты можно пройти по ссылке', 'Take the tests by this link'],
    result: (person, tests) => (tests.length === 1 && tests[0] === 'qabilet' ? `#/counselor/qabilet/${person}` : `#/consultation/${person}/codes`),
  },
};
const GROUP = { title: ['Мектепке не үлкен топқа', 'Школе или большой группе', 'To a school or a large group'],
  short: ['Оқушылар мектебін де жазып кіреді, тізімін Excel-ге аласыз, эфирге кездейсоқ таңдау бар', 'Ученики указывают и школу, список скачивается в Excel, есть случайный выбор для эфира', 'Students also write their school, the list opens in Excel, with a random draw for a broadcast'] };

const stageOf = (r) => (!r.activated_at ? 'new' : r.done.length && r.tests.every((key) => r.done.includes(key)) ? 'done' : 'active');
const countOf = (rows) => ({ all: rows.length, used: rows.filter((r) => r.activated_at).length, done: rows.filter((r) => stageOf(r) === 'done').length });
const statsHtml = (n) => [[n.all, ['берілді', 'выдано', 'given']], [n.used, ['ашылды', 'открыто', 'opened']], [n.done, ['бітірді', 'завершили', 'finished']]]
  .map(([value, label]) => `<span><b>${value}</b> ${tr(label)}</span>`).join('');

/** The large entries at the top of the admin page. */
export async function codesEntry(place, site) {
  const entry = (mode, href, m) => `<a class="surface pad qc-entry" data-mode="${mode}" href="${href}"><span><b>${tr(m.title)}</b><small>${tr(m.short)}</small></span><span class="qc-stats"></span><i aria-hidden="true">→</i></a>`;
  place.innerHTML = `<h2>${tr(['Промокод беру: кімге?', 'Выдать промокод: кому?', 'Give codes: to whom?'])}</h2><div class="qc-entries">${entry('qabilet', '#/admin/qabilet', MODES.qabilet)
    + entry('counselor', '#/admin/counselor', MODES.counselor) + entry('person', '#/admin/person', MODES.person) + entry('group', '#/admin/links', GROUP)}</div>`;
  await Promise.all(['qabilet', 'person'].map(async (mode) => {
    try { place.querySelector(`[data-mode=${mode}] .qc-stats`).innerHTML = statsHtml(countOf(await site.allRows(() => site.sb.rpc('admin_codes', { p_kind: MODES[mode].kind })))); } catch (error) { console.warn(error); }
  }));
}

const testsHtml = (adults) => `<details class="qc-choose" ${adults ? 'open' : ''}><summary>${tr(['Қай тесттер ашылады', 'Какие тесты откроются', 'Which tests open'])}: <span class="qc-sum"></span></summary>
  <div class="qc-tests">${ALL_TESTS.map((test) => `<label class="check"><input type="checkbox" name="t" value="${test.key}" ${MAIN_TESTS.includes(test) ? 'checked' : ''}> ${testName(test)} · ${testQuestionCount(test)} ${t('questions')}</label>`).join('')}</div>
  ${adults ? `<p class="muted">${tr(['Анкетада мектеп пен пәндер туралы сұрақтар бар. Ересек адамға керек болмаса, белгісін алып тастаңыз.', 'В анкете есть вопросы о школе и предметах. Если взрослому она не нужна, снимите отметку.', 'The questionnaire asks about school subjects. Untick it if an adult does not need it.'])}</p>` : ''}</details>`;
function bindTests(form) {
  const sum = () => {
    const chosen = ALL_TESTS.filter((test) => form.querySelector(`[name=t][value=${test.key}]`).checked), n = chosen.reduce((all, test) => all + testQuestionCount(test), 0);
    form.querySelector('.qc-sum').textContent = tr([`${chosen.length} тест, ${n} сұрақ`, `тестов: ${chosen.length}, вопросов: ${n}`, `${chosen.length} tests, ${n} questions`]);
  };
  form.querySelector('.qc-tests').onchange = sum;
  sum();
}

const opened = new Set();  // the folders left open, so that coming back from a result finds the same place

/**
 * mode: a key of MODES. owner: the counsellor's id in the counsellor mode.
 * giving: the viewer is the admin, who makes codes; otherwise it is the counsellor, who hands them out.
 */
export async function codeFolders(place, { mode, owner, giving = true }, site) {
  const M = MODES[mode], { sb, toast, fail, here } = site, isAdmin = site.me.role === 'admin';
  const load = () => site.allRows(() => (mode === 'counselor' ? sb.rpc('counselor_codes', { p_counselor: owner }) : sb.rpc('admin_codes', { p_kind: M.kind })));
  let rows = await load(), drawn = false;
  if (!here()) return;
  place.innerHTML = `${giving ? `<section class="surface pad"><h2>${tr(['Промокод беру', 'Выдать промокоды', 'Give codes'])}${mode === 'counselor' ? '' : ': ' + tr(M.title)}</h2>
      <form class="form qc-new"><div class="qc-pair"><label>${tr(['Неше адамға', 'На сколько человек', 'For how many people'])}<input name="n" type="number" min="1" max="500" value="${mode === 'counselor' ? 10 : 1}" required></label>
        ${mode === 'counselor' ? '' : `<label>${tr(['Кімге (мекеме не адам аты, міндетті емес)', 'Кому (организация или человек, необязательно)', 'For whom (an organisation or a person, optional)'])}<input name="note" maxlength="120" autocomplete="off"></label>`}</div>
        ${mode === 'qabilet' ? '' : testsHtml(mode === 'person')}
        <button class="btn primary">${tr(['Промокод беру', 'Выдать промокоды', 'Give codes'])}</button></form><div class="qc-fresh" role="status"></div></section>` : ''}
    <div class="qc-self"></div>
    <div class="row between qc-head"><h2>${tr(['Берілген промокодтар', 'Выданные промокоды', 'Codes given'])}</h2>${site.refreshButton}</div>
    <p class="muted">${tr(['Папканы басып ашсаңыз, ішінде кім кіргені мен нәтижесі тұрады. Папканың бір ғана сілтемесі бар, оны бәріне жібере бересіз.', 'Нажмите на папку, чтобы увидеть, кто вошёл и с каким результатом. У папки одна ссылка, отправляйте её всем.', 'Open a folder to see who joined and the results. A folder has one link for everybody.'])}</p>
    <div class="qc-folders"></div>`;
  const form = place.querySelector('.qc-new'), self = place.querySelector('.qc-self'), box = place.querySelector('.qc-folders');
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(text); } };
  const hello = mode === 'counselor' ? ['Сәлем!', 'Привет!', 'Hi!'] : ['Сәлеметсіз бе!', 'Здравствуйте!', 'Hello!'];
  const message = (url) => tr(hello.map((word, i) => `${word} ${M.message[i]}: ${url}`));

  const rowHtml = (r, alone) => {
    const stage = stageOf(r), name = [r.first_name, r.last_name].filter(Boolean).join(' '), seen = mode !== 'counselor' || r.mine;
    const title = r.own ? (giving ? tr(['Профориентологтың өзі', 'Сам профориентолог', 'The counsellor']) : tr(['Өзіңіз', 'Вы сами', 'Yourself'])) : name;
    const far = r.tests.length === 1 ? (r.progress ? ` · ${r.progress}%` : '') : ` · ${r.done.length}/${r.tests.length} ${tr(['тест', 'тестов', 'tests'])}`;
    const status = { new: ['', tr(['Ашылмаған', 'Не открыт', 'Not opened'])], active: ['wait', tr(['Ашылды', 'Открыт', 'Opened']) + (seen ? far : '')], done: ['ok', tr(['Тестті бітірді', 'Завершил', 'Finished'])] }[stage];
    const facts = [alone && name && r.note, r.phone, r.activated_at && `${tr(['ашты', 'открыт', 'opened'])} ${site.fmtDate(r.activated_at)}`].filter(Boolean).map(esc).join(' · ');
    const result = seen && r.done.length ? `<a class="btn small primary" href="${r.own && !giving ? '#/consultation' : M.result(r.person, r.tests)}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open the result'])}</a>` : '';
    const send = r.own || stage === 'done' ? '' : `<button type="button" class="btn small ghost" data-code="${r.code}">${stage === 'new' ? (alone ? tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link']) : tr(['Жеке сілтемесі', 'Личная ссылка', 'Own link'])) : tr(['Жалғастыру сілтемесі', 'Ссылка для продолжения', 'Link to continue'])}</button>`;
    return `<li class="wrap"><span>${title ? `<b>${esc(title)}</b> <span class="qc-code">${r.code}</span>` : r.note && alone ? `<b>${esc(r.note)}</b> <span class="qc-code">${r.code}</span>` : `<span class="qc-code">${r.code}</span>`}${facts ? `<br><span class="muted">${facts}</span>` : ''}</span>
      <span class="status ${status[0]}">${status[1]}</span><span class="qc-do">${result}${send}${isAdmin ? site.deleteButton(`data-del="${r.code}"`) : ''}</span></li>`;
  };
  const folderHtml = (list) => {
    const [first] = list, n = countOf(list), left = n.all - n.used;
    return `<details class="surface pad qc-folder" data-batch="${first.batch}" ${opened.has(first.batch) ? 'open' : ''}><summary><span><b>${esc(first.note || site.fmtDate(first.created_at))}</b>
        <small class="muted">${first.note ? site.fmtDate(first.created_at) + ' · ' : ''}${namesOf(first.tests).map(esc).join(', ')}</small></span><span class="qc-stats">${statsHtml(n)}</span></summary>
      <div class="qc-link"><label>${left ? tr([`Осы сілтемені бәріне жіберіңіз. Тағы ${left} адам кіре алады.`, `Отправьте эту ссылку всем. Мест осталось: ${left}.`, `Send this link to everybody. Places left: ${left}.`]) : tr(['Орын бітті. Тағы адам кіруі үшін промокод қосыңыз.', 'Места закончились. Добавьте промокоды.', 'No places left. Add codes to let more people in.'])}
          <input readonly value="${esc(batchLink(first.batch))}"></label>
        <div class="row"><button type="button" class="btn primary" data-do="copy">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>
          ${navigator.share ? `<button type="button" class="btn" data-do="share">${tr(['Жіберу', 'Отправить', 'Send'])}</button>` : ''}
          ${isAdmin ? `<button type="button" class="btn ghost" data-do="add">+ ${tr(['Промокод қосу', 'Добавить промокоды', 'Add codes'])}</button>` : ''}</div>
        <form class="inline wrap" data-add hidden><label>${tr(['Тағы неше адамға', 'Ещё на сколько человек', 'For how many more'])} <input name="n" type="number" min="1" max="500" value="10" required></label><button class="btn small primary">${tr(['Қосу', 'Добавить', 'Add'])}</button></form></div>
      <ul class="list">${list.map((r) => rowHtml(r)).join('')}</ul>
      <div class="row qc-foot">${n.all > 1 ? `<button type="button" class="btn small ghost" data-do="codes">${tr(['Жеке сілтемелерін түгел көшіру', 'Скопировать все личные ссылки', 'Copy all the separate links'])}</button>` : ''}
        ${isAdmin && left ? `<button type="button" class="btn small ghost" data-do="close">${tr(['Ашылмағандарын өшіру', 'Удалить неоткрытые', 'Delete those not opened'])}</button>` : ''}</div></details>`;
  };
  const draw = () => {
    const groups = {};
    for (const r of rows) (groups['_' + (r.batch || r.code)] ||= []).push(r);
    const all = Object.values(groups).sort((a, b) => (a[0].created_at < b[0].created_at ? 1 : -1));
    const folders = all.filter((list) => list.length > 1), alone = all.filter((list) => list.length === 1).flat();
    // The counsellor's newest codes are what the page is for, so they are in sight at once.
    if (!drawn && mode === 'counselor' && folders[0]) opened.add(folders[0][0].batch);
    drawn = true;
    box.innerHTML = folders.map(folderHtml).join('') + (alone.length ? `<section class="surface pad"><h3>${tr(['Бір-бір адамға берілгендері', 'Выданы по одному', 'Given one by one'])}</h3><ul class="list">${alone.map((r) => rowHtml(r, true)).join('')}</ul></section>` : '')
      || `<p class="surface pad muted">${giving ? tr(['Әлі промокод берілмеген.', 'Промокодов пока нет.', 'No codes yet.']) : tr(['Сізге әлі промокод берілмеген. Төменнен сұрай аласыз.', 'Вам ещё не выдали промокоды. Их можно запросить ниже.', 'You have no codes yet. You can ask for them below.'])}</p>`;
    box.querySelectorAll('[data-code]').forEach((b) => (b.onclick = () => copy(codeLink(b.dataset.code))));
    box.querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => {
      const r = rows.find((x) => x.code === b.dataset.del);
      site.askDeleteCode(b.closest('li'), r.code, [r.first_name, r.last_name].filter(Boolean).join(' '), () => { if (here()) reload().catch(fail); });
    }));
    box.querySelectorAll('.qc-folder').forEach((folder) => {
      const batch = folder.dataset.batch, list = rows.filter((r) => r.batch === batch), find = (what) => folder.querySelector(`[data-do=${what}]`);
      folder.ontoggle = () => (folder.open ? opened.add(batch) : opened.delete(batch));
      const act = (what, run) => { if (find(what)) find(what).onclick = run; };
      act('copy', () => copy(batchLink(batch)));
      act('share', () => navigator.share({ text: message(batchLink(batch)) }).catch(() => {}));
      act('codes', () => copy(list.map((r) => codeLink(r.code)).join('\n')));
      const more = folder.querySelector('[data-add]');
      act('add', () => { more.hidden = !more.hidden; if (!more.hidden) more.n.select(); });
      more.onsubmit = async (e) => {
        e.preventDefault();
        const button = more.querySelector('button');
        if (button.disabled) return;
        button.disabled = true;
        const { error } = await sb.rpc('admin_add_codes', { p_batch: batch, p_qty: +more.n.value });
        if (error) { button.disabled = false; return fail(error); }
        reload().catch(fail);
      };
      act('close', () => {
        const n = list.filter((r) => !r.activated_at).length;
        site.askDelete(folder.querySelector('.qc-foot'), tr([`Ашылмаған <b>${n} промокод</b> өшеді, сілтемемен енді ешкім кіре алмайды. Кіріп қойғандардың нәтижесі сақталады.`, `Удалятся неоткрытые промокоды: <b>${n}</b>. По ссылке больше никто не войдёт. Результаты тех, кто уже вошёл, останутся.`, `<b>${n}</b> codes that nobody has opened will be deleted, and the link closes. Those who have started keep their results.`]),
          [{ label: tr(['Иә, өшіру', 'Да, удалить', 'Yes, delete']), run: () => sb.rpc('admin_close_batch', { p_batch: batch }) }], () => { if (here()) reload().catch(fail); });
      });
    });
    if (!giving) drawSelf();
  };
  // A counsellor can go through the tests with a code of their own.
  const drawSelf = () => {
    const used = rows.some((r) => r.own), free = rows.find((r) => !r.activated_at);
    self.innerHTML = used || free ? `<section class="surface pad qc-try"><span><b>${tr(['Тестті өзіңіз де тапсырып көріңіз', 'Пройдите тесты сами', 'Try the tests yourself'])}</b>
      <small class="muted">${used ? tr(['Тесттер сізге ашық тұр.', 'Тесты для вас открыты.', 'The tests are open for you.']) : tr(['Бір промокодыңыз өзіңізге жұмсалады.', 'На это уйдёт один ваш промокод.', 'It takes one of your codes.'])}</small></span>
      <button type="button" class="btn primary">${used ? tr(['Тесттерге өту', 'К тестам', 'Go to the tests']) : tr(['Өзім тапсырамын', 'Пройти самому', 'Take the tests'])}</button></section>` : '';
    const button = self.querySelector('button');
    if (button) button.onclick = async () => {
      button.disabled = true;
      if (!used) {
        const { error } = await sb.rpc('redeem_code', { p_code: free.code });
        if (error) { fail(error); return reload().catch(fail); }
      }
      if (here()) location.hash = '#/tests';
    };
  };
  // The link of the codes just made, right under the button.
  const showFresh = (url, n) => {
    const fresh = place.querySelector('.qc-fresh');
    fresh.innerHTML = `<div class="qc-ready"><p><b>${n > 1 ? tr([`Дайын. Осы бір сілтемені ${n} адамға жіберіңіз:`, `Готово. Отправьте эту одну ссылку всем (${n}):`, `Ready. Send this one link to all ${n} people:`]) : tr(['Дайын. Мына сілтемені жіберіңіз:', 'Готово. Отправьте эту ссылку:', 'Ready. Send this link:'])}</b></p>
      <input readonly value="${esc(url)}"><div class="row"><button type="button" class="btn primary" data-do="copy">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>
      ${navigator.share ? `<button type="button" class="btn" data-do="share">${tr(['Жіберу', 'Отправить', 'Send'])}</button>` : ''}</div></div>`;
    fresh.querySelector('[data-do=copy]').onclick = () => copy(url);
    const share = fresh.querySelector('[data-do=share]');
    if (share) share.onclick = () => navigator.share({ text: message(url) }).catch(() => {});
    fresh.scrollIntoView({ block: 'nearest' });
  };
  const reload = async () => {
    const latest = await load();
    if (!here()) return;
    rows = latest;
    draw();
  };
  draw();
  site.bindRefresh(async () => { await reload(); place.querySelector('[data-refresh]').disabled = false; });
  if (!form) return;
  if (mode !== 'qabilet') bindTests(form);
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('button.primary');
    if (button.disabled) return;
    const tests = [...form.querySelectorAll('[name=t]:checked')].map((test) => test.value);
    if (mode !== 'qabilet' && !tests.length) return toast(tr(['Кемінде бір тест таңдаңыз.', 'Выберите хотя бы один тест.', 'Choose at least one test.']), true);
    button.disabled = true;
    try {
      const wanted = { p_qty: +form.n.value, p_days: 365 }, note = form.note?.value;
      const { data, error } = mode === 'counselor' ? await sb.rpc('admin_issue_counselor_codes', { ...wanted, p_counselor: owner, p_tests: tests })
        : mode === 'person' ? await sb.rpc('admin_create_person_codes', { ...wanted, p_note: note, p_tests: tests }) : await sb.rpc('admin_create_qabilet_codes', { ...wanted, p_note: note });
      if (error) throw error;
      if (form.note) form.note.value = '';
      opened.clear();
      const latest = await load();
      if (!here()) return;
      rows = latest;
      if (mode === 'counselor') opened.add(rows.find((r) => r.code === data[0]).batch);
      draw();
      showFresh(data.length > 1 ? batchLink(rows.find((r) => r.code === data[0]).batch) : codeLink(data[0]), data.length);
    } catch (error) { fail(error); } finally { button.disabled = false; }
  };
}
