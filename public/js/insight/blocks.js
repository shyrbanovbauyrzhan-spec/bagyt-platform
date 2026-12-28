// BAĞYT · draws a report on the screen. report-pdf.js draws the same blocks in the PDF.
import { tr } from '../i18n.js?v=89';
import { emblem } from '../emblems.js?v=78';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const head = block => block.heading ? `<h3>${esc(block.heading)}</h3>` : '';
const rich = text => esc(text).replace(/==(.+?)==/gs, '<mark>$1</mark>');
const paras = list => list.map(text => `<p>${rich(text)}</p>`).join('');
const own = item => item.tone === 'good' ? ' good' : item.tone === 'care' ? ' care' : '';
const color = item => item.color ? ` style="--c:${item.color}"` : '';
const bar = row => `<div class="rp-bar"${color(row)}><span>${esc(row.name)}</span><b>${esc(row.word || row.score)}</b><i><u style="width:${Math.max(row.score, 2)}%"></u></i></div>`;
const side = (part, tone) => `<section class="${tone}"><h4>${esc(part.heading)}</h4><ul>${part.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></section>`;
const photo = (item, className) => item.photo ? `<span class="${className}" style="background-image:url(${item.photo.src});background-position:${(item.photo.tile % 4) * 100 / 3}% ${(Math.floor(item.photo.tile / 4) + 0.125) * 100 / 3.25}%"></span>` : `<span class="${className}"></span>`;

// A long English word in a narrow column of the map may break here.
const soft = text => esc(text).replace(/(Individual|Communi|Responsi|Connected|Self-Assur|Intellec|Delibera|Competi|Consis|Restora|Adapta|Strategic|Relationship|Influen)(?=[a-z])/, '$1&shy;');
const longWord = text => text.split(' ').some(word => word.length > 9);
const bracket = item => item.gallup ? `<small>(${esc(item.gallup)})</small>` : '';

