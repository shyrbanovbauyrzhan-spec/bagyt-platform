// BAĞYT · giving promo codes. Codes made together are a folder with one link (#/b/BATCH): everybody who opens the link
// writes a name and starts the tests. The folder shows which codes are opened, by whom, and the results.
// A code made alone gets no folder, only its link (#/q/CODE).
// A counsellor's codes that nobody has been given yet are the stock: only their number is shown, and giving takes from it.
// Two pages use it: chosen tests (#/admin/person) and one counsellor
// (#/admin/counselor/ID for the admin, #/counselor/codes for the counsellor). ÄLEUET has its own page, aleuet-admin.js. What app.js owns comes in as `site`.
import { t, tr, TESTS } from './i18n.js?v=89';
import { MAIN_TESTS, testName, testQuestionCount } from './test-plan.js?v=89';
import { ageText } from './audience.js?v=176';

export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const address = (hash) => `${location.origin}${location.pathname}${hash}`;
const batchLink = (batch) => address('#/b/' + batch), codeLink = (code) => address('#/q/' + code);
const ALL_TESTS = [...MAIN_TESTS, ...TESTS.filter((test) => !MAIN_TESTS.includes(test))];
const namesOf = (keys) => ALL_TESTS.filter((test) => keys.includes(test.key)).map(testName);

export const MODES = {
  qabilet: {
    kind: 'qabilet',
    title: ['ÄLEUET тестіне промокод беру', 'Промокоды на тест ÄLEUET', 'Codes for the ÄLEUET test'],
    short: ['Бір адамға не бүкіл топқа бір сілтеме жібересіз. Адам атын жазады, тест бірден ашылады', 'Одна ссылка для человека или целой группы. Человек пишет имя, и тест сразу открывается', 'One link for a person or a whole group. The person writes a name and the test opens'],
    result: (person) => `#/admin/qabilet/${person}`,
  },
  person: {
    kind: 'tests',
    title: ['Басқа тесттерге промокод беру', 'Промокоды на другие тесты', 'Codes for other tests'],
    short: ['Қай тесттер ашылатынын өзіңіз таңдайсыз. Адам атын жазып, тесттерді өтеді, соңында толық профилін көреді', 'Тесты выбираете вы. Человек пишет имя, проходит их и видит свой полный профиль', 'You choose the tests. The person writes a name, takes them and sees a full profile'],
    message: ['Тесттерді мына сілтемемен өтесіз, соңында толық профиліңіз шығады', 'Тесты можно пройти по ссылке, в конце откроется ваш полный профиль', 'Take the tests by this link, your full profile opens at the end'],
    result: (person) => `#/consultation/${person}/person`,
  },
  counselor: {
    title: ['Профориентолог шақыру', 'Пригласить профориентолога', 'Invite a counsellor'],
    short: ['Сілтеме жібересіз, адам атын жазып, өзі тіркеледі. Промокодын да осы жерден бересіз', 'Отправляете ссылку, человек пишет имя и сам регистрируется. Промокоды выдаёте здесь же', 'You send a link, the person writes a name and joins. You give the codes here too'],
    message: ['Тесттерді мына сілтемемен өтесің', 'Тесты можно пройти по ссылке', 'Take the tests by this link'],
    result: (person, tests) => (tests.length === 1 && tests[0] === 'qabilet' ? `#/counselor/qabilet/${person}` : `#/consultation/${person}/codes`),
  },
};
const GROUP = { title: ['Мектепке не үлкен топқа сілтеме', 'Ссылка для школы или большой группы', 'A link for a school or a large group'],
  short: ['Оқушылар мектебін де жазып кіреді, тізімін Excel-ге аласыз, эфирге кездейсоқ таңдау бар', 'Ученики указывают и школу, список скачивается в Excel, есть случайный выбор для эфира', 'Students also write their school, the list opens in Excel, with a random draw for a broadcast'] };

const stageOf = (r) => (!r.activated_at ? 'new' : r.done.length && r.tests.every((key) => r.done.includes(key)) ? 'done' : 'active');
const countOf = (rows) => ({ all: rows.length, used: rows.filter((r) => r.activated_at).length, done: rows.filter((r) => stageOf(r) === 'done').length });
const statsHtml = (n) => [[n.all, ['берілді', 'выдано', 'given']], [n.used, ['ашылды', 'открыто', 'opened']], [n.done, ['бітірді', 'завершили', 'finished']]]
  .map(([value, label]) => `<span><b>${value}</b> ${tr(label)}</span>`).join('');

