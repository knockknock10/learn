const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),load=file=>fs.readFileSync(path.join(root,file),'utf8');
const store=new Map();
const ctx=vm.createContext({
  read:(k,f)=>store.has(k)?JSON.parse(store.get(k)):f,
  write:(k,v)=>{store.set(k,JSON.stringify(v));return true},
  document:{getElementById:()=>null},location:{hash:''}
});
const run=s=>vm.runInContext(s,ctx);
for(const [,s] of load('index.html').matchAll(/<script[^>]+src="([^"]+)"/g)){
  if(s!=='app.js')vm.runInContext(load(s),ctx,{filename:s});
}
const app=load('app.js');
run(app.slice(0,app.indexOf('const read='))+app.slice(app.indexOf('const catalog='),app.indexOf('let saved='))+
  app.slice(app.indexOf('function route()'),app.indexOf('\nfunction ',app.indexOf('function route()')+1))+
  app.slice(app.indexOf('function notesEditor'),app.indexOf('function wireNotes')));
test('the 2027 guide contains every catalogue course exactly once, and each offers publisher resources',()=>{
  const all=run('courseList.map(({t,c})=>courseKey(t,c))');
  const paths=run('STUDY_PATHS.flatMap(p=>p[2])');
  assert.deepEqual([...paths].sort(),[...all].sort());
  assert.equal(new Set(paths).size,22);
  const main=run('guideResults()');
  assert.equal((main.match(/class="pp-flow guide-course"/g)||[]).length,22);
  for(const k of all)assert.ok(main.includes('href="#'+k+'"'),k);
  assert.match(run('guideResults("filterable")'),/Open React/);
  assert.doesNotMatch(run('guideResults("","2")'),/Open React/);
  for(const [title,url] of run('Object.values(READING)')){
    assert.ok(title);assert.equal(new URL(url).protocol,'https:');
  }
  assert.equal(run('prepEntries.every(d=>furtherReading(d).includes("https://"))'),true);
});
test('all 210 guided lessons have a worked example, one valid choice, an artifact, recall and a usable note route',()=>{
  const entries=run('studioDeck()');
  assert.equal(entries.length,210);
  assert.equal(new Set(entries.map(d=>d.title)).size,210);
  for(const d of entries){
    assert.equal(new Set(d.choices).size,3);
    assert.ok(d.choices[d.correct]);
    for(const field of ['problem','idea','example','question','task','solution','why'])assert.ok(d[field]?.length>20,d.title+' / '+field);
    ctx.location.hash='#'+d.courseURL;
    const route=run('route()');
    assert.equal(route.tab,'lesson');assert.equal(route.number,d.index);
    const k=d.courseURL.split('/lesson')[0];
    ctx.k=k;ctx.num=d.index;
    const html=run('studioContent(k,"lesson",num)');
    assert.match(html,/id="unit-check"/);assert.match(html,/id="note"/);
    assert.equal((html.match(/type="radio"/g)||[]).length,3);
    assert.equal((html.match(/\bundefined\b/g)||[]).length,([d.title,d.problem,d.idea,d.example,d.question,...d.choices,d.task,d.solution].join(' ').match(/\bundefined\b/g)||[]).length,d.title);
    for(const field of ['problem','idea','example','question','task','solution'])assert.ok(html.includes(run('esc('+JSON.stringify(d[field])+')')),d.title+' '+field);
    assert.ok(html.includes('https://'));
    for(const tab of ['learn','practice','revision','notes']){
      ctx.tab=tab;
      assert.ok(run('studioContent(k,tab)').includes('#'+d.courseURL),d.title+tab);
    }
    ctx.d=d;
    assert.equal(run('prepRecallCard(d)[0]'),d.task);
    assert.equal(run('reviewOpen(d,"Go")').includes('#'+d.courseURL),true);
  }
  ctx.location.hash='#frontend/react/lesson/300';
  assert.equal(run('route().page'),'not-found');
  run('write("courseNotes:backend/go","original text")');
  assert.equal(run('studioDeck().filter(d=>d.noteKey).length'),1);
  store.clear();
});
test('study check separates skipped, passed and missed lessons and finds all objective links',()=>{
  assert.equal(run('awsReviewData().tasks.length'),19);
  assert.equal(run('awsReviewData().fresh.length'),34);
  assert.equal(run('awsReviewData().tasks.every(t=>t.topics.length&&t.topics.every(Boolean))'),true);
  const html=run('awsReviewPage()');
  assert.ok(!html.includes('undefined'));
  ctx.reviewPage=html;
  assert.equal(run('allTopics().every(({topic:t})=>reviewPage.includes(topicHref(t))&&reviewPage.includes(quizHref(t))&&reviewPage.includes(notebookHref(t)))'),true);
  assert.match(html,/Exam skills across all four domains/);
  run('write(STUDY_KEY,Object.fromEntries(allTopics().map(({topic:t})=>[t.id,{last:80}])))');
  assert.equal(run('awsReviewData().tasks.filter(t=>t.ready).length'),19);
  run('write(STUDY_KEY,{"global-infrastructure":{last:60}})');
  assert.equal(run('awsReviewData().next.id'),'global-infrastructure');
  assert.equal(run('awsReviewData().tasks[0].ready'),false);
  store.clear();
});
test('two problems per week stay unlabelled until logged, with timed attempts, persistent history and retries',()=>{
  const questions=run('INDEPENDENT_TASKS');
  assert.equal(new Set(questions.map(q=>q.id)).size,32);
  assert.ok(run('PREP_WEEKS.every(w=>INDEPENDENT_TASKS.filter(t=>t.week===w.n).length===2)'));
  for(const q of questions){
    ctx.task=q;
    const hidden=run('independentCard(task,0)');
    assert.ok(!hidden.includes(q.title)&&!hidden.includes(q.why));
    run('prepSet("log:"+task.id,{history:[],start:1000})');
    const active=run('independentCard(task,0)');
    assert.ok(active.includes('https://cses.fi/problemset/task/'+q.id+'/'));
    assert.ok(!active.includes(q.why));
    assert.equal(run('finishPractice(practiceLog(task),1,"","miss",61000)'),null);
    assert.equal(run('finishPractice(practiceLog(task),0,"","  ",61000)'),null);
    run('prepSet("log:"+task.id,finishPractice(practiceLog(task),1,"Proof","miss",61000))');
    assert.equal(run('independentSummary(61000+2*86400000-1).due.length'),0);
    assert.equal(run('independentSummary(61000+2*86400000).due.length'),1);
    assert.match(run('independentCard(task,0)'),/1:00/);
    assert.ok(run('independentCard(task,0)').includes(q.title));
    run('prepSet("log:"+task.id,finishPractice({...practiceLog(task),start:200000000},0,"","passed",200000500))');
    assert.equal(run('practiceLog(task).history.length'),2);
    assert.equal(run('independentSummary(201000000).due.length'),0);
  }
  assert.equal(run('independentSummary().solo'),32);
  assert.equal(run('independentDeck().length'),32);
  store.clear();
});


