// BAĞYT · «16 тұлға типі» result screen and designed PDF.
import { storyImage } from './test-stories.js?v=26';
import { getLang, t } from './i18n.js?v=27';
import { art, icon } from './art.js?v=25';
import { PORTRAITS, AXES } from './tests/types16.js?v=26';
import { EXTRA, GROUPS, groupOf, AXIS_TEXT, strengthWord } from './tests/types16more.js?v=25';

const tx = (o) => (o && typeof o === 'object' && 'kk' in o ? o[getLang()] ?? o.kk : o ?? '');
const L = (kk, ru, en) => ({ kk, ru, en });
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uniq = (arr) => { const seen = new Set(); return arr.filter((x) => { const k = tx(x).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); };
const ul = (arr) => `<ul class="tips">${arr.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>`;
const chips = (s, n = 99) => { const seen = new Set(); const list = (Array.isArray(s) ? s.map(tx).join(', ') : tx(s)).split(', ').map((c) => c.trim()).filter((c) => { const k = c.toLowerCase(); if (!c || seen.has(k)) return false; seen.add(k); return true; });
  return `<p class="pf-careers">${list.slice(0, n).map((c) => `<span>${esc(c.charAt(0).toUpperCase() + c.slice(1))}</span>`).join('')}</p>`; };
const U = {
  type: L('Сенің тұлға типің', 'Твой тип личности', 'Your personality type'),
  axes: L('Төрт шкала: сен қайсысына жақынсың', 'Четыре шкалы: к чему ты ближе', 'Four scales: where you lean'),
  axesHint: L('Әр шкалада екі полюс бар. Пайыз — сенің жауаптарыңның қанша бөлігі сол жаққа қарағанын көрсетеді.', 'На каждой шкале два полюса. Процент показывает, какая доля твоих ответов склонилась в эту сторону.', 'Each scale has two poles. The percentage shows how much of your answers leaned that way.'),
  about: L('Сен қандай адамсың', 'Какой ты человек', 'What you are like'),
  plus: L('Мықты тұстарың', 'Сильные стороны', 'Strengths'),
  grow: L('Өсу тұстарың', 'Зоны роста', 'Growth areas'),
  careers: L('Саған келетін мамандықтар', 'Подходящие профессии', 'Careers that fit you'),
  study: L('Қалай оқу тиімді', 'Как тебе лучше учиться', 'How you learn best'),
  team: L('Командада', 'В команде', 'In a team'),
  more: L('Толық сипаттама, барлық мамандықтар және кеңестер PDF есепте.', 'Полное описание, все профессии и советы — в PDF-отчёте.', 'The full description, all careers and tips are in the PDF report.'),
  note: L('Бұл нәтиже — бағыт қана, үкім емес. Мамандық таңдау бір тестпен шектелмейді: оны басқа тесттермен және профориентологпен бірге талда.', 'Этот результат — ориентир, а не приговор. Выбор профессии не ограничивается одним тестом: обсуди его с другими результатами и профориентологом.', 'This result is a pointer, not a verdict. Discuss it with your other results and your counselor.'),
  group: L('Сенің тобың', 'Твоя группа', 'Your group'),
  report: L('Жеке есеп', 'Личный отчёт', 'Personal report'),
};
const POLE = { EI: ['E', 'I'], SN: ['S', 'N'], TF: ['T', 'F'], JP: ['J', 'P'] };

export const typeTitle = (code) => `${code} · ${tx(EXTRA[code].pop)} (${tx(PORTRAITS[code].name)})`;
export const emblem = (code, size = 120) => { const g = GROUPS[groupOf(code)]; return art(EXTRA[code].glyph, { shape: 'shield', c1: g.color, c2: g.c2, size, ring: true }); };

function axisBlock(res, ax, full) {
  const v = res.pct[ax], [A, B] = POLE[ax], win = v >= 50 ? A : B, wp = v >= 50 ? v : 100 - v;
  const [nA, nB, what] = AXES[ax];
  const pn = tx(win === A ? nA : nB), sw = tx(strengthWord(wp));
  const sentence = tx(L(`Сен ${pn.toLowerCase()} жағына ${sw} жақынсың (${wp}%).`, `Ты ${sw} склоняешься к полюсу «${pn}» (${wp}%).`, `You lean ${sw} towards ${pn} (${wp}%).`));
  return `<div class="t16-axis"><div class="t16-axh"><small>${esc(tx(what))}</small></div>
    <div class="ax-row"><b class="${win === A ? 'win' : ''}">${A} · ${esc(tx(nA))} ${v}%</b><div class="ax-bar"><i style="width:${v}%"></i></div><b class="${win === B ? 'win' : ''}">${100 - v}% ${esc(tx(nB))} · ${B}</b></div>
    <p><b>${esc(sentence)}</b> ${esc(tx(AXIS_TEXT[win]))}</p>
    ${full ? `<p class="muted small">${esc(tx(win === A ? nB : nA))}: ${esc(tx(AXIS_TEXT[win === A ? B : A]))} ${tx(L('Бұл жағы сенде', 'Эта сторона у тебя', 'This side is'))} ${100 - wp}%.</p>` : ''}</div>`;
}

export function t16View(res) {
  const code = res.code, P = PORTRAITS[code], X = EXTRA[code], G = GROUPS[groupOf(code)];
  if (!P || !X) return '';
  const scene = { NT: 'compass', NF: 'constellation', SJ: 'map', SP: 'workshop' }[groupOf(code)];
  return `<section class="t16-hero2 t16-bagyt" style="--c:${G.color};--c2:${G.c2}">
      <div class="t16-emb">${storyImage(scene)}<span class="t16-emblem-overlay">${emblem(code, 64)}</span></div>
      <div><p class="t16-kicker">${tx(U.type)}</p><p class="t16-code">${code}</p><h1>${esc(tx(X.pop))}</h1>
        <p class="big">${esc(tx(P.name))} · ${esc(tx(P.tag))}</p><span class="tag t16-g">${esc(tx(G.name))}</span></div></section>
    <section class="surface pad"><h2>${icon('compass', 26)} ${tx(U.axes)}</h2><p class="muted small">${tx(U.axesHint)}</p>${['EI', 'SN', 'TF', 'JP'].map((a) => axisBlock(res, a, false)).join('')}</section>
    <section class="surface pad"><h2>${icon('person', 26)} ${tx(U.about)}</h2><p class="lead">${esc(tx(P.about))}</p><p>${esc(tx(X.long[0]))}</p></section>
    <div class="grid2"><section class="surface pad"><h2>${icon('bolt', 24)} ${tx(U.plus)}</h2>${ul(uniq([...P.strengths, ...X.plus]).slice(0, 6))}</section>
      <section class="surface pad"><h2>${icon('plant', 24)} ${tx(U.grow)}</h2>${ul(uniq([...P.growth, ...X.grow]).slice(0, 5))}</section></div>
    <section class="surface pad"><h2>${icon('briefcase', 24)} ${tx(U.careers)}</h2>${chips([P.careers, X.careers], 14)}
      <p class="muted small">${tx(U.more)}</p></section>
    <p class="muted small">${tx(U.note)}</p>`;
}

export function t16Pdf(res, { who, date }) {
  const code = res.code, P = PORTRAITS[code], X = EXTRA[code], G = GROUPS[groupOf(code)];
  const head = (n) => `<header class="pdf-top"><b>BAĞYT</b><span>${tx(L('16 тұлға типі', '16 типов личности', '16 personality types'))}</span><span>${n}</span></header>`;
  const cover = `<section class="pdf-page pdf-cover theme-compass"><div class="pdf-brand">BAĞYT<small>${t('brand_sub')}</small></div>
    <h1 style="font-size:40px">${tx(U.type)}</h1><p class="pdf-who">${esc(who)} · ${date}</p>
    <div class="t16-pdfemb">${emblem(code, 220)}</div><p class="t16-code" style="font-size:64px;margin:6px 0">${code}</p>
    <h2 style="font-size:34px;margin:0">${esc(tx(X.pop))}</h2><p class="pdf-sub">${esc(tx(P.name))} · ${esc(tx(P.tag))}</p>
    <p class="pdf-intro">${tx(L('Бұл есеп сенің энергияңды, ақпаратты қабылдау тәсіліңді, шешім қабылдау стиліңді және өмір салтыңды сипаттайды. Ол сенің мықты тұстарыңды, өсу бағыттарыңды және саған лайық мамандықтарды көрсетеді.', 'Этот отчёт описывает, откуда ты берёшь энергию, как воспринимаешь информацию, принимаешь решения и строишь свою жизнь. Здесь твои сильные стороны, зоны роста и подходящие профессии.', 'This report describes where you get energy, how you take in information, decide and organise life — with strengths, growth areas and fitting careers.'))}</p></section>`;
  const axes = [['EI', 'SN'], ['TF', 'JP']].map((pair, index) => `<section class="pdf-page">${head(index + 2)}
    <h2>${icon('compass', 26)} ${tx(U.axes)}</h2>${index === 0 ? `<p class="muted">${tx(U.axesHint)}</p>` : ''}
    ${pair.map((axis) => axisBlock(res, axis, true)).join('')}
    ${index === 1 ? `<div class="pdf-summary" style="grid-template-columns:1fr"><div class="ps top"><h3>${icon('people', 20)} ${tx(U.group)}: ${esc(tx(G.name))}</h3><p>${esc(tx(G.about))}</p></div></div>` : ''}</section>`).join('');
  const about = `<section class="pdf-page t16-pdftext">${head(4)}<h2>${icon('person', 26)} ${tx(U.about)}</h2><p><b>${esc(tx(P.about))}</b></p>${X.long.map((p) => `<p>${esc(tx(p))}</p>`).join('')}
    <div class="pdf-summary"><div class="ps top"><h3>${icon('book', 20)} ${tx(U.study)}</h3><p>${esc(tx(X.study))}</p></div><div class="ps low"><h3>${icon('people', 20)} ${tx(U.team)}</h3><p>${esc(tx(X.team))}</p></div></div></section>`;
  const sw = `<section class="pdf-page t16-pdftext t16-dense">${head(5)}<h2>${icon('bolt', 26)} ${tx(U.plus)}</h2>${ul(uniq([...P.strengths, ...X.plus]))}
    <h2 style="margin-top:22px">${icon('plant', 26)} ${tx(U.grow)}</h2>${ul(uniq([...P.growth, ...X.grow]))}
    <h2 style="margin-top:22px">${icon('briefcase', 26)} ${tx(U.careers)}</h2>${chips([P.careers, X.careers])}
    <p class="muted">${tx(L('Мамандықтар тізімі — бағдар. Оларды өз қызығушылығыңмен, ҰБТ пәндеріңмен және басқа тест нәтижелерімен салыстыр.', 'Список профессий — ориентир. Сравни его со своими интересами, предметами ЕНТ и другими результатами.', 'The career list is a guide. Compare it with your interests, exam subjects and other results.'))}</p>
    <blockquote class="t16-quote">${tx(L('«Өзіңе ұнайтын іспен айналыссаң, өміріңде бір күн де жұмыс істемейсің».', '«Выбери работу по душе, и тебе не придётся работать ни дня».', '“Choose a job you love and you will never have to work a day.”'))}<cite>${tx(L('— танымал нақыл', '— известное изречение', '— popular saying'))}</cite></blockquote>
    <p class="pdf-foot">BAĞYT · ${t('brand_sub')} · ${date}</p></section>`;
  return cover + axes + about + sw;
}
export const t16Short = (res) => (EXTRA[res.code] ? `${res.code} · ${tx(EXTRA[res.code].pop)}` : res.code);
