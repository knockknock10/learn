// Link to the publisher. Keep the task names and notes out of the first attempt.
const INDEPENDENT_TASKS=[
 [1621,'Distinct Numbers','Count values once. Compare a set with sorting and counting changes. Try all-equal values.'],
 [1640,'Sum of Two Values','Look for the complement before storing the current index. Two copies of the same number make a useful test.'],
 [1069,'Repetitions','Carry the length of the current run and the largest length seen. Check a longest run at the very end.'],
 [1755,'Palindrome Reorder','Pairs mirror around the middle. Count odd frequencies and explain why at most one can occupy the center.'],
 [1094,'Increasing Array','Carry the last corrected height. Raising a short entry exactly to that height does the minimum work. Use a long for the total.'],
 [1646,'Static Range Sum Queries','Make prefix zero represent the empty range. For inclusive one-based endpoints subtract the prefix ending just before the left endpoint.'],
 [1090,'Ferris Wheel','Sort by weight. If even the lightest cannot fit with the heaviest, the heaviest must go alone. Argue why a feasible pair is safe.'],
 [1141,'Playlist','Keep a left boundary and last positions. A repeated song can push the left boundary forward, never backward. Try 1, 2, 2, 1.'],
 [1661,'Subarray Sums II','With negative values the window sum can move both ways. Count earlier prefix sums equal to the current prefix minus the target. Seed the empty prefix.'],
 [1620,'Factory Machines','Ask whether a proposed time is enough. Sum completed products with integer division and stop once the target is reached. Check the answer and one less.'],
 [1619,'Restaurant Customers','Sort arrivals and departures as events and track the active count. Explain how your tie rule would work if simultaneous events were allowed.'],
 [1645,'Nearest Smaller Values','Maintain candidate indices on a stack. Discard larger or equal entries because the new index is closer for future queries. Test equal neighbors.'],
 [1623,'Apple Division','Assign each item to one of two piles. For a chosen sum s compare the absolute difference between the total and twice s. Check integer width.'],
 [1091,'Concert Tickets','Find the largest price within budget and remove exactly one copy. Consider a TreeMap of price to remaining count. Test repeated prices.'],
 [1192,'Counting Rooms','Each unvisited floor tile starts a component. Mark neighbors when adding them to an explicit queue so a large open room cannot overflow recursion.'],
 [1193,'Labyrinth','Breadth-first search reaches unit-cost cells in distance order. Save the incoming move once per cell and reverse the path after reaching the target.'],
 [1667,'Message Route','Queue nodes by distance from the start. Store parents on first discovery and distinguish the number of computers from the number of edges.'],
 [1679,'Course Schedule','Start with zero prerequisites. Remove each outgoing dependency once. If fewer than n courses are produced, explain why a cycle remains.'],
 [1634,'Minimizing Coins','Start with zero coins for zero sum. Use previously reachable smaller sums and guard unreachable states before adding one.'],
 [1158,'Book Shop','Each book is available once. A one-dimensional budget table must read the previous book layer. Explain how descending budgets preserve it.'],
 [1629,'Movie Festival','Take the earliest finishing compatible film. Exchange it with the first film in an optimal schedule and check that the remaining choices stay feasible.'],
 [1676,'Road Construction','Keep component sizes at roots. Only a merge of different roots changes the component count. Record the maximum size after every road.'],
 [1671,'Shortest Routes I','Use a priority queue for nonnegative edge weights. Ignore stale entries and use long for accumulated distance. Test two unequal paths to one city.'],
 [1662,'Subarray Divisibility','Two prefix sums with equal remainders enclose a divisible segment. Include the empty prefix and normalize negative remainders.'],
 [1668,'Building Teams','Color each connected component using alternating colors. A same-color edge reveals a contradiction. Test a triangle and an isolated node.'],
 [1639,'Edit Distance','Let the state describe the two consumed prefixes. Initialize the empty row and column. Draw the predecessor for replace, insert and delete.'],
 [1085,'Array Division','For a proposed maximum sum, pack positive values greedily and count groups. The largest element is a lower bound. Explain why splitting a valid group is safe.'],
 [1675,'Road Reparation','Sort candidate roads by cost and only join distinct components. Verify that n minus one joins were possible. Defend the cheapest crossing edge.'],
 [1145,'Increasing Subsequence','Track the smallest possible tail for each length. Replace the first tail greater than or equal to each value to preserve strict increase.'],
 [1140,'Projects','Sort by ending day. To take a project, add its reward to the best answer ending strictly before its start. Test equal end and start dates.'],
 [1194,'Monsters','Compute the earliest monster arrival from every source. Player arrival must be strictly earlier. Check a start already on the boundary.'],
 [1195,'Flight Discount','Track whether the discount has been used as part of the shortest-path state. Compare a full-price step with a one-time integer-halved step.']
].map(([id,title,why],i)=>({id,title,why,week:1+Math.floor(i/2),key:'independent/'+id,href:'independent/'+(1+Math.floor(i/2))}));
const PRACTICE_ISSUES={
  'Reading':'Before choosing a data structure, restate the input contract and calculate one example by hand.',
  'Approach':'Write a correct brute-force solution. Circle the repeated work and identify what information would remove it.',
  'Proof':'Find the smallest input that would break your current rule. State what remains true after each iteration.',
  'Implementation':'Trace variable changes for three elements. Compare expected and actual values at the first differing line.',
  'Edge cases':'Predict the answer for a singleton, repeated values and extreme permitted values before submitting.',
  'Time or memory':'Estimate the maximum operations and memory from the constraints. Check overflow and repeated allocations.',
  'Explanation':'Explain the invariant, time and space costs in 60 seconds, then change one constraint and try again.'
};
const practiceLog=t=>prepGet('log:'+t.id,{history:[],start:null});
const practiceOutcomes=['Solved independently','Used help','Unfinished'];
function independentSummary(now=Date.now()){
  const done=INDEPENDENT_TASKS.map(t=>({...t,last:practiceLog(t).history.at(-1)})).filter(t=>t.last);
  const due=done.filter(t=>t.last.next&&t.last.next<=now).sort((a,b)=>a.last.next-b.last.next);
  const misses=done.filter(t=>t.last.result!==0).sort((a,b)=>b.last.end-a.last.end);
  const recent=misses.slice(0,6).map(t=>t.last.reason);
  const frequency=x=>recent.filter(r=>r===x).length;
  const focus=recent.sort((a,b)=>frequency(b)-frequency(a))[0];
  const advice=focus?focus+' · '+PRACTICE_ISSUES[focus]:done.length?'Explain one recent solution aloud. Change the constraints and predict when your approach stops working.':'After a first attempt, your most common difficulty and a suggested next exercise will appear here.';
  return {count:done.length,solo:done.length-misses.length,due,advice};
}
function independentDeck(){
  const notes=INDEPENDENT_TASKS.filter(t=>practiceLog(t).history.length).map(t=>({...t,title:'Week '+t.week+' · '+t.title,why:LOCAL_PRACTICE[t.id][1]+' '+LOCAL_PRACTICE[t.id][2],draftKey:'exercise:'+t.id}));
  if(read(prepNote('guide'),''))notes.push({key:'guide',href:'guide',title:'2027 interview evidence',why:'Be ready to reproduce each result and identify what you personally changed.'});
  return notes;
}
function independentElapsed(start,now=Date.now()){
  const secs=Math.max(0,Math.floor((now-start)/1000));
  return Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
}
function finishPractice(record,result,reason,note,end=Date.now()){
  if(record.start==null||!Number.isInteger(result)||!practiceOutcomes[result]||!note.trim()||(result!==0&&!Object.hasOwn(PRACTICE_ISSUES,reason)))return null;
  return {start:null,history:record.history.concat({start:record.start,end,result,reason:result?reason:'',note:note.trim(),next:result?end+2*86400000:null})};
}
const practiceDay=when=>new Date(when).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
function independentCard(t,i){
  const log=practiceLog(t),prev=log.history.at(-1);
  const active=log.start!=null,href='https://cses.fi/problemset/task/'+t.id+'/';
  const title='Problem '+(i?'B':'A');
  return `<section class="pp-box pp-flow"><h2>${title}${prev&&!active?' · '+esc(t.title):''}</h2>
    ${active?`<div class="pp-rowhead"><strong role="timer" data-running="${log.start}">${independentElapsed(log.start)}</strong>${prepExternal(href,'Optional CSES challenge')}</div>
    ${standaloneTask(t,true)}
    <form class="pp-flow" data-log="${t.id}"><label>Outcome<select required name="result"><option value="">Choose an outcome</option>${practiceOutcomes.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></label>
    <label hidden>First difficulty<select name="reason"><option value="">Choose the first difficulty</option>${Object.keys(PRACTICE_ISSUES).map(r=>`<option>${r}</option>`).join('')}</select></label>
    ${notesEditor({id:'practice-'+t.id,label:'What happened?',placeholder:'Give one test case and your reasoning. If you got stuck, write down the first step you could not justify.'})}
    <button type="submit" class="pp-btn pp-main">Save attempt</button><small role="alert"></small></form>`:
    `<p>${prev?esc(practiceOutcomes[prev.result])+' · '+independentElapsed(prev.start,prev.end)+(prev.next?' · Retry '+practiceDay(prev.next):''):'Start the timer to reveal the problem, its inputs and a space to work.'}</p>
    <div class="pp-actions"><button class="pp-btn pp-main" data-practice="${t.id}">${prev?'Retry':'Start'} problem ${i?'B':'A'}</button>${prev?prepExternal(href,'Optional CSES challenge'):''}</div>
    ${prev?standaloneTask(t,false)+prepDetail('Key takeaway',prepText(LOCAL_PRACTICE[t.id][1])+prepText(LOCAL_PRACTICE[t.id][2])+(prev.reason?prepText(PRACTICE_ISSUES[prev.reason]):''),true)+
      prepDetail('Attempt history · '+log.history.length,[...log.history].reverse().map(a=>`<div class="pp-task"><strong>${practiceDay(a.end)} · ${practiceOutcomes[a.result]} · ${independentElapsed(a.start,a.end)}</strong><small>${esc(a.reason)}</small>${prepText(a.note)}${a.draft?prepDetail('My saved work',prepCode(a.draft)):''}</div>`).join(''))+
      notesEditor({id:'journal-'+t.id,label:'My revision note',placeholder:'Which observation will help you recognize this again?'}):''}`}
  </section>`;
}
function independentPractice(id){
  const week=PREP_WEEKS.find(w=>w.n===Number(id))?.n||1;
  const tasks=INDEPENDENT_TASKS.filter(t=>t.week===week);
  const page=prepEl('prep-page');
  const render=()=>{
    const summary=independentSummary();
    page.innerHTML=prepTitle('Week '+week+' of 16 · Independent practice','Two problems without hints','Aim for 35 minutes each. Work through the local examples and enter your result. The clock continues across reloads. The external CSES challenge is optional.')+
      `<div class="pp-weeks">${PREP_WEEKS.map(w=>`<a href="#placements/independent/${w.n}" aria-label="Practice week ${w.n}" class="${INDEPENDENT_TASKS.filter(t=>t.week===w.n).every(t=>practiceLog(t).history.length)?'passed':''}" ${w.n===week?'aria-current="step"':''}>${String(w.n).padStart(2,'0')}</a>`).join('')}</div>
      <div class="pp-grid pp-even">${tasks.map(independentCard).join('')}</div>
      ${prepBox('What to work on next',prepText(summary.advice)+prepText('A miss or assisted solution comes back after two days. Retry from an empty editor. Your first attempt stays in the history.')+
        `<div class="pp-actions">${summary.due.map(t=>prepLink(t.href,'Retry '+t.title)).join('')}${prepLink('plan/'+week,'Weekly plan')}${prepLink('guide','2027 guide')}${prepLink('notes','Review book')}</div>`)}`;
    for(const t of tasks){
      const record=practiceLog(t);
      wireStandalone(page,t,record);
      const button=page.querySelector('[data-practice="'+t.id+'"]');
      if(button){
        if(record.history.length)wireNotes(prepNote(t.key),'journal-'+t.id);
        button.onclick=()=>{
          if(prepSet('log:'+t.id,{...record,start:Date.now()})){
            render();
            const target=page.querySelector('[data-local="'+t.id+'"]').closest('section');
            target.tabIndex=-1;target.focus();target.scrollIntoView({block:'start'});
          }
        };
      }else{
        const form=page.querySelector('[data-log="'+t.id+'"]');
        const result=form.elements.result,reason=form.elements.reason,note=prepEl('practice-'+t.id);
        const draft='draft/'+t.id+'/'+record.start;
        wireNotes(prepNote(draft),note.id);
        const state=prepGet(draft,{});
        result.value=state.result||'';reason.value=state.reason||'';
        const sync=()=>{
          reason.required=Number(result.value)>0;
          reason.parentElement.hidden=!reason.required;
          prepSet(draft,{result:result.value,reason:reason.value});
        };
        result.onchange=reason.onchange=sync;
        sync();
        form.onsubmit=event=>{
          event.preventDefault();
          const next=finishPractice(record,Number(result.value),reason.value,note.value);
          if(!next){form.querySelector('small').textContent='Include a concrete example or the step that stopped you.';return}
          const work=prepEl('scratch-'+t.id).value;
          if(work.trim())next.history.at(-1).draft=work;
          if(!prepSet('log:'+t.id,next))return;
          const old=read(prepNote(t.key),'');
          prepSet('note:'+t.key,[old,practiceDay(next.history.at(-1).end)+' · '+practiceOutcomes[Number(result.value)]+'\n'+note.value.trim()].filter(Boolean).join('\n\n'));
          prepSet('note:'+draft,'');prepSet(draft,null);
          render();
          page.querySelector('[data-practice="'+t.id+'"]').focus();
        };
      }
    }
  };
  render();
  const ticker=setInterval(()=>page.querySelectorAll('[data-running]').forEach(el=>{
    el.textContent=independentElapsed(Number(el.dataset.running));
  }),1000);
  prepCleanup=()=>clearInterval(ticker);
}
