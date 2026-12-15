// Pure teaching models for the small curated inputs. No Java or learner text is evaluated.
function dsaArguments(text){
  if (text.startsWith('"'))return [JSON.parse(text)];
  const raw=text.replace(/new int\[0\]\[\]/g,'[]')
    .replace(/new (?:int|Integer)(?:\[\])+/g,'').replace(/[{}]/g,c=>c==='{'?'[':']')
    .replace(/^list\((.*)\)$/,'[$1]');
  return JSON.parse('['+raw+']');
}
function dsaModel(id,args){
  const [a,k]=args, frames=[];
  const band=(label,x,focus=[])=>({label,cells:Array.from(x,v=>v===null?'∅':Array.isArray(v)?'['+v.join(', ')+']':String(v)),focus});
  const note=(action,why,...rows)=>frames.push({action,why,rows});
  const complete=result=>({frames,result});
  const input=(...i)=>band('Input',a,i);
  const map=(label,m)=>band(label,Array.from(m,([s,t])=>s+' → '+t));
  const range=n=>Array.from({length:n},(_,i)=>i);
  switch(id){
    case 'pair':{
      const first=new Map();
      for(const [i,x] of a.entries()){
        const wanted=k-x;
        if(first.has(wanted)){
          const j=first.get(wanted);
          note('Found a partner',`${wanted} was at index ${j}. Add ${x} to reach ${k}.`,input(j,i),map('Value → first index',first));
          return complete([j,i]);
        }
        const known=first.has(x);
        if(!known)first.set(x,i);
        note('Look for '+wanted,`${k} − ${x} = ${wanted}. No earlier match. `+(known?'Keep the first index.':'Save this value and its position.'),input(i),map('Value → first index',first));
      }
      return complete([]);
    }
    case 'rename':{
      const end=new Map();
      for(let i=k.length-1;i>=0;i--){
        const [from,to]=k[i], stored=end.has(to), final=end.get(to)??to;
        end.set(from,final);
        note(`Read operation at index ${i}`,`${from} becomes ${to}. `+(stored?`The remaining changes send ${to} to ${final}.`:`No later change moves ${to}.`)+` Store ${from} → ${final}.`,band('Operations in time order · zero-based',k.map(x=>x.join(' → ')),[i]),map('Value → final value',end));
      }
      const result=[];
      a.forEach((x,i)=>{
        const value=end.get(x)??x;result.push(value);
        note('Read index '+i,`${end.has(x)?'One lookup gives '+value:'No mapping, keep '+x}. Do not follow another entry.`,input(i),map('Value → final value',end),band('Result so far',result,[i]));
      });
      return complete(result);
    }
    case 'balance':{
      let left=0,right=a.reduce((s,x)=>s+x,0);
      for(const [i,x] of a.entries()){
        right-=x;
        note('Exclude '+x+' at index '+i,left===right?'Both sums match. This is the first balance point.':'Compare before moving this value to the left side.',input(i),band('Left sum · right sum',[left,right]));
        if(left===right)return complete(i);
        left+=x;
      }
      return complete(-1);
    }
    case 'brackets':{
      const need=[],closer={'(':')','[':']','{':'}'};
      for(let i=0;i<a.length;i++){
        const c=a[i],ok=closer[c]||need.at(-1)===c;
        if(closer[c])need.push(closer[c]);else if(ok)need.pop();
        note('Read '+c,closer[c]?'Push the required closing symbol.':ok?'The expected symbol matches. Remove it.':'Nothing on top matches. Stop with false.',input(i),band(ok?'Expected closers · top at right':'Stack before mismatch',need));
        if(!ok)return complete(false);
      }
      return complete(!need.length);
    }
    case 'chain':{
      const reversed=[];
      a.forEach((v,i)=>{
        reversed.unshift(v);
        note('Turn the link at node '+v,`Save ${a[i+1]??'null'}, point ${v} back to ${reversed[1]??'null'}, then advance to the saved node.`,band('Reversed · head first',reversed,[0]),band('Remaining',a.slice(i+1)));
      });
      return complete(reversed);
    }
    case 'merge':{
      let values=a.slice();
      for(let width=1;width<values.length;width*=2){
        const out=[];
        for(let start=0;start<values.length;start+=2*width){
          const mid=Math.min(start+width,values.length),end=Math.min(start+2*width,values.length);
          let l=start,r=mid;
          while(l<mid||r<end){
            const i=l<mid&&(r===end||values[l]<=values[r])?l++:r++;
            out.push(values[i]);
            note('Run width '+width,`Copy ${values[i]} from the ${i<mid?'left':'right'} run into the next buffer slot.`,band('Source',values,[i]),band('Buffer',out,[out.length-1]));
          }
        }
        values=out;
      }
      return complete(values);
    }
    case 'sorted-pair':{
      let i=0,j=a.length-1;
      while(i<j){
        const sum=a[i]+a[j];
        note(`${a[i]} + ${a[j]} = ${sum}`,sum===k?'Exactly the target.':sum<k?'Too small. Move the left end inward.':'Too large. Move the right end inward.',input(i,j));
        if(sum===k)return complete(true);
        if(sum<k)i++;else j--;
      }
      return complete(false);
    }
    case 'window':{
      const next=new Map();let left=0,best=0;
      for(let i=0;i<a.length;i++){
        const x=a[i],old=left;
        left=Math.max(left,next.get(x)??0);best=Math.max(best,i-left+1);next.set(x,i+1);
        note('Read '+x+' at '+i,`${left===old?'Keep left at '+left:'Jump left from '+old+' to '+left}. Current length ${i-left+1}. Best length ${best}.`,input(...range(i-left+1).map(v=>left+v)),map('Letter → next allowed start',next));
      }
      return complete(best);
    }
    case 'prefix':{
      const freq=new Map([[0,1]]);let p=0,count=0;
      a.forEach((x,i)=>{
        p+=x;const matches=freq.get(p-k)??0;count+=matches;
        note('Prefix total '+p,`Find ${p} − (${k}) = ${p-k}. Add ${matches} to reach ${count} spans, then record this prefix.`,input(i),map('Earlier total → frequency',freq));
        freq.set(p,(freq.get(p)??0)+1);
      });
      return complete(count);
    }
    case 'bound':{
      let lo=0,hi=a.length;
      while(lo<hi){
        const m=Math.floor((lo+hi)/2);
        note(`Search [${lo}, ${hi})`,a[m]<k?`${a[m]} is too small. Set lo to ${m+1}.`:`${a[m]} qualifies. Set hi to ${m} and look earlier.`,input(m),band('lo · mid · hi',[lo,m,hi]));
        if(a[m]<k)lo=m+1;else hi=m;
      }
      return complete(lo);
    }
    case 'intervals':case 'schedule':{
      const join=id==='intervals',key=join?0:1,sorted=a.slice().sort((x,y)=>x[key]-y[key]);
      let end=-Infinity,count=0;
      sorted.forEach(([s,t],i)=>{
        const fresh=join?s>end:s>=end;
        if(fresh){count++;end=t}else if(join)end=Math.max(end,t);
        note(`Inspect ${s} to ${t}`,fresh?(join?'Start a new group.':'Take this interview.'):join?'Merge and keep the furthest end.':'Skip because it starts too early.',band(join?'Sorted by start':'Sorted by end',sorted,[i]),band('Count · current end',[count,end]));
      });
      return complete(count);
    }
    case 'hotter':{
      const stack=[],out=a.map(()=>0);
      a.forEach((x,i)=>{
        while(stack.length&&a[stack.at(-1)]<x){
          const j=stack.pop();out[j]=i-j;
          note('Resolve index '+j,`${x} exceeds ${a[j]}. The wait is ${i} − ${j} = ${i-j}.`,input(j,i),band('Waits',out,[j]),band('Still waiting',stack));
        }
        stack.push(i);
        note('Save index '+i,'This reading awaits a strictly higher future value.',input(i),band('Waiting indices · top at right',stack),band('Waits',out));
      });
      return complete(out);
    }
    case 'heap':{
      const top=[];
      a.forEach((x,i)=>{
        top.push(x);top.sort((x,y)=>x-y);
        const removed=top.length>k?top.shift():null;
        note('Insert '+x,(removed===null?'The heap still fits.':'Remove the smallest, '+removed+'.')+' Leaders are shown sorted for readability.',input(i),band('Leaders · minimum first',top,[0]));
      });
      return complete(top[0]);
    }
    case 'choose':{
      let count=0;
      function visit(i,left,indices){
        if(!left||left<0||i===a.length){
          if(!left)count++;
          note(!left?'Count one team':'End this branch',`Remaining time ${left}. Teams found so far ${count}.`,input(...indices),band('Selected indices',indices));
          return;
        }
        visit(i+1,left-a[i],[...indices,i]);visit(i+1,left,indices);
      }
      visit(0,k,[]);return complete(count);
    }
    case 'tree':{
      const q=a.length&&a[0]!=null?[0]:[],out=[];
      while(q.length){
        const level=q.splice(0);
        out.push(Math.max(...level.map(i=>a[i])));
        for(const i of level)for(const j of [2*i+1,2*i+2])if(a[j]!=null)q.push(j);
        note('Depth '+(out.length-1),'Only the highlighted nodes compete for this level’s maximum.',input(...level),band('Next indices',q),band('Level maxima',out));
      }
      return complete(out);
    }
    case 'islands':{
      const g=a.map(row=>row.slice());let count=0;
      g.forEach((row,r)=>row.forEach((v,c)=>{
        if(!g[r][c])return;
        count++;
        const todo=[[r,c]];g[r][c]=0;
        while(todo.length){
          const [x,y]=todo.pop();
          for(const [i,j] of [[x-1,y],[x,y+1],[x+1,y],[x,y-1]])if(g[i]?.[j]){g[i][j]=0;todo.push([i,j])}
          note('Visit ('+x+', '+y+')',`Group ${count}. Mark neighbours on discovery. ${todo.length} cells remain on the stack.`,...g.map((line,i)=>band('Row '+i,line,i===x?[y]:[])));
        }
      }));
      return complete(count);
    }
    case 'hops':case 'build':{
      const bfs=id==='hops',v=a.map(()=>bfs?-1:0);
      if(bfs)v[0]=0;else for(const row of a)for(const x of row)v[x]++;
      const q=bfs?[0]:range(a.length).filter(i=>!v[i]);
      let done=0;
      const state=()=>[band(bfs?'Distance by machine':'Prerequisites remaining',v),band(bfs?'Visit queue':'Ready queue',q)];
      note('Initialize',bfs?'Machine 0 is zero hops away. −1 means undiscovered.':'Only tasks with zero incoming edges can begin.',...state());
      while(q.length){
        const u=q.shift();done++;
        for(const x of a[u]){
          if(bfs){if(v[x]===-1){v[x]=v[u]+1;q.push(x)}}
          else if(--v[x]===0)q.push(x);
        }
        note((bfs?'Visit machine ':'Finish task ')+u,bfs?'New neighbours are one hop farther.':'Subtract one prerequisite from every direct dependent.',input(u),...state());
      }
      return complete(bfs?v.at(-1):done===a.length);
    }
    case 'dp':{
      let older=0,last=0;
      a.forEach((x,i)=>{
        const take=older+x,next=Math.max(take,last);
        note('Consider slot '+i,`Skip for ${last} or take for ${older} + ${x} = ${take}. Keep ${next}.`,input(i),band('Previous two bests · new best',[older,last,next],[2]));
        older=last;last=next;
      });
      return complete(last);
    }
    case 'coins':{
      const best=Array(k+1).fill(Infinity);best[0]=0;
      for(let x=1;x<=k;x++){
        const candidates=a.filter(s=>s<=x&&Number.isFinite(best[x-s]));
        for(const s of candidates)best[x]=Math.min(best[x],best[x-s]+1);
        note('Reach '+x,candidates.length?`Possible last sizes are ${candidates.join(', ')}. Best count ${best[x]}.`:'No available size follows a reachable remainder.',band('Minimum batches by target',best.map(v=>isFinite(v)?v:'∞'),[x]));
      }
      return complete(isFinite(best[k])?best[k]:-1);
    }
    case 'union':{
      const p=range(a),sz=p.map(()=>1),out=[];let n=a;
      function root(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i}
      k.forEach(([x,y],i)=>{
        let l=root(x),r=root(y);
        if(l!==r){if(sz[l]<sz[r])[l,r]=[r,l];p[r]=l;sz[l]+=sz[r];n--}
        out.push(n);
        note(`Connect ${x} and ${y}`,l===r?'The roots match. The count stays the same.':'Roots differ. Join the smaller group and subtract one.',band('Links',k,[i]),band('Parent by service',p,[l,r]),band('Counts',out));
      });
      return complete(out);
    }
    default:throw Error('No model for '+id);
  }
}

