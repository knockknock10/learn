// Guided coursework shares the same note and recall schedule as interview practice.
function readingLinks(ids){
  return ids.split(' ').map(id=>prepExternal(READING[id][1],READING[id][0])).join('');
}
function studioLink(key,label,primary=false){
  return `<a href="#${esc(key)}" class="pp-btn${primary?' pp-main':''}">${esc(label)}</a>`;
}
function studioRows(key){
  let count=2;
  const [track,course]=key.split('/');
  const pattern=CATALOG.find(t=>t.id===track).courses.find(c=>c.id===course).title;
  return PATH_LESSONS[key].concat(APPLIED_UNITS[key]).map((row,i)=>{
    const extended=i-PATH_LESSONS[key].length;
    const index=extended>=0?101+extended:typeof row==='number'?row:++count;
    const [title,problem,idea,example,question,choices,correct,why,task,solution,test,steps]=typeof row==='number'?STUDIOS[key][row+1]:row;
    return {key:'unit/'+key+'/'+index,title,problem,idea,example,question,choices,correct,why,task,solution,test,steps,
      courseURL:key+'/lesson/'+index,pattern,group:'unit',index,order:i+1};
  });
}
function studioDeck(){
  return Object.keys(STUDIOS).flatMap(key=>{
    const rows=studioRows(key);
    if(read('courseNotes:'+key,''))rows.push({key:'course/'+key,title:rows[0].pattern+' · Course notes',why:STUDIOS[key][0],courseURL:key+'/notes',noteKey:'courseNotes:'+key});
    return rows;
  });
}
function reviewOpen(d,label){
  return d.courseURL?studioLink(d.courseURL,label):prepLink(d.href||d.key,label);
}
function furtherReading(d){
  const key=d.group==='java'?'dsa/'+d.level:d.group==='sql'?'backend/databases':d.course;
  const studio=STUDIOS[key];
  const ids=studio?studio[1]:d.group==='story'?'extras2 ship4':'ops0 ops1';
  return prepDetail('Read further',prepText('Trace one example in the reference, then try it with a different input.')+
    readingLinks(ids)+(studio?studioLink(key,'Open the course'):''));
}
function studioContent(key,tab,number){
  if(tab==='problems')return '<h2>Independent problems</h2><div id="predictions" class="pp-flow"></div>';
  if(tab==='challenge')return courseFinal(key);
  const [goal,standard]=STUDIOS[key],ids=standard+" "+APPLIED_READING[key];
  const units=studioRows(key);
  const rows=units.map(d=>`${d.index===101?'<h3 class="cm-applied">Applied lessons</h3>':''}<a class="pp-row" href="#${d.courseURL}"><span class="pp-icon">${String(d.order).padStart(2,'0')}</span><span><strong>${esc(d.title)}</strong><small>${esc(tab==='practice'?d.task:d.problem)}</small></span><span class="pp-state">${prepDone(d.key)?'✓ Done':'Open'}</span></a>`).join('');
  const links=`<div class="pp-actions">${prepLink('guide','2027 guide')}${prepLink('notes','Review book')}</div>`;
  const tasks=prepCourse(key)||key==='backend/databases'?prepCoursePanel(key,tab):'';
  const references=prepDetail('Optional references',prepText('These optional references go deeper. You can complete this lesson and check your reasoning here.')+readingLinks(ids));
  if(tab==='lesson'){
    const d=units.find(u=>u.index===number);
    return `<p class="eyebrow">Lesson ${d.order} of ${units.length}</p><h2>${esc(d.title)}</h2>
      <div class="pp-feedback">${esc(d.problem)}</div><p>${esc(d.idea)}</p>${courseTerms(key)}${pathPicture(key,d)}<h3>Worked example</h3>${prepCode(d.example)}${appliedTrace(d)}
      <form id="unit-check" class="pp-task"><fieldset><legend>${esc(d.question)}</legend>${prepChoices('choice',d.choices)}</fieldset>
        <div class="pp-actions"><button class="pp-btn pp-main" type="submit">Check answer</button></div>
        <div role="status" id="unit-reason"></div></form>
      ${STUDY_MODELS[key].lesson===number?modelWidget(key):''}
      <h3>Try it yourself</h3>${prepText(d.task)}
      ${notesEditor({label:'My attempt and notes',placeholder:'Write your answer or paste your test results. What would you do differently next time?'})}
      ${prepDetail('Compare your work',prepText(d.solution))}
      ${d.test&&predictionRecord(d).count?prepDetail('My independent attempt',prepText(d.test[0])+prepText('Result · '+d.test[1]+'. '+d.test[2])+notesEditor({label:'My reasoning',id:'pred-note'})):''}
      ${d.test?'<div class="pp-actions">'+predictionLink(key)+'</div>':''}
      <label class="pp-check"><input type="checkbox" id="unit-tried">I tried the task and checked my reasoning against the example.</label>
      <div class="pp-actions"><button id="unit-save" class="pp-btn pp-main">Finish lesson</button>
      ${d.order>1?studioLink(units[d.order-2].courseURL,'Previous lesson'):''}
      ${d.order<units.length?studioLink(units[d.order].courseURL,'Next lesson'):courseFinalLink(key)+studioLink(key+'/practice','Course check')}</div>
      <small id="unit-status" role="status"></small>${references}${links}`;
  }
  if(tab==='notes')return notesEditor({label:'Course notes'})+courseFinalLink(key)+'<h2>My lesson notes</h2>'+units.map(d=>
    prepDetail(d.title,prepText(d.why)+predictionReview(d)+`<div class="pp-personal">${esc(read(prepNote(d.key),'')||'Write your first note in this lesson.')}</div>`+studioLink(d.courseURL,'Open and edit'),true)).join('')+links;
  if(tab==='revision')return '<h2>Key takeaways</h2>'+courseFinalLink(key)+units.map(d=>prepDetail(d.order+' · '+d.title,prepText(d.why)+prepText(d.task)+prepDetail('Compare your reasoning',prepText(d.solution))+predictionReview(d)+studioLink(d.courseURL,'Revisit lesson'))).join('')+links+tasks;
  return `<h2>${tab==='practice'?'Try the practical tasks':'Guided lessons'}</h2><p>${esc(tab==='practice'?'Open a lesson, answer its question and compare your attempt with the worked answer.':goal)}</p>
    ${tab==='practice'?(predictionLink(key)+courseFinalLink(key)+(key==='backend/java'?javaWorkbench():'')+modelWidget(key)+courseCheckPanel(key)):courseIntro(key,units)+courseTerms(key)}
    <div class="pp-rows">${rows}</div>${tasks}${references}${links}`;
}
function wireStudio(key,tab,number){
  if(tab==='problems')return wirePredictions(key);
  if(tab==='challenge')return wireFinal(key);
  wireModel(key);
  wireCourseCheck(key);wireWorkbench();
  if(tab==='notes')wireNotes('courseNotes:'+key);
  if(tab!=='lesson')return;
  const d=studioRows(key).find(u=>u.index===number),form=prepEl('unit-check'),status=prepEl('unit-status'),tried=prepEl('unit-tried'),finish=prepEl('unit-save');
  prepSet('reading',d.key);
  wireTrace(d);
  if(d.test)wireNotes(predictionNote(d),'pred-note');
  const record=prepGet('attempt:'+d.key,{});
  wireNotes(prepNote(d.key));
  tried.checked=!!record.tried||prepDone(d.key);
  const paint=()=>{
    const choice=Number.isInteger(record.choice)?record.choice:-1;
    const ok=choice===d.correct,done=prepDone(d.key);
    if(choice>=0)form.elements.choice.value=String(choice);
    prepEl('unit-reason').innerHTML=choice>=0?`<p><strong>${ok?'Correct.':'Best answer — '+esc(d.choices[d.correct])}</strong> ${esc(d.why)}</p>`:'';
    status.textContent=done?'Lesson complete. Find your takeaway in the review book.':!ok?'Answer the question correctly to finish.':!tried.checked?'Try the practical task before marking it complete.':'Ready to save this lesson.';
    finish.textContent=done?'Reopen lesson':'Finish lesson';
    finish.disabled=!done&&(!ok||!tried.checked);
  };
  form.onsubmit=event=>{
    event.preventDefault();
    if(!form.elements.choice.value){prepEl('unit-reason').textContent='Choose an answer first.';return}
    record.choice=Number(form.elements.choice.value);
    prepSet('attempt:'+d.key,record);
    paint();
  };
  form.onchange=()=>{
    delete record.choice;
    prepSet('attempt:'+d.key,record);
    paint();
  };
  tried.onchange=()=>{record.tried=tried.checked;prepSet('attempt:'+d.key,record);paint()};
  finish.onclick=()=>{
    const done=prepDone(d.key);
    if(!done&&(record.choice!==d.correct||!tried.checked))return;
    if(!prepProgress(d.key,done?'clear':'new'))return;
    if(done){record.tried=tried.checked=false;prepSet('attempt:'+d.key,record)}
    prepEl('studio-count').textContent=studioRows(key).filter(v=>prepDone(v.key)).length+' of '+studioRows(key).length+' complete';
    const badge=document.querySelector('.path-outline a[aria-current] .outline-num');
    if(badge)badge.textContent=done?d.order:'✓';
    paint();
  };
  paint();
}
