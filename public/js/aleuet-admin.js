// BAĞYT · the ÄLEUET page of the admin (#/admin/qabilet): one line to make a link, the folders, and under them
// everybody who opened the test, the latest first. The list renews itself. Codes are explained in code-folders.js.
import { t, tr } from './i18n.js?v=89';
import { ageText } from './audience.js?v=176';
import { address, askDeleteFolder, esc, MODES, whatsapp } from './code-folders.js?v=193';

const EVERY = 20000, FOLDERS = 3, PEOPLE = 15;
const batchLink = (batch) => address('#/b/' + batch), codeLink = (code) => address('#/q/' + code);
const nameOf = (r) => [r.first_name, r.last_name].filter(Boolean).join(' ');
const plain = (text) => String(text || '').toLowerCase().replaceAll('-', '');
const finished = (r) => r.done.includes('qabilet');
const lastOf = (r) => [r.activated_at, r.started_at, r.last_done].filter(Boolean).reduce((a, b) => (new Date(a) > new Date(b) ? a : b));

// What is copied and sent with a link, so that people know what they were sent.
const MESSAGE = {
  one: ['Сәлеметсіз бе!\nБұл – бойыңыздағы потенциалды тануға арналған ÄLEUET тесті. Сізге не оңай келетінін, қай істе мықты екеніңізді көрсетеді.\nСілтемені ашып, атыңызды, жасыңызды және телефон нөміріңізді жазсаңыз, тест басталады. 45–50 минут кетеді, нәтижесі бірден шығады.\nСілтеме тек сізге арналған:',
    'Здравствуйте!\nЭто тест ÄLEUET, который помогает узнать свой потенциал. Он покажет, что даётся вам легко и в чём вы сильны.\nОткройте ссылку, напишите имя, возраст и номер телефона, и тест начнётся. Он занимает 45–50 минут, результат виден сразу.\nСсылка только для вас:',
    'Hello!\nThis is the ÄLEUET test, which helps you get to know your potential. It shows what comes easily to you and where you are strong.\nOpen the link, write your name, age and phone number, and the test starts. It takes 45–50 minutes, and the result opens at once.\nThe link is only for you:'],
  many: ['Сәлеметсіздер ме!\nБұл – әркімнің бойындағы потенциалды тануға арналған ÄLEUET тесті. Кімге не оңай келетінін, қай істе мықты екенін көрсетеді.\nСілтемені ашып, атыңызды, жасыңызды және телефон нөміріңізді жазсаңыз, тест басталады. 45–50 минут кетеді, нәтижеңізді бірден көресіз.\nСілтеме бәріңізге ортақ:',
    'Здравствуйте!\nЭто тест ÄLEUET, который помогает узнать свой потенциал. Он покажет, что каждому даётся легко и в чём он силён.\nОткройте ссылку, напишите имя, возраст и номер телефона, и тест начнётся. Он занимает 45–50 минут, свой результат вы увидите сразу.\nСсылка общая для всех:',
    'Hello!\nThis is the ÄLEUET test, which helps you get to know your potential. It shows what comes easily to each person and where they are strong.\nOpen the link, write your name, age and phone number, and the test starts. It takes 45–50 minutes, and you see your result at once.\nThe link is for everybody:'],
};
const CONTINUE = ['ÄLEUET тестін тоқтаған жеріңізден жалғастырыңыз:', 'Продолжите тест ÄLEUET с того места, где остановились:', 'Continue the ÄLEUET test where you stopped:'];
const message = (url, many) => `${tr(MESSAGE[many ? 'many' : 'one'])}\n${url}`;

/** "5 минут бұрын" for today, then "кеше" and the date. */
function ago(date, fmtDate) {
  const then = new Date(date), now = new Date(), min = Math.floor((now - then) / 60000), clock = then.toTimeString().slice(0, 5);
  if (min < 1) return tr(['жаңа ғана', 'только что', 'just now']);
  if (min < 60) return tr([`${min} мин бұрын`, `${min} мин назад`, `${min} min ago`]);
  if (then.toDateString() === now.toDateString()) return tr([`бүгін ${clock}`, `сегодня ${clock}`, `today ${clock}`]);
  if (then.toDateString() === new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).toDateString()) return tr([`кеше ${clock}`, `вчера ${clock}`, `yesterday ${clock}`]);
  return fmtDate(date);
}

