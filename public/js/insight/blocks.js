// BAĞYT · draws a report on the screen. report-pdf.js draws the same blocks in the PDF.
import { tr } from '../i18n.js?v=39';
import { storyImage } from '../test-stories.js?v=39';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const head = block => block.heading ? `<h3>${esc(block.heading)}</h3>` : '';
const rich = text => esc(text).replace(/==(.+?)==/gs, '<mark>$1</mark>');
const paras = list => list.map(text => `<p>${rich(text)}</p>`).join('');
const own = item => item.tone === 'good' ? ' good' : item.tone === 'care' ? ' care' : '';
const color = item => item.color ? ` style="--c:${item.color}"` : '';
const bar = row => `<div class="rp-bar"${color(row)}><span>${esc(row.name)}</span><b>${row.score}</b><i><u style="width:${Math.max(row.score, 2)}%"></u></i></div>`;
const side = (part, tone) => `<section class="${tone}"><h4>${esc(part.heading)}</h4><ul>${part.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></section>`;
const photo = (item, className) => item.photo ? `<span class="${className}" style="background-image:url(${item.photo.src});background-position:${(item.photo.tile % 4) * 100 / 3}% ${(Math.floor(item.photo.tile / 4) + 0.125) * 100 / 3.25}%"></span>` : `<span class="${className}"></span>`;

const draw = {
  portrait: block => `<div class="rp-portrait">${head(block)}${paras(block.paras)}</div>`,
  text: block => head(block) + paras(block.paras || [block.text]),
  story: block => `${head(block)}<div class="rp-story">${block.parts.map(part => `<section${color(part)}><h4>${esc(part.title)}</h4>${paras([part.text].flat())}</section>`).join('')}</div>`,
  note: block => `<div class="rp-note">${head(block)}<p>${esc(block.text)}</p></div>`,
  list: block => `${head(block)}<ul class="rp-list">${block.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`,
  bars: block => `${head(block)}<div class="rp-bars">${block.rows.map(row => bar(row) + (block.detailed && row.text ? `<p>${esc(row.text)}</p>` : '')).join('')}</div>${block.note ? `<small>${esc(block.note)}</small>` : ''}`,
  figure: block => `${head(block)}<div class="rp-figure">${block.figure.svg.replace('<svg ', '<svg aria-hidden="true" ')}<div class="rp-bars">${block.rows.map(bar).join('')}</div>${block.note ? `<small>${esc(block.note)}</small>` : ''}</div>`,
  sliders: block => `${head(block)}<div class="rp-sliders">${block.rows.map(row => `<div><span class="${row.value <= 50 ? 'on' : ''}">${esc(row.left)}</span><span class="${row.value > 50 ? 'on' : ''}">${esc(row.right)}</span><i><u style="left:${row.value}%"></u></i></div>`).join('')}</div>${block.note ? `<small>${esc(block.note)}</small>` : ''}`,
  tiles: block => `${head(block)}<div class="rp-tiles n${block.columns || 2}">${block.items.map(item => `<div class="rp-tile${own(item)}${item.badge != null ? ' marked' : ''}"${color(item)}>${item.badge != null ? `<em>${esc(item.badge)}</em>` : ''}<div>${item.title ? `<b>${esc(item.title)}</b>` : ''}${item.text ? `<p>${esc(item.text)}</p>` : ''}</div></div>`).join('')}</div>`,
  two: block => `<div class="rp-two">${side(block.left, 'good')}${side(block.right, 'care')}</div>`,
  about: block => `${head(block)}<div class="rp-about">${storyImage(block.scene)}<dl>${block.items.map(item => `<dt>${esc(item.title)}</dt><dd>${esc(item.text)}</dd>`).join('')}</dl></div>`,
  cards: block => `<div class="rp-cards">${block.items.map(item => `<button type="button" data-rp-jump="career-${item.number}">${photo(item, 'rp-photo')}<em>${item.number}</em><b>${esc(item.title)}</b><small>${esc(item.field)}</small></button>`).join('')}</div>`,
  career: block => `<article class="rp-career" id="rp-career-${block.number}"><header>${photo(block, 'rp-photo')}<div><h3><em>${block.number}</em>${esc(block.title)}</h3><small>${esc(block.group)} · ${esc(block.code)}</small><h4>${esc(block.tasks.length ? block.labels.about : block.labels.does)}</h4>${paras(block.does)}</div></header>
    ${block.tasks.length ? `<h4>${esc(block.labels.does)}</h4><ul class="rp-list">${block.tasks.map(task => `<li>${esc(task)}</li>`).join('')}</ul>` : ''}${block.roles.length ? `<h4>${esc(block.labels.roles)}</h4><div class="rp-tiles n2">${block.roles.map(role => `<div class="rp-tile"><div><b>${esc(role.title)}</b><p>${esc(role.task)}</p>${role.place ? `<p><strong>${esc(block.labels.place)}:</strong> ${esc(role.place)}</p>` : ''}</div></div>`).join('')}</div>` : ''}
    <div class="rp-two">${side({ heading: block.labels.why, items: block.why }, 'good')}${block.care.length ? side({ heading: block.labels.care, items: block.care }, 'care') : ''}</div>
    <div class="rp-tiles n2">${[block.uni && [block.uni.heading, block.uni.text], block.subjects && [block.labels.subjects, block.subjects], [block.labels.trial, block.trial]].filter(Boolean).map(([title, text]) => `<div class="rp-tile"><div><b>${esc(title)}</b><p>${esc(text)}</p></div></div>`).join('')}</div>
    <p><a class="link" href="#/specialties/${encodeURIComponent(block.code)}">${tr(['Мамандық бетін ашу', 'Открыть страницу профессии', 'Open the profession page'])} →</a></p></article>`,
};

export const sectionHtml = section => `<section class="rp" id="rp-${section.id}" style="--c:${section.color};--d:${section.dark};--s:${section.soft}">
  <header class="rp-hero"><div><span>${esc(section.kicker)}</span><h2>${esc(section.title)}</h2>${section.subtitle ? `<p>${esc(section.subtitle)}</p>` : ''}</div>${section.scene ? storyImage(section.scene, 'rp-scene') : ''}</header>
  <div class="rp-body">${section.blocks.map(block => `<div class="rp-block">${draw[block.kind](block)}</div>`).join('')}</div></section>`;

export const reportHtml = report => `<nav class="rp-index">${report.sections.map(section => `<button type="button" data-rp-jump="${section.id}" style="--c:${section.color}">${esc(/^\d|портрет|Portrait/i.test(section.kicker) ? section.title : section.kicker)}</button>`).join('')}</nav>${report.sections.map(sectionHtml).join('')}`;

export function bindReport(root) {
  root.querySelectorAll('[data-rp-jump]').forEach(control => control.onclick = () => document.getElementById('rp-' + control.dataset.rpJump)?.scrollIntoView({ block: 'start' }));
}
