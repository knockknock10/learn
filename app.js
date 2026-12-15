const ICONS={
 cloud:'<path d="M7 19h11a4 4 0 0 0 .4-8A6.5 6.5 0 0 0 6 10.3 4.4 4.4 0 0 0 7 19Z"/><path d="M8 15h8m-4-3v6"/>',
 nodes:'<rect x="9" y="2" width="6" height="6" rx="1.4"/><rect x="2" y="16" width="6" height="6" rx="1.4"/><rect x="16" y="16" width="6" height="6" rx="1.4"/><path d="M12 8v4M5 16v-4h14v4"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7 12 2Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
 server:'<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6"/>',
 browser:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01M10 12l-3 3 3 3m4-6 3 3-3 3"/>',
 terminal:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="m6 8 4 4-4 4m7 1h5"/>',
 code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
 database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
 network:'<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="8" height="6" rx="1"/><rect x="14" y="16" width="8" height="6" rx="1"/><path d="M12 8v4m-6 4v-4h12v4"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8"/><path d="m10 9 1.4 1.4L14 7.8"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
 moon:'<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 book:'<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0 0 4h14M4 19a2 2 0 0 1 2-2h14M8 7h8m-8 4h6"/>',
 bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z"/>'
};
const icon=(key)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[key]||ICONS.book)+'</svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('learn:'+key))??fallback}catch{return fallback}};
const write=(key,val)=>{try{localStorage.setItem('learn:'+key,JSON.stringify(val));return true}catch{return false}};
const catalog=CATALOG, courseKey=(t,c)=>t.id+'/'+c.id, courseLink=(t,c)=>'#'+courseKey(t,c), findTrack=id=>catalog.find(t=>t.id===id), courseList=catalog.flatMap(t=>t.courses.map(c=>({t,c})));
let saved=read('savedCourses',[]);if(!Array.isArray(saved))saved=[];saved=saved.filter(k=>courseList.some(({t,c})=>courseKey(t,c)===k));
let oldSaved=read('saved',[]);if(!Array.isArray(oldSaved))oldSaved=[];let theme=read('libraryTheme','light');
const content=document.getElementById('content'),themeButton=document.getElementById('theme-toggle');
function applyTheme(){document.documentElement.dataset.theme=theme;themeButton.innerHTML=icon(theme==='dark'?'sun':'moon');themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme')}
applyTheme();themeButton.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';write('libraryTheme',theme);applyTheme()});
// The home page lists every course. Course bookmarks keep their original destinations.
const startRoute=document.querySelector('meta[name="learn-start-route"]')?.content;
if(!location.hash&&startRoute)history.replaceState(null,'','#'+startRoute);
const arrow=()=>'<span class="arrow">'+icon('arrow')+'</span>';
function route(){const parts=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);if(!parts.length||['overview','library','main-content'].includes(parts[0]))return {page:'library'};if(parts[0]==='workout'&&parts.length===1)return {page:'workout'};if(parts[0]==='placements')return {page:'placements',path:parts.slice(1)};if(parts[0]==='course')return {page:'course',t:catalog[0],c:catalog[0].courses[1],tab:'learn'};if(parts[0]==='notes'||parts[0]==='revision')return {page:parts[0]};const t=findTrack(parts[0]);if(!t)return {page:'not-found'};if(!parts[1])return {page:'track',t};const c=t.courses.find(c=>c.id===parts[1]);if(!c)return {page:'not-found'};const tab=parts[2]||'learn';
if(STUDIOS[courseKey(t,c)]){
  if(tab==='lesson'&&studioRows(courseKey(t,c)).some(d=>String(d.index)===parts[3])&&parts.length===4)return {page:'course',t,c,tab,number:Number(parts[3])};
  if(parts.length>3||!['learn','revision','practice','notes','challenge','problems'].includes(tab))return {page:'not-found'};
  return {page:'course',t,c,tab};
}
if(courseKey(t,c)===CLF_CURRICULUM.course&&tab==='notes'&&parts[3]){const topic=allTopics().find(entry=>entry.topic.id===parts[3])?.topic;return topic?{page:'course',t,c,tab,topic}:{page:'not-found'}}if(courseKey(t,c)===CLF_CURRICULUM.course&&['week','topic','quiz','reference','checkpoint'].includes(tab)){const week=CLF_CURRICULUM.weeks.find(w=>w.id===parts[3])??(parts[3]===CLF_MOCK_B.id?CLF_MOCK_B:null);const topic=CLF_CURRICULUM.weeks.flatMap(w=>(w.topics||[]).map(v=>({w,v}))).find(x=>x.v.id===parts[3]);if(['topic','quiz','reference'].includes(tab)&&topic)return {page:'course',t,c,tab,w:topic.w,topic:topic.v};if(tab==='week'&&week&&week!==CLF_MOCK_B)return {page:'course',t,c,tab,w:week};if(tab==='checkpoint'&&week?.checkpoint)return {page:'course',t,c,tab,w:week};return {page:'not-found'}}if(courseKey(t,c)===CLF_CURRICULUM.course&&['compare','exams','coverage','resources'].includes(tab))return {page:'course',t,c,tab};if(!['learn','revision','practice','quizzes','notes','module','challenge'].includes(tab))return {page:'not-found'};const m=tab==='module'?(c.modules||[]).find(m=>m.id===parts[3]):null;if(tab==='module'&&!m)return {page:'not-found'};return {page:'course',t,c,tab,m}}
function breadcrumb(items){return '<div class="breadcrumb" aria-label="Breadcrumb">'+items.map((v,i)=>i===items.length-1?'<span aria-current="page">'+esc(v[0])+'</span>':'<a href="'+v[1]+'">'+esc(v[0])+'</a>'+icon('chevron')).join('')+'</div>'}
function searchBox(placeholder){return '<label class="search">'+icon('search')+'<input type="search" id="search" placeholder="'+esc(placeholder)+'" aria-label="'+esc(placeholder)+'"></label>'}
const TECH_LOGOS={'aws/fundamentals':['aws'],'aws/cloud-practitioner':['aws'],'aws/solutions-architect':['aws'],'backend/go':['go'],'backend/java':['java'],'frontend/web':['html','css'],'frontend/javascript':['javascript'],'frontend/typescript':['typescript'],'frontend/react':['react'],'devops/linux':['linux'],'devops/docker':['docker'],'devops/kubernetes':['kubernetes'],'devops/terraform':['terraform']};
function cover(t){return '<img class="cover-art" src="assets/covers/'+t.id+'.svg" alt="" width="480" height="172" decoding="async">'}
function logosFor(t,c){const logos=TECH_LOGOS[c?courseKey(t,c):t.id+'/fundamentals'];return logos?logos.map(id=>'<img class="tech-logo" src="assets/logos/'+id+'.svg" alt="" width="64" height="64" decoding="async">').join(''):''}
let recent=read('recentCourses',[]);if(!Array.isArray(recent))recent=[];recent=recent.filter(k=>courseList.some(({t,c})=>courseKey(t,c)===k)).slice(0,5);
function rememberCourse(t,c){const key=courseKey(t,c);if(recent[0]===key)return;recent=[key,...recent.filter(k=>k!==key)].slice(0,5);write('recentCourses',recent)}
function recentSection(){const items=recent.map(k=>courseList.find(({t,c})=>courseKey(t,c)===k)).filter(Boolean);return items.length?'<section class="recent-section"><div class="section-heading"><h2>Recently opened</h2><button type="button" class="text-button" id="clear-recent">Clear history</button></div><div class="recent-grid">'+items.map(({t,c})=>'<a class="recent-card '+t.id+'" href="'+courseLink(t,c)+'"><span class="recent-mark">'+(logosFor(t,c)||icon(c.icon))+'</span><span class="recent-text"><strong>'+esc(c.title)+'</strong><small>'+esc(t.title)+'</small></span>'+arrow()+'</a>').join('')+'</div></section>':''}
function courseCard(t,c){return '<a class="card course-card '+t.id+'" href="'+courseLink(t,c)+'"><div class="visual course-visual">'+cover(t)+'<span class="tech-tile">'+(logosFor(t,c)||icon(c.icon))+'</span></div><div class="card-body"><h3>'+esc(c.title)+'</h3><p>'+esc(c.description)+'</p><div class="card-bottom"><span>'+(courseKey(t,c)===CLF_CURRICULUM.course?CLF_CURRICULUM.weeks.filter(w=>w.topics?.length).length+' weeks available':studioRows(courseKey(t,c)).length+' guided lessons')+'</span>'+arrow()+'</div></div></a>'}
const empty=(title,description,graphic='book')=>'<div class="empty">'+icon(graphic)+'<h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></div>';
function grid(items){return '<div class="grid">'+items.join('')+'</div>'}
function wireSearch(fn){const s=document.getElementById('search');s?.addEventListener('input',()=>{document.getElementById('results').innerHTML=fn(s.value)})}
function showTrack(t){const result=(q='')=>{const matches=t.courses.filter(c=>(c.title+' '+c.description).toLowerCase().includes(q.trim().toLowerCase()));return matches.length?grid(matches.map(c=>courseCard(t,c))):empty('No matching courses','Try a different search.','search')};content.innerHTML=breadcrumb([['Library','#library'],[t.title]])+'<div class="heading"><div class="track-header '+t.id+'"><div class="track-icon">'+(logosFor(t)||icon(t.icon))+'</div><div><h1>'+esc(t.title)+'</h1><p class="subtitle">'+esc(t.description)+'</p></div></div>'+searchBox('Search courses')+'</div><div class="section-heading"><h2>Courses</h2><span>'+t.courses.length+' courses</span></div><div id="results">'+result()+'</div>';wireSearch(result)}
function notesEditor({id='note',label='Your notes',placeholder='Write a summary, questions or things to revisit…'}={}){
 return '<label for="'+esc(id)+'" class="notes-label">'+esc(label)+'</label><textarea id="'+esc(id)+'" placeholder="'+esc(placeholder)+'" aria-describedby="'+esc(id)+'-status"></textarea><p class="note-status muted" id="'+esc(id)+'-status" role="status">Stored in this browser only.</p>';
}
function wireNotes(key,id='note',onEdit){
 const editor=document.getElementById(id);
 if(!editor)return;
 const value=read(key,'');
 editor.value=typeof value==='string'?value:'';
 const status=document.getElementById(id+'-status');
 editor.addEventListener('input',()=>{
  status.textContent=write(key,editor.value)?'Saved on this device.':'Unable to save on this device.';
  onEdit?.();
 });
}
function showCourse(r){
 const {t,c,tab,number}=r;
 rememberCourse(t,c);
 const key=courseKey(t,c);
 if(key===CLF_CURRICULUM.course)return showLearningCourse(r);
 const base=courseLink(t,c),activeTab=tab==='lesson'?'learn':['challenge','problems'].includes(tab)?'practice':tab;
 const links=[['Learn','learn'],['Revision','revision'],['Practice','practice'],['Notes','notes']];
 const units=studioRows(key);
 content.innerHTML=breadcrumb([['Library','#library'],[t.title,'#'+t.id],[c.title]])+
   `<div class="course-header ${t.id}"><div class="track-icon">${logosFor(t,c)||icon(c.icon)}</div>
    <div class="title-wrap"><h1>${esc(c.title)}</h1><p class="subtitle">${esc(c.description)}</p></div>
    <button class="button" id="save-course" aria-pressed="${saved.includes(key)}">${icon('bookmark')}${saved.includes(key)?'Saved':'Save course'}</button></div>
    <div class="course-shell">${courseOutline(key,units,number,tab)}<article class="panel"><div class="tabs" aria-label="Course sections">
       ${links.map(([label,id])=>`<a href="${base}${id==='learn'?'':'/'+id}" ${activeTab===id?'aria-current="page"':''}>${label}</a>`).join('')}
    </div><div class="pp pp-flow"><p role="alert" id="prep-error"></p>${studioContent(key,tab,number)}</div></article></div>`;
 document.getElementById('save-course').addEventListener('click',e=>{const b=e.currentTarget;saved=saved.includes(key)?saved.filter(k=>k!==key):[...saved,key];const ok=write('savedCourses',saved);b.setAttribute('aria-pressed',String(saved.includes(key)));b.innerHTML=icon('bookmark')+(saved.includes(key)?'Saved':'Save course');if(!ok)b.title='Saved for this session only';});
 wireStudio(key,tab,number);
}
function showRevision(){const items=courseList.filter(({t,c})=>saved.includes(courseKey(t,c))),legacy=catalog[0].courses[1].modules.filter(m=>oldSaved.includes(m.id));content.innerHTML='<div class="heading"><div><p class="eyebrow">Your library</p><h1>Revision</h1><p class="subtitle">Return to the courses and topics you have saved.</p><a href="#placements/notes" class="pp-link">Review placement topics</a></div></div>'+(items.length?grid(items.map(({t,c})=>courseCard(t,c))):empty('No saved courses yet','Open a course and select Save course to keep it here.','bookmark'))+(legacy.length?'<h2 class="section-heading">Previously saved domains</h2><div class="panel">'+legacy.map((m,i)=>'<a class="module-row" href="#aws/cloud-practitioner/module/'+m.id+'"><span class="module-index">'+(i+1)+'</span><span>'+esc(m.title)+'</span>'+arrow()+'</a>').join('')+'</div>':'')}
function showNotes(){openStudyBook()}
function render(){prepCleanup();prepCleanup=()=>{};const r=route(),nav=['revision','placements','notes'].includes(r.page)?r.page:'library';document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(r.page==='placements'){showPrep(r.path);return}if(r.page==='workout')showMixed();else if(r.page==='library')showLibrary();else if(r.page==='track')showTrack(r.t);else if(r.page==='course')showCourse(r);else if(r.page==='revision')showRevision();else if(r.page==='notes')showNotes();else content.innerHTML=breadcrumb([['Library','#library'],['Not found']])+empty('Page not found','Return to the library to choose a course.');document.title=(r.c?.title||r.t?.title||({library:'Course library',workout:'Independent practice',revision:'Revision',notes:'Study notes'}[r.page]||'Not found'))+' — learn.'}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);document.getElementById('main-content').focus({preventScroll:true})});render();
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();document.getElementById("main-content").focus()});
/* Fast navigation from any page. */
const quick=document.getElementById('quick-dialog'),quickInput=document.getElementById('quick-input'),quickResults=document.getElementById('quick-results'),quickOpen=document.getElementById('quick-open');
document.getElementById('quick-icon').innerHTML=icon('search');document.getElementById('quick-search-icon').innerHTML=icon('search');
function quickMatches(query){const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return courseList.filter(({t,c})=>words.every(word=>(t.title+' '+c.title+' '+c.description).toLowerCase().includes(word)))}
function renderQuick(){const q=quickInput.value.trim(),all=quickMatches(q),items=q?all.slice(0,22):[...recent.map(k=>courseList.find(({t,c})=>courseKey(t,c)===k)),...courseList.filter(({t,c})=>!recent.includes(courseKey(t,c)))].filter(Boolean).slice(0,8);quickResults.innerHTML=(items.length?'<p class="quick-caption">'+(q?(all.length+' matching courses'):(recent.length?'Recent and suggested courses':'Suggested courses'))+'</p>'+items.map(({t,c})=>'<a class="quick-result '+t.id+'" href="'+courseLink(t,c)+'"><span class="recent-mark">'+(logosFor(t,c)||icon(c.icon))+'</span><span class="recent-text"><strong>'+esc(c.title)+'</strong><small>'+esc(t.title)+'</small></span>'+icon('chevron')+'</a>').join(''):empty('No matching courses','Try another search.','search'))}
function openQuick(){if(quick.open)return;quickInput.value='';renderQuick();quick.showModal();quickInput.focus()}
quickOpen.addEventListener('click',openQuick);document.getElementById('quick-close').addEventListener('click',()=>quick.close());quickInput.addEventListener('input',renderQuick);
quickInput.addEventListener('keydown',e=>{const first=quickResults.querySelector('a');if(first&&e.key==='Enter'){e.preventDefault();first.click()}else if(first&&e.key==='ArrowDown'){e.preventDefault();first.focus()}});
quickResults.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;quick.close();if(a.hash===location.hash){e.preventDefault();render();document.getElementById('main-content').focus()}});
quick.addEventListener('click',e=>{if(e.target===quick){const r=quick.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)quick.close()}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openQuick()}});
document.querySelector('.quick-button kbd').textContent=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K';
