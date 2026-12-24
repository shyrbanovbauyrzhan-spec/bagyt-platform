import fs from 'node:fs';
import { specGroups, specUniversityNames } from '../public/js/spec/view.js';
import { fees } from '../public/js/spec/fees43.js';
import { SRC } from '../public/js/spec/data.js';

const folder = new URL('../public/js/spec/eduser/', import.meta.url);
const out = new URL('../public/js/spec/', import.meta.url);
const groups = Object.fromEntries(specGroups().map(group => [group.code, group.name]));
const names = specUniversityNames();
const byCode = Object.fromEntries(specGroups().map(group => [group.code, group]));
const universities = {};
const records = {};
for (const file of fs.readdirSync(folder).sort()) {
  if (!file.endsWith('.json')) continue;
  const group = file.slice(0, -5);
  const snapshot = JSON.parse(fs.readFileSync(new URL(file, folder), 'utf8'));
  for (const [id, [name, region, website, dorm, military, threshold]] of Object.entries(snapshot.universities)) {
    const local = names[id];
    const uni = universities[id] ??= { name, city: local?.[1] || '', region, website, dorm, military, groups: [] };
    uni.groups.push(group);
    const tuition = fees[id]?.[2]?.[group];
    // Grant holders of 2026 (GrantKZ). A minimum below the national one is an error in the list, so it is left out, as in view.js.
    const [, holders, general, rural] = byCode[group]?.uni?.find(row => row[0] === id) || [];
    const national = kind => snapshot.scores?.[kind]?.[2026] || 0;
    const [price, priceSource] = byCode[group]?.tuition?.[id] || [];
    (records[id] ??= {})[group] = {
      sourceId: snapshot.id,
      programmes: snapshot.programs[id] || [],
      ...(Number.isFinite(threshold) ? { threshold } : {}),
      ...(Number.isFinite(tuition) ? { tuition: [tuition, fees[id][3] || 2026, fees[id][1]] } : {}),
      ...(holders > 0 ? { grants: [holders, general >= national('GENERAL') ? general : null, rural >= national('RURAL') ? rural : null] } : {}),
      ...(price && !Number.isFinite(tuition) ? { price: [price, SRC[priceSource]?.[1] || ''] } : {}),
      quotas: Object.entries(snapshot.quotas).flatMap(([kind, rows]) =>
        rows.filter(([, school]) => school === id)
          .map(([year, , , minimum, general, count]) => [kind, year, minimum, general, count])),
    };
  }
}
const shards = Array.from({length: 5}, () => ({}));
for (const [id, data] of Object.entries(records)) shards[Number(id) % 5][id] = data;
// Shown on each university page: how many came on a grant in 2026 and to which groups
for (const [id, uni] of Object.entries(universities)) {
  const won = Object.values(records[id]).reduce((sum, item) => sum + (item.grants?.[0] || 0), 0);
  if (won) uni.grants = won;
}
const files = [['university-index.json', { universities, groups }], ...shards.map((shard, index) => [`university-records-${index}.json`, shard])];
for (const [name, data] of files) {
  fs.writeFileSync(new URL(name, out), JSON.stringify(data) + '\n');
}
console.log(Object.keys(universities).length + ' universities in the existing EdUser snapshot');
