// Placement routes share the existing theme, study notes helpers and browser-local storage.
const PREP = '#placements';
const prepTabs = {plan:'My plan',guide:'2027 guide',java:'Java DSA',sql:'SQL lab',cs:'Engineering',screens:'Screens',interviews:'Interviews',jobs:'Applications',notes:'Review'};
const prepLists = {java:JAVA_DRILLS,sql:SQL_DRILLS,cs:ENGINEERING,story:PREP_STORIES};
const prepEntries = Object.entries(prepLists).flatMap(([group,list])=>list.map(item=>({...item,group,key:group+'/'+item.id})));
const prepItem = key=>prepEntries.find(d=>d.key===key);
const prepGet = (key,fallback)=>read('placement:'+key,fallback);
function prepSet(key,value){
  const ok=write('placement:'+key,value);
  const el=document.getElementById('prep-error');
  if(!ok && el) el.textContent='Browser storage is unavailable. Copy important work before leaving.';
  return ok;
}
const prepDone = key=>!!prepGet('done:'+key,null);
const prepDue = key=>{const r=prepGet('done:'+key,null);return r && r.next<=Date.now()};
const prepNote = key=>'placement:note:'+key;
const prepEl = id=>document.getElementById(id);
const prepLink = (key,label,primary=false)=>`<a class="pp-btn${primary?' pp-main':''}" href="${PREP}/${key}">${esc(label)}</a>`;
const prepDetail = (title,html,open=false)=>`<details class="pp-box"${open?' open':''}><summary>${esc(title)}</summary><div class="pp-flow">${html}</div></details>`;
const prepCode = code=>`<pre tabindex="0"><code>${esc(code)}</code></pre>`;
const prepText = s=>`<p>${esc(s)}</p>`;
const prepTitle = (caption,title,sub='')=>`<div class="pp-heading"><p class="eyebrow">${esc(caption)}</p><h1>${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>`;
const prepBox = (title,html)=>`<section class="pp-box pp-flow"><h2>${esc(title)}</h2>${html}</section>`;
const prepExternal = (url,title)=>`<a class="pp-link" rel="noopener noreferrer" target="_blank" href="${esc(url)}">${esc(title)} ↗</a>`;
function prepProgress(key,verdict,now=Date.now()){
  const old=prepGet('done:'+key,null);
  const stage=verdict==='again'?0:verdict==='recall'?Math.min((old?.stage||0)+1,3):0;
  return prepSet('done:'+key,verdict==='clear'?null:{stage,next:now+[1,3,7,14][stage]*86400000});
}
function prepCourse(key){
  if(key.startsWith('dsa/')) return 'java/'+key.slice(4);
  if(ENGINEERING.some(d=>d.course===key))return 'cs/'+key.replace('/','-');
  return null;
}
let prepCleanup=()=>{};
function showPrep(path){
  const [requested,id]=path;
  const group=Object.hasOwn(prepTabs,requested)||['story','project','independent','portfolio','drill'].includes(requested)?requested:'plan';
  const active=group==='portfolio'?'interviews':group==='drill'?'screens':group==='independent'?'guide':group==='project'?'plan':group==='story'?'interviews':group;
  const record=prepItem(group+'/'+id);
  const title=group==='project'?'Project lab':record?.title||prepTabs[active];
  document.title=title+' · Placements — learn.';
  content.innerHTML=`<div class="pp"><div class="pp-bar" role="navigation" aria-label="Placement preparation">${Object.entries(prepTabs).map(([key,label])=>`<a href="${PREP}${key==='plan'?'':'/'+key}"${key===active?' aria-current="page"':''}>${label}</a>`).join('')}</div><p role="alert" id="prep-error"></p><div id="prep-page" class="pp-flow"></div></div>`;
  if(group==='portfolio')return showPortfolio(id,path[2]);
  if(group==='screens'||group==='drill')return screenRoom(id,path[2],group==='drill');
  if(group==='guide')return placementGuide();
  if(group==='independent')return independentPractice(id);
  if(group==='project')return prepLab();
  if(record) return prepLesson(record);
  if(['java','sql','cs'].includes(group))return prepIndex(group,id);
  if(group==='interviews'||group==='story')return prepInterviews(id);
  if(group==='jobs')return prepJobs();
  if(group==='notes')return prepReview();
  prepPlan(id);
}
function prepRows(list){
  return `<div class="pp-rows">${list.map(d=>`<a href="${PREP}/${d.key}" class="pp-row"><span class="pp-icon">${icon(({java:'code',sql:'database',cs:'layers',story:'book'})[d.group])}</span><span><strong>${esc(d.title)}</strong><small>${esc(d.pattern||d.org)}${d.minutes?' · '+d.minutes+' min':''}</small></span><span class="pp-state">${prepDue(d.key)?'Review':prepDone(d.key)?'✓ Done':'Open'}</span></a>`).join('')}</div>`;
}
function prepTasks(w) {
  return [...w.java.map(id=>'java/'+id),'sql/'+w.sql,...w.cs.map(id=>'cs/'+id)];
}
function prepRepeat(w,d){return d.group==='java'&&w.n>11||d.group==='sql'&&w.n>10}
function prepWeekStatus(w){
  const keys=prepTasks(w);
  const done=keys.filter(k=>prepRepeat(w,prepItem(k))?prepGet('repeat:'+w.n+k,false):prepDone(k)).length+
    Number(!!prepGet(weeklyProject(w).flag,false))+Number(!!prepGet('career'+w.n,false));
  return {done,total:keys.length+2,complete:done===keys.length+2};
}
function prepPlan(id){
  const w=PREP_WEEKS.find(x=>x.n===Number(id))||PREP_WEEKS.find(x=>!prepWeekStatus(x).complete)||PREP_WEEKS.at(-1);
  prepSet('activeWeek',w.n);
  const tasks=prepTasks(w).map(prepItem);
  const repeated=d=>prepRepeat(w,d);
  const unfinished=d=>repeated(d)?!prepGet('repeat:'+w.n+d.key,false):!prepDone(d.key);
  const next=tasks.find(unfinished);
  const dueList=[...prepEntries,...studioDeck(),...portfolioDeck(),...screenDeck()].filter(d=>prepDue(d.key));
  const progress=prepWeekStatus(w);
  const title=next?next.title:progress.complete?'Week complete':'Finish your fieldwork';
  const project=weeklyProject(w),needsProject=!prepGet(project.flag,false);
  const href=next?next.key:progress.complete?(w.n===16?'notes':'plan/'+(w.n+1)):needsProject?project.route:'jobs';
  const label=next?(repeated(next)?'Practice again':next.group==='java'?'Start Java problem':next.group==='cs'?'Open lesson':'Open SQL lab'):progress.complete?(w.n===16?'Review notes':'Next week'):needsProject?'Practice '+project.name:'Open applications';
  prepEl('prep-page').innerHTML=`
    <div class="pp-heading pp-rowhead"><div><p class="eyebrow">Semester 6 · 2027 · Backend & platform engineering</p><h1>Placement prep</h1></div><a class="pp-link" href="#aws/cloud-practitioner">AWS course</a></div>
    <div class="pp-grid pp-lead">
      <section class="pp-hero pp-flow">
        <div class="pp-orbit" aria-hidden="true">${prepIllustration()}</div>
        <p class="eyebrow">Up next · Week ${String(w.n).padStart(2,'0')} of 16</p>
        <h2>${esc(title)}</h2><p>${next?.group==='java'?`Give yourself ${next.minutes} minutes. Try it unaided, test a tricky input and explain your time and space costs.`:next?.group==='sql'?'Write a query, then check the results against three datasets.':next?.group==='cs'?'Trace the example, answer the question and try the practical task.':'Keep a record of what you can show an interviewer.'}</p>
        <div class="pp-actions">${prepLink(href,label)}${dueList.length?prepLink('notes',dueList.length+' due for review'):''}</div>
      </section>
      <section class="pp-box pp-flow"><h2>Practice record</h2>
        ${[['java','Java problems'],['sql','SQL exercises'],['cs','Engineering lessons']].map(([g,l])=>{
          const ds=prepEntries.filter(d=>d.group===g),n=ds.filter(d=>prepDone(d.key)).length;
          return `<a class="pp-stat" href="${PREP}/${g}"><strong>${l}</strong><span>${n} / ${ds.length}</span><progress aria-label="${l}" max="${ds.length}" value="${n}"></progress></a>`;
        }).join('')}<small>Progress and notes stay in this browser.</small></section>
    </div>
    <section class="pp-box pp-flow">
      <div class="pp-rowhead"><h2>Semester plan</h2><span id="pp-count">${progress.done} of ${progress.total} tasks</span></div>
      <div class="pp-weeks">${PREP_WEEKS.map(x=>`<a title="${esc(x.title)}" aria-label="Week ${x.n}, ${esc(x.title)}${prepWeekStatus(x).complete?', complete':''}" href="${PREP}/plan/${x.n}" class="${prepWeekStatus(x).complete?'passed':''}" ${w.n===x.n?'aria-current="step"':''}>${String(x.n).padStart(2,'0')}</a>`).join('')}</div>
      <h3>Week ${w.n} · ${esc(w.title)}</h3>
      <div class="pp-grid pp-even"><div class="pp-flow">${prepRows(tasks)}
      ${tasks.filter(repeated).map(d=>prepTick('repeat:'+w.n+d.key,'I redid “'+d.title+'” without hints.')).join('')}</div>
      <div class="pp-flow">${projectWeekBox(w)}
      <div class="pp-task"><h3>Campus & off campus</h3>${prepTick('career'+w.n,w.career)}<div class="pp-actions">${prepLink('jobs','Track applications')}${weeklyScreen(w.n)}</div></div></div></div>
      <div class="pp-actions">${prepLink('screens','Screening practice')}${prepLink('independent/'+w.n,'Weekly problem pair',true)}${prepLink('guide','All courses & resources')}${w.n>1?prepLink('plan/'+(w.n-1),'Previous week'):''}${w.n<16?prepLink('plan/'+(w.n+1),'Next week'):''}</div>
    </section>
    ${portfolioCards()}
    ${prepAWSProgress()}
    ${prepDetail('How to use 10 hours a week',`<p>Adjust the pace around classes and actual placement dates. Start applying as soon as you meet a role’s requirements. The 16 weeks are a suggested sequence, with no calendar lock.</p>
    <ul><li><strong>4 hours of coding.</strong> Solve the guided pair, then try the two independent problems for the week. Write the invariant, run tests and redo misses after a delay. ${prepExternal('https://leetcode.com/problemset/','LeetCode problem set')}</li>
    <li><strong>2 hours of CS and SQL.</strong> Explain the worked example from memory and change one assumption. Run the query on all three datasets.</li>
    <li><strong>2 hours of engineering.</strong> Build one reproducible case study around your selected project. Use synthetic data and isolated test services. Keep a log of commands, environment, failures and measurements.</li>
    <li><strong>2 hours of interviews and applications.</strong> Swap a timed mock for a coding session when needed. Keep one channel for campus opportunities and another for direct applications.</li></ul>
    <p>On a heavy exam week, keep one cold problem, one application review and one recall session. Return to the unfinished tasks after exams.</p>`)}
    ${prepDetail('What counts as ready?',`<p>Use these practice goals to decide what to repeat. They are personal targets, independent of any employer cutoff.</p><ul><li>In three separate attempts on unfamiliar questions, solve two problems in 70 minutes, explain correctness and test edge cases.</li><li>Write a join, aggregate and window query without hints. Explain a lost update and a slow network request aloud.</li><li>Present a reproducible project, defend a failure case and name one limitation. Deliver two specific ownership stories in two minutes each.</li><li>Confirm eligibility and deadlines, tailor a one-page résumé and track where applications stall.</li></ul><p>Keep AWS on a separate review schedule. Try both unseen forms before reviewing answers and explain choices on missed objectives. ${prepExternal('https://amazon.jobs/content/en/how-we-hire/university-roles/sde','Amazon university SDE preparation')} · ${prepExternal('https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html','Microsoft technical interviews')}</p>`)}
    ${prepBox('Weekly log',notesEditor({id:'weekly',label:'Week '+w.n+' · What did you prove?',placeholder:'Link a test or measurement. What failed, what changed and what will you try next?'}))}
    `;
  prepEl('project-track').onchange=e=>{if(prepSet('project-choice',e.target.value))prepPlan(w.n)};
  wireNotes(prepNote('week/'+w.n),'weekly');
  prepWireTicks(()=>{const s=prepWeekStatus(w);prepEl('pp-count').textContent=s.done+' of '+s.total+' tasks';document.querySelector('.pp-weeks [aria-current]').classList.toggle('passed',s.complete);
    if(!next)prepPlan(w.n);});
}
function prepTick(key,label){
  return `<label class="pp-check"><input type="checkbox" data-prep-tick="${esc(key)}" ${prepGet(key,false)?'checked':''}><span>${esc(label)}</span></label>`;
}
function prepWireTicks(onChange){
  document.querySelectorAll('[data-prep-tick]').forEach(el=>el.onchange=()=>{
    if(!prepSet(el.dataset.prepTick,el.checked))el.checked=!el.checked;
    onChange?.();
  });
}
function prepIndex(group,id){
  const all=prepEntries.filter(d=>d.group===group);
  const list=id?all.filter(d=>d.level===id||d.course?.replace('/','-')===id):[];
  const current=list.length?list:all;
  const headings={java:'Java problem solving',sql:'SQL practice lab',cs:'Engineering interviews'};
  const descriptions={java:'Start with the idea, step through examples, code in Java and defend your choices. You can jump between stages at any time.',sql:'Write real SQLite queries against a small CI database. Each answer runs in your browser on three datasets.',cs:'Work through a failure, explain the underlying concept, then test your reasoning with a new scenario.'};
  const groups=group==='java'?[['fundamentals','Fundamentals'],['patterns','Patterns'],['advanced','Advanced']]:[];
  prepEl('prep-page').innerHTML=prepTitle('Placement prep · '+current.length+' activities',headings[group],descriptions[group])+
    (groups.length||list.length?`<div class="pp-actions">${prepLink(group,'Show all',!list.length)}${groups.map(([k,l])=>prepLink(group+'/'+k,l,id===k)).join('')}</div>`:'')+
    `<div class="pp-box">${prepRows(current)}</div>`;
}
function prepLesson(d){
  const ds=prepEntries.filter(x=>x.group===d.group),idx=ds.indexOf(d);
  const back=d.group==='story'?'interviews':d.group;
  const selected=PREP_WEEKS.find(x=>x.n===prepGet('activeWeek',null));
  const w=selected&&prepTasks(selected).includes(d.key)?selected:PREP_WEEKS.find(x=>prepTasks(x).includes(d.key));
  const order=w?prepTasks(w):[];
  const following=prepItem(order[order.indexOf(d.key)+1]);
  const weekNav=w?'<div class="pp-box pp-flow"><h3>Week '+w.n+' · '+esc(w.title)+'</h3><div class="pp-actions">'+prepLink('plan/'+w.n,'Weekly plan')+(following?prepLink(following.key,'Next in week · '+following.title,true):prepLink('project','Work on the project',true))+'</div></div>':'';
  const takeaways=d.group==='java'?prepDetail('Key takeaway and complexity',prepText(d.why)+prepText(d.cost)):'<h2>Key takeaway</h2>'+prepText(d.why);
  prepEl('prep-page').innerHTML=`<div class="pp-rowhead"><a class="pp-link" href="${PREP}/${back}">All ${prepTabs[back]}</a><small>${idx+1} of ${ds.length}</small></div>`+
    prepTitle((d.org||d.pattern)+(d.minutes?' · '+d.minutes+' min':''),d.title,d.problem)+
    `<div id="pp-activity" class="pp-flow"></div>
    <section class="pp-box pp-flow">${takeaways}
    ${notesEditor({label:'My notes',placeholder:'Explain the idea in your own words. What did you miss? Which example would you use in an interview?'})}
    <div id="pp-completion" class="pp-flow"></div></section>
    ${furtherReading(d)}
    ${weekNav}
    <div class="pp-actions">${idx?prepLink(ds[idx-1].key,'Previous'):''}${prepLink('plan','My plan')}${ds[idx+1]?prepLink(ds[idx+1].key,'Next in '+prepTabs[back]):prepLink('notes','Review',true)}</div>`;
  wireNotes(prepNote(d.key));
  ({java:prepJava,sql:prepSQL,cs:prepCS,story:prepStory})[d.group](d);
  prepComplete(d);
}
function prepComplete(d){
  const el=prepEl('pp-completion');
  const record=prepGet('done:'+d.key,null);
  const labels={java:'I ran my code, passed the tests and explained the cost',cs:'I finished the task and can explain it',story:'I rehearsed and verified this story'};
  el.innerHTML=record?`<p>✓ ${d.group==='sql'?(prepGet('sql3:'+d.id,false)?'Passed all three datasets':'Earlier pass · try the new third dataset'):'Completed'} · Review ${prepDue(d.key)?'due now':new Date(record.next).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</p><button class="pp-btn" data-clear>Mark unfinished</button>`:d.group==='sql'?'<small>Pass all three datasets to complete this exercise.</small>':`<button class="pp-btn pp-main" data-done ${d.group==='cs'&&!prepGet('both:'+d.key,false)?'disabled':''}>${labels[d.group]}</button>${d.group==='cs'&&!prepGet('both:'+d.key,false)?'<small>Answer both knowledge checks correctly first.</small>':''}`;
  el.querySelector('button')?.addEventListener('click',()=>{prepProgress(d.key,record?'clear':'complete');prepComplete(d)});
}
function prepDownload(file,txt,type='text/plain'){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([txt],{type}));
  link.download=file;link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}

