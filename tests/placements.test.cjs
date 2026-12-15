const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {gradeSql}=require('../assets/sql/runner.js');
const store=new Map();
const ctx=vm.createContext({
  read:(key,fallback)=>store.get(key)??fallback,
  write:(key,value)=>{store.set(key,value);return true},
  document:{getElementById:()=>null}
});
for(const name of ['catalog','content/java-practice','content/sql-practice','content/engineering','content/semester','content/case-practice','content/dsa-guides','content/portfolio','placements','project-lab','interviews'])
  vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../'+name+'.js'),'utf8'),ctx,{filename:name});
const run=code=>vm.runInContext(code,ctx);
test('all individual exercises resolve from the schedule and have notes and takeaways',()=>{
  assert.equal(run('PREP_WEEKS.length'),16);
  assert.equal(run('new Set(prepEntries.map(d=>d.key)).size'),54);
  assert.ok(run('prepEntries.every(d=>d.why.length>=40)'));
  assert.ok(run('PREP_WEEKS.flatMap(prepTasks).every(prepItem)'));
  assert.ok(run('prepEntries.every(d=>d.group==="story" || PREP_WEEKS.flatMap(prepTasks).includes(d.key))'));
  assert.ok(run('ENGINEERING.every(d=>d.answers[d.correct] && new Set(d.answers).size===3 && CATALOG.some(t=>t.courses.some(c=>t.id+"/"+c.id===d.course)))'));
  assert.ok(run('JAVA_DRILLS.every(d=>d.predict[1] && d.trace.length>=3 && d.code && d.cost)'));
  assert.equal(run('new Set(prepEntries.map(d=>prepNote(d.key))).size'),54);
  assert.equal(run('prepCourse("backend/go")'),'cs/backend-go');
});
test('review schedule advances, resets and retains other notes',()=>{
  run('prepSet("note:java/rename","review");prepProgress("java/rename","complete",0)');
  assert.equal(run('prepGet("done:java/rename").next'),86400000);
  run('prepProgress("java/rename","recall",0)');
  assert.equal(run('prepGet("done:java/rename").next'),259200000);
  run('prepProgress("java/rename","again",0)');
  assert.equal(run('prepGet("done:java/rename").next'),86400000);
  run('prepProgress("java/rename","clear",0)');
  assert.equal(run('prepDone("java/rename")'),false);
  assert.equal(run('read(prepNote("java/rename"))'),'review');
});
test('each repeat week requires a fresh attempt',()=>{
  run('for(const d of prepEntries) prepProgress(d.key,"complete")');
  assert.equal(run('prepWeekStatus(PREP_WEEKS[0]).done'),4);
  assert.equal(run('prepWeekStatus(PREP_WEEKS[10]).done'),3);
  assert.equal(run('prepWeekStatus(PREP_WEEKS[11]).done'),1);
  run('prepSet("repeat:12java/window",true)');
  assert.equal(run('prepWeekStatus(PREP_WEEKS[11]).done'),2);
});
test('two independent Java forms, deadline and exact campus scoring',()=>{
  assert.equal(run('new Set([...JAVA_DRILLS,...PREP_MOCKS.oa1.java,...PREP_MOCKS.oa2.java].map(d=>d.id)).size'),26);
  assert.equal(run('prepClock(70*60000,0)'),'70:00');
  assert.equal(run('prepClock(50,55)'),'00:00');
  assert.equal(run('prepClock(1001,1)'),'00:01');
  assert.equal(run('prepCampusScore({})'),0);
  assert.equal(run('prepCampusScore([0,1,2,2,0,1,2,1])'),8);
});
test('Java exercise and interview downloads pass every reference test',{timeout:30000},t=>{
  const drills=run('[...JAVA_DRILLS,...JAVA_MOCKS]'),src=run('javaSource');
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'learn-java-'));
  t.after(()=>fs.rmSync(tmp,{recursive:true,force:true}));
  const file=path.join(tmp,'All.java');
  const code='import java.util.*; class All { public static void main(String[] args){'+drills.map((d,i)=>'Drill'+i+'.main(args);').join('\n')+'}}\n'+drills.map((d,i)=>src(d,d.code).replace('import java.util.*;','').replace('class Practice','class Drill'+i)).join('\n');
  fs.writeFileSync(file,code);
  const result=spawnSync('java',[file],{encoding:'utf8',timeout:23000});
  if(result.error?.code==='ENOENT')return t.skip('Install a local JDK to execute the Java exercises.');
  assert.equal(result.status,0,result.stderr+result.stdout);
  assert.equal((result.stdout.match(/Test \d+ passed/g)||[]).length,120);
});
test('SQL lab matches known sample results and runs all fixtures',async()=>{
  const SQL=await require('../assets/sql/sql-asm.js')();
  const fixtures=run('SQL_SETS.map(sqlFixture)');
  const expected=[
    [[4,120],[5,120]],[[6,3]],[[2,'Beacon'],[3,'Atlas'],[7,'Beacon']],
    [['Atlas',3],['Beacon',2],['Cedar',0],['Dune',0]],[[2,2]],[['Cedar'],['Dune']],
    [[1,75],[2,50]],[[1,8,'ok'],[2,9,'ok'],[3,6,'running']],
    [[1,4,120],[1,3,110],[2,2,140],[2,7,140],[2,5,120]],
    [[1,1,80],[1,4,200],[1,8,280],[2,5,120],[2,9,160]]
  ];
  for(const [i,d] of run('SQL_DRILLS').entries()){
    const result=gradeSql(SQL,{fixtures,query:d.code+';',solution:d.code});
    assert.ok(result.passed.every(Boolean));
    assert.deepEqual(result.actual.values,expected[i]);
  }
  const solution=run('SQL_DRILLS[0].code');
  assert.deepEqual(Array.from(gradeSql(SQL,{fixtures,query:'SELECT 4,120 UNION ALL SELECT 5,120',solution}).passed),[true,false,false]);
  for(const query of ['DELETE FROM jobs','SELECT 1; DROP TABLE repos','WITH tmp AS (SELECT 1) DELETE FROM jobs'])
    assert.throws(()=>gradeSql(SQL,{fixtures,query,solution}));
});
test('the stale-worker and receiver controls protect different facts',()=>{
  for (const fence of [true,false]) for(const dedupe of [true,false]){
    const states=run('prepQueueSteps('+fence+','+dedupe+')');
    assert.equal(states[4][2],fence?'Done':'Failed');
    assert.equal(states[4][3],2);
    assert.equal(states[4][4],dedupe?1:2);
  }
});
test('nearest-rank metrics separate wall time from individual durations',()=>{
  const result=run('prepLatency("8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 90 270",2)');
  assert.equal(result.p50,26);
  assert.equal(result.p95,90);
  assert.equal(result.throughput,10);
  assert.throws(()=>run('prepLatency("",1)'));
  assert.throws(()=>run('prepLatency("-1 5",3)'));
  assert.throws(()=>run('prepLatency("5",0)'));
});
test('all 30 introductory SQL runs work and the new fixture catches incorrect sorting',async()=>{
  const SQL=await require('../assets/sql/sql-asm.js')();
  const {evaluateSql}=require('../assets/sql/runner.js');
  const fixtures=run('SQL_SETS.map(sqlFixture)');
  for (const d of run('SQL_DRILLS')){
    const guide=run('SQL_STEPS["'+d.id+'"]');
    assert.equal(guide.length,5);
    for(const fixture of fixtures){
      const output=evaluateSql(SQL,fixture,guide[1]);
      assert.ok(output.values.length>0,d.id);
    }
  }
  const bad=gradeSql(SQL,{fixtures,solution:run('SQL_DRILLS[0].code'),query:"SELECT id, ms FROM jobs WHERE state = 'ok' AND ms >= 100 ORDER BY id"});
  assert.deepEqual(Array.from(bad.passed),[true,true,false]);
  assert.equal(bad.failed,2);
  const badCount=gradeSql(SQL,{fixtures,solution:run('SQL_DRILLS[3].code'),query:"SELECT r.name, COUNT(*) FROM repos r LEFT JOIN jobs j ON r.id=j.repo_id AND j.state='ok' GROUP BY r.id ORDER BY r.id"});
  assert.equal(badCount.failed,0);
  const sample=run('SQL_SETS[2]');
  assert.equal(sample.jobs.find(j=>j[0]===1)[3],0);
});

