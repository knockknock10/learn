/* A quick mental model for each lesson, shown before the longer takeaways. */
const CLF_NOTEBOOK_CUES = {
  'cloud-basics': 'Think of the cloud as capacity you can request and release. Ask how much of the system you still operate.',
  'global-infrastructure': 'Choose a Region for location and requirements, multiple AZs for local redundancy, and an edge location to serve users nearby.',
  'resilience-scaling': 'Scaling adds capacity. Load balancing directs traffic. Resilience keeps the service usable when something fails.',
  'cloud-economics': 'Follow what the workload consumes. Usage billing replaces some up-front spending, but unused resources and commitments can still cost money.',
  'well-architected': 'Use the six pillars to ask different questions about one workload. Improving reliability can increase cost, so compare the trade-off.',
  'cloud-adoption': 'Use CAF to prepare the organization, then choose a migration strategy for each application based on what needs to change.',
  'shared-responsibility': 'Picture a stack of layers. AWS runs the underlying infrastructure, and the managed service determines where your operating work begins.',
  'iam-policies': 'Ask who is calling, what action they want, and which resource is involved. An applicable explicit deny wins.',
  'identity-protection': 'Match the identity to the actor. Employees sign in through workforce access, workloads use roles, and root is reserved for root-only tasks.',
  'encryption-data': 'Protect both the journey and the destination. TLS protects a connection, while storage encryption protects the saved data.',
  'audit-governance': 'Ask what you need to know. CloudWatch answers how it is running, CloudTrail answers who did what, and Config answers how it was configured.',
  'security-services': 'Separate prevention, threat detection, and vulnerability scanning. Start with the security job the scenario gives you.',
  'ec2-compute': 'An AMI starts the machine, an instance type determines its capacity, and an Auto Scaling group can change how many machines are running.',
  'containers-serverless': 'Separate packaging, scheduling, and execution. ECR stores images, ECS or EKS schedules containers, and Fargate or EC2 runs them.',
  'vpc-networking': 'A route gives traffic a path, and network controls decide whether it may pass. Listen for both requirements in a question.',
  'network-delivery': 'Follow the request. DNS locates the endpoint, a CDN can serve a nearby cached copy, and a load balancer can choose a healthy backend.',
  's3-object-storage': 'Fetch an object by its key. Choose the storage class based on how often that object is read and how quickly it must be retrieved.',
  'block-file-backup': 'A block volume is like a disk, a file system lets clients share paths, and a backup lets you recover after loss.',
  'database-services': 'Start with how the app reads and writes. SQL relationships, key-based access, and cached reads call for different tools.',
  'deployment-tools': 'For a one-off task the console can work. For consistent environments, define infrastructure as code and deploy the same template repeatedly.',
  'operations-management': 'Metrics show behavior, activity logs show actions, configuration history shows settings, and AWS Health reports AWS events.',
  'messaging-integration': 'Use a queue to wait for workers, a topic to fan out messages, an event bus to route by rules, and a workflow to coordinate steps.',
  'migration-services': 'Identify the bottleneck first. Discover dependencies, replicate servers, convert schemas, and move database data with tools for those distinct jobs.',
  'analytics-services': 'Trace the data path. Ingest the stream, prepare or catalog the records, query them, then present the results.',
  'ai-ml-services': 'Match the input to the output. Speech to text, text to speech, document extraction, and custom model training are different jobs.',
  'business-enduser-services': 'Name the interaction first. A contact center, outbound email, an app streamed to a browser, and a full desktop serve different needs.',
  'compute-pricing': 'Choose based on predictability, tolerance for interruption, and whether capacity must be reserved. A discount alone does not reserve capacity.',
  'storage-transfer-pricing': 'Estimate the full path of each byte. Storing, requesting, retrieving, and moving the same data can produce separate charges.',
  'cost-management-tools': 'Before launch, estimate with Pricing Calculator. After launch, investigate with Cost Explorer and set thresholds with Budgets.',
  'organizations-billing': 'Organizations groups accounts and consolidates billing. Cost allocation tags help finance attribute eligible charges to projects.',
  'support-resources': 'Match the need to the resource. Use support for technical cases, AWS Health for service events, and the abuse process for suspected abuse.',
  'exam-reasoning': 'Find the deciding requirement before reading the options. For multiple responses, test each choice against the scenario.',
  'integrated-service-selection': 'Walk one request from the user to the resulting data. Explain the job, cost, and failure boundary of each service it touches.',
  'revision-readiness': 'Record why you missed a question, then revisit that idea with a fresh scenario. A good explanation is stronger evidence than a remembered answer.',
};

function notebookHref(topic) {
  return STUDY_BASE + '/notes' + (topic ? '/' + topic.id : '');
}

function lessonNoteKey(topicId) {
  return 'courseNotes:' + CLF_CURRICULUM.course + ':lesson:' + topicId;
}

