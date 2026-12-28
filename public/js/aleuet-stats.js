// BAĞYT · the numbers of the ÄLEUET test on its admin page: one closed line, a tap opens the charts.
// The charts move by CSS alone (.as in app.css), each time their part opens.
import { tr } from './i18n.js?v=89';
import { ASK, QUESTIONS } from './aleuet-feedback.js?v=176';

const DAYS = 14;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const share = (part, all) => (all ? Math.round((part / all) * 100) : 0);
const middle = (list) => { const sorted = [...list].sort((a, b) => a - b), half = sorted.length >> 1; return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2; };
const nameOf = (r) => esc([r.first_name, r.last_name].filter(Boolean).join(' '));

/** A part that opens by a tap: its name, the main number beside it, the content. The key keeps it open after a refresh. */
const part = (key, title, value, content) => `<details class="as-part" data-part="${key}"><summary><span>${title}</span><b>${value}</b></summary><div class="as-in">${content}</div></details>`;
const bar = (label, percent, value, i) => `<li style="--i:${i}"><span>${label}</span><span>${value}</span><i><b style="width:${percent}%"></b></i></li>`;
const bars = (items) => `<ul class="as-bars">${items.map(([label, percent, value], i) => bar(label, percent, value, i)).join('')}</ul>`;

const ring = (percent) => `<svg class="as-ring" viewBox="0 0 120 120" role="img" aria-label="${percent}%"><circle cx="60" cy="60" r="52"/>${percent ? `<circle class="on" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 60 60)"/>` : ''}<text x="60" y="61">${percent}%</text></svg>`;

const dayText = (day, n) => tr([`${day}: ${n} адам бітірді`, `${day}: завершили ${n}`, `${day}: ${n} finished`]);
/** Finished tests by day. A tap or the pointer on a day writes its number above. */
function daysHtml(done) {
  const count = {};
  done.forEach((r) => { const key = new Date(r.completed_at).toDateString(); count[key] = (count[key] || 0) + 1; });
  const now = new Date(), days = Array.from({ length: DAYS }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - DAYS + 1 + i));
  const top = Math.max(1, ...days.map((d) => count[d.toDateString()] || 0));
  const short = (d) => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  return `<div class="as-days"><p aria-live="polite">${dayText(tr(['Бүгін', 'Сегодня', 'Today']), count[now.toDateString()] || 0)}</p>
    <div>${days.map((d, i) => { const n = count[d.toDateString()] || 0, text = dayText(i === DAYS - 1 ? tr(['Бүгін', 'Сегодня', 'Today']) : short(d), n);
    return `<button type="button" style="--i:${i}" data-day="${text}" aria-label="${text}"${i === DAYS - 1 ? ' class="on"' : ''}><i style="height:${n ? Math.max(6, (n / top) * 100) : 0}%"></i></button>`; }).join('')}</div>
    <small><span>${short(days[0])}</span><span>${tr(['бүгін', 'сегодня', 'today'])}</span></small></div>`;
}

