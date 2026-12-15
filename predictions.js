// Short-answer checks use a different example from the multiple choice lesson check.
// Keep the first score and latest result even when a course and mixed set overlap.
function predictionPool(key='mix'){
  return (key==='mix'?Object.keys(APPLIED_UNITS):[key]).flatMap(k=>studioRows(k).filter(d=>d.test));
}
function predictionRecord(d){return prepGet('prediction:'+d.key,{})}
function predictionNote(d){return prepNote('prediction/'+d.key)}
function newPredictionSet(items,mode,timed,now=Date.now(),random=Math.random){
  const count=mode==='course'?items.length:8;
  const candidates=items.map(d=>{
    const record=predictionRecord(d);
    return {d,rank:record.count||0,missed:record.latest===false,tie:random()};
  }).filter(v=>mode!=='missed'||v.missed);
  if(mode!=='course')candidates.sort((a,b)=>a.rank-b.rank||a.tie-b.tie);
  const ids=candidates.slice(0,count).map(v=>v.d.key);
  return {ids,mode,started:now,deadline:timed?now+ids.length*90000:null,answers:{},finished:null};
}
function predictionAnswer(v){
  const raw=String(v??'').trim();
  return /^\d+$/.test(raw)&&Number.isSafeInteger(Number(raw))?Number(raw):null;
}
function updatePrediction(state,id,value,now=Date.now()){
  if(state.finished||!state.ids.includes(id)||(state.deadline!=null&&now>=state.deadline))return false;
  state.answers[id]=String(value);
  return true;
}
function predicted(d,state){return predictionAnswer(state.answers[d.key])===d.test[1]}
function gradePredictions(state,pool,now=Date.now()){
  if(state.finished!=null)return state;
  const expired=state.deadline!=null&&now>=state.deadline;
  if(!expired&&state.ids.some(id=>predictionAnswer(state.answers[id])==null))return null;
  const rows=state.ids.map(id=>pool.find(d=>d.key===id));
  if(rows.some(d=>!d))return null;
  state.finished=expired?state.deadline:now;
  state.expired=expired;
  state.score=0;
  for(const d of rows){
    const correct=predicted(d,state),previous=predictionRecord(d);
    if(correct)state.score++;
    prepSet('prediction:'+d.key,{first:previous.first??correct,latest:correct,count:(previous.count||0)+1,
      value:predictionAnswer(state.answers[d.key]),at:state.finished});
  }
  return state;
}
function predictionLink(key){
  const all=predictionPool(key),completed=all.filter(d=>predictionRecord(d).latest===true).length;
  return studioLink(key+'/problems','New problems · '+completed+'/'+all.length+' solved');
}
function predictionReview(d){
  if(!d.test)return '';
  const r=predictionRecord(d),note=read(predictionNote(d),'');
  return prepDetail('Independent problem',prepText(d.test[0])+(
    r.count?prepText('Latest answer · '+(r.value??'Skipped')+'  /  Correct result · '+d.test[1])+prepText(d.test[2]):'')+
    (note?'<div class="pp-personal">'+esc(note)+'</div>':'')+studioLink(d.courseURL.split('/lesson')[0]+'/problems','Practice this course'));
}
function showMixed(){
  content.innerHTML=breadcrumb([['Library','#library'],['Independent practice']])+
    '<section class="pp pp-flow"><p role="alert" id="prep-error"></p>'+prepTitle('2027 preparation','Independent practice','Use what you know in a different situation. Each answer is a non-negative whole number. Your working and interview explanations are for self-review.')+
    '<div class="pp-flow" id="predictions"></div></section>';
  wirePredictions('mix');
}
function wirePredictions(key){
  const area=prepEl('predictions'),mix=key==='mix',pool=predictionPool(key);
  const storage='round:'+key;
  let state=prepGet(storage,null),clock;
  if(!Array.isArray(state?.ids)||!state.ids.length||!state.ids.every(id=>pool.some(d=>d.key===id)))state=null;
  const stop=()=>{if(clock!=null)clearInterval(clock);clock=null};
  prepCleanup=stop;
  function save(){prepSet(storage,state)}
  function show(){
    stop();
    const saved=pool.map(predictionRecord);
    const solved=saved.filter(r=>r.latest===true).length,wrong=saved.filter(r=>r.latest===false).length;
    if(!state||state.finished){
      const controls='<div class="pp-task"><div class="pp-rowhead"><h3>'+solved+' of '+pool.length+' solved</h3><small>'+wrong+' to revisit · '+(pool.length-solved-wrong)+' unseen</small></div>'+
       '<progress aria-label="Independent problems solved" value="'+solved+'" max="'+pool.length+'"></progress>'+
       prepText(mix?'Choose eight problems from across the course library. Unseen problems come first. You can also practise one course below.':'Work through '+pool.length+' new scenarios with whole-number answers. Each has a solution, your own notes and a link to the related lesson.')+
       '<label class="pp-check"><input type="checkbox" id="prediction-timed">Use a timer of 90 seconds per problem. Unanswered questions count as missed.</label>'+
       '<div class="pp-actions"><button type="button" class="pp-btn pp-main" id="prediction-start">'+(mix?'Start mixed practice':'Start course set')+'</button>'+
       (wrong?'<button type="button" class="pp-btn" id="prediction-retry">Retry '+Math.min(8,wrong)+' missed</button>':'')+
       (mix?studioLink('library','Course library'):studioLink('workout','Mix all courses'))+'</div></div>';
      const report=state?'<div class="pp-flow"><h2 tabindex="-1" id="prediction-result">'+state.score+' / '+state.ids.length+' correct</h2><small>'+
        (state.expired?'Time expired · ':'')+(state.mode==='missed'?'Retry':'Last set')+' · '+dateLabel(state.finished)+'</small><div class="pp-actions"><button id="prediction-review" class="pp-btn">Review answers</button></div></div>':'';
      const picked=state?state.ids.map(id=>pool.find(d=>d.key===id)):[];
      const results=picked.map((d,i)=>{
        const right=predicted(d,state);
        return prepDetail((right?'Correct · ':'Revisit · ')+d.title,
          prepText(d.test[0])+'<div class="pp-feedback"><strong>Your answer · '+(predictionAnswer(state.answers[d.key])??'Skipped')+' &nbsp; Result · '+d.test[1]+'</strong>'+prepText(d.test[2])+'</div>'+
          prepText('First attempt · '+(predictionRecord(d).first?'correct':'missed')+' · Attempts so far · '+predictionRecord(d).count)+
          notesEditor({id:'pred-note-'+i,label:'My reasoning',placeholder:'Which step made the difference? What should I check next time?'})+
          studioLink(d.courseURL,'Review lesson'),!right);
      }).join('');
      const table=mix?'<h2>Practise one course</h2><div class="cm-sets">'+COURSE_ORDER.flatMap(id=>pool.filter(d=>d.index===101&&d.courseURL.startsWith(id+'/')).map(d=>{
        const k=d.courseURL.split('/lesson/')[0],group=pool.filter(v=>v.courseURL.startsWith(k+'/')),n=group.filter(v=>predictionRecord(v).latest===true).length;
        return '<a href="#'+k+'/problems"><span>'+esc(d.pattern)+'</span><small>'+n+' / '+group.length+'</small></a>';
      })).join('')+'</div>':'';
      area.innerHTML=report+controls+'<div class="pp-flow" id="prediction-results">'+results+'</div>'+table;
      if(picked.length){
        picked.forEach((d,i)=>wireNotes(predictionNote(d),'pred-note-'+i));
        prepEl('prediction-review').onclick=()=>{
          const list=prepEl('prediction-results');
          list.querySelectorAll('details').forEach(item=>item.open=true);
          list.querySelector('summary')?.focus();
        };
      }
      const start=mode=>{
        state=newPredictionSet(pool,mode,prepEl('prediction-timed').checked);
        if(!state.ids.length){state=null;show();return}
        save();show();area.querySelector('input')?.focus();
      };
      prepEl('prediction-start').onclick=()=>start(mix?'mix':'course');
      if(wrong)prepEl('prediction-retry').onclick=()=>start('missed');
      return;
    }
    const finish=()=>{
      if(!gradePredictions(state,pool))return;
      save();show();prepEl('prediction-result').focus();
    };
    const rows=state.ids.map(id=>pool.find(d=>d.key===id));
    area.innerHTML='<form id="prediction-form" class="pp-flow"><div class="pp-clock"><strong id="prediction-count"></strong><span role="timer" id="prediction-time"></span></div>'+
      rows.map((d,i)=>'<section class="pp-task"><small>Problem '+(i+1)+' · '+esc(d.pattern)+'</small>'+
        '<label for="pred-'+i+'">'+esc(d.test[0])+'</label>'+
        prepDetail('Reference example',prepText(d.problem)+prepCode(d.example))+
        '<input id="pred-'+i+'" data-pred="'+i+'" inputmode="numeric" autocomplete="off" maxlength="12" required pattern="[0-9]+" title="Enter a non-negative whole number" placeholder="Whole number" value="'+esc(state.answers[d.key]??'')+'"></section>').join('')+
      '<small id="prediction-hint" role="status">Your answers are saved in this browser. Submit to see solutions.</small><button type="submit" class="pp-btn pp-main">Check my answers</button></form>';
    const form=prepEl('prediction-form');
    function tally(){
      prepEl('prediction-count').textContent=state.ids.filter(id=>predictionAnswer(state.answers[id])!=null).length+' of '+rows.length+' answered';
    }
    function tick(){
      if(!state.deadline){prepEl('prediction-time').textContent='Untimed';return}
      const seconds=Math.ceil((state.deadline-Date.now())/1000);
      if(seconds<=0){finish();return}
      prepEl('prediction-time').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    }
    form.oninput=e=>{
      const d=rows[e.target.dataset.pred];
      if(!d)return;
      if(!updatePrediction(state,d.key,e.target.value)){finish();return}
      tally();save();
    };
    form.onsubmit=e=>{e.preventDefault();finish()};
    tally();
    if(state.deadline)clock=setInterval(tick,500);
    tick();
  }
  show();
}
function predictionDeck(){
  return predictionPool().filter(d=>predictionRecord(d).count).map(d=>({
    key:'prediction/'+d.key,courseURL:d.courseURL,pattern:d.pattern,group:'decision',
    title:'Practice · '+d.title,question:d.test[0],why:d.test[1]+'. '+d.test[2]
  }));
}
