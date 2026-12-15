// Parameters are entirely local. The worker creates a fresh in-memory database per run.
const SQL_SETS = [
  {repos:[[1,'Atlas'],[2,'Beacon'],[3,'Cedar'],[4,'Dune']],
   jobs:[[1,1,'ok',80],[2,2,'failed',140],[3,1,'failed',110],[4,1,'ok',120],[5,2,'ok',120],[6,3,'running',null],[7,2,'failed',140],[8,1,'ok',80],[9,2,'ok',40]]},
  {repos:[[1,'One'],[2,'Two'],[3,'Three'],[4,'Four'],[5,'Five']],
   jobs:[[8,3,'failed',200],[2,1,'running',null],[3,3,'failed',50],[5,1,'ok',100],[12,5,'ok',100],[9,3,'ok',100],[6,3,'ok',10],[10,3,'ok',50],[13,4,'failed',100],[15,1,'running',null],[16,5,'ok',100]]}
];
function sqlFixture(data){
  const values=rows=>rows.map(row=>'('+row.map(x=>x===null?'NULL':typeof x==='string'?"'"+x+"'":String(x)).join(',')+')').join(',');
  return `CREATE TABLE repos(id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE jobs(id INTEGER PRIMARY KEY, repo_id INTEGER NOT NULL REFERENCES repos(id), state TEXT NOT NULL, ms INTEGER);
INSERT INTO repos VALUES ${values(data.repos)};
INSERT INTO jobs VALUES ${values(data.jobs)};`;
}
const SQL_DRILLS = [
  ['slow','Find slow successes','Filtering','Return id, ms for successful jobs (state = ok) taking at least 100 ms. Sort slowest first, then smallest id.','Use AND for simultaneous conditions. Sort each column independently.',
`SELECT id, ms FROM jobs
WHERE state = 'ok' AND ms >= 100
ORDER BY ms DESC, id`,
  'WHERE filters individual rows. A tie on ms needs a second column for a predictable answer. A comparison with NULL is unknown and fails the filter.'],
  ['pending','Handle missing times','NULL','Return id, repo_id of jobs without a duration in ascending id order.','NULL is a missing value. Equality to NULL will never be true.',
`SELECT id, repo_id FROM jobs
WHERE ms IS NULL
ORDER BY id`,
  'IS NULL tests for missing data. Zero would mean a measured duration, so replacing NULL with zero before filtering would change the meaning.'],
  ['report','Name the failed jobs','Inner join','Return job id and repository name for each failed job, in ascending job id order.','Match the job’s repo_id with the repository’s id.',
`SELECT j.id, r.name
FROM jobs AS j JOIN repos AS r ON r.id = j.repo_id
WHERE j.state = 'failed'
ORDER BY j.id`,
  'A join matches related rows. Each job references one unique repository, so the join keeps one row per matching job. Matching the two id columns directly would connect unrelated entities.'],
  ['counts','Include idle repositories','Left join','Return repository name and count of successful jobs for every repository, including zero. Order by repository id.','A WHERE filter on the right table can erase the rows you wanted to keep. Count a non-null job key.',
`SELECT r.name, COUNT(j.id) AS successes
FROM repos r LEFT JOIN jobs j
  ON j.repo_id = r.id AND j.state = 'ok'
GROUP BY r.id, r.name
ORDER BY r.id`,
  'LEFT JOIN keeps each left row even when no right row matches. COUNT(*) would count its placeholder. COUNT(j.id) skips the missing key.'],
  ['repeat','Spot repeated failures','Aggregation','Return repo_id and number of failures, only for repositories with at least two failures. Sort by repo_id.','First choose rows with WHERE. Then choose groups with HAVING.',
`SELECT repo_id, COUNT(*) AS failures
FROM jobs WHERE state = 'failed'
GROUP BY repo_id HAVING COUNT(*) >= 2
ORDER BY repo_id`,
  'Counting all jobs before filtering would mix successes with failures. HAVING can use a group count after aggregation.'],
  ['never','Find repos without a success','Anti-join','Return the names of repositories with no successful job, even if they have never run a job. Order by repository id.','Test whether a matching success exists for that particular repository.',
`SELECT r.name FROM repos r
WHERE NOT EXISTS (
  SELECT 1 FROM jobs j
  WHERE j.repo_id = r.id AND j.state = 'ok'
)
ORDER BY r.id`,
  'One failure cannot prove the absence of success. A correlated subquery checks for a counterexample. With no jobs the inner query is empty, so NOT EXISTS is true.'],
  ['rate','Calculate success rate','Conditional aggregation','For each repo with a completed job (ok or failed), return repo_id and percentage successful, rounded to one decimal. Order by repo_id.','Use 100.0 to force decimal division. Remove running rows before calculating the denominator.',
`SELECT repo_id,
  ROUND(100.0 * SUM(CASE WHEN state = 'ok' THEN 1 ELSE 0 END) / COUNT(*), 1) AS pct
FROM jobs WHERE state IN ('ok','failed')
GROUP BY repo_id ORDER BY repo_id`,
  'CASE translates a success into one and a failure into zero. Dividing their sum by the count gives the proportion. Leaving running jobs in this denominator would understate the success rate.'],
  ['latest','Keep one latest result','ROW_NUMBER','Return repo_id, id and state for the job with greatest id in each nonempty repository. Sort by repo_id.','Give each job a position inside its repository, newest first. Filter from an outer query.',
`WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY repo_id ORDER BY id DESC
  ) AS pos FROM jobs
)
SELECT repo_id, id, state FROM ranked
WHERE pos = 1 ORDER BY repo_id`,
  'A window keeps all columns from a single row. An independent MAX(state) would choose the alphabetically last state, which can belong to a different job.'],
  ['ties','Include latency ties','DENSE_RANK','For each repo return all completed jobs in its two slowest distinct durations. Output repo_id, id, ms. Sort by repo_id, then ms descending, then id ascending.','Give equal durations the same rank. Use id only for the final display order.',
`WITH ranked AS (
  SELECT *, DENSE_RANK() OVER (
    PARTITION BY repo_id ORDER BY ms DESC
  ) AS pos FROM jobs WHERE ms IS NOT NULL
)
SELECT repo_id, id, ms FROM ranked
WHERE pos <= 2 ORDER BY repo_id, ms DESC, id`,
  'DENSE_RANK labels durations 140, 140, 120 as 1, 1, 2. RANK gives 1, 1, 3. ROW_NUMBER forces three distinct positions. Pick the one that matches the tie rule.'],
  ['total','Compute a running cost','Window frame','Return repo_id, id and cumulative successful duration within that repo. Show successful jobs only, ordered by repo_id and then ascending job id.','Use a SUM window partitioned by repo and ordered by job id.',
`SELECT repo_id, id, SUM(ms) OVER (
  PARTITION BY repo_id ORDER BY id
  ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
) AS running_ms
FROM jobs WHERE state = 'ok'
ORDER BY repo_id, id`,
  'A group would collapse all jobs into one row per repo. The frame extends from the first success through this one and resets for the next repository.']
].map(([id,title,pattern,problem,hint,code,why])=>({id,title,pattern,problem,hint,code,why}));

