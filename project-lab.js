// A deterministic teaching model. It makes no requests to a live service.
function prepQueueSteps(fence,dedupe){
  return [
    ['A claims job 91','A · generation 6','Running',0,0,'The database grants A a time-limited claim. The logical delivery key stays tenant-2/event-91 throughout the exercise.'],
    ['The receiver acts','A · generation 6','Running',1,1,'The receiver commits the action, but A never gets the reply. A pauses before it can record a result or renew its lease.'],
    ['The lease expires','B · generation 7','Running',1,1,'B sees an expired lease and reclaims the row. The token changes, but the event key stays the same. Predict what happens if B sends again.'],
    ['B delivers and finishes','B · generation 7','Done',2,dedupe?1:2,dedupe?'The receiver recognizes the same event key. It returns the recorded result without repeating the effect. B marks the row done.':'The receiver treats every request as new. One logical event has now produced two effects even though the queue row looks healthy.'],
    ['A wakes with a timeout','Last claim · 7',fence?'Done':'Failed',2,dedupe?1:2,fence?'A tries to record failure under generation 6. The database row carries 7, so the conditional update affects zero rows. B’s result stands.':'A updates the row by job ID only. The late failure overwrites B’s success. A stable receiver key alone cannot protect the queue row.']
  ];
}
function prepLatency(raw,seconds){
  const values=raw.trim().split(/[,\s]+/);
  if(!raw.trim()||values.some(x=>!x || !Number.isFinite(Number(x)) || Number(x)<0)||!Number.isFinite(seconds)||seconds<=0)throw Error('Enter nonnegative durations in milliseconds and a positive elapsed time in seconds.');
  const sorted=values.map(Number).sort((a,b)=>a-b);
  const percentile=p=>sorted[Math.ceil(sorted.length*p)-1];
  return {count:sorted.length,p50:percentile(.5),p95:percentile(.95),throughput:sorted.length/seconds};
}
function prepLab(){
  const page=prepEl('prep-page');
  page.innerHTML=`<a class="pp-link" href="#placements">Semester plan</a>`+
    prepTitle('Aevor · Project lab','One webhook, two workers','What if the receiver accepts a delivery and the sender never hears back? Change one protection at a time and predict which facts will change.')+
    `<div class="pp-grid"><div class="pp-flow">
      ${prepBox('Replay a lost response',`<div class="pp-actions">
        <label class="pp-check"><input type="checkbox" checked id="pp-fence">Reject stale worker writes</label>
        <label class="pp-check"><input type="checkbox" checked id="pp-dedupe">Deduplicate at receiver</label></div>
        <div id="pp-timeline" class="pp-flow" aria-live="polite"></div>
        <div class="pp-actions"><button id="pp-rewind" class="pp-btn">Back</button><button id="pp-step" class="pp-btn pp-main">Next event</button><button class="pp-btn" id="pp-restart">Reset</button></div>
        <small>This is a simplified simulation. No request is sent to the Aevor platform.</small>`)}
      ${prepBox('Turn the model into evidence',`<ol>
        <li>Choose a commit and a disposable local Postgres database. Set up a fake HTTP receiver with an append-only request log and a separate count of committed effects. Use synthetic payloads.</li>
        <li>Keep the event key stable across attempts. Record the key at the receiver in the same transaction as its simulated effect. Drop the first response after commit.</li>
        <li>Freeze A and its heartbeat, let the claim expire and have B claim the event. Complete B, then release A. Assert that the stale write affected zero rows. Count calls and committed effects independently.</li>
        <li>Repeat the test without each protection in your local fake. Record any divergence from the model. Explain which guarantee depends on the receiver.</li></ol>
        ${prepExternal('https://github.com/Aevor/platform/pull/121','Review the original queue change')}
        ${prepLink('story/queue','Rehearse the interview answer')}`)}
      </div><div class="pp-flow">
      ${prepBox('Measure a run',`<p>For a single measured run, enter one end-to-end duration per successful job. Exclude warm-up. Count failures separately in the log.</p>
      <form class="pp-flow" id="pp-bench"><label>Successful job durations (ms)<textarea id="pp-samples" required placeholder="Comma or space separated"></textarea></label><label>Wall time (seconds)<input type="number" step="any" required min="0" id="pp-seconds"></label>
      <div class="pp-actions"><button class="pp-btn pp-main">Calculate</button><button type="button" class="pp-btn" id="pp-demo">Try sample data</button></div>
      <div role="status" id="pp-metrics"></div></form>
      <small>Nearest-rank percentiles. Throughput counts successful completions per second. Demo values are fictional and cannot support a résumé claim.</small>`)}
      ${prepDetail('Save a measured run',`<form id="pp-run-form" class="pp-flow">
      <label>Run name<input name="name" maxlength="90" required placeholder="Commit and workload"></label>
      <label>Workers<input name="workers" type="number" min="1" required></label>
      <label>Failed jobs<input name="errors" type="number" min="0" required></label>
      <label>Extra receiver effects<input name="duplicates" type="number" min="0" required></label>
      <button class="pp-btn pp-main">Save run summary</button><p role="status" id="run-status"></p></form>`)}
      ${prepBox('Experiment log',notesEditor({id:'lab-log',label:'Your evidence',placeholder:'Commit and command, hardware, payload, workers, successful and failed jobs, p50, p95, duplicates, limitations…'}))}
      </div></div>
      ${prepBox('Compare your runs','<div class="pp-flow" id="run-archive"></div>')}
      ${prepBox('Your five-minute project walkthrough',prepText('Start with the failure and its impact. Draw the state changes. Reproduce the failure, show the smallest fix and compare runs at one, four and eight workers. Report the workload and error count alongside latency. Close by naming a case you cannot guarantee and how you would detect it.'))}`;
  let step=0;
  function display(){
    const states=prepQueueSteps(prepEl('pp-fence').checked,prepEl('pp-dedupe').checked);
    const [action,claim,state,calls,effects,why]=states[step];
    prepEl('pp-timeline').innerHTML=`<div class="pp-feedback"><small>Event ${step+1} of ${states.length}</small><h3>${action}</h3><p>${why}</p></div>
    ${prepTable({columns:['Claim','Job state','HTTP calls','Effects'],values:[[claim,state,calls,effects]]})}
    ${step===4?prepText('Keep this final state open. Toggle each protection separately. Can the job say Done while the receiver performed two actions?'):''}`;
    prepEl('pp-rewind').disabled=!step;
    prepEl('pp-step').disabled=step===4;
  }
  prepEl('pp-fence').onchange=prepEl('pp-dedupe').onchange=display;
  prepEl('pp-step').onclick=()=>{step++;display()};
  prepEl('pp-rewind').onclick=()=>{step--;display()};
  prepEl('pp-restart').onclick=()=>{step=0;display()};
  display();
  function calculate(demo){
    const out=prepEl('pp-metrics');
    try{
      const r=prepLatency(prepEl('pp-samples').value,Number(prepEl('pp-seconds').value));
      out.innerHTML=`<div class="pp-feedback"><strong>${demo?'Sample · ':''}${r.count} jobs · ${r.throughput.toFixed(2)} per second</strong><p>p50 ${r.p50} ms · p95 ${r.p95} ms</p>${r.count<20?'<p>With fewer than 20 jobs, nearest-rank p95 is the maximum. Use a larger sample for comparisons.</p>':''}</div>`;
    }catch(e){out.textContent=e.message}
  }
  prepEl('pp-bench').onsubmit=e=>{e.preventDefault();calculate(prepEl('pp-samples').value.trim()===DEMO_VALUES)};
  prepEl('pp-bench').oninput=()=>{prepEl('pp-metrics').textContent=''};
  prepEl('pp-demo').onclick=()=>{
    if(prepEl('pp-samples').value.trim()&&prepEl('pp-samples').value.trim()!==DEMO_VALUES&&!confirm('Replace the durations in the editor with sample data?'))return;
    prepEl('pp-samples').value=DEMO_VALUES;
    prepEl('pp-seconds').value='2';calculate(true);
  };
  prepRunArchive();
  wireNotes(prepNote('project'),'lab-log');
}
function prepAWSProgress(){
  const topics=allTopics(),count=topics.filter(({topic})=>passed(topic.id)).length;
  const exams=[CLF_CURRICULUM.weeks.find(w=>w.timedMinutes),CLF_MOCK_B];
  const state=exams.map((w,i)=>{
    const r=studyRecord(checkpointId(w));
    return 'Mock '+(i?'B':'A')+' · '+(r?r.last+'% latest':'no score yet');
  }).join('  /  ');
  return prepDetail('AWS check-in · '+count+' of '+topics.length+' topic quizzes passed',`<p>${esc(state)}</p><p>This browser counts the latest topic quiz at 80% or higher as passed. The two timed exams report raw practice percentages. Explain one missed choice from memory before you retake a form.</p><div class="pp-actions"><a class="pp-btn" href="#aws/cloud-practitioner/exams">Timed mocks</a><a class="pp-btn" href="#aws/cloud-practitioner/coverage">Objective map</a><a class="pp-btn" href="${notebookHref()}">My AWS notes</a></div>`);
}

