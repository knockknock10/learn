/* Independent scenario bank. Keep question order stable for saved attempts. */
const TRANSFER_ID='clf-transfer-v1';
const CLF_TRANSFER=[
  {
    "domain": 1,
    "topic": "global-infrastructure",
    "stem": "An API has two instances in different AZs. A Region outage makes both unavailable. The business now requires recovery from a Region outage. Which change directly addresses that requirement?",
    "options": [
      "Increase both instance sizes",
      "Add another AZ deployment in the same Region",
      "Plan a recoverable application and data environment in another Region",
      "Cache static assets in CloudFront but leave all state in the original Region"
    ],
    "correct": [
      2
    ],
    "why": "A second Region with a usable application, data recovery and routing targets regional failure. The first two choices improve local capacity or isolation. CDN caching alone cannot recover the application and its state."
  },
  {
    "domain": 1,
    "topic": "resilience-scaling",
    "stem": "Three API workers each handle 100 requests/s, but their shared database handles only 180 requests/s. Incoming demand is 240 requests/s. In this simplified model, what should the team investigate first?",
    "options": [
      "Add a fourth API worker",
      "Address the database bottleneck",
      "Increase the load balancer capacity alone",
      "Add another AZ with more API workers and the same database"
    ],
    "correct": [
      1
    ],
    "why": "End-to-end capacity is constrained by the 180 requests/s database. None of the other changes directly increases that capacity. Real remediation should follow measurement and might involve query optimization, caching or data-tier scaling."
  },
  {
    "domain": 1,
    "topic": "well-architected",
    "stem": "A workload meets latency targets. The team's explicit objective is reducing the environmental impact of delivering the same work. Which pillar is the primary focus?",
    "options": [
      "Performance efficiency",
      "Cost optimization",
      "Operational excellence",
      "Sustainability"
    ],
    "correct": [
      3
    ],
    "why": "Sustainability targets environmental impact. Performance and cost improvements may overlap, but the scenario's stated objective determines the answer. Operational excellence focuses on operating and improving workloads."
  },
  {
    "domain": 1,
    "topic": "cloud-adoption",
    "stem": "A team moves an existing PostgreSQL application to managed PostgreSQL with limited connection/configuration changes and no substantial redesign. Which migration strategy best describes this?",
    "options": [
      "Replatform",
      "Rehost",
      "Repurchase",
      "Refactor"
    ],
    "correct": [
      0
    ],
    "why": "Replatform changes the platform with limited application changes. Rehost moves the existing deployment largely as-is; repurchase replaces the product; refactor substantially redesigns it."
  },
  {
    "domain": 1,
    "topic": "cloud-economics",
    "stem": "Demand peaks at noon and falls overnight. Which TWO measures directly reduce overprovisioned compute capacity without requiring a long-term pricing commitment?",
    "options": [
      "Move eligible software to BYOL",
      "Scale in the fleet as demand falls",
      "Purchase a commitment sized to an unmeasured future peak",
      "Right-size instances using measured performance needs",
      "Keep permanent peak-sized capacity in another Region"
    ],
    "correct": [
      1,
      3
    ],
    "why": "Scale-in and rightsizing reduce unused allocated resources. BYOL changes licensing, a commitment changes pricing, and additional permanent capacity may increase waste."
  },
  {
    "domain": 1,
    "topic": "cloud-adoption",
    "stem": "A migration plan is technically sound, but the organization has no process for assigning decision rights or evaluating cloud risks. Which CAF perspective directly addresses this?",
    "options": [
      "Platform",
      "People",
      "Governance",
      "Operations"
    ],
    "correct": [
      2
    ],
    "why": "Governance addresses oversight, decision rights and risk. Platform addresses technical foundations, People addresses skills and change, and Operations addresses service operation."
  },
  {
    "domain": 2,
    "topic": "iam-policies",
    "stem": "A same-account IAM identity policy allows s3:GetObject on a report. Another applicable identity policy explicitly denies that operation. What is the result?",
    "options": [
      "Allow because the resource is specific",
      "Deny regardless of the matching Allow",
      "Allow because the Allow was attached first",
      "Follow whichever policy was created most recently"
    ],
    "correct": [
      1
    ],
    "why": "An applicable explicit Deny overrides an Allow. Neither policy creation/attachment order nor resource specificity overrides an applicable explicit denial."
  },
  {
    "domain": 2,
    "topic": "identity-protection",
    "stem": "A conventional standalone AWS account must change its root sign-in email and then launch a routine EC2 instance. Which approach best preserves least privilege?",
    "options": [
      "Use an IAM administrator for both",
      "Use root for both",
      "Use an EC2 workload role for both",
      "Use root for the email change and a separately authorized identity for EC2 provisioning"
    ],
    "correct": [
      3
    ],
    "why": "Changing a standalone root email requires root. Ordinary EC2 provisioning does not; use an authorized non-root identity. AdministratorAccess is not identical to root and a workload role is not an account recovery identity."
  },
  {
    "domain": 2,
    "topic": "audit-governance",
    "stem": "A security team needs to know who changed an AWS resource and the recorded configuration before that change. Which TWO services supply these different evidence types?",
    "options": [
      "AWS Config",
      "AWS CloudFormation",
      "AWS CloudTrail",
      "AWS Artifact",
      "Amazon Inspector"
    ],
    "correct": [
      0,
      2
    ],
    "why": "Config records supported resource configuration history and CloudTrail records supported API/account activity. CloudFormation provisions resources; Artifact provides compliance documents; Inspector manages vulnerabilities."
  },
  {
    "domain": 2,
    "topic": "shared-responsibility",
    "stem": "A company migrates its self-managed PostgreSQL database on EC2 to RDS. Its application contains a SQL injection vulnerability. Which responsibility remains?",
    "options": [
      "AWS fixes application query logic because RDS is managed",
      "The customer fixes application code and controls data access",
      "The customer directly patches the AWS-managed RDS host OS",
      "The application is automatically compliant"
    ],
    "correct": [
      1
    ],
    "why": "RDS manages more database infrastructure, not the customer's application. The customer secures code and access, does not directly manage the host OS, and still must demonstrate applicable compliance."
  },
  {
    "domain": 2,
    "topic": "security-services",
    "stem": "An internet-facing API has a vulnerable dependency in a supported workload and malicious HTTP requests matching injection patterns. Which TWO services directly address these problems?",
    "options": [
      "GuardDuty for package scanning",
      "Inspector for vulnerability management",
      "WAF for HTTP request filtering",
      "Shield for database password rotation",
      "Config for rewriting malicious requests"
    ],
    "correct": [
      1,
      2
    ],
    "why": "Inspector handles supported software vulnerabilities and WAF filters supported HTTP requests. GuardDuty detects threats, Shield addresses DDoS, and Config records/evaluates configurations."
  },
  {
    "domain": 2,
    "topic": "encryption-data",
    "stem": "An application has HTTPS and encrypted database storage. A compromised authorized application can still read customer records. Why?",
    "options": [
      "TLS protects stored bytes without any other control",
      "KMS prevents every authorized application from seeing plaintext",
      "Encryption of specific data states does not replace application authorization and code security",
      "This is possible only if the certificate has expired"
    ],
    "correct": [
      2
    ],
    "why": "An authorized application can receive plaintext. TLS protects transport; at-rest encryption protects stored representation. Neither solves compromised code or overbroad authorization; certificate expiry is not the explanation."
  },
  {
    "domain": 2,
    "topic": "identity-protection",
    "stem": "Developers must use company SSO; CI should deploy to AWS without long-lived access keys. Which TWO practices fit these independent trust flows?",
    "options": [
      "IAM Identity Center workforce federation",
      "Share one IAM user's keys between developers and CI",
      "A scoped CI role with configured OIDC trust",
      "Root sign-in for developers",
      "Store a permanent administrator key in every repository"
    ],
    "correct": [
      0,
      2
    ],
    "why": "Workforce federation and an OIDC-trusted role can provide scoped temporary access. The alternatives expose shared or long-lived privileged credentials."
  },
  {
    "domain": 3,
    "topic": "containers-serverless",
    "stem": "An application uses Kubernetes manifests. The team wants a managed Kubernetes control plane, no host administration for eligible pods, and a private image registry. Which combination fits?",
    "options": [
      "ECS, EC2, ECR",
      "EKS, supported Fargate capacity, ECR",
      "EKS, Lambda, S3",
      "ECR, EC2, API Gateway"
    ],
    "correct": [
      1
    ],
    "why": "EKS provides the Kubernetes control plane, Fargate provides supported pod capacity, and ECR stores images. ECS does not expose Kubernetes orchestration APIs, Lambda is not pod capacity, and a registry alone cannot orchestrate."
  },
  {
    "domain": 3,
    "topic": "vpc-networking",
    "stem": "A private IPv4 EC2 instance must fetch updates from arbitrary public internet endpoints without unsolicited inbound connections through the egress path. Which configuration fits?",
    "options": [
      "A public NAT gateway in a public subnet and appropriate private outbound routes",
      "Assign a public IPv4 address and rely only on the internet gateway",
      "Use an S3 gateway endpoint for arbitrary internet destinations",
      "Grant the instance an administrator IAM role"
    ],
    "correct": [
      0
    ],
    "why": "A public NAT gateway and correct routing enable outbound IPv4 internet connectivity without unsolicited inbound through NAT. An S3 endpoint serves supported S3 destinations, and IAM cannot create network reachability."
  },
  {
    "domain": 3,
    "topic": "vpc-networking",
    "stem": "A security group permits inbound HTTPS from a client, but the subnet NACL blocks required response traffic. The application and routes are otherwise correct. Why can the connection fail?",
    "options": [
      "Security groups must have explicit deny rules",
      "The client must have an IAM role",
      "Security group rules override subnet NACLs",
      "A stateless NACL can block response packets despite the stateful security group"
    ],
    "correct": [
      3
    ],
    "why": "A security group tracks permitted flows, whereas a NACL independently evaluates each direction. Both controls must permit traffic. IAM does not govern ordinary packet reachability."
  },
  {
    "domain": 3,
    "topic": "network-delivery",
    "stem": "A global web application has large public cacheable images and an uncached authenticated API. Which service directly reduces repeated image requests to its origin?",
    "options": [
      "Route 53 latency routing, which caches image response bodies",
      "Global Accelerator, which stores HTTP objects at edge locations",
      "CloudFront with an appropriate cache policy",
      "Direct Connect, which eliminates origin storage"
    ],
    "correct": [
      2
    ],
    "why": "CloudFront can serve eligible cache hits without contacting the origin. Route 53 resolves DNS, Global Accelerator routes supported connections, and Direct Connect supplies dedicated connectivity."
  },
  {
    "domain": 3,
    "topic": "database-services",
    "stem": "A traditional RDS Multi-AZ DB instance deployment needs higher read throughput without changing its failover configuration. Which option directly addresses read scaling?",
    "options": [
      "Use a suitable read replica and account for replication lag",
      "Route reads to the traditional Multi-AZ standby",
      "Replace backups with a read replica",
      "Increase NAT gateway capacity"
    ],
    "correct": [
      0
    ],
    "why": "A suitable read replica can offload queries. A traditional Multi-AZ standby is for failover, not read scaling; backups provide distinct recovery protection. NAT does not increase query capacity."
  },
  {
    "domain": 3,
    "topic": "s3-object-storage",
    "stem": "Critical archives are rarely read, but auditors require immediate retrieval whenever requested. Which S3 archive class specifically targets that access requirement?",
    "options": [
      "Glacier Deep Archive",
      "Glacier Flexible Retrieval",
      "One Zone-IA",
      "Glacier Instant Retrieval"
    ],
    "correct": [
      3
    ],
    "why": "Glacier Instant Retrieval supports immediate access for rare archives. Flexible Retrieval and Deep Archive have restore delays. One Zone-IA is not the specified archive class and has different resilience characteristics."
  },
  {
    "domain": 3,
    "topic": "messaging-integration",
    "stem": "One order event should reach inventory and notification workers. Each team needs independently buffered work. Which architecture most directly fits?",
    "options": [
      "One SQS queue with both teams competing for messages",
      "One SNS topic with separate subscribed SQS queues",
      "One SNS email subscription replacing the workers",
      "A workflow without separate queues or subscriptions"
    ],
    "correct": [
      1
    ],
    "why": "SNS fan-out to separate queues gives each group independent buffering. Workers polling one queue compete for messages rather than each receiving every event. Email and an unbuffered workflow do not provide the requested pattern."
  },
  {
    "domain": 3,
    "topic": "analytics-services",
    "stem": "A team stores logs in S3 and needs ad hoc SQL queries plus managed preparation and catalog metadata, without operating a warehouse solely for this use. Which TWO services fit?",
    "options": [
      "Redshift for mandatory warehouse provisioning",
      "Glue for integration and metadata",
      "OpenSearch for every SQL query",
      "Athena for serverless SQL queries over supported data",
      "Quick Sight as the storage engine"
    ],
    "correct": [
      1,
      3
    ],
    "why": "Glue prepares and catalogs data; Athena queries suitable S3 datasets. Redshift is a warehouse, OpenSearch indexes/searches data, and Quick Sight provides BI rather than the underlying storage."
  },
  {
    "domain": 4,
    "topic": "compute-pricing",
    "stem": "A workload needs matching compute capacity in a specific AZ for a near-term event but does not want a one- or three-year pricing commitment. Which option directly addresses capacity?",
    "options": [
      "Compute Savings Plans",
      "Regional Reserved Instance",
      "An appropriate immediate-use EC2 On-Demand Capacity Reservation",
      "Spot Instances"
    ],
    "correct": [
      2
    ],
    "why": "An immediate-use Capacity Reservation reserves matching AZ capacity without requiring an RI-style pricing commitment. Savings Plans and regional RIs do not reserve capacity; Spot is interruptible."
  },
  {
    "domain": 4,
    "topic": "cost-management-tools",
    "stem": "Finance needs an estimate for a proposed architecture and an alert when forecast monthly spend on the deployed account exceeds a threshold. Which TWO tools directly fit?",
    "options": [
      "AWS Pricing Calculator",
      "AWS Budgets",
      "Cost Explorer for automatically stopping all spending",
      "Cost and Usage Reports for enforcing a hard threshold",
      "Trusted Advisor for an exact future invoice"
    ],
    "correct": [
      0,
      1
    ],
    "why": "Pricing Calculator estimates planned usage; Budgets alerts on supported forecast thresholds. Cost Explorer analyzes recorded usage, reports provide detailed data, and Trusted Advisor does not guarantee future invoices."
  },
  {
    "domain": 4,
    "topic": "organizations-billing",
    "stem": "An organization shares eligible RI billing discounts. A team assumes sharing the discount also transfers the owning account's zonal reserved capacity. Which distinction is correct?",
    "options": [
      "Billing discount and capacity reservation have different ownership/sharing rules",
      "Consolidated billing merges VPC routes and identities",
      "A regional RI reserves capacity in every AZ",
      "Savings Plans reserve zonal capacity for every member"
    ],
    "correct": [
      0
    ],
    "why": "Eligible discounts may be shared under configured settings, but a zonal RI's capacity is distinct. Consolidated billing does not merge IAM/network boundaries, and regional RIs and Savings Plans do not reserve capacity."
  }
];