// Longest durations deliberately come late in id order. Distinct ties, missing rows and zero
// durations expose common errors when the sample happens to agree with a faulty query.
SQL_SETS.push({repos:[[1,'Zephyr'],[2,'Elm'],[3,'Dart'],[4,'Blue'],[5,'Air']],
  jobs:[[1,2,'ok',0],[2,3,'ok',110],[3,3,'ok',180],[4,3,'ok',180],[6,3,'failed',130],
    [7,2,'failed',50],[8,2,'failed',51],[9,1,'running',null],[10,4,'failed',110],
    [11,4,'failed',110],[12,3,'ok',100],[13,4,'running',null],[14,3,'ok',205]]});

const SQL_STEPS={
  slow:['A table has one row per job. FROM names the table. WHERE decides which individual rows qualify. SELECT picks the columns to return. ORDER BY lists sort priorities from most to least important.',
    "SELECT id, ms FROM jobs WHERE state = 'ok' ORDER BY id",
    'Look for the successful job at exactly 100 ms in dataset 3. A strict > comparison loses it. A duration of 0 is a valid measurement.',
    'Why is sorting only by ms risky even if the output looks right?',
    'Two successes can take the same time. Use the unique id as the second key so their relative order is defined.'],
  pending:['NULL means no recorded value. A comparison involving a missing duration can produce unknown. WHERE keeps only true comparisons. Use IS NULL or IS NOT NULL to ask about missing values directly.',
    'SELECT id, ms, ms = NULL AS equality, ms IS NULL AS missing FROM jobs ORDER BY id',
    'Compare equality and missing. Equality stays unknown even on a missing value. In dataset 3, job 1 takes 0 ms while job 9 has no duration.',
    'Would COALESCE(ms, 0) = 0 work here?',
    'No. COALESCE substitutes the first non-null value. That would match both a measured zero and an unknown duration.'],
  report:['Two tables can describe different things. A job row has a repository number. A repository row gives that number a name. JOIN pairs rows when the ON condition is true. Short aliases such as j and r specify the table behind a column.',
    'SELECT j.id AS job, j.repo_id, r.name, j.state FROM jobs j JOIN repos r ON j.repo_id = r.id ORDER BY j.id',
    'Job 3 in the sample belongs to repo 1. Their primary keys identify different things. First check this relationship, then filter by state.',
    'A lookup table accidentally has two matches per key. Does JOIN pick just one?',
    'No. The job would appear twice. A primary key or unique constraint protects a one-to-one lookup.'],
  counts:['Start with all repositories because even an idle repository must survive. LEFT JOIN creates a row with missing job columns when there are no matching successes. Decide which column can tell a real match from that placeholder.',
    "SELECT r.id, r.name, j.id AS job FROM repos r LEFT JOIN jobs j ON j.repo_id = r.id AND j.state = 'ok' ORDER BY r.id, j.id",
    'In the sample, Cedar and Dune both have NULL job IDs. Group these rows by repo. COUNT(j.id) counts real matches and skips NULL.',
    'Why does moving the success test into WHERE change the report?',
    'WHERE is applied after the join. A placeholder has no successful state, so the row disappears. Repositories with only failures would also disappear.'],
  repeat:['A group combines many rows with the same key into a summary. WHERE chooses the rows that contribute. GROUP BY forms the groups. HAVING filters the resulting summaries.',
    "SELECT repo_id, COUNT(*) AS failures FROM jobs WHERE state = 'failed' GROUP BY repo_id ORDER BY repo_id",
    'The sample contains one failure in Atlas and two in Beacon. Filter the grouped counts to remove Atlas.',
    'Would COUNT(DISTINCT state) count failed attempts?',
    'After filtering every row has the same state. It would return 1 for each remaining group, even when several attempts failed.'],
  never:['Read NOT EXISTS as “there is no witness to the contrary”. For each repository the inner query searches only its own jobs. A single successful job disqualifies that repository.',
    "SELECT r.name, EXISTS (SELECT 1 FROM jobs j WHERE j.repo_id = r.id AND j.state = 'ok') AS had_success FROM repos r ORDER BY r.id",
    'In the sample Beacon has failures and successes. A filter for failed jobs would wrongly include it. Look for zero in had_success.',
    'What if the inner query has no reference to the outer repository?',
    'It would ask whether any repository has ever succeeded. Every outer row would see the same answer.'],
  rate:['The denominator defines the question. For completion success rate, a still-running job is neither a success nor a failure. After filtering, CASE turns each outcome into a 1 or 0 before aggregation.',
    "SELECT repo_id, SUM(CASE WHEN state='ok' THEN 1 ELSE 0 END) AS successes, COUNT(*) AS completed FROM jobs WHERE state IN ('ok','failed') GROUP BY repo_id ORDER BY repo_id",
    'In dataset 3 repo 2 has one success in three completed jobs. Multiply by 100.0 before dividing to preserve the fractional part. Apply rounding last.',
    'Why might averaging percentages across repos mislead?',
    'One repo with 1/1 and one with 0/99 average to 50% by repo. Only 1 of the 100 jobs succeeded. Choose weights that match the question.'],
  latest:['A window function computes a value per row while keeping the other columns. PARTITION BY starts a fresh sequence for each repository. ROW_NUMBER assigns one position to each row in that partition.',
    'SELECT repo_id, id, state, ROW_NUMBER() OVER (PARTITION BY repo_id ORDER BY id DESC) AS pos FROM jobs ORDER BY repo_id, pos',
    'Each pos of 1 marks the latest row. A WITH clause lets the next query filter the computed positions. The outer ORDER BY still controls presentation.',
    'What if the most recent timestamp is shared by two jobs?',
    'If you need one winner, append a unique tie-break such as id DESC inside the window. If you need all tied jobs, rank by timestamp alone.'],
  ties:['Ranking starts at one inside each partition. ROW_NUMBER gives each row its own position. RANK shares a position and leaves gaps after ties. DENSE_RANK shares a position and moves to the next integer after a tie.',
    'SELECT repo_id, id, ms, RANK() OVER w AS r, DENSE_RANK() OVER w AS dr FROM jobs WHERE ms IS NOT NULL WINDOW w AS (PARTITION BY repo_id ORDER BY ms DESC) ORDER BY repo_id, ms DESC, id',
    'Compare the two 140 ms jobs in repo 2 with its 120 ms job. The first two distinct durations must include 120 even though two rows are ahead of it.',
    'What breaks if id is added inside the ranking order?',
    'Every job has a different id. Equal durations would no longer tie. Put id in the final display order only.'],
  total:['A window frame identifies which rows contribute to the current calculation. “Unbounded preceding” starts at the beginning of this partition. “Current row” stops at the job being displayed.',
    "SELECT repo_id, id, ms, SUM(ms) OVER (PARTITION BY repo_id) AS whole_repo FROM jobs WHERE state='ok' ORDER BY repo_id, id",
    'Each repo repeats its final total here. Add a time order and a growing frame inside the window to get a separate running total for each job.',
    'What changes if you remove PARTITION BY?',
    'The running total flows across repository boundaries. The first success for a new repo would inherit work from earlier rows.']
};
