const PREP_MOCKS = {
  oa1:{name:'Coding assessment A',minutes:70,java:JAVA_MOCKS.slice(0,2),info:'Two unseen Java tasks. Try 30 minutes on the first and 35 on the second. Reserve five minutes for final tests.'},
  oa2:{name:'Coding assessment B',minutes:70,java:JAVA_MOCKS.slice(2),info:'Two new Java problems. Clarify assumptions, check boundaries and explain the bottleneck before submitting.'},
  live:{name:'Live coding interview',minutes:45,info:'Practice speaking while coding. Work with a peer or record yourself. Leave five minutes for follow-up questions.',
    prompt:'A stream contains events (second, tenant), sorted by nondecreasing integer time. Report the first timestamp where any tenant produces more than k events in the trailing 60 seconds. Include time t and exclude t − 60. Return −1 if this never happens. Explain how you would bound memory for inactive tenants.',
    model:'Clarify ties and k ≥ 0. Maintain an arrival queue and a count per tenant. Before adding an event, remove every event at time ≤ t − 60, decrement the appropriate count and delete zero entries. Add this event and compare its tenant count with k. Each event enters and leaves once. Expected O(n) total work and O(number of events in the current window) space. For k = 1, A at 0 and 60 is legal. A at 0 and 59 is a violation. Ask how late arrivals change the contract.'},
  design:{name:'System design interview',minutes:45,info:'Spend 5 minutes on requirements, 10 on sizing and APIs, 20 on storage and failure handling, and 10 defending trade-offs.',
    prompt:'Design a webhook delivery service for multiple tenants. Assume 100 jobs per second on average, a peak of 500 per second for ten minutes and 2 KB per payload. A receiver may be down for an hour. Explain your durability, isolation, observability and delivery guarantees.',
    model:'At 100/s a day contains 8.64 million jobs, about 17.28 GB of payloads at decimal 2 KB each before indexes and replicas. If capacity is 200/s, a 600-second burst adds 180,000 jobs. With 100/s spare it takes 30 minutes to drain. Commit an authenticated scoped event and outbox together, acknowledge after commit, claim briefly, renew leases, limit retries with backoff and jitter, quarantine persistent failures and rate-limit per tenant. Track oldest job age, p95 end-to-end latency, errors and duplicate effects. Explain the crash after send and why receiver cooperation is needed.'},
  campus:{name:'Campus screening A',questions:CAMPUS_CHECKS,minutes:12,info:'Eight short questions on arithmetic, reasoning and communication. This is an original practice set. Check each employer’s actual format.'},
  campus2:{name:'Campus screening B',questions:CAMPUS_SECOND,minutes:12,info:'A parallel set of eight questions. Try it without referring to your first attempt.'}
};
const prepClock=(end,now=Date.now())=>{
  const s=Math.max(0,Math.ceil((end-now)/1000));
  return [Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
};
function prepCampusScore(answers,questions=CAMPUS_CHECKS){
  return questions.reduce((n,q,i)=>n+Number(q[2]===answers[i]),0);
}
function prepInterviews(id){
  const page=prepEl('prep-page');
  if(Object.hasOwn(PREP_MOCKS,id))return prepSession(id);
  page.innerHTML=prepTitle('Placement prep · Practice room','Mock interviews','Try the first attempt without help. Timers keep running if you leave. Completed attempts and their drafts stay in this browser.')+
  portfolioCards()+`<div class="pp-actions">${prepLink('screens','Timed Java screens',true)}${prepLink('interviews/baseline','Screening diagnostic')}</div><div class="pp-grid pp-even"><div class="pp-flow">${prepBox('Timed practice',`<div class="pp-rows">${Object.entries(PREP_MOCKS).map(([key,m])=>{
    const s=prepGet('mock:'+key,null);
    const status=!s?'Open':s.done||s.end<=Date.now()?'Review':'Resume';
    return `<a class="pp-row" href="${PREP}/interviews/${key}"><span><strong>${esc(m.name)}</strong><small>${m.minutes} min · ${m.java?'Java · self-checked':m.questions?'Auto-scored':'Self-review'}</small></span><span class="pp-state">${status}</span></a>`;
  }).join('')}</div>`)}
  ${prepBox('How to rehearse',prepText('Explain the problem in your own words, agree on constraints, try a simple approach and then optimize it. On a second attempt, ask a peer to change a requirement so you have to reason again.')+prepExternal('https://amazon.jobs/content/en/how-we-hire/university-roles/sde','Amazon university SDE assessment'))}</div>
  <div class="pp-flow">${prepBox('Your open-source work',prepText('Five merged changes to defend in a technical interview. Practice a two-minute answer before reading the prompts.')+prepRows(prepEntries.filter(d=>d.group==='story')))}</div></div>`;
}
function prepSession(id){
  const m=PREP_MOCKS[id],key='mock:'+id,page=prepEl('prep-page');
  let s=prepGet(key,null);
  const questions=m.questions;
  const header=`<a class="pp-link" href="${PREP}/interviews">All interviews</a>`+prepTitle('Timed practice · '+m.minutes+' minutes',m.name,m.info);
  const start=()=>{
    if(s?.done&&!prepSaveAttempt(id,s))return;
    const start=Date.now();
    if(prepSet(key,{start,end:start+m.minutes*60000,answers:{},done:false})){
      prepSession(id);window.scrollTo(0,0);
    }
  };
  if(!s){
    page.innerHTML=header+prepBox('Before starting',prepText('The clock runs continuously, including across reloads. Work in one tab. The first attempt is your baseline. Once submitted, this same set can be repeated for practice.')+
      (m.java?prepText('Prepare a terminal with JDK 17 or newer. Download and run each answer in its own folder to test it. Paste any edits back here before submitting. Java is self-checked.'):'' )+
      '<button class="pp-btn pp-main" id="pp-start">Start timer</button>');
    prepEl('pp-start').onclick=start;return;
  }
  const namespace=id+'-'+s.start;
  const expired=()=>Date.now()>=s.end;
  const finish=()=>{
    clearInterval(ticker);page.onbeforeinput=null;s.done=true;s.finished=Math.min(Date.now(),s.end);
    if(!prepSet(key,s)){page.querySelectorAll('textarea,input,button').forEach(el=>el.disabled=true);return}
    prepSession(id);window.scrollTo(0,0);
  };
  let ticker;
  if(!s.done&&expired()){finish();return}
  const done=s.done;
  const review=done?`<div class="pp-feedback"><strong>${s.finished>=s.end?'Time expired':'Submitted'} · ${prepClock(s.finished,s.start)} elapsed</strong>${questions?`<p>Score ${prepCampusScore(s.answers,questions)} of ${questions.length}. Unanswered questions count as incorrect.</p>`:prepText('Use the reference and rubric below to check your own work.')}</div>`:'';
  const clock=done?'':`<div class="pp-clock"><strong>Time remaining</strong><span role="timer" id="pp-time">${prepClock(s.end)}</span><button class="pp-btn" id="pp-end">Finish attempt</button></div>`;
  let body='';
  if(m.java){
    body=m.java.map(d=>prepJavaEditor(d,namespace)+(done?prepDetail('Review · '+d.title,prepText(d.why)+prepCode(d.code)):'')).join('');
  }else if(questions){
    body=questions.map(([q,options,right,why],i)=>{
      const a=s.answers[i];
      return `<fieldset class="pp-box" data-q="${i}" ${done?'disabled':''}><legend>${i+1}. ${esc(q)}</legend>${prepChoices('q'+i,options)}${done?`<p class="pp-feedback"><strong>${a===right?'Correct':a===undefined?'Skipped':'Incorrect'} · ${esc(options[right])}</strong> ${esc(why)}</p>`:''}</fieldset>`;
    }).join('');
  }else{
    body=prepBox('Interview prompt',prepText(m.prompt)+notesEditor({id:'pp-response',label:'Your answer',placeholder:'Clarifying questions, examples, design or code, tests and trade-offs…'}))+(done?prepDetail('Compare with a worked answer',prepText(m.model),true):'');
  }
  const criteria=m.criteria|| (m.java?['Both programs passed their tests and one original edge case each','I explained correctness and time and space complexity','I worked without outside hints','I solved both within the time limit']:id==='design'?['Defined the API and guarantees','Estimated storage and backlog with units','Walked through recovery, duplicates and isolation','Explained monitoring and one trade-off']:['Clarified the time boundary','Explained the invariant and cost','Tested multiple tenants and timestamps','Answered the late-arrival follow-up']);
  page.innerHTML=header+clock+review+body+(done?
    (questions?'':prepBox('Self-review',criteria.map((c,i)=>prepTick(namespace+i,c)).join('')))+
    prepDebrief(id,s)+'<div id="pp-attempts">'+prepMockHistory(id,s)+'</div>'+
    prepBox('What to redo',notesEditor({id:'pp-reflect',label:'Mistake log',placeholder:'Smallest failing example, root cause, next attempt…'})+
    `<div class="pp-actions">${prepLink('interviews','All interviews')}<button id="pp-retake" class="pp-btn">Retake this set</button></div>`)
    :'<div class="pp-actions"><button id="pp-submit" class="pp-btn pp-main">Submit and review</button></div>');
  if(m.java){
    m.java.forEach(d=>prepWireJava(d,namespace));
  }else if(questions){
    page.querySelectorAll('fieldset').forEach(f=>{
      const i=Number(f.dataset.q);
      f.querySelectorAll('input').forEach(r=>{
        r.checked=Number(r.value)===s.answers[i];
        r.onchange=()=>{if(expired()){finish();return}s.answers[i]=Number(r.value);prepSet(key,s)};
      });
    });
  }else wireNotes('placement:answer:'+namespace,'pp-response');
  if(done){
    page.querySelectorAll('textarea').forEach(el=>{if(el.id!=='pp-reflect')el.readOnly=true});
    prepWireTicks(()=>{prepEl('pp-attempts').innerHTML=prepMockHistory(id,s)});wireNotes(prepNote('mock/'+id),'pp-reflect');
    prepEl('pp-retake').onclick=()=>{if(confirm('Save this attempt in your history and restart the same questions? Your mistake log stays saved.'))start()};
    return;
  }
  const submit=()=>{if(confirm('Finish now and lock these answers for review?'))finish()};
  prepEl('pp-end').onclick=submit;prepEl('pp-submit').onclick=submit;
  const guard=e=>{if(expired()){e.preventDefault();finish()}};
  page.onbeforeinput=guard;
  ticker=setInterval(()=>{if(expired())finish();else prepEl('pp-time').textContent=prepClock(s.end)},400);
  prepCleanup=()=>{clearInterval(ticker);page.onbeforeinput=null};
}

const PREP_STAGES=['Researching','Applied','Assessment','Interview','Offer','Closed'];
function prepJobs(){
  const page=prepEl('prep-page');
  const rows=prepGet('jobs',[]);
  page.innerHTML=prepTitle('Career pipeline','Applications','Compare your two routes into a software role. Everything stays in this browser. Nothing is sent to employers.')+
    `<div class="pp-grid"><div class="pp-flow">
      ${prepBox('Opportunities',`<div id="pp-summary" class="pp-actions"></div>
      <div class="pp-actions"><select id="pp-channel" aria-label="Filter channel"><option>Both channels</option><option>Campus</option><option>Off campus</option></select><button id="pp-backup" class="pp-btn">Download records</button></div>
      <div class="pp-flow" id="pp-records"></div><p id="pp-job-status" role="status"></p>`)}
      ${prepDetail('Compare recruiting channels','<div id="pp-funnel"></div>'+prepText('These counts show how many roles were actually recorded at each stage. A role can appear in several stages. Skipped stages and missing history are left unknown. Compare similar roles and time periods before drawing conclusions.'))}
      ${prepDetail('How to choose where to apply',`<h3>Campus</h3><p>Check the placement notice for graduation year, grades, backlog rules, branch eligibility, tests, deadlines and offer restrictions. Build a document checklist. Use the practice screen if the employer includes aptitude.</p>
        <h3>Off campus</h3><p>Search employer career pages for software engineering internships, graduate SDE, Java backend, Go infrastructure and platform roles. Check the hiring window, degree status and location before spending time on a tailored application.</p>
        <p>Pick a relevant merged change. Link the original test, explain your own contribution and mention a limitation. Use one verified result instead of a long list of tools.</p>
        <p>${prepExternal('https://www.amazon.jobs/en/search?base_query=software+development+engineer&loc_query=India','Amazon Jobs')} · ${prepExternal('https://careers.microsoft.com/','Microsoft Careers')} · ${prepExternal('https://www.google.com/about/careers/applications/jobs/results/','Google Careers')}</p>`)}
      ${prepDetail('Review your results every Sunday',`<p>Review by stage and channel. If qualified applications produce no screens, recheck eligibility and your first three résumé bullets. If timed tests stop you, separate slow reasoning from implementation errors. If interviews stall, record the exact question that exposed a gap and schedule a mock for it.</p><p>When comparing offers, list fixed annual pay, variable components, vesting, location costs, team, mentorship and role scope separately.</p>`)}
      ${prepDetail('Write a personal introduction',`<p>“I’m a third-year CSE student at SRM University–AP. I work on backend reliability in Java and Go. In Apache Camel K I worked on recovering from partial deployments. I can walk through the failure and the test that catches it.” Adjust this to the role and your own voice.</p><p>For a backend interview, try “In Branchline, an app I work on for code collaboration, changing the order of two database rows could change someone’s effective role. I can show the two-row test and why the fix works.” Keep a personal example of a trade-off ready.</p><p>For outreach, mention the specific team or role, a relevant change and one precise question. Respect the recipient’s time and follow application instructions.</p>`)}
    </div>
    <section class="pp-box pp-flow"><h2 id="pp-form-title">Add an opportunity</h2>
      <form class="pp-flow" id="pp-job">
        <label>Company<input name="company" required maxlength="90" pattern=".*\\S.*"></label>
        <label>Role<input name="role" required maxlength="120" pattern=".*\\S.*"></label>
        <label>Channel<select name="channel"><option>Off campus</option><option>Campus</option></select></label>
        <label>Stage<select name="stage">${PREP_STAGES.map(s=>'<option>'+s+'</option>').join('')}</select></label>
        <label>Job link (optional)<input name="url" type="url" pattern="https?://.+" placeholder="https://…"></label>
        <label>Eligibility<select name="eligibility"><option>Check requirements</option><option>Eligible</option><option>Unsure</option><option>Ineligible</option></select></label>
        <label>Application deadline (optional)<input name="deadline" type="date"></label>
        <label>Best interview example<select name="story"><option value="">Choose later</option><option value="branchline">Branchline · Code and migration</option><option value="convergence">Convergence Guard · Design only</option>${PREP_STORIES.map(d=>'<option value="'+d.id+'">'+esc(d.org+' · '+d.title)+'</option>').join('')}</select></label>
        <label>Evidence and gaps (optional)<textarea name="fit" maxlength="1600" placeholder="Required skill, project or test I can show, remaining gap and next practice task…"></textarea></label>
        <label>Next action<input name="action" required maxlength="220" placeholder="Check graduation window"></label>
        <label>Action date<input name="date" type="date" required></label>
        <button class="pp-btn pp-main">Save opportunity</button>
        <button class="pp-btn" type="button" id="pp-cancel" hidden>Cancel edit</button>
      </form></section>
    </div>`;
  const form=prepEl('pp-job'),filter=prepEl('pp-channel');
  let editing=null;
  function clear(){
    editing=null;form.reset();prepEl('pp-form-title').textContent='Add an opportunity';prepEl('pp-cancel').hidden=true;
  }
  function display(){
    const now=new Date(),today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
    const list=rows.filter(r=>!filter.selectedIndex||r.channel===filter.value).sort((a,b)=>a.date.localeCompare(b.date));
    prepEl('pp-funnel').innerHTML=prepTable({columns:['Stage','Campus','Off campus'],values:prepJobEvents(rows)});
    prepEl('pp-summary').innerHTML=PREP_STAGES.map(stage=>`<small>${stage} · ${list.filter(r=>r.stage===stage).length}</small>`).join('');
    prepEl('pp-records').innerHTML=list.map(r=>`<article class="pp-task">
      <h3>${esc(r.role)} · ${esc(r.company)}</h3><small>${esc(r.channel)} · ${esc(r.stage)}</small>
      ${r.deadline&&r.stage==='Researching'?prepText((r.deadline<today?'Deadline passed · ':r.deadline===today?'Apply today if eligible · ':'Deadline · ')+r.deadline):''}
      <p>${r.date<=today && r.stage!=='Closed'?'<strong>Due · </strong>':''}${esc(r.date)} · ${esc(r.action)}</p>
      ${prepJobPath(r)}
      <div class="pp-actions">${/^https?:\/\//.test(r.url)?prepExternal(r.url,'Job link'):''}<button class="pp-btn" data-edit="${r.id}">Edit</button><button class="pp-btn" data-remove="${r.id}">Remove</button></div></article>`).join('')||'<p>No opportunities here yet. Add an eligible role with the next action you want to take.</p>';
    page.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{
      editing=Number(b.dataset.edit);
      const r=rows.find(x=>x.id===editing);
      form.reset();
      for(const item of form.elements)if(item.name&&Object.hasOwn(r,item.name))item.value=r[item.name];
      prepEl('pp-form-title').textContent='Edit opportunity';prepEl('pp-cancel').hidden=false;form.elements.namedItem('company').focus();
    });
    page.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
      const index=rows.findIndex(r=>r.id===Number(b.dataset.remove));
      if(index<0||!confirm('Remove the local record for '+rows[index].company+'?'))return;
      const updated=rows.filter((_,i)=>i!==index);
      if(prepSet('jobs',updated)){rows.splice(index,1);clear();display();prepEl('pp-job-status').textContent='Removed.'}
    });
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const r=prepJobRecord(rows.find(row=>row.id===editing),Object.fromEntries(new FormData(form)));
    const updated=editing?rows.map(x=>x.id===editing?r:x):[...rows,r];
    if(prepSet('jobs',updated)){
      rows.splice(0,rows.length,...updated);filter.selectedIndex=0;clear();display();prepEl('pp-job-status').textContent='Saved on this device.';
    }
  };
  prepEl('pp-cancel').onclick=clear;
  prepEl('pp-backup').onclick=()=>prepDownload('applications.json',JSON.stringify(rows,null,2),'application/json');
  filter.onchange=display;display();
}