/** site: codesSite() of app.js, with renewStats. */
export async function aleuetAdmin(place, site) {
  const { sb, toast, fail, here } = site;
  const load = async () => {
    const [list, ages, sessions] = await Promise.all([site.allRows(() => sb.rpc('admin_codes', { p_kind: 'qabilet' })), site.agesOf(),
      site.allRows(() => sb.from('test_sessions').select('user_id,started_at').eq('test_key', 'qabilet').neq('status', 'reset').order('started_at').order('id'))]);
    const started = Object.fromEntries(sessions.map((s) => [s.user_id, s.started_at]));
    return list.map((r) => ({ ...r, age: ages[r.person], started_at: started[r.person] }));
  };
  let rows = await load(), shown = PEOPLE, allFolders = false;
  if (!here()) return;
  const open = new Set();  // what stays open while the lists are renewed
  place.innerHTML = `<details class="surface al-new"><summary>${tr(['Сілтеме жасау', 'Создать ссылку', 'Create a link'])}</summary>
      <form><div class="al-who" role="radiogroup" aria-label="${tr(['Кімге', 'Кому', 'For whom'])}"><label><input type="radio" name="who" value="one" checked><span>${tr(['Бір адамға', 'Одному', 'One person'])}</span></label><label><input type="radio" name="who" value="many"><span>${tr(['Топқа', 'Группе', 'A group'])}</span></label></div>
        <div class="al-pair"><input name="note" maxlength="120" autocomplete="off"><input name="n" type="number" min="1" max="500" value="10" required aria-label="${tr(['Неше адамға', 'На сколько человек', 'For how many people'])}"></div>
        <button class="btn primary">${tr(['Жасау', 'Создать', 'Create'])}</button></form><div class="al-ready" role="status"></div></details>
    <section class="al-folders"></section>
    <section class="al-people"><h2>${tr(['Соңғы кіргендер', 'Последние', 'Latest'])} <small>${tr(['өзі жаңарып тұрады', 'обновляется само', 'renews itself'])}</small></h2>
      <input type="search" autocomplete="off" placeholder="${tr(['Іздеу: аты не промокоды', 'Поиск: имя или промокод', 'Search: name or code'])}" aria-label="${tr(['Аты не промокоды бойынша іздеу', 'Поиск по имени или промокоду', 'Search by name or code'])}"><div class="surface al-list"></div></section>`;
  const form = place.querySelector('form'), ready = place.querySelector('.al-ready'), foldersBox = place.querySelector('.al-folders'), list = place.querySelector('.al-list'), find = place.querySelector('[type=search]');
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(text); } };
  const share = (url, many) => `<button type="button" class="btn small primary" data-copy="${esc(message(url, many))}">${tr(['Сілтемені көшіру', 'Скопировать ссылку', 'Copy the link'])}</button><a class="btn small" target="_blank" rel="noopener" href="${esc(whatsapp(message(url, many)))}">WhatsApp</a>`;
  const item = (key, name, facts, side, content) => `<details class="al-item" data-key="${esc(key)}" ${open.has(key) ? 'open' : ''}><summary><span><b>${name}</b><small>${facts}</small></span>${side}</summary><div class="al-in">${content}</div></details>`;

  const personHtml = (r, folders) => {
    const name = nameOf(r), used = r.activated_at, end = finished(r);
    const state = r.progress ? ['on', `${r.progress}%`] : ['on', tr(['ашты', 'открыл', 'opened'])];
    const facts = [used ? ago(lastOf(r), site.fmtDate) : `${tr(['ашпаған', 'не открыт', 'not opened'])} · ${site.fmtDate(r.created_at)}`, ageText(r.age), r.note !== name && name && (folders || !r.batch) && r.note].filter(Boolean).map(esc).join(' · ');
    return item(r.code, esc(name || r.note || r.code), facts, `<span class="al-do">${end ? `<a class="btn small primary" href="${MODES.qabilet.result(r.person)}">${tr(['Нәтижесі', 'Результат', 'Result'])}</a>` : !used ? `<button type="button" class="btn small primary" data-copy="${esc(message(codeLink(r.code)))}">${tr(['Көшіру', 'Скопировать', 'Copy'])}</button>` : `<i class="${state[0]}">${state[1]}</i>`}${site.deleteButton(`data-del="${r.code}"`)}</span>`,
      `<div class="al-ask"></div><p>${r.code}${r.phone ? ` · <a href="tel:${esc(r.phone)}">${esc(r.phone)}</a>` : ''}</p>${end || !used ? '' : `<button type="button" class="btn small primary" data-copy="${esc(`${tr(CONTINUE)}\n${codeLink(r.code)}`)}">${tr(['Сілтемесін көшіру', 'Скопировать ссылку', 'Copy the link'])}</button>`}`);
  };
  const groupsOf = () => {
    const groups = new Map();
    rows.forEach((r) => { const key = r.batch || r.code; groups.set(key, [...(groups.get(key) || []), r]); });
    return [...groups.values()].sort((a, b) => (a[0].created_at < b[0].created_at ? 1 : -1));
  };
  const folderHtml = (group) => {
    const [first] = group, used = group.filter((r) => r.activated_at).length, end = group.filter(finished).length, left = group.length - used;
    const people = [...group].sort((a, b) => (b.activated_at ? new Date(lastOf(b)) : 0) - (a.activated_at ? new Date(lastOf(a)) : 0));
    return item(first.batch, `📁 ${esc(first.note || site.fmtDate(first.created_at))}`, tr([`${group.length} орын, ${used} ашты, ${end} бітірді`, `мест: ${group.length}, открыли: ${used}, завершили: ${end}`, `${group.length} places, ${used} opened, ${end} finished`]),
      `<span class="al-do">${left ? `<button type="button" class="btn small primary" data-copy="${esc(message(batchLink(first.batch), true))}">${tr(['Көшіру', 'Скопировать', 'Copy'])}</button>` : ''}${site.deleteButton(`data-folder="${first.batch}"`)}</span>`,
      `<div class="al-ask"></div>${left ? `<a class="btn small" target="_blank" rel="noopener" href="${esc(whatsapp(message(batchLink(first.batch), true)))}">WhatsApp</a>` : ''}<button type="button" class="btn small ghost" data-add="${first.batch}">+ ${tr(['Орын қосу', 'Места', 'Places'])}</button>
      <form data-more="${first.batch}" hidden><input name="n" type="number" min="1" max="500" value="10" required aria-label="${tr(['Тағы неше адамға', 'Ещё на сколько человек', 'For how many more'])}"><button class="btn small primary">${tr(['Қосу', 'Добавить', 'Add'])}</button></form>
      <div class="al-sub">${people.filter((r) => r.activated_at).map((r) => personHtml(r)).join('')}${left ? `<p>${tr([`Тағы ${left} орын бос`, `Свободных мест: ${left}`, `${left} places free`])}</p>` : ''}</div>`);
  };
  const moreButton = (what, n) => (n > 0 ? `<button type="button" class="al-more" data-more-of="${what}">${what === 'folders' ? tr([`Тағы ${n} папка`, `Ещё папок: ${n}`, `${n} more folders`]) : tr([`Тағы ${n} адам`, `Ещё ${n}`, `${n} more`])}</button>` : '');

  const draw = () => {
    const groups = groupsOf(), folders = groups.filter((g) => g.length > 1), waiting = groups.filter((g) => g.length === 1 && !g[0].activated_at).flat();
    const seen = allFolders ? folders : folders.slice(0, FOLDERS);
    foldersBox.innerHTML = folders.length || waiting.length ? `<h2>${tr(['Папкалар', 'Папки', 'Folders'])}</h2><div class="surface al-list">${seen.map(folderHtml).join('')}${moreButton('folders', folders.length - seen.length)}
      ${waiting.length ? item('waiting', tr(['Жеке сілтемелер', 'Личные ссылки', 'Links for one person']), tr([`${waiting.length} сілтеме әлі ашылмаған`, `ещё не открыты: ${waiting.length}`, `${waiting.length} not opened yet`]), '', `<div class="al-sub">${waiting.map((r) => personHtml(r)).join('')}</div>`) : ''}</div>` : '';
    drawPeople();
    bind(foldersBox);
  };
  const drawPeople = () => {
    const words = plain(find.value).split(/\s+/).filter(Boolean);
    const people = rows.filter((r) => (words.length ? words.every((word) => plain([nameOf(r), r.note, r.code, r.phone].join(' ')).includes(word)) : r.activated_at))
      .sort((a, b) => (b.activated_at ? new Date(lastOf(b)) : 0) - (a.activated_at ? new Date(lastOf(a)) : 0));
    list.innerHTML = people.slice(0, shown).map((r) => personHtml(r, true)).join('') + moreButton('people', people.length - shown)
      || `<p>${words.length ? tr(['Ондай адам табылмады.', 'Никого не нашлось.', 'Nobody found.']) : tr(['Тестті әлі ешкім ашқан жоқ.', 'Тест пока никто не открывал.', 'Nobody has opened the test yet.'])}</p>`;
    bind(list);
  };
  const again = () => { if (here()) renew().catch(fail); };
  const bind = (box) => {
    const each = (selector, run) => box.querySelectorAll(selector).forEach(run);
    each('.al-item', (d) => { d.ontoggle = () => (d.open ? open.add(d.dataset.key) : open.delete(d.dataset.key)); });
    each('[data-copy]', (b) => { b.onclick = () => copy(b.dataset.copy); });
    each('[data-del]', (b) => { b.onclick = () => { const r = rows.find((x) => x.code === b.dataset.del), row = b.closest('.al-item'); row.open = true; site.askDeleteCode(row.querySelector('.al-ask'), r.code, nameOf(r), again); }; });
    each('[data-folder]', (b) => { b.onclick = () => { const row = b.closest('.al-item'); row.open = true; askDeleteFolder(row.querySelector('.al-ask'), rows.filter((r) => r.batch === b.dataset.folder), load, site, again); }; });
    each('[data-add]', (b) => { b.onclick = () => { const more = box.querySelector(`[data-more="${b.dataset.add}"]`); more.hidden = !more.hidden; if (!more.hidden) more.n.select(); }; });
    each('[data-more-of=folders]', (b) => { b.onclick = () => { allFolders = true; draw(); }; });
    each('[data-more-of=people]', (b) => { b.onclick = () => { shown += PEOPLE * 2; drawPeople(); }; });
    each('form[data-more]', (more) => { more.onsubmit = async (e) => {
      e.preventDefault();
      const button = more.querySelector('button');
      if (button.disabled) return;
      button.disabled = true;
      const { error } = await sb.rpc('admin_add_codes', { p_batch: more.dataset.more, p_qty: +more.n.value });
      if (error) { button.disabled = false; return fail(error); }
      again();
    }; });
  };

  const isMany = () => form.who.value === 'many';
  const who = () => {
    form.n.hidden = !isMany();
    form.note.placeholder = isMany() ? tr(['Топтың аты', 'Название группы', 'Name of the group']) : tr(['Аты-жөні (міндетті емес)', 'Имя (необязательно)', 'Name (optional)']);
    form.note.setAttribute('aria-label', form.note.placeholder);
  };
  form.querySelectorAll('[name=who]').forEach((radio) => (radio.onchange = who));
  who();
  form.oninput = () => { ready.innerHTML = ''; };  // the link shown belongs to what was made before
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = form.querySelector('button.primary'), note = form.note.value.trim(), qty = isMany() ? +form.n.value : 1;
    if (button.disabled) return;
    button.disabled = true;
    try {
      const { data, error } = await sb.rpc('admin_create_qabilet_codes', { p_qty: qty, p_days: 365, p_note: note });
      if (error) throw error;
      form.note.value = '';
      await renew();
      if (!here()) return;
      const url = data.length > 1 ? batchLink(rows.find((r) => r.code === data[0]).batch) : codeLink(data[0]);
      ready.innerHTML = `<p><b>${tr(['Дайын', 'Готово', 'Ready'])}</b> ${data.length > 1 ? tr([`${data.length} адамға осы бір сілтеме`, `одна ссылка на всех: ${data.length}`, `one link for ${data.length} people`]) : esc(note)}</p><input readonly value="${esc(url)}">${share(url, data.length > 1)}`;
      bind(ready);
    } catch (error) { fail(error); } finally { button.disabled = false; }
  };

  const renew = async () => {
    rows = await load();
    if (!here()) return;
    draw();
    site.renewStats?.();
  };
  // Renews by itself while the page is in front. It waits when somebody is deleting or typing in a list.
  const busy = () => place.querySelector('.delete-ask, form[data-more]:not([hidden])');
  const timer = setInterval(async () => {
    if (!here() || !place.isConnected) return clearInterval(timer);
    if (document.hidden || busy()) return;
    try {
      const latest = await load();
      if (!here() || busy()) return;
      rows = latest;
      draw();  // also moves the times on
      site.renewStats?.();
    } catch (error) { console.warn(error); }  // no connection: the next round tries again
  }, EVERY);
  find.oninput = () => { shown = PEOPLE; drawPeople(); };
  draw();
}