const table = (names, rows) => `<div class="rp-table"><table><thead><tr>${names.map(name => `<th>${esc(name)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const draw = {
  /** Opening paragraphs on a soft field, then chapters with their titles in the side column. */
  portrait: block => `${block.paras.length ? `<div class="rp-portrait">${head(block)}${paras(block.paras)}</div>` : head(block)}${block.parts?.length ? `<div class="rp-parts">${block.parts.map(part => `<section${color(part)}><h4>${esc(part.title)}</h4><div>${paras([part.text].flat())}</div></section>`).join('')}</div>` : ''}${block.note ? `<small>${esc(block.note)}</small>` : ''}`,
  direction: block => `<div class="rp-direction"${color(block)}><h3><em>${block.number}</em>${esc(block.title)}</h3><p>${esc(block.text)}</p><h4>${esc(block.labels.why)}</h4><ul>${block.why.map(text => `<li>${esc(text)}</li>`).join('')}</ul>
    <dl>${[[block.labels.pairs, block.pairs], [block.labels.jobs, block.jobs]].filter(([, value]) => value).map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl></div>`,
  mini: block => `${head(block)}<div class="rp-bars rp-mini">${block.rows.map(bar).join('')}</div>`,
  table: block => `${head(block)}${table(block.head, block.rows)}${block.note ? `<small>${esc(block.note)}</small>` : ''}`,
  text: block => head(block) + paras(block.paras || [block.text]),
  note: block => `<div class="rp-note">${head(block)}<p>${esc(block.text)}</p></div>`,
  list: block => `${head(block)}<ul class="rp-list">${block.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`,
  bars: block => `${head(block)}<div class="rp-bars">${block.rows.map(row => bar(row) + (block.detailed && row.text ? `<p>${esc(row.text)}</p>` : '')).join('')}</div>${block.note ? `<small>${esc(block.note)}</small>` : ''}`,
  figure: block => `${head(block)}<div class="rp-figure">${block.figure.svg.replace('<svg ', '<svg aria-hidden="true" ')}<div class="rp-bars">${block.rows.map(bar).join('')}</div>${block.note ? `<small>${esc(block.note)}</small>` : ''}</div>`,
  sliders: block => `${head(block)}<div class="rp-sliders">${block.rows.map(row => `<div><span class="${row.value <= 50 ? 'on' : ''}">${esc(row.left)}</span><span class="${row.value > 50 ? 'on' : ''}">${esc(row.right)}</span><i><u style="left:${row.value}%"></u></i>${row.text ? `<p>${esc(row.text)}</p>` : ''}</div>`).join('')}</div>${block.note ? `<small>${esc(block.note)}</small>` : ''}`,
  tiles: block => `${head(block)}<div class="rp-tiles n${block.columns || 2}">${block.items.map(item => `<div class="rp-tile${own(item)}${item.badge != null ? ' marked' : ''}"${color(item)}>${item.badge != null ? `<em>${esc(item.badge)}</em>` : ''}<div>${item.title ? `<b>${esc(item.title)}</b>` : ''}${item.text ? `<p>${esc(item.text)}</p>` : ''}</div></div>`).join('')}</div>`,
  two: block => `<div class="rp-two">${side(block.left, 'good')}${side(block.right, 'care')}</div>`,
  cards: block => `${head(block)}<div class="rp-cards">${block.items.map(item => `<button type="button"${color(item)} data-rp-jump="career-${item.number}">${photo(item, 'rp-photo')}<em>${item.number}</em><b>${esc(item.title)}</b><small>${esc(item.field)}</small></button>`).join('')}</div>`,
  /** Four groups side by side on every screen; a talent opens its own text. */
  talentmap: block => `${head(block)}<div class="rp-map">${block.groups.map(group => `<div style="--c:${group.color};--d:${group.dark}"><h4>${esc(group.name)}${group.gallup ? `<small>(${soft(group.gallup)})</small>` : ''}</h4>${group.items.map(item => `<button type="button" class="${item.top ? 'top' : ''}" data-rp-jump="talent-${item.key}"><em>${item.rank}</em><b${longWord(item.name) ? ' class="long"' : ''}>${esc(item.name)}</b>${item.gallup ? `<small>(${soft(item.gallup)})</small>` : ''}</button>`).join('')}</div>`).join('')}</div>
    <p class="rp-map-note">${esc(block.note)} ${esc(block.hint)}</p>`,
  talent: block => `${head(block)}<details class="rp-talent" id="rp-talent-${block.key}" style="--c:${block.color};--d:${block.dark}"${block.rank === 1 ? ' open' : ''}><summary><em>${block.rank}</em><h3>${esc(block.name)} ${bracket(block)}</h3><span>${esc(block.group)}</span></summary>
    ${block.tag ? `<p class="rp-tag">${esc(block.tag)}</p>` : ''}${paras(block.lead)}
    ${block.parts.length ? `<div class="rp-parts">${block.parts.map(part => `<section><h4>${esc(part.title)}</h4><div>${paras([part.text])}</div></section>`).join('')}</div>` : ''}
    <div class="rp-sides">${block.sides.map(part => `<section class="${part.good ? 'good' : 'care'}"><h4>${esc(part.title)}</h4>${paras([part.text])}</section>`).join('')}${block.notes.map(part => `<section><h4>${esc(part.title)}</h4><ul>${part.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></section>`).join('')}</div>
    <p class="rp-jobs"><b>${esc(block.jobs.title)}:</b> ${esc(block.jobs.text)}</p>
    <section class="rp-own"><h4>${esc(block.own.title)}</h4><b>${esc(block.own.word)}</b>${paras([block.own.text, ...block.own.more])}</section></details>`,
  /** Talents together: whose places, a name, a description, where it helps and what to watch for. */
  combos: block => `${head(block)}<div class="rp-combos">${block.items.map(item => `<section style="--c:${item.chips[0].color};--e:${item.chips[1].color}"><p class="rp-pair">${item.chips.map(chip => `<span style="--c:${chip.color};--d:${chip.dark}"><em>${chip.place}</em>${esc(chip.name)}</span>`).join('<i>+</i>')}</p>${item.title ? `<h4>${esc(item.title)}</h4>` : ''}<p>${esc(item.text)}</p>${item.notes.map(note => `<p class="${note.good ? 'good' : 'care'}"><b>${esc(note.label)}:</b> ${esc(note.text)}</p>`).join('')}</section>`).join('')}</div>`,
  /** ÄLEUET: a profession and the paths inside it; the paths close to the student are marked. */
  job: block => `<details class="rp-career rp-job" id="rp-career-${block.number}"${color(block)}${block.number === 1 ? ' open' : ''}><summary>${photo(block, 'rp-photo')}<h3><em>${block.number}</em>${esc(block.title)}</h3><small>${esc(block.field)}${block.paths[0].best ? `<span>${esc(block.paths[0].mark)}: <b>${esc(block.paths[0].name)}</b></span>` : ''}</small></summary>
    ${block.why ? `<p>${esc(block.why)}</p>` : ''}<h4>${esc(block.labels.talents)}</h4><ul class="rp-chips">${block.talents.map(item => `<li><em>${item.rank}</em>${esc(item.name)}</li>`).join('')}</ul>${block.hard ? `<p class="rp-hard">${esc(block.hard)}</p>` : ''}
    <h4>${esc(block.labels.paths)}</h4><div class="rp-paths">${block.paths.map(path => `<section class="${path.best ? 'good' : ''}">${path.mark ? `<i>${esc(path.mark)}</i>` : ''}<b>${esc(path.name)}</b>${path.text ? `<p>${esc(path.text)}</p>` : ''}<small>${esc(path.need)}</small></section>`).join('')}</div>
    ${block.unt ? `<p class="rp-unt">${esc(block.unt)}. <a class="link" href="#/specialties${block.code ? '/' + encodeURIComponent(block.code) : ''}">${esc(block.code ? block.labels.open : block.labels.all)} →</a></p>` : ''}</details>`,
  // Twelve full pages would be endless on a phone, so each profession opens on a tap.
  career: block => `<details class="rp-career" id="rp-career-${block.number}"><summary>${photo(block, 'rp-photo')}<h3><em>${block.number}</em>${esc(block.title)}</h3><small>${esc(block.group)} · ${esc(block.code)}</small></summary>
    <h4>${esc(block.tasks.length || block.process ? block.labels.about : block.labels.does)}</h4>${paras(block.does)}
    ${block.process ? `<h4>${esc(block.labels.process)}</h4><p>${esc(block.process)}</p>` : ''}${block.tasks.length ? `<h4>${esc(block.labels.does)}</h4><ul class="rp-list">${block.tasks.map(task => `<li>${esc(task)}</li>`).join('')}</ul>` : ''}${block.roles.length ? `<h4>${esc(block.labels.roles)}</h4><div class="rp-tiles n2">${block.roles.map(role => `<div class="rp-tile"><div><b>${esc(role.title)}</b><p>${esc(role.task)}</p>${role.place ? `<p><strong>${esc(block.labels.place)}:</strong> ${esc(role.place)}</p>` : ''}</div></div>`).join('')}</div>` : ''}
    <div class="rp-two">${side({ heading: block.labels.why, items: block.why }, 'good')}${block.care.length ? side({ heading: block.labels.care, items: block.care }, 'care') : ''}</div>
    ${block.subjects ? `<p><strong>${esc(block.labels.subjects)}:</strong> ${esc(block.subjects)}</p>` : ''}
    <div class="rp-grants"><h4>${esc(block.labels.grants)}</h4>${block.grants?.rows?.length ? table(block.labels.grantHead, block.grants.rows) : ''}${block.grants?.note ? `<small>${esc(block.grants.note)}</small>` : ''}</div>
    <div class="rp-tiles n2">${[block.uni && [block.uni.heading, block.uni.text], [block.labels.trial, block.trial]].filter(Boolean).map(([title, text]) => `<div class="rp-tile"><div><b>${esc(title)}</b><p>${esc(text)}</p></div></div>`).join('')}</div>
    <p><a class="link" href="#/specialties/${encodeURIComponent(block.code)}">${tr(['Мамандық бетін ашу', 'Открыть страницу профессии', 'Open the profession page'])} →</a></p></details>`,
};

export const sectionHtml = section => `<section class="rp" id="rp-${section.id}" style="--c:${section.color};--d:${section.dark};--s:${section.soft}">
  <header class="rp-hero">${emblem(section.emblem, { code: section.code, className: 'rp-emblem' })}<div><span>${esc(section.kicker)}</span><h2>${esc(section.title)}</h2>${section.subtitle ? `<p>${esc(section.subtitle)}</p>` : ''}</div></header>
  <div class="rp-body">${section.about ? `<p class="rp-about">${esc(section.about)}</p>` : ''}${section.blocks.map(block => `<div class="rp-block">${draw[block.kind](block)}</div>`).join('')}</div></section>`;

// Goals, tracker and notes are pages to write on: only the printed booklet has them.
const OWN_TITLE = ['together', 'portrait', 'work', 'careers', 'next'];
export const reportHtml = report => {
  const sections = report.sections.filter(section => !section.print);
  return `<nav class="rp-index">${sections.map(section => `<button type="button" data-rp-jump="${section.id}" style="--c:${section.color}">${esc(OWN_TITLE.includes(section.id) ? section.title : section.kicker)}</button>`).join('')}</nav>${sections.map(sectionHtml).join('')}`;
};

export function bindReport(root) {
  root.querySelectorAll('[data-rp-jump]').forEach(control => control.onclick = () => {
    const target = document.getElementById('rp-' + control.dataset.rpJump);
    if (target?.tagName === 'DETAILS') target.open = true;
    target?.scrollIntoView({ block: 'start' });
  });
}