function prepMockHistory(id,s){
  const history=prepGet('archive:'+id,[]);
  const all=s?.done?[s,...history]:history;
  if(!all.length)return '';
  const m=PREP_MOCKS[id],questions=m.questions;
  const summaries=all.map((a,i)=>{
    const name=id+'-'+a.start;
    const elapsed=prepClock(a.finished,a.start);
    const score=questions?prepCampusScore(a.answers,questions)+'/'+questions.length+' correct':
      Array.from({length:4},(_,j)=>prepGet(name+j,false)).filter(Boolean).length+'/4 self-checks';
    const date=new Date(a.start).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
    const header=`Attempt ${all.length-i} · ${date} · ${elapsed} · ${score}`;
    const detail=questions?questions.map(([q,options,right,why],j)=>{
      const chosen=a.answers[j];
      return `<div><strong>${esc((m.skills||CAMPUS_SKILLS)[j])} · ${chosen===right?'Correct':chosen===undefined?'Skipped':'Review'}</strong>
      ${prepText(q)}${prepText('Your answer · '+(options[chosen]??'Skipped'))}
      ${chosen===right?'':prepText('Answer · '+options[right])+prepText(why)}</div>`;
    }).join(''):m.java?m.java.map(d=>'<h3>'+esc(d.title)+'</h3>'+prepCode(prepGet('code:'+name+'-'+d.id,'')||'No draft saved')).join(''):prepText(prepGet('answer:'+name,'')||'No draft saved');
    return prepDetail(header,detail+(a.reflection?'<h3>Mistake log at retake</h3>'+prepText(a.reflection):''));
  });
  return prepBox('Attempt history',prepText('Attempts are newest first. Repeating a set helps retention. Use an unseen set to judge your current level.')+summaries.join(''));
}
function prepSaveAttempt(id,s){
  const key='archive:'+id;
  const entry={...s,reflection:read(prepNote('mock/'+id),'')};
  return prepSet(key,[entry,...prepGet(key,[]).filter(x=>x.start!==s.start)]);
}
function prepDebrief(id,s){
  const m=PREP_MOCKS[id];
  if(id==='baseline')return diagnosticReview(s.answers);
  if(m.links)return prepBox('Review the underlying ideas',prepRows(m.links.map(prepItem)));
  if(m.questions){
    const missed=CAMPUS_SKILLS.filter((_,i)=>m.questions[i][2]!==s.answers[i]);
    return prepBox('What to work on',prepText(missed.length?'Review these topics before trying another set. '+missed.join(' · '):'All eight answers were correct. Explain the reasoning for a percentage and probability problem before trying a different set.')+prepLink('interviews/'+(id==='campus'?'campus2':'campus'),'Other campus set'));
  }
  const topics={oa1:['java/pair','java/bound'],oa2:['java/window','java/build'],live:['java/window','java/prefix'],design:['cs/scale','cs/lease']};
  return prepBox('Review the underlying ideas',prepRows(topics[id].map(prepItem)));
}

