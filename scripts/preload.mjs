// Lists every module that app.js needs at start-up as <link rel="modulepreload"> in public/index.html,
// so the browser fetches them together instead of discovering them one level at a time.
// Run after changing an import or a ?v= number in those files:  node scripts/preload.mjs   (--check only verifies)
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../public/', import.meta.url);
const page = new URL('index.html', root);
const html = readFileSync(page, 'utf8');
const entry = html.match(/<script type="module" src="([^"]+)"/)[1];

const found = new Set();
(function visit(address) {
  if (found.has(address)) return;
  found.add(address);
  const source = readFileSync(new URL(address.split('?')[0], root), 'utf8');
  for (const [, target] of source.matchAll(/^(?:import|export)\s[^;]*?from\s*'(\.[^']+)'/gm)) {
    const url = new URL(target, new URL(address, root));
    visit(url.href.slice(root.href.length));
  }
})(entry);

const block = `<!-- preload:start (scripts/preload.mjs) -->\n${[...found].map(address => `<link rel="modulepreload" href="${address}">`).join('\n')}\n<!-- preload:end -->`;
const updated = html.replace(/<!-- preload:start[\s\S]*?<!-- preload:end -->/, () => block);
if (process.argv.includes('--check')) {
  if (updated !== html) { console.error('index.html preload list is out of date: run node scripts/preload.mjs'); process.exit(1); }
} else writeFileSync(page, updated);
console.log(`${found.size} start-up modules`);