test('all course experiments agree with separately derived results at every selectable input',()=>{
  const expected={
    'aws/fundamentals':[112,224,448,672,1344],
    'aws/solutions-architect':[70,20,0,0],
    'dsa/fundamentals':[6,0,0,10,28],
    'dsa/patterns':[4,5,1,0],
    'dsa/advanced':[8,0,5,8,13,13],
    'system-design/fundamentals':[40,40,900,900,900],
    'system-design/lld':[1,0,1,1,2,0],
    'system-design/hld':[8,1,27,64,125],
    'backend/go':[0,9],
    'backend/java':[0,1,1],
    'backend/databases':[1,0,3,9],
    'backend/apis':[49,48,50,51],
    'frontend/web':[2,2,1,1],
    'frontend/javascript':[1,1,2,2],
    'frontend/typescript':[3,2,1],
    'frontend/react':[33,22],
    'devops/linux':[0,7],
    'devops/docker':[5,2,0],
    'devops/kubernetes':[1,1,2,0],
    'devops/cicd':[1,2,3,4,4],
    'devops/terraform':[2,0,2]
  };
  assert.deepEqual([...run('Object.keys(STUDY_MODELS)')].sort(),Object.keys(expected).sort());
  for(const [k,values] of Object.entries(expected)){
    ctx.k=k;
    const m=run('STUDY_MODELS[k]');
    assert.equal(values.length,m.options.length);
    assert.match(run('studioContent(k,"practice")'),/id="model-test"/);
    assert.match(run('studioContent(k,"lesson",STUDY_MODELS[k].lesson)'),/id="model-test"/);
    for(const [i,expected] of values.entries()){
      ctx.i=i;
      const details=run('modelDetails(k,i)');
      assert.equal(details.answer,expected,k+' '+m.options[i]);
      assert.equal(details.steps.length,3);
      assert.ok(details.why.length>=32);
      assert.match(run('modelTrace(STUDY_MODELS[k],modelDetails(k,i),modelDetails(k,i).answer)'),/Correct\./);
      assert.match(run('modelTrace(STUDY_MODELS[k],modelDetails(k,i),-1)'),/You predicted/);
    }
  }
});

