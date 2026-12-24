// Adds Kazakh programme titles from programme-names-kk.json to the EdUser snapshots.
// Run after refreshing public/js/spec/eduser/, then run build-university-index.mjs.
import fs from 'node:fs';

const names = JSON.parse(fs.readFileSync(new URL('./programme-names-kk.json', import.meta.url), 'utf8'));
const folder = new URL('../public/js/spec/eduser/', import.meta.url);
// EdUser marks innovative programmes with (IP) and mixes quote marks, dashes and ё/е
const key = title => title.trim().replace(/\s+/g, ' ').toLowerCase()
  .replace(/\s*\(ip\)\s*/g, '').replace(/ё/g, 'е').replace(/[«»"“”]/g, '')
  .replace(/\s*([-–—])\s*/g, match => /\s/.test(match) ? ' - ' : '-').trim();
const missing = new Set();
for (const file of fs.readdirSync(folder)) {
  if (!file.endsWith('.json')) continue;
  const path = new URL(file, folder);
  const text = fs.readFileSync(path, 'utf8');
  const snapshot = JSON.parse(text);
  for (const list of Object.values(snapshot.programs)) for (const row of list) {
    const local = names[key(row[1])];
    if (local) row[2] = local;
    else if (/[а-я]/i.test(row[1])) missing.add(row[1]);
  }
  fs.writeFileSync(path, JSON.stringify(snapshot) + (text.endsWith('\n') ? '\n' : ''));
}
console.log(missing.size ? 'No Kazakh title: ' + [...missing].join('; ') : 'All Russian titles have a Kazakh title');
