const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const api=vm.runInNewContext(['content/java-practice','content/dsa-guides','dsa-lab'].map(f=>fs.readFileSync(path.join(root,f+'.js'),'utf8')).join('\n')+
  ';({ds:JAVA_DRILLS,mocks:JAVA_MOCKS,model:dsaModel,args:dsaArguments,guide:DSA_GUIDES,src:javaSource})');
test('every demo agrees with its hand-written Java case and has guided material',()=>{
  let demos=0;
  for(const d of api.ds){
    assert.equal(api.guide[d.id].length,5);
    assert.ok(api.guide[d.id].every(t=>t.length>10));
    for(const [example,want] of d.tests){
      const model=api.model(d.id,api.args(example));
      assert.equal(JSON.stringify(model.result),JSON.stringify(JSON.parse(want)),d.id+' '+example);
      for(const frame of model.frames){
        assert.ok(frame.action&&frame.why&&frame.rows.length);
        for(const row of frame.rows) for(const i of row.focus)assert.ok(i>=0&&i<row.cells.length,d.id);
      }
      demos++;
    }
  }
  assert.equal(demos,102);
});

// Generate reproducible inputs. Small sizes allow slow exhaustive oracles independent of the optimized code.
let seed=891789;
const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const row=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((s,x)=>s+x,0);
const asc=(x,y)=>x-y;
const subset=(a,mask)=>a.filter((_,i)=>mask&(1<<i));
const max=(a,f)=>Math.max(...row(1<<a.length,mask=>f(subset(a,mask))));
function sample(id){
  const n=random(8),a=row(n,()=>random(13)-6),positive=a.map(x=>1+Math.abs(x)),k=random(9)-4;
  const intervals=a.map(x=>[x,x+1+random(5)]);
  const adj=m=>row(m,()=>row(m,i=>i).filter(()=>!random(4)));
  const slice=(x)=>row(n,i=>row(n-i,j=>x.slice(i,i+j+1))).flat();
  switch(id){
    case 'pair':{
      for(let i=1;i<n;i++)for(let j=0;j<i;j++)if(a[j]+a[i]===k)return [[a,k],[j,i]];
      return [[a,k],[]];
    }
    case 'rename':{
      const ops=row(random(7),()=>[random(7)-3,random(7)-3]);
      return [[a,ops],ops.reduce((values,[x,y])=>values.map(z=>z===x?y:z),a)];
    }
    case 'balance':return [[a],a.findIndex((_,i)=>sum(a.slice(0,i))===sum(a.slice(i+1)))];
    case 'brackets':{
      const s=row(n,()=>'([{}])'[random(6)]).join('');let t=s;
      while(/\(\)|\[\]|\{\}/.test(t))t=t.replace(/\(\)|\[\]|\{\}/g,'');
      return [[s],t===''];
    }
    case 'chain':return [[a],a.slice().reverse()];
    case 'merge':return [[a],a.slice().sort(asc)];
    case 'sorted-pair':return [[a.slice().sort(asc),k],a.some((x,i)=>a.slice(i+1).includes(k-x))];
    case 'window':{
      const s=row(n,()=>'abcd'[random(4)]).join('');
      return [[s],Math.max(0,...slice(s).filter(x=>new Set(x).size===x.length).map(x=>x.length))];
    }
    case 'prefix':return [[a,k],slice(a).filter(x=>sum(x)===k).length];
    case 'bound':return [[a.slice().sort(asc),k],a.filter(x=>x<k).length];
    case 'intervals':{
      // Double coordinates so [1,2] and [3,4] remain separate even on an integer grid.
      const used=row(50,i=>intervals.some(([l,r])=>2*l<=i-20&&2*r>=i-20));
      return [[intervals],used.filter((x,i)=>x&&!used[i-1]).length];
    }
    case 'hotter':return [[a],a.map((x,i)=>a.slice(i+1).findIndex(v=>v>x)+1)];
    case 'heap':{
      const arr=n?a:[5],rank=1+random(arr.length);
      return [[arr,rank],arr.slice().sort(asc).reverse()[rank-1]];
    }
    case 'choose':{
      const target=random(12);
      return [[positive,target],row(1<<n,m=>sum(subset(positive,m))).filter(v=>v===target).length];
    }
    case 'tree':{
      const out=[];a.forEach((x,i)=>{const depth=Math.floor(Math.log2(i+1));out[depth]=Math.max(out[depth]??-Infinity,x)});
      return [[a],out];
    }
    case 'islands':{
      const grid=row(n,()=>row(4,()=>random(2))),colors=grid.map((r,i)=>r.map((v,j)=>v?4*i+j+1:0));
      for(let pass=0;pass<4*n;pass++)for(let i=0;i<n;i++)for(let j=0;j<4;j++)if(colors[i][j])
        colors[i][j]=Math.min(...[colors[i][j],colors[i][j-1],colors[i][j+1],colors[i-1]?.[j],colors[i+1]?.[j]].filter(Boolean));
      return [[grid],new Set(colors.flat().filter(Boolean)).size];
    }
    case 'hops':{
      const m=n||1,links=adj(m),cost=row(m,i=>row(m,j=>i===j?0:links[i].includes(j)?1:Infinity));
      for(let k=0;k<m;k++)for(let i=0;i<m;i++)for(let j=0;j<m;j++)cost[i][j]=Math.min(cost[i][j],cost[i][k]+cost[k][j]);
      return [[links],isFinite(cost[0][m-1])?cost[0][m-1]:-1];
    }
    case 'build':case 'parallel':{
      const edges=adj(n),busy=new Set(),memo=[];
      function walk(i){
        if(busy.has(i))throw Error('cycle');
        if(memo[i])return memo[i];
        busy.add(i);const t=positive[i]+Math.max(0,...edges[i].map(walk));busy.delete(i);return memo[i]=t;
      }
      let duration;
      try{duration=Math.max(0,...row(n,walk))}catch(e){if(e.message!=='cycle')throw e;duration=-1}
      return id==='build'?[[edges],duration!==-1]:[[positive,edges],duration];
    }
    case 'dp':return [[positive],Math.max(...row(1<<n,mask=>mask&(mask<<1)?0:sum(subset(positive,mask))))];
    case 'coins':{
      const target=random(16);let depth=0,layers=[0];
      while(layers.length&&!layers.includes(target)){
        layers=Array.from(new Set(layers.flatMap(x=>positive.map(s=>x+s)).filter(y=>y<=target)));depth++;
      }
      return [[positive,target],layers.length?depth:-1];
    }
    case 'schedule':return [[intervals],max(intervals,rows=>rows.every(([l,r],i)=>rows.slice(i+1).every(([x,y])=>r<=x||y<=l))?rows.length:0)];
    case 'union':{
      const m=n||1,links=row(random(12),()=>[random(m),random(m)]);
      let labels=row(m,i=>i);
      return [[m,links],links.map(([x,y])=>{labels=labels.map(v=>v===labels[x]?labels[y]:v);return new Set(labels).size})];
    }
    case 'retry':{
      const width=random(7);return [[a,width],a.findIndex((x,i)=>a.slice(Math.max(0,i-width),i).includes(x))];
    }
    case 'budget':{
      const amount=random(19);return [[positive,amount],Math.max(0,...slice(positive).filter(x=>sum(x)<=amount).map(x=>x.length))];
    }
    case 'capacity':{
      const days=1+random(7);
      let best=sum(positive);
      for(let mask=0;mask<(1<<Math.max(0,n-1));mask++){
        const loads=[0];positive.forEach((v,i)=>{if(i&&(mask&(1<<(i-1))))loads.push(0);loads[loads.length-1]+=v});
        if(loads.length<=days)best=Math.min(best,Math.max(...loads));
      }
      return [[positive,days],best];
    }
    default:throw Error('Missing oracle '+id);
  }
}
function javaArg(type,x){
  if(type==='Node')return 'list('+x.join(',')+')';
  if(Array.isArray(x))return 'new '+type+JSON.stringify(x).replaceAll('[','{').replaceAll(']','}');
  return JSON.stringify(x);
}
test('compare Java exercises and timed tasks with independent small-input oracles',{timeout:35000},t=>{
  const drills=[...api.ds,...api.mocks],tmp=fs.mkdtempSync(path.join(os.tmpdir(),'learn-oracle-'));
  t.after(()=>fs.rmSync(tmp,{recursive:true,force:true}));
  const file=path.join(tmp,'All.java');
  const classes=drills.map((d,i)=>{
    const types=d.signature.split('(')[1].split(',').map(t=>t.trim().split(' ')[0]);
    const tests=row(32,()=>{
      const [args,want]=sample(d.id);
      if(api.ds.includes(d))assert.equal(JSON.stringify(api.model(d.id,args).result),JSON.stringify(want),d.id+JSON.stringify(args));
      return [args.map((x,i)=>javaArg(types[i],x)).join(','),JSON.stringify(want).replaceAll(',',', ')];
    });
    return api.src({...d,tests},d.code).replace('import java.util.*;','').replace('class Practice','class Check'+i);
  });
  fs.writeFileSync(file,'import java.util.*; class All { public static void main(String[] args){'+drills.map((d,i)=>'Check'+i+'.main(args);').join('\n')+'}}\n'+classes.join('\n'));
  const result=spawnSync('java',[file],{encoding:'utf8',timeout:30000});
  if(result.error?.code==='ENOENT')return t.skip('JDK required for the Java round trip');
  assert.equal(result.status,0,(result.stderr+result.stdout).slice(-1200));
  assert.equal((result.stdout.match(/Test \d+ passed/g)||[]).length,832);
});
