// Run locally with node check.cjs. No external libraries or network required.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = (f) => readFileSync(join(__dirname, f), 'utf8');
const ctx = vm.createContext({ assert, URL, console });
for (const f of ['references.js', 'course.js', 'engine.js']) vm.runInContext(read(f), ctx, { filename: f });
new vm.Script(read('app.js'));
vm.runInContext(
  `
const objectiveIds=["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8","1.9","1.10","1.11","1.12","2.1","2.2","2.3","2.4","2.5","2.6","3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","4.1","4.2","4.3","5.1","5.2","5.3","5.4","5.5","5.6","6.1","6.2","6.3","6.4","6.5","7.1","7.2","7.3","7.4","7.5","7.6","7.7","7.8","7.9","7.10","7.11","7.12","7.13","7.14","7.15","8.1","8.2","8.3","8.4","8.5"];
assert.deepEqual([...new Set(lessons.map(l=>l.objective))],objectiveIds);
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);
assert.equal(new Set(pool.map(q=>q.stem)).size,pool.length);
assert.equal(Object.keys(questions).length,pool.length);
assert.equal(new Set(Object.values(sources).map(s=>s[1])).size,Object.keys(sources).length);
for(const [k,[name,url,section,why]] of Object.entries(sources)){
 assert(name&&section&&why);assert.equal(new URL(url).protocol,"https:");
}
for(const l of lessons){
 assert(l.body&&l.tip&&l.example&&l.refs.length>=2,l.id);
 assert(l.refs.every(k=>sources[k]),l.id);
 assert(l.ch.split(', ').every(n=>chapters[n-1]),l.id);
 assert(l.cases.some(c=>c.length===6));assert.equal(l.cards.length,4);
}
for(let ch=1;ch<=21;ch++)assert(lessons.some(l=>l.ch.split(', ').includes(String(ch))));
for(const q of pool){
 assert(q.stem&&q.options[q.key]&&q.why&&unit[q.uid]);
 assert.equal(new Set(q.options).size,4);
 assert(q.options.every(x=>x.length>0));
 if(q.kind==='recall')assert.equal(q.term,q.options[q.key]);
 const check=buildRun('audit',[q],2027);
 for(const choice of check.order[0]){
  check.answers[0]=choice;
  assert.equal(score(check).percent,choice===q.key?100:0);
 }
}
assert.equal(editionFor("2027-04-14"),2024);
assert.equal(editionFor("2027-04-15"),2027);
assert.equal(available(2024).length,412);
assert.equal(available(2027).length,420);
assert.equal(cards.length,272);
assert.deepEqual(allocation(2024,100),[16,10,13,13,13,12,13,10]);
assert.deepEqual(allocation(2027,125),[17,15,16,16,17,14,16,14]);
for (const year of [2024,2027]){
 assert.equal(Math.round(weights[year].reduce((a,b)=>a+b)),100);
 const all=available(year);
 for(const d of domains)assert(all.filter(q=>q.d===d).length>=20);
 const ids=[];
 for(const form of ["A","B"]){
  const rows=mockQuestions(year,100,form);
  assert.deepEqual(domains.map(d=>rows.filter(q=>q.d===d).length),allocation(year,100));
  ids.push(...rows.map(q=>q.id));
 }
 assert.equal(new Set(ids).size,200);
 for(let i=0;i<40;i++)for(const n of [25,100,125,150]){
  const sample=mockQuestions(year,n);
  assert.equal(sample.length,n);assert.equal(new Set(sample).size,n);
  assert(sample.every(q=>all.includes(q)));
  assert.deepEqual(domains.map(d=>sample.filter(q=>q.d===d).length),allocation(year,n));
  const r=buildRun("test",sample,year,180);
  assert.equal(r.until-r.start,10800000);
  assert.equal(score(r).wrong.length,n);
  r.answers=sample.map(q=>q.key);
  assert.equal(score(r).percent,100);
 }
}
const c=cards[0],p=newProgress();
assert.equal(rateCard(p,c.id,true,0),86400000);
assert.equal(rateCard(p,c.id,true,0),259200000);
assert.equal(rateCard(p,c.id,false,0),600000);
let run=buildRun("Retry",[c],2024);
finishRun(p,run);assert.equal(p.stats[c.id].ok,false);
run=buildRun("Retry",[c],2024);run.answers=[c.key];finishRun(p,run);assert(p.stats[c.id].ok);
const numbers=pool.filter(i=>i.kind==='case').map(i=>i.options[i.key]);
for (const value of [200000*.3*.25,90000-35000-40000])assert(numbers.includes('$'+value.toLocaleString('en-US')));
assert(numbers.includes((8-3)+' hours'));
console.log('Verified',objectiveIds.length,'objectives,',lessons.length,'lessons,',cards.length,'cards,',pool.length,'question keys,',Object.keys(sources).length,'sources and both mock distributions.');
`,
  ctx,
);
