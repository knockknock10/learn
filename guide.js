// The roadmap is a suggested order. Employer and campus deadlines vary.
const STUDY_PATHS=[
  ['Start here','Practice in Java, then reason about data and the operating system. Keep doing new problems while you work on the project.',
   ['backend/java','dsa/fundamentals','dsa/patterns','backend/databases','devops/linux','dsa/advanced']],
  ['Backend interviews','Follow a request from an API to a database and an asynchronous worker. Draw the failure path before adding another service.',
   ['backend/apis','system-design/fundamentals','system-design/lld','system-design/hld','devops/cicd']],
  ['Platform engineering','Use your Camel K work to explain deployments and recovery. Prioritize these for cloud and infrastructure roles.',
   ['backend/go','devops/docker','devops/kubernetes','devops/terraform']],
  ['Cloud','Start with one PDF upload. For CLF-C02, use the complete exam track and its study check. The architecture course is a design workshop.',
   ['aws/fundamentals','aws/cloud-practitioner','aws/solutions-architect']],
  ['Full-stack option','Build the client for a placement tracker. Follow this sequence when a target role needs frontend work or you need a demo for the API.',
   ['frontend/web','frontend/javascript','frontend/typescript','frontend/react']]
];
const PRACTICE_GATES=[
  ['Coding under time pressure','Finish two unfamiliar problems in 70 minutes on three separate days. For each, explain the invariant, complexity and one test that would catch a wrong solution.','independent/1','Open the weekly pair'],
  ['SQL and CS fundamentals','Write a join and a window query from memory. Explain how concurrent submissions can duplicate a record, and where you would enforce the rule.','sql','Run a query'],
  ['One defensible project','Reproduce a failure in your chosen project. Show the original state, triggering input, expected result, actual result, a test and one limitation.','portfolio','Pick a project'],
  ['Two ownership stories','Give two 90-second answers from your own work. Distinguish your contribution, the reviewer’s input and the exact evidence that settled a design choice.','story/mount','Rehearse a contribution'],
  ['Campus and direct applications','Check eligibility and dates in the placement portal. Save three suitable direct openings and tailor one résumé to the strongest fit. Track the stage and next action for each.','jobs','Review applications']
];
function guideCount(key){
  if(key===CLF_CURRICULUM.course){
    const topics=allTopics();
    return topics.filter(x=>passed(x.topic.id)).length+' / '+topics.length+' quizzes passed';
  }
  return studioRows(key).filter(d=>prepDone(d.key)).length+' / '+studioRows(key).length+' guided lessons';
}
function guideResults(text='',filter='all'){
  const words=text.trim().toLowerCase().split(/\s+/);
  return STUDY_PATHS.map(([title,context,keys],i)=>{
    if(filter!=='all'&&String(i)!==filter)return '';
    const results=keys.map(key=>{
      const {t,c}=courseList.find(({t,c})=>courseKey(t,c)===key);
      const clf=key===CLF_CURRICULUM.course;
      const [goal,baseIds,...units]=clf?['Learn the four exam domains, practice service choices and take two timed exams.','aws0 aws1']:STUDIOS[key];
      const ids=clf?baseIds:baseIds+' '+APPLIED_READING[key];
      const titles=ids.split(' ').map(id=>READING[id][0]);
      const terms=[c.title,t.title,title,key,goal,...titles,STUDY_MODELS[key]?.title,...(clf?[]:COURSE_FINALS[key][0]),...units.flat(),...(clf?[]:studioRows(key).map(u=>u.title+' '+u.idea)),...(clf?allTopics().map(x=>x.topic.title):[])].join(' ').toLowerCase();
      if(!words.every(w=>terms.includes(w)))return '';
      return `<article class="pp-flow guide-course"><div class="pp-rowhead"><h3><a href="#${key}">${esc(c.title)}</a></h3><small>${guideCount(key)}</small></div>
        <p>${esc(goal)}</p>
        <div class="pp-actions">${studioLink(key,'Open '+c.title)}${clf?studioLink(key+'/resources','Study check'):studioLink(key+'/practice',key==='backend/java'?'Java output lab':'Practice')}</div>
        ${prepDetail('Reading list · '+titles.length,readingLinks(ids))}</article>`;
    }).join('');
    return results?prepBox(title,prepText(context)+`<div class="guide-grid">${results}</div>`):'';
  }).join('')||prepText('No courses match. Try a language, a service or a different focus.');
}
function placementGuide(){
  const w=PREP_WEEKS.find(x=>x.n===prepGet('activeWeek',null))?.n||1;
  const page=prepEl('prep-page');
  const attempts=independentSummary();
  const phases=[
    ['01–04','Get a baseline','Run the Java and SQL exercises. Try a timed campus screen. Keep your eligibility, résumé and off-campus list current from week one.'],
    ['05–08','Build the backend','Choose one database constraint and write a test that would catch its removal. Explain the request from HTTP to durable storage. Take assessment A.'],
    ['09–12','Measure a failure','Reproduce one failure on the selected project using synthetic data. Compare the same workload before and after a change. Rehearse your design and take assessment B.'],
    ['13–16','Rehearse interviews','Ask someone to run the project from your instructions. Practice one full interview loop, redo misses and use actual application results to choose your next focus.']
  ];
  page.innerHTML=prepTitle('Semester 6 · Campus and off campus','Your 2027 study guide','Start with Java, SQL and one project you can explain under questioning. Use Branchline for a working code example. Keep Convergence Guard as a design discussion until you have a runnable test.')+
    `<div class="pp-grid pp-lead">
      <section class="pp-hero pp-flow"><div class="pp-orbit" aria-hidden="true">${prepIllustration()}</div>
        <p class="eyebrow">Week ${String(w).padStart(2,'0')} · 16-week plan</p><h2>Can you solve it without a hint?</h2>
        <p>Work through the guided pair. Then try two unfamiliar problems under a timer. Save the first point where your reasoning broke.</p>
        <div class="pp-actions">${prepLink('plan/'+w,'Open week '+w)}${prepLink('independent/'+w,'Independent practice')}</div></section>
      ${prepBox('Practice record',`<div class="guide-metrics"><div><strong>${attempts.count}/32</strong><small>Attempted</small></div><div><strong>${attempts.solo}</strong><small>Solved unaided</small></div><div><strong>${attempts.due.length}</strong><small>Retries due</small></div></div>`+
        prepText(attempts.advice)+`<div class="pp-actions">${attempts.due.length?prepLink('independent/'+attempts.due[0].week,'Redo a miss'):prepLink('notes','Review notes')}${studioLink('aws/cloud-practitioner/resources','AWS study check')}</div>`)}
    </div>
    <div class="pp-actions">${studioLink('library','All courses',true)}${studioLink('workout','Mixed practice')}${prepLink('screens','Screening practice')}${prepLink('interviews/baseline','30-minute diagnostic')}${prepLink('interviews','Mock interviews')}</div>
    ${portfolioCards()}
    ${prepDetail('My next practice session',nextPractice())}
    ${prepDetail('How to spend the next 16 weeks',prepText('Budget 10 hours per week as a starting point. Give four hours to coding, two to CS and SQL, two to your project and two to interviews and applications. Adjust this around exams and actual recruitment dates.')+
      phases.map(([range,title,task],i)=>`<div class="pp-task"><h3>Weeks ${range} · ${title}</h3>${prepText(task)}${prepLink('plan/'+(i*4+1),'Open week '+(i*4+1))}</div>`).join(''))}
    ${prepDetail('What can you prove in an interview?',prepText('These are personal practice targets. Check each one when you have evidence. This checklist is independent of employer selection criteria.')+
      PRACTICE_GATES.map(([title,task,path,label],i)=>`<section class="pp-task"><h3>${title}</h3>${prepTick('gate/'+i,task)}${prepLink(path.replace('independent/1','independent/'+w),label)}</section>`).join('')+
      notesEditor({id:'guide-proof',label:'Evidence I can show',placeholder:'Keep the link or command, what you measured, and what you personally changed. Leave out confidential information.'}))}
    ${prepDetail('Campus placements and direct applications',`<h3>Before a campus drive</h3>
      <p>Check the batch, branch, CGPA, backlog rules, test date and offer policy on your placement portal. Save the exact notice. Use the employer’s published format to decide whether to add aptitude, coding or a live interview rehearsal.</p>
      <div class="pp-actions">${prepLink('interviews/campus','Campus screen')}${prepLink('interviews/live','Coding interview')}</div>
      <h3>For each direct application</h3><p>Confirm graduation year, location, start date and work authorization on the employer’s listing. Pick one responsibility, match it to your own code and put that evidence near the top of your résumé. Apply through the official channel.</p>
      <div class="pp-feedback">For a role asking about reliability, start with a failure you reproduced. Describe what happened to the old worker after its lease expired, show the failing test and explain which duplicate effects are still possible.</div>
      <p>If eligible applications seldom reach a screen, review the match and résumé. If you reach assessments but run out of time, compare recent attempts for the step you lose time on. If interviews stall, reconstruct the first follow-up you could not answer.</p>
      ${prepLink('jobs','Track the next action')}${readingLinks('career4 career0 career1')}`)}
    ${prepDetail('Open source and GSoC 2027',`<p>Start with a codebase you already understand. Use Camel K as your first candidate. Check the official 2027 organization list, eligibility rules and dates when available. Keep a second project only if you have time for its review cycle.</p>
      <h3>Prepare a small technical proposal</h3>
      <ol><li>Read the project’s contribution policy and current maintainer discussion. Reproduce one issue on a known commit.</li>
      <li>Record the current behavior, expected behavior and the smallest failing test. Identify what would fall outside your change.</li>
      <li>Compare two approaches and explain a trade-off. Break the chosen approach into independently testable milestones, including documentation and time for review.</li>
      <li>Practice a two-minute walkthrough. Name a decision you changed after feedback and show the diff that records it.</li></ol>
      <div class="pp-actions">${prepLink('story/rollback','Rehearse Camel K')}${prepLink('interviews','All contribution stories')}</div>
      ${readingLinks('career2 career3 extras3 extras2')}`)}
    <div class="pp-rowhead"><h2>Courses and references</h2><small>22 courses · 5 paths</small></div>
    <div class="pp-actions"><input type="search" id="guide-q" aria-label="Search courses and resources" placeholder="Search Java, React, queues…">
      <select id="guide-area" aria-label="Choose a focus"><option value="all">All paths</option>${STUDY_PATHS.map(([title],i)=>`<option value="${i}">${title}</option>`).join('')}</select></div>
    <div id="guide-results" class="pp-flow"></div>`;
  const refresh=()=>{prepEl('guide-results').innerHTML=guideResults(prepEl('guide-q').value,prepEl('guide-area').value)};
  prepEl('guide-q').oninput=refresh;
  prepEl('guide-area').onchange=refresh;
  prepWireTicks();
  wireNotes(prepNote('guide'),'guide-proof');
  refresh();
}
function nextPractice(){
  const baseline=prepGet('mock:baseline',null);
  const project=weeklyTrack(),link=weeklyProject(PREP_WEEKS[0],project);
  const [heading,description,target,label]=screeningAdvice();
  const sql=SQL_DRILLS.filter(d=>prepGet('sql3:'+d.id,false)).length;
  const latest=Object.keys(CODING_FORMS).map(screenRead).filter(s=>s?.finished);
  const passed=latest.reduce((n,s)=>n+screenSummary(s).passed,0);
  const evidence=project==='queue'?!!read(prepNote('project'),'').trim():!!read(prepNote('portfolio-proof/'+project),'').trim();
  const diagnostic=baseline?.done?diagnosticGroups(baseline.answers)[0]:null;
  const [weak,g]=diagnostic||[];
  const route=diagnostic?{Quantitative:'interviews/campus',Reasoning:'interviews/campus2',Communication:'interviews/ownership','CS fundamentals':'cs',Debugging:'interviews/debug'}[weak]:'interviews/baseline';
  const done=g&&g.total===g.right;
  const blocks=[
    [!g?'Establish a baseline':done?'Practice a live follow-up':'Work on '+weak,!g?'Take the 30-minute diagnostic once without hints. Then explain the first mistake and write a new example.':done?'Every diagnostic answer was correct. Check that you can explain a cold problem while writing runnable code.':g.right+' of '+g.total+' correct in this section. Revisit a missed or skipped question, then test it on a different input.',done?'interviews/live':route,'Practice the next round'],
    [heading,description+' Latest submitted sets have '+passed+' complete problem passes from local reports across '+latest.length+' of 5 sets.',target,label],
    ['SQL · '+sql+' of 10 passed on all datasets',sql<10?'Write a query from scratch. Before running it, predict how a duplicate match or a missing row affects the result.':'Redo a join and ranking query with the editor cleared. Explain ties and where a filter should go.','sql','Open SQL lab'],
    [link.name+' · '+(evidence?'Evidence notes saved':'Evidence to collect'),evidence?'Rehearse the claim from memory. Give the limitation before the interviewer has to ask.':'Record one input, the exact result and what you can prove. For a proposed design, mark the behavior you still need to implement.',link.route,'Practice this project'],
    ['Applications · '+prepGet('jobs',[]).length+' tracked','Check one campus notice and one direct opening for your actual graduation year. Pick the project that best answers the role requirements. Save the next action in Applications.','jobs','Open applications']
  ];
  return prepText('Use your own results to decide what to do today. Include the application check even on a study day. These local counts do not estimate a hiring percentile.')+blocks.map(([title,body,url,action])=>'<section class="pp-task"><h3>'+esc(title)+'</h3>'+prepText(body)+prepLink(url,action)+'</section>').join('');
}
