function portfolioDeck(){
  return Object.entries(PORTFOLIO).flatMap(([id,p])=>p.rounds.map(([slug,title,question,why,follow,detail])=>({
    key:'portfolio/'+id+'/'+slug,href:'portfolio/'+id+'/'+slug,group:'decision',pattern:p.name,title:p.name+' · '+title,question,why:why+'\n\n'+follow+' '+detail
  })));
}
function projectSources(p){
  const root='https://github.com/knockknock10/'+p.repo+'/';
  return p.resources.map(([label,path])=>{
    const suffix=path.startsWith('pull/')?path:path==='tree'?'tree/'+p.sha:path==='commit'?'commit/'+p.sha:path.startsWith('dir/')?'tree/'+p.sha+'/'+path.slice(4):'blob/'+p.sha+'/'+path;
    return prepExternal(root+suffix,label);
  }).join('');
}
function portfolioCards(){
  return `<section class="pp-flow"><div class="pp-rowhead"><h2>Project interviews</h2><small>Source review · 14 Dec 2026</small></div>
    <div class="pp-grid pp-even project-pair">${Object.entries(PORTFOLIO).map(([id,p])=>{
      const items=portfolioDeck().filter(x=>x.pattern===p.name);
      const next=items.find(x=>prepDue(x.key))||items.find(x=>!prepDone(x.key));
      return `<article class="pp-box pp-flow interview-card ${id}"><div class="pp-rowhead"><span class="pp-icon">${icon(id==='branchline'?'code':'network')}</span><small>${p.tag}</small></div>
        <h3>${p.name}</h3><p>${esc(p.subtitle)}</p>
        <div class="pp-actions">${prepLink(next?.href||'portfolio/'+id,'Open '+p.name,true)}
        <small>${items.filter(x=>prepDone(x.key)).length} / ${items.length} rehearsed</small></div></article>`;
    }).join('')}</div></section>`;
}
function projectDiagram(id){
  const branch=id==='branchline';
  const labels=branch?['React client','Express API','Merge checks','PostgreSQL','Local disk','Activity','Socket.IO']:['Orders','Payments','Inventory','Event inbox','Projection','Rule + clock','Incident'];
  const layout=branch?[[180,20],[180,90],[180,160],[91,233],[269,233],[91,306],[269,306]]:[[58,20],[180,20],[302,20],[180,94],[180,163],[180,232],[180,301]];
  const lines=branch?['M180 40V69','M180 110V139','M180 180V195H91V212','M180 180V195H269V212','M91 253V285','M146 306H212']:['M58 40V56H165V73','M180 40V73','M302 40V56H195V73','M180 114V142','M180 183V211','M180 252V280'];
  const description=branch?'The API coordinates merge permissions and two different stores. Activity can be shown live. This diagram groups responsibilities, not transaction order.':'Proposed flow. Three producers feed a durable inbox. A view keeps the latest version per source. A timer can trigger checks when traffic stops.';
  return `<figure class="project-map"><svg viewBox="0 -4 360 338" role="img" aria-label="${labels.join(', ')}">
    <defs><marker id="p-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>
    ${lines.map(d=>`<path d="${d}" stroke="currentColor" stroke-width="1.8" fill="none" marker-end="url(#p-arrow)"/>`).join('')}
    ${layout.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><rect x="-55" y="-19" width="110" height="38" rx="10" fill="${i===(branch?2:3)?'var(--accent)':'var(--primary-soft)'}"/><text text-anchor="middle" y="5" fill="${i===(branch?2:3)?'white':'var(--text)'}">${labels[i]}</text></g>`).join('')}</svg><figcaption>${description}</figcaption></figure>`;
}
function roleExercise(order,direct){
  const rank={read_only:1,reporter:2,developer:3,maintainer:4,owner:5};
  const grants=order.map(role=>({role}));
  const old=grants.reduce((a,b)=>rank[b.role]>rank[a.role]?b.role:a);
  const fixed=grants.reduce((a,b)=>rank[b.role]>rank[a.role]?b:a);
  return [direct||old.role||'undefined',direct||fixed.role];
}
function incidentReplay(delay,grace){
  const queue=[[0,'o1','Order',1,'confirmed'],[4,'p2','Payment',2,'captured'],[7,'p2','Payment',2,'captured'],[12,'p1','Payment',1,'pending'],[delay,'i1','Stock',1,'reserved'],[grace,'timer']];
  // A stock arrival at the deadline is observed before the timer in this exercise.
  const state={},seen=new Set();let status='Waiting';
  return queue.sort((a,b)=>a[0]-b[0]).map(([at,id,source,version,value])=>{
    let action;
    if(id==='timer'){
      action='Check deadline';
      if(status==='Waiting')status='Incident open';
    }else if(seen.has(id))action='Duplicate '+id+' ignored';
    else{
      seen.add(id);
      if((state[source]?.version||0)>=version)action='Stale '+id+' ignored';
      else{state[source]={version,value};action=source+' '+id+' · '+value}
    }
    if(state.Payment?.value==='captured'&&state.Stock?.value==='reserved')status=status==='Incident open'||status==='Resolved'?'Resolved':'Consistent';
    return [at+'s',action,status];
  });
}
function portfolioLab(id){
  const branch=id==='branchline';
  return prepBox(branch?'Reproduce the permissions bug':'Replay a delayed reservation',
    branch?`<p>Assume no ownership or organization override. Predict the result of the old reducer. Then reverse the grants or add a direct assignment.</p>
      <label>Team grants in query order<select id="grant-order"><option>reporter, developer</option><option>developer, reporter</option><option>reporter, developer, maintainer</option><option>maintainer</option></select></label>
      <label class="pp-check"><input type="checkbox" id="grant-direct">Add a direct reporter role</label>
      <div role="status" id="p-out"></div>${prepDetail('See the critical line',prepCode('const best = grants.reduce((a, b) =>\n  rank[b.role] > rank[a.role] ? b : a);\nreturn best.role;')+prepText('The old winning branch returned b.role. From that point the accumulator could be a string. This reproduction uses the same rule with simplified input.'))}`:
      `<p>Simulated seconds from confirmation. Payment version 2 arrives before version 1. Compare different stock delays. An arrival on the deadline is processed first here.</p>
      <div class="pp-grid pp-even"><label>Stock arrives<select id="p-arrive"><option value="45">45 seconds</option><option value="15">15 seconds</option><option value="30">30 seconds</option></select></label>
      <label>Grace period<select id="p-wait"><option value="30">30 seconds</option><option value="60">60 seconds</option><option value="10">10 seconds</option></select></label></div><div id="p-out" role="status"></div>
      <small>This replay tracks one order in memory. No outside services run. A production design would persist event IDs, versions and incident history.</small>`);
}
function wirePortfolioLab(id){
  const branch=id==='branchline',a=prepEl(branch?'grant-order':'p-arrive'),b=prepEl(branch?'grant-direct':'p-wait');
  const update=()=>{
    if(branch){
      const [old,fix]=roleExercise(a.value.split(', '),b.checked?'reporter':null);
      prepEl('p-out').innerHTML=`<div class="pp-feedback"><strong>Before · ${esc(old)} &nbsp; After · ${esc(fix)}</strong>${prepText(b.checked?'Direct access wins before teams are considered.':old===fix?'This input passes even on the old code. Try reporter first, then developer.':'The winning branch returned a string. Reading .role from it loses the answer.')}</div>`;
    }else{
      const rows=incidentReplay(Number(a.value),Number(b.value));
      prepEl('p-out').innerHTML=`<ol class="event-log">${rows.map(([time,msg,s])=>`<li><strong>${time}</strong><span>${msg}</span><small>${s}</small></li>`).join('')}</ol>`+
      prepText(rows.some(r=>r[2]==='Incident open')?'One incident opened and later resolved. Missing evidence at the deadline did not prove a business failure.':'The reservation arrived within the window. The duplicate and stale payment events changed nothing.');
    }
  };
  a.onchange=b.onchange=update;update();
}
function showPortfolio(id,slug){
  const page=prepEl('prep-page');
  if(!Object.hasOwn(PORTFOLIO,id)){page.innerHTML=portfolioCards();return}
  const p=PORTFOLIO[id],idx=Math.max(0,p.rounds.findIndex(r=>r[0]===slug)),[key,label,q,why,follow,answer]=p.rounds[idx];
  const target='portfolio/'+id+'/'+key,record=prepGet('pitch:'+target,null);
  page.innerHTML=`<div class="pp-rowhead">${prepLink('interviews','All interviews')}${prepLink('screens','Screening practice')}</div>`+
    prepTitle(p.tag,p.name,p.caution)+`<div class="pp-grid">
    <section class="pp-box pp-flow">
      <div class="pp-rowhead"><span class="eyebrow">Question ${idx+1} of ${p.rounds.length}</span><small id="p-count">${p.rounds.filter(([k])=>prepDone('portfolio/'+id+'/'+k)).length} rehearsed</small></div>
      <label>Interview question<select id="p-question">${p.rounds.map(([s,t],i)=>`<option value="${s}" ${s===key?'selected':''}>${i+1}. ${t}</option>`).join('')}</select></label>
      <h2>${esc(q)}</h2>
      <div class="pp-actions"><button type="button" id="p-start" class="pp-btn pp-main">Start 90 seconds</button><strong role="timer" id="p-clock">01:30</strong></div>
      ${notesEditor({id:'p-draft',label:'My spoken answer',placeholder:'Explain it aloud. Save the fact, the decision, a test and a limitation here.'})}
      ${prepDetail('Interviewer follow-up',prepText(follow)+prepDetail('Check the reasoning',prepText(answer)))}
      ${prepDetail('Compare your answer',prepText(why)+(key==='pitch'?prepText(p.pitch):'')+prepText('Use your own words. Which part can you demonstrate now?'))}
      <div class="pp-actions"><button class="pp-btn" id="p-again">Needs work</button><button class="pp-btn" id="p-pass">Explained unaided</button>${prepLink(idx+1<p.rounds.length?'portfolio/'+id+'/'+p.rounds[idx+1][0]:'interviews',idx+1<p.rounds.length?'Next question':'All interviews')}</div>
      <small id="p-review" role="status"></small>
    </section><aside class="pp-flow">${prepBox(id==='branchline'?'Merge path':'Proposed design',projectDiagram(id))}
      ${prepDetail('Code and evidence · '+p.sha.slice(0,7),projectSources(p))}</aside></div>
    ${portfolioLab(id)}
    ${prepBox('What I can demonstrate',p.checkpoints.map((v,i)=>prepTick('proof:'+id+i,v)).join('')+notesEditor({id:'p-proof',label:'Evidence and limitations',placeholder:'Commit, test command, actual observation, next experiment. Leave out credentials and private data.'}))}
    <div class="pp-actions">${prepLink('portfolio/'+(id==='branchline'?'convergence':'branchline'),'Switch project')}${prepLink('notes','Recall cards')}${studioLink('notes','All study notes')}</div>`;
  document.title=p.name+' · Project interviews';
  prepEl('p-question').onchange=e=>location.hash=PREP+'/portfolio/'+id+'/'+e.target.value;
  wireNotes(prepNote(target),'p-draft');wireNotes(prepNote('portfolio-proof/'+id),'p-proof');prepWireTicks();wirePortfolioLab(id);
  let timer;
  const run=end=>{
    clearInterval(timer);
    const tick=()=>{prepEl('p-clock').textContent=Date.now()<end?prepClock(end):'Time up';if(Date.now()>=end)clearInterval(timer)};
    timer=setInterval(tick,350);tick();prepEl('p-start').textContent='Restart 90 seconds';
  };
  if(record)run(record);
  prepEl('p-start').onclick=()=>{const end=Date.now()+90000;prepSet('pitch:'+target,end);run(end)};
  prepCleanup=()=>clearInterval(timer);
  const status=()=>{
    prepEl('p-count').textContent=p.rounds.filter(([k])=>prepDone('portfolio/'+id+'/'+k)).length+' rehearsed';
    const r=prepGet('done:'+target,null);
    prepEl('p-review').textContent=r?'Self-review saved · '+(prepDue(target)?'Due now':'Next review '+practiceDay(r.next)):'Answer both questions before rating yourself.';
  };
  for(const [button,v] of [['p-pass','recall'],['p-again','again']])prepEl(button).onclick=()=>{
    const progress=prepGet('done:'+target,null);
    if(v==='recall'&&progress&&!prepDue(target)&&progress.stage>0){status();return}
    prepProgress(target,v==='recall'&&(!progress||!prepDue(target))?'new':v);status()
  };
  status();
}