function prepJavaEditor(d,namespace='java'){
  const editor=namespace+'-'+d.id;
  return `<article class="pp-box pp-flow"><h2>${namespace==='java'?'Your Java solution':esc(d.title)}</h2>
    ${namespace==='java'?'':prepText(d.problem)}
    ${prepCode('static '+d.signature)}
    ${prepDetail('Example and test cases ('+d.tests.length+')',prepTable({columns:['Arguments','Expected result'],values:d.tests}))}
    ${notesEditor({id:editor,label:'Method body only',placeholder:'// Write the code inside solve here. java.util.* is included.'})}
    <div class="pp-actions"><button class="pp-btn pp-main" data-java="${editor}">Download Practice.java</button></div>
    <p>Run <code>java Practice.java</code> in the download folder with JDK 17 or newer. This file includes your method and ${d.tests.length} tests. Java runs on your computer. Review your code before running it.</p></article>`;
}
function prepWireJava(d,namespace='java'){
  const id=namespace+'-'+d.id;
  wireNotes('placement:code:'+id,id);
  const editor=prepEl(id);
  editor.spellcheck=false;editor.className='pp-editor';
  document.querySelector('[data-java="'+id+'"]').onclick=()=>prepDownload('Practice.java',javaSource(d,editor.value));
}
function prepTable({columns,values}){
  return `<div class="pp-table" tabindex="0"><table><thead><tr>${columns.map(col=>`<th scope="col">${esc(col)}</th>`).join('')}</tr></thead><tbody>${values.map(row=>`<tr>${row.map(cell=>`<td>${esc(cell??'NULL')}</td>`).join('')}</tr>`).join('')}</tbody></table>${!values.length?'<p>No matching rows.</p>':''}</div>`;
}
function prepChoices(name,options){
  return options.map((label,i)=>`<label class="pp-check pp-option"><input type="radio" required name="${name}" value="${i}"><span>${esc(label)}</span></label>`).join('');
}
function prepStory(d){
  prepEl('pp-activity').innerHTML=`<div class="pp-grid"><div class="pp-flow">
    ${prepBox('Rehearse for two minutes',`<p>Describe the situation, the task you owned, your action and the verifiable result. Include a trade-off and one test. Record what actually happened in your own words.</p>
      ${prepExternal('https://github.com/'+d.path,'Open merged change #'+d.path.split('/').at(-1))}
      ${notesEditor({id:'story-script',label:'Your spoken answer',placeholder:'The failure was… I chose… because… I tested… One limitation is…'})}
      <div class="pp-actions"><button class="pp-btn pp-main" id="pp-speak">Start rehearsal</button><strong role="timer" id="pp-speak-time">02:00</strong></div>`)}
    </div><div class="pp-flow">${prepBox('Interviewer follow-up',prepText(d.variation))}
    ${prepDetail('Review your answer',prepText(d.why))}
    ${prepDetail('Draft résumé bullet',prepText(d.bullet)+prepText('Verify the wording against your own contribution. Include numbers only when you can reproduce and explain them.'))}</div></div>`;
  wireNotes(prepNote('script/'+d.id),'story-script');
  let timer;
  prepEl('pp-speak').onclick=()=>{
    clearInterval(timer);
    const end=Date.now()+120000;
    const tick=()=>{
      prepEl('pp-speak-time').textContent=prepClock(end);
      if(Date.now()>=end){clearInterval(timer);prepEl('pp-speak-time').textContent='Time up'};
    };
    tick();timer=setInterval(tick,500);
    prepEl('pp-speak').textContent='Restart rehearsal';
  };
  prepCleanup=()=>clearInterval(timer);
}
function prepReview(){
  const el=prepEl('prep-page');
  const weekly=PREP_WEEKS.map(w=>({key:'week/'+w.n,title:'Week '+w.n+' · '+w.title,why:weeklyProject(w).task,href:'plan/'+w.n}));
  const extra=[...weekly,{key:'project',title:'Project lab · One webhook, two workers',why:'Check queue state and receiver effects separately.',href:'project'},
    ...Object.entries(PREP_MOCKS).map(([id,m])=>({key:'mock/'+id,title:m.name+' · Mistake log',why:m.info,href:'interviews/'+id}))];
  const notes=[...prepEntries,...awsCaseDeck(),...studioDeck(),...predictionDeck(),...independentDeck(),...portfolioDeck(),...screenDeck(),...extra.filter(x=>read(prepNote(x.key),''))];
  const getNote=d=>[read(d.noteKey||prepNote(d.key),''),d.draftKey?read(prepNote(d.draftKey),''):'',d.group==='story'?read(prepNote('script/'+d.id),''):d.group==='cs'?read(prepNote('case/'+d.id),''):''].filter(Boolean).join('\n\n');
  el.innerHTML=prepTitle('Revision · Placement prep','My review book','Recall the idea before revealing the takeaway. Completed activities return after 1, 3, 7 and 14 days as you review them.')+
    `<div class="pp-actions"><input id="pp-filter" type="search" placeholder="Find a topic or note" aria-label="Search review book"><select id="pp-show" aria-label="Show activities"><option value="all">All takeaways</option><option value="mine">My notes</option><option value="due">Due for review</option></select><button id="pp-deck" class="pp-btn pp-main">Review one at a time</button><button id="pp-export" class="pp-btn">Export Markdown</button><a href="${notebookHref()}" class="pp-link">AWS notes</a></div><p id="pp-found" role="status"></p><div id="pp-cards" aria-live="polite"></div><div id="pp-items" class="pp-flow"></div>`;
  const display=()=>{
    const q=prepEl('pp-filter').value.trim().toLowerCase(),mode=prepEl('pp-show').value;
    const items=notes.filter(d=>[d.title,d.why,d.pattern,d.cost,...prepRecallCard(d),getNote(d)].join(' ').toLowerCase().includes(q)&&(mode==='all'||mode==='mine'&&getNote(d)||mode==='due'&&prepDue(d.key)));
    prepEl('pp-cards').innerHTML='';
    prepEl('pp-items').hidden=false;
    prepEl('pp-deck').disabled=!items.length;
    prepEl('pp-deck').onclick=()=>{
      prepEl('pp-items').hidden=true;
      prepRecallSession(items,getNote,display);
    };
    prepEl('pp-found').textContent=items.length+(items.length===1?' entry · ':' entries · ')+notes.filter(d=>prepDue(d.key)).length+' due';
    prepEl('pp-items').innerHTML=items.map(d=>prepDetail((prepDue(d.key)?'Due · ':'')+d.title,prepText(d.why)+(d.cost?prepText(d.cost):'')+
      (d.group&&d.group!=='story'?prepDetail('Practice question',prepText(prepRecallCard(d)[0])+prepText(prepRecallCard(d)[1])):'')+
      (getNote(d)?`<div class="pp-personal">${esc(getNote(d))}</div>`:'')+`<div class="pp-actions">${reviewOpen(d,'Open and edit')}${prepDue(d.key)?`<button class="pp-btn" data-result="recall" data-id="${d.key}">I remembered</button><button class="pp-btn" data-result="again" data-id="${d.key}">Repeat tomorrow</button>`:''}</div>`)).join('')||'<p>Nothing here yet. Write a note in any activity or choose another filter.</p>';
    el.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>{prepProgress(b.dataset.id,b.dataset.result);display()});
  };
  prepEl('pp-filter').oninput=display;prepEl('pp-show').onchange=display;
  prepEl('pp-export').onclick=()=>prepDownload('placement-notes.md','# Placement review\n\n'+notes.map(d=>'## '+d.title+'\n\n'+[d.why,d.cost,...(d.group&&d.group!=='story'?prepRecallCard(d):[]),getNote(d)].filter(Boolean).join('\n\n')).join('\n\n'),'text/markdown');
  display();
}