test('the original course links retain their topics, models and note identifiers in teaching order',()=>{
  for(const key of run('Object.keys(STUDIOS)')){
    ctx.key=key;
    const items=run('studioRows(key)');
    assert.ok(items.length>=6);
    assert.deepEqual(Array.from(items,x=>x.order),Array.from({length:items.length},(_,i)=>i+1));
    assert.equal(new Set(items.map(x=>x.index)).size,items.length);
    for(const id of [1,2]){
      const original=items.find(d=>d.index===id);
      assert.equal(original.title,run('STUDIOS[key]['+(id+1)+'][0]'));
      assert.equal(original.key,'unit/'+key+'/'+id);
    }
    assert.equal(run('studioRows(key).filter(d=>studioContent(key,"lesson",d.index).includes("model-test")).length'),1);
    const state=run('unitCheckStart(key,studioRows(key).map(d=>d.index))');
    for(const d of items)state.choice[d.index]=d.correct;
    ctx.state=state;
    assert.equal(run('unitCheckScore(studioRows(key),state).correct'),items.length);
    const miss=items[1];
    state.choice[miss.index]=(miss.correct+1)%3;
    assert.deepEqual(Array.from(run('unitCheckScore(studioRows(key),state).missed'),d=>d.key),[miss.key]);
  }
});
test('AWS decision bank links all 19 tasks to valid review cards without altering quiz results',()=>{
  assert.deepEqual(Array.from(run('Object.keys(AWS_DECISIONS)')),Array.from(run('CLF_CURRICULUM.coverage'),x=>x[0]));
  for(const [id,[question,options,choice,explain,twist,answer]] of Object.entries(run('AWS_DECISIONS'))){
    assert.equal(new Set(options).size,3);
    assert.ok(options[choice]);
    for(const value of [question,explain,twist,answer])assert.ok(value.length>25,id);
    ctx.location.hash='#aws/cloud-practitioner/resources/'+id;
    assert.equal(run('route().tab'),'resources');
  }
  run('write("aws:decisions:v1",{"1.1":{answer:1}})');
  assert.equal(run('awsReviewData().fresh.length'),34);
  store.clear();
});
test('a single searchable study book preserves notes across the old and new sections',()=>{
  store.clear();
  assert.equal(run('studyEntries().length'),34+19+210+54+20);
  run('write(lessonNoteKey("cloud-basics"),"my diagram");write(prepNote("unit/backend/java/1"),"my diagram");write(prepNote("aws-case/1.2"),"other")');
  assert.equal(run('studyFilter(studyEntries(),"my diagram","",true).length'),2);
  assert.equal(run('studyFilter(studyEntries(),"","Java",true).length'),1);
  assert.equal(run('studyFilter(studyEntries(),"","AWS · Cloud Practitioner",true).length'),2);
  assert.match(run('studyCopy(studyEntries(),"my scratchpad")'),/my scratchpad/);
  assert.match(run('studyCopy(studyEntries())'),/my diagram/);
  store.clear();
});
test('all independent questions have local input verification, Java source and worked explanations',()=>{
  let cases=0;
  for(const t of run('INDEPENDENT_TASKS')){
    ctx.t=t;
    const problem=run('LOCAL_PRACTICE[t.id]');
    const [task,why,cost,tests,code]=problem;
    assert.ok(task.length>45&&why.length>50&&(cost.includes('O(')||cost.includes('Near-linear')),t.title);
    assert.ok(tests.length>=2&&code.includes(' solve('));
    assert.ok(run('standaloneSignature(LOCAL_PRACTICE[t.id])').includes('solve('));
    ctx.values=tests.map(t=>String(t[1]));
    assert.match(run('localResult(LOCAL_PRACTICE[t.id][3],values)'),/All predicted/);
    ctx.values[1]='999999';
    assert.match(run('localResult(LOCAL_PRACTICE[t.id][3],values)'),/Trace B again/);
    ctx.values[0]='';
    assert.match(run('localResult(LOCAL_PRACTICE[t.id][3],values)'),/Predict one/);
    cases+=tests.length;
  }
  assert.equal(cases,68);
});
test('Java output examples and all 32 reference methods run with their published inputs',()=>{
  const {spawnSync}=require('node:child_process');
  const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'learn-practice-'));
  function java(name,src){
    const file=path.join(tmp,name+'.java');
    fs.writeFileSync(file,src);
    const r=spawnSync('java',[file],{encoding:'utf8',timeout:30000});
    assert.equal(r.status,0,r.stderr);
    return r.stdout.trim().replaceAll('\r','');
  }
  try{
    for(const [name,,source,out] of run('JAVA_EXAMPLES'))assert.equal(java(name,source),out);
    const programs=run('Object.values(LOCAL_PRACTICE).map(p=>localJava(p))');
    const all='import java.util.*; class All { public static void main(String[] args){'+programs.map((_,i)=>'Ex'+i+'.main(args);').join('\n')+'}}\n'+
      programs.map((p,i)=>p.replace('import java.util.*;','').replace('public class Practice','class Ex'+i)).join('\n');
    assert.equal(java('All',all).split('\n').length,68);
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
});
test('weekly downloads preserve prose, method drafts and starter tests separately',()=>{
  const [q]=run('INDEPENDENT_TASKS');
  ctx.id=q.id;
  const download=src=>run('practiceDownload(LOCAL_PRACTICE[id],'+JSON.stringify(src)+')');
  const prose='My reasoning\nKeep a set of distinct badges.';
  assert.deepEqual([...download(prose)],['my-reasoning.txt',prose]);
  assert.match(download('')[1],/UnsupportedOperationException/);
  const code='static int solve(int[] ids) { return ids.length; }';
  const [name,program]=download(code);
  assert.equal(name,'Practice.java');
  assert.ok(program.includes(code)&&program.includes('check(2, solve('));
  store.clear();
  run('prepSet("log:"+id,{history:[],start:50});prepSet("last-draft:"+id,50);write(prepNote("exercise:"+id),"Unfinished reasoning")');
  const draft=run('studyFilter(studyEntries(),"Unfinished reasoning","",true)');
  assert.equal(draft.length,1);
  assert.equal(draft[0].href,'#placements/independent/1');
  assert.equal(draft[0].takeaway,run('LOCAL_PRACTICE[id][0]'));
  store.clear();
});
test('all 21 final problems have a fresh scenario, a numeric check, explanation, variation, terms and note route',()=>{
  store.clear();
  const keys=run('Object.keys(STUDIOS)');
  assert.deepEqual([...keys].sort(),Array.from(run('Object.keys(COURSE_FINALS)')).sort());
  // Separate expected results in teaching groups, including zero as a valid prediction.
  const expected={'aws/fundamentals':72,'aws/solutions-architect':9,'backend/java':1,'backend/databases':0,'backend/go':99,'backend/apis':2,
    'dsa/fundamentals':2,'dsa/patterns':5,'dsa/advanced':12,
    'system-design/fundamentals':8,'system-design/lld':3,'system-design/hld':2,
    'frontend/web':348,'frontend/javascript':40,'frontend/typescript':2,'frontend/react':37,
    'devops/linux':8081,'devops/docker':7,'devops/kubernetes':2,'devops/cicd':14,'devops/terraform':1};
  for(const key of keys){
    ctx.key=key;ctx.value=expected[key];
    ctx.location.hash='#'+key+'/challenge';
    const [terms,setting,data,question,answer,prompt,why,change,criteria]=run('COURSE_FINALS[key]');
    assert.equal(run('route().tab'),'challenge');
    assert.equal(answer,expected[key]);assert.equal(terms.length,3);assert.equal(criteria.length,2);
    assert.ok([setting,data,question,prompt,why,change,...terms,...criteria].every(t=>t.length>19));
    const page=run('studioContent(key,"challenge")');
    assert.match(page,/final-explanation/);assert.ok(!page.includes(why));
    assert.equal(run('correctPrediction(key,"")'),false);
    assert.equal(run('correctPrediction(key,String(value))'),true);
    assert.match(run('finalWalkthrough(key,String(value+1))'),/Check your steps/);
    assert.match(run('finalWalkthrough(key,String(value))'),/Your prediction matches/);
    run('write(prepNote("final/"+key),"Final draft for "+key)');
    assert.equal(run('studyFilter(studyEntries(),"Final draft for "+key,"",true).some(d=>d.href==="#"+key+"/challenge")'),true);
  }
  store.clear();
});