/** The large entries at the top of the admin page. */
export async function codesEntry(place, site) {
  const entry = (mode, href, m) => `<a class="surface pad qc-entry" data-mode="${mode}" href="${href}"><span><b>${tr(m.title)}</b><small>${tr(m.short)}</small></span><span class="qc-stats"></span><i aria-hidden="true">→</i></a>`;
  place.innerHTML = `<h2>${tr(['Не істейміз?', 'Что сделать?', 'What would you like to do?'])}</h2><div class="qc-entries">${entry('qabilet', '#/admin/qabilet', MODES.qabilet)
    + entry('counselor', '#/admin/counselor', MODES.counselor) + entry('person', '#/admin/person', MODES.person) + entry('group', '#/admin/links', GROUP)}</div>`;
  await Promise.all(['qabilet', 'person'].map(async (mode) => {
    try { place.querySelector(`[data-mode=${mode}] .qc-stats`).innerHTML = statsHtml(countOf(await site.allRows(() => site.sb.rpc('admin_codes', { p_kind: MODES[mode].kind })))); } catch (error) { console.warn(error); }
  }));
}

const MAIN_KEYS = MAIN_TESTS.map((test) => test.key);
/** The tests to choose from: ready sets first, single tests for those who want them. offered: the keys that can be given. */
const testsHtml = (offered, adults) => {
  const tests = ALL_TESTS.filter((test) => offered.includes(test.key)), full = MAIN_KEYS.filter((key) => offered.includes(key));
  const sets = [full.length > 1 && ['full', ['Толық профиль', 'Полный профиль', 'Full profile'], [`${full.length} тест, соңында толық есеп`, `тестов: ${full.length}, в конце полный отчёт`, `${full.length} tests and a full report`]],
    !adults && offered.includes('qabilet') && ['qabilet', ['ÄLEUET', 'ÄLEUET', 'ÄLEUET'], ['Потенциалды тану тесті', 'Тест потенциала', 'The potential test']],
    tests.length > 1 && ['own', ['Өзім таңдаймын', 'Выберу сам', 'My own choice'], ['Тесттерді бір-бірлеп белгілейсіз', 'Отметите тесты по одному', 'Tick the tests one by one']]].filter(Boolean);
  return `<fieldset class="qc-sets"><legend>${tr(['Қай тесттер ашылады', 'Какие тесты откроются', 'Which tests open'])}</legend>
    <div class="qc-pick">${sets.map(([key, title, text], i) => `<label><input type="radio" name="set" value="${key}" ${i ? '' : 'checked'}><span><b>${tr(title)}</b><small>${tr(text)}</small></span></label>`).join('')}</div>
    <div class="qc-tests" hidden>${tests.map((test) => `<label class="check"><input type="checkbox" name="t" value="${test.key}"> ${testName(test)} · ${testQuestionCount(test)} ${t('questions')}</label>`).join('')}</div>
    <p class="muted qc-sum"></p>${adults ? `<p class="muted">${tr(['Анкетада мектеп пен пәндер туралы сұрақтар бар. Ересек адамға керек болмаса, «Өзім таңдаймын» дегенді басып, белгісін алып тастаңыз.', 'В анкете есть вопросы о школе и предметах. Если взрослому она не нужна, нажмите «Выберу сам» и снимите отметку.', 'The questionnaire asks about school subjects. For an adult, press “My own choice” and untick it.'])}</p>` : ''}</fieldset>`;
};
const chosenTests = (form) => [...form.querySelectorAll('[name=t]:checked')].map((test) => test.value);
function bindTests(form, changed = () => {}) {
  const boxes = [...form.querySelectorAll('[name=t]')], single = form.querySelector('.qc-tests');
  const sum = () => {
    const keys = chosenTests(form), n = ALL_TESTS.filter((test) => keys.includes(test.key)).reduce((all, test) => all + testQuestionCount(test), 0);
    form.querySelector('.qc-sum').textContent = keys.length ? tr([`${keys.length} тест, ${n} сұрақ`, `тестов: ${keys.length}, вопросов: ${n}`, `${keys.length} tests, ${n} questions`]) : tr(['Кемінде бір тест белгілеңіз.', 'Отметьте хотя бы один тест.', 'Tick at least one test.']);
    changed(keys);
  };
  const set = () => {
    const key = form.querySelector('[name=set]:checked')?.value;
    single.hidden = key !== 'own';
    if (key !== 'own') boxes.forEach((box) => (box.checked = key === 'qabilet' ? box.value === 'qabilet' : key ? MAIN_KEYS.includes(box.value) : true));
    sum();
  };
  form.querySelectorAll('[name=set]').forEach((radio) => (radio.onchange = set));
  single.onchange = sum;
  set();
}

