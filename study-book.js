// One searchable collection, reading the existing keys in place.
function studyEntries(){
  const notes=[];
  const combine=(...keys)=>keys.filter(Boolean).map(key=>read(key,'')).filter(v=>typeof v==='string'&&v.trim()).join('\n\n');
  const add=(course,title,takeaway,note,href,terms='',label='Open and edit')=>notes.push({course,title,takeaway,note,href,terms,label});
  const cloud='AWS · Cloud Practitioner';
  for(const {topic:t} of allTopics()){
    add(cloud,t.title,t.reference.summary.join('\n')+'\nCommon mix-up — '+t.trap,combine(lessonNoteKey(t.id)),notebookHref(t),t.reference.terms.flat().join(' '),'Open AWS notes');
  }
  for(const d of awsCaseDeck())add(cloud,d.title,d.why,combine(prepNote(d.key)),'#'+d.courseURL,d.question,'Open decision');
  for(const [key] of Object.entries(STUDIOS)){
    const units=studioRows(key),course=units[0].pattern;
    if(combine('courseNotes:'+key))add(course,'Course notes',STUDIOS[key][0],combine('courseNotes:'+key),'#'+key+'/notes');
    const finalNote=combine(prepNote('final/'+key)),record=prepGet('final:'+key,{});
    if(finalNote||record.checked){
      const [,setting,,question,,prompt,why,change]=COURSE_FINALS[key];
      add(course,'Final problem · '+course,record.checked?why+'\n\n'+change:prompt,finalNote,'#'+key+'/challenge',setting+' '+question,'Open final problem');
    }
    for(const d of units){
      add(course,d.title,d.why,combine(prepNote(d.key)),'#'+d.courseURL,d.idea+' '+d.question+' '+d.task,'Open lesson');
      if(d.test&&(predictionRecord(d).count||combine(predictionNote(d)))){
        const result=predictionRecord(d);
        add(course,'Practice · '+d.title,d.test[0]+'\n'+(result.count?'Result · '+d.test[1]+'. '+d.test[2]:''),combine(predictionNote(d)),'#'+d.courseURL,d.test[0],'Review lesson and notes');
      }
    }
  }
  for(const d of prepEntries){
    const course={java:'Java DSA',sql:'SQL lab',cs:'Engineering interviews',story:'Contribution interviews'}[d.group];
    add(course,d.title,[d.why,d.cost].filter(Boolean).join('\n'),combine(prepNote(d.key),d.group==='story'?prepNote('script/'+d.id):d.group==='cs'?prepNote('case/'+d.id):null),PREP+'/'+d.key,d.pattern||d.org);
  }
  for(const d of portfolioDeck()){
    add(d.pattern,d.title,d.why,combine(prepNote(d.key)),PREP+'/'+d.href,d.question,'Rehearse this question');
  }
  for(const [id,p] of Object.entries(PORTFOLIO)){
    const note=combine(prepNote('portfolio-proof/'+id));
    if(note)add(p.name,'My evidence',p.caution,note,PREP+'/portfolio/'+id);
  }
  const archived=screenDeck();
  for(const d of archived)add('Coding screens',d.title,d.why,combine(prepNote(d.key)),PREP+'/'+d.href,d.pattern+' '+d.question,'Review answer');
  for(const id of Object.keys(SCREEN_PROBLEMS)){
    const note=combine(prepNote('screen-note/'+id));
    if(note&&!archived.some(d=>d.key==='screen-note/'+id)){
      const t=screenTask(id);add('Coding screens',t.title,t.why+' '+t.cost,note,PREP+'/drill/'+id,t.topic);
    }
  }
  for(const d of independentDeck()){
    add(d.key==='guide'?'Field notes':'Independent practice',d.title,d.why,combine(prepNote(d.key),d.draftKey?prepNote(d.draftKey):null),PREP+'/'+d.href);
  }
  for(const t of INDEPENDENT_TASKS){
    const log=practiceLog(t);
    if(log.start==null)continue;
    const draft=combine(prepGet('last-draft:'+t.id,null)===log.start?prepNote('exercise:'+t.id):null,prepNote('draft/'+t.id+'/'+log.start));
    if(draft)add('Independent practice','Week '+t.week+' · Draft '+(INDEPENDENT_TASKS.indexOf(t)%2?'B':'A'),LOCAL_PRACTICE[t.id][0],draft,PREP+'/'+t.href,'','Continue attempt');
  }
  const optional=(key,title,path,goal)=>{const note=combine(prepNote(key));if(note)add('Field notes',title,goal,note,PREP+'/'+path)};
  for(const w of PREP_WEEKS)optional('week/'+w.n,'Week '+w.n+' · '+w.title,'plan/'+w.n,weeklyProject(w).task);
  optional('project','Webhook delivery','project','Measure sender state and receiver effects separately.');
  for(const [id,m] of Object.entries(PREP_MOCKS))optional('mock/'+id,m.name,'interviews/'+id,m.info);
  return notes;
}
function studyFilter(entries,query,area,mine){
  const words=query.toLowerCase().trim().split(/\s+/);
  return entries.filter(d=>{
    if((area&&area!==d.course)||(mine&&!d.note))return false;
    const data=[d.course,d.title,d.takeaway,d.note,d.terms].join(' ').toLowerCase();
    return words.every(w=>data.includes(w));
  });
}
function studyCopy(entries,general=''){
  return ['Study notes',general,...entries.map(d=>[d.course+' / '+d.title,d.takeaway,d.note?'My notes\n'+d.note:''].filter(Boolean).join('\n\n'))].filter(Boolean).join('\n\n─────────────────────────\n\n');
}
function openStudyBook(){
  const entries=studyEntries();
  const courses=Array.from(new Set(entries.map(n=>n.course)));
  content.innerHTML=`<section class="pp pp-flow">
    ${prepTitle('Your library','Study notes','Find a concept or your own explanation across courses. Notes and progress are saved in this browser on this device.')}
    <div class="pp-actions">${studioLink('aws/cloud-practitioner/notes','AWS notebook')}${prepLink('notes','Recall cards')}${prepLink('guide','2027 guide')}</div>
    ${prepDetail('My general notes',notesEditor({label:'General notes',placeholder:'Record questions and ideas that connect different courses.'}),!!read('notes',''))}
    <div class="pp-box pp-flow">
      <div class="pp-actions"><input type="search" aria-label="Search all notes" id="notes-query" placeholder="Search volatile, queues, RDS…">
      <select aria-label="Filter notes by course" id="notes-course"><option value="">All courses</option>${courses.map(c=>`<option>${esc(c)}</option>`).join('')}</select>
      <label class="pp-check"><input type="checkbox" id="notes-mine">Only my notes</label></div>
      <div class="pp-rowhead"><small role="status" id="notes-count"></small><button class="pp-btn" id="notes-copy">Download matching notes</button></div>
      <small>The text file contains the selected takeaways and notes. The full, unfiltered download also includes general notes. Keep personal notes private.</small>
    </div>
    <div id="notes-hits" class="pp-flow"></div><div class="pp-actions" id="notes-more"></div>
  </section>`;
  wireNotes('notes');
  const query=prepEl('notes-query'),course=prepEl('notes-course'),mine=prepEl('notes-mine'),hits=prepEl('notes-hits'),more=prepEl('notes-more');
  function display(){
    const result=studyFilter(entries,query.value,course.value,mine.checked);
    const all=!query.value.trim()&&!course.value&&!mine.checked;
    const exportBtn=prepEl('notes-copy');
    exportBtn.disabled=!result.length&&!all;
    exportBtn.onclick=()=>prepDownload('study-notes.txt',studyCopy(result,all?prepEl('note').value:''),'text/plain');
    hits.innerHTML='';more.innerHTML='';
    let count=0;
    function next(){
      const items=result.slice(count,count+16);
      hits.insertAdjacentHTML('beforeend',items.map(d=>prepDetail(d.course+' · '+d.title+(d.note?' · My notes':''),
        `<div class="book-text">${esc(d.takeaway)}</div>${d.note?`<div class="pp-personal">${esc(d.note)}</div>`:''}<a class="pp-btn" href="${esc(d.href)}">${esc(d.label)}</a>`,result.length===1)).join(''));
      count+=items.length;
      prepEl('notes-count').textContent=count+' of '+result.length+' entries shown · '+result.filter(d=>d.note).length+' with notes';
      more.innerHTML=count<result.length?'<button class="pp-btn pp-main">Show more entries</button>':'';
      if(more.firstElementChild)more.firstElementChild.onclick=next;
    }
    next();
    if(!result.length)hits.innerHTML=prepText('No entries match. Try fewer words or select all courses.');
  }
  query.oninput=course.onchange=mine.onchange=display;
  display();
}
