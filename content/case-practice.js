// Each transfer case changes one constraint from the worked example.
const CASE_PRACTICE = {
  java:['A Java record stores a mutable List of tags in its key. The reference is final. Is it safe to add another tag after insertion?',
    ['Yes, a record freezes all nested objects','Only if the change cannot affect equality or hashing','Yes, if there are fewer than 16 keys'],1,
    'A final field still points to the same list, but adding a tag changes the list’s contents and may change its hash. A defensive copy such as List.copyOf works when the elements themselves are immutable.',
    'Use one key whose hash depends on a mutable ID. Log the hash before and after changing it and compare key lookup with a stable record key. A collision may conceal the bug in one run. The durable fix is stable identity.'],
  objects:['The third send times out. The customer requires at most three total attempts, including the original.',
    ['Stop after three calls and record the final outcome','Schedule a fourth call because three retries are allowed','Reset the counter after each response'],0,
    'Attempts count the original request too. Allowing three additional retries gives four calls. A timeout can also leave the remote result unknown, so keep the same logical event key.',
    'Make a fake sender return timeout, timeout, success. Expect three calls and no fourth. For a permanent rejection, expect exactly one. For three timeouts, assert that the worker stops and records an unresolved or failed state under its contract.'],
  os:['A request takes 200 ms, with 40 ms on CPU and 160 ms waiting. The CPU becomes four times faster. Assume waiting is unchanged.',
    ['50 ms','80 ms','170 ms'],2,
    'Only the 40 ms component changes. It falls to 10 ms. Add the original 160 ms wait. Improving one component gives less benefit when another component dominates.',
    'Compare elapsed time to user and system CPU time for both runs. A sleeping process should accumulate little CPU time. To investigate a real server, compare thread states and lock wait with pool wait and query durations.'],
  race:['Two requests transfer between the same accounts in opposite directions. Each locks its source first and then its destination. Both stop making progress.',
    ['Mark the account objects volatile','Always acquire both locks by increasing account ID','Add an extra counter for failed transfers'],1,
    'The first request can hold A while waiting for B and the second can hold B while waiting for A. A shared lock order removes the circular wait for this pair. Keep the whole transfer in the same critical section.',
    'Force both threads to read 10 before either writes. A barrier makes 11 reproducible. Replace the split read and write with a single atomic increment and expect 12. For transfers assert that total funds remain unchanged and no intermediate state is visible to other participating operations.'],
  model:['Three deliveries have 2, 0 and 1 attempts. What does a LEFT JOIN return for COUNT(*) and COUNT(attempt.n)?',
    ['4 and 3','3 and 3','4 and 4'],0,
    'The three attempts yield three real rows. The idle delivery contributes one placeholder with a null attempt key. COUNT(*) sees four rows and COUNT(attempt.n) sees three values.',
    'Use deliveries (A,7), (A,8) and (B,7). Insert two attempts for the first and one for the last. Verify that a second (A,7) violates the business key but (B,7) is allowed. Check both counts.'],
  index:['Your index orders by (tenant, created_at DESC, id DESC). A new dashboard wants the 20 latest jobs across every tenant. Why might it still require a sort?',
    ['A B-tree never supports descending order','LIMIT always scans all rows','Entries are grouped by tenant before time'],2,
    'The index gives the correct order inside one tenant. Reading it end to end would group dates by tenant. A separate time-first index may help if this global query is frequent enough to justify its write cost.',
    'Use the same generated rows, update planner statistics and compare plans on the same SELECT. Record actual rows, buffers and timings over several runs. If the plan stays a scan, explain table size or selectivity instead of promising improvement.'],
  txn:['The first transaction decrements the last seat but rolls back before it commits. A second identical conditional UPDATE was waiting at Read Committed. What can happen now?',
    ['The slot is permanently sold out','The second updater can reserve the restored seat','Both transactions must be committed manually'],1,
    'Rollback removes the first transaction’s tentative change. After the lock is released the second updater can see an available seat. Contrast this with a commit, which leaves zero remaining.',
    'Record two traces. After A commits, B returns zero rows. After A rolls back, B can return the seat and its new remaining value of zero. Insert a booking only when a row was returned and commit both changes together.'],
  net:['A pooled connection is warm and DNS is cached. Under the example assumptions, network round-trip time doubles to 80 ms and the handler still takes 10 ms. Estimate time to first byte.',
    ['90 ms','170 ms','250 ms'],0,
    'With connection setup already complete, the request requires one 80 ms round trip plus 10 ms of server work. This simplified estimate leaves out queueing and retransmissions.',
    'Record lookup, connection, TLS, wait for first byte and transfer for two requests. If a phase is missing, inspect cache or connection reuse. State the negotiated protocol and avoid attributing all waiting time to server CPU.'],
  api:['Two tenants both send request ID e9 to create deliveries. They have different payloads. Which identity is appropriate?',
    ['One global key e9 for all users','The request timestamp alone','Authenticated tenant, operation and e9'],2,
    'A tenant’s key belongs to its own operation. Scope lookup and uniqueness to that identity. Inside that scope, compare the input fingerprint before treating a request as a replay.',
    'One possible contract returns the existing status URL for an identical in-flight request, 409 for another payload using the same scoped key and 403 for an authenticated user lacking permission. Document the expiry and the possibility of a new operation afterward.'],
  go:['Eight workers each finish one task every 200 ms. Jobs arrive steadily at 45 per second. Starting empty, how long does a buffer of 100 waiting jobs buy at those rates?',
    ['2.2 seconds','20 seconds','The buffer never fills'],1,
    'Capacity is 8 divided by 0.2, or 40 jobs per second. The queue grows by 5 per second, so 100 waiting slots last about 20 seconds after the workers are busy.',
    'Make workers block on a cancellable fake. Fill the queue and let a producer wait to send. Cancel, ensure both send and receive paths can exit, then wait for every goroutine with a test deadline. Check the cancellation path of the handler as well.'],
  scale:['After a burst leaves 2,400 queued jobs, workers finish 130 per second while 90 new jobs arrive each second. How long does recovery take?',
    ['60 seconds','About 18 seconds','About 27 seconds'],0,
    'Spare throughput is 130 − 90 = 40 jobs per second. The backlog needs 2,400 / 40 = 60 seconds. Using gross throughput ignores continuing arrivals.',
    'Run a fixed workload at one, four and eight workers. Keep the receiver delay and payload identical. Start the clock at enqueue, record handler start and completion, separate failures, and keep raw results. Report the workload beside the measured percentile.'],
  lease:['A worker holding generation 6 loses its lease. Worker B claims generation 7. The stale worker tries to extend its lease. Where should the generation check go?',
    ['Only on initial insertion','Only when a job is marked done','On heartbeats as well as terminal writes'],2,
    'A stale heartbeat could otherwise extend a newer claim. Check ownership on every mutation that depends on the claim. Handle a zero-row update as lost ownership and stop that worker’s write path.',
    'Simulate A sending and losing the response. B reclaims the job and sends again. Assert that A updates zero rows after B’s claim. With receiver deduplication enabled, verify two HTTP calls and one committed effect.'],
  cache:['Two tenants both have job 42. A shared cache uses only job ID. Both entries are refreshed every second. What is the defect?',
    ['The expiry is too long','The key can mix tenants even when the data is fresh','The database needs a time index'],1,
    'Freshness cannot fix an identity collision. Include tenant and relevant access scope in the key and enforce authorization before returning a result.',
    'Simulate a read of version 4 that writes into cache after version 5 was committed and invalidated. Compare simple TTL with conditional version checks. Use different data for each tenant and assert each tenant sees only its own result.'],
  docker:['The API responds from inside its container on 127.0.0.1 but another container cannot connect over the intended network. What should you inspect first?',
    ['The process bind address and the intended service port','The number of compiler stages','The source file extension'],0,
    'Loopback is local to that network namespace. Verify the service listens on the intended container interface and port, then check service routing. Publishing a port cannot make an exclusively loopback listener accept traffic sent to another interface.',
    'List the files copied into the final image. Check that the service can read its certificates and write only to intended directories under its runtime identity. Exercise startup with missing configuration and verify the error is clear.'],
  kube:['The application needs 75 seconds to initialize. Its checks begin too early and repeatedly restart it. Which change addresses that phase?',
    ['Increase normal request timeouts','Configure a startup probe with an adequate failure budget','Mark every new pod ready immediately'],1,
    'A startup probe gives initialization a separate budget. Choose its period and failure threshold with headroom over the slowest expected startup. Readiness and liveness take over after startup succeeds.',
    'Write down the expected result for slow boot, dependency outage and a local deadlock. Separate initial delay, traffic removal and restart. In a projected volume sketch each final file path and identify a collision before applying the manifest.'],
  ci:['New code reads two new columns. You need the option of rolling back to a reader that still uses one old column. What should you verify before switching traffic?',
    ['Only that new rows have non-null primary keys','Only that a fresh database starts','The old reader still sees current values for rows written by the new version'],2,
    'Keeping the old column present is insufficient if compatible writes have stopped. Test the transition using the actual old reader and new writes, including edits to backfilled records.',
    'Prepare a previous-version database with synthetic rows, run the migration twice and verify idempotency or expected refusal. Reconcile values and counts, simulate a failed cutover, and demonstrate a safe fallback.'],
  iac:['After adding a moved block, the reviewed plan still proposes replacement because a resource property changed. What follows?',
    ['Investigate the property and recovery plan before applying','The moved block guarantees an in-place update','Remove state so the difference disappears'],0,
    'A moved block describes identity across addresses. It cannot make an incompatible property change updatable. Verify why the provider requires replacement and whether you can avoid or safely plan it.',
    'Annotate a saved sample plan. Identify the old and new addresses, any property requiring replacement, an in-place tag change and one sensitive value to omit. State how you would recover before considering a real deployment.']
};
function prepCS(d){
  const [second,choices,answer,reason,solution]=CASE_PRACTICE[d.id];
  const qs=[[d.question,d.answers,d.correct,d.why],[second,choices,answer,reason]];
  const card=(q,i)=>prepBox(i?'Change one condition':'Check your reasoning',`<form class="pp-flow" id="case-${i}"><fieldset><legend>${esc(q[0])}</legend>${prepChoices('choice',q[1])}</fieldset><button class="pp-btn pp-main">${i?'Check scenario':'Check answer'}</button><div role="status" id="feedback-${i}"></div></form>`);
  const related={java:'java/pair',objects:'story/queue',os:'cs/net',race:'cs/txn',model:'sql/counts',index:'sql/latest',txn:'sql/never',net:'cs/api',api:'project',go:'cs/scale',scale:'project',lease:'project',cache:'cs/lease',docker:'cs/kube',kube:'story/mount',ci:'story/rollback',iac:'cs/ci'};
  const relatedKey=related[d.id];
  prepEl('pp-activity').innerHTML=`<div class="pp-grid"><div class="pp-flow">
    ${prepBox('The core idea',prepText(d.concept))}
    ${prepBox('Worked example',prepText(d.example)+prepCode(d.snippet))}
    ${prepBox('Try it yourself',prepText(d.task)+notesEditor({id:'pp-evidence',label:'My practical answer',placeholder:'Prediction, observed result, smallest counterexample and remaining questions…'})+prepDetail('Compare with a worked approach',prepText(solution))+prepLink(relatedKey,relatedKey==='project'?'Open the queue lab':prepItem(relatedKey).title))}
    </div><div class="pp-flow">${qs.map(card).join('')}<p role="status" id="case-count"></p></div></div>`;
  wireNotes(prepNote('case/'+d.id),'pp-evidence');
  const record='checks:'+d.key;
  const grades=prepGet(record,[null,null]);
  const feedback=(i)=>{
    const correct=grades[i]===qs[i][2];
    prepEl('feedback-'+i).innerHTML=`<div class="pp-feedback"><strong>${correct?'Correct':'Try again'}</strong>${prepText(qs[i][3])}</div>`;
  };
  const count=()=>{const n=qs.filter((q,i)=>q[2]===grades[i]).length;prepEl('case-count').textContent=`${n} of 2 checks correct`;return n};
  qs.forEach((q,i)=>{
    const form=prepEl('case-'+i);
    if(Number.isInteger(grades[i])){
      form.querySelectorAll('input')[grades[i]].checked=true;feedback(i);
    }
    form.onchange=()=>{prepEl('feedback-'+i).textContent='Submit this choice to check it.'};
    form.onsubmit=e=>{
      e.preventDefault();grades[i]=Number(new FormData(form).get('choice'));feedback(i);
      prepSet(record,grades);prepSet('both:'+d.key,count()===2);prepComplete(d);
    };
  });
  count();
}
