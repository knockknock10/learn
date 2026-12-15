// Mixed recall revisits course questions, keeping lesson completion independent.
function unitCheckStart(key,ids,round=1){
  return {ids,round,choice:{},submitted:false,key};
}
function unitCheckScore(units,state){
  const used=units.filter(u=>state.ids.includes(u.index));
  const missed=used.filter(u=>state.choice[u.index]!==u.correct);
  return {size:used.length,missed,correct:used.length-missed.length};
}
function courseCheckPanel(key){
  return `<section class="pp-box pp-flow course-check"><p class="eyebrow">Mixed recall</p><h3>Can you still explain it?</h3>
    <p>Revisit the lesson questions with the options rearranged. Check your reasoning after submitting the whole set. Your lesson record stays separate.</p>
    <div class="pp-flow" id="course-test"></div></section>`;
}
function wireCourseCheck(key){
  const area=prepEl('course-test');
  if(!area)return;
  const units=studioRows(key),ids=units.map(d=>d.index),storage='checkpoint:'+key;
  let state=prepGet(storage,null);
  const show=()=>{
    const start=list=>{
      state=unitCheckStart(key,list,(state?.round||0)+1);
      prepSet(storage,state);
      show();
      area.querySelector('legend')?.focus();
    };
    if(!state){
      area.innerHTML=`<button class="pp-btn pp-main" id="test-start">Start ${ids.length} questions</button>`;
      prepEl('test-start').onclick=()=>start(ids);
      return;
    }
    const {size,missed,correct}=unitCheckScore(units,state);
    const questions=state.ids.map(id=>units.find(u=>u.index===id));
    const label=size===ids.length?'Full set':state.ids.every(n=>n<101)&&size===PATH_LESSONS[key].length?'Earlier set':'Retry set';
    if(state.submitted){
      area.innerHTML=`<h3 tabindex="-1" id="test-score">${correct} / ${size} correct · ${label}</h3>`+
        questions.map(d=>{
          const isMiss=missed.includes(d);
          return prepDetail((isMiss?'Review · ':'Correct · ')+d.title,prepText(d.question)+
            (isMiss?prepText('You chose “'+d.choices[state.choice[d.index]]+'”.'):'')+
            prepText('Best answer — '+d.choices[d.correct])+prepText(d.why)+studioLink(d.courseURL,'Revisit lesson'),isMiss);
        }).join('')+
        `<div class="pp-actions">${missed.length?'<button class="pp-btn pp-main" id="test-wrong">Retry missed questions</button>':''}<button class="pp-btn" id="test-all">Full set · ${ids.length} questions</button>${studioLink(key+'/revision','Study takeaways')}</div>`;
      prepEl('test-all').onclick=()=>start(ids);
      if(missed.length)prepEl('test-wrong').onclick=()=>start(missed.map(d=>d.index));
      return;
    }
    area.innerHTML=`<form class="pp-flow"><div class="pp-flow">${questions.map((d,i)=>{
      const offset=1+(i+state.round)%2;
      const options=[0,1,2].map(j=>(j+offset)%3);
      return `<fieldset class="pp-task"><legend tabindex="-1">${i+1}. ${esc(d.question)}</legend>${prepText(d.problem)}${prepDetail('Show example for context',prepCode(d.example))}${options.map(j=>`<label class="pp-check pp-option"><input type="radio" required name="q${d.index}" data-q="${d.index}" value="${j}" ${state.choice[d.index]===j?'checked':''}><span>${esc(d.choices[j])}</span></label>`).join('')}</fieldset>`;
    }).join('')}</div><small id="test-save" role="status"></small><button class="pp-btn pp-main" type="submit">Submit answers</button></form>`;
    const form=area.querySelector('form');
    const tally=()=>{prepEl('test-save').textContent=Object.keys(state.choice).length+' of '+size+' answered'};
    form.onchange=e=>{state.choice[e.target.dataset.q]=Number(e.target.value);prepSet(storage,state);tally()};
    form.onsubmit=e=>{
      e.preventDefault();
      if(questions.some(d=>state.choice[d.index]==null))return;
      state.submitted=true;prepSet(storage,state);show();prepEl('test-score').focus();
    };
    tally();
  };
  show();
}
function courseOutline(key,units,number,tab){
  return `<aside class="panel outline path-outline">
    <h2 id="studio-count">${units.filter(d=>prepDone(d.key)).length} of ${units.length} complete</h2>
    <a href="#${key}" ${tab==='learn'?'aria-current="page"':''}>${icon('book')} Course overview</a>
    <details ${number?'':'open'}><summary>Lesson list</summary>
    ${units.map(d=>`<a href="#${d.courseURL}" ${number===d.index?'aria-current="page"':''}><span class="outline-num">${prepDone(d.key)?'✓':d.order}</span><span>${esc(d.title)}</span></a>`).join('')}
    </details><a href="#${key}/practice">${icon('layers')} Practice and recall</a>
    <a href="#${key}/problems" ${tab==='problems'?'aria-current="page"':''}>${icon('code')} Independent problems</a>
    <a href="#${key}/challenge" ${tab==='challenge'?'aria-current="page"':''}>${icon('book')} Final problem</a>
  </aside>`;
}
function courseIntro(key,units){
  const next=units.find(d=>!prepDone(d.key)),completed=units.filter(d=>prepDone(d.key)).length;
  return `<section class="path-intro"><p class="eyebrow">${completed} / ${units.length} lessons complete</p><progress max="${units.length}" value="${completed}" aria-label="Course progress"></progress>
    <h3>${next?esc(next.title):'Try the full course check'}</h3>
    <div class="pp-actions">${studioLink(next?.courseURL||key+'/practice',next?(completed?'Continue learning':'Start first lesson'):'Open practice',true)}
    ${studioLink(units.find(d=>d.test).courseURL,'Start applied lessons')}${predictionLink(key)}
    ${studioLink(key+'/practice',key==='backend/java'?'Java output lab':'Experiment · '+STUDY_MODELS[key].title)}</div></section>`;
}
function pathPicture(key,d){
  if(key!=='system-design/lld')return '';
  const msg='aria-label="One member can have zero or more loans. Each loan belongs to exactly one member."';
  if(d.order===1)return `<figure class="path-diagram"><svg viewBox="0 0 420 168" role="img" ${msg}>
    <g class="uml-box"><rect x="5" y="30" width="149" height="106" rx="3"/><rect x="266" y="30" width="149" height="106" rx="3"/></g>
    <path d="M5 64H154 M5 98H154 M266 64H415 M266 98H415 M154 82H266" />
    <g text-anchor="middle"><text x="80" y="52" font-weight="700">Member</text><text x="340" y="52" font-weight="700">Loan</text>
    <text x="166" y="72">1</text><text x="240" y="72">0..*</text></g>
    <text x="14" y="86">− id: long</text><text x="14" y="120">+ canBorrow()</text>
    <text x="276" y="86">− due: Date</text><text x="276" y="120">+ returnCopy()</text>
    </svg><figcaption>Read the number next to Loan to see how many loans one member may hold.</figcaption></figure>`;
  if(d.order===4)return `<figure class="path-diagram"><svg viewBox="0 0 440 264" role="img" aria-label="The caller requests a booking. The service asks the store for an atomic insert. The store returns a conflict and the caller receives unavailable.">
    <defs><marker id="uml-end" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L9 5L0 9" stroke="currentColor"/></marker></defs>
    ${['Caller','Service','Store'].map((name,i)=>`<rect class="uml-box" x="${8+170*i}" y="6" width="84" height="36" rx="4"/><text x="${50+170*i}" y="29" text-anchor="middle">${name}</text><path stroke-dasharray="5 5" opacity=".45" d="M${50+170*i} 42v210"/>`).join('')}
    ${[['reserve',50,220],['tryInsert',220,390],['conflict',390,220],['unavailable',220,50]].map(([label,x,y],i)=>`<text x="${(x+y)/2}" y="${72+i*50}" text-anchor="middle">${label}</text><path d="M${x} ${80+50*i}H${y}" marker-end="url(#uml-end)" ${i>1?'stroke-dasharray="5 3"':''}/>`).join('')}</svg><figcaption>Read from top to bottom. Dashed arrows are replies. A conflict never produces a confirmation.</figcaption></figure>`;
  return '';
}
