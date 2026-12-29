import assert from 'node:assert/strict';
globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
globalThis.removeEventListener = () => {};
globalThis.document = { hidden: true, addEventListener() {}, removeEventListener() {}, documentElement: {}, querySelector() { return null; }, querySelectorAll() { return []; } };
const { qabiletForSession, QABILET, TALENTS, qabiletShort } = await import('../public/js/tests/qabilet.js?v=198');
const { testReport } = await import('../public/js/insight/report.js?v=198');
const { sectionHtml } = await import('../public/js/insight/blocks.js?v=190');
const { talentFit } = await import('../public/js/insight/talent-fit.js?v=185');
const { scale } = await import('../public/js/insight/evidence.js?v=184');
const resources = await import('../public/js/test-resources.js?v=198');
const keys = Object.keys(TALENTS);
assert.equal(keys.length, 34);
// The second version: tests begun with it are still finished and scored with it.
const adult = qabiletForSession('adult', { 'adult2-q0_0': 1 }), pupil = qabiletForSession('student', { 'student2-q0_0': 1 });
const rows = form => form.levels.flatMap(l => l.q);
const answers = (form, choose) => Object.fromEntries(rows(form).map((q,i) => [q.id, choose(q,i)]));
const point = (result, key) => result.estimates[key];
const finite = r => {
  assert.equal(r.scoreRevision, 3); assert.equal(r.rank.length, 34);
  assert.equal(new Set(r.rank).size,34);
  assert.ok(r.rank.every(k => Number.isFinite(r.pct[k]) && r.pct[k] >= 0 && r.pct[k] <= 100));
  assert.ok(r.rank.every((k,i) => i===0 || point(r,r.rank[i-1]) + 1e-7 >= point(r,k)));
  assert.ok(Number.isFinite(r.quality.cutoffContrast));
  assert.ok(Math.abs(Object.values(r.estimates).reduce((s,v)=>s+v,0)/34-50)<.001);
};
const reportFor = async result => {
  const r = await testReport('qabilet', {result}, resources, {first_name:'Demo'});
  assert.ok(r?.hasResults);
  const html = (r.page || r.sections).map(sectionHtml).join('');
  assert.ok(html.length > 500);
  assert.ok(!html.includes('undefined'));
  return {r,html};
};
for (const form of [adult,pupil]) {
  assert.equal(rows(form).length,204);
  const neutral = form.score(answers(form,()=>0));
  assert.equal(neutral.answered,204); assert.equal(neutral.quality.neutral,204);
  assert.equal(neutral.quality.decisive,0); assert.equal(neutral.rank.length,0); assert.deepEqual(neutral.top,[]); assert.deepEqual(neutral.pct,{});
  const {r:report,html} = await reportFor(neutral);
  assert.match(html,/Таланттардың арасы анық ажырамады/);
  assert.equal(report.combos,undefined);
  assert.equal(talentFit(new Map([['qabilet',{result:neutral}]])),null);
  assert.equal(scale(new Map([['qabilet',{result:neutral}]]),'qabilet','dom:exe'),null);
  assert.match(qabiletShort(neutral),/Айқын/);
  for(const side of [-2,2]) assert.equal(form.score(answers(form,()=>side)).quality.reason,'one_sided_response_pattern');
  assert.equal(form.score(answers(form,(_,i)=>i<10? -2:0)).rank.length,0);
  const ordered = Object.fromEntries(keys.map((k,i)=>[k,34-i]));
  const choose = q => ordered[q.ta] > ordered[q.tb] ? -2 : 2;
  const full = form.score(answers(form,choose));
  finite(full); assert.ok(full.rank.slice(0,8).filter(k=>keys.slice(0,8).includes(k)).length>=6);
  assert.equal(full.quality.neutral,0); assert.ok(full.quality.minEvidence===12);
  assert.deepEqual(full,form.score(answers(form,choose)));
  const withNeutral=answers(form,(q,i)=>i%5===0?0:choose(q));
  const sparse = Object.fromEntries(Object.entries(withNeutral).filter(([,v])=>v!==0));
  const half=form.score(withNeutral), missing=form.score(sparse);
  finite(half);finite(missing);
  assert.deepEqual(half.rank,missing.rank); assert.deepEqual(half.pct,missing.pct); assert.equal(half.quality.neutral,204-Object.keys(sparse).length);
  assert.ok(half.quality.decisive===Object.keys(sparse).length);
  const reversed=form.score(answers(form,q=>-choose(q)));
  finite(reversed);
  for(const k of keys) assert.ok(Math.abs(point(full,k)+point(reversed,k)-100)<.002);
  const weak=form.score(answers(form,q=>choose(q)/2)); finite(weak);
  const spread=r=>point(r,r.rank[0])-point(r,r.rank.at(-1));
  assert.ok(spread(full)>spread(weak));
  // Report the actual v3 path, incl. the original 34-talent details.
  const reportNormal=await reportFor(full); assert.match(reportNormal.html,/34 талантыңның картасы/);
  console.log(form.title.kk, 'neutral', neutral.quality.status,'coverage',half.quality.minEvidence,'top',full.top.length,'close',full.quality.nearTopFive.length,'HTML',reportNormal.html.length);
}
let seed=789;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
let nearby=null, clear=null, verified=0;
for (let i=0;i<60;i++) {
  const result=adult.score(answers(adult,()=>[-2,-1,1,2][Math.floor(rand()*4)]));
  finite(result); verified++;
  if(result.quality.nearTopFive.length && !nearby) nearby=result;
  if(!result.quality.nearTopFive.length && !result.quality.nearTopThree.length && !clear) clear=result;
}
assert.ok(nearby&&clear);
assert.ok(nearby.quality.nearTopFive.includes(nearby.rank[4]));
assert.ok(nearby.quality.nearTopFive.includes(nearby.rank[5]));
assert.deepEqual(nearby.top,nearby.rank.slice(0,5));
const close=await reportFor(nearby); assert.doesNotMatch(close.html,/Жуық көрсеткіштер/);assert.ok(close.r.combos);assert.doesNotMatch(qabiletShort(nearby),/жуық/);
const clearReport=await reportFor(clear);assert.ok(clearReport.r.combos?.sections.length===1);
const legacy=QABILET.score(answers(QABILET,(_,i)=>i%5-2));assert.ok(!('scoreRevision' in legacy));assert.equal(legacy.rank.length,34);assert.ok((await reportFor(legacy)).r.combos);
console.log('PASS: real student & adult forms; neutral, unanswered, uniform-side, sparse, deterministic, direction inversion, soft responses, 60 synthetic profiles; report and career fallback, close cutoff, normal combinations, legacy report.');

