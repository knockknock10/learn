/* Paired cases isolate the requirement that changes a service decision. */
const COMPARISON_KEY = 'compare:aws/cloud-practitioner:v1';
const CLF_COMPARISONS = [
  {
    id: 'storage', title: 'Object, block, or shared file?', difficulty: 'Foundations', topic: 'block-file-backup',
    options: ['Amazon S3', 'Amazon EBS', 'Amazon EFS'],
    cases: [
      ['A photo site needs to store and retrieve uploaded pictures by object key over HTTP.', 0, 'S3 stores objects in buckets. The app works with object keys and HTTP requests; it does not need a mounted disk.'],
      ['Several Linux web servers need to open and update files using the same mounted directory.', 2, 'EFS gives the servers a shared NFS file system. EBS provides block volumes, usually for an individual instance in the same AZ.'],
    ],
    takeaway: 'Ask how the application addresses the data: by object key, disk block, or path on a shared file system.',
  },
  {
    id: 'compute', title: 'Functions, containers, or servers?', difficulty: 'Foundations', topic: 'containers-serverless',
    options: ['Amazon EC2', 'AWS Lambda', 'AWS Fargate'],
    cases: [
      ['A ten-second Python handler should run only after an S3 upload. The team wants the simplest event-driven compute.', 1, 'Lambda integrates with S3 events and runs short-lived code without idle application servers.'],
      ['The team must run an existing, continuously running ECS container and wants AWS to manage the worker hosts.', 2, 'Fargate supplies compute for a long-running ECS task without an EC2 fleet to operate. Lambda can use container images, but executes functions in response to invocations.'],
    ],
    takeaway: 'Match the execution model first. Short invocations, long-running containers, and operating-system control are different requirements.',
  },
  {
    id: 'databases', title: 'Data model and query shape', difficulty: 'Foundations', topic: 'database-services',
    options: ['Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon RDS'],
    cases: [
      ['A checkout app uses SQL joins across customers, orders, and products, with relational constraints.', 2, 'RDS offers managed relational engines that support SQL and relational constraints.'],
      ['A session service looks up an opaque record by its known key and wants persistent serverless storage. It needs no joins.', 0, 'DynamoDB is a managed key-value and document database designed around known access patterns. ElastiCache is useful when the workload calls for a cache or in-memory data access.'],
    ],
    takeaway: 'SQL joins, known-key persistence, and fast cache lookups solve different data problems.',
  },
  {
    id: 'observability', title: 'Who acted, what changed, or how is it running?', difficulty: 'Core services', topic: 'audit-governance',
    options: ['AWS CloudTrail', 'AWS Config', 'Amazon CloudWatch'],
    cases: [
      ['You need to see which identity called the API to change a production bucket policy.', 0, 'CloudTrail management events show supported API calls and caller identity.'],
      ['You need to evaluate whether recorded bucket configurations comply with your rules over time.', 1, 'AWS Config records supported resource configuration and evaluates it against rules. CloudWatch alarms on runtime metrics such as error counts.'],
    ],
    takeaway: 'CloudTrail tracks actions, Config tracks resource state, and CloudWatch tracks operational signals.',
  },
  {
    id: 'identity', title: 'Workforce and application identities', difficulty: 'Core services', topic: 'identity-protection',
    options: ['Amazon Cognito', 'An IAM workload role', 'AWS IAM Identity Center'],
    cases: [
      ['Employees should use their existing company identity provider to sign in to multiple AWS accounts.', 2, 'IAM Identity Center centralizes workforce access and can connect to an organization’s identity provider.'],
      ['Shoppers need to register and sign in to your mobile store as customers.', 0, 'Cognito user pools provide application sign-up and sign-in. A workload role is used by software that needs temporary AWS permissions.'],
    ],
    takeaway: 'Identify the principal before choosing an identity service: employee, application user, or AWS workload.',
  },
  {
    id: 'delivery', title: 'DNS, edge caching, or regional routing?', difficulty: 'Core services', topic: 'network-delivery',
    options: ['Application Load Balancer', 'Amazon CloudFront', 'Amazon Route 53'],
    cases: [
      ['A browser needs your domain name translated into the endpoint that serves the site.', 2, 'Route 53 provides DNS to resolve the name. It does not deliver the site content.'],
      ['Travelers repeatedly fetch the same image. Cache hits should be served close to them before reaching the origin.', 1, 'CloudFront caches suitable responses at edge locations. A regional Application Load Balancer routes requests across targets and can sit behind CloudFront.'],
    ],
    takeaway: 'Separate endpoint discovery, cached delivery, and balancing traffic among application targets.',
  },
  {
    id: 'messages', title: 'Buffer work or broadcast one event?', difficulty: 'Applied', topic: 'messaging-integration',
    options: ['Amazon EventBridge', 'Amazon SQS', 'Amazon SNS'],
    cases: [
      ['Workers fall behind during a photo-upload spike. Each job needs to wait until a worker can receive it.', 1, 'An SQS queue decouples producer rate from consumer rate and gives workers a backlog to drain.'],
      ['A fraud alert needs push delivery to several subscribers through a simple topic; there is no event-pattern routing requirement.', 2, 'SNS sends a copy of a published message to each matching subscription. EventBridge is useful when multiple event producers and rules need to route by event pattern.'],
    ],
    takeaway: 'A queue absorbs uneven rates. A topic fans out copies. An event bus specializes in routing events by rules.',
  },
  {
    id: 'cost', title: 'Estimate, investigate, or set a threshold?', difficulty: 'Applied', topic: 'cost-management-tools',
    options: ['AWS Budgets', 'AWS Pricing Calculator', 'AWS Cost Explorer'],
    cases: [
      ['Your company has yet to launch. It wants a monthly estimate based on entered traffic and capacity assumptions.', 1, 'Pricing Calculator estimates the cost of proposed usage. Usage inputs are assumptions, so validate them after launch.'],
      ['The company now runs in AWS. It wants an email when forecast monthly charges cross a threshold.', 0, 'AWS Budgets can alert on forecast or actual cost. Cost Explorer is used to investigate how actual or projected costs break down.'],
    ],
    takeaway: 'A proposed architecture estimate, an actual-cost breakdown, and a threshold alert need different tools.',
  },
  {
    id: 'protection', title: 'Filter traffic, detect threats, or scan workloads?', difficulty: 'Applied', topic: 'security-services',
    options: ['Amazon Inspector', 'AWS WAF', 'Amazon GuardDuty'],
    cases: [
      ['A team needs to identify vulnerable packages in supported container images before promotion.', 0, 'Inspector assesses eligible ECR images for vulnerabilities. It does not filter live HTTP requests.'],
      ['The security team wants findings about unusual activity or signs of compromise in its AWS environment.', 2, 'GuardDuty provides managed threat detection on supported sources. WAF evaluates web requests against rules and can block them at ingress.'],
    ],
    takeaway: 'Separate known software vulnerabilities, suspicious runtime activity, and preventive web request filtering.',
  },
];

