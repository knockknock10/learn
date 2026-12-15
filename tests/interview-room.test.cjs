const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {spawnSync}=require('node:child_process'),os=require('node:os');
const ctx=vm.createContext({}),run=s=>vm.runInContext(s,ctx);
for(const name of ['content/portfolio','portfolio','content/screen-code','screen-cases']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',name+'.js'),'utf8'),ctx,{filename:name});
}
test('all project drills have distinct URLs and follow-ups, source evidence and correct simulation boundaries',()=>{
  const rows=run('portfolioDeck()');assert.equal(new Set(rows.map(d=>d.href)).size,20);
  for(const r of rows){assert.ok(r.question&&r.why.length>130);assert.equal(r.key,r.href)}
  assert.deepEqual(Array.from(run('roleExercise(["reporter","developer"])')),['undefined','developer']);
  assert.deepEqual(Array.from(run('roleExercise(["developer","reporter"])')),['developer','developer']);
  assert.deepEqual(Array.from(run('roleExercise(["developer","maintainer"],"reporter")')),['reporter','reporter']);
  for(const delay of [15,30,45])for(const grace of [10,30,60]){
    const result=run('incidentReplay('+delay+','+grace+')');
    assert.equal(result.at(-1)[2],delay>grace?'Resolved':'Consistent');
    assert.equal(result.some(r=>r[2]==='Incident open'),delay>grace);
    assert.equal(result.filter(r=>r[1].includes('ignored')).length,2);
  }
});
test('all timed Java answers match independent oracles across every generated test',{timeout:60000},()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'screen-check-'));
  try{
    const forms=run('Object.values(CODING_FORMS)'),ids=forms.flatMap(f=>f.tasks);
    assert.equal(ids.length,16);assert.equal(new Set(ids).size,ids.length);
    const published=[[3,0],[2,-1],[4,0],[1,5],[3,0],[2,0],[2,0],[3,2],[2,1],[4,1],[5,2],[4,-1],[2,0],[3,1],[2,-1],[10,12]];
    const programs=[],results=[];
    for(const [i,id] of ids.entries()){
      ctx.id=id;
      assert.deepEqual(Array.from(run('screenTask(id).examples.map(a=>screeningOracle(id,a))')),published[i],id);
      for(const seed of [42,1797264000000,2147483647]){
        ctx.seed=seed;
        const size=run('screenSamples(id,seed).length');assert.equal(size,32);
        const task=run('screenTask(id)');ctx.body=task.code;
        const program=run('screenJava(id,seed,body)');
        const tag=run('screenTag(id,seed,body)');
        const name='C'+programs.length;
        programs.push(program.slice(program.indexOf('class Screen')).replace('class Screen','class '+name));
        ctx.report='LEARN '+id+' '+tag+' 32/32';results.push(ctx.report);
        assert.equal(run('readScreenReport(id,seed,body,report)'),32);
        assert.equal(run('readScreenReport(id,seed,body+" ",report)'),null);
        assert.equal(run('readScreenReport(id,seed,body,report.replace("32/32","33/32"))'),null);
        assert.equal(run('readScreenReport(id,seed,body,report.replace("32/32","0/32"))'),0);
      }
    }
    const main='import java.util.*;import java.util.function.LongSupplier;class All {public static void main(String[] args){'+programs.map((_,i)=>'C'+i+'.main(args);').join('\n')+'}}\n';
    const file=path.join(dir,'All.java');fs.writeFileSync(file,main+programs.join('\n'));
    const p=spawnSync('java',[file],{encoding:'utf8',timeout:45000});
    assert.equal(p.status,0,p.stderr?.slice(0,800));
    assert.deepEqual(p.stdout.trim().split(/\r?\n/),results);
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
});

test('large inputs exercise the published size bounds and 64-bit totals in each screen',{timeout:40000},()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'screen-bounds-'));
  try{
    const answers=run('Object.keys(SCREEN_PROBLEMS).map(id=>screenTask(id))');
    const methods=answers.map(d=>'static class '+d.id+' { static '+d.signature+' {\n'+d.code+'\n} }').join('\n');
    const harness=`import java.util.*;
class Bounds {
    static int count=0;
    static void test(long a,long b) {
        if(a!=b) throw new AssertionError("case "+count+": "+a+" versus "+b);
        count++;
    }
    static int[][] ones(int n) {
        int[][] a=new int[n][n];
        for(int[] r:a)Arrays.fill(r,1);
        return a;
    }
    public static void main(String[] args) {
        int n=200000;
        int[] a=new int[n];
        for(int i=0;i<n;i++) a[i]=i%2;
        test(runs.solve(a), n);
        test(pivot.solve(a), -1);
        test(volume.solve(a), (long)n*(n-1)/2);
        long triangles=0;
        for(int h=2; h<=400; h++) triangles+=(long)(801-h)*(802-2*h);
        test(summits.solve(ones(800)),triangles);
        test(bits.solve(2147483647,0),31);
        test(braces.solve(")".repeat(n)),n);
        int[][] slots=new int[n][2];for(int[] s:slots)s[1]=7;
        test(rooms.solve(slots),n);
        test(match.solve("a".repeat(n),"a".repeat(100000)),100001);
        for(int i=0;i<n;i++)a[i]=n-i;
        test(first.solve(a),n+1);
        test(tiles.solve(ones(1000)),1000000);
        String[] words=new String[100000];Arrays.fill(words,"ab");
        test(prefixes.solve(words),4999950000L);
        test(walls.solve(new int[400][400]),798);
        int[][] edges=new int[n][2], q=new int[n][2];
        int[] par=new int[100000];
        for(int i=0;i<n;i++){edges[i][0]=i%99999;edges[i][1]=i%99999+1;q[i][0]=99999;q[i][1]=0;}
        test(swaps.solve(100000,edges,q),n);
        Arrays.fill(a,1000000000);
        test(threshold.solve(a,100000000000000L),100000);
        for(int i=0;i<par.length;i++)par[i]=i-1;
        test(ancestor.solve(par,q),99999L*n);
        int[][] jobs=new int[n][3];
        for(int i=0;i<n;i++)jobs[i]=new int[]{i,i+1,1000000000};
        test(revenue.solve(jobs),200000000000000L);
        System.out.println(count);
    }
    ${methods}
}`;
    const file=path.join(dir,'Bounds.java');fs.writeFileSync(file,harness);
    const p=spawnSync('java',[file],{encoding:'utf8',timeout:34000});
    assert.equal(p.status,0,p.stderr?.slice(0,800));
    assert.equal(p.stdout.trim(),'16');
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
});