function notebookLesson(topic, open = false) {
  const id = 'lesson-note-' + topic.id;
  const [question, answer] = topic.recall[0];
  return `<details class="notebook-card" data-notebook-topic="${topic.id}"${open ? ' open' : ''}>
    <summary><span class="notebook-card-title">${esc(topic.title)}</span>
      <span class="notebook-personal-marker" hidden>Has personal notes</span>
      <span class="notebook-cue">${esc(CLF_NOTEBOOK_CUES[topic.id])}</span></summary>
    <div class="notebook-card-body">
      <h4>Key takeaways</h4>
      <ul>${topic.reference.summary.map(point => `<li>${esc(point)}</li>`).join('')}</ul>
      <h4>Common mix-up</h4>
      <p>${esc(topic.trap)}</p>
      <details class="notebook-recall">
        <summary>Check your understanding</summary>
        <p>${esc(question)}</p>
        <details><summary>Show answer</summary><p>${esc(answer)}</p></details>
      </details>
      <div class="notebook-editor">
        ${notesEditor({ id, label: 'My notes for ' + topic.title, placeholder: 'Explain the idea in your own words or save a question to revisit.' })}
      </div>
      <div class="notebook-links">
        <a class="source" href="${topicHref(topic)}">Read full lesson</a>
        <a class="source" href="${referenceHref(topic)}">Open quick reference</a>
      </div>
    </div>
  </details>`;
}

function notebookPage(topic) {
  if (topic) {
    return `<a class="lesson-back" href="${notebookHref()}">All study notes</a>
      <h2>Lesson notes</h2>${notebookLesson(topic, true)}`;
  }
  const weeks = CLF_CURRICULUM.weeks;
  return `<h2>Study notes</h2>
    <p class="subtitle">Review key takeaways from all ${allTopics().length} lessons. Open any topic to check your understanding and save what you want to remember.</p>
    <details class="notebook-general">
      <summary>My course notes</summary>
      <div class="notebook-editor">${notesEditor({ label: 'My course notes' })}</div>
    </details>
    <div class="notebook-filters">
      <label for="notebook-search">Search notes
        <input id="notebook-search" type="search" placeholder="Try IAM, CloudTrail, or storage">
      </label>
      <label for="notebook-week">Course week
        <select id="notebook-week">
          <option value="">All weeks</option>
          ${weeks.map((week, i) => `<option value="${week.id}">Week ${i + 1} · ${esc(week.title)}</option>`).join('')}
        </select>
      </label>
      <label class="notebook-check"><input id="notebook-only-mine" type="checkbox"> Has my notes</label>
    </div>
    <p id="notebook-results" class="muted" role="status"></p>
    ${weeks.map((week, i) => `<section class="notebook-week" data-notebook-week="${week.id}">
      <h3>Week ${i + 1} · ${esc(week.title)}</h3>
      ${week.topics.map(t => notebookLesson(t)).join('')}
    </section>`).join('')}`;
}

function wireNotebook() {
  wireNotes('courseNotes:' + CLF_CURRICULUM.course);
  const topics = new Map(allTopics().map(({ topic }) => [topic.id, topic]));
  const cards = Array.from(document.querySelectorAll('[data-notebook-topic]'), card => {
    const id = card.dataset.notebookTopic;
    const topic = topics.get(id);
    const editor = document.getElementById('lesson-note-' + id);
    const marker = card.querySelector('.notebook-personal-marker');
    const updateMarker = () => { marker.hidden = !editor.value.trim(); };
    wireNotes(lessonNoteKey(id), editor.id, updateMarker);
    updateMarker();
    const searchable = [topic.title, CLF_NOTEBOOK_CUES[id], ...topic.reference.summary,
      ...topic.reference.terms.flat(), topic.trap, ...topic.recall[0]].join(' ').toLowerCase();
    return { card, editor, searchable };
  });
  const search = document.getElementById('notebook-search');
  if (!search) return;

  const week = document.getElementById('notebook-week');
  const onlyMine = document.getElementById('notebook-only-mine');
  const results = document.getElementById('notebook-results');
  const groups = document.querySelectorAll('[data-notebook-week]');
  function filter() {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const { card, editor, searchable } of cards) {
      const matchesWeek = !week.value || card.parentElement.dataset.notebookWeek === week.value;
      const matchesNotes = !onlyMine.checked || editor.value.trim();
      const text = searchable + ' ' + editor.value.toLowerCase();
      card.hidden = !(matchesWeek && matchesNotes && words.every(word => text.includes(word)));
      if (!card.hidden) visible++;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-notebook-topic]:not([hidden])');
    results.textContent = visible === 0 ? 'No lessons match your filters.' : visible + (visible === 1 ? ' lesson' : ' lessons');
  }
  search.addEventListener('input', filter);
  week.addEventListener('change', filter);
  onlyMine.addEventListener('change', filter);
  for (const { editor } of cards) editor.addEventListener('change', filter);
  filter();
}
