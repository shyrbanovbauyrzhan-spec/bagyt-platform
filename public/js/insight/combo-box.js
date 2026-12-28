// BAĞYT · «Таланттардың комбинациясы» under the ÄLEUET result: closed at first, with a PDF of its own.
import { say } from './test-sections.js?v=90';
import { sectionHtml } from './blocks.js?v=190';

const esc = text => String(text ?? '').replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
const n = (...parts) => say(parts), TITLE = () => n('Таланттардың комбинациясы', 'Комбинации талантов', 'Talent combinations');

/** Takes the combinations out of the ÄLEUET section: `page` is the result without them, `combos` a report of their own. */
export function splitCombos(section) {
  const blocks = section.blocks.filter(block => block.combo);
  if (!blocks.length) return {};
  const own = { ...section, id: 'combos', kicker: section.kicker, title: TITLE(), subtitle: section.title, about: '', talk: null, blocks: [{ ...blocks[0], start: false }, ...blocks.slice(1)] };
  return { page: [{ ...section, blocks: section.blocks.filter(block => !block.combo) }], combos: { title: TITLE(), subtitle: '', sections: [own], hasResults: true, careers: [] } };
}

export const comboBox = combos => combos ? `<section class="combo-box" id="combos">
  <div><h2>${esc(TITLE())}</h2><p>${esc(n('Екі талантың қатар келгенде қандай болатының, қай жұмыста пайдасы тиетіні және неге абай болу керегі.', 'Как два твоих таланта работают вместе, в какой работе это пригодится и где нужна осторожность.', 'How two of your talents work together, where that helps, and what to watch out for.'))}</p></div>
  <div class="combo-acts"><button type="button" class="btn" id="combo-open" aria-expanded="false" aria-controls="combo-body">${esc(n('Комбинацияларды ашу', 'Открыть комбинации', 'Open the combinations'))}</button>
  <button type="button" class="btn primary" id="combo-pdf">${esc(n('Комбинацияларды PDF жүктеу', 'Скачать комбинации в PDF', 'Download the combinations PDF'))}</button></div>
  <div id="combo-body" hidden>${combos.sections.map(sectionHtml).join('')}</div></section>` : '';

export function bindCombos(root) {
  const button = root.querySelector('#combo-open'), body = root.querySelector('#combo-body');
  if (button) button.onclick = () => {
    body.hidden = !body.hidden;
    button.setAttribute('aria-expanded', String(!body.hidden));
    button.textContent = body.hidden ? n('Комбинацияларды ашу', 'Открыть комбинации', 'Open the combinations') : n('Жабу', 'Закрыть', 'Close');
  };
}
