function sqlDiff({actual,expected}){
  if(actual.columns.length!==expected.columns.length)return 'Expected '+expected.columns.length+' columns. Your query returned '+actual.columns.length+'.';
  const i=expected.values.findIndex((row,i)=>JSON.stringify(actual.values[i])!==JSON.stringify(row));
  if(i<0)return 'The first '+expected.values.length+' rows match. Your output has '+(actual.values.length-expected.values.length)+' extra rows.';
  const row=actual.values[i];
  if(!row)return 'Your result ends before expected row '+(i+1)+'.';
  const j=expected.values[i].findIndex((val,n)=>val!==row[n]);
  return `First difference at row ${i+1}, column ${j+1}. Expected ${JSON.stringify(expected.values[i][j])}, received ${JSON.stringify(row[j])}.`;
}
function prepSQL(d){
  const [lesson,example,observe,change,answer]=SQL_STEPS[d.id];
  prepEl('pp-activity').innerHTML=`<div class="pp-grid"><div class="pp-flow">
    ${prepBox('Think in rows',prepText(lesson)+prepDetail('Run a smaller query first',prepCode(example)+
      '<button class="pp-btn" id="sql-demo">Run example on selected data</button><div id="sql-demo-output" class="pp-flow" role="status"></div>'+prepText(observe)))}
    ${prepBox('Query editor',notesEditor({id:'sql-input',label:'SQLite · One SELECT or WITH statement',placeholder:'SELECT ...\nFROM jobs\nORDER BY ...'})+
      `<div class="pp-actions"><button class="pp-btn pp-main" id="run-sql">Run and check</button><small>Ctrl or ⌘ + Enter</small></div>
      <div role="status" aria-live="polite" id="sql-result" class="pp-flow"></div>`)}
    ${prepDetail('A hint',prepText(d.hint))}
    ${prepDetail('Reference query',prepCode(d.code)+prepText(d.why))}
    ${prepBox('A change in requirements',prepText(change)+prepDetail('Check your explanation',prepText(answer)))}
    ${prepDetail('How this is checked',prepText('Each full run creates three fresh local SQLite databases. Column order, values and row order must match. Aliases are ignored. Passing these examples cannot prove every possible case. No results or queries are sent to a server.'))}
    </div>
    <div class="pp-flow">${prepBox('Explore the data',`<p>A repository holds a project. Each job is one automated run for that project. jobs.repo_id references repos.id. Duration ms is NULL while a job is running.</p><label>View dataset<select id="sql-set"><option>1 · Sample</option><option>2 · Ties and missing values</option><option>3 · Ordering and edge cases</option></select></label><small>Run and check uses all three, whichever you view.</small><div id="sql-data" class="pp-flow"></div>`)}</div></div>`;
  const editor=prepEl('sql-input'),run=prepEl('run-sql'),demo=prepEl('sql-demo'),dataPick=prepEl('sql-set');
  const showData=()=>{
    const sample=SQL_SETS[dataPick.selectedIndex];
    prepEl('sql-data').innerHTML='<h3>repos</h3>'+prepTable({columns:['id','name'],values:sample.repos})+'<h3>jobs</h3>'+prepTable({columns:['id','repo_id','state','ms'],values:sample.jobs});
    prepEl('sql-demo-output').textContent='';
  };
  showData();dataPick.onchange=showData;
  editor.spellcheck=false;editor.className='pp-editor';
  wireNotes('placement:code:sql-'+d.id,'sql-input',()=>{prepEl('sql-result').textContent=''});
  editor.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run.click()}};
  function check(preview){
    const query=editor.value,index=dataPick.selectedIndex;
    const out=prepEl(preview?'sql-demo-output':'sql-result');
    run.disabled=demo.disabled=dataPick.disabled=true;
    out.textContent=preview?'Running example…':'Running on three local datasets…';
    let worker,timer;
    const close=()=>{clearTimeout(timer);worker?.terminate();run.disabled=demo.disabled=dataPick.disabled=false};
    prepCleanup=close;
    const fail=msg=>{close();out.textContent=msg};
    try{
      worker=new Worker('assets/sql/runner.js');
      worker.onerror=()=>fail('The local SQLite engine could not start. Reload the page and retry.');
      worker.onmessage=({data})=>{
        close();
        if(data.error)return fail('Query error · '+data.error);
        if(data.preview){out.innerHTML='<h3>Dataset '+(index+1)+'</h3>'+prepTable(data.preview);return}
        if(editor.value!==query){out.textContent='The query changed. Run again to check your current draft.';return}
        const success=data.passed.every(Boolean);
        const set=success?0:data.failed, result=success?data:data.mismatch;
        out.innerHTML=`<div class="pp-feedback"><strong>${success?'Passed all three datasets':'Check dataset '+(set+1)}</strong>
          ${success?prepText(d.why):prepText(sqlDiff(result))+prepText(d.hint)}</div>
          <small>${data.passed.map((pass,i)=>'Set '+(i+1)+' · '+(pass?'Passed':'Review')).join(' / ')}</small>
          <h3>Your output · Dataset ${set+1}</h3>${prepTable(result.actual)}
          ${!success?'<h3>Expected output</h3>'+prepTable(result.expected):''}`;
        if(success){
          prepSet('sql3:'+d.id,true);
          if(!prepDone(d.key))prepProgress(d.key,'complete');
          prepComplete(d);
        }else if(dataPick.selectedIndex!==set){dataPick.selectedIndex=set;showData()}
      };
      timer=setTimeout(()=>fail('The query took over six seconds. Try a smaller result or check your join.'),6000);
      worker.postMessage({fixtures:SQL_SETS.map(sqlFixture),query,solution:d.code,example:preview?example:null,index});
    }catch(e){fail('SQLite could not start. '+e.message)}
  }
  run.onclick=()=>check(false);demo.onclick=()=>check(true);
}