test('the 17 engineering scenarios and all 54 recall cards resolve',()=>{
  const cases=run('Object.entries(CASE_PRACTICE)');
  assert.equal(cases.length,17);
  for(const [id, [question,options,right,reason,answer]] of cases){
    assert.equal(options.length,3);assert.ok(options[right]&&question&&reason.length>70&&answer.length>65,id);
  }
  assert.ok(run('prepEntries.every(d=>prepRecallCard(d).length===2 && prepRecallCard(d).every(t=>t.length>10))'));
  const code=String(run('prepCS'));
  const routes=Object.values(vm.runInNewContext('('+code.match(/const related=(\{.*\});/)[1]+')'));
  for(const route of routes)assert.ok(route==='project'||run('prepItem('+JSON.stringify(route)+')'),route);
});
test('the second screening, retakes, archive deduplication and unanswered items',()=>{
  assert.equal(run('prepCampusScore([1,0,2,1,2,0,1,2],CAMPUS_SECOND)'),8);
  assert.equal(run('prepCampusScore([1,0,2],CAMPUS_SECOND)'),3);
  assert.equal(run('CAMPUS_SECOND.length'),run('CAMPUS_CHECKS.length'));
  run('prepSaveAttempt("campus",{start:10,done:true,answers:{0:0}});prepSaveAttempt("campus",{start:10,done:true,answers:{0:0}})');
  assert.equal(run('prepGet("archive:campus").length'),1);
  run('prepSaveAttempt("campus",{start:20,done:true,answers:{0:1}})');
  assert.equal(run('prepGet("archive:campus")[1].answers[0]'),0);
});
test('application stage history handles legacy rows, repeated edits and direct interviews',()=>{
  const events=run('prepJobEvents([prepJobRecord(prepJobRecord({id:9,channel:"Campus",stage:"Applied"},{stage:"Interview",channel:"Campus"},200),{stage:"Interview",channel:"Campus"},300),{stage:"Offer",channel:"Off campus"}])');
  assert.equal(JSON.stringify(events),JSON.stringify([['Applied',1,0],['Assessment',0,0],['Interview',1,0],['Offer',0,1]]));
  assert.equal(run('prepJobRecord({id:4,stage:"Applied"},{stage:"Interview"},300).history[0].at'),null);
});