function challengePage(){return '<a class="lesson-back" href="'+STUDY_BASE+'/quizzes">← Quizzes</a><p class="eyebrow">TRANSFER CHECK · INDEPENDENT SCENARIOS</p><h2>Reasoning challenge</h2><p class="subtitle">24 original scenarios with plausible alternatives. Attempt without notes. These are not official questions and do not predict an official exam score.</p><p>Before selecting an answer, identify the decisive requirement and why competing options fail. The 80% topic check is not a readiness criterion; aim for 90% or higher on genuinely unfamiliar mixed questions.</p>'+quizMarkup(TRANSFER_ID,CLF_TRANSFER,'Reasoning challenge')}
function transferSummary(){const r=studyRecord(TRANSFER_ID),m=studyRecord(checkpointId(CLF_CURRICULUM.weeks[5])),b=studyRecord(checkpointId(CLF_MOCK_B));const first=x=>x&&Number.isFinite(x.firstScore)?x.firstScore+'%':x&&x.history?.length===x.attempts&&Number.isFinite(x.history[0]?.score)?x.history[0].score+'%':'Not recorded';return '<section class="panel readiness-panel"><p class="eyebrow">READINESS EVIDENCE</p><h3>Fresh attempts matter more than best scores</h3><p>Five-question topic quizzes are knowledge checks, not proof of mastery. First attempts and unfamiliar questions provide stronger evidence than repeated best scores.</p><div class="readiness-grid"><div><small>Reasoning challenge · first</small><strong>'+first(r)+'</strong></div><div><small>Mock A · first</small><strong>'+first(m)+'</strong></div><div><small>Mock B · first</small><strong>'+first(b)+'</strong></div><div><small>Current topic checks passed</small><strong>'+allTopics().filter(({topic})=>passed(topic.id)).length+' / '+allTopics().length+'</strong></div></div><p class="muted">Historical first scores are shown only when recoverable from original attempt history. Repeated attempts do not establish unseen-question performance.</p><a class="button" href="'+STUDY_BASE+'/challenge">Open reasoning challenge · 24 questions</a><h4>Independent verification</h4><p>Use the AWS Official Practice Question Set and, if eligible, the Official Practice Exam in Skill Builder before booking. These external results are not included in local scoring.</p><a class="source" href="https://aws.amazon.com/certification/certification-prep/" target="_blank" rel="noopener">Official exam preparation ↗</a></section>'}
function engineeringLabCard(){return '<section class="panel readiness-panel"><p class="eyebrow">ENGINEERING PRACTICE · NO CLOUD ACCOUNT</p><h3>When a job runs twice</h3><p>Explore a lost queue acknowledgement, then implement an atomic idempotent Java ledger and pass five executable tests. This is an implementation exercise beyond CLF-C02.</p><a class="button" href="labs/queue-reliability.html">Open reliability lab</a></section>'}
const previousPracticePage=practicePage;practicePage=function(){return transferSummary()+engineeringLabCard()+previousPracticePage()};
const previousStudyOverview=studyOverview;studyOverview=function(){return previousStudyOverview()+transferSummary()+engineeringLabCard()};

