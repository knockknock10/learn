/* Original concept maps and teach-back prompts. */
const CLF_VISUALS = {
  "cloud-basics": {
    "title": "Where the application runs",
    "caption": "Compute executes instructions, the database manages structured state, and object storage retains files. The network connects these responsibilities.",
    "prompt": "A customer requests a report. Explain which component runs the code, which stores the job status and which stores the finished file.",
    "nodes": [
      "Client: Browser or mobile",
      "Compute: Application code",
      "Database: Structured state",
      "Storage: Files and exports"
    ]
  },
  "global-infrastructure": {
    "title": "One Region, two failure domains",
    "caption": "An AZ failure can be isolated when the application has healthy capacity in another AZ. A separate Region requires deliberate deployment and data strategy.",
    "prompt": "Explain why two replicas in one AZ do not provide the same protection as replicas across two AZs.",
    "nodes": [
      "Client: Public request",
      "Load balancer: Healthy targets",
      "AZ A: Application replica",
      "AZ B: Application replica"
    ]
  },
  "resilience-scaling": {
    "title": "Distribute traffic and change capacity",
    "caption": "Load balancing routes requests among available workers. Auto Scaling changes the fleet size; application and database bottlenecks still matter.",
    "prompt": "Explain why a load balancer alone cannot double the capacity of a service.",
    "nodes": [
      "Requests: Variable demand",
      "Load balancer: Distributes work",
      "Worker A: Compute capacity",
      "Worker B: Compute capacity",
      "Worker C: Added when needed"
    ]
  },
  "cloud-economics": {
    "title": "Capacity bought versus capacity used",
    "caption": "Fixed capacity can leave paid resources idle during quiet periods. Elastic capacity can reduce waste when the workload and scaling behavior allow it.",
    "prompt": "Compare an always-on fleet with an elastic fleet when demand falls sharply overnight.",
    "nodes": [
      "Peak demand: Reserved capacity",
      "Normal demand: Actual workload",
      "Elastic capacity: Adjust to demand"
    ]
  },
  "well-architected": {
    "title": "Six lenses on one workload",
    "caption": "All six pillars apply to one workload. An improvement can support several pillars, but its primary objective determines the best exam answer.",
    "prompt": "Take a payment API and explain one improvement for each pillar, including a trade-off.",
    "nodes": [
      "Workload: Business requirements",
      "Operations: Observe and improve",
      "Security: Protect access",
      "Reliability: Recover from faults",
      "Performance: Efficient resources",
      "Cost: Reduce waste",
      "Sustainability: Reduce impact"
    ]
  },
  "cloud-adoption": {
    "title": "Choose a migration path per workload",
    "caption": "The same migration program can choose different strategies for different workloads. Retain, retire, relocate and repurchase are other valid options.",
    "prompt": "Explain how moving a VM unchanged differs from moving its database to RDS and from redesigning a monolith.",
    "nodes": [
      "Existing workload: Assess business needs",
      "Strategy decision: Degree of change",
      "Rehost: Move largely as-is",
      "Replatform: Limited optimization",
      "Refactor: Redesign architecture"
    ]
  },
  "shared-responsibility": {
    "title": "The responsibility boundary moves",
    "caption": "Customer-managed layers shrink as the service manages more of the underlying stack. Identity, data and configuration remain customer concerns.",
    "prompt": "Compare who patches the guest OS when an application uses EC2 versus Lambda.",
    "nodes": [
      "EC2: Guest OS • app • data",
      "RDS: Queries • access • data",
      "Lambda: Code • role • data"
    ]
  },
  "iam-policies": {
    "title": "Evaluate an authorized request",
    "caption": "Authorization requires applicable permission and no overriding explicit denial. The full IAM evaluator also considers policy types, resource policies and trust.",
    "prompt": "Explain why a role's trust policy and its permission policy answer different questions.",
    "nodes": [
      "Principal: Role session",
      "Request: Action + resource",
      "Policies: Allow / deny / limits",
      "Decision: Permit or reject"
    ]
  },
  "identity-protection": {
    "title": "Keep human and workload identities separate",
    "caption": "Human federation and workload role assumption are separate trust flows; the diagram emphasizes temporary credentials, not a shared identity provider for every workload.",
    "prompt": "Explain how a CI deployment can avoid storing a long-term AWS access key.",
    "nodes": [
      "Identity provider: Workforce sign-in",
      "Temporary access: Federation / STS",
      "Human role: Console or CLI",
      "Workload role: AWS API access"
    ]
  },
  "encryption-data": {
    "title": "Protect data on the wire and on disk",
    "caption": "TLS protects the network connection; at-rest encryption protects persisted bytes. Authorized applications may still see plaintext, and KMS helps control key use.",
    "prompt": "Explain how a database can still leak data even when it has encryption enabled.",
    "nodes": [
      "Client: Plaintext at endpoint",
      "TLS: Encrypted connection",
      "Application: Authorized processing",
      "Storage: Encrypted data"
    ]
  },
  "audit-governance": {
    "title": "Three different views of the same resource",
    "caption": "Telemetry, API audit activity and configuration history answer different questions. Correlate them when investigating an incident.",
    "prompt": "Explain which service answers who changed a security group, what its old rules were and whether request errors increased.",
    "nodes": [
      "AWS resource: Configuration and activity",
      "CloudWatch: Metrics and logs",
      "CloudTrail: Who called an API",
      "Config: Configuration history"
    ]
  },
  "security-services": {
    "title": "Defense in depth, not one magic tool",
    "caption": "This is a conceptual relationship, not a mandatory sequential traffic path: GuardDuty and Inspector analyze supported signals independently; Security Hub aggregates supported findings.",
    "prompt": "Explain why a vulnerability scanner cannot replace a web application firewall.",
    "nodes": [
      "Web traffic: Incoming HTTP",
      "WAF / Shield: Filter / DDoS protection",
      "Workload: Inspector vulnerabilities",
      "Security signals: GuardDuty findings",
      "Security Hub: Central security view"
    ]
  },
  "ec2-compute": {
    "title": "From machine image to a running server",
    "caption": "An AMI initializes software; instance type sets hardware capabilities; EBS supplies block storage. Network and identity configuration are separate.",
    "prompt": "Explain why changing the AMI is different from choosing a memory-optimized instance.",
    "nodes": [
      "AMI: Starting software",
      "Instance type: CPU / RAM",
      "EC2: Guest OS and app",
      "EBS: Persistent disk"
    ]
  },
  "containers-serverless": {
    "title": "Packaging, orchestration and capacity",
    "caption": "The registry stores images, orchestration maintains workload state, and compute capacity executes containers. Lambda is a separate function execution model.",
    "prompt": "Explain what ECR, EKS and Fargate each contribute to running a container.",
    "nodes": [
      "Image: Application package",
      "ECR: Image registry",
      "ECS / EKS: Schedules containers",
      "EC2 / Fargate: Runs containers"
    ]
  },
  "vpc-networking": {
    "title": "Public entry, private application and data",
    "caption": "The public endpoint receives requests; application and database resources can remain private. Routes determine reachability, security groups restrict allowed traffic. This is a tier illustration, not a complete subnet design.",
    "prompt": "Explain why a private subnet may still reach the internet through NAT without accepting unsolicited inbound connections through NAT.",
    "nodes": [
      "Internet: Browser request",
      "Public ALB: Public subnet",
      "Private app: AZ A or B",
      "Private database: Restricted access"
    ]
  },
  "network-delivery": {
    "title": "DNS finds the destination; the network serves it",
    "caption": "DNS resolves names, CloudFront delivers eligible cached content and the origin serves cache misses. DNS resolution occurs before the content connection, not as an HTTP proxy.",
    "prompt": "Trace the first and second request for a cacheable image and explain which request may avoid the origin.",
    "nodes": [
      "Browser: Domain name",
      "Route 53: DNS answer",
      "CloudFront: Cache or origin fetch",
      "Origin: API or S3"
    ]
  },
  "s3-object-storage": {
    "title": "Object lifecycle follows access patterns",
    "caption": "Storage class selection depends on access frequency, retrieval time, resilience and total cost. Transitions are configured policies, not a universal recommendation.",
    "prompt": "Explain why a rarely accessed legal record and a frequently downloaded product photo may use different classes.",
    "nodes": [
      "Upload: Object + key",
      "Standard: Frequent access",
      "Infrequent: Lower storage rate",
      "Archive: Restore trade-offs"
    ]
  },
  "block-file-backup": {
    "title": "Three storage interfaces",
    "caption": "Block, file and object storage expose different interfaces. Backups and restore testing are separate from the storage interface.",
    "prompt": "Explain why an application that mounts a shared POSIX filesystem cannot simply treat S3 as an EBS disk.",
    "nodes": [
      "Application: Needs persistence",
      "Access pattern: Choose interface",
      "EBS: Block device",
      "EFS / FSx: Shared filesystem",
      "S3: Object API"
    ]
  },
  "database-services": {
    "title": "Data model determines the database",
    "caption": "The access pattern matters: SQL relationships and transactions, key-value lookup and in-memory caching are different problems. Graph and document stores address other models.",
    "prompt": "Explain how to select a database for memberships with SQL joins and a cache for repeated report reads.",
    "nodes": [
      "Application: Access requirements",
      "Data model: Queries / transactions",
      "RDS / Aurora: Relational SQL",
      "DynamoDB: Key-based items",
      "ElastiCache: In-memory access"
    ]
  },
  "deployment-tools": {
    "title": "From a code change to a release",
    "caption": "CodePipeline coordinates configured source/build/deploy actions; the diagram shows artifacts moving through an example pipeline. CloudFormation provisions infrastructure separately.",
    "prompt": "Explain why a successful build does not prove that a new deployment is safe.",
    "nodes": [
      "Source: Reviewed change",
      "CodeBuild: Build and test",
      "ECR: Image artifact",
      "CodePipeline: Coordinates stages"
    ]
  },
  "operations-management": {
    "title": "Observe, diagnose, improve",
    "caption": "Operational improvement is a feedback loop. CloudWatch measures behavior, Health shows provider events, and audit tools show changes. Systems Manager helps operate supported resources.",
    "prompt": "Explain why an AWS Health event is not sufficient proof that it caused your application's latency.",
    "nodes": [
      "Workload: Running service",
      "CloudWatch: Metrics and logs",
      "Health / audit: Correlate evidence",
      "Systems Manager: Authorized operations",
      "Review: Validate the change"
    ]
  },
  "messaging-integration": {
    "title": "A queue separates request time from job time",
    "caption": "The API can acknowledge before processing completes. A worker removes a message after successful processing; repeated delivery requires duplicate-safe behavior.",
    "prompt": "Explain what happens if a worker saves a result but crashes before deleting its SQS message.",
    "nodes": [
      "API: Accepts request",
      "SQS: Buffers jobs",
      "Worker: Processes and retries",
      "Storage: Result and status"
    ]
  },
  "migration-services": {
    "title": "Move safely, not just quickly",
    "caption": "Assessment, data replication, validation and cutover have separate responsibilities. MGN addresses supported server migrations; DMS addresses compatible databases.",
    "prompt": "Explain why changing database engines may need schema conversion in addition to data replication.",
    "nodes": [
      "Source: Inventory dependencies",
      "Assess: Business case / strategy",
      "Replicate: MGN or DMS",
      "Validate: Test and reconcile",
      "Cutover: Switch and monitor"
    ]
  },
  "analytics-services": {
    "title": "Turn incoming records into useful insights",
    "caption": "This is one possible analytics pipeline; Redshift is a warehouse, EMR supports distributed processing, and OpenSearch provides search/index analytics.",
    "prompt": "Explain when querying files with Athena makes more sense than running a warehouse for every workload.",
    "nodes": [
      "Events: Incoming records",
      "Kinesis: Streaming ingest",
      "S3 / Glue: Store and prepare",
      "Athena: Query data",
      "Quick: Visualize results"
    ]
  },
  "ai-ml-services": {
    "title": "Recognize the transformation",
    "caption": "Task-specific services transform a particular input. SageMaker AI supports a broader custom model workflow; results require validation.",
    "prompt": "Explain the difference between extracting text from a document and analyzing the sentiment of the extracted text.",
    "nodes": [
      "Transcribe: Speech → text",
      "Polly: Text → speech",
      "Textract: Document → fields",
      "SageMaker AI: Data → model"
    ]
  },
  "business-enduser-services": {
    "title": "Match the user-facing requirement",
    "caption": "Specialized managed services address distinct application needs. Amplify helps deploy frontends; WorkSpaces Applications streams apps; Secure Browser provides controlled web access.",
    "prompt": "Explain how a connected sensor sends telemetry, and why IoT Core is not the durable database for all readings.",
    "nodes": [
      "Connect: Contact center",
      "SES: Email delivery",
      "WorkSpaces: Virtual desktop",
      "IoT Core: Device messaging"
    ]
  },
  "compute-pricing": {
    "title": "Choose pricing after understanding workload shape",
    "caption": "A price discount and a capacity reservation are separate requirements. Zonal RIs can supply both; regional RIs and Savings Plans do not reserve capacity.",
    "prompt": "Explain how you would pay for baseline API traffic, a temporary peak and retryable batch processing.",
    "nodes": [
      "On-Demand: Uncertain usage",
      "Spot: Interruptible jobs",
      "Savings Plans: Steady commitment",
      "Capacity reserve: AZ capacity need"
    ]
  },
  "storage-transfer-pricing": {
    "title": "Follow the billable data path",
    "caption": "The cost of a workload may include compute, storage, data movement and requests. Actual prices depend on service, Region and direction.",
    "prompt": "Explain why stopping one EC2 instance may not reduce its entire associated environment bill to zero.",
    "nodes": [
      "Client: Requests data",
      "Network: Transfer / processing",
      "Compute: Execution time",
      "Storage: Capacity + requests"
    ]
  },
  "cost-management-tools": {
    "title": "Plan, measure, alert, investigate",
    "caption": "Calculator estimates; Cost Explorer explores recorded usage; Budgets monitors thresholds; CUR exports detailed data. The tools are complementary, not necessarily sequential.",
    "prompt": "Explain which cost tool you would use before creating a service and which you would use when the bill rises.",
    "nodes": [
      "Calculator: Estimate planned cost",
      "Usage: Resources consume",
      "Cost Explorer: Analyze recorded cost",
      "Budgets: Threshold alerts",
      "CUR: Detailed line items"
    ]
  },
  "organizations-billing": {
    "title": "Separate accounts, shared payment",
    "caption": "Organizations can consolidate billing while accounts retain distinct access boundaries. Activate eligible cost allocation tags to attribute spending.",
    "prompt": "Explain why consolidated payment does not mean developers in one account have access to every other account.",
    "nodes": [
      "Management account: Consolidated payment",
      "Development: Member account",
      "Production: Member account",
      "Data: Member account"
    ]
  },
  "support-resources": {
    "title": "Choose the right support route",
    "caption": "A provider-side event, a configuration question and suspected resource abuse require different channels. Support plan details can change.",
    "prompt": "Explain how to distinguish a provider outage from an application bug before opening a support case.",
    "nodes": [
      "Documentation: How a service works",
      "AWS Health: Provider events",
      "Support Center: Eligible case",
      "Trust and Safety: Report abuse"
    ]
  },
  "exam-reasoning": {
    "title": "Read, identify, compare, decide",
    "caption": "The point is to connect a stated requirement to a service capability. Raw practice accuracy is not the AWS scaled score.",
    "prompt": "Explain a correct choice and why three plausible alternatives fail the scenario constraints.",
    "nodes": [
      "Scenario: Read constraints",
      "Requirement: Find decisive need",
      "Options: Eliminate mismatches",
      "Decision: Justify your choice"
    ]
  },
  "integrated-service-selection": {
    "title": "An asynchronous report application",
    "caption": "Separate compute, buffering, state and report objects. This diagram shows a conceptual processing path; access control, retries, failure recovery and cost remain design responsibilities.",
    "prompt": "Whiteboard the architecture and describe what happens when a worker crashes after processing but before acknowledging its job.",
    "nodes": [
      "User / API: Request analysis",
      "SQS: Buffer jobs",
      "Worker: Analyze repository",
      "Database: Track job status",
      "S3: Store report"
    ]
  },
  "revision-readiness": {
    "title": "Repair the misconception, then retest",
    "caption": "Review the concept rather than the answer letter. A memorized retake is weaker evidence than a new scenario answered correctly after a delay.",
    "prompt": "Take a mistake from a quiz and explain the misconception, the correction and a new example.",
    "nodes": [
      "Attempt: Fresh scenario",
      "Diagnose: Find reasoning error",
      "Repair: Read or compare",
      "Recall: Explain without notes",
      "Retest: After a delay"
    ]
  }
};