function prepRunArchive(){
  let runs=prepGet('runs',[]);
  const target=prepEl('run-archive');
  function renderRuns(){
    target.innerHTML=runs.length?prepTable({columns:['Run','Workers','Jobs/s','p50 ms','p95 ms','Failed','Extra effects','Successes'],values:runs.map(r=>[r.name,r.workers,r.throughput.toFixed(2),r.p50,r.p95,r.errors,r.duplicates,r.count])})+
      `<p>Compare runs with the same payload, environment and receiver behavior. A faster response can hide a higher error rate. Keep your raw data separately so you can reproduce the result.</p><div class="pp-actions"><button class="pp-btn" id="run-export">Download run summaries</button><button class="pp-btn" id="run-undo">Remove latest summary</button></div>`:prepText('Calculate a measured run and save its summary here to compare worker counts. Use your own observations for project claims.');
    if(runs.length){
      prepEl('run-export').onclick=()=>prepDownload('queue-runs.json',JSON.stringify(runs,null,2),'application/json');
      prepEl('run-undo').onclick=()=>{if(confirm('Remove the latest local run summary?')&&prepSet('runs',runs.slice(0,-1))){runs=runs.slice(0,-1);renderRuns()}};
    }
  }
  renderRuns();
  const form=prepEl('pp-run-form');
  form.onsubmit=e=>{
    e.preventDefault();
    const fields=Object.fromEntries(new FormData(form));
    const samples=prepEl('pp-samples').value,seconds=Number(prepEl('pp-seconds').value);
    const out=prepEl('run-status');
    if(!fields.name.trim()){out.textContent='Give this run a name.';return}
    if(samples.trim()===DEMO_VALUES){out.textContent='Replace the example durations with your measurements first.';return}
    try{
      const r={name:fields.name.trim(),workers:Number(fields.workers),errors:Number(fields.errors),duplicates:Number(fields.duplicates),seconds,...prepLatency(samples,seconds),at:Date.now()};
      if(prepSet('runs',[...runs,r])){
        runs.push(r);renderRuns();out.textContent='Saved this summary on your device.';
        form.reset();prepEl('pp-samples').value='';prepEl('pp-seconds').value='';prepEl('pp-metrics').textContent='';
      }
    }catch(err){out.textContent=err.message}
  };
}
const DEMO_VALUES='8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 90 270';