export const whatsapp = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;
/**
 * Asks how to delete a folder: only its free places, or the whole folder with its people. group: its rows, load: reads the rows again.
 * Everything that can still be opened goes first, so nobody can join while the people are being deleted.
 */
export function askDeleteFolder(place, group, load, site, done) {
  const { sb } = site, [{ batch, note, created_at }] = group, people = group.filter((r) => r.person).length, free = group.length - people, name = esc(note || site.fmtDate(created_at));
  const close = () => sb.rpc('admin_close_batch', { p_batch: batch });
  const removeAll = async () => {
    try {
      const now = (await load()).filter((r) => r.batch === batch && r.person);
      if (now.length !== people) return { error: { message: 'CHANGED' } };
      const closed = await close();
      if (closed.error) return closed;
      while (now.length) {
        const answers = await Promise.all(now.splice(0, 5).map(async ({ code }) => {
          const { data, error } = await sb.rpc('admin_delete_info', { p_code: code });
          return error ? { error } : sb.rpc('admin_delete_code', { p_code: code, p_results: data[0].results });
        }));
        const failed = answers.find((answer) => answer.error);
        if (failed) { done(); return failed; }  // what is left stays in the folder, and deleting can be repeated
      }
      return {};
    } catch (error) { return { error }; }
  };
  if (!people) return site.askDelete(place, tr([`«${name}» папкасы өшеді, сілтемесі жабылады. Онымен әлі ешкім кірген жоқ.`, `Папка «${name}» удалится, ссылка закроется. По ней ещё никто не заходил.`, `The folder “${name}” will be deleted and its link closes. Nobody has used it yet.`]),
    [{ label: tr(['Иә, өшіру', 'Да, удалить', 'Yes, delete']), run: close }], done);
  site.askDelete(place, tr([`«${name}» папкасында <b>${people} адам</b> бар. Папканы өшірсеңіз, олардың нәтижелері де біржола жоғалады.`, `В папке «${name}» людей: <b>${people}</b>. Вместе с папкой навсегда удалятся и их результаты.`, `<b>${people} people</b> are in the folder “${name}”. Deleting it deletes their results for good.`]), [
    ...(free ? [{ soft: true, label: tr([`Тек бос ${free} орынды өшіру, адамдар қалсын`, `Только свободные места (${free}), людей оставить`, `Only the ${free} free places; keep the people`]), run: close }] : []),
    { word: String(people), label: tr(['Бәрін біржола өшіру', 'Удалить всё навсегда', 'Delete everything for good']), run: removeAll },
  ], done);
}

const opened = new Set();  // the folders left open, so that coming back from a result finds the same place

/**
 * mode: a key of MODES. owner: the counsellor's id in the counsellor mode.
 * stocking: the viewer is the admin on a counsellor's page, who fills the stock of that counsellor.
 */
