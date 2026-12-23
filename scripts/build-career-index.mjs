// Builds the small index used by the list of professions: role titles and the latest national grant score.
// Run after changing public/js/spec/profiles/ or public/js/spec/eduser/.
import fs from 'node:fs';

const spec = new URL('../public/js/spec/', import.meta.url);
const read = path => JSON.parse(fs.readFileSync(new URL(path, spec), 'utf8'));
const index = {};
for (const file of fs.readdirSync(new URL('profiles/', spec)).sort()) {
  const code = file.slice(0, -5), { kk, ru } = read('profiles/' + file);
  const scores = fs.existsSync(new URL('eduser/' + file, spec)) ? read('eduser/' + file).scores.GENERAL : null;
  const latest = Object.entries(scores || {}).filter(([, score]) => score > 0).sort(([a], [b]) => b - a)[0];
  index[code] = { kk: kk.roles.map(role => role.title), ru: ru.roles.map(role => role.title), ...(latest ? { score: [latest[1], Number(latest[0])] } : {}) };
}
fs.writeFileSync(new URL('career-index.json', spec), JSON.stringify(index) + '\n');
console.log(Object.keys(index).length + ' profession groups');
