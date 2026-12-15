// These checks grade the prediction only. The learner evaluates the written argument.
function courseTerms(key){
  return prepDetail('Three terms to know',COURSE_FINALS[key][0].map(prepText).join(''));
}
function courseFinalLink(key){
  const record=prepGet('final:'+key,{});
  return studioLink(key+'/challenge',record.checked?'Review final problem':'Try the final problem');
}
function correctPrediction(key,value){
  return String(value).trim()!==''&&Number(value)===COURSE_FINALS[key][4];
}
function courseFinal(key){
  const [,setting,data,question,,prompt]=COURSE_FINALS[key];
  return `<p class="eyebrow">Final problem</p><h2>Explain your prediction</h2>
    ${prepText(setting)}${prepCode(data)}
    <form id="final-form" class="pp-flow">
      <label>${esc(question)}<input name="guess" required type="number" step="1" autocomplete="off"></label>
      ${prepText(prompt)}${notesEditor({id:'final-explanation',label:'My explanation',placeholder:'Walk through each step. What assumption did you make?'})}
      <small>The number is checked automatically. Use the worked answer to review your explanation. Your draft stays in this browser.</small>
      <button type="submit" class="pp-btn pp-main">Check prediction</button>
    </form>
    <div id="final-result" class="pp-flow" role="status"></div>
    ${courseTerms(key)}
    <div class="pp-actions">${studioLink(key+'/revision','Review takeaways')}${studioLink(key+'/practice','Course practice')}${studioLink('notes','Study notes')}</div>`;
}
function finalWalkthrough(key,value){
  const [,,,,expected,,why,change,criteria]=COURSE_FINALS[key];
  return `<section class="pp-feedback pp-flow"><h3>${correctPrediction(key,value)?'Your prediction matches.':'Check your steps.'} The result is ${expected}.</h3>
    <div class="book-text">${esc(why)}</div></section>
    ${prepDetail('Change one condition',prepText(change))}
    <fieldset class="pp-task"><legend>Check your explanation</legend>
    ${criteria.map((s,i)=>`<label class="pp-check"><input type="checkbox" data-review="${i}">${esc(s)}</label>`).join('')}
    <small id="final-review"></small></fieldset>`;
}
function wireFinal(key){
  const form=prepEl('final-form'),result=prepEl('final-result');
  const state=prepGet('final:'+key,{value:'',checked:false,review:[false,false]});
  const field=form.elements.guess;
  const save=()=>prepSet('final:'+key,state);
  field.value=state.value;
  wireNotes(prepNote('final/'+key),'final-explanation');
  const show=()=>{
    result.innerHTML=finalWalkthrough(key,field.value);
    const tally=()=>prepEl('final-review').textContent=state.review.filter(Boolean).length+' of 2 points reviewed';
    result.querySelectorAll('[data-review]').forEach((el,i)=>{
      el.checked=state.review[i];
      el.onchange=()=>{state.review[i]=el.checked;save();tally()};
    });
    tally();
  };
  field.oninput=()=>{state.value=field.value;state.checked=false;state.review=[false,false];result.innerHTML='';save()};
  form.onsubmit=e=>{
    e.preventDefault();
    if(field.value==='')return;
    state.value=field.value;state.checked=true;save();show();
    const title=result.querySelector('h3');
    title.tabIndex=-1;title.focus();
  };
  if(state.checked)show();
}
