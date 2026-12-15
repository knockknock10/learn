// The small cases use straightforward enumeration so they don't rely on the Java solution.
function screeningOracle(id,[a,b,c]){
  switch(id){
    case 'runs':return a.filter((v,i)=>!i||v!==a[i-1]).length;
    case 'pivot':{
      for(let i=0;i<a.length;i++){
        const rotated=a.slice(i).concat(a.slice(0,i));
        if(rotated.every((v,j)=>!j||v>=rotated[j-1]))return i;
      }
      return -1;
    }
    case 'volume':case 'threshold':{
      let count=0,best=Infinity;
      for(let i=0;i<a.length;i++)for(let j=i+1;j<=a.length;j++){
        const fragment=a.slice(i,j);
        if(new Set(fragment).size===2)count++;
        if(fragment.reduce((x,y)=>x+y,0)>=b)best=Math.min(best,j-i);
      }
      return id==='volume'?count:best===Infinity?-1:best;
    }
    case 'tiles':case 'summits':{
      const m=a.length,n=a[0].length;
      let result=0;
      for(let r=0;r<m;r++)for(let col=0;col<n;col++)for(let d=0;r+d<m;d++){
        const left=id==='tiles'?col:col-d;
        if(left<0||col+d>=n)break;
        let full=true;
        for(let y=0;y<=d;y++)for(let x=id==='tiles'?col:col-y;x<=col+(id==='tiles'?d:y);x++)if(!a[r+y][x])full=false;
        if(!full)break;
        if(id==='tiles')result=Math.max(result,(d+1)**2);
        else if(d>0)result++;
      }
      return result;
    }
    case 'bits':return [...(a^b).toString(2)].filter(x=>x==='1').length;
    case 'braces':{
      let s=a;
      while(s.includes('()'))s=s.replaceAll('()','');
      return s.length;
    }
    case 'rooms':return Math.max(0,...a.map(([t])=>a.filter(([x,y])=>x<=t&&t<y).length));
    case 'match':return Array.from(a,(_,i)=>a.startsWith(b,i)).filter(Boolean).length;
    case 'first':{let i=1;while(a.includes(i))i++;return i}
    case 'prefixes':return a.reduce((n,w,j)=>n+a.slice(0,j).filter(p=>w.startsWith(p)).length,0);
    case 'walls':{
      const m=a.length,n=a[0].length;
      let best=Infinity;
      // Remove each candidate door in turn and solve the resulting plain grid.
      for(let open=-1;open<m*n;open++){
        if(open>=0&&!a[Math.floor(open/n)][open%n])continue;
        const dist=Array(m*n).fill(Infinity),q=[0];dist[0]=0;
        for(let head=0;head<q.length;head++){
          const u=q[head],i=Math.floor(u/n),j=u%n;
          for(const [x,y] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1]]){
            const v=x*n+y;
            if(x<0||y<0||x>=m||y>=n||dist[v]!==Infinity||(a[x][y]&&v!==open))continue;
            dist[v]=dist[u]+1;q.push(v);
          }
        }
        best=Math.min(best,dist.at(-1));
      }
      return best===Infinity?-1:best;
    }
    case 'swaps':{
      const connected=Array.from({length:a},(_,i)=>Array.from({length:a},(_,j)=>i===j));
      for(const [u,v] of b)connected[u][v]=connected[v][u]=true;
      for(let k=0;k<a;k++)for(let i=0;i<a;i++)for(let j=0;j<a;j++)
        connected[i][j]||=connected[i][k]&&connected[k][j];
      return c.filter(([u,v])=>connected[u][v]).length;
    }
    case 'ancestor':return b.reduce((total,[v,k])=>{while(k-->0&&v>=0)v=a[v];return total+v},0);
    case 'revenue':{
      let best=0;
      for(let mask=1;mask<2**a.length;mask++){
        const subset=a.filter((_,i)=>mask&(1<<i)).sort((x,y)=>x[0]-y[0]);
        if(subset.every(([start],i)=>i===0||subset[i-1][1]<=start))best=Math.max(best,subset.reduce((s,j)=>s+j[2],0));
      }
      return best;
    }
    default:throw new Error('Missing screen case');
  }
}
function screenSamples(id,seed){
  let state=seed>>>0;
  const rand=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return Math.floor(state/4294967296*n)};
  const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const word=n=>list(n,()=>'abc'[rand(3)]).join('');
  const extra={
    runs:[[-2147483648,-2147483648,2147483647]],pivot:[[7,7,7]],volume:[[]],
    summits:[[[1,1,1],[1,0,1]]],bits:[2147483647,0],braces:[''],rooms:[[[0,2],[0,2],[2,5]]],match:['','abc'],
    first:[[2147483647,1,1,0]],tiles:[[[0]]],prefixes:[['a','a','a','a']],walls:[[[0]]],
    swaps:[1,[],[[0,0]]],threshold:[[1000000000,1000000000,1000000000],3000000000],
    ancestor:[[-1,0,0,1],[[3,3],[1,1],[2,0]]],revenue:[[[0,1,1000000000],[1,2,1000000000],[2,3,1000000000]]]
  };
  return [...screenTask(id).examples,extra[id],...list(29,i=>{
    const n=1+rand(9);
    switch(id){
      case 'runs':case 'first':return [list(rand(20),()=>rand(8)-2)];
      case 'pivot':{
        const a=list(n,()=>rand(6)-1);
        if(i%2)a.sort((x,y)=>x-y);
        const cut=rand(n);return [a.slice(cut).concat(a.slice(0,cut))];
      }
      case 'volume':return [list(rand(18),()=>rand(4))];
      case 'summits':case 'tiles':case 'walls':{
        const w=1+rand(7),g=list(1+rand(6),()=>list(w,()=>Number(rand(4)<(id==='walls'?2:3))));
        if(id==='walls'){g[0][0]=0;g.at(-1)[w-1]=0}
        return [g];
      }
      case 'bits':return [rand(2**31),rand(2**31)];
      case 'braces':return [list(rand(23),()=>'()'[rand(2)]).join('')];
      case 'rooms':case 'revenue':return [list(rand(10),()=>{const start=rand(12);return [start,start+1+rand(5),...(id==='rooms'?[]:[rand(20)])]})];
      case 'match':return [word(rand(24)),word(1+rand(5))];
      case 'prefixes':return [list(rand(10),()=>word(1+rand(4)))];
      case 'swaps':return [n,list(rand(10),()=>[rand(n),rand(n)]),list(rand(10),()=>[rand(n),rand(n)])];
      case 'threshold':return [list(rand(15),()=>rand(17)-7),1+rand(24)];
      case 'ancestor':return [list(n,j=>j?rand(j):-1),list(rand(12),()=>[rand(n),rand(n+2)])];
    }
  })];
}
function screenArgs(id,args){
  const types=screenTask(id).signature.split('(')[1].split(')')[0].split(', ').map(s=>s.split(' ')[0]);
  function literal(value){
    if(Array.isArray(value))return '{'+value.map(literal).join(',')+'}';
    return JSON.stringify(value);
  }
  return args.map((v,i)=>(Array.isArray(v)?'new '+types[i]:'')+literal(v)+(types[i]==='long'?'L':'')).join(', ');
}
// This fingerprint guards against copying results for the wrong draft. It is not a security credential.
function screenTag(id,seed,body){
  const str=[id,seed,body].join('|');
  let n=2166136261;
  for(let i=0;i<str.length;i++)n=Math.imul(n^str.charCodeAt(i),16777619);
  return (n>>>0).toString(16);
}
function screenJava(id,seed,body){
  const t=screenTask(id),tag=screenTag(id,seed,body);
  const tests=screenSamples(id,seed).map((args,i)=>`        check(${i+1}, () -> solve(${screenArgs(id,args)}), ${screeningOracle(id,args)}L);`);
  return `import java.util.*;
import java.util.function.LongSupplier;

class Screen {
    static ${t.signature} {
        ${(body.trim()||'throw new UnsupportedOperationException("Write your method first");').replaceAll('\n','\n        ')}
    }

    static int passed;
    static void check(int index, LongSupplier run, long expected) {
        try {
            long actual = run.getAsLong();
            if (actual == expected) { passed++; return; }
            System.out.println("Case " + index + " expected " + expected + ", got " + actual);
        } catch (RuntimeException e) {
            System.out.println("Case " + index + " threw " + e.getClass().getSimpleName());
        }
    }

    public static void main(String[] args) {
${tests.join('\n')}
        System.out.println("LEARN ${id} ${tag} " + passed + "/${tests.length}");
    }
}
`;
}
function readScreenReport(id,seed,body,report){
  const m=report.trim().match(/^LEARN ([a-z]+) ([a-f0-9]+) (\d{1,2})\/32$/);
  if(!m||!body.trim()||m[1]!==id||m[2]!==screenTag(id,seed,body)||Number(m[3])>32)return null;
  return Number(m[3]);
}