test('the three semester tracks retain separate completion and preserve any older Aevor record',()=>{
  store.clear();
  assert.equal(run('weeklyTrack()'),'branchline');
  run('prepSet("ship1",true)');
  assert.equal(run('weeklyTrack()'),'queue');
  assert.equal(run('prepWeekStatus(PREP_WEEKS[0]).done'),1);
  for(const name of ['branchline','convergence']){
    ctx.track=name;
    run('prepSet("project-choice",track)');
    assert.equal(run('prepWeekStatus(PREP_WEEKS[0]).done'),0);
    const tasks=run('PREP_WEEKS.map(w=>weeklyProject(w))');
    assert.equal(new Set(tasks.map(d=>d.task)).size,16);
    assert.equal(new Set(tasks.map(d=>d.flag)).size,16);
    assert.ok(tasks.every(d=>d.task&&d.route==='portfolio/'+name));
    run('prepSet(weeklyProject(PREP_WEEKS[0]).flag,true)');
    assert.equal(run('prepWeekStatus(PREP_WEEKS[0]).done'),1);
  }
  assert.equal(run('prepGet("ship1")'),true);
  store.clear();
});
test('screen timers, invalidated scores and expiry are independent of study notes',()=>{
  store.clear();
  for(const key of run('Object.keys(CODING_FORMS)')){
    ctx.screenKey=key;
    const s=run('newScreen(screenKey,1000)');
    const tasks=run('CODING_FORMS[screenKey].tasks');
    assert.equal(s.end,1000+60000*(tasks.length===4?70:90));
    ctx.attempt=s;
    for(const id of tasks){
      ctx.problemId=id;
      assert.ok(run('prepItem(screenTask(problemId).lesson)'));
      assert.equal(run('writeScreenAnswer(attempt,problemId,"test",1300)'),true);
      s.scores[id]=32;
      assert.equal(run('writeScreenAnswer(attempt,problemId,"edit",1400)'),true);
      assert.equal(s.scores[id],undefined);
      s.scores[id]=31;
      assert.equal(run('writeScreenAnswer(attempt,problemId,"late",attempt.end)'),false);
    }
    assert.equal(run('screenSummary(attempt).reported'),tasks.length);
    assert.equal(run('screenSummary(attempt).passed'),0);
    assert.equal(run('lockScreen(attempt,attempt.end+300).finished'),s.end);
    assert.equal(run('screenState(attempt,1500)'),'Review');
    assert.equal(run('writeScreenAnswer(attempt,problemId,"after",2000)'),false);
    run('prepSet(screenStore(screenKey),attempt)');
  }
  assert.equal(run('screenDeck().length'),16);
  run('write(prepNote("screen-note/runs"),"one record per run");write(prepNote("portfolio/branchline/role"),"strongest grant object")');
  assert.equal(run('studyFilter(studyEntries(),"strongest grant object","Branchline",true)[0].href'),'#placements/portfolio/branchline/role');
  assert.equal(run('studyFilter(studyEntries(),"one record per run","Coding screens",true)[0].href'),'#placements/screens/sprint/1');
  store.clear();
});
test('first launch renders the test editor before returning, then cancels its timer',()=>{
  store.clear();
  const elements=new Map();
  const el=id=>{
    if(!elements.has(id))elements.set(id,{innerHTML:'',value:'',querySelector:()=>null,querySelectorAll:()=>[]});
    return elements.get(id);
  };
  const old=ctx.document;
  let started=0,stopped=0;
  ctx.document={getElementById:el};ctx.window={scrollTo(){}};
  ctx.setInterval=()=>++started;ctx.clearInterval=n=>{if(n)stopped++};
  try{
    run('screenRoom("sprint")');
    assert.match(el('prep-page').innerHTML,/Start timed screen/);
    el('screen-start').onclick();
    assert.match(el('prep-page').innerHTML,/Java method body/);
    assert.match(el('prep-page').innerHTML,/Finish screen/);
    assert.equal(started,1);run('prepCleanup()');assert.equal(stopped,1);
  }finally{ctx.document=old;store.clear()}
});
test('screening diagnostic has a complete answer key and per-section feedback',()=>{
  const qs=run('PREP_MOCKS.baseline.questions');
  assert.equal(qs.length,24);
  const correct=[1,0,2,1,0,2,2,0,1,2,0,1,1,2,0,2,1,0,1,2,0,1,2,0];
  for(const [i,[q,opts,right,why]] of qs.entries()){
    assert.equal(right,correct[i]);assert.equal(new Set(opts).size,3);assert.ok(q&&why.length>36);
  }
  ctx.correctKey=correct;
  assert.equal(run('prepCampusScore(correctKey,PREP_MOCKS.baseline.questions)'),24);
  assert.equal(run('diagnosticGroups({}).length'),5);
  assert.equal(run('diagnosticGroups({}).reduce((n,[,s])=>n+s.skipped,0)'),24);
  assert.equal(run('diagnosticGroups(correctKey.slice(0,20))[0][0]'),'Debugging');
  assert.match(run('diagnosticReview(correctKey.slice(0,20))'),/interviews\/debug/);
  for(const k of ['debug','ownership']){
    ctx.round=k;
    assert.equal(run('PREP_MOCKS[round].criteria.length'),4);
    assert.ok(run('PREP_MOCKS[round].links.every(prepItem)'));
  }
});