// The third version: "both" and "neither" are answers of their own.
for (const role of ['student', 'adult']) {
  const form = qabiletForSession(role), all = rows(form);
  assert.ok(all.every(q => q.id.startsWith(`${role}3-`) && q.bar));
  assert.equal(new Set(all.map(q => [q.ta, q.tb].sort().join())).size, 204);
  keys.forEach(key => assert.equal(all.filter(q => q.ta === key || q.tb === key).length, 12));
  const lastAt = {}; all.forEach((q, i) => [q.ta, q.tb].forEach(key => { assert.ok(!(key in lastAt) || i - lastAt[key] >= 9); lastAt[key] = i; }));
  const strength = Object.fromEntries(keys.map((key, i) => [key, 34 - i]));
  const choose = q => { const a = strength[q.ta], b = strength[q.tb]; return a > 22 && b > 22 ? 'both' : a < 12 && b < 12 ? 'neither' : a > b ? -2 : 2; };
  const result = form.score(answers(form, choose));
  assert.equal(result.version, 3); assert.equal(result.rank.length, 34); assert.equal(result.quality.agree, true);
  assert.ok(result.quality.both > 5 && result.quality.neither > 5);
  assert.ok(result.rank.slice(0, 12).filter(key => strength[key] > 22).length >= 11);
  assert.ok(result.rank.slice(-11).filter(key => strength[key] < 12).length >= 10);
  assert.deepEqual(result, form.score(answers(form, choose)));
  for (const same of ['both', 'neither', -2, 2]) assert.equal(form.score(answers(form, () => same)).quality.status, 'insufficient');
  assert.equal(form.score({}).quality.status, 'insufficient');
  await reportFor(result); await reportFor(form.score(answers(form, () => 'both')));
}
console.log('third version ok');
process.exit(0);
