// sql.js 1.13.0, distributed under the MIT license in this directory.
function evaluateSql(SQL, fixture, query) {
  const db = new SQL.Database();
  try {
    db.run(fixture);
    db.run('PRAGMA query_only=ON');
    const stmt = db.prepare(query);
    try {
      const columns = stmt.getColumnNames(), values = [];
      if (columns.length > 12) throw new Error('Select at most twelve columns.');
      while (stmt.step()) {
        const row = stmt.get();
        if (values.length >= 100 || row.some(x => typeof x === 'object' && x !== null || String(x).length > 1000))
          throw new Error('Result too large for this exercise.');
        values.push(row);
      }
      return {columns,values};
    } finally { stmt.free(); }
  } finally { db.close(); }
}
function gradeSql(SQL,{fixtures,solution,query}) {
  query=query.trim().replace(/;$/,'').trim();
  if(!/^(select|with)\b/i.test(query) || query.includes(';'))
    throw new Error('Enter one SELECT or WITH query. Remove extra semicolons.');
  const results=fixtures.map(fixture=>{
    const actual=evaluateSql(SQL,fixture,query);
    const expected=evaluateSql(SQL,fixture,solution);
    const passed=actual.columns.length===expected.columns.length &&
      JSON.stringify(actual.values)===JSON.stringify(expected.values);
    return {actual,expected,passed};
  });
  const failed=results.findIndex(r=>!r.passed);
  return {...results[0],passed:results.map(r=>r.passed),failed,mismatch:failed<0?null:results[failed]};
}
if (typeof module !== 'undefined') module.exports = {gradeSql,evaluateSql};
else {
  importScripts('sql-asm.js');
  const ready=initSqlJs();
  self.onmessage=async ({data})=>{
    try {
      const engine=await ready;
      self.postMessage(data.example?{preview:evaluateSql(engine,data.fixtures[data.index],data.example)}:gradeSql(engine,data));
    }
    catch(e) { self.postMessage({error:String(e.message || e)}); }
  };
}