test('the guide uses real diagnostic results and routes each portfolio choice to its own project',()=>{
  store.clear();
  assert.match(run('nextPractice()'),/Establish a baseline/);
  run('prepSet("mock:baseline",{done:true,answers:[1,0,2,1,0,2]})');
  assert.match(run('nextPractice()'),/Work on Reasoning/);
  for(const id of ['branchline','convergence']){
    ctx.project=id;
    assert.ok(run('prepJobPath({story:project,stage:"Applied"}).includes("#placements/portfolio/"+project)'));
    run('prepSet("project-choice",project)');
    assert.ok(run('nextPractice().includes("#placements/portfolio/"+project)'));
  }
  assert.match(run('prepJobPath({story:"mount",stage:"Applied"})'),/#placements\/story\/mount/);
  for(const id of run('Object.keys(SCREEN_PROBLEMS)')){
    ctx.drillId=id;
    assert.equal(run('SCREEN_TRACES[drillId].length'),3);
    assert.ok(run('screenWalkthrough(screenTask(drillId),true).includes("Trace it by hand")'));
  }
  store.clear();
});

test('applied problems have valid worked traces and new independent examples in all subjects',()=>{
  store.clear();
  const checks={
    'dsa/fundamentals':[3,5,13,3],'dsa/patterns':[10,3,24,14],'dsa/advanced':[8,2,4,6,4],
    'backend/java':[6,2,3,2],'backend/databases':[9,2,3,3],'backend/apis':[4,2,11,4],'backend/go':[9,3,8],
    'devops/linux':[4,6,7196,5,3,2,130,32],'devops/docker':[10,7,464],'devops/kubernetes':[9,1,8],
    'devops/cicd':[22,12,10],'devops/terraform':[3,13,14],
    'system-design/fundamentals':[18,37,65],'system-design/lld':[547,6,6],'system-design/hld':[4,2,2],
    'aws/fundamentals':[14,4,103],'aws/solutions-architect':[3,9,6],
    'frontend/web':[3,1080,7],'frontend/javascript':[7,85,3],'frontend/typescript':[3,13,16],'frontend/react':[8,0,3]
  };
  for(const [key,a] of Object.entries(checks)){
    ctx.which=key;
    ctx.location.hash='#'+key+'/problems';
    assert.equal(run('route().tab'),'problems');
    const pool=run('predictionPool(which)');
    assert.deepEqual(Array.from(pool,d=>d.test[1]),a);
    for(const d of pool){
      assert.equal(d.steps.length,6);
      assert.ok(d.test[0]!==d.question&&d.test[2].length>20);
      assert.equal(d.index>=101,true);
    }
    assert.equal(run('APPLIED_READING[which].split(" ").every(id=>READING[id])'),true);
  }
  assert.equal(run('new Set(predictionPool().map(d=>d.test[0])).size'),75);
  assert.equal(run('Object.values(PATH_LESSONS).flat().length'),135);
  assert.equal(run('nextCourseLesson(pathCourses()).pattern'),'DSA Fundamentals');
});
test('practice saves drafts, locks at the deadline, retains first results and notes through a retry',()=>{
  store.clear();
  const qs=ctx.bank=run('predictionPool("frontend/react")');
  ctx.try1=run('newPredictionSet(bank,"course",true,100)');
  assert.equal(ctx.try1.deadline,270100);
  assert.equal(run('updatePrediction(try1,bank[1].key,"0",200)'),true);
  run('prepSet("round:frontend/react",try1);try1=prepGet("round:frontend/react")');
  assert.equal(run('gradePredictions(try1,bank,400)'),null);
  assert.equal(run('updatePrediction(try1,bank[0].key,"8",270100)'),false);
  assert.equal(run('gradePredictions(try1,bank,270200).score'),1);
  assert.equal(run('gradePredictions(try1,bank,270201).finished'),270100);
  assert.equal(run('predictionRecord(bank[1]).count'),1);
  const retry=ctx.try2=run('newPredictionSet(predictionPool(),"missed",false,300000)');
  assert.equal(retry.ids.length,2);
  for(const q of qs)if(retry.ids.includes(q.key))retry.answers[q.key]=String(q.test[1]);
  assert.equal(run('gradePredictions(try2,bank,310000).score'),2);
  assert.equal(run('predictionRecord(bank[0]).first'),false);
  assert.equal(run('predictionRecord(bank[0]).latest'),true);
  assert.equal(run('newPredictionSet(predictionPool(),"missed",false).ids.length'),0);
  assert.equal(run('newPredictionSet(predictionPool(),"mix",false).ids.length'),8);
  run('write(predictionNote(bank[0]),"note9zero")');
  assert.equal(run('studyFilter(studyEntries(),"note9zero","",true)[0].href'),'#'+qs[0].courseURL);
  assert.equal(run('predictionDeck().length'),3);
  store.clear();
});
