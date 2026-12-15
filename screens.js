const screenStore=key=>'screen-v1:'+key;
const screenRead=key=>prepGet(screenStore(key),null);
function newScreen(key,now){
  return {key,start:now,end:now+CODING_FORMS[key].mins*60000,index:0,answers:{},scores:{},finished:0};
}
function screenSummary(s){
  const tasks=CODING_FORMS[s.key].tasks;
  return {passed:tasks.filter(id=>s.scores[id]===32).length,reported:tasks.filter(id=>Number.isInteger(s.scores[id])).length,
    drafted:tasks.filter(id=>s.answers[id]?.trim()).length,total:tasks.length};
}
function lockScreen(s,now){
  if(!s.finished)s.finished=Math.min(now,s.end);
  return s;
}
function writeScreenAnswer(s,id,body,now){
  if(s.finished||now>=s.end||!CODING_FORMS[s.key].tasks.includes(id))return false;
  if(s.answers[id]!==body)delete s.scores[id];
  s.answers[id]=body;return true;
}
function screenState(s,now=Date.now()){
  if(!s)return 'Start';
  return s.finished||now>=s.end?'Review':'Resume';
}
function screenDeck(){
  return Object.entries(CODING_FORMS).flatMap(([key,m])=>{
    const s=screenRead(key);
    if(!s?.finished)return [];
    return m.tasks.map((id,i)=>{
      const d=screenTask(id);
      return {key:'screen-note/'+id,href:'screens/'+key+'/'+(i+1),title:d.title,pattern:d.topic,group:'decision',question:d.prompt,why:d.why+' '+d.cost+' '+d.variation};
    });
  });
}
function screeningAdvice(){
  const sessions=Object.keys(CODING_FORMS).map(screenRead).filter(Boolean);
  const running=sessions.find(x=>screenState(x)==='Resume');
  if(running)return ['Resume '+CODING_FORMS[running.key].name,'Your saved timer keeps running while this page is closed.','screens/'+running.key,'Resume screen'];
  const last=sessions.sort((a,b)=>b.start-a.start)[0];
  if(last){
    const m=CODING_FORMS[last.key];
    const miss=m.tasks.find(id=>last.scores[id]!==32);
    if(miss){
      const d=screenTask(miss);
      return ['Revisit '+d.title,Number.isInteger(last.scores[miss])?'A test failed. Save the smallest failing example and trace it by hand.':'No completed test report for this problem. Check your draft locally before judging your performance.','screens/'+last.key+'/'+(m.tasks.indexOf(miss)+1),'Review attempt'];
    }
    const next=Object.keys(CODING_FORMS).find(k=>!screenRead(k));
    if(next)return ['Explain a solution before moving on','You recorded 32 passes for every problem in your latest set. Now explain the hardest invariant and its space cost without reading the code.','screens/'+next,'Next fresh set'];
    return ['Practice a live interview','Use one new prompt. Explain the constraints and test your code aloud.','interviews/live','Open live mock'];
  }
  return ['Take a baseline','Use a fresh set without hints. Record what ran, which case failed and which constraint changed your approach.','screens/sprint','Open mixed screen A'];
}
function screenHome(){
  const [heading,desc,path,label]=screeningAdvice();
  const cards=Object.entries(CODING_FORMS).map(([key,m])=>{
    const s=screenRead(key),a=s&&screenSummary(s);
    return `<a class="pp-row" href="${PREP}/screens/${key}"><span class="pp-icon">${icon('code')}</span><span><strong>${m.name}</strong>
      <small>${m.tasks.length} tasks · ${m.mins} min${s?' · '+a.passed+'/'+a.total+' with all checks passing':''}</small></span><span class="pp-state">${screenState(s)}</span></a>`;
  }).join('');
  prepEl('prep-page').innerHTML=prepTitle('Campus and off campus · 2027','Screening practice','Try a timed set in Java, review your first failing input and then practice explaining your choices. These exercises are original. Your invitation determines the real format.')+
    `<div class="pp-grid pp-lead"><section class="pp-hero pp-flow"><div class="pp-orbit" aria-hidden="true">${prepIllustration()}</div><p class="eyebrow">Next session</p><h2>${heading}</h2>${prepText(desc)}${prepLink(path,label)}</section>
    ${prepBox('Before you sit down',prepText('Confirm the eligible graduation batch, allowed language and JDK, time zone, deadline, input format, proctoring and permitted tools in your invitation. A 2027 drive may recruit a later graduating class.')+prepLink('jobs','Track applications'))}</div>
    <div class="pp-grid"><div class="pp-flow">${prepBox('Timed Java screens',`<div class="pp-rows">${cards}</div><small>Use a local JDK 17 or newer. Each problem has two examples and 30 additional checks. Scores come from the test summaries you paste. The clock runs across reloads.</small>`)}
    ${prepBox('Practice by topic',prepText('Open this after a first attempt if you want the problem types to stay hidden. Each untimed version includes a method editor, test file and worked solution.')+
      prepDetail('See all 16 problems',Object.keys(SCREEN_PROBLEMS).map(id=>{const t=screenTask(id);return prepLink('drill/'+id,t.topic+' · '+t.title)}).join('')))}
    </div><div class="pp-flow">${prepBox('Other screening rounds',prepLink('interviews/baseline','Aptitude, CS and debugging')+prepLink('interviews/ownership','Behavioral interview')+prepLink('interviews/live','Live coding')+prepLink('interviews/design','System design')+prepLink('sql','SQL practice')+prepLink('independent/1','16 weekly pairs'))}
    ${prepBox('Use the first five minutes',prepText('Read every prompt. Mark the expected output and input limits. Start with the problem you can finish. Keep a compiling version, test the smallest case, then try a duplicate, a boundary and a large input.')+prepText('When stuck, write a slow correct version and name what it repeats. If you have no new idea after one small trace, move to another task. Save time to run the code again.'))}</div></div>
    ${prepDetail('How this practice was chosen · 14 Dec 2026',prepText('CodeSignal describes a four-question, 70-minute general assessment. The three mixed sets use that pacing. The two 90-minute sets are harder personal drills. The tests, scores and difficulty are local practice choices.')+
      prepExternal('https://support.codesignal.com/hc/en-us/articles/360040370853-What-should-I-expect-when-I-take-the-General-Coding-Assessment-GCA-and-how-is-it-structured','CodeSignal · General Coding Assessment')+
      prepText('Amazon’s student guidance includes problem solving and work styles. Microsoft asks candidates to explain, implement and test their solutions. Practice from the actual role description and use a real contribution when asked about ownership.')+
      readingLinks('career0 career1')+prepText('TCS published a mix of numerical, verbal, reasoning and advanced coding sections for an earlier hiring cycle. This page uses the categories for practice only. Check your own eligibility and instructions.')+
      prepExternal('https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring','TCS · Earlier India hiring pattern'))}
    ${portfolioCards()}`;
}
function screenWalkthrough(d,drill){
  const [,trace,trap]=SCREEN_TRACES[d.id];
  return `<section class="pp-box pp-flow"><p class="eyebrow">Worked solution</p><h2>${esc(d.topic)}</h2>${prepText(d.why)}<h3>Trace it by hand</h3>${prepCode(trace)}<div class="pp-feedback">${esc(trap)}</div><h3>Java method body</h3>${prepCode(d.code)}${prepText(d.cost)}
    ${prepDetail('Interviewer follow-up',prepText(d.variation))}
    <div class="pp-actions">${prepLink(d.lesson,'Review the related lesson')}${drill?'':prepLink('drill/'+d.id,'Retry without a timer')}<button class="pp-btn" id="screen-reference">Download reference</button></div>
    ${notesEditor({id:'screen-note',label:'What I will change next time',placeholder:'First failing case, assumption, correction and time or space cost…'})}</section>`;
}
function screenMetrics(s){
  const m=screenSummary(s);
  return `<div class="guide-metrics"><div><strong>${m.drafted}/${m.total}</strong><small>Drafts</small></div><div><strong>${m.reported}/${m.total}</strong><small>Reports</small></div><div><strong>${m.passed}/${m.total}</strong><small>Full passes</small></div></div>`;
}
function screenArchive(key){
  const list=prepGet('screen-history:'+key,[]);
  if(!list.length)return '';
  return prepDetail('Earlier attempts · '+list.length,list.map(s=>prepDetail(practiceDay(s.start)+' · '+prepClock(s.finished,s.start)+' elapsed',screenMetrics(s)+
    CODING_FORMS[key].tasks.map(id=>prepDetail(screenTask(id).title+' · '+(s.scores[id]===undefined?'No result':s.scores[id]+'/32'),prepCode(s.answers[id]||'No draft')+prepText(s.notes?.[id]||''))).join(''))).join(''));
}
function screenRoom(key,number,drill=false){
  const page=prepEl('prep-page');
  if(!Object.hasOwn(drill?SCREEN_PROBLEMS:CODING_FORMS,key))return screenHome();
  const m=drill?{tasks:[key],name:'Untimed practice'}:CODING_FORMS[key];
  const saveKey=drill?'practice-screen:'+key:screenStore(key);
  let s=prepGet(saveKey,null);
  const save=()=>prepSet(saveKey,s);
  if(drill&&!s)s={start:47,answers:{},scores:{},index:0};
  let timer;
  prepCleanup=()=>clearInterval(timer);
  const start=()=>{
    if(s?.finished){
      const earlier=prepGet('screen-history:'+key,[]);
      const notes=Object.fromEntries(m.tasks.map(id=>[id,read(prepNote('screen-note/'+id),'')]));
      if(!earlier.some(x=>x.start===s.start)&&!prepSet('screen-history:'+key,[{...s,notes},...earlier]))return;
    }
    const fresh=newScreen(key,Date.now());
    if(!prepSet(saveKey,fresh))return;
    s=fresh;render();window.scrollTo(0,0);
  };
  if(!s){
    page.innerHTML=prepLink('screens','All screens')+prepTitle('Java · '+m.tasks.length+' problems',m.name,'You have '+m.mins+' minutes. This set stays open across refreshes. The clock continues if you leave.')+
    prepBox('Set up before starting',prepText('Run java --version in Terminal. Use JDK 17 or later. Download the test file after writing each method. Run it from its folder using the command shown. Paste the final LEARN line into that problem before time expires. Editing a method clears its previous report.')+
      prepText('If you are on a phone, use untimed practice or write your approach here. Missing reports stay unverified. Personal practice results are separate from any official assessment.')+
      '<button id="screen-start" class="pp-btn pp-main">Start timed screen</button>');
    prepEl('screen-start').onclick=start;return;
  }
  if(!drill&&Number.isInteger(Number(number))&&m.tasks[Number(number)-1])s.index=Number(number)-1;
  function expired(){
    if(drill||s.finished||Date.now()<s.end)return false;
    finish();return true;
  }
  function finish(){
    clearInterval(timer);lockScreen(s,Date.now());save();render();window.scrollTo(0,0);
  }
  function render(){
    clearInterval(timer);
    if(expired())return;
    const done=!!s.finished,active=!done&&!drill;
    const id=m.tasks[s.index],d=screenTask(id),seed=s.start;
    const link=prepLink('screens','All screens');
    const choices=m.tasks.map((t,i)=>`<button type="button" class="pp-btn ${s.index===i?'pp-main':''}" ${s.index===i?'aria-current="step"':''} data-problem="${i}">${i+1} · ${Number.isInteger(s.scores[t])?s.scores[t]+'/32':s.answers[t]?.trim()?'Draft':'Empty'}</button>`).join('');
    page.innerHTML=`<div class="pp-rowhead">${link}<small>${m.name} · Java</small></div>`+
      (active?`<div class="pp-clock"><strong role="timer" id="screen-time">${prepClock(s.end)}</strong><button id="screen-finish" class="pp-btn">Finish screen</button></div>
      <section id="finish-confirm" class="pp-box pp-flow" hidden>${prepText('Lock all drafts and results? Unreported methods will be marked unverified.')}<div class="pp-actions"><button class="pp-btn pp-main" id="screen-submit">Submit and review</button><button class="pp-btn" id="screen-continue">Keep working</button></div></section>`:
      done?prepBox((s.finished>=s.end?'Time expired':'Submitted')+' · '+prepClock(s.finished,s.start)+' elapsed',screenMetrics(s)+prepText('Check each problem below. These are local test reports. Missing results are unverified, and small cases cannot establish large-input performance.')):'')+
      (drill?'':`<nav class="pp-actions" aria-label="Problems">${choices}</nav>`)+
      `<div class="pp-grid screen-split"><section class="pp-box pp-flow"><p class="eyebrow">${drill?esc(d.topic):'Problem '+(s.index+1)+' of '+m.tasks.length}</p><h1>${esc(d.title)}</h1>${prepText(d.prompt)}${prepCode('static '+d.signature)}
        ${drill?prepDetail('Give me a hint',prepText(SCREEN_TRACES[id][0])):''}
        <h3>Examples</h3>${d.examples.map(args=>prepCode('solve('+screenArgs(id,args)+')\nreturns '+screeningOracle(id,args))).join('')}
        ${prepDetail('Inspect a test case',`<label>Case number (1–32)<input type="number" min="1" max="32" step="1" id="case-index" value="1"></label><div id="case-out"></div>`)}
      </section>
      <div class="pp-flow"><section class="pp-box pp-flow"><label for="screen-code"><strong>Java method body</strong></label>
        <textarea class="pp-editor" spellcheck="false" autocapitalize="off" id="screen-code" ${done?'readonly':''} placeholder="Write the lines inside solve. java.util.* is available."></textarea>
        <small id="draft-info" role="status"></small>
        <button type="button" class="pp-btn pp-main" id="screen-file">Download my tests</button>
        <div>In the download folder run ${prepCode('java '+id+'.java')}</div>
        <small>Review your code first. Use the actual filename if your browser adds a suffix. The site never executes or uploads your Java.</small>
        ${done?'':`<label>Paste the final LEARN line<input id="screen-report" placeholder="LEARN …" autocomplete="off" spellcheck="false"></label><button class="pp-btn" id="screen-check">Record test result</button>`}
        <div role="status" id="screen-score"></div></section></div></div>`+
      (done||drill?(drill?prepDetail('Reveal the worked solution',screenWalkthrough(d,true)):screenWalkthrough(d,false)):'')+
      (done?`<div class="pp-actions">${prepLink('screens','Choose another set')}<button id="screen-retake" class="pp-btn">Retake with new test cases</button></div>
        <div id="scr-again" hidden class="pp-flow">${prepText('Your previous work will stay in history. The statements repeat, so treat this as a retry.')}<button class="pp-btn" id="scr-start">Start next attempt</button></div>${screenArchive(key)}`:'');
    page.querySelectorAll('[data-problem]').forEach(b=>b.onclick=()=>{
      if(expired())return;s.index=Number(b.dataset.problem);save();
      history.replaceState(history.state,'',PREP+'/screens/'+key+'/'+(s.index+1));render();window.scrollTo(0,0);
    });
    const editor=prepEl('screen-code'),report=prepEl('screen-report'),draft=prepEl('draft-info');
    editor.value=s.answers[id]||'';
    const display=()=>{
      const result=s.scores[id];
      prepEl('screen-score').textContent=Number.isInteger(result)?result+'/32 checks passed'+(result===32?' · Now explain why.':' · Find the first failing case in Terminal.'):'No test report recorded.';
      prepEl('screen-file').disabled=!editor.value.trim();
      const step=page.querySelector('[data-problem][aria-current="step"]');
      if(step)step.textContent=(s.index+1)+' · '+(Number.isInteger(result)?result+'/32':editor.value.trim()?'Draft':'Empty');
    };
    display();
    if(!done){
      editor.oninput=()=>{
        if(expired())return;
        if(drill){s.answers[id]=editor.value;delete s.scores[id]}
        else if(!writeScreenAnswer(s,id,editor.value,Date.now())){finish();return}
        report.value='';draft.textContent=save()?'Draft saved in this browser.':'Unable to save.';display();
      };
      prepEl('screen-check').onclick=()=>{
        if(expired())return;
        const count=readScreenReport(id,seed,editor.value,report.value);
        if(count===null){prepEl('screen-score').textContent='This line does not match the current draft. Download your tests again and paste the final LEARN line.';return}
        s.scores[id]=count;save();display();
      };
    }
    prepEl('screen-file').onclick=()=>{if(!expired())prepDownload(id+'.java',screenJava(id,seed,editor.value))};
    const index=prepEl('case-index');
    const inspect=()=>{
      const args=screenSamples(id,seed)[Number(index.value)-1];
      prepEl('case-out').innerHTML=args?prepCode('solve('+screenArgs(id,args)+')\nExpected '+screeningOracle(id,args)):prepText('Choose a whole number from 1 to 32.');
    };
    index.oninput=inspect;inspect();
    if(done||drill){
      wireNotes(prepNote('screen-note/'+id),'screen-note');
      prepEl('screen-reference').onclick=()=>prepDownload('solution-'+id+'.java',screenJava(id,seed,d.code));
    }
    if(done){
      prepEl('screen-retake').onclick=()=>{prepEl('scr-again').hidden=false;prepEl('scr-start').focus()};
      prepEl('scr-start').onclick=()=>{history.replaceState(history.state,'',PREP+'/screens/'+key);start()};
    }else if(active){
      prepEl('screen-finish').onclick=()=>{if(expired())return;prepEl('finish-confirm').hidden=false;prepEl('screen-continue').focus()};
      prepEl('screen-continue').onclick=()=>{prepEl('finish-confirm').hidden=true;prepEl('screen-finish').focus()};
      prepEl('screen-submit').onclick=finish;
      timer=setInterval(()=>{if(!expired())prepEl('screen-time').textContent=prepClock(s.end)},400);
    }
  }
  render();
}