/* Review only recorded attempts; retain the existing assessment IDs and question order. */
function transferReviewData(record, questions) {
  if (!record || !Array.isArray(record.missed) || !Number.isFinite(record.last) || !questions.length) return null;
  const missed = new Set(record.missed);
  if (missed.size !== record.missed.length || [...missed].some(i => !Number.isInteger(i) || i < 0 || i >= questions.length)) return null;
  if (Math.round(100 * (questions.length - missed.size) / questions.length) !== record.last) return null;
  return {
    domains: [1, 2, 3, 4].map(domain => {
      const indexes = questions.map((q, i) => q.domain === domain ? i : -1).filter(i => i >= 0);
      return { correct: indexes.filter(i => !missed.has(i)).length, total: indexes.length };
    }),
    missed: [...missed].sort((a, b) => a - b)
  };
}

function transferReviewMarkup() {
  const record = studyRecord(TRANSFER_ID);
  const data = transferReviewData(record, CLF_TRANSFER);
  const link = '<a class="button" href="'+STUDY_BASE+'/challenge">'+(record?'Retake challenge':'Take challenge')+'</a>';
  let body = '<p>Attempt the challenge without notes before reviewing its answers.</p>';
  if (record && !data) body = '<p>Detailed results are not available for this saved attempt. A new attempt will restore the breakdown.</p>';
  if (data) {
    const topics = allTopics().map(({topic})=>topic);
    const schedule = Number.isFinite(record.dueAt) ? ' · '+(due(TRANSFER_ID)?'Due now':'Review '+dateLabel(record.dueAt)) : '';
    body = '<p class="muted">Last attempt: '+record.last+'%'+schedule+'. These are raw scores on a small practice set, not an official exam prediction.</p>';
    body += '<div class="mock-domain-grid">'+data.domains.map((d,i)=>'<div class="mock-domain"><strong>'+esc(MOCK_DOMAINS[i])+'</strong>'+progressMeter(d.correct,d.total,d.correct+' / '+d.total+' correct')+'</div>').join('')+'</div>';
    body += data.missed.length ? '<details class="review-misses"><summary>Missed scenarios ('+data.missed.length+')</summary>'+data.missed.map(i=>{
      const q=CLF_TRANSFER[i],topic=topics.find(t=>t.id===q.topic);
      return '<div><strong>Q'+(i+1)+'. '+esc(q.stem)+'</strong><p><b>Correct answer:</b> '+esc(q.correct.map(j=>q.options[j]).join(' · '))+'</p><p>'+esc(q.why)+'</p>'+(topic?'<a href="'+esc(topicHref(topic))+'">Review '+esc(topic.title)+'</a>':'')+'</div>';
    }).join('')+'</details>' : '<p>No missed scenarios on your latest attempt. Revisit these concepts after a delay; a familiar score does not establish fresh-question readiness.</p>';
  }
  return '<section class="panel readiness-panel"><h3>Reasoning challenge review</h3>'+body+link+'</section>';
}

const previousTransferRevision=revisionPage;
revisionPage=function(){return previousTransferRevision()+transferReviewMarkup()};
