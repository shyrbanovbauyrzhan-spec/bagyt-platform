// BAĞYT · the numbers of the ÄLEUET test on its admin page: how many began and finished, and what they say about the test.
import { tr } from './i18n.js?v=89';
import { ASK, QUESTIONS } from './aleuet-feedback.js?v=139';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const share = (part, all) => (all ? Math.round((part / all) * 100) : 0);
const middle = (list) => { const sorted = [...list].sort((a, b) => a - b), half = sorted.length >> 1; return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2; };
const nameOf = (r) => esc([r.first_name, r.last_name].filter(Boolean).join(' '));

const bar = (label, n, all) => `<li><span>${label}</span><i><b style="width:${share(n, all)}%"></b></i><span>${n} · ${share(n, all)}%</span></li>`;

function answersHtml(rows, fmtDate) {
  const said = rows.filter((r) => r.answers);
  if (!said.length) return ASK ? `<p class="muted">${tr(['Тест соңындағы сұрақтарға әлі ешкім жауап берген жоқ.', 'На вопросы после теста пока никто не ответил.', 'Nobody has answered the questions after the test yet.'])}</p>` : '';
  const blocks = QUESTIONS.map((q) => {
    const got = said.filter((r) => r.answers[q.key] !== undefined);
    if (!got.length) return '';
    const options = q.kind === 'stars' ? [5, 4, 3, 2, 1].map((n) => [n, '★'.repeat(n)]) : q.options.map(([value, label]) => [value, tr(label)]);
    const mean = q.kind === 'stars' ? `: ${(got.reduce((sum, r) => sum + r.answers[q.key], 0) / got.length).toFixed(1).replace('.', ',')} / 5` : '';
    return `<div><h4>${tr(q.short || q.text)}${mean} <small class="muted">${tr([`${got.length} жауап`, `ответов: ${got.length}`, `${got.length} answers`])}</small></h4>
      <ul class="as-bars">${options.map(([value, label]) => bar(label, got.filter((r) => [r.answers[q.key]].flat().includes(value)).length, got.length)).join('')}</ul></div>`;
  }).join('');
  const notes = said.filter((r) => r.note).sort((a, b) => (a.answered_at < b.answered_at ? 1 : -1));
  return `<h3>${tr(['Тест туралы пікір', 'Отзывы о тесте', 'What people say'])} <small class="muted">${tr([`${said.length} адам жауап берді`, `ответили: ${said.length}`, `${said.length} people answered`])}</small></h3>
    <div class="as-grid">${blocks}</div>
    ${notes.length ? `<details class="as-more" open><summary>${tr(['Ұсыныстар мен ескертулер', 'Предложения и замечания', 'Suggestions and remarks'])} · ${notes.length}</summary><ul class="list">${notes.map((r) => `<li class="wrap"><span>${esc(r.note)}<br><small class="muted">${nameOf(r)} · ${fmtDate(r.answered_at)}</small></span></li>`).join('')}</ul></details>` : ''}`;
}

/** Fills the place with the numbers. Returns the way to load them again. site: codesSite() of app.js. */
export async function aleuetStats(place, site) {
  const load = async () => {
    const rows = await site.allRows(() => site.sb.rpc('admin_test_stats', { p_test: 'qabilet' }));
    if (!site.here() || !place.isConnected) return;
    const done = rows.filter((r) => r.finished), open = rows.filter((r) => !r.finished);
    const minutes = done.map((r) => (new Date(r.completed_at) - new Date(r.started_at)) / 60000).filter((n) => n > 0 && n < 180);  // longer ones were continued after a break
    const today = new Date().toDateString(), doneToday = done.filter((r) => new Date(r.completed_at).toDateString() === today).length;
    const tiles = [[rows.length, ['тестті ашты', 'открыли тест', 'opened the test']], [done.length, [`бітірді (${share(done.length, rows.length)}%)`, `завершили (${share(done.length, rows.length)}%)`, `finished (${share(done.length, rows.length)}%)`]],
      [open.length, ['әлі бітірген жоқ', 'ещё не завершили', 'not finished yet']], [doneToday, ['бүгін бітірді', 'завершили сегодня', 'finished today']],
      ...(minutes.length ? [[tr([`${Math.round(middle(minutes))} мин`, `${Math.round(middle(minutes))} мин`, `${Math.round(middle(minutes))} min`]), ['әдетте кететін уақыт', 'обычно занимает', 'usual time']]] : [])];
    place.innerHTML = `<section class="surface pad as"><h2>${tr(['ÄLEUET статистикасы', 'Статистика ÄLEUET', 'ÄLEUET in numbers'])}</h2>
      ${rows.length ? `<div class="as-tiles">${tiles.map(([n, label]) => `<div><b>${n}</b><span>${tr(label)}</span></div>`).join('')}</div>
      ${open.length ? `<details class="as-more"><summary>${tr(['Кім қай жерде тоқтады', 'Кто где остановился', 'Who stopped where'])} · ${open.length}</summary><ul class="as-bars">${open.map((r) => `<li><span>${nameOf(r)} <small class="muted">${site.fmtDate(r.started_at)}</small></span><i><b style="width:${r.progress}%"></b></i><span>${r.progress}%</span></li>`).join('')}</ul></details>` : ''}
      ${answersHtml(rows, site.fmtDate)}` : `<p class="muted">${tr(['Тестті әлі ешкім ашқан жоқ.', 'Тест пока никто не открывал.', 'Nobody has opened the test yet.'])}</p>`}</section>`;
  };
  await load();
  return load;
}
