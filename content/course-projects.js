// Course finals pair a checkable prediction with an open explanation.
// Terms, setting, input, question, expected integer, prompt, walkthrough, change, self-review.
const COURSE_FINALS={
'aws/fundamentals':[
  ['A client is the program asking for a service. Your browser is one client.', 'An object is a saved file plus information about it. Its key identifies it in a bucket.', 'A request asks for an operation. Permission for one operation does not automatically allow another.'],
  'A photography club closes its website at midnight. It keeps the originals and small previews in a storage bucket. The server is deleted each night.',
  '12 photographs × 5 MB each\n12 previews × 1 MB each\nNo files are deleted. Ignore metadata and extra versions.',
  'How many MB of photo data remain after midnight?',72,
  'Trace tomorrow’s download. Where would you check whether the person belongs to the club? Which part still costs money overnight?',
  'The originals use 60 MB and the previews use 12 MB. Deleting compute leaves all 72 MB in independent storage. A new server can sign the member in, verify membership and grant short-lived access to the requested key. Retaining the objects can still cost money.',
  'Suppose previews exist only on the deleted server’s temporary disk. Only 60 MB remain. You can regenerate the previews if you kept the originals and the conversion settings.',
  ['I identified the two places that can hold bytes.','I explained why knowing an object name does not grant permission.']
],
'aws/solutions-architect':[
  ['A replica is another running copy of your service or data.', 'An Availability Zone is an isolated location within a Region. A single failure can affect resources sharing a zone.', 'A recovery objective states the delay or data loss a business can tolerate.'],
  'A train schedule service runs across three zones. Traffic must continue after losing any one zone. New instances take four minutes to start.',
  'Peak rate = 350 requests per second\nOne healthy instance = 60 requests per second\nIdentical number of instances in each zone',
  'What is the smallest total number of running instances before a failure?',9,
  'Sketch the surviving path from client to data. Name two assumptions you must test before making an uptime promise.',
  'Two zones survive. They need at least six instances because five handle only 300 requests per second. Three per zone gives nine before failure and six after, enough for 360 under this model. The load balancer must send traffic to healthy targets, and the database must keep up after failover. A realistic test also checks latency and connection limits.',
  'At 380 requests per second, six survivors cannot keep up. Four per zone gives eight survivors. Test whether the added cost is justified by real peak demand.',
  ['I computed the capacity after losing a whole zone.','I described one failure outside the compute layer and how to test it.']
],
'backend/java':[
  ['A method is a named unit of work. Its parameters receive values from a caller.', 'A reference is a value that points to an object. Two variables can refer to the same object.', 'A thread is one path of execution. Threads in one process can reach shared objects.'],
  'Two threads each award one point to the same student. Both print operations have been moved to main, after both workers finish. The counter starts at zero.',
  'volatile int points = 0;\n// Each worker calls this method once.\nvoid award() { points++; }\n// main starts both, joins both and prints points once.',
  'What is the smallest possible printed value?',1,
  'List the reads and writes that give that value. Would keeping both joins be enough to fix it? Show one correct repair.',
  'Worker A reads 0. Worker B reads 0. Each computes 1 and writes 1. Both joins complete, so main can see the final 1. Volatile makes each access visible according to Java’s memory rules, but the read, addition and write are separate. Synchronize award on the shared student instance or use a shared AtomicInteger with incrementAndGet(). Keep both joins before reading the final count.',
  'Now the rule is to stop at 100. A separate get followed by incrementAndGet can still exceed 100. Protect the check and increment together, or use updateAndGet(x -> Math.min(100, x + 1)) with a side-effect-free function.',
  ['I wrote out an interleaving and explained why join cannot prevent it.','I can identify which monitor or atomic operation protects the rule.']
],
'dsa/fundamentals':[
  ['An array stores a sequence indexed from zero. An array of length n ends at index n − 1.', 'An invariant is a statement that remains true at a chosen point in every iteration.', 'A map stores values under keys so you can look one up without scanning all entries.'],
  'A badge reader sometimes records the same student twice. Report the smallest gap between two readings of the same ID. The gap is the difference in their positions.',
  'ID        7  4  2  7  3  7  2\nPosition  0  1  2  3  4  5  6',
  'What is the smallest gap?',2,
  'Trace a single pass with a map. Explain why keeping only the first position breaks the answer and what to return if no ID repeats.',
  'At position 3 the last 7 was at 0, giving gap 3. Replace its position with 3. At 5 the new gap is 2. At 6 the previous 2 was at 2, giving 4. Before processing each item the map holds the latest earlier position for every ID seen. That position gives the smallest possible gap ending here. A hash map gives expected O(n) time and O(n) space. Agree on a sentinel such as −1 when no pair exists.',
  'For the largest gap, preserve the earliest position instead. The two 7s at positions 0 and 5 give 5.',
  ['I compared the current index before updating the map.','I tested a singleton and three occurrences of one ID.']
],
'dsa/patterns':[
  ['A contiguous range includes every index between its ends.', 'A window is a range whose endpoints move as you process input.', 'A prefix sum P[i] adds the first i values. A range ending just before r has sum P[r] − P[l].'],
  'A wallet can receive refunds. Find the longest consecutive sequence of changes whose sum is exactly 4. Negative numbers are allowed.',
  'Changes = [5, −2, 1, 4, −4, 2]\nTarget = 4',
  'How many changes are in the longest matching range?',5,
  'Write the prefix sums including the empty prefix. Explain which index to keep for each sum and why shrinking whenever a sum is too large can fail.',
  'The prefixes are 0, 5, 3, 4, 8, 4, 6. At prefix position 5 we need a previous 0, found at 0. The range has length 5. Keep the earliest position of each sum, since this maximizes length. Dropping 5 at the first step would miss the later refund. A hash map gives expected O(n) time and O(n) space.',
  'To count all matching ranges instead, store frequencies of earlier prefix sums. Here the two occurrences of 4 each pair with 0, and 8 pairs with the first 4, giving three ranges.',
  ['I seeded the empty prefix and kept the earliest match.','I can point to a negative value that breaks a simple shrinking rule.']
],
'dsa/advanced':[
  ['A directed edge A → B means you can follow the connection from A to B.', 'A cycle is a nonempty route that returns to its starting point.', 'A dynamic programming state stores the answer to a smaller version of a problem.'],
  'A build system can run independent jobs simultaneously. A job starts only when all prerequisites finish. Worker capacity is unlimited.',
  'A takes 3 minutes. B takes 5. Neither has a prerequisite.\nC takes 4 after A and B.\nD takes 7 after A.\nE takes 2 after C and D.',
  'When can E finish, measured in minutes from the start?',12,
  'Draw the edges and compute the earliest finish of every job. Give an algorithm that also reports an impossible dependency cycle.',
  'A and B finish at 3 and 5. C finishes at max(3, 5) + 4 = 9. D finishes at 10. E finishes at max(9, 10) + 2 = 12. Keep the largest incoming finish at each job. Process jobs with zero remaining prerequisites in a queue, decreasing successor counts after each job. Fewer than five processed jobs signals a cycle here. Time and storage including the graph are O(V + E).',
  'With one worker and no downtime, all five jobs run sequentially in a valid order. Their durations add to 21 minutes.',
  ['I used the latest prerequisite finish at each join.','I can explain why a cycle leaves some jobs unprocessed.']
],
'backend/databases':[
  ['A row records one fact across named columns. A key identifies a row.', 'A join pairs rows where a condition matches. A left join also preserves unmatched left rows.', 'A transaction groups changes into a unit that commits or rolls back together.'],
  'A placement report must include every student, even those without interviews. Each row on the right is one interview. All interview IDs are non-null.',
  'students(id) = (1), (2), (3)\ninterviews(id, student_id) = (8, 1), (9, 1), (10, 3)\nSELECT s.id, COUNT(i.id) FROM students s\nLEFT JOIN interviews i ON i.student_id = s.id\nGROUP BY s.id ORDER BY s.id;',
  'What count is displayed for student 2?',0,
  'Predict all three rows. Explain what changes with COUNT(*) and where you would put a condition that includes only confirmed interviews.',
  'The result is (1, 2), (2, 0), (3, 1). Student 2 keeps a row with null interview columns. COUNT(i.id) skips null while COUNT(*) counts the preserved row and returns 1 there. If interviews have a status column, add AND i.status = \'confirmed\' to the ON clause so every student is still represented.',
  'If the report must list only students with no interviews, add WHERE i.id IS NULL before GROUP BY. The non-null ID guarantees this identifies an unmatched row.',
  ['I traced the null-extended row before grouping.','I explained how moving a right-side filter to WHERE could lose a student.']
],
'backend/apis':[
  ['HTTP is a request and response protocol. A status code describes the outcome.', 'An idempotency key identifies repeated attempts at the same operation.', 'An authorization check decides whether the signed-in caller can act on a resource.'],
  'Two students reserve lab desks. Each signed-in student supplies an operation key. The server stores a unique record for each student and key, with the request details and result.',
  'Student 7 · key X · desk A · commits, response lost\nStudent 7 · key X · desk A · retry\nStudent 7 · key X · desk B · accidental reuse\nStudent 9 · key X · desk C · fresh request\nAll desks are initially free.',
  'How many distinct reservations should exist after these requests?',2,
  'Give each caller a response. Explain how two simultaneous copies of the first request avoid creating two reservations.',
  'The first commit reserves A. Its retry returns the saved result. Reject a changed payload for the same student and key as a conflict, for example with 409. Student 9 has a separate key namespace and can reserve C. Claim the student/key pair under a database uniqueness rule and commit the reservation and saved response together. Authorize access before returning a previously stored response.',
  'Two different keys could still reserve desk A for the same time. Enforce a separate unique rule for the desk and time slot, or a constraint appropriate to overlapping intervals.',
  ['I separated retry identity from the desk booking rule.','I described the conflict and the transaction boundary.']
],
'backend/go':[
  ['A slice describes a view of elements in an underlying array.', 'A goroutine runs a function concurrently. It may share memory with other goroutines.', 'A channel transfers values. Sending a slice copies its descriptor and can leave its backing array shared.'],
  'A parser reuses an input buffer. It queues the first line before reading a second one. In this example the sending and receiving happen in the same goroutine.',
  'buf := []int{4, 8, 12}\nlines := make(chan []int, 1)\nlines <- buf[:2]\nbuf[0] = 99\nfirst := <-lines\nfmt.Println(first[0])',
  'What number is printed?',99,
  'Draw the array and both slice views. Show how you would queue a snapshot and explain why a worker running at the same time would require extra care.',
  'The buffered channel accepts a slice descriptor. The original array still holds its elements, so the later write is visible through first. Send append([]int(nil), buf[:2]...) instead. This copies these integer values before the producer reuses its buffer. Concurrent unsynchronized reads and writes of the same array element could produce a data race.',
  'With an unbuffered channel and no other goroutines receiving, the send blocks before execution can reach the receive. Arrange an active receiver or redesign the order.',
  ['I distinguished a copied slice descriptor from copied elements.','I checked that a receiver can run when the send needs it.']
],
'system-design/fundamentals':[
  ['Latency is elapsed time for a single operation.', 'Throughput is the number of completed operations in a period.', 'A backlog is work that has arrived and still needs processing.'],
  'A campus printer accepts jobs faster than it prints them during lunch. The queue starts empty. Assume constant rates, no failures and enough queue capacity.',
  'First 4 minutes   90 arrivals/minute\nAfter minute 4    30 arrivals/minute\nPrinting capacity 60 jobs/minute',
  'How many minutes after the start will the built-up backlog first clear?',8,
  'Graph unfinished jobs at minutes 0, 4 and 8. Explain why dividing the peak backlog by 60 gives the wrong drain time.',
  'For four minutes the queue gains 30 jobs per minute, reaching 120. New arrivals continue, so the net drain is 60 − 30 = 30 per minute. Four more minutes bring the queue back to zero. Track queue depth and age of the oldest waiting job, since a small queue of very slow jobs can still hurt users.',
  'If arrivals stay at 60 per minute after lunch, all capacity goes to incoming work on average. The queue has no spare capacity to drain the accumulated 120.',
  ['I wrote a rate difference with units for each interval.','I chose a measurement that reflects waiting time.']
],
'system-design/lld':[
  ['A class describes a type of object with state and behavior.', 'A state transition changes an object from one valid condition to another.', 'A UML sequence diagram orders messages from top to bottom. A lifeline represents one participant.'],
  'A parcel locker allows a courier to deposit a parcel only into an empty locker. Only a matching collection code opens a full locker and immediately empties it. Assume these calls run in order.',
  'Initial state EMPTY\ndeposit(A, 81)\ndeposit(B, 32)\ncollect(32)\ncollect(81)\ncollect(81)\ndeposit(C, 11)',
  'How many calls change the locker state?',3,
  'Trace the object after each call. Write one class invariant and sketch how a controller should invoke collect without inspecting the code itself.',
  'The first deposit stores A. The second fails. The mismatched code leaves A in place. Collecting with 81 returns A and clears the locker. Repeating it fails. The last deposit stores C. A full locker holds exactly one parcel and its collection credential. An empty one holds neither. Let the controller call locker.collect(code) and interpret a result. Keep comparison and clearing inside the same operation.',
  'Two pickups can overlap in a real service. A transaction or guarded update must choose one winner. Test with two simultaneous calls and assert one successful pickup.',
  ['I identified every rejected transition without mutating state.','I put the rule inside the object and wrote one concurrency test.']
],
'system-design/hld':[
  ['A durable record survives a process restart.', 'A lease is a time-limited claim to work. An expired worker can still be running.', 'An external effect is a change at the receiving system, such as creating a ticket.'],
  'A help desk accepts alerts and sends a request to a ticket service for each event. The receiver stores the event ID and ticket together in a transaction. A repeated ID returns the saved ticket.',
  'Request 1 · event 40 · committed, reply lost\nRequest 2 · event 40 · retry, reply received\nRequest 3 · event 41 · committed, reply received\nRequest 4 · event 40 · delayed older worker',
  'How many tickets should exist after all four requests?',2,
  'Draw the sender, work queue and receiver. Label which database must reject a duplicate effect. Suggest a test that separates attempts from unique tickets.',
  'There are four delivery attempts and two logical events. At the receiver, a unique event ID and transaction prevent a second ticket for 40. At the sender, a job ID and version stop an older worker from overwriting a newer claim. Inject a lost response after commit and let an expired worker resume. Measure requests, unique tickets and the final sender state independently.',
  'If the receiver forgets an ID before the oldest retry arrives, a duplicate can slip through. Bound the retry window and retain the deduplication record long enough to cover delayed work.',
  ['I located duplicate suppression at the service that creates the effect.','I included a concrete way to reproduce the lost reply.']
],
'frontend/web':[
  ['HTML gives content structure and meaning. CSS controls its presentation.', 'The content box holds text or other children. Padding is inside the border.', 'A CSS pixel is a layout unit. Available space can change when a person resizes or zooms the page.'],
  'A placement form has a horizontal scrollbar on phones. Its parent has 320 CSS pixels of content width. The input has zero margin and uses the following rules.',
  'input {\n  width: 100%;\n  box-sizing: content-box;\n  padding: 8px 12px;\n  border: 2px solid;\n}',
  'What is the total input width including both borders, in CSS pixels?',348,
  'Explain the overflow and give a CSS fix. Write the HTML for a visible email label linked to this input, then specify one keyboard check.',
  'The content alone fills 320 pixels. Left and right padding add 24, and the borders add 4. With box-sizing: border-box, the same 320 pixels include padding and borders, leaving 292 for content. Use <label for="email">Email</label> and <input type="email" id="email" name="email">. Tab into the input, check that focus is visible and confirm that clicking the label focuses it too.',
  'Adding horizontal margins can still cause overflow because they sit outside the border box. Check the complete form with a long label and a narrow viewport.',
  ['I counted both sides and calculated the new content width.','I linked a visible label and checked the focus path.']
],
'frontend/javascript':[
  ['A callback is a function passed for later execution.', 'A promise represents a result that can arrive later.', 'A closure lets a function keep access to variables from the scope where it was created.'],
  'A search page asks for jobs each time the text changes. Each successful response replaces the entire count. The screen starts empty.',
  'Search 1 for “ja” starts at 0 ms and takes 180 ms. It finds 40 jobs.\nSearch 2 for “java” starts at 30 ms and takes 60 ms. It finds 12 jobs.\nEvery response runs render(count).',
  'What count does the unprotected page show at 200 ms?',40,
  'List the completion times. Write a guard that stops an older success or error from replacing a newer result. Include the case where the user clears the search box.',
  'The second request paints 12 at 90 ms. The older request paints 40 at 180 ms. Increment a shared version on every input change, capture it in a local variable before awaiting fetch, and render only while that variable equals the current version. Apply the same check in the error and loading handlers. Clearing the box must also advance the version.',
  'Cancelling obsolete requests can save work. Still check freshness before updating the screen because an earlier response may already be undergoing processing.',
  ['I ordered completions by finish time.','I guarded results, errors and cleared input.']
],
'frontend/typescript':[
  ['A type describes which values code expects.', 'A union allows one of several types. A tag such as kind identifies the current variant.', 'Narrowing uses a check to remove possibilities before accessing a field.'],
  'An API contract requires a non-null object with a positive integer id and a string title. The raw input is unknown. Empty title strings are allowed by this contract.',
  '{"id": 3, "title": "Backend"}\n{"id": "4", "title": "Cloud"}\nnull\n{"id": 1.2, "title": "UI"}\n{"id": 5, "title": ""}',
  'How many rows may the application accept as written?',2,
  'Describe a runtime guard for one row and a screen state that keeps success data separate from an error. Explain what a type assertion alone changes.',
  'Only the first and last records pass. Check for a non-null, non-array object, the presence of id and title, a numeric id for which Number.isInteger(id) and id > 0 hold, and typeof title === "string". A type assertion by itself emits no validation. Model the result as { kind: "ready", rows: Job[] } | { kind: "error", message: string }. Read rows only in the ready branch.',
  'If the contract starts requiring a nonblank title, test title.trim().length > 0 after checking its type. Exactly one row then passes.',
  ['I rejected null, a numeric string and a fraction without accidental coercion.','I checked the tag before accessing data in the success variant.']
],
'frontend/react':[
  ['A component produces interface elements from input properties and state.', 'A render sees a snapshot of state. An update requests another render.', 'A key tells React which sibling element should keep its identity across renders.'],
  'Three application cards each hold a local text draft. They are rendered with their array position as the key. All three have the same component type.',
  'Before sorting    [job 12, job 21, job 37]\nYou type into the card for job 21.\nAfter sorting     [job 21, job 37, job 12]',
  'Which job ID now shows the draft if state stays with the index?',37,
  'Trace the second component across renders. Fix the key and explain how you would retain drafts even while a card is filtered out.',
  'The second position still has key 1. Its component now receives job 37, so that card displays the saved text. Use key={job.id} on the element returned by map. To preserve drafts after removing a card from the tree, keep drafts in a mounted parent keyed by job ID and pass the current value and an update callback.',
  'A random key generated on every render remounts cards even when order stays the same. A typing test that triggers a parent render can expose lost focus or text.',
  ['I explained which identity owned the draft before and after sorting.','I distinguished reordering from unmounting during filtering.']
],
'devops/linux':[
  ['A process is a running program. Its working directory is the starting point for relative paths.', 'DNS resolves a name to an address. A port helps identify which service should receive a connection.', 'An HTTP status is a response from a server or intermediary reached along the path.'],
  'A student dashboard fails after a release. A proxy accepts requests, then tries to connect to the application on the same host. The following observations concern the same request.',
  'Browser   portal.example resolves and the TLS handshake succeeds\nProxy     returns HTTP 502 at 10:04\nProxy log connection refused at 127.0.0.1:8080\nApp log   listening at 127.0.0.1:8081',
  'Which local port is the running application reporting?',8081,
  'Find the first broken connection. Describe a safe local test with a read-only health endpoint. Explain which observations would change your diagnosis.',
  'The browser reached the proxy. Its connection to port 8080 failed while the app announced 8081. On this same host, compare the active listening sockets with the configured upstream. Try the documented health path on 8081 and verify the process identity. If the expected service responds, align the proxy and service configuration, then retest through the original route. An unhealthy response from the correct process needs application diagnosis too.',
  'If proxy and app move into separate containers, each normally has its own loopback. Use the application service name and reachable container port on their shared network.',
  ['I traced the failing hop using an observation at each end.','I described how to confirm the fix through the browser.']
],
'devops/docker':[
  ['An image is a template for a container. A container is an instance with its own writable layer.', 'A named volume can keep files when the container is replaced.', 'A published port maps a host port to a port inside the container.'],
  'A developer runs an image that serves reports. Two containers use the same image in sequence. The second reuses the same named volume. No cleanup job removes files.',
  'App listens inside the container on 8080.\nPort mapping is 9000:8080.\nNamed volume is mounted at /data.\nFirst container writes 7 reports in /data and 3 in /tmp.\nRemove the container and start a fresh one.',
  'How many of those reports should the second container see?',7,
  'Explain what survives and why. Give the address a browser on the host should use and the address a peer on the same Compose network should use if the service name is reports.',
  'The seven volume files survive. The three temporary files belonged to the removed container. From the host use http://localhost:9000. A peer on the Compose network can use http://reports:8080 if the service listens on its network interface. A peer’s localhost would lead back to the peer itself.',
  'A new volume mounted at the same path has a different identity. Verify the volume name and mount before concluding that data is gone. A volume still needs a backup strategy.',
  ['I traced each file to a storage location.','I chose ports from the perspective of each caller.']
],
'devops/kubernetes':[
  ['A Pod is a group of containers scheduled together on one node.', 'A resource request reserves capacity for scheduling. One CPU is 1,000 millicores, written 1000m.', 'A readiness check determines whether a Pod should receive normal service traffic.'],
  'A Deployment wants three identical Pods. Memory, placement rules and Pod limits allow all of them. Only the following unallocated CPU requests are available.',
  'Node A has 750m free.\nNode B has 450m free.\nEach new Pod requests 400m.\nNo other Pods move and no new nodes join.',
  'How many new Pods can be scheduled immediately?',2,
  'Place each Pod on paper. Explain why the total CPU can mislead you. Describe the first signal you would inspect for the remaining Pod and a different signal for a running Pod with no traffic.',
  'Node A fits one Pod and has 350m left. Node B fits one and has 50m left. No single node fits a third, even though the initial total was 1200m. Check scheduling events for insufficient CPU. For a running Pod, check readiness and whether the Service selects it. Restarting a container cannot combine spare CPU on two nodes.',
  'If a measured workload safely needs only 350m per Pod, A can host two and B one. Check real usage and latency before lowering requests. You can solve this exercise without a cluster.',
  ['I checked capacity on each node separately.','I distinguished a scheduling failure from a traffic routing failure.']
],
'devops/cicd':[
  ['A commit identifies a recorded source snapshot and its history.', 'An artifact is a build output such as a package or container image.', 'A dependency makes one pipeline job wait for another to finish successfully.'],
  'Your project pipeline can run as many jobs in parallel as the graph permits. A failed job blocks its dependants. Assume no queue or transfer time.',
  'Build               4 min\nUnit tests          3 min after build\nDatabase tests      8 min after build\nDocumentation check 6 min from the start\nRelease             2 min after all checks',
  'When can the release finish at the earliest, in minutes?',14,
  'Trace the longest chain. State which artifact you would release and how you would demonstrate that a database regression test is useful.',
  'Unit tests finish at 7, database tests at 12 and documentation at 6. Release finishes at max(7, 12, 6) + 2 = 14. Promote the exact tested build using its immutable identifier. Keep a small fixture that fails for the known broken behavior, passes after the fix and asserts the stored data. Record the commit and the test command.',
  'A single runner with no parallel execution must perform all five jobs sequentially. Their times total 23 minutes. Speeding up the documentation check alone will not improve the original parallel schedule.',
  ['I calculated both parallel and serial timing.','I connected one artifact to its source and regression evidence.']
],
'devops/terraform':[
  ['Configuration describes the resources you want.', 'State associates a configuration address with an existing remote object.', 'A plan previews proposed actions. Applying changes affects the target environment.'],
  'A team renames a resource block from old to reports. The real storage object, provider type and attributes are unchanged. The configuration has no move declaration yet. Work with this simplified plan on paper only.',
  '− example_store.old       destroy\n+ example_store.reports   create\n~ example_tag.team        update in place',
  'How many planned actions explicitly destroy a resource?',1,
  'Explain how a label change could threaten data. Write a move declaration for the two addresses and say what you would inspect in a new plan.',
  'There is one destroy action. The new address lacks a matching state binding. A move declaration can preserve the association for a compatible resource rename. Use this declaration.\n\nmoved {\n  from = example_store.old\n  to = example_store.reports\n}\n\nVerify that the new plan recognizes the move, retains the existing object and contains only the separately intended tag change. The example resource type is illustrative.',
  'If the provider also requires replacement for an attribute change, an address move alone cannot remove that requirement. Review the separate change and design a migration before proceeding.',
  ['I traced the existing object to its state address.','I explained what would make me stop after reviewing the fresh plan.']
]
};
