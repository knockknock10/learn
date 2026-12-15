// This is an original diagnostic. The group labels support the post-test study plan.
const DIAGNOSTIC=[
  ['Quantitative','A price rises 25% and then falls 20% from its new value. What is the net change?',['5% higher','Unchanged','5% lower'],1,'Set the original to 100. Multiplying by 1.25 and then 0.8 returns 100. The percentages use different bases.'],
  ['Quantitative','A finishes a batch alone in 12 hours. B needs 18 hours. They work independently on disjoint portions at constant rates. How long together?',['7 h 12 min','7 h 20 min','15 h'],0,'Per hour they finish 1/12 + 1/18 = 5/36 of the batch. Its reciprocal is 7.2 hours. The decimal 0.2 is 12 minutes.'],
  ['Quantitative','A box holds 3 defective and 7 working units. Pick two uniformly without replacement. What is the probability of at least one defect?',['9/100','3/10','8/15'],2,'The complement is two working units. Subtract (7/10)(6/9) from 1 to get 48/90 = 8/15.'],
  ['Quantitative','In one shift 30 requests average 100 ms and another 70 average 200 ms. What is the combined mean?',['150 ms','170 ms','180 ms'],1,'Add the total durations, 3,000 and 14,000 ms, then divide by 100 requests. A plain average of the means ignores group size.'],
  ['Quantitative','A 240 m train moving at 72 km/h crosses a 160 m platform. How long from the front entering to the rear leaving?',['20 s','12 s','8 s'],0,'The front travels 240 + 160 = 400 m. Divide by 72/3.6 = 20 metres per second.'],
  ['Quantitative','Of 120 applicants, 72 passed coding, 60 passed SQL and 42 passed both. How many passed neither?',['12','18','30'],2,'Count each person once. The union contains 72 + 60 − 42 = 90. Subtract that from 120.'],
  ['Reasoning','Only candidates who pass coding can be interviewed. Ira passed coding. What follows?',['Ira is guaranteed an interview','Ira cannot be interviewed','We cannot infer whether Ira will be interviewed'],2,'Passing coding is necessary. The statement leaves room for other requirements and does not imply that everyone passing is interviewed.'],
  ['Reasoning','A must finish before C. B must finish before C and D. In a sequential schedule which order is legal?',['B, D, A, C','A, C, B, D','D, B, A, C'],0,'In the first order B precedes both dependants, and A precedes C. Each alternative places one dependant ahead of B.'],
  ['Reasoning','Three tests always print exactly one line each. A is before B. C is after A. Which position is fixed?',['B is last','A is first','C is second'],1,'Both B and C must follow A. Their relative order is unspecified, so only the position of A is fixed.'],
  ['Reasoning','A fair coin is flipped three times. Given the first is heads, what is the probability of exactly two heads overall?',['1/4','3/8','1/2'],2,'The remaining outcomes HH, HT, TH and TT are equally likely. Exactly HT and TH add one head.'],
  ['Reasoning','Service X handled 200 requests with 4 failures. Y handled 800 with 8 failures. Which statement is correct?',['X has twice the failure rate of Y','Y has twice the failure rate of X','The rates are equal'],0,'Normalize by traffic. X failed on 2% and Y on 1%. Y has more errors in absolute terms.'],
  ['Reasoning','There are 8 identical-looking coins. One is heavier. How many balance-scale weighings are sufficient in the worst case, with an optimal strategy?',['1','2','3'],1,'Weigh three against three. A tie leaves two candidates. Otherwise take the heavier three. One comparison within either remaining group identifies the coin. One weighing has only three outcomes.'],
  ['Communication','Which update distinguishes an observation from a causal claim?',['The new cache fixed the outage.','After the rollback the error rate fell from 6% to 1%. We are checking traffic changes.','Everything looks much better now.'],1,'The second gives a measurement, a time relationship and an open question. A sequence of events alone does not establish cause.'],
  ['Communication','A colleague writes “The worker retried the job after it expired.” Which rewrite specifies that the claim expired?',['After the job expired, the worker retried it.','It expired and was retried.','The worker retried the job after the claim expired.'],2,'Name the entity with the deadline explicitly. The first alternative assigns the expiry to the job itself.'],
  ['Communication','Pick the grammatically correct sentence.',['Each of the services has a retry policy.','Each of the services have a retry policy.','Each of the services having a retry policy.'],0,'Each is the singular subject. The plural noun inside the prepositional phrase does not change agreement.'],
  ['Communication','A report says 95% of requests completed within 400 ms. Which claim is supported?',['Mean latency is 400 ms.','At least 95 out of every 100 requests in every minute were fast.','In the reported sample, at most 5% took longer than 400 ms.'],2,'The statement describes the sample as a whole. It says nothing about the mean or the distribution in each individual minute.'],
  ['CS fundamentals','Two transactions read the last seat as free. Each writes a different booking. Which design enforces at most one booking per seat and show?',['Check availability only in the browser','Put a unique database constraint on show and seat and handle the conflict','Read twice before each insert'],1,'Two readers can see the same state. A uniqueness rule at the write boundary lets one insert win and makes the conflicting insert fail.'],
  ['CS fundamentals','A right-side row is absent after a LEFT JOIN. Which expression yields zero for that single group? The right table’s id is non-null on real rows.',['COUNT(right_table.id)','COUNT(*)','COUNT(1)'],0,'The preserved row has nulls on the right. COUNT(column) ignores nulls. The other expressions count the preserved row.'],
  ['CS fundamentals','A thread holds a monitor, then calls Thread.sleep. What happens to the monitor during sleep?',['It is released immediately','It remains held','It is transferred to the oldest waiting thread'],1,'Sleep pauses the current thread without releasing its owned monitors. Calling wait on a monitor the thread owns has different release and reacquisition behavior.'],
  ['CS fundamentals','A server committed a non-idempotent request and lost the reply. What can the client conclude from a timeout alone?',['The write failed','The write succeeded','The outcome is unknown'],2,'The request or its reply might have been lost. A stable operation key and stored result can allow safe retry and lookup.'],
  ['Debugging','In Java, int n = 50000. Which assignment stores 2,500,000,000 exactly?',['long x = (long)n * n','long x = n * n','long x = (long)(n * n)'],0,'The operands determine the multiplication type. Cast before multiplying. An assignment or cast after int multiplication cannot recover an overflowed result.'],
  ['Debugging','A Java binary search uses [lo, hi) and mid = lo + (hi − lo)/2. If a[mid] is too small, what update guarantees progress?',['hi = mid','lo = mid + 1','lo = mid'],1,'The midpoint has been ruled out. In a one-element interval mid equals lo, so assigning lo = mid would repeat the same state.'],
  ['Debugging','A graph contains cycles and every edge costs one. When should an ordinary BFS mark a node seen to avoid duplicate queue entries?',['Only at the goal','After all neighbors are expanded','On first enqueue'],2,'A FIFO queue explores in distance order. Marking on discovery prevents multiple parents from putting the same node in the queue.'],
  ['Debugging','A frequency map for subarray sums begins empty. Which case exposes the missing empty prefix when target = 3?',['[3]','[1, 3]','[2, 2]'],0,'For the first element 3, the earlier prefix needed is 0. Seed frequency 0 with one. In [1,3] the prefix 1 has already been stored when 3 is processed.']
];
PREP_MOCKS.baseline={name:'Screening diagnostic',minutes:30,info:'24 questions on aptitude, reasoning, communication, core CS and debugging. Use the breakdown to choose what to practice next.',questions:DIAGNOSTIC.map(row=>row.slice(1)),skills:DIAGNOSTIC.map(r=>r[0])};
PREP_MOCKS.ownership={
  name:'Ownership interview',minutes:12,info:'Speak first and write a short record. Use your own contribution and reserve the final three minutes for the challenge.',
  prompt:'A reviewer says the change you are proposing is too broad. Describe one real disagreement or scope reduction. What evidence did you gather, which part did you change, and how did you know the narrower change was sufficient? Follow-up: a teammate says the original problem is still open. Respond without overstating the fix.',
  model:'One possible example is Branchline PR 269. The team-grant reducer lost information when a stronger role appeared later. Fixing that helped a prerequisite of a wider access issue. The regression test exercised both orders with stubbed reads. That test says nothing about end-to-end live room membership or revocation. Only use this example for scope if it reflects your decision. For actual reviewer feedback, use the Camel K projected-volume documentation discussion. Name the exact feedback and the revision it prompted.',
  criteria:['I separated my decision from the team’s work','I gave a concrete example or measurement','I explained what changed because of feedback','I named the unresolved work without blaming anyone'],
  links:['story/mount','story/rollback']
};
PREP_MOCKS.debug={
  name:'Debugging interview',minutes:20,info:'Reproduce, reason, then change as little as possible. Explain the tests you would run.',
  prompt:'A service returns the highest-priority team grant. It uses grants.reduce((a, b) => rank[b.role] > rank[a.role] ? b.role : a).role. Reporter ranks below developer. The same two records produce different results after a query plan changes. Explain why. Give the smallest repair and a test that would have failed before it. Then discuss empty input and a direct collaborator assignment.',
  model:'Reporter followed by developer returns a string from the reducer. Its .role is undefined. Reversing them preserves a grant object. Keep the entire winning grant in both branches and read .role after reducing. Handle no grants before reduction. Test permutations, one and three grants, a direct override, and permission outcomes. The source service gives direct collaborators precedence over team grants. Confirm that policy independently.',
  criteria:['I reproduced the issue in both orders','I named the accumulator type invariant','I preserved existing precedence and handled empty input','I distinguished isolated tests from a database or integration test'],
  links:['cs/java','cs/objects']
};
function diagnosticGroups(answers){
  const groups={};
  for(const [i,[topic,,,correct]] of DIAGNOSTIC.entries()){
    const row=groups[topic]??={total:0,right:0,skipped:0};
    row.total++;if(answers[i]===correct)row.right++;if(answers[i]===undefined)row.skipped++;
  }
  return Object.entries(groups).sort((a,b)=>a[1].right/a[1].total-b[1].right/b[1].total);
}
function diagnosticReview(answers){
  const entries=diagnosticGroups(answers),[weak,v]=entries[0];
  const advice={
    Quantitative:['Start with units, then write the denominator before calculating a rate or percentage.','interviews/campus','Try the first aptitude set'],
    Reasoning:['Translate each condition into an implication. Try to construct a counterexample before choosing.','interviews/campus2','Try the second aptitude set'],
    Communication:['Use a specific contribution. State the outcome, the evidence and what remains uncertain.','interviews/ownership','Practice a spoken answer'],
    'CS fundamentals':['Trace two simultaneous operations against the same row. Identify the write that decides the winner.','cs/txn','Revisit transactions'],
    Debugging:['Reproduce a failure with the smallest possible input. Name the invariant before editing.','interviews/debug','Take the debugging interview']
  };
  const [hint,path,label]=advice[weak];
  return prepBox('Section results',entries.map(([topic,g])=>`<div class="pp-rowhead"><strong>${topic}</strong><span>${g.right} / ${g.total} correct · ${g.skipped} skipped</span></div>`).join('')+
    (v.total===v.right?prepText('Every section passed all of these questions. Test your reasoning on a new coding set.')+prepLink('screens','Open coding sets'):prepText('Start with '+weak+'. '+hint)+prepLink(path,label)));
}
