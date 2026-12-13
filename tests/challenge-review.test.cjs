// Run with: node --test tests/challenge-review.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const sandbox=vm.createContext({
  practicePage:()=>'',studyOverview:()=>'',revisionPage:()=>'',record:null,
  STUDY_BASE:'#aws/cloud-practitioner',
  MOCK_DOMAINS:['Cloud Concepts','Security and Compliance','Cloud Technology and Services','Billing, Pricing and Support'],
  allTopics:()=>[{topic:{id:'global-infrastructure',title:'Regions & AZs'}}],
  due:()=>true,dateLabel:()=>'Dec 15',
  esc:x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),
  topicHref:t=>'#aws/cloud-practitioner/topic/'+t.id,
  progressMeter:(a,b,l)=>l
});
sandbox.studyRecord=()=>sandbox.record;
vm.runInContext(fs.readFileSync(path.join(__dirname,'../challenge.js'),'utf8'),sandbox);
const run=code=>vm.runInContext(code,sandbox);
test('domain breakdown uses stable 24-question bank and all-or-nothing scores',()=>{
  assert.equal(run('CLF_TRANSFER.length'),24);
  assert.equal(run('transferReviewData({last:100,missed:[]},CLF_TRANSFER).domains.map(d=>d.correct).join(",")'),'6,7,8,3');
  assert.equal(run('transferReviewData({last:83,missed:[0,6,13,21]},CLF_TRANSFER).domains.map(d=>d.correct).join(",")'),'5,6,7,2');
  assert.equal(run('transferReviewData({last:0,missed:CLF_TRANSFER.map((q,i)=>i)},CLF_TRANSFER).domains.every(d=>d.correct===0)'),true);
});
test('missing or inconsistent legacy records are not used to infer accuracy',()=>{
  for(const r of [null,{last:100},{last:96,missed:[24]},{last:92,missed:[0,0]},{last:100,missed:[0]},{last:96,missed:['0']}]) {
    sandbox.record=r;
    assert.equal(run('transferReviewData(record,CLF_TRANSFER)'),null);
  }
});
test('revision reveals only missed questions after an attempt',()=>{
  sandbox.record=null;
  assert.equal(run('revisionPage().includes(CLF_TRANSFER[0].stem)'),false);
  sandbox.record={last:96,missed:[0],dueAt:0};
  const markup=run('revisionPage()');
  assert.match(markup,/Missed scenarios \(1\)/);
  assert.match(markup,/Due now/);
  assert.match(markup,/Review Regions &amp; AZs/);
  assert.equal(run('revisionPage().includes(CLF_TRANSFER[1].stem)'),false);
  sandbox.record={last:100,missed:[]};
  assert.match(run('revisionPage()'),/No missed scenarios/);
  sandbox.record={last:96,missed:[99]};
  assert.match(run('revisionPage()'),/Detailed results are not available/);
});