function dsaFormat(x){return Array.isArray(x)?'['+x.map(dsaFormat).join(', ')+']':JSON.stringify(x)}
function dsaDiagram(row){
  return `<div class="ds-band"><strong>${esc(row.label)}</strong><div class="ds-strip">${row.cells.map((x,i)=>`<span class="ds-tile${row.focus.includes(i)?' ds-hot':''}"><span class="ds-index">${i}</span><b>${esc(x)}</b></span>`).join('')||'<span class="ds-empty">Empty</span>'}</div></div>`;
}
function prepJava(d){
  const [plain,reason,bug,counter,extension]=DSA_GUIDES[d.id], [question,answer,why]=d.predict;
  const steps=['Understand','Trace','Code','Explain'];
  const activity=prepEl('pp-activity');
  const stepKey='step:'+d.key;
  let current=prepGet(stepKey,0);
  if(!Number.isInteger(current)||current<0||current>3)current=0;
  activity.innerHTML=`<div class="ds-steps" role="group" aria-label="Lesson stages">${steps.map((title,i)=>`<button class="ds-stage" data-stage="${i}"><span>${i+1}</span>${title}</button>`).join('')}</div>
    <div class="pp-grid" data-part="0">
    <div class="pp-flow">${prepBox('Start with the idea',prepText(plain)+
    `<div class="ds-example"><small>Example input</small>${prepCode(dsaArguments(d.tests[0][0]).map(dsaFormat).join(', '))}<strong>Output <code>${esc(d.tests[0][1])}</code></strong></div>`)}
    ${prepBox('Build the approach',prepText(reason)+prepDetail('Read the small example line by line',d.trace.map(([s,t,detail])=>`<div class="ds-line"><strong>${esc(s)}</strong>${prepCode(t)}${prepText(detail)}</div>`).join('')))}</div>
    <div class="pp-flow">${prepBox('Predict the output',`<form id="pp-predict" class="pp-flow"><label for="pp-answer">${esc(question)}</label><input type="text" id="pp-answer" placeholder="${answer.includes(' ')?'Separate values with spaces':'Your answer'}" required autocomplete="off"><button class="pp-btn pp-main">Check answer</button><div role="status" id="pp-response"></div></form>`)}
    ${prepDetail('What does the Java signature mean?',prepCode('static '+d.signature)+prepText('solve is the method name. The type before it tells you what to return. Inside the parentheses, each type comes before its parameter name. int[] holds a row of whole numbers and int[][] holds rows of rows. static means the supplied test driver can call solve without creating a Practice object.'))}
    <button class="pp-btn" data-go="1">Trace an example</button></div></div>
    <div class="pp-flow" data-part="1">
    <section class="pp-box pp-flow"><div class="pp-rowhead"><h2>Watch the state change</h2><small id="ds-position"></small></div>
    <label>Choose an example<select id="ds-case">${d.tests.map(([code],i)=>`<option value="${i}">${i+1} · ${esc(dsaArguments(code).map(dsaFormat).join(', '))}</option>`).join('')}</select></label>
    <div class="ds-full" id="ds-full"></div><div class="ds-state"><div id="ds-visual" class="pp-flow"></div><div class="pp-flow"><div id="ds-caption" aria-live="polite" class="pp-feedback"></div>
    <div class="pp-actions"><button class="pp-btn" id="ds-back">Back</button><button class="pp-btn pp-main" id="ds-next">Next step</button><button class="pp-btn" id="ds-reset">Reset</button></div>
    <label>Jump to step<input type="range" min="0" id="ds-range"></label><small>Numbers above the boxes show positions. Highlighted boxes show what this step uses. For maps, the entries themselves show keys and values.</small></div></div>
    </section>
    <div class="pp-actions"><button class="pp-btn" data-go="0">Review idea</button><button class="pp-btn pp-main" data-go="2">Try coding</button></div></div>
    <div class="pp-grid" data-part="2">
    ${prepJavaEditor(d)}<div class="pp-flow">
    ${prepBox('Before looking at the answer',prepText('Start with a simple solution. Describe what must stay true at each step, called an invariant. Test one boundary case and an example of your own. Then compare the time and memory costs.'))}
    ${prepDetail('Hint',prepText(d.hint))}
    ${prepDetail('Reference solution and reasoning',prepText(d.why)+prepCode(d.code)+prepText(d.cost)+'<button class="pp-btn" id="pp-reference">Download reference with tests</button>')}
    ${prepDetail('Running the file on your Mac',prepText('Open Terminal in the folder containing the download. Check your installed JDK and run the file. If a duplicate download gained a suffix, use its actual name in quotes. Keep the reference and your attempt in separate folders.')+prepCode('java --version\njava Practice.java')+prepText('A failed check prints the actual and expected values. Compare the first differing step to the walkthrough, repair your solution, then rerun. A blank editor creates a stub that asks you to implement solve.'))}
    <button class="pp-btn pp-main" data-go="3">Practice explaining</button></div></div>
    <div class="pp-grid pp-even" data-part="3">
      <div class="pp-flow">${prepBox('Spot the mistake',prepText('This fragment is intentionally wrong. Describe an input that breaks it before checking.')+prepCode(bug)+prepDetail('Show the counterexample',prepText(counter)))}
      ${prepBox('Interviewer follow-up',prepText(d.variation)+prepDetail('Compare your reasoning',prepText(extension)))}</div>
      <div class="pp-flow">${prepBox('Explain it without the code',prepText('What does the algorithm remember? Why can it safely skip the other choices? Name one boundary case, then describe time and extra space. Save your explanation below.')+prepDetail('Review the costs',prepText(d.cost)))}<button class="pp-btn" data-go="2">Return to my code</button></div>
    </div>`;
  prepWireJava(d);
  const notes=prepEl('pp-completion').parentElement;
  const takeaway=notes.querySelector('details');
  const show=(index,save=true)=>{
    current=index;
    if(save)prepSet(stepKey,index);
    activity.querySelectorAll('[data-part]').forEach(el=>el.hidden=Number(el.dataset.part)!==index);
    activity.querySelectorAll('[data-stage]').forEach(b=>{
      const active=Number(b.dataset.stage)===index;
      b.setAttribute('aria-pressed',String(active));
      if(active&&save)b.focus({preventScroll:true});
    });
    if(save)activity.scrollIntoView({block:'start'});
    takeaway.open=index===3;
    prepEl('pp-completion').hidden=index!==3&&!prepDone(d.key);
  };
  activity.querySelectorAll('[data-stage],[data-go]').forEach(el=>el.onclick=()=>show(Number(el.dataset.stage??el.dataset.go)));
  show(current,false);
  prepEl('pp-reference').onclick=()=>prepDownload('Practice.java',javaSource(d,d.code));
  prepEl('pp-predict').onsubmit=e=>{
    e.preventDefault();
    const value=prepEl('pp-answer').value.toLowerCase().replace(/[\[\],]+/g,' ').trim().replace(/\s+/g,' ');
    prepEl('pp-response').innerHTML=`<div class="pp-feedback"><strong>${value===answer?'Correct':'Expected '+esc(answer)}</strong>${prepText(why)}</div>`;
    prepSet('prediction:'+d.key,value===answer);
  };
  const picker=prepEl('ds-case'),slider=prepEl('ds-range');
  let frames;
  function trace(position){
    const i=Math.max(0,Math.min(frames.length-1,position));
    slider.value=String(i);
    const f=frames[i];
    prepEl('ds-position').textContent=`Step ${i+1} of ${frames.length}`;
    prepEl('ds-caption').innerHTML=`<strong>${esc(f.action)}</strong>${prepText(f.why)}`;
    prepEl('ds-visual').innerHTML=f.rows.map(dsaDiagram).join('');
    prepEl('ds-back').disabled=i===0;
    prepEl('ds-next').disabled=i===frames.length-1;
    prepSet('trace:'+d.key,[picker.selectedIndex,i]);
  }
  function choose(i){
    const args=dsaArguments(d.tests[picker.selectedIndex][0]);
    prepEl('ds-full').textContent='Input · '+args.map(dsaFormat).join(', ');
    const model=dsaModel(d.id,args);
    frames=model.frames;
    const outcome=dsaFormat(model.result);
    frames.push({action:'Return '+outcome,why:!frames.length?'This input needs no loop iterations. Check the initial state.':d.why,rows:[{label:'Arguments',cells:args.map(dsaFormat),focus:[]},{label:'Return value',cells:[outcome],focus:[0]}]});
    slider.max=String(frames.length-1);trace(i);
  }
  picker.onchange=()=>choose(0);
  slider.oninput=()=>trace(Number(slider.value));
  prepEl('ds-back').onclick=()=>trace(Number(slider.value)-1);
  prepEl('ds-next').onclick=()=>trace(Number(slider.value)+1);
  prepEl('ds-reset').onclick=()=>trace(0);
  const saved=prepGet('trace:'+d.key,[0,0]);
  if(Number.isInteger(saved?.[0])&&d.tests[saved[0]])picker.selectedIndex=saved[0];
  choose(Number.isInteger(saved?.[1])?saved[1]:0);
}