export async function codeFolders(place, { mode, owner }, site) {
  const M = MODES[mode], { sb, toast, fail, here } = site, isAdmin = site.me.role === 'admin', forCounselor = mode === 'counselor';
  const stocking = forCounselor && owner !== site.me.id, counting = forCounselor && !(isAdmin && !stocking);  // the admin's own students need no stock
  const load = async () => {
    const [list, ages] = await Promise.all([codes(), site.agesOf()]);
    return list.map((r) => ({ ...r, age: ages[r.person] }));
  };
  const codes = () => site.allRows(() => (mode === 'counselor' ? sb.rpc('counselor_code_list', { p_counselor: owner }) : sb.rpc('admin_codes', { p_kind: M.kind })));
  let rows = await load();
  if (!here()) return;
  const stock = () => rows.filter((r) => forCounselor && !r.given);
  const stockFor = (keys) => stock().filter((r) => keys.every((key) => r.tests.includes(key))).length;
  const offered = () => (counting && !stocking ? ALL_TESTS.map((test) => test.key).filter((key) => stockFor([key])) : ALL_TESTS.map((test) => test.key).filter((key) => forCounselor || key !== 'qabilet'));
  const heading = stocking ? ['Осы профориентологқа промокод беру', 'Выдать промокоды этому профориентологу', 'Give codes to this counsellor'] : forCounselor ? ['Оқушыны шақыру', 'Пригласить учеников', 'Invite students'] : M.title;
  place.innerHTML = `<section class="surface pad qc-give"><h2>${tr(heading)}</h2><div class="qc-stock"></div><form class="form qc-new"></form><div class="qc-fresh" role="status"></div></section>
    <div class="row between qc-head"><h2>${stocking || !forCounselor ? tr(['Берілген промокодтар', 'Выданные промокоды', 'Codes given']) : tr(['Шақырылған оқушылар', 'Приглашённые ученики', 'Invited students'])}</h2>${site.refreshButton}</div>
    <input type="search" class="qc-find" autocomplete="off" placeholder="${tr(['Аты не промокоды бойынша іздеу', 'Поиск по имени или промокоду', 'Search by name or code'])}" aria-label="${tr(['Аты не промокоды бойынша іздеу', 'Поиск по имени или промокоду', 'Search by name or code'])}">
    <div class="qc-folders"></div><div class="qc-self"></div>`;
  const form = place.querySelector('.qc-new'), self = place.querySelector('.qc-self'), box = place.querySelector('.qc-folders'), find = place.querySelector('.qc-find');
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(text); } };
  const hello = forCounselor ? ['Сәлем!', 'Привет!', 'Hi!'] : ['Сәлеметсіз бе!', 'Здравствуйте!', 'Hello!'];
  // A link is copied and sent with these words, so that people know what they were sent.
  const again = (url) => tr(forCounselor ? [`Тестті тоқтаған жеріңнен жалғастыр: ${url}`, `Продолжи тест с того же места: ${url}`, `Continue the test where you stopped: ${url}`] : [`Тестті тоқтаған жеріңізден жалғастырыңыз: ${url}`, `Продолжите тест с того же места: ${url}`, `Continue the test where you stopped: ${url}`]);
  const message = (url) => tr(hello.map((word, i) => `${word} ${M.message[i]}: ${url}`));

  const rowHtml = (r, alone) => {
    const stage = stageOf(r), name = [r.first_name, r.last_name].filter(Boolean).join(' '), seen = !forCounselor || r.mine;
    const title = r.own ? (stocking ? tr(['Профориентологтың өзі', 'Сам профориентолог', 'The counsellor']) : tr(['Өзіңіз', 'Вы сами', 'Yourself'])) : name;
    const far = r.tests.length === 1 ? (r.progress ? ` · ${r.progress}%` : '') : ` · ${r.done.length}/${r.tests.length} ${tr(['тест', 'тестов', 'tests'])}`;
    const status = { new: ['', tr(['Ашылмаған', 'Не открыт', 'Not opened'])], active: ['wait', tr(['Ашылды', 'Открыт', 'Opened']) + (seen ? far : '')], done: ['ok', tr(['Тестті бітірді', 'Завершил', 'Finished'])] }[stage];
    const facts = [ageText(r.age), alone && name && r.note !== name && r.note, r.phone, r.activated_at && `${tr(['ашты', 'открыт', 'opened'])} ${site.fmtDate(r.activated_at)}`].filter(Boolean).map(esc).join(' · ');
    const result = seen && r.done.length ? `<a class="btn small primary" href="${r.own && !stocking ? '#/consultation' : M.result(r.person, r.tests)}">${tr(['Нәтижесін ашу', 'Открыть результат', 'Open the result'])}</a>` : '';
    const send = r.own || stage === 'done' ? '' : `<button type="button" class="btn small ghost" data-code="${r.code}">${stage === 'new' ? (alone ? tr(['Сілтемесін көшіру', 'Скопировать ссылку', 'Copy the link']) : tr(['Жеке сілтемесі', 'Личная ссылка', 'Own link'])) : tr(['Жалғастыру сілтемесі', 'Ссылка для продолжения', 'Link to continue'])}</button>`;
    return `<li class="wrap"><span>${title ? `<b>${esc(title)}</b> <span class="qc-code">${r.code}</span>` : r.note && alone ? `<b>${esc(r.note)}</b> <span class="qc-code">${r.code}</span>` : `<span class="qc-code">${r.code}</span>`}${facts ? `<br><span class="muted">${facts}</span>` : ''}</span>
      <span class="status ${status[0]}">${status[1]}</span><span class="qc-do">${result}${send}${isAdmin ? site.deleteButton(`data-del="${r.code}"`) : alone && stage === 'new' ? `<button type="button" class="btn small ghost" data-back="${r.code}">${tr(['Қайтарып алу', 'Забрать обратно', 'Take back'])}</button>` : ''}</span></li>`;
  };
  const folderHtml = (list) => {
    const [first] = list, n = countOf(list), left = n.all - n.used;
    return `<details class="surface pad qc-folder" data-batch="${first.batch}" ${opened.has(first.batch) ? 'open' : ''}><summary><span><b>${esc(first.note || site.fmtDate(first.created_at))}</b>
        <small class="muted">${first.note ? site.fmtDate(first.created_at) + ' · ' : ''}${namesOf(first.tests).map(esc).join(', ')}</small></span><span class="qc-stats">${statsHtml(n)}</span></summary>
      <div class="qc-link"><label>${left ? tr([`Осы сілтемені бәріне жіберіңіз. Тағы ${left} адам кіре алады.`, `Отправьте эту ссылку всем. Мест осталось: ${left}.`, `Send this link to everybody. Places left: ${left}.`]) : tr(['Орын бітті. Тағы адам кіруі үшін орын қосыңыз.', 'Места закончились. Добавьте промокоды.', 'No places left. Add codes to let more people in.'])}
          <input readonly value="${esc(batchLink(first.batch))}"></label>
        <div class="row"><button type="button" class="btn primary" data-do="copy">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>
          ${left ? `<a class="btn" target="_blank" rel="noopener" href="${esc(whatsapp(message(batchLink(first.batch))))}">WhatsApp</a>` : ''}
          ${isAdmin || (forCounselor && stockFor(first.tests)) ? `<button type="button" class="btn ghost" data-do="add">+ ${tr(['Орын қосу', 'Добавить места', 'Add places'])}</button>` : ''}</div>
        <form class="inline wrap" data-add hidden><label>${tr(['Тағы неше адамға', 'Ещё на сколько человек', 'For how many more'])} <input name="n" type="number" min="1" max="${isAdmin ? 500 : stockFor(first.tests)}" value="${isAdmin ? 10 : Math.min(5, stockFor(first.tests))}" required></label><button class="btn small primary">${tr(['Қосу', 'Добавить', 'Add'])}</button></form></div>
      <ul class="list">${list.map((r) => rowHtml(r)).join('')}</ul>
      <div class="row qc-foot">${n.all > 1 ? `<button type="button" class="btn small ghost" data-do="codes">${tr(['Жеке сілтемелерін түгел көшіру', 'Скопировать все личные ссылки', 'Copy all the separate links'])}</button>` : ''}
        ${left && counting ? `<button type="button" class="btn small ghost" data-do="back">${tr(['Ашылмағандарын қайтарып алу', 'Забрать неоткрытые', 'Take back those not opened'])}</button>` : ''}
        ${left && !counting ? `<button type="button" class="btn small ghost" data-do="close">${tr(['Ашылмағандарын өшіру', 'Удалить неоткрытые', 'Delete those not opened'])}</button>` : ''}
        ${isAdmin && !counting ? `<button type="button" class="btn small danger" data-do="folder">${tr(['Папканы өшіру', 'Удалить папку', 'Delete the folder'])}</button>` : ''}</div></details>`;
  };
  const draw = () => {
    drawStock();
    const groups = {}, given = rows.filter((r) => !forCounselor || r.given);
    find.hidden = given.length < 2;
    const plain = (text) => String(text || '').toLowerCase().replaceAll('-', '');
    const words = plain(find.value).split(/\s+/).filter(Boolean);
    const fits = (r) => words.every((word) => plain([r.first_name, r.last_name, r.note, r.code].join(' ')).includes(word));
    if (words.length) {
      const found = given.filter(fits);
      box.innerHTML = found.length ? `<section class="surface pad"><ul class="list">${found.map((r) => rowHtml(r, true)).join('')}</ul></section>`
        : `<p class="surface pad muted">${tr(['Ондай адам табылмады. Атын ғана не промокодының басын жазып көріңіз.', 'Никого не нашлось. Попробуйте только имя или начало промокода.', 'Nobody found. Try only the name or the beginning of the code.'])}</p>`;
      return bindRows();
    }
    for (const r of given) (groups['_' + (r.batch || r.code)] ||= []).push(r);
    const all = Object.values(groups).sort((a, b) => (a[0].created_at < b[0].created_at ? 1 : -1));
    const folders = all.filter((list) => list.length > 1), alone = all.filter((list) => list.length === 1).flat();
    box.innerHTML = folders.map(folderHtml).join('') + (alone.length ? `<section class="surface pad"><h3>${tr(['Бір-бір адамға берілгендері', 'Выданы по одному', 'Given one by one'])}</h3><ul class="list">${alone.map((r) => rowHtml(r, true)).join('')}</ul></section>` : '')
      || `<p class="surface pad muted">${forCounselor ? tr(['Әзірге ешкім шақырылмаған.', 'Пока никто не приглашён.', 'Nobody has been invited yet.']) : tr(['Әлі промокод берілмеген.', 'Промокодов пока нет.', 'No codes yet.'])}</p>`;
    bindRows();
  };
  const bindRows = () => {
    box.querySelectorAll('[data-back]').forEach((b) => (b.onclick = async () => {
      b.disabled = true;
      const { error } = await sb.rpc('counselor_take_back', { p_code: b.dataset.back });
      if (error) fail(error);
      if (here()) reload().catch(fail);
    }));
    box.querySelectorAll('[data-code]').forEach((b) => (b.onclick = () => {
      const url = codeLink(b.dataset.code), begun = rows.find((r) => r.code === b.dataset.code)?.activated_at;
      copy(begun ? again(url) : message(url));
    }));
    box.querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => {
      const r = rows.find((x) => x.code === b.dataset.del);
      site.askDeleteCode(b.closest('li'), r.code, [r.first_name, r.last_name].filter(Boolean).join(' '), () => { if (here()) reload().catch(fail); });
    }));
    box.querySelectorAll('.qc-folder').forEach((folder) => {
      const batch = folder.dataset.batch, list = rows.filter((r) => r.batch === batch && (!forCounselor || r.given)), part = (what) => folder.querySelector(`[data-do=${what}]`);
      folder.ontoggle = () => (folder.open ? opened.add(batch) : opened.delete(batch));
      const act = (what, run) => { if (part(what)) part(what).onclick = run; };
      act('copy', () => copy(message(batchLink(batch))));
      act('codes', () => copy(list.map((r) => codeLink(r.code)).join('\n')));
      const more = folder.querySelector('[data-add]');
      act('add', () => { more.hidden = !more.hidden; if (!more.hidden) more.n.select(); });
      more.onsubmit = async (e) => {
        e.preventDefault();
        const button = more.querySelector('button');
        if (button.disabled) return;
        button.disabled = true;
        const { error } = isAdmin ? await sb.rpc('admin_add_codes', { p_batch: batch, p_qty: +more.n.value }) : await sb.rpc('counselor_give', { p_batch: batch, p_qty: +more.n.value });
        if (error) { button.disabled = false; return fail(error); }
        reload().catch(fail);
      };
      act('folder', () => askDeleteFolder(folder.querySelector('.qc-foot'), list, load, site, () => { if (here()) reload().catch(fail); }));
      act('back', () => {
        const n = list.filter((r) => !r.activated_at).length;
        site.askDelete(folder.querySelector('.qc-foot'), tr([`Ашылмаған <b>${n} промокод</b> қорға қайтады, осы сілтемемен енді ешкім кіре алмайды. Кіріп қойғандардың нәтижесі сақталады.`, `Неоткрытые промокоды (<b>${n}</b>) вернутся в запас, по этой ссылке больше никто не войдёт. Результаты вошедших останутся.`, `<b>${n}</b> codes go back to the stock and nobody else can join by this link. Those who have started keep their results.`]),
          [{ soft: true, label: tr(['Иә, қайтарып алу', 'Да, забрать', 'Yes, take back']), done: tr(['Қайтарылды', 'Возвращено', 'Taken back']), run: () => sb.rpc('counselor_take_back', { p_batch: batch }) }], () => { if (here()) reload().catch(fail); });
      });
      act('close', () => {
        const n = list.filter((r) => !r.activated_at).length;
        site.askDelete(folder.querySelector('.qc-foot'), tr([`Ашылмаған <b>${n} промокод</b> өшеді, сілтемемен енді ешкім кіре алмайды. Кіріп қойғандардың нәтижесі сақталады.`, `Удалятся неоткрытые промокоды: <b>${n}</b>. По ссылке больше никто не войдёт. Результаты тех, кто уже вошёл, останутся.`, `<b>${n}</b> codes that nobody has opened will be deleted, and the link closes. Those who have started keep their results.`]),
          [{ label: tr(['Иә, өшіру', 'Да, удалить', 'Yes, delete']), run: () => sb.rpc('admin_close_batch', { p_batch: batch }) }], () => { if (here()) reload().catch(fail); });
      });
    });
    if (forCounselor && !stocking) drawSelf();
  };
  // A counsellor can go through the tests with a code of their own.
  const drawSelf = () => {
    const used = rows.some((r) => r.own), free = stock()[0];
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
  let limit = () => {};  // keeps the number of places within the stock; set with the form
  const drawStock = () => {
    const place1 = place.querySelector('.qc-stock'), n = stock().length;
    place1.innerHTML = !counting ? '' : stocking ? `<p>${tr([`Қорында <b>${n}</b> промокод бар. Қосқаныңыз бірден оның бетінде шығады, оқушыларына өзі таратады.`, `В запасе промокодов: <b>${n}</b>. Новые сразу появятся на его странице, ученикам он раздаёт их сам.`, `In stock: <b>${n}</b>. New codes appear on the counsellor’s page at once, and the counsellor hands them out.`])}</p>`
      : n ? `<p>${tr([`Сізде <b>${n}</b> промокод бар. Бір оқушыға бір промокод кетеді.`, `У вас промокодов: <b>${n}</b>. На одного ученика уходит один.`, `You have <b>${n}</b> codes. One student takes one code.`])}</p>`
        : `<p>${tr(['Промокодыңыз қалмады. Төмендегі «Тағы промокод керек пе?» бөлімінен сұраңыз.', 'Промокоды закончились. Запросите новые ниже, в разделе «Нужны ещё промокоды?».', 'You have no codes left. Ask for more below.'])}</p>`;
    if (stocking && n) {
      place1.insertAdjacentHTML('beforeend', `<p><button type="button" class="btn small ghost">${tr(['Қордағысын өшіру', 'Удалить запас', 'Delete the stock'])}</button></p>`);
      place1.querySelector('button').onclick = () => site.askDelete(place1, tr([`Осы профориентологтың әлі ешкімге берілмеген <b>${n} промокоды</b> өшеді.`, `Удалятся промокоды этого профориентолога, которые он ещё никому не отдал: <b>${n}</b>.`, `<b>${n}</b> codes that this counsellor has not given to anybody will be deleted.`]),
        [{ label: tr(['Иә, өшіру', 'Да, удалить', 'Yes, delete']), run: async () => {
          for (const batch of new Set(stock().map((r) => r.batch))) { const { error } = await sb.rpc('admin_close_batch', { p_batch: batch }); if (error) return { error }; }
          return {};
        } }], () => { if (here()) reload().catch(fail); });
    }
    if (stocking || !counting) return;
    if (form.hidden !== !n || form.dataset.offered !== offered().join()) drawForm();
    else limit();
  };
  // The link just made, right under the button.
  const showFresh = (url, n, name) => {
    const fresh = place.querySelector('.qc-fresh');
    if (stocking) { fresh.innerHTML = `<div class="qc-ready"><p><b>${tr([`Дайын. ${n} промокод қосылды.`, `Готово. Добавлено промокодов: ${n}.`, `Ready. ${n} codes added.`])}</b></p></div>`; return; }
    const title = n > 1 ? tr([`Дайын. Осы бір сілтемені ${n} адамға жіберіңіз:`, `Готово. Отправьте эту одну ссылку всем (${n}):`, `Ready. Send this one link to all ${n} people:`]) : name ? tr([`Дайын. Мына сілтемені жіберіңіз (${esc(name)}):`, `Готово. Отправьте эту ссылку (${esc(name)}):`, `Ready. Send this link (${esc(name)}):`]) : tr(['Дайын. Мына сілтемені жіберіңіз:', 'Готово. Отправьте эту ссылку:', 'Ready. Send this link:']);
    fresh.innerHTML = `<div class="qc-ready"><p><b>${title}</b></p>
      <input readonly value="${esc(url)}"><div class="row"><button type="button" class="btn primary" data-do="copy">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>
      <a class="btn" target="_blank" rel="noopener" href="${esc(whatsapp(message(url)))}">${tr(['WhatsApp арқылы жіберу', 'Отправить в WhatsApp', 'Send by WhatsApp'])}</a></div>
      <p class="muted">${tr(['Адам сілтемені ашып, атын жазады да, тестін бастайды. Кім кіргені мен нәтижесі төменде көрінеді.', 'Человек открывает ссылку, пишет имя и начинает тест. Кто вошёл и с каким результатом, видно ниже.', 'The person opens the link, writes a name and starts. Who joined and the results are shown below.'])}</p></div>`;
    fresh.querySelector('[data-do=copy]').onclick = () => copy(message(url));
    fresh.scrollIntoView({ block: 'nearest' });
  };
  const reload = async () => {
    const latest = await load();
    if (!here()) return;
    rows = latest;
    draw();
  };
  const drawForm = () => {
    const keys = offered();
    form.dataset.offered = keys.join();
    form.hidden = !keys.length;
    if (form.hidden) { form.innerHTML = ''; return; }
    form.innerHTML = `${stocking ? '' : `<div class="qc-pick" role="radiogroup" aria-label="${tr(['Кімге', 'Кому', 'For whom'])}">
        <label><input type="radio" name="who" value="one" checked><span><b>👤 ${forCounselor ? tr(['Бір оқушыға', 'Одному ученику', 'One student']) : tr(['Бір адамға', 'Одному человеку', 'One person'])}</b><small>${tr(['Жеке сілтеме, жеке промокод', 'Личная ссылка и промокод', 'A link and a code of their own'])}</small></span></label>
        <label><input type="radio" name="who" value="many"><span><b>👥 ${tr(['Топқа', 'Группе', 'A group'])}</b><small>${tr(['Бәріне бір сілтеме, әрқайсысына өз промокоды', 'Одна ссылка на всех, промокод у каждого свой', 'One link for all, a code for each'])}</small></span></label></div>`}
      <div class="qc-pair">${stocking ? '' : `<label><span data-name></span><input name="note" maxlength="120" autocomplete="off"></label>`}
        <label data-many>${stocking ? tr(['Неше промокод', 'Сколько промокодов', 'How many codes']) : tr(['Неше адамға', 'На сколько человек', 'For how many people'])}<input name="n" type="number" min="1" max="500" value="10" required></label></div>
      ${testsHtml(keys, mode === 'person')}
      <button class="btn primary">${stocking ? tr(['Промокод беру', 'Выдать промокоды', 'Give codes']) : tr(['Сілтеме жасау', 'Создать ссылку', 'Create the link'])}</button>`;
    const many = form.querySelector('[data-many]'), label = form.querySelector('[data-name]');
    const isMany = () => stocking || form.who.value === 'many';
    limit = () => {
      const left = counting && !stocking ? stockFor(chosenTests(form)) : 500;
      form.n.max = Math.max(left, 1);
      if (+form.n.value > left) form.n.value = Math.max(left, 1);
    };
    const who = () => {
      many.hidden = !isMany();
      if (!label) return;
      label.textContent = isMany() ? tr(['Топтың аты (міндетті емес)', 'Название группы (необязательно)', 'Name of the group (optional)']) : tr(['Кімге: аты-жөні (міндетті емес)', 'Кому: имя и фамилия (необязательно)', 'For whom: a name (optional)']);
      form.note.placeholder = isMany() ? tr(forCounselor ? ['Мысалы, 10 «А»', 'Например, 10 «А»', 'For example, 10 A'] : ['Мысалы, мекеменің аты', 'Например, название организации', 'For example, an organisation']) : '';
    };
    form.querySelectorAll('[name=who]').forEach((radio) => (radio.onchange = who));
    who();
    bindTests(form, () => limit());
    form.onsubmit = async (e) => {
      e.preventDefault();
      const button = form.querySelector('button.primary');
      if (button.disabled) return;
      const tests = chosenTests(form), qty = isMany() ? +form.n.value : 1, note = form.note?.value.trim() || '';
      if (!tests.length) return toast(tr(['Кемінде бір тест таңдаңыз.', 'Выберите хотя бы один тест.', 'Choose at least one test.']), true);
      button.disabled = true;
      try {
        const wanted = { p_qty: qty, p_days: 365 };
        const { data, error } = stocking ? await sb.rpc('admin_issue_counselor_codes', { ...wanted, p_counselor: owner, p_tests: tests })
          : forCounselor ? await sb.rpc('counselor_give', { p_qty: qty, p_tests: tests, p_note: note })
            : await sb.rpc('admin_create_person_codes', { ...wanted, p_note: note, p_tests: tests });
        if (error) throw error;
        if (form.note) form.note.value = '';
        opened.clear();
        find.value = '';
        await reload();
        if (here()) showFresh(data.length > 1 ? batchLink(rows.find((r) => r.code === data[0]).batch) : codeLink(data[0]), data.length, note);
      } catch (error) {
        if (/NO_CODES/.test(error?.message)) toast(tr([`Бұл тесттерге промокодыңыз жетпейді: ${stockFor(tests)} ғана қалды.`, `Промокодов на эти тесты не хватает, осталось: ${stockFor(tests)}.`, `Not enough codes for these tests: ${stockFor(tests)} left.`]), true);
        else fail(error);
      } finally { button.disabled = false; }
    };
  };
  form.addEventListener('input', () => { place.querySelector('.qc-fresh').innerHTML = ''; });  // the link shown belongs to what was made before
  if (stocking || !counting) drawForm();
  find.oninput = draw;
  draw();
  site.bindRefresh(async () => { await reload(); place.querySelector('[data-refresh]').disabled = false; });
}