function prepJobRecord(previous,fields,now=Date.now()){
  const history=previous?.history?.slice()||[];
  if(previous && !history.length)history.push({stage:previous.stage,at:null});
  if(history.at(-1)?.stage!==fields.stage)history.push({stage:fields.stage,at:now});
  return {id:previous?.id??now,...fields,history};
}
function prepJobPath(job){
  const path=job.history||[{stage:job.stage,at:null}];
  const example=PREP_STORIES.find(d=>d.id===job.story);
  return prepDetail('Application details',[
    job.eligibility?prepText('Eligibility · '+job.eligibility):'',
    job.deadline?prepText('Application closes · '+job.deadline):'',
    job.fit?prepText('Evidence and gaps · '+job.fit):'',
    example?prepLink('story/'+example.id,'Practice · '+example.title):'',
    Object.hasOwn(PORTFOLIO,job.story)?prepLink('portfolio/'+job.story,'Practice · '+PORTFOLIO[job.story].name):'',
    '<h3>Recorded stages</h3>',
    prepTable({columns:['Stage','Recorded'],values:path.map(x=>[x.stage,x.at?new Date(x.at).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'Date unknown'])})
  ].join(''));
}
function prepJobEvents(rows){
  return PREP_STAGES.slice(1,-1).map(stage=>[stage,...['Campus','Off campus'].map(channel=>rows.filter(r=>r.channel===channel&&(r.history||[{stage:r.stage}]).some(x=>x.stage===stage)).length)]);
}