function answersHtml(rows, fmtDate) {
  const said = rows.filter((r) => r.answers);
  if (!said.length) return ASK ? `<p class="muted">${tr(['Тест соңындағы сұрақтарға әлі ешкім жауап берген жоқ.', 'На вопросы после теста пока никто не ответил.', 'Nobody has answered the questions after the test yet.'])}</p>` : '';
  const blocks = QUESTIONS.map((q) => {
    const got = said.filter((r) => r.answers[q.key] !== undefined);
    if (!got.length) return '';
    const options = (q.kind === 'stars' ? [5, 4, 3, 2, 1].map((n) => [n, '★'.repeat(n)]) : q.options.map(([value, label]) => [value, tr(label)]))
      .map(([value, label]) => { const n = got.filter((r) => [r.answers[q.key]].flat().includes(value)).length; return [label, share(n, got.length), `${n} · ${share(n, got.length)}%`, n]; });
    // Beside the question: the mean of the stars, or the answer most people gave.
    const best = options.reduce((a, b) => (b[3] > a[3] ? b : a));
    const main = q.kind === 'stars' ? `${(got.reduce((sum, r) => sum + r.answers[q.key], 0) / got.length).toFixed(1).replace('.', ',')} ★` : `${best[0]}, ${best[1]}%`;
    return part(q.key, tr(q.short || q.text), main, bars(options));
  }).join('');
  const notes = said.filter((r) => r.note).sort((a, b) => (a.answered_at < b.answered_at ? 1 : -1));
  return `<h3>${tr(['Тест туралы пікір', 'Отзывы о тесте', 'What people say'])} <small class="muted">${tr([`${said.length} адам жауап берді`, `ответили: ${said.length}`, `${said.length} people answered`])}</small></h3>${blocks}
    ${notes.length ? part('notes', tr(['Ұсыныстар мен ескертулер', 'Предложения и замечания', 'Suggestions and remarks']), notes.length, `<ul class="as-notes">${notes.map((r) => `<li>${esc(r.note)}<br><small class="muted">${nameOf(r)} · ${fmtDate(r.answered_at)}</small></li>`).join('')}</ul>`) : ''}`;
}

/** Fills the place with the numbers. Returns the way to load them again. site: codesSite() of app.js. */
export async function aleuetStats(place, site) {
  let before;
  const load = async () => {
    const rows = await site.allRows(() => site.sb.rpc('admin_test_stats', { p_test: 'qabilet' }));
    if (!site.here() || !place.isConnected || before === JSON.stringify(rows)) return;  // nothing new: the open charts stay still
    before = JSON.stringify(rows);
    const done = rows.filter((r) => r.finished), open = rows.filter((r) => !r.finished);
    const minutes = done.map((r) => (new Date(r.completed_at) - new Date(r.started_at)) / 60000).filter((n) => n > 0 && n < 180);  // longer ones were continued after a break
    const usual = minutes.length ? Math.round(middle(minutes)) : 0;
    const wasOpen = [...place.querySelectorAll('details[open]')].map((d) => d.dataset.part);
    place.innerHTML = `<details class="surface as" data-part="all"><summary><span><b>${tr(['Статистика', 'Статистика', 'Statistics'])}</b>
      <small>${rows.length ? tr([`${rows.length} адам ашты, ${done.length} бітірді`, `открыли: ${rows.length}, завершили: ${done.length}`, `${rows.length} opened, ${done.length} finished`]) : tr(['Тестті әлі ешкім ашқан жоқ', 'Тест пока никто не открывал', 'Nobody has opened the test yet'])}</small></span></summary>
      ${rows.length ? `<div class="as-body"><div class="as-top">${ring(share(done.length, rows.length))}<p><b>${tr([`${done.length} адам тестті бітірді`, `Завершили тест: ${done.length}`, `${done.length} finished the test`])}</b>
        ${usual ? `<span>${tr([`Әдетте ${usual} минут кетеді`, `Обычно занимает ${usual} мин`, `It usually takes ${usual} min`])}</span>` : ''}</p></div>
      ${done.length ? daysHtml(done) : ''}
      ${open.length ? part('open', tr(['Әлі бітірмегендер', 'Ещё не завершили', 'Not finished yet']), open.length, bars(open.map((r) => [`${nameOf(r)} <small class="muted">${site.fmtDate(r.started_at)}</small>`, r.progress, `${r.progress}%`]))) : ''}
      ${answersHtml(rows, site.fmtDate)}</div>` : ''}</details>`;
    place.querySelectorAll('details').forEach((d) => { d.open = wasOpen.includes(d.dataset.part); });
    const days = place.querySelector('.as-days');
    const show = ({ target }) => {
      const day = target.closest('[data-day]');
      if (!day) return;
      days.querySelector('.on')?.classList.remove('on');
      day.classList.add('on');
      days.querySelector('p').textContent = day.dataset.day;
    };
    if (days) days.onclick = days.onpointerover = days.onfocusin = show;
  };
  await load();
  return load;
}
