// BAĞYT · shared result screen + designed PDF for "profile" tests (RIASEC, Egogram, Enneagram,
// Motivation, Values, Work preferences). Each test supplies its types, texts and a hero style.
import { coverOf, storyImage } from './test-stories.js?v=31';
import { getLang, t } from './i18n.js?v=31';
import { art, icon } from './art.js?v=30';

const tx = (o) => (o && typeof o === 'object' && 'kk' in o ? o[getLang()] ?? o.kk : o ?? '');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = (kk, ru, en) => ({ kk, ru, en });
const ul = (arr) => `<ul class="tips">${(arr || []).map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>`;

export const LVL = {
  high: L('Жоғары деңгей', 'Высокий уровень', 'High level'),
  mid: L('Орташа деңгей', 'Средний уровень', 'Medium level'),
  low: L('Төмен деңгей', 'Низкий уровень', 'Low level'),
};
export const levelOf = (p) => (p >= 67 ? 'high' : p >= 34 ? 'mid' : 'low');
const UI = {
  what: L('Бұл не?', 'Что это?', 'What is it?'),
  you: L('Сенде қалай көрінеді', 'Как это проявляется у тебя', 'How it shows in you'),
  plus: L('Саған не береді', 'Что это тебе даёт', 'What it gives you'),
  grow: L('Кеңестер', 'Советы', 'Tips'),
  fields: L('Жақын салалар', 'Близкие сферы', 'Related fields'),
  all: L('Барлық көрсеткіштер', 'Все показатели', 'All scales'),
  portrait: L('Психологиялық портрет', 'Психологический портрет', 'Psychological portrait'),
  top: L('Ең айқын көрінетіні', 'Ярче всего выражено', 'Most pronounced'),
  low: L('Ең әлсіз көрінетіні', 'Слабее всего выражено', 'Least pronounced'),
  report: L('Жеке есеп', 'Личный отчёт', 'Personal report'),
  remember: L('Есіңде болсын', 'Помни', 'Remember'),
  about: L('Әр көрсеткіш туралы', 'О каждом показателе', 'About each scale'),
  stats: L('Нәтиже бір қарағанда', 'Результат одним взглядом', 'Your result at a glance'),
  careers: L('Саған лайық мамандықтар', 'Подходящие профессии', 'Careers that fit'),
  balanced: L('Теңгерімді', 'Баланс', 'Balanced'),
  closer: L('Саған жақыны', 'Тебе ближе', 'Closer to you'),
};

/** level key for a scale; bipolar tests use a / mid / b */
const lvOf = (P, k, p) => (P.bipolar ? (p >= 63 ? 'b' : p <= 37 ? 'a' : 'mid') : (P.level || levelOf)(p, k));
const lvName = (P, k, lv) => (P.bipolar ? (lv === 'mid' ? tx(UI.balanced) : `${tx(UI.closer)}: ${tx(P.types[k][lv].name)}`) : tx(LVL[lv]));

const med = (P, k, size, side) => { const T = side ? P.types[k][side] : P.types[k]; const B = P.types[k];
  return art(T.glyph, { shape: P.shape || 'circle', c1: B.color, c2: B.c2 || B.color, size, cls: 'pf-img' }); };
const pctWords = (p) => (p >= 80 ? L('өте айқын көрінеді', 'выражено очень ярко', 'is very strongly expressed') : p >= 60 ? L('айқын көрінеді', 'выражено заметно', 'is clearly expressed') : p >= 40 ? L('орташа деңгейде', 'выражено умеренно', 'is moderately expressed') : p >= 20 ? L('әлсіз көрінеді', 'выражено слабо', 'is weakly expressed') : L('өте әлсіз көрінеді', 'почти не выражено', 'is barely expressed'));
const pctLine = (T, p) => `${esc(tx(T.short || T.name))} — ${p}%. ${tx(L(`Сен 100 ұпайдан ${p} ұпай жинадың, яғни бұл қасиет сенде`, `Ты набрал(а) ${p} баллов из 100, то есть это качество у тебя`, `You scored ${p} out of 100, so this trait`))} ${tx(pctWords(p))}.`;