function prepCoursePanel(key,tab){
  const ds=prepEntries.filter(d=>d.course===key||'dsa/'+d.level===key||key==='backend/databases'&&d.group==='sql');
  const review=tab==='revision';
  return `<div class="pp pp-course"><h2>${review?'Key takeaways':tab==='learn'?'Placement lessons':'Interview practice'}</h2>${review?ds.map(d=>prepDetail(d.title,prepText(d.why)+prepLink(d.key,'Practice'))).join(''):prepRows(ds)}<div class="pp-actions">${prepLink('plan','Semester plan')}${prepLink('notes','Review my notes')}</div></div>`;
}
function prepIllustration(){
  return `<svg viewBox="0 0 208 200" fill="none">
    <defs><linearGradient id="ppFace" x2=".8" y2="1"><stop stop-color="#edf5ff"/><stop offset="1" stop-color="#91b0ff"/></linearGradient></defs>
    <g stroke="#b4d6ff" stroke-width="1.5"><path opacity=".6" stroke-dasharray="4 5" d="M18 100V35h75m97 101v34H92M60 31h112v61M32 105v61h51"/>
      <rect x="12" y="29" width="12" height="12" rx="3" fill="#92e4fd"/><circle cx="190" cy="170" r="6" fill="#92e4fd"/><circle cx="172" cy="31" r="5" fill="#445ac9"/><circle cx="32" cy="166" r="5" fill="#445ac9"/>
    </g>
    <g stroke-linejoin="round" stroke-width="2">
      <path d="M33 130l69-37 70 37v10l-70 37-69-37z" fill="#20378f" stroke="#87aaff"/>
      <path d="M33 130l69-37 70 37-70 37z" fill="#3e5ad7" stroke="#8eafff"/>
      <path d="M33 106l69-37 70 37v10l-70 37-69-37z" fill="#3460db" stroke="#8ecbff"/>
      <path d="M33 106l69-37 70 37-70 37z" fill="#7dd8fa" stroke="#a5efff"/>
      <path d="M33 75l69-37 70 37v16l-70 37-69-37z" fill="#89aafa" stroke="#b9dbff"/>
      <path d="M33 75l69-37 70 37-70 37z" fill="url(#ppFace)" stroke="#f3f6ff"/>
      <path d="M88 66L70 75l18 9m28-18 18 9-18 9m-7-23L95 89" stroke="#2649be" stroke-width="5" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function prepRecallCard(d){
  if(d.group==='java')return [d.variation,DSA_GUIDES[d.id][4]];
  if(d.group==='sql')return SQL_STEPS[d.id].slice(3);
  if(d.group==='cs'){
    const [question,answers,correct,why]=CASE_PRACTICE[d.id];
    return [question,answers[correct]+'. '+why];
  }
  if(d.group==='story')return [d.problem,d.why];
  if(d.group==='decision')return [d.question,d.why];
  if(d.group==='unit')return [d.task,d.solution+' '+d.why];
  return [d.title,d.why];
}
function prepRecallSession(entries,getNote,done){
  const el=prepEl('pp-cards');
  let idx=0,shown=false;
  const list=[...entries].sort((a,b)=>Number(!!prepDue(b.key))-Number(!!prepDue(a.key)));
  const renderCard=()=>{
    const d=list[idx];
    if(!d){
      el.innerHTML=prepBox('Review finished',prepText('You went through '+list.length+(list.length===1?' card.':' cards.'))+'<button class="pp-btn" id="cards-close">Back to my review book</button>');
      prepEl('cards-close').onclick=()=>{el.innerHTML='';done()};
      return;
    }
    const [question,answer]=prepRecallCard(d);
    const canGrade=prepDone(d.key)&&prepDue(d.key);
    el.innerHTML=`<section class="pp-box pp-flow"><div class="pp-rowhead"><small>Recall ${idx+1} of ${list.length} · ${esc(d.title)}</small><button class="pp-btn" id="cards-close">Close cards</button></div>
      <h2>${esc(question)}</h2>
      ${shown?`<div class="pp-feedback">${prepText(answer)}</div>
        ${getNote(d)?`<div class="pp-personal">${esc(getNote(d))}</div>`:''}
        <div class="pp-actions">${canGrade?'<button class="pp-btn pp-main" id="card-pass">I remembered</button><button class="pp-btn" id="card-miss">Repeat tomorrow</button>':''}
        <button class="pp-btn" id="card-next">${canGrade?'Skip':'Next card'}</button>
        ${reviewOpen(d,'Open lesson')}</div>`:'<p>Give your answer aloud before revealing it.</p><button class="pp-btn pp-main" id="card-flip">Reveal answer</button>'}</section>`;
    prepEl('cards-close').onclick=()=>{el.innerHTML='';done()};
    if(!shown){prepEl('card-flip').onclick=()=>{shown=true;renderCard()};return}
    const advance=verdict=>{
      if(verdict)prepProgress(d.key,verdict);
      idx++;shown=false;renderCard();
    };
    prepEl('card-next').onclick=()=>advance();
    if(canGrade){
      prepEl('card-pass').onclick=()=>advance('recall');
      prepEl('card-miss').onclick=()=>advance('again');
    }
  };
  renderCard();
}
