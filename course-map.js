// Keep certification, guided lessons and independent checks on separate records.
const COURSE_ORDER=['dsa','backend','system-design','devops','frontend','aws'];
function pathCourses(){
  return COURSE_ORDER.map(id=>findTrack(id)).map(t=>{
    const courses=t.courses.map(c=>{
      const key=courseKey(t,c),clf=key===CLF_CURRICULUM.course;
      const units=clf?allTopics().map(({topic})=>({title:topic.title,idea:topic.trap,courseURL:topicHref(topic).slice(1),done:passed(topic.id)})):
        studioRows(key).map(d=>({...d,done:prepDone(d.key)}));
      const completed=units.filter(d=>d.done).length;
      return {key,t,c,clf,units,completed};
    });
    return {t,courses};
  });
}
function courseSummary(view,query='',scope='all'){
  const words=query.trim().toLowerCase().split(/\s+/);
  const matches=s=>words.every(w=>s.toLowerCase().includes(w));
  let count=0;
  const cards=view.map(({t,courses})=>{
    if(scope!=='all'&&t.id!==scope)return '';
    const links=courses.map(({key,c,clf,units,completed})=>{
      const heading=[c.title,t.title,c.description,key].join(' ');
      const hits=query.trim()?units.filter(u=>matches([heading,u.title,u.idea,u.question,u.problem].join(' '))):[];
      if(!hits.length&&!matches(heading))return '';
      count++;
      const matching=hits.length&&!matches(heading)?hits.map(u=>'<a class="cm-hit" href="#'+u.courseURL+'">'+esc(u.title)+'</a>').join(''):'';
      return '<div><a class="cm-item" href="#'+key+'"><span>'+esc(c.title)+'</span><small aria-label="'+completed+' of '+units.length+(clf?' quizzes passed':' lessons complete')+'">'+completed+' / '+units.length+'</small>'+
        '<progress aria-label="'+esc(c.title)+(clf?' quizzes passed':' lessons complete')+'" max="'+units.length+'" value="'+completed+'"></progress></a>'+matching+'</div>';
    }).join('');
    if(!links)return '';
    return '<article class="cm-card '+t.id+'"><a class="cm-heading" href="#'+t.id+'">'+cover(t)+'<h3>'+esc(t.title)+'</h3></a><div class="cm-list">'+links+'</div></article>';
  }).join('');
  return {count,html:cards||'<p>No matches. Clear the topic or choose another subject.</p>'};
}
function nextCourseLesson(view){
  const all=view.flatMap(group=>group.courses).filter(v=>!v.clf);
  const last=prepGet('reading',null);
  const current=all.find(v=>v.units.some(u=>u.key===last));
  const open=current?.units.find(u=>u.key===last);
  if(open&&!open.done)return open;
  const next=current?.units.find(u=>u.order>open.order&&!u.done)||current?.units.find(u=>!u.done);
  if(next)return next;
  return all.flatMap(v=>v.units).find(d=>!d.done);
}
function showLibrary(){
  const view=pathCourses(),next=nextCourseLesson(view),applied=predictionPool();
  const missed=applied.filter(d=>predictionRecord(d).latest===false);
  const quick=prepGet('round:mix',null);
  const retry=quick&&!quick.finished?'Resume practice':missed.length?'Review '+missed.length+' missed':'Try a mixed set';
  const subject=next?next.pattern:'Review';
  const shown=next?read('placement:reading',null)?'Resume lesson':'Start lesson':'Review takeaways';
  content.innerHTML='<section class="pp course-map">'+
    '<div class="cm-top"><div><p class="eyebrow">Placement prep · 2027</p><h1>Course library</h1></div>'+
    '<div class="pp-actions">'+prepLink('guide','16-week guide')+prepLink('screens','Coding assessments')+'</div></div>'+
    '<div class="cm-leads"><article class="cm-lead pp-hero"><div class="pp-orbit" aria-hidden="true">'+prepIllustration()+'</div>'+
    '<p class="eyebrow">Next lesson · '+esc(subject)+'</p><h2>'+esc(next?.title||'Revisit a tricky concept')+'</h2>'+
    '<p>'+esc(next?.problem||'Bring your own explanation back from memory before opening a solution.')+'</p>'+
    '<div class="pp-actions">'+studioLink(next?.courseURL||'placements/notes',shown)+
    (next?studioLink(next.courseURL.split('/lesson/')[0],'Course outline'):'')+'</div></article>'+
    '<article class="cm-lead cm-practice"><p class="eyebrow">Independent practice</p><h2>Can you explain the result?</h2>'+
    '<p>Predict what changes in a new example, then compare your reasoning with the solution.</p>'+
    '<small>'+applied.filter(d=>predictionRecord(d).latest===true).length+' of '+applied.length+' solved · '+missed.length+' to revisit</small>'+
    '<div class="pp-actions">'+studioLink('workout',retry,true)+studioLink('notes','My notes')+'</div></article></div>'+
    '<div class="cm-tools"><h2 id="cm-count" aria-live="polite"></h2><div class="pp-actions"><input id="cm-search" type="search" aria-label="Find courses and lessons" placeholder="Try deadlock, React or trie">'+
    '<select id="cm-area" aria-label="Filter subjects"><option value="all">All subjects</option>'+view.map(({t})=>'<option value="'+t.id+'">'+esc(t.title)+'</option>').join('')+'</select></div></div>'+
    '<div class="cm-grid" id="cm-results"></div><p class="cm-help">Counts show completed lessons. Cloud Practitioner counts passed topic quizzes. Progress and notes stay in this browser.</p></section>'+recentSection();
  const query=prepEl('cm-search'),area=prepEl('cm-area');
  function update(){
    const data=courseSummary(view,query.value,area.value);
    prepEl('cm-count').textContent=data.count+(data.count===1?' course':' courses');
    prepEl('cm-results').innerHTML=data.html;
  }
  query.oninput=area.onchange=update;
  prepEl('clear-recent')?.addEventListener('click',()=>{recent=[];write('recentCourses',recent);prepEl('clear-recent').closest('.recent-section').remove()});
  update();
}

function appliedTrace(d){
  if(!d.steps)return '';
  return '<div class="ap-trace"><div class="pp-rowhead"><strong>Trace the example</strong><small id="trace-index">Step 1 of 3</small></div>'+
    '<div class="ap-stages">'+[0,1,2].map(i=>'<button type="button" data-trace="'+i+'" aria-pressed="'+(i===0)+'" aria-controls="trace-caption"><span>'+(i+1)+'</span>'+esc(d.steps[i*2])+'</button>').join('')+
    '</div><p id="trace-caption" aria-live="polite">'+esc(d.steps[1])+'</p></div>';
}
function wireTrace(d){
  if(!d.steps)return;
  const buttons=[...document.querySelectorAll('[data-trace]')];
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    prepEl('trace-index').textContent='Step '+(i+1)+' of 3';
    prepEl('trace-caption').textContent=d.steps[2*i+1];
  });
}