function comparisonProgress() {
  const completed = read(COMPARISON_KEY, []);
  return Array.isArray(completed) ? completed.filter(id => CLF_COMPARISONS.some(set => set.id === id)) : [];
}

function comparePage() {
  const completed = comparisonProgress();
  return `<h2>Service comparison exercises</h2>
    <p class="subtitle">Choose a service for each case. Then compare the explanations to see which requirement changed the decision.</p>
    <div id="comparison-progress">${progressMeter(new Set(completed).size, CLF_COMPARISONS.length, 'Comparisons solved')}</div>
    <div class="comparison-list">${CLF_COMPARISONS.map(set => {
      const topic = allTopics().find(entry => entry.topic.id === set.topic).topic;
      return `<section class="comparison-card study-callout">
        <div class="comparison-heading">
          <h3>${esc(set.title)}</h3>
          <span class="study-status ${completed.includes(set.id) ? 'mastered' : ''}" id="comparison-state-${set.id}">${completed.includes(set.id) ? 'Solved' : esc(set.difficulty)}</span>
        </div>
        <form data-comparison="${set.id}">
          <div class="comparison-cases">${set.cases.map(([scenario], index) => `
            <div><label for="compare-${set.id}-${index}">${esc(scenario)}</label>
            <select required id="compare-${set.id}-${index}">
              <option value="">Choose a service</option>
              ${set.options.map((option, i) => `<option value="${i}">${esc(option)}</option>`).join('')}
            </select></div>`).join('')}</div>
          <button type="submit" class="button">Check both choices</button>
          <div class="comparison-feedback" role="status"></div>
        </form>
        <a class="source" href="${topicHref(topic)}">Review ${esc(topic.title)}</a>
      </section>`;
    }).join('')}</div>`;
}

function wireComparisons() {
  document.querySelectorAll('[data-comparison]').forEach(form => {
    const set = CLF_COMPARISONS.find(entry => entry.id === form.dataset.comparison);
    const feedback = form.querySelector('.comparison-feedback');
    form.addEventListener('change', () => { feedback.replaceChildren(); });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const choices = Array.from(form.querySelectorAll('select'), input => Number(input.value));
      const solved = set.cases.every(([, correct], index) => choices[index] === correct);
      let saved = true;
      if (solved) {
        const completed = [...new Set([...comparisonProgress(), set.id])];
        saved = write(COMPARISON_KEY, completed);
        if (saved) {
          const badge = document.getElementById('comparison-state-' + set.id);
          badge.textContent = 'Solved';
          badge.classList.add('mastered');
          document.getElementById('comparison-progress').innerHTML = progressMeter(completed.length, CLF_COMPARISONS.length, 'Comparisons solved');
        }
      }
      feedback.innerHTML = `<div class="study-callout ${solved ? 'example' : 'trap'}">
        <strong>${solved ? 'Both choices are correct.' : 'Review the requirement in each case.'}</strong>
        <ol>${set.cases.map(([, correct, why], index) => `<li><strong>${choices[index] === correct ? 'Correct' : 'Best fit'} · ${esc(set.options[correct])}.</strong> ${esc(why)}</li>`).join('')}</ol>
        <p>${esc(set.takeaway)}</p>${saved ? '' : '<p>Unable to save this result in your browser.</p>'}
      </div>`;
    });
  });
}
