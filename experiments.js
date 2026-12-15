// Small, deterministic experiments. Values in the traces are calculated from the chosen input.
const STUDY_MODELS={
'aws/fundamentals':{
  title:'Size the evening shift',lesson:2,
  setup:'Eight workers each process one upload at a time. Keep all eight running for the selected hours each day. Outside the shift you stop them all. Count compute time only.',
  input:'Hours per day',options:[2,4,8,12,24],ask:'How many worker-hours do you use in a week?',
  run:h=>[56*h,[['Workers',8],['Daily hours',8*h],['Seven days',8*h*7]],
    'During each hour eight workers run in parallel. A full week of continuous use would be 1,344 worker-hours. Your schedule saves '+(1344-56*h)+' worker-hours. Retained storage is a separate cost.']
},
'aws/solutions-architect':{
  title:'Lose one zone',lesson:1,
  setup:'Both zones have the same number of healthy replicas. A replica sustains 50 requests per second in this model. Traffic stays at 120 requests per second when one zone fails. Ignore autoscaling.',
  input:'Replicas per zone',options:[1,2,3,4],ask:'How many requests per second exceed the surviving capacity?',
  run:n=>[Math.max(120-50*n,0),[['Before failure',n*100+' /s'],['One zone left',n*50+' /s'],['Demand','120 /s']],
    n<3?'Only '+n+' replicas remain. The excess will queue or fail depending on the system. Try three replicas in each zone.':'The remaining zone can serve the modeled demand with '+(50*n-120)+' requests per second of spare capacity. Check database and session availability separately.']
},
'dsa/fundamentals':{
  title:'Count pairs without counting twice',lesson:1,
  setup:'One inner loop starts immediately after the outer index. It visits every unordered pair once. The first element pairs with all later ones, then the remaining choices decrease by one.',
  input:'Array length',options:[4,0,1,5,8],ask:'How many times does the body of the inner loop execute?',
  run:n=>[n*Math.max(0,n-1)/2,[['Elements',n],['Visits per index',Array.from({length:n},(_,i)=>n-1-i).join(' + ')||'None'],['Total visits',n*Math.max(0,n-1)/2]],
    'Choose a first and a different second position, then divide by two because order does not matter. The exact count grows quadratically even though the inner loop shrinks.']
},
'dsa/patterns':{
  title:'Count matching intervals',lesson:1,
  setup:'Use the array [2, −2, 2, 0]. A subarray is a nonempty section of consecutive elements. Try a total of zero before changing the target.',
  input:'Target sum',options:[0,2,-2,4],ask:'How many subarrays sum to this target?',
  run:k=>{
    let total=0,count=0;const freq=new Map([[0,1]]),steps=[],prefix=[0];
    for(const x of [2,-2,2,0]){
      total+=x;prefix.push(total);
      const found=freq.get(total-k)||0;
      steps.push(found);count+=found;
      freq.set(total,(freq.get(total)||0)+1);
    }
    return [count,[['Prefixes',prefix.join(', ')],['Matches by end',steps.join(' + ')],['Total matches',count]],
      'Look up the current prefix minus '+k+' before adding the current prefix. The empty prefix permits matches starting at index zero. A frequency map counts repeated prefixes separately.'];
  }
},
'dsa/advanced':{
  title:'Can one book be bought twice?',lesson:2,
  setup:'Book A costs ₹3 and gives 5 points. Book B costs ₹4 and gives 8 points. Buy each book at most once. Spending less than the whole budget is allowed.',
  input:'Budget in rupees',options:[6,2,3,4,7,10],ask:'What is the highest possible score?',
  run:b=>{
    const best=new Array(b+1).fill(0),rows=[];
    for(const [cost,gain] of [[3,5],[4,8]]){
      for(let i=b;i>=cost;i--)best[i]=Math.max(best[i],best[i-cost]+gain);
      rows.push(best.join(' '));
    }
    return [best[b],[['After A',rows[0]],['After B',rows[1]],['Best score',best[b]]],
      'Each row starts at budget zero and ends at ₹'+b+'. Updating from high to low reads the previous row for smaller budgets. At ₹6 a forward scan would allow two copies of A.'];
  }
},
'system-design/fundamentals':{
  title:'What happened to p95?',lesson:2,
  setup:'You have 20 successful requests. The fast ones take 40 ms and the slow ones take 900 ms. Use the nearest-rank definition of p95.',
  input:'Number of slow requests',options:[1,0,2,4,11],ask:'What is the p95 latency in milliseconds?',
  run:n=>{
    const xs=Array(20-n).fill(40).concat(Array(n).fill(900));
    return [xs[18],[['Fast requests',20-n],['Slow requests',n],['Rank 19',xs[18]+' ms']],
      'The reported mean is '+((20-n)*40+900*n)/20+' ms. The nineteenth observation determines p95. Compare one slow response with two to see why a small sample makes this estimate jump.'];
  }
},
'system-design/lld':{
  title:'Test a meeting-room boundary',lesson:1,
  setup:'One room has existing bookings [9,11), [12,14) and [14,16). The ending hour is free for another booking. A new booking lasts two hours.',
  input:'Starting hour',options:[11,7,10,12,13,16],ask:'How many existing reservations conflict with the new one?',
  run:s=>{
    const intervals=[[9,11],[12,14],[14,16]],hit=([a,b])=>s<b&&a<s+2;
    const count=intervals.filter(hit).length;
    return [count,intervals.map(x=>['['+x.join(',')+')',hit(x)?'Conflict':'Clear']),
      'The new interval is ['+s+','+(s+2)+'). Both starts must precede the opposite end for a conflict. Shared endpoints are allowed. '+(count?'Reject this booking.':'It fits the current schedule.')];
  }
},
'system-design/hld':{
  title:'Count attempts during an outage',lesson:2,
  setup:'One request goes through three layers. Every attempt fails at the last dependency. Each layer retries independently up to the selected number of total attempts, including the first. Assume enough time for every attempt.',
  input:'Total attempts per layer',options:[2,1,3,4,5],ask:'How many calls reach the last dependency?',
  run:n=>[n**3,[['First layer',n],['Second layer',n*n],['Last layer',n**3]],
    'Each attempt triggers another complete set of attempts. With one retry owner the last dependency would receive '+n+' calls. A shared deadline can reduce the actual count.']
},


'backend/go':{
  title:'Trace a shared slice',lesson:1,
  setup:'Start with ids = [7, 9, 12]. Set view = ids[:2]. Optionally copy view to a separate array before assigning view[1] = 0. Predict the second number in ids.',
  input:'Before the write',options:['Keep shared view','Copy into new array'],ask:'What value is in ids[1] after the write?',
  run:choice=>{
    const ids=[7,9,12],copy=choice==='Copy into new array',view=copy?ids.slice(0,2):ids;
    view[1]=0;
    return [ids[1],[['Initial ids','7, 9, 12'],['View after write',view.slice(0,2).join(', ')],['Original ids',ids.join(', ')]],
      copy?'The independent array contains the zero. The original value is still 9.':'Both views reach the same second element. Changing that element also changes what ids reads.'];
  }
},
'backend/java':{
  title:'Trace final map entries',lesson:1,
  setup:'Process three (student, opening, stage) updates in order. First (7, 10, sent), then (7, 12, sent), then (7, 10, screen). Each put replaces the previous value under the same key.',
  input:'Map key',options:['Student only','Student and opening','Opening only'],ask:'How many entries still have stage sent?',
  run:choice=>{
    const m=new Map(),trace=[];
    for(const [user,role,stage] of [[7,10,'sent'],[7,12,'sent'],[7,10,'screen']]){
      const key=choice==='Student only'?user:choice==='Opening only'?role:user+'/'+role;
      m.set(key,stage);trace.push(['After put '+(trace.length+1),[...m.values()].join(', ')]);
    }
    return [[...m.values()].filter(x=>x==='sent').length,trace,
      choice==='Opening only'?'This sample has just one student. A second student applying to opening 10 would overwrite the first. Add that counterexample to your tests.':'Student 7 has two different applications. Only the pair identifies one application across students and openings.'];
  }
},
'backend/databases':{
  title:'Replay a double submission',lesson:1,
  setup:'An empty table enforces UNIQUE(student_id, opening_id). Requests for (7, 10) arrive repeatedly. Every transaction uses ON CONFLICT DO NOTHING RETURNING id and writes one event only if an ID came back. All transactions commit.',
  input:'Identical requests',options:[2,1,4,10],ask:'How many requests get an empty RETURNING result?',
  run:n=>[n-1,[['Requests',n],['New rows',1],['Events written',1]],
    'The first successful insert claims the pair. The other '+(n-1)+' attempts find the conflict. They do not emit an inserted row, so there is no second event. A separate read can retrieve the existing ID.']
},
'backend/apis':{
  title:'Page through a changing list',lesson:1,
  setup:'Page one returned [50, 49] from [50, 49, 48, 47, 46]. While you read it, new records arrive at the front. Page two uses OFFSET 2 LIMIT 2. Compare the result with continuing below ID 49.',
  input:'New records',options:[1,0,2,3],ask:'What is the first ID returned by the offset query?',
  run:n=>{
    const values=Array.from({length:n+5},(_,i)=>50+n-i),offset=values.slice(2,4),cursor=values.filter(x=>x<49).slice(0,2);
    return [offset[0],[['Current head',values.slice(0,4).join(', ')],['Offset',offset.join(', ')],['Cursor',cursor.join(', ')]],
      'The offset starts at the current third row. The cursor continues below the last ID the user has already seen. These predictions assume unique increasing IDs and no deletions.'];
  }
},
'frontend/web':{
  title:'Fit a role card on a phone',lesson:2,
  setup:'In this live layout, the text block has a 210 px flex basis and the button occupies 100 px. There is a 12 px gap. The container wraps. Its content width excludes padding and borders.',
  input:'Available pixels',options:[320,280,322,360],ask:'How many rows will the two items occupy?',
  run:w=>[w<322?2:1,[['Text basis','210 px'],['Button and gap','112 px'],['Available',w+' px']],
    'At 322 px both items fit. A smaller width moves the button to a second line. This example fixes the button width for the experiment. Real labels also need testing at larger font sizes.'],
  sample:w=>`<div class="fit-example" style="width:${w}px"><span>Application title</span><strong>Apply</strong></div>`
},
'frontend/javascript':{
  title:'Finish two searches out of order',lesson:2,
  setup:'Request 1 starts at 0 ms and takes 300 ms. Request 2 starts at 100 ms. A naive UI always paints the most recent response to arrive. Both requests succeed.',
  input:'Request 2 duration in ms',options:[50,150,250,400],ask:'Which request number is displayed last by the naive UI?',
  run:n=>[n+100<300?1:2,[['Request 1 ends','300 ms'],['Request 2 ends',(100+n)+' ms'],['With ID check','Request 2']],
    'Request 2 is the latest intent, regardless of arrival time. Compare the request ID with the current one before changing results, error or loading state.']
},
'frontend/typescript':{
  title:'Check an unknown API response',lesson:2,
  setup:'The input has four rows. Their ID and title fields are (1, "Go"), (2, 42), (0, "Java") and (3.5, "React"). Every rule requires a string title. Change the ID rule.',
  input:'ID requirement',options:['Any number','Integer','Positive integer'],ask:'How many individual rows pass both checks?',
  run:rule=>{
    const xs=[[1,'Go'],[2,42],[0,'Java'],[3.5,'React']];
    const strings=xs.filter(([,s])=>typeof s==='string');
    const valid=strings.filter(([n])=>rule==='Any number'?typeof n==='number':Number.isInteger(n)&&(rule==='Integer'||n>0));
    return [valid.length,[['Rows',4],['String titles',strings.length],['Passing IDs',valid.map(x=>x[0]).join(', ')]],
      'A numeric ID can still be fractional or zero. A parser using every rejects this complete batch because row two has a numeric title. A parser that filters invalid rows needs an explicit policy for reporting omissions.'];
  }
},
'frontend/react':{
  title:'Follow a draft through a reorder',lesson:2,
  setup:'Three components show roles 11, 22 and 33. The user types a local draft under role 22. Now the order changes to 22, 33, 11. All three rows stay mounted.',
  input:'React key',options:['Array index','Role ID'],ask:'Which role ID displays the original draft after reordering?',
  run:key=>{
    const before=[11,22,33],after=[22,33,11],identity=(id,i)=>key==='Array index'?i:id;
    const saved=identity(22,before.indexOf(22)),actual=after.find((id,i)=>identity(id,i)===saved);
    return [actual,[['Before',before.join(', ')],['Key with draft',saved],['After',after.join(', ')]],
      'The draft belongs to the component identified by key '+saved+'. '+(actual===22?'A stable key keeps it on role 22.':'Position 1 now shows role 33. Stable IDs prevent this transfer.')];
  }
},

'devops/linux':{
  title:'Read a three-stage pipeline',lesson:1,
  setup:'Three Bash commands form a pipeline. From left to right the exit statuses are 3, 7 and 0. The last command writes a log successfully. No signal or negation changes the status.',
  input:'Shell setting',options:['pipefail off','pipefail on'],ask:'What exit status does the whole pipeline return?',
  run:mode=>[mode==='pipefail on'?7:0,[['Producer','Exit 3'],['Transform','Exit 7'],['Log writer','Exit 0']],
    'Ordinarily Bash returns the last command’s status. With pipefail it returns the rightmost nonzero status, or zero when all commands succeed.']
},
'devops/docker':{
  title:'Replace an application container',lesson:1,
  setup:'A container writes two PDFs into /uploads and three thumbnails into /tmp. Start with an image containing none of those files. Only /uploads is mounted on a named volume.',
  input:'Operation',options:['Restart same instance','Replace and reuse volume','Replace with empty volume'],ask:'How many of the five files does the service see afterwards?',
  run:action=>{
    const docs=action==='Replace with empty volume'?0:2,thumbs=action==='Restart same instance'?3:0;
    return [docs+thumbs,[['Before',5],['PDFs visible',docs],['Thumbnails visible',thumbs]],
      'Restarting preserves the writable layer in this example. Replacing the container starts a new layer. A detached original volume can still hold the PDFs even when its replacement starts empty.'];
  }
},
'devops/kubernetes':{
  title:'Predict which Pods get traffic',lesson:1,
  setup:'A Service selects app=roles. Pods A and B have that label. Pod C has app=jobs and is ready. All are in one namespace. Only ready, matching Pods receive normal traffic.',
  input:'Readiness of A and B',options:['A only','B only','Both','Neither'],ask:'How many Pods can receive traffic from this Service?',
  run:value=>{
    const flags=['A','B'].map(id=>value==='Both'||value===id+' only');
    return [flags.filter(Boolean).length,[['Pod A',flags[0]?'Eligible':'Unready'],['Pod B',flags[1]?'Eligible':'Unready'],['Pod C','Wrong label']],
      'Readiness and the selector must both hold. C stays outside the endpoints even when the two matching replicas are unavailable. No cluster is required to reason from these facts.'];
  }
},
'devops/cicd':{
  title:'Trace a failed build',lesson:2,
  setup:'Four sequential jobs verify, package, deploy and smoke-test a service. Each requires all preceding jobs to succeed. No job retries, no rollback job runs and no job has an always condition.',
  input:'First failing job',options:['Verify','Package','Deploy','Smoke test','None'],ask:'How many jobs start, including the failing one?',
  run:failed=>{
    const jobs=['Verify','Package','Deploy','Smoke test'],i=jobs.indexOf(failed),started=i===-1?4:i+1;
    return [started,[['Succeeded',i===-1?4:i],['Failed',i===-1?0:1],['Skipped',4-started]],
      failed==='Smoke test'?'A release has already occurred. Stopping the pipeline does not restore a previous release. Investigate health and apply the recovery plan.':'Jobs downstream from a failure remain skipped. Include the failed job itself in the cost of the run.'];
  }
},
'devops/terraform':{
  title:'Plan an address change',lesson:2,
  setup:'Exactly one existing resource moves to a different address. Assume the provider supports moving it and its other arguments stay unchanged unless the scenario explicitly says replacement is needed. Count creates and destroys as separate actions.',
  input:'Plan scenario',options:['Missing moved block','Move recorded','Move plus forced replacement'],ask:'How many create and destroy actions appear in total?',
  run:mode=>{
    const replace=mode!=='Move recorded';
    return [replace?2:0,[['Address linked',mode==='Missing moved block'?'No':'Yes'],['Create',Number(replace)],['Destroy',Number(replace)]],
      mode==='Missing moved block'?'The old address disappears and the new one appears without a link. Verify that it represents the same object before proposing a move.':replace?'The object was matched correctly, but a separate argument forces replacement. Confirm the plan and data impact.':'The recorded move preserves identity. With no other changes a move alone needs no new object.'];
  }
}
};
function modelDetails(key,idx){
  const m=STUDY_MODELS[key],i=Number.isInteger(idx)&&idx>=0&&idx<m.options.length?idx:0;
  const [answer,steps,why]=m.run(m.options[i]);
  return {answer,steps,why,i};
}
function modelWidget(key){
  const m=STUDY_MODELS[key];
  return `<section class="pp-task experiment"><div><p class="eyebrow">Interactive experiment</p><h3>${esc(m.title)}</h3></div>
  ${prepText(m.setup)}
  <form id="model-test" class="pp-flow">
    <div class="model-fields"><label>${esc(m.input)}<select id="model-input">${m.options.map((v,i)=>`<option value="${i}">${esc(v)}</option>`).join('')}</select></label>
    <label>${esc(m.ask)}<input id="model-guess" type="number" required step="1" min="0" inputmode="numeric" placeholder="Your prediction"></label></div>
    <div class="pp-actions"><button type="submit" class="pp-btn pp-main">Test prediction</button><small id="model-progress"></small></div>
    <div id="model-out" role="status" aria-live="polite"></div>
  </form></section>`;
}
function modelTrace(m,data,guess){
  const {answer,steps,why,i}=data;
  return `<div class="pp-flow"><strong>${guess===answer?'Correct.':'You predicted '+esc(guess)+'.'} The result is ${answer}.</strong>
    <ol class="model-steps">${steps.map(([label,value])=>`<li><small>${esc(label)}</small><strong>${esc(value)}</strong></li>`).join('')}</ol>
    ${m.sample?`<div class="fit-scroll" tabindex="0" aria-label="Layout at the selected width">${m.sample(m.options[i])}</div>`:''}
    ${prepText(why)}<small>Change the input and explain what you expect to change before testing again.</small></div>`;
}
function wireModel(key){
  const form=prepEl('model-test');
  if(!form)return;
  const m=STUDY_MODELS[key],select=prepEl('model-input'),guess=prepEl('model-guess'),out=prepEl('model-out');
  const storage='experiment:'+key,state=prepGet(storage,{latest:0,correct:[]});
  select.value=String(modelDetails(key,state.latest).i);
  function count(){prepEl('model-progress').textContent=state.correct.length+' / '+m.options.length+' settings solved'}
  select.onchange=()=>{guess.value='';out.innerHTML=''};
  guess.oninput=()=>{out.innerHTML=''};
  form.onsubmit=e=>{
    e.preventDefault();
    const data=modelDetails(key,Number(select.value)),value=guess.valueAsNumber;
    if(!Number.isInteger(value)||value<0)return;
    out.innerHTML=modelTrace(m,data,value);
    state.latest=data.i;
    if(data.answer===value&&!state.correct.includes(data.i))state.correct.push(data.i);
    prepSet(storage,state);
    count();
  };
  count();
}
