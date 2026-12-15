function standaloneSignature(problem){
  const match=problem[4].match(/static (?:int|long) solve\([^)]+\)/);
  return match[0]+' {\n    // Implement your method here.\n    throw new UnsupportedOperationException();\n}';
}
function practiceDownload(problem,raw){
  const trimmed=raw.trim();
  if(!trimmed)return ['Practice.java',localJava(problem,standaloneSignature(problem))];
  if(!/\bstatic\s+(int|long)\s+solve\s*\(/.test(trimmed))return ['my-reasoning.txt',raw];
  return ['Practice.java',localJava(problem,trimmed)];
}
function standaloneTask(t,active){
  const p=LOCAL_PRACTICE[t.id];
  const [question,why,cost,cases,method]=p;
  const answer=prepText(why)+prepText(cost)+prepCode(method)+
    `<button type="button" class="pp-btn" data-local-answer="${t.id}">Download tested Java file</button>`;
  const prompt=`<p>${esc(question)}</p><h4>Input examples</h4>${cases.map(([args,value],i)=>
    prepCode(String.fromCharCode(65+i)+'   solve('+args+')'+(active?'':' → '+value))).join('')}`;
  if(!active)return prepDetail('Review the local problem',prompt+answer);
  return `<section class="pp-task local-challenge"><h3>Solve here</h3>${prompt}
    <form class="pp-flow" data-local="${t.id}"><div class="local-answers">${cases.map((_,i)=>`<label>Result ${String.fromCharCode(65+i)}<input type="number" step="1" autocomplete="off" required name="prediction${i}"></label>`).join('')}</div>
    <button class="pp-btn" type="submit">Check predictions</button><div role="status" class="local-feedback"></div></form>
    ${prepCode(standaloneSignature(p).split(' {')[0])}
    ${notesEditor({id:'scratch-'+t.id,label:'My Java solution or reasoning',placeholder:'Write down what must stay true in every iteration. Then implement solve or trace it on paper.'})}
    <small>Only the predicted numbers are checked here. To execute Java, download the file and run it with a JDK. Keep your code in the editor before opening the explanation.</small>
    <button class="pp-btn" type="button" data-local-draft="${t.id}">Download starter Practice.java</button>
    ${prepDetail('How to run the Java file',prepText('In the folder with Practice.java, run the command below with Java 17 or newer. The file checks each example. An empty editor downloads the starter. Enter a full static solve method to include it with the test cases. Other drafts download as plain text, so you can keep your reasoning.')+prepCode('java Practice.java'))}
    ${prepDetail('Show worked solution',prepText('Count this as assisted if you open the answer before solving. The reference code handles the in-site problem. The optional CSES task has separate rules.')+answer)}</section>`;
}
function localResult(cases,values){
  if(values.length!==cases.length||values.some(v=>String(v).trim()===''||!Number.isInteger(Number(v))))return 'Predict one integer for each input.';
  const wrong=cases.map(([,want],i)=>Number(values[i])===want?'':String.fromCharCode(65+i)).filter(Boolean);
  return wrong.length?'Trace '+wrong.join(' and ')+' again. Check the boundary cases before revealing the solution.':'All predicted outputs match. Explain why the method works on other inputs too.';
}
function wireStandalone(page,t,record){
  const problem=LOCAL_PRACTICE[t.id];
  const reference=page.querySelector('[data-local-answer="'+t.id+'"]');
  if(reference)reference.onclick=()=>prepDownload('Practice.java',localJava(problem));
  const form=page.querySelector('[data-local="'+t.id+'"]');
  if(!form)return;
  const code=prepEl('scratch-'+t.id),key='exercise:'+t.id;
  wireNotes(prepNote(key),code.id);
  code.addEventListener('input',()=>prepSet('last-draft:'+t.id,record.start));
  const stored=prepGet('outputs:'+record.start+':'+t.id,[]);
  const inputs=[...form.querySelectorAll('input')];
  const status=form.querySelector('.local-feedback');
  inputs.forEach((field,i)=>field.value=stored[i]??'');
  const collect=()=>inputs.map(el=>el.value);
  form.oninput=()=>{status.textContent='';prepSet('outputs:'+record.start+':'+t.id,collect())};
  form.onsubmit=e=>{e.preventDefault();status.textContent=localResult(problem[3],collect())};
  const download=page.querySelector('[data-local-draft="'+t.id+'"]');
  function label(){
    const file=practiceDownload(problem,code.value)[0];
    download.textContent=!code.value.trim()?'Download starter Practice.java':file==='Practice.java'?'Download my Practice.java':'Download my reasoning as text';
  }
  download.onclick=()=>prepDownload(...practiceDownload(problem,code.value));
  code.addEventListener('input',label);
  if(record.history.length&&code.value&&prepGet('last-draft:'+t.id,null)!==record.start){
    const saved=code.value;
    code.value='';
    const hint=prepEl(code.id+'-status');
    hint.textContent='Your earlier work is in the review book until you save a new draft.';
    const restore=document.createElement('button');restore.type='button';restore.className='pp-btn';
    restore.textContent='Show earlier draft';
    hint.after(restore);
    restore.onclick=()=>{if(!code.value)code.value=saved;label();restore.remove()};
    code.addEventListener('input',()=>restore.remove(),{once:true});
  }
  label();
}