// ---------- hero visuals ----------
function nodeHtml(P, k, res, size, extra = '') {
  const T = P.types[k], p = res.pct[k];
  return `<button class="pf-node ${extra}" data-k="${k}" style="--c:${T.color}">${med(P, k, size)}<span class="pf-name">${esc(tx(T.short || T.name))}</span><b>${p}%</b></button>`;
}
function radial(P, res, still) {
  const keys = P.order, n = keys.length, R = 40;
  const pos = keys.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [50 + R * Math.cos(a), 50 + R * Math.sin(a)]; });
  const poly = keys.map((k, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n, r = 6 + (R - 6) * res.pct[k] / 100; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`; }).join(' ');
  let lines = `<polygon points="${pos.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#ffffff55" stroke-width=".5"/>`;
  if (P.style === 'ennea') {
    const at = (num) => pos[keys.indexOf(String(num))].join(',');
    lines = `<circle cx="50" cy="50" r="${R}" fill="none" stroke="#ffffff55" stroke-width=".5"/>
      <polygon points="${[9, 3, 6].map(at).join(' ')}" fill="none" stroke="#ffffff66" stroke-width=".45"/>
      <polyline points="${[1, 4, 2, 8, 5, 7, 1].map(at).join(' ')}" fill="none" stroke="#ffffff66" stroke-width=".45"/>`;
  }
  return `<div class="pf-radial ${P.style}">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}
      <polygon class="pf-poly" points="${poly}" fill="#f4c76555" stroke="#f4c765" stroke-width=".8"/></svg>
    ${keys.map((k, i) => `<div class="pf-at" style="left:${pos[i][0]}%;top:${pos[i][1]}%">${nodeHtml(P, k, res, Math.round(34 + res.pct[k] * 0.3), (still ? '' : 'live ') + (k === res.top[0] ? 'active' : ''))}</div>`).join('')}
  </div>`;
}
function ego(P, res) {
  return `<div class="pf-ego">${P.order.map((k) => { const T = P.types[k];
    return `<button class="pf-node pf-egocol ${k === res.top[0] ? 'active' : ''}" data-k="${k}" style="--c:${T.color}">
      <span class="pf-egobar"><i style="height:${Math.max(res.pct[k], 4)}%">${med(P, k, 46)}</i></span>
      <b>${res.pct[k]}${P.showRank === false ? '/100' : '%'}</b><span class="pf-name">${esc(tx(T.short || T.name))}</span></button>`; }).join('')}</div>`;
}
function gauge(P, res) {
  const C = 2 * Math.PI * 42;
  return `<div class="pf-gauges">${res.top.map((k, i) => { const T = P.types[k], p = res.pct[k];
    return `<button class="pf-node pf-gauge ${i === 0 ? 'active' : ''}" data-k="${k}" style="--c:${T.color}">
      <span class="pf-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#ffffff22" stroke-width="9"/>
      <circle cx="50" cy="50" r="42" fill="none" stroke="${T.color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * p / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/></svg>${med(P, k, 44)}</span>
      <b>${p}%</b><span class="pf-name">${esc(tx(T.short || T.name))}</span></button>`; }).join('')}</div>`;
}
function podium(P, res) {
  const [a, b, c, ...rest] = res.top;
  const big = (k, place) => `<button class="pf-node pf-pod p${place} ${place === 1 ? 'active' : ''}" data-k="${k}" style="--c:${P.types[k].color}"><em>${place}</em>${med(P, k, place === 1 ? 84 : 66)}<span class="pf-name">${esc(tx(P.types[k].name))}</span><b>${res.pct[k]}%</b></button>`;
  return `<div class="pf-podium">${big(b, 2)}${big(a, 1)}${big(c, 3)}</div>
    <div class="pf-shelf">${rest.map((k, i) => `<button class="pf-node pf-chip" data-k="${k}" style="--c:${P.types[k].color}"><em>${i + 4}</em>${med(P, k, 34)}<span class="pf-name">${esc(tx(P.types[k].name))}</span><b>${res.pct[k]}%</b></button>`).join('')}</div>`;
}
function bipolarRows(P, res) {
  return `<div class="pf-bip">${P.order.map((k, i) => { const T = P.types[k], p = res.pct[k], lv = lvOf(P, k, p);
    return `<button class="pf-node pf-row ${i === 0 ? 'active' : ''}" data-k="${k}" style="--c:${T.color}">
      <span class="pf-pole ${lv === 'a' ? 'win' : ''}">${med(P, k, 38, 'a')}<small>${esc(tx(T.a.name))}</small></span>
      <span class="pf-track"><i style="left:${p}%"></i><u style="width:${Math.abs(p - 50)}%;left:${Math.min(p, 50)}%"></u></span>
      <span class="pf-pole ${lv === 'b' ? 'win' : ''}">${med(P, k, 38, 'b')}<small>${esc(tx(T.b.name))}</small></span></button>`; }).join('')}</div>`;
}
function hero(P, res, still = false) {
  if (P.style === 'hex' || P.style === 'ennea') return radial(P, res, still);
  if (P.style === 'trait-bars') return `<div class="trait-bars">${P.order.map(k => `<button type="button" class="pf-node trait-bar ${k === res.top[0] ? 'active' : ''}" data-k="${k}">
    ${med(P, k, 32)}<span>${esc(tx(P.types[k].name))}</span><b>${res.pct[k]}/100</b>
    <span class="hb-track" aria-hidden="true"><i style="width:${res.pct[k]}%;background:#e9c981"></i></span></button>`).join('')}</div>`;
  if (P.style === 'ego') return ego(P, res);
  if (P.style === 'gauge') return gauge(P, res);
  if (P.style === 'podium') return podium(P, res);
  return bipolarRows(P, res);
}

// ---------- detail + chart ----------
export function detailHtml(P, k, res, full = false) {
  const T = P.types[k], p = res.pct[k];
  if (P.showRank === false) {
    return `<div class="g-detail pf-detail" style="--c:${T.color}"><div class="g-detail-head">${med(P, k, 52)}<h3>${esc(tx(T.name))} · ${p}/100</h3></div>
      <p>${esc(tx(T.about))}</p><p>${esc(tx(T.grow[0]))}</p></div>`;
  }
  const lv = lvOf(P, k, p);
  if (P.bipolar) {
    const pole = (side) => `<div class="pf-polecard ${lv === side ? 'win' : ''}">${med(P, k, 48, side)}<b>${esc(tx(T[side].name))}</b><p>${esc(tx(T[side].about))}</p></div>`;
    return `<div class="g-detail pf-detail" style="--c:${T.color}"><div class="g-detail-head">${med(P, k, 56)}<div><h3>${esc(tx(T.name))}</h3><span class="tag">${esc(lvName(P, k, lv))}</span></div></div>
      <div class="pf-poles">${pole('a')}<div class="pf-vs"><span class="pf-track"><i style="left:${p}%"></i></span><small>${100 - p}% · ${p}%</small></div>${pole('b')}</div>
      <p><b>${tx(UI.you)}:</b> ${esc(tx(T.lv[lv]))}</p>${full && T.more ? `<p>${esc(tx(T.more[lv]))}</p>` : ''}
      <p class="pf-tip">${icon('bulb', 20)} ${esc(tx(T.tip[lv]))}</p></div>`;
  }
  const n = full ? 99 : 3;
  const careers = T.careers ? tx(T.careers).split(', ') : null;
  return `<div class="g-detail pf-detail ${full ? 'full' : ''}" style="--c:${T.color}"><div class="g-detail-head">${med(P, k, 60)}<div><h3>${esc(tx(T.name))} — ${p}%</h3><span class="tag">${esc(lvName(P, k, lv))}</span></div></div>
    <p class="pf-pct">${pctLine(T, p)}</p>
    <p><b>${tx(UI.what)}</b> ${esc(tx(T.about))}</p>
    ${full && T.long ? T.long.map((x) => `<p>${esc(tx(x))}</p>`).join('') : ''}
    <p><b>${tx(UI.you)}:</b> ${esc(tx(T.lv[lv]))}</p>
    <div class="g-cols"><div><h4>${icon('bolt', 16)} ${tx(P.plusLabel || UI.plus)}</h4>${ul((T.plus || []).slice(0, n))}</div>
      <div><h4>${icon('plant', 16)} ${tx(P.growLabel || UI.grow)}</h4>${ul((T.grow || []).slice(0, n))}</div></div>
    ${careers ? `<h4>${icon('briefcase', 16)} ${tx(UI.careers)}</h4><p class="pf-careers">${careers.slice(0, full ? 99 : 8).map((c) => `<span>${esc(c.charAt(0).toUpperCase() + c.slice(1))}</span>`).join('')}</p>` : ''}
    ${T.fields ? `<h4>${icon('compass', 16)} ${tx(UI.fields)}</h4><p>${esc(tx(T.fields))}</p>` : ''}</div>`;
}
export function chartHtml(P, res) {
  if (P.bipolar) return bipolarRows(P, res);
  if (P.order.length > 6 || P.showRank === false) return `<div class="hbars">${res.top.map((k) => { const T = P.types[k];
    return `<div class="hbar">${med(P, k, 30)}<span class="hb-name">${esc(tx(T.short || T.name))}</span><span class="hb-track"><i style="width:${Math.max(res.pct[k], 2)}%;background:linear-gradient(90deg,${T.color}aa,${T.color})"></i></span><b>${res.pct[k]}${P.showRank === false ? '/100' : '%'}</b></div>`; }).join('')}</div>`;
  return `<div class="cols">${res.top.map((k) => { const T = P.types[k];
    return `<div class="col"><b>${res.pct[k]}%</b><div class="col-bar"><i style="height:${Math.max(res.pct[k], 3)}%;background:linear-gradient(${T.color}cc,${T.color})"></i></div><span>${med(P, k, 24)}<br>${esc(tx(T.short || T.name))}</span></div>`; }).join('')}</div>`;
}
const portraitHtml = (P, res, name) => P.portrait(res, name).map((p) => `<p>${esc(tx(p))}</p>`).join('');

/** On-screen result: visual overview → details → chart → portrait */
export function profileView(def, res, name) {
  const P = def.profile;
  return `<section class="pf-hero theme-${def.theme}"><div class="profile-story-head">${storyImage(coverOf(def.key), 'result-thumb')}<h1>${esc(tx(P.heroTitle))}</h1></div>
      <p class="g-hint">${esc(tx(P.hint))}</p>${hero(P, res)}</section>
    <section class="surface pad" id="pf-detail">${detailHtml(P, P.bipolar ? P.order[0] : res.top[0], res)}</section>
    ${P.bipolar ? '' : `<section class="surface pad"><h2>${icon('chart', 26)} ${tx(UI.all)}</h2>${chartHtml(P, res)}
      ${P.showRank === false ? '' : `<p class="muted">${tx(UI.top)}: <b>${esc(tx(P.types[res.top[0]].name))}</b>, <b>${esc(tx(P.types[res.top[1]].name))}</b>.</p>`}</section>`}
    <section class="surface pad portrait"><h2>${icon('sun', 26)} ${tx(UI.portrait)}</h2>${portraitHtml(P, res, name)}</section>
    <p class="muted small">${esc(tx(P.note))}</p>`;
}
export function bindProfile(def, res) {
  const P = def.profile;
  document.querySelectorAll('.pf-hero .pf-node').forEach((c) => (c.onclick = () => {
    document.querySelectorAll('.pf-hero .pf-node').forEach((x) => x.classList.toggle('active', x === c));
    c.classList.remove('boost'); void c.offsetWidth; c.classList.add('boost');
    const box = document.getElementById('pf-detail');
    box.innerHTML = detailHtml(P, c.dataset.k, res);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
}
/** One line for the counselor's progress list */
export function profileShort(def, res) {
  const P = def.profile;
  if (P.short) return P.short(res);
  return (P.showRank === false ? res.top : res.top.slice(0, 3)).map((k) => `${tx(P.types[k].short || P.types[k].name)} ${res.pct[k]}${P.showRank === false ? '/100' : '%'}`).join(' · ');
}

/** Designed PDF: cover → stats → 3 scales per page → portrait → closing page */
export function profilePdf(def, res, { who, date, name }) {
  const P = def.profile, title = tx(def.title);
  const head = (n) => `<header class="pdf-top"><b>BAĞYT</b><span>${esc(title)}</span><span>${n}</span></header>`;
  const pages = [];
  pages.push(`<section class="pdf-page pdf-cover theme-${def.theme}"><div class="pdf-brand">BAĞYT<small>${t('brand_sub')}</small></div>
    <h1>${esc(tx(P.heroTitle))}</h1><p class="pdf-sub">${esc(title)} · ${tx(UI.report)}</p><p class="pdf-who">${esc(who)} · ${date}</p>
    <div class="pdf-hero pf-hero theme-${def.theme}">${hero(P, res, true)}</div><p class="pdf-intro">${esc(tx(P.pdfIntro))}</p></section>`);
  const topK = P.bipolar ? null : res.top[0];
  pages.push(`<section class="pdf-page">${head(2)}<h2>${icon('chart', 26)} ${tx(UI.stats)}</h2>
    <div class="pdf-cols ${P.bipolar ? 'pdf-bip' : ''}">${chartHtml(P, res)}</div>
    ${P.bipolar || P.showRank === false ? '' : `<div class="pdf-summary" style="grid-template-columns:1fr 1fr;margin-top:24px">
      <div class="ps top"><h3>${icon('medal', 20)} ${tx(UI.top)}</h3>${res.top.slice(0, 2).map((k) => `<p><b>${esc(tx(P.types[k].name))} — ${res.pct[k]}%</b><br>${esc(tx(P.types[k].about))}</p>`).join('')}</div>
      <div class="ps low"><h3>${icon('plant', 20)} ${tx(UI.low)}</h3>${res.top.slice(-2).map((k) => `<p><b>${esc(tx(P.types[k].name))} — ${res.pct[k]}%</b><br>${esc(tx(P.types[k].about))}</p>`).join('')}</div></div>`}
    ${topK ? '' : `<div class="pdf-summary" style="margin-top:20px"><div class="ps top"><h3>${icon('bulb', 20)} ${esc(tx(P.heroTitle))}</h3><p>${esc(tx(P.portrait(res, name)[0]))}</p></div></div>`}
    <div class="pdf-legend">${P.bipolar || P.showRank === false ? '' : `<span><i style="background:#2fa77a"></i>67–100% · ${tx(LVL.high)}</span><span><i style="background:#f0a12e"></i>34–66% · ${tx(LVL.mid)}</span><span><i style="background:#9fb2c9"></i>0–33% · ${tx(LVL.low)}</span>`}</div></section>`);
  const blk = (k, full) => `<article class="pdf-intel pf-pdf ${full ? 'big' : ''}" style="--c:${P.types[k].color}">${detailHtml(P, k, res, full)}</article>`;
  if (P.bipolar) for (let i = 0; i < P.order.length; i += 3) pages.push(`<section class="pdf-page">${head(pages.length + 1)}${i ? '' : `<h2>${icon('book', 26)} ${tx(UI.about)}</h2>`}${P.order.slice(i, i + 3).map((k) => blk(k, true)).join('')}</section>`);
  else {
    const nTop = P.fullTop ?? 3;
    res.top.slice(0, nTop).forEach((k, i) => pages.push(`<section class="pdf-page">${head(pages.length + 1)}${i ? '' : `<h2>${icon('book', 26)} ${tx(UI.about)}</h2>`}${blk(k, true)}</section>`));
    const rest = res.top.slice(nTop);
    for (let i = 0; i < rest.length; i += 3) pages.push(`<section class="pdf-page">${head(pages.length + 1)}${rest.slice(i, i + 3).map((k) => blk(k, false)).join('')}</section>`);
  }
  pages.push(`<section class="pdf-page pdf-portrait">${head(pages.length + 1)}<h2>${icon('sun', 26)} ${tx(UI.portrait)}</h2>${portraitHtml(P, res, name)}</section>`);
  pages.push(`<section class="pdf-page pdf-end">${head(pages.length + 1)}<h2>${icon('spark', 26)} ${tx(UI.remember)}</h2><p>${esc(tx(P.note))}</p>
    <blockquote>${esc(tx(P.quote[0]))}<cite>${esc(tx(P.quote[1]))}</cite></blockquote><p class="pdf-foot">BAĞYT · ${t('brand_sub')} · ${date}</p></section>`);
  return pages.join('');
}

/** helpers for test files */
export const fillT = (o, v) => Object.fromEntries(['kk', 'ru', 'en'].map((l) => [l, o[l].replace(/\{(\w+)\}/g, (_, k) => (v[k] && typeof v[k] === 'object' ? v[k][l] : v[k] ?? ''))]));
export const lower = (o) => ({ kk: o.kk.toLowerCase(), ru: o.ru.toLowerCase(), en: o.en.toLowerCase() });
/** average of numeric answers for ids → 0..100 */
export function pctOf(answers, ids, min, max) {
  const v = ids.map((id) => answers[id]).filter((x) => typeof x === 'number');
  return v.length ? Math.round(((v.reduce((a, b) => a + b, 0) / v.length) - min) / (max - min) * 100) : 0;
}
/** split a flat question list into 3 stages (rest breaks) */
export function stages(qs, titles, cheers, icons, badge) {
  const n = qs.length, cut = [0, Math.round(n / 3), Math.round((2 * n) / 3), n];
  return [0, 1, 2].map((li) => ({ id: 's' + li, icon: icon(icons[li], 22), badge: art(badge, { shape: 'star', c1: '#f4c765', c2: '#b9841f', size: 72 }), title: titles[li], cheer: cheers[li], q: qs.slice(cut[li], cut[li + 1]) }));
}
export { L, tx };
