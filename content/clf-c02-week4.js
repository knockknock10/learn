/* Original Week 4 curriculum. */
CLF_CURRICULUM.weeks[3] = {
  "id": "week-4",
  "title": "AWS services & operations",
  "summary": "Deployment, governance, event-driven systems, migration, analytics, AI/ML and specialized business services.",
  "topics": [
    {
      "id": "deployment-tools",
      "title": "Console, CLI, SDKs, IaC and CI/CD",
      "minutes": 45,
      "objective": "Choose appropriate ways to access, provision, develop, deploy and troubleshoot AWS workloads; distinguish repeatable automation from one-time actions (3.1, 3.8).",
      "sections": [
        {
          "heading": "1. Start with the AWS API",
          "paragraphs": [
            "AWS resources are operated through service APIs. A console button, CLI command or SDK call often represents a request to an AWS service. The request includes action parameters and identity context; the service validates it, evaluates authorization and performs supported operations. Understand the difference between sending an AWS API request and the application serving its own customers.",
            "A graphical console is convenient for exploration and inspection. The AWS CLI provides command-line access that can be scripted. SDKs provide language-specific libraries for programmatic integration, such as an application uploading reports to S3. Neither interface bypasses IAM permissions."
          ]
        },
        {
          "heading": "2. Repeatable provisioning",
          "paragraphs": [
            "Manual setup can be suitable for an initial exploration but becomes hard to reproduce across development and production. Infrastructure as code (IaC) describes resources and configuration in version-controlled files. Review changes, validate them and use an authorized deployment process.",
            "AWS CloudFormation provisions and updates stacks from templates describing supported resources and their relationships. A stack groups managed resources for lifecycle operations. Review change sets and possible replacements before applying updates. AWS Cloud Development Kit (CDK) can synthesize CloudFormation templates from code; it is helpful background, but do not confuse the authoring tool with CloudFormation's provisioning service."
          ]
        },
        {
          "heading": "3. A delivery pipeline",
          "paragraphs": [
            "Continuous integration (CI) verifies code changes by building artifacts and running tests. Continuous delivery prepares changes for reliable release, while continuous deployment automatically releases validated changes according to policy. A pipeline is an ordered workflow, not merely a build command.",
            "AWS CodeBuild executes managed builds and test steps using configured environments and permissions. AWS CodePipeline orchestrates stages such as source, build, test, approvals and deployment actions. A pipeline may invoke other services or external tooling for deployment; CodePipeline is not itself a general container runtime. ECR stores resulting container images."
          ]
        },
        {
          "heading": "4. Troubleshooting and telemetry",
          "paragraphs": [
            "AWS X-Ray provides distributed tracing capabilities: a trace describes how a request travels through instrumented services, including timing and errors. CloudWatch provides metrics, logs, alarms and integrated observability features. CloudTrail records AWS API and account activity. These answer performance, diagnostic and audit questions respectively.",
            "A slow API request can spend time in authentication, database queries, network calls and application logic. Tracing helps identify where time was spent. Instrumentation and sampling determine what is captured. Use supported observability tooling; avoid assuming every service generates full traces automatically."
          ]
        },
        {
          "heading": "5. A safe deployment workflow",
          "paragraphs": [
            "Keep configuration and infrastructure definitions in version control without embedded secrets. Use scoped roles, review proposed changes, test in an isolated environment, deploy deliberately, monitor health and retain a rollback/recovery plan. A repeatable process makes the desired state auditable but does not prove the change is correct.",
            "For CLF-C02, recognize tool purposes rather than learning exact commands or writing a deployment template. Coding, implementation and troubleshooting exercises are valuable extensions, not exam requirements."
          ]
        }
      ],
      "example": "A Go API repository has a build pipeline. CodeBuild runs tests and builds a container image, ECR stores it, and CodePipeline coordinates deployment. Infrastructure is defined in CloudFormation. A slow request is examined through tracing and logs rather than guessing which component caused latency.",
      "trap": "CodeBuild is not CodePipeline. CloudFormation is not AWS Config. X-Ray is not an IAM audit log. IaC does not mean every change is safe.",
      "interview": "Explain how you would build a repeatable and secure deployment pipeline for a service, including least-privilege credentials, artifact identity, testing, rollout strategy, observability and rollback.",
      "recall": [
        [
          "CLI vs SDK?",
          "Command-line operations vs application-language integration with service APIs."
        ],
        [
          "CodeBuild vs CodePipeline?",
          "Execute build/test steps vs orchestrate release stages."
        ],
        [
          "X-Ray purpose?",
          "Distributed tracing and request-path analysis."
        ]
      ],
      "quiz": [
        {
          "stem": "A team needs to provision the same network and compute configuration in several environments from a version-controlled template. Which service?",
          "options": [
            "AWS CloudTrail",
            "AWS Config",
            "AWS CloudFormation",
            "Amazon CloudWatch"
          ],
          "correct": [
            2
          ],
          "why": "CloudFormation provisions infrastructure stacks from templates."
        },
        {
          "stem": "Which AWS service runs configured build and test commands?",
          "options": [
            "AWS CodeBuild",
            "AWS CodePipeline",
            "Amazon ECR",
            "AWS X-Ray"
          ],
          "correct": [
            0
          ],
          "why": "CodeBuild executes managed build and test steps."
        },
        {
          "stem": "Which service coordinates source, build, approval and deployment stages?",
          "options": [
            "AWS X-Ray",
            "AWS CodePipeline",
            "Amazon Route 53",
            "AWS Artifact"
          ],
          "correct": [
            1
          ],
          "why": "CodePipeline orchestrates configured pipeline stages."
        },
        {
          "stem": "Which TWO interfaces can call AWS service APIs programmatically?",
          "options": [
            "AWS CLI",
            "AWS Artifact reports",
            "CloudWatch dashboard images",
            "AWS SDKs",
            "A cost allocation tag"
          ],
          "correct": [
            0,
            3
          ],
          "why": "The CLI and SDKs provide programmatic service access."
        },
        {
          "stem": "A team wants to analyze where time is spent in a distributed request. Which service?",
          "options": [
            "AWS Budgets",
            "AWS CloudTrail",
            "AWS Config",
            "AWS X-Ray"
          ],
          "correct": [
            3
          ],
          "why": "X-Ray supports distributed tracing."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "AWS CLI",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html"
        },
        {
          "title": "CloudFormation",
          "url": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
        },
        {
          "title": "CodeBuild",
          "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html"
        },
        {
          "title": "CodePipeline",
          "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html"
        },
        {
          "title": "AWS X-Ray",
          "url": "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html"
        }
      ],
      "reference": {
        "lead": "The console, CLI and SDK are different interfaces to cloud services. Infrastructure as code describes desired infrastructure so changes can be reproduced and reviewed.",
        "tables": [
          {
            "title": "AWS interfaces",
            "headers": [
              "Tool",
              "Best fit"
            ],
            "rows": [
              [
                "Management Console",
                "Interactive exploration and resource management"
              ],
              [
                "AWS CLI",
                "Repeatable command-line operations"
              ],
              [
                "AWS SDK",
                "Call AWS APIs from application code"
              ],
              [
                "CloudFormation",
                "Version-controlled infrastructure provisioning"
              ],
              [
                "CDK (background)",
                "Author code that synthesizes CloudFormation templates"
              ]
            ]
          },
          {
            "title": "Build, release and observe",
            "headers": [
              "Need",
              "Service"
            ],
            "rows": [
              [
                "Run build and test commands",
                "CodeBuild"
              ],
              [
                "Orchestrate release stages",
                "CodePipeline"
              ],
              [
                "Store container images",
                "ECR"
              ],
              [
                "Trace requests across services",
                "X-Ray"
              ],
              [
                "Metrics/logs/alarms",
                "CloudWatch"
              ],
              [
                "AWS API activity audit",
                "CloudTrail"
              ]
            ]
          }
        ],
        "terms": [
          [
            "API",
            "Defined interface for programmatically requesting a service operation."
          ],
          [
            "SDK",
            "Software development kit exposing service APIs to code."
          ],
          [
            "IaC",
            "Infrastructure described in machine-readable definitions."
          ],
          [
            "Stack",
            "CloudFormation-managed collection of related resources."
          ],
          [
            "CI/CD",
            "Continuous integration and delivery/deployment practices."
          ],
          [
            "Trace",
            "Correlated sequence of operations for a request."
          ]
        ],
        "summary": [
          "Console, CLI and SDK are access interfaces; IAM still applies.",
          "CloudFormation supports repeatable infrastructure changes using templates and stacks.",
          "CodeBuild executes builds/tests; CodePipeline orchestrates release workflows.",
          "X-Ray traces requests; CloudWatch handles telemetry; CloudTrail audits AWS activity.",
          "Review and validate changes; keep deployment credentials scoped."
        ],
        "walkthrough": {
          "title": "Deliver a backend release",
          "steps": [
            [
              "Source",
              "A developer commits reviewed application changes."
            ],
            [
              "Build",
              "CodeBuild executes tests and creates an artifact or image."
            ],
            [
              "Store",
              "The artifact is stored in the configured repository, such as ECR for an image."
            ],
            [
              "Release",
              "CodePipeline coordinates authorized deployment stages."
            ],
            [
              "Observe",
              "Telemetry and traces verify application behavior; roll back if required."
            ]
          ],
          "note": "The sequence is illustrative. Actual pipeline stages, integrations and deployment actions depend on the application."
        }
      }
    },
    {
      "id": "operations-management",
      "title": "Operations, governance and optimization tools",
      "minutes": 45,
      "objective": "Select monitoring, systems management, health, quota, optimization and governance services according to workload needs (3.1, 3.8; supporting 2.2 and 4.3).",
      "sections": [
        {
          "heading": "1. What operators need to know",
          "paragraphs": [
            "A running workload should expose operational signals such as request rate, latency, errors and resource saturation. CloudWatch collects supported metrics, logs and alarms. Define alerts that correspond to meaningful conditions, not merely every change in CPU usage. CloudTrail helps explain which authorized AWS API actions occurred; Config records supported resource configuration and evaluates rules.",
            "AWS Health Dashboard and the AWS Health API provide information about AWS service events and, where supported, account-specific resource impacts. Distinguish a provider-side service event from an application error. Check the Health information, application telemetry and configuration before concluding which caused an incident."
          ]
        },
        {
          "heading": "2. Manage fleets and configuration",
          "paragraphs": [
            "AWS Systems Manager provides operational management capabilities for supported nodes and resources. Examples include patching, executing managed commands, inventory and Session Manager access, subject to setup and permissions. Parameter Store manages configuration values and supported encrypted parameters. These tools can reduce the need for direct administrative access to every machine.",
            "AWS License Manager helps manage supported software license usage and related rules. Service Quotas lets you inspect applicable AWS service quotas and request increases where supported. Quotas are not identical to billing budgets, and some limits cannot be increased."
          ]
        },
        {
          "heading": "3. Analyze cost and performance recommendations",
          "paragraphs": [
            "AWS Compute Optimizer analyzes supported resource configuration and utilization to recommend changes such as rightsizing. AWS Trusted Advisor offers best-practice checks and recommendations in areas such as cost, security, performance, resilience and service limits, with features depending on plan and current service capabilities.",
            "A recommendation is not an instruction to apply blindly. Check business requirements, performance impact, failure tolerance and cost. A low-average CPU instance may still need enough capacity for peak traffic. Verify findings against current workload data."
          ]
        },
        {
          "heading": "4. Multi-account governance",
          "paragraphs": [
            "AWS Organizations provides account grouping and organizational policies such as SCPs. AWS Control Tower helps establish a governed landing zone and manage controls and account provisioning. AWS Service Catalog enables administrators to define approved provisioning products. AWS RAM shares supported resources across accounts or organizational units.",
            "AWS Well-Architected Tool supports structured workload reviews against architectural best practices. Unlike the Framework itself, it provides a service interface for recording and tracking review findings. It is not a service that automatically redesigns your workload."
          ]
        },
        {
          "heading": "5. An incident and improvement loop",
          "paragraphs": [
            "Start with what changed and how users are affected. Correlate application metrics, logs and traces, inspect AWS Health, examine CloudTrail and Config as applicable, and perform authorized remediation. Afterward, adjust alarms, runbooks, permissions, capacity policies and architecture. Operating a system is a feedback loop rather than a one-time deployment."
          ]
        }
      ],
      "example": "A growing service hits a resource quota before its expected traffic peak. The team checks Service Quotas, requests an eligible increase, reviews Compute Optimizer recommendations and monitors application performance. It uses Organizations and Control Tower to manage environments separately.",
      "trap": "Service Quotas is not a budget. Health Dashboard is not your application's only monitoring system. Trusted Advisor recommendations are not automatically applied fixes. Control Tower and CloudFormation address different scopes.",
      "interview": "Describe an incident workflow for rising API latency: user impact, observability, provider status, deployment history, resource saturation, controlled mitigation and a post-incident review.",
      "recall": [
        [
          "CloudWatch vs AWS Health?",
          "Workload telemetry vs AWS service/account-impact events."
        ],
        [
          "Which service recommends supported resource rightsizing?",
          "AWS Compute Optimizer."
        ],
        [
          "Organizations vs Control Tower?",
          "Account hierarchy/policies vs governed landing-zone setup."
        ]
      ],
      "quiz": [
        {
          "stem": "A team wants recommendations for resizing supported underutilized EC2 instances based on utilization. Which service?",
          "options": [
            "AWS Health Dashboard",
            "AWS Compute Optimizer",
            "AWS Artifact",
            "AWS CloudTrail"
          ],
          "correct": [
            1
          ],
          "why": "Compute Optimizer provides resource configuration and utilization recommendations."
        },
        {
          "stem": "Which service is appropriate for reviewing relevant AWS service events and supported account-specific impacts?",
          "options": [
            "Amazon Inspector",
            "AWS CodeBuild",
            "AWS Health Dashboard",
            "AWS KMS"
          ],
          "correct": [
            2
          ],
          "why": "AWS Health provides service event and resource-impact information."
        },
        {
          "stem": "A company wants to manage patches for supported managed nodes from a central operational interface. Which service?",
          "options": [
            "AWS Systems Manager",
            "Amazon S3",
            "AWS WAF",
            "AWS IAM Identity Center"
          ],
          "correct": [
            0
          ],
          "why": "Systems Manager includes supported fleet operational and patch-management capabilities."
        },
        {
          "stem": "Which TWO services support a governed multi-account environment?",
          "options": [
            "Amazon Lex",
            "AWS Organizations",
            "Amazon Translate",
            "AWS Control Tower",
            "Amazon EFS"
          ],
          "correct": [
            1,
            3
          ],
          "why": "Organizations manages account structure/policies; Control Tower helps establish governed environments."
        },
        {
          "stem": "Which service allows customers to inspect applicable service limits and request increases where eligible?",
          "options": [
            "AWS Budgets",
            "AWS License Manager",
            "AWS Service Catalog",
            "Service Quotas"
          ],
          "correct": [
            3
          ],
          "why": "Service Quotas provides quota visibility and eligible increase requests."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "AWS Systems Manager",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html"
        },
        {
          "title": "AWS Health",
          "url": "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html"
        },
        {
          "title": "AWS Compute Optimizer",
          "url": "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"
        },
        {
          "title": "AWS Trusted Advisor",
          "url": "https://aws.amazon.com/premiumsupport/technology/trusted-advisor/"
        },
        {
          "title": "Service Quotas",
          "url": "https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html"
        },
        {
          "title": "AWS Well-Architected Tool",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/intro.html"
        }
      ],
      "reference": {
        "lead": "Operating cloud resources requires more than deploying them: observe health, manage configuration, establish governance and respond to limits or failures.",
        "tables": [
          {
            "title": "Operations tools",
            "headers": [
              "Situation",
              "Service"
            ],
            "rows": [
              [
                "Monitor CPU, application errors and alarms",
                "CloudWatch"
              ],
              [
                "Audit AWS account/API activity",
                "CloudTrail"
              ],
              [
                "Evaluate resource configuration rules",
                "Config"
              ],
              [
                "Understand relevant AWS service events",
                "AWS Health Dashboard / API"
              ],
              [
                "Manage supported fleet nodes and patches",
                "Systems Manager"
              ],
              [
                "Inspect/request supported quota increases",
                "Service Quotas"
              ],
              [
                "Analyze supported resource rightsizing",
                "Compute Optimizer"
              ],
              [
                "Review broad AWS best-practice checks",
                "Trusted Advisor"
              ]
            ]
          },
          {
            "title": "Governance and reviews",
            "headers": [
              "Requirement",
              "Service"
            ],
            "rows": [
              [
                "Group accounts and apply permission guardrails",
                "Organizations"
              ],
              [
                "Create governed multi-account landing zone",
                "Control Tower"
              ],
              [
                "Publish approved infrastructure products",
                "Service Catalog"
              ],
              [
                "Share supported AWS resources",
                "RAM"
              ],
              [
                "Manage supported license usage",
                "License Manager"
              ],
              [
                "Record architectural best-practice reviews",
                "Well-Architected Tool"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Operational telemetry",
            "Measurements and logs describing workload behavior."
          ],
          [
            "Quota",
            "Service limit on an operation or resource."
          ],
          [
            "Runbook",
            "Documented operational procedure."
          ],
          [
            "Landing zone",
            "Governed foundation for multiple cloud accounts."
          ],
          [
            "Rightsizing",
            "Choose capacity appropriate to workload needs."
          ]
        ],
        "summary": [
          "CloudWatch, CloudTrail, Config and Health answer different operational questions.",
          "Systems Manager operates supported resources; Service Quotas manages supported service limits.",
          "Compute Optimizer focuses on supported resource optimization; Trusted Advisor provides broader checks.",
          "Organizations, Control Tower, Service Catalog and RAM support different governance tasks.",
          "Well-Architected Tool supports architecture review, not automatic remediation."
        ],
        "walkthrough": {
          "title": "Investigate a slow API",
          "steps": [
            [
              "Observe",
              "Check CloudWatch latency, error rate and saturation signals."
            ],
            [
              "Trace",
              "Analyze relevant request paths and logs."
            ],
            [
              "Check provider state",
              "Review AWS Health for relevant service events."
            ],
            [
              "Inspect changes",
              "Look for recent deployment, configuration and AWS API changes."
            ],
            [
              "Improve",
              "Validate a scoped fix and track preventive actions."
            ]
          ],
          "note": "Use appropriate instrumentation and access. A single metric rarely establishes the root cause by itself."
        }
      }
    },
    {
      "id": "messaging-integration",
      "title": "Messaging, event routing and orchestration",
      "minutes": 45,
      "objective": "Distinguish queues, publish/subscribe notifications, event buses and workflows; select SQS, SNS, EventBridge and Step Functions (3.8).",
      "sections": [
        {
          "heading": "1. Why synchronous communication can be limiting",
          "paragraphs": [
            "In a synchronous API call, a client waits for a response. If an upstream component calls several downstream services directly, downstream slowness or failure can propagate back to the request. Some work does not need to finish before the user receives a response, such as generating a report or sending a notification.",
            "Asynchronous messaging lets a producer hand off work to another component through a managed communication mechanism. Decoupling reduces direct timing dependencies but introduces delivery semantics, retry behavior, ordering, duplicate handling and monitoring responsibilities."
          ]
        },
        {
          "heading": "2. SQS: a queue",
          "paragraphs": [
            "Amazon Simple Queue Service (SQS) is a managed message queue. A producer sends messages, and consumers retrieve them for processing. A message can be temporarily hidden by a visibility timeout while a consumer works, then deleted after successful processing. If processing fails or deletion does not occur, it may become available again.",
            "Standard queues provide high-throughput delivery with at-least-once semantics and best-effort ordering. FIFO queues provide ordered message groups and deduplication behavior within documented conditions. Application side effects should still be idempotent where appropriate. A dead-letter queue can isolate repeatedly unsuccessful messages under a configured redrive policy."
          ]
        },
        {
          "heading": "3. SNS: publish/subscribe",
          "paragraphs": [
            "Amazon Simple Notification Service (SNS) provides topic-based publish/subscribe messaging and notifications. A publisher sends to a topic, and SNS delivers messages to subscribed destinations such as SQS queues, Lambda functions or supported notification channels. Fan-out allows multiple independent consumers to receive an event.",
            "SNS is not interchangeable with a queue that workers poll. Combining SNS with SQS can fan out to independently buffered consumers. Delivery and subscription configurations determine behavior."
          ]
        },
        {
          "heading": "4. EventBridge and Step Functions",
          "paragraphs": [
            "Amazon EventBridge is a managed event-routing service. Event buses receive events from supported AWS services, applications and integrations; rules match event patterns and route them to targets. It suits loosely coupled event-driven systems. EventBridge Scheduler is a related scheduling capability, not the same as a worker queue.",
            "AWS Step Functions coordinates multi-step workflows using state machines. States represent tasks, branches, waits, retries and other workflow operations. It is useful when the application needs visible orchestration and a defined sequence, rather than independent subscribers reacting without a central workflow."
          ]
        },
        {
          "heading": "5. Choose the pattern before the product",
          "paragraphs": [
            "Use SQS when work needs buffering and workers need to consume messages at their own pace. Use SNS for topic-based distribution or notifications. Use EventBridge to route structured events by rules. Use Step Functions to coordinate multi-step stateful workflows. The services can work together; pick the primary requirement in exam questions.",
            "Production systems also need retry limits, timeouts, observability, message schema evolution and duplicate-safe processing. Do not assume asynchronous delivery means all consumers receive or process a message exactly once."
          ]
        }
      ],
      "example": "A repository analysis job can take minutes. The API queues work and returns a job identifier immediately. Workers scale independently and update job status. SNS or EventBridge can distribute completion events; Step Functions can coordinate a workflow that analyzes, validates and publishes results.",
      "trap": "SQS is not a notification topic. SNS does not replace durable application state. EventBridge is not the same as a workflow engine. Do not equate FIFO with an exactly-once business transaction.",
      "interview": "Design an asynchronous job system. Explain queue buffering, worker scaling, visibility timeout, retries, dead-letter queues, idempotency and how clients query job status.",
      "recall": [
        [
          "SQS vs SNS?",
          "Queue consumed by workers vs topic-based distribution to subscribers."
        ],
        [
          "EventBridge vs Step Functions?",
          "Rule-based event routing vs explicit workflow orchestration."
        ],
        [
          "Why use a dead-letter queue?",
          "Isolate messages that repeatedly fail under configured retry/redrive rules."
        ]
      ],
      "quiz": [
        {
          "stem": "An API must buffer tasks while worker capacity fluctuates. Which service?",
          "options": [
            "Amazon SNS",
            "Amazon SQS",
            "AWS Artifact",
            "Amazon Route 53"
          ],
          "correct": [
            1
          ],
          "why": "SQS buffers messages so producers and consumers operate independently."
        },
        {
          "stem": "A business wants to distribute a notification to multiple subscribed destinations. Which service?",
          "options": [
            "Amazon EBS",
            "AWS Batch",
            "Amazon SNS",
            "AWS Config"
          ],
          "correct": [
            2
          ],
          "why": "SNS uses topics and subscriptions for publish/subscribe distribution."
        },
        {
          "stem": "Which service routes structured events to targets based on configured rules?",
          "options": [
            "Amazon EventBridge",
            "AWS Secrets Manager",
            "Amazon ECR",
            "Amazon RDS"
          ],
          "correct": [
            0
          ],
          "why": "EventBridge matches events and routes them to targets."
        },
        {
          "stem": "Which service coordinates a multi-step workflow with branching and retries?",
          "options": [
            "Amazon CloudFront",
            "AWS Organizations",
            "Amazon DynamoDB",
            "AWS Step Functions"
          ],
          "correct": [
            3
          ],
          "why": "Step Functions defines and runs state-machine workflows."
        },
        {
          "stem": "Which TWO mechanisms are associated with SQS queue processing?",
          "options": [
            "Visibility timeout",
            "DNS TTL routing",
            "Dead-letter queue",
            "KMS key alias management",
            "S3 storage classes"
          ],
          "correct": [
            0,
            2
          ],
          "why": "Visibility timeouts control temporary message visibility; DLQs isolate repeated failures."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "Amazon SQS",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"
        },
        {
          "title": "Amazon SNS",
          "url": "https://docs.aws.amazon.com/sns/latest/dg/welcome.html"
        },
        {
          "title": "Amazon EventBridge",
          "url": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"
        },
        {
          "title": "AWS Step Functions",
          "url": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html"
        }
      ],
      "reference": {
        "lead": "Distributed services fail and operate at different speeds. Messaging helps separate producers from consumers; different communication patterns need different tools.",
        "tables": [
          {
            "title": "Messaging patterns",
            "headers": [
              "Requirement",
              "Service",
              "Mental model"
            ],
            "rows": [
              [
                "Buffer work for a worker pool",
                "SQS",
                "Queue"
              ],
              [
                "Distribute notification to subscribers",
                "SNS",
                "Topic / fan-out"
              ],
              [
                "Match events and send to targets",
                "EventBridge",
                "Event router"
              ],
              [
                "Coordinate steps, retries and branches",
                "Step Functions",
                "Workflow state machine"
              ]
            ]
          },
          {
            "title": "Delivery concepts",
            "headers": [
              "Concept",
              "Meaning"
            ],
            "rows": [
              [
                "Visibility timeout",
                "Temporarily hide a received SQS message while processing"
              ],
              [
                "Dead-letter queue",
                "Isolate messages that exceed configured processing attempts"
              ],
              [
                "Standard SQS",
                "At-least-once, best-effort ordering"
              ],
              [
                "FIFO SQS",
                "Ordered groups and documented deduplication behavior"
              ],
              [
                "Idempotency",
                "Repeated processing produces the intended effect without unintended duplication"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Producer",
            "Component emitting messages or events."
          ],
          [
            "Consumer",
            "Component processing messages or receiving events."
          ],
          [
            "Fan-out",
            "Deliver one event to multiple independent destinations."
          ],
          [
            "Event bus",
            "Receives events and routes matching events to targets."
          ],
          [
            "State machine",
            "Defines workflow states and transitions."
          ],
          [
            "Backpressure",
            "Mechanism or condition limiting work when consumers cannot keep up."
          ]
        ],
        "summary": [
          "SQS buffers work; SNS publishes to subscriptions; EventBridge routes events; Step Functions orchestrates workflows.",
          "Queues decouple processing speeds but require retry/duplicate handling.",
          "FIFO queue ordering and deduplication have documented conditions.",
          "A dead-letter queue isolates failed messages; it does not automatically repair them.",
          "Choose based on the communication pattern."
        ],
        "walkthrough": {
          "title": "Process a report request asynchronously",
          "steps": [
            [
              "Request",
              "API accepts a report-generation request."
            ],
            [
              "Queue",
              "SQS stores a job message for workers."
            ],
            [
              "Worker",
              "A worker receives the message and generates the report."
            ],
            [
              "Success",
              "Worker stores the report and deletes the processed message."
            ],
            [
              "Notify",
              "A topic or event rule can notify interested components."
            ]
          ],
          "note": "If a worker crashes after storing a report but before deleting its message, repeated processing is possible. Design duplicate-safe operations."
        }
      }
    },
    {
      "id": "migration-services",
      "title": "Migration assessment, replication and transfer",
      "minutes": 40,
      "objective": "Identify migration planning, application migration, database replication and conversion services, and distinguish legacy names from currently available alternatives (1.3, 3.4, 3.8).",
      "sections": [
        {
          "heading": "1. Assess before moving",
          "paragraphs": [
            "A migration project needs an inventory of servers, applications, databases, licenses, utilization and dependencies. Without discovery, teams may move one system while its authentication, storage or data dependencies remain inaccessible. The business case compares target costs and operational outcomes with existing conditions.",
            "Migration Evaluator helps assess infrastructure and build a migration business case using inventory/utilization data. Historical AWS Application Discovery Service capabilities collect information about existing workloads and dependencies. It is listed in the current exam scope but closed to new customers from November 7, 2025. AWS directs new discovery projects toward AWS Transform."
          ]
        },
        {
          "heading": "2. Coordinate a portfolio",
          "paragraphs": [
            "AWS Migration Hub historically centralizes migration visibility and tracking across applications and tools. It also closed to new customers on November 7, 2025; AWS recommends AWS Transform for new projects. AWS documentation announces retirement of Migration Hub and Application Discovery Service on March 31, 2027. Learn their roles for the guide version, not as a recommendation to create new projects on them.",
            "AWS Transform provides modern migration and modernization capabilities. Service availability and exam lists can change independently, so consult both the official exam guide and current service documentation."
          ]
        },
        {
          "heading": "3. Server migration versus database migration",
          "paragraphs": [
            "AWS Application Migration Service (MGN) supports migrating eligible source servers into AWS using replication and test/cutover workflows. It is suited to many lift-and-shift server migrations. AWS Database Migration Service (DMS) addresses compatible database migrations and data replication. DMS is not a replacement for the entire application or server migration process.",
            "AWS Schema Conversion Tool (SCT) helps assess and convert supported schema/database objects when moving between different database engines. Manual changes may be necessary for unsupported features, procedures and application semantics. Plan validation for source/target compatibility."
          ]
        },
        {
          "heading": "4. Choose data-transfer methods",
          "paragraphs": [
            "Estimate data volume, effective bandwidth, available transfer window and downtime tolerance. Online transfer methods suit many workloads; dedicated network connectivity may help large recurring transfers. AWS Snow Family previously supported offline transfer/edge device scenarios. It is no longer on the current in-scope list checked December 2026 and Snowball Edge is closed to new customers. Recognize the legacy concept only if encountered in older materials.",
            "For actual new projects, investigate current alternatives such as AWS DataSync for online transfers, AWS Data Transfer Terminal for physical transfer and AWS Partner options. These are engineering context, not assumed current exam priorities."
          ]
        },
        {
          "heading": "5. Validate the migration",
          "paragraphs": [
            "Establish target networking, security and data protection first. Test a migration in isolation, reconcile data and application behavior, track replication lag, prepare cutover/rollback and monitor the new environment. Revisit rightsizing and operations after migration; a lift-and-shift is not necessarily the final architecture."
          ]
        }
      ],
      "example": "An existing VM-hosted Java API and MySQL database are moving to AWS. Use a server migration tool if preserving the VM, evaluate DMS for compatible database replication and SCT if changing database engines. The team validates data and application behavior before switching production traffic.",
      "trap": "Migration Hub tracks projects rather than moving every server itself. SCT converts supported schemas rather than automatically migrating all data. Snow Family recommendations in older exam guides can be outdated.",
      "interview": "Explain a low-downtime database migration: initial load, change replication, compatibility, lag monitoring, validation, final cutover and rollback. Discuss why moving data alone does not prove success.",
      "recall": [
        [
          "MGN vs DMS?",
          "Server/application migration vs database data migration."
        ],
        [
          "DMS vs SCT?",
          "Data movement/replication vs supported schema conversion."
        ],
        [
          "What must you do before cutover?",
          "Validate data, application behavior, access, replication status and rollback plan."
        ]
      ],
      "quiz": [
        {
          "stem": "A company wants to build an infrastructure migration business case using utilization and inventory information. Which service?",
          "options": [
            "Amazon Athena",
            "AWS Migration Evaluator",
            "Amazon SES",
            "AWS Shield"
          ],
          "correct": [
            1
          ],
          "why": "Migration Evaluator helps assess infrastructure and build a migration business case."
        },
        {
          "stem": "A team wants to lift and shift supported existing servers to AWS using replication and test launches. Which service?",
          "options": [
            "AWS Schema Conversion Tool",
            "Amazon S3 Lifecycle",
            "AWS Application Migration Service",
            "AWS Config"
          ],
          "correct": [
            2
          ],
          "why": "Application Migration Service supports eligible server migration workflows."
        },
        {
          "stem": "Which service is designed to migrate or replicate compatible database data?",
          "options": [
            "AWS DMS",
            "AWS CodeBuild",
            "AWS WAF",
            "Amazon Route 53"
          ],
          "correct": [
            0
          ],
          "why": "DMS supports database data movement and replication."
        },
        {
          "stem": "Which TWO activities are important when migrating between database engines?",
          "options": [
            "Assess supported schema conversion",
            "Assume every stored procedure is identical",
            "Disable all access controls",
            "Validate target application/data semantics",
            "Skip rollback planning"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Heterogeneous migration requires compatibility assessment and validation."
        },
        {
          "stem": "What was the primary role of AWS Migration Hub in existing migration projects?",
          "options": [
            "Run Lambda functions",
            "Provide a dedicated network link",
            "Encrypt S3 data",
            "Centralize migration planning and tracking visibility"
          ],
          "correct": [
            3
          ],
          "why": "Migration Hub historically provided portfolio migration visibility and tracking; new projects should consult the current AWS alternatives."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "AWS migration tools",
          "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-tools/welcome.html"
        },
        {
          "title": "Application Migration Service",
          "url": "https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html"
        },
        {
          "title": "Migration Hub availability",
          "url": "https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html"
        },
        {
          "title": "Migration Hub retirement notice",
          "url": "https://docs.aws.amazon.com/migrationhub/latest/ug/getting-started.html"
        },
        {
          "title": "Discovery availability",
          "url": "https://docs.aws.amazon.com/application-discovery/latest/userguide/application-discovery-service-availability-change.html"
        },
        {
          "title": "Snowball Edge availability",
          "url": "https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html"
        }
      ],
      "reference": {
        "lead": "Migration is a sequence of decisions: discover what exists, estimate the business case, choose a strategy, move or transform workloads, validate and cut over.",
        "tables": [
          {
            "title": "Migration tool selection",
            "headers": [
              "Need",
              "Service / approach"
            ],
            "rows": [
              [
                "Build a migration business case",
                "Migration Evaluator"
              ],
              [
                "Discover existing workloads/dependencies (legacy)",
                "Application Discovery Service"
              ],
              [
                "Track portfolio migration (legacy)",
                "Migration Hub"
              ],
              [
                "Replicate and migrate eligible servers",
                "Application Migration Service (MGN)"
              ],
              [
                "Move or replicate compatible database data",
                "DMS"
              ],
              [
                "Assess/convert supported database schemas",
                "SCT"
              ],
              [
                "New discovery and modernization projects",
                "AWS Transform (current engineering alternative)"
              ]
            ]
          },
          {
            "title": "Read the current scope",
            "headers": [
              "Older material may mention",
              "Current distinction"
            ],
            "rows": [
              [
                "Snow Family",
                "No longer listed in current scope; devices unavailable to new customers"
              ],
              [
                "Migration Hub / Application Discovery",
                "Listed at review; closed to new customers; documented retirement March 31, 2027"
              ],
              [
                "AWS Transform",
                "AWS-recommended modern alternative for new discovery/migration planning"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Discovery",
            "Collect inventory, utilization and application dependencies."
          ],
          [
            "MGN",
            "AWS Application Migration Service."
          ],
          [
            "DMS",
            "AWS Database Migration Service."
          ],
          [
            "SCT",
            "AWS Schema Conversion Tool."
          ],
          [
            "Cutover",
            "Switch production service/data access to the target."
          ],
          [
            "Migration business case",
            "Cost and outcome analysis supporting a move."
          ]
        ],
        "summary": [
          "Select tools by migration stage: assessment, tracking, server replication, data replication or schema conversion.",
          "MGN handles supported server migrations; DMS handles compatible database migrations.",
          "DMS and SCT solve different tasks.",
          "Legacy service names are not always available for new projects; consult current AWS notices.",
          "Migration success requires validation and rollback planning."
        ],
        "walkthrough": {
          "title": "Move an existing API and database",
          "steps": [
            [
              "Discover",
              "Map servers, database, identity, networking and dependencies."
            ],
            [
              "Assess",
              "Choose rehost, replatform or refactor using business constraints."
            ],
            [
              "Replicate",
              "Use suitable server or database migration tools."
            ],
            [
              "Test",
              "Validate target functionality, schema/data correctness and security."
            ],
            [
              "Cut over",
              "Switch traffic using a controlled plan and monitor recovery readiness."
            ]
          ],
          "note": "Confirm current supported services, Region availability and migration paths. Do not order or provision migration products for this exercise."
        }
      }
    },
    {
      "id": "analytics-services",
      "title": "Data analytics, streaming and business intelligence",
      "minutes": 45,
      "objective": "Select analytics tools for querying, data preparation, streaming, big-data processing, search, warehousing and dashboards (3.7).",
      "sections": [
        {
          "heading": "1. Operational data versus analytical data",
          "paragraphs": [
            "An operational database handles application interactions such as updating orders. Analytics examines historical or aggregated information, such as sales trends or request volume. Workloads differ in access pattern, query complexity, latency and storage organization. Do not send every large analytical scan to the primary transactional database.",
            "A data lake stores varied datasets, often in object storage such as S3. A data warehouse organizes analytical data for queries and reporting. A stream represents a sequence of continuously arriving records. These can be combined in one architecture."
          ]
        },
        {
          "heading": "2. Ingest and transform",
          "paragraphs": [
            "Amazon Kinesis includes capabilities for handling streaming data. Kinesis Data Streams supports ingestion and processing of real-time records by consumers. Related delivery capabilities can move streams to destinations. Learn the streaming use case rather than memorizing every product name and throughput limit.",
            "AWS Glue provides managed data integration and ETL (extract, transform, load) capabilities, along with a Data Catalog that stores dataset/table metadata. Glue can prepare data and make it discoverable by query tools; its catalog is not the underlying object storage."
          ]
        },
        {
          "heading": "3. Query and process data",
          "paragraphs": [
            "Amazon Athena offers serverless interactive SQL queries against supported data sources, commonly S3 data. It is useful for on-demand analysis without provisioning a warehouse cluster. Data format, partitioning and scanned volume affect performance and cost.",
            "Amazon EMR provides managed big-data processing capabilities using frameworks such as Apache Spark and Hadoop-related tools. It fits distributed processing and transformation workloads where those frameworks are appropriate. Amazon Redshift provides managed data warehouse capabilities optimized for analytical SQL workloads. Choose according to sustained workload and query needs."
          ]
        },
        {
          "heading": "4. Search and dashboards",
          "paragraphs": [
            "Amazon OpenSearch Service provides managed search and analytics capabilities for supported OpenSearch workloads, such as application search and log analytics. It is not the same as a relational transaction database. Indexing and query patterns determine its suitability.",
            "The current exam guide lists Amazon Quick; current product documentation calls the broader service AWS Quick, with Quick Sight as its business intelligence and data visualization capability. Older resources call it Amazon QuickSight. Recognize the dashboard/reporting purpose, not just the historical name."
          ]
        },
        {
          "heading": "5. Connect the components",
          "paragraphs": [
            "Imagine collecting API events as they occur. Stream them into a supported processing pipeline, store raw records in S3, use Glue to catalog or transform them, query suitable datasets using Athena, and build dashboards using Quick Sight. Evaluate Redshift for sustained warehouse workloads, EMR for framework-based processing and OpenSearch for searchable indexed logs.",
            "Do not assume these services must all be used together. A small team may use S3 and Athena alone for occasional queries. Decide based on access patterns, operational complexity, data freshness and total cost."
          ]
        }
      ],
      "example": "Your platform stores request logs in S3. For occasional queries over archived logs, Athena may be sufficient. For near-real-time processing, evaluate Kinesis; for ongoing analytical SQL at larger scale, evaluate Redshift. Quick Sight can visualize results for stakeholders.",
      "trap": "Athena queries; Glue prepares/catalogs; Redshift warehouses; EMR processes with frameworks. Quick Sight visualizes data rather than serving as the operational database. Kinesis is not a generic relational database.",
      "interview": "Design an event analytics pipeline for a high-traffic API. Discuss schema, late/duplicate events, batch versus stream processing, partitioning, data retention and cost.",
      "recall": [
        [
          "Which service runs serverless SQL queries over S3 data?",
          "Amazon Athena."
        ],
        [
          "Glue vs EMR?",
          "Managed integration/ETL/catalog vs framework-based distributed processing."
        ],
        [
          "Which service focuses on dashboards/BI?",
          "Quick Sight within AWS Quick, formerly QuickSight."
        ]
      ],
      "quiz": [
        {
          "stem": "A team wants occasional SQL analysis directly over supported datasets stored in S3 without provisioning query servers. Which service?",
          "options": [
            "Amazon Athena",
            "Amazon RDS",
            "Amazon EBS",
            "AWS CodePipeline"
          ],
          "correct": [
            0
          ],
          "why": "Athena runs serverless SQL queries over supported data sources."
        },
        {
          "stem": "Which service provides data integration, ETL and a data catalog?",
          "options": [
            "Amazon CloudFront",
            "AWS Glue",
            "Amazon Route 53",
            "Amazon Cognito"
          ],
          "correct": [
            1
          ],
          "why": "Glue provides managed data integration and metadata capabilities."
        },
        {
          "stem": "Which service is a managed analytical data warehouse?",
          "options": [
            "Amazon DynamoDB",
            "Amazon SQS",
            "Amazon Redshift",
            "AWS Shield"
          ],
          "correct": [
            2
          ],
          "why": "Redshift is designed for data warehouse workloads."
        },
        {
          "stem": "A data team needs streaming and distributed processing. Which TWO service pairings fit?",
          "options": [
            "Kinesis — streaming data",
            "Amazon ECR — BI dashboards",
            "Amazon Neptune — S3 lifecycle transitions",
            "EMR — distributed data processing frameworks",
            "AWS Artifact — SQL querying of S3"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Kinesis supports streaming and EMR supports distributed processing frameworks."
        },
        {
          "stem": "Which AWS analytics capability is most directly suited to creating interactive BI dashboards?",
          "options": [
            "AWS DMS",
            "Amazon Inspector",
            "AWS WAF",
            "Quick Sight (formerly Amazon QuickSight)"
          ],
          "correct": [
            3
          ],
          "why": "Quick Sight provides BI and interactive data visualization within AWS Quick."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "Athena",
          "url": "https://docs.aws.amazon.com/athena/latest/ug/what-is.html"
        },
        {
          "title": "AWS Glue",
          "url": "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html"
        },
        {
          "title": "Kinesis Data Streams",
          "url": "https://docs.aws.amazon.com/streams/latest/dev/introduction.html"
        },
        {
          "title": "Amazon EMR",
          "url": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html"
        },
        {
          "title": "Redshift",
          "url": "https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html"
        },
        {
          "title": "OpenSearch Service",
          "url": "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html"
        },
        {
          "title": "Quick Sight",
          "url": "https://docs.aws.amazon.com/quick/latest/userguide/quick-bi.html"
        }
      ],
      "reference": {
        "lead": "Analytics is not one operation. A pipeline ingests data, stores it, prepares it, analyzes it and communicates results. Each AWS service targets a different part of that pipeline.",
        "tables": [
          {
            "title": "Analytics selection",
            "headers": [
              "Requirement",
              "Service"
            ],
            "rows": [
              [
                "Query S3 data with SQL without managing query servers",
                "Athena"
              ],
              [
                "Ingest/process real-time records",
                "Kinesis Data Streams"
              ],
              [
                "ETL and metadata catalog",
                "Glue"
              ],
              [
                "Distributed processing with Spark/Hadoop frameworks",
                "EMR"
              ],
              [
                "Analytical data warehouse",
                "Redshift"
              ],
              [
                "Search/index/log analytics",
                "OpenSearch Service"
              ],
              [
                "Business intelligence dashboards and reporting",
                "Quick Sight within AWS Quick (formerly QuickSight)"
              ]
            ]
          },
          {
            "title": "Analytics data shapes",
            "headers": [
              "Pattern",
              "Typical concern"
            ],
            "rows": [
              [
                "Data lake",
                "Flexible raw and curated data storage"
              ],
              [
                "Stream",
                "Continuous record ingestion and processing"
              ],
              [
                "Warehouse",
                "Repeated complex analytical SQL queries"
              ],
              [
                "Search index",
                "Fast search and relevant matches"
              ],
              [
                "Dashboard",
                "Visualize and communicate findings"
              ]
            ]
          }
        ],
        "terms": [
          [
            "ETL",
            "Extract, transform and load data."
          ],
          [
            "Data lake",
            "Storage architecture for raw and curated datasets."
          ],
          [
            "Data warehouse",
            "Analytical database architecture for reporting and aggregation."
          ],
          [
            "Stream",
            "Continuously arriving sequence of records."
          ],
          [
            "Data catalog",
            "Metadata describing datasets and schemas."
          ],
          [
            "BI",
            "Business intelligence: analyze and visualize business information."
          ]
        ],
        "summary": [
          "Kinesis handles streaming; Glue handles integration/ETL and metadata.",
          "Athena runs serverless SQL queries on supported sources such as S3.",
          "EMR supports distributed processing frameworks; Redshift is an analytical warehouse.",
          "OpenSearch targets search/index analytics.",
          "Quick Sight is the visualization/BI capability within AWS Quick, previously QuickSight."
        ],
        "walkthrough": {
          "title": "From API event to dashboard",
          "steps": [
            [
              "Capture",
              "Application emits an event containing permitted operational metadata."
            ],
            [
              "Ingest",
              "A streaming service receives the record."
            ],
            [
              "Prepare",
              "Transform and catalog data, storing appropriate datasets in S3."
            ],
            [
              "Analyze",
              "Query the prepared dataset with a suitable analytics engine."
            ],
            [
              "Visualize",
              "Build a dashboard using Quick Sight or another approved reporting tool."
            ]
          ],
          "note": "Conceptual pipeline; choose the smallest set of services that meets requirements and data protection constraints."
        }
      }
    },
    {
      "id": "ai-ml-services",
      "title": "AI and machine learning service selection",
      "minutes": 40,
      "objective": "Identify the task addressed by major in-scope AI/ML services and distinguish managed model development from task-specific APIs (3.7).",
      "sections": [
        {
          "heading": "1. Start with a task",
          "paragraphs": [
            "Machine learning uses learned patterns to make predictions or generate outputs. Training fits a model to data, evaluation measures behavior against suitable examples, and inference applies a trained model to new input. A service may expose a ready-made capability or provide tools to build and deploy models.",
            "Amazon SageMaker AI provides managed capabilities for developing, training and deploying machine learning models. It addresses the model-building workflow rather than a single narrow operation such as converting speech to text. Evaluate training data quality, model behavior, security and cost."
          ]
        },
        {
          "heading": "2. Language and speech",
          "paragraphs": [
            "Amazon Transcribe converts speech to text. Amazon Polly synthesizes speech from text. Amazon Translate translates text between supported languages. Amazon Comprehend provides natural language processing features for supported tasks, such as identifying entities or sentiment in text. Recognize the direction of data transformation.",
            "Amazon Lex supports conversational interfaces that use speech or text and interpret intents/slots. A customer service chatbot may use Lex to interpret an order-status request; it is not a document scanner."
          ]
        },
        {
          "heading": "3. Images and documents",
          "paragraphs": [
            "Amazon Rekognition provides image and video analysis capabilities, such as detecting objects or labels under supported APIs. Amazon Textract extracts text and structured information from documents, including supported forms and tables. Generic image understanding and document extraction are related but distinct tasks.",
            "Accuracy is not guaranteed. Sensitive or consequential uses require evaluation, human oversight where appropriate, consent and compliance with applicable requirements. The certification emphasizes identifying service capabilities rather than designing or training models."
          ]
        },
        {
          "heading": "4. Assistance and current names",
          "paragraphs": [
            "Amazon Q is the service family listed in the current exam guide for AI-powered assistance. Recognize developer and business-assistance capabilities where offered; exact branding/features and availability evolve. AWS Quick integrates business analytics and AI-assisted workflows; its Quick Sight capability addresses visualization.",
            "Some older study guides emphasize Amazon Kendra for enterprise search; it is absent from the current in-scope list checked December 2026. Learn current priorities first. Broader generative AI and services beyond the current list are engineering extensions rather than assumed CLF-C02 requirements.",
            "Older CLF-C02 material may refer to Amazon Kendra, a managed enterprise search service that helps users discover information across supported document sources. Its search purpose differs from Lex's conversational intents and Textract's document extraction. Kendra is not listed in the current English in-scope snapshot; know its historical role when reading older material."
          ]
        },
        {
          "heading": "5. Choose by input and output",
          "paragraphs": [
            "For audio-to-text choose Transcribe; text-to-audio choose Polly; language conversion choose Translate; sentiment/entities choose Comprehend; conversational intents choose Lex; image/video labels choose Rekognition; form/table extraction choose Textract; a custom model workflow choose SageMaker AI. Compare the required transformation before selecting a service.",
            "A production implementation should also consider latency, supported languages and formats, error handling, monitoring, data residency and privacy. Do not interpret a managed AI API as a promise of perfect results."
          ]
        }
      ],
      "example": "A customer support team wants transcripts and language-level insights from recorded calls. Transcribe creates text, Comprehend can analyze supported text features, and authorized reviewers validate results. A separate scanned invoice pipeline uses Textract.",
      "trap": "Polly is not speech recognition. Transcribe is not text-to-speech. Textract is document extraction, not a chatbot. SageMaker AI does not mean every ML task needs custom training.",
      "interview": "Explain how you would evaluate and operate a document-processing or speech-analysis API: validation dataset, error rate, latency, retries, privacy, monitoring and human review where needed.",
      "recall": [
        [
          "Speech to text?",
          "Amazon Transcribe."
        ],
        [
          "Text to speech?",
          "Amazon Polly."
        ],
        [
          "Extract tables from scanned documents?",
          "Amazon Textract."
        ]
      ],
      "quiz": [
        {
          "stem": "A team wants to convert supported audio recordings into written transcripts. Which service?",
          "options": [
            "Amazon Polly",
            "Amazon Translate",
            "Amazon Transcribe",
            "Amazon Lex"
          ],
          "correct": [
            2
          ],
          "why": "Transcribe converts speech to text."
        },
        {
          "stem": "Which service extracts text and structured fields from supported documents?",
          "options": [
            "Amazon Rekognition",
            "Amazon Textract",
            "Amazon Comprehend",
            "Amazon Q"
          ],
          "correct": [
            1
          ],
          "why": "Textract extracts document text, forms and tables."
        },
        {
          "stem": "Which service is designed for building, training and deploying custom ML models?",
          "options": [
            "Amazon SageMaker AI",
            "Amazon Polly",
            "Amazon SNS",
            "AWS Glue Data Catalog"
          ],
          "correct": [
            0
          ],
          "why": "SageMaker AI supports machine learning model development workflows."
        },
        {
          "stem": "Which TWO service pairings are correct?",
          "options": [
            "Polly — synthesize speech from text",
            "Translate — train arbitrary custom models",
            "Rekognition — cost estimation",
            "Comprehend — supported NLP insights",
            "Lex — encrypt block storage"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Polly provides text-to-speech and Comprehend analyzes text."
        },
        {
          "stem": "A team needs a conversational interface that interprets customer intents from text or speech. Which service?",
          "options": [
            "Amazon Textract",
            "Amazon Redshift",
            "Amazon EFS",
            "Amazon Lex"
          ],
          "correct": [
            3
          ],
          "why": "Lex supports conversational interfaces."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "SageMaker AI",
          "url": "https://aws.amazon.com/sagemaker/ai/"
        },
        {
          "title": "Amazon Transcribe",
          "url": "https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html"
        },
        {
          "title": "Polly",
          "url": "https://docs.aws.amazon.com/polly/latest/dg/what-is.html"
        },
        {
          "title": "Comprehend",
          "url": "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html"
        },
        {
          "title": "Textract",
          "url": "https://docs.aws.amazon.com/textract/latest/dg/what-is.html"
        },
        {
          "title": "Rekognition",
          "url": "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html"
        },
        {
          "title": "Amazon Lex",
          "url": "https://aws.amazon.com/lex/"
        },
        {
          "title": "Amazon Q",
          "url": "https://aws.amazon.com/q/"
        },
        {
          "title": "Amazon Kendra overview",
          "url": "https://docs.aws.amazon.com/kendra/latest/dg/what-is-kendra.html"
        }
      ],
      "reference": {
        "lead": "AI services are easiest to remember by their input and output. Is the input text, speech, a document, an image or a dataset used to train a model?",
        "tables": [
          {
            "title": "AI/ML task map",
            "headers": [
              "Input → outcome",
              "Service"
            ],
            "rows": [
              [
                "Training data → custom model development/training/inference",
                "SageMaker AI"
              ],
              [
                "Speech → text",
                "Transcribe"
              ],
              [
                "Text → synthesized speech",
                "Polly"
              ],
              [
                "Text → another language",
                "Translate"
              ],
              [
                "Text → entities/sentiment and supported NLP insights",
                "Comprehend"
              ],
              [
                "Speech/text → conversational intents",
                "Lex"
              ],
              [
                "Images/video → supported analysis",
                "Rekognition"
              ],
              [
                "Document → extracted text/forms/tables",
                "Textract"
              ],
              [
                "AI-powered assistance in supported contexts",
                "Amazon Q"
              ]
            ]
          },
          {
            "title": "Managed AI distinctions",
            "headers": [
              "Requirement",
              "Decision"
            ],
            "rows": [
              [
                "Use a task-specific API",
                "Evaluate the dedicated service first"
              ],
              [
                "Build/train/deploy a custom model",
                "Evaluate SageMaker AI"
              ],
              [
                "Search older exam materials",
                "Cross-check current in-scope list"
              ],
              [
                "Production correctness",
                "Evaluate outputs and monitor limitations"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Training",
            "Fit model parameters using data."
          ],
          [
            "Inference",
            "Apply a trained model to new input."
          ],
          [
            "NLP",
            "Natural language processing."
          ],
          [
            "Intent",
            "Meaning or goal expressed in a conversational request."
          ],
          [
            "OCR",
            "Optical character recognition, often part of document text extraction."
          ]
        ],
        "summary": [
          "Transcribe and Polly transform speech/text in opposite directions.",
          "Translate changes language; Comprehend extracts language insights; Lex supports conversational interfaces.",
          "Rekognition analyzes images/video; Textract extracts document text and structure.",
          "SageMaker AI supports custom model development and deployment.",
          "Prioritize the current exam list and verify changing service names."
        ],
        "walkthrough": {
          "title": "Process a customer support recording",
          "steps": [
            [
              "Audio",
              "Receive an authorized support recording."
            ],
            [
              "Transcribe",
              "Convert speech to text."
            ],
            [
              "Analyze",
              "Apply appropriate NLP analysis to the resulting text."
            ],
            [
              "Review",
              "Validate results, handle uncertain cases and apply retention/privacy controls."
            ],
            [
              "Communicate",
              "Use approved reporting or application workflows to present insights."
            ]
          ],
          "note": "Only process data with appropriate permission. Automated analysis may be inaccurate and should not be the sole basis for consequential decisions."
        }
      }
    },
    {
      "id": "business-enduser-services",
      "title": "Business, frontend, end-user computing and IoT",
      "minutes": 35,
      "objective": "Recognize services for contact centers, email, frontend hosting, managed desktops, application streaming, secure browsing and IoT device communication (3.8).",
      "sections": [
        {
          "heading": "1. Business applications",
          "paragraphs": [
            "Amazon Connect provides cloud contact-center capabilities. Organizations can use supported channels, routing and contact workflows to handle customer interactions. It is a contact-center service, not a VPC networking connection or a general-purpose email server.",
            "Amazon Simple Email Service (SES) provides managed email sending and supported receiving capabilities. It fits transactional emails, notifications or approved email workflows. Sending requires identity verification and compliance with service policies; it is distinct from SNS topic-based application messaging."
          ]
        },
        {
          "heading": "2. End-user computing",
          "paragraphs": [
            "Amazon WorkSpaces provides managed virtual desktop capabilities so users can access supported desktop environments remotely. Amazon WorkSpaces Applications (formerly Amazon AppStream 2.0, still listed under AppStream in the exam guide) streams applications to end-user devices. Choose full desktop access versus streaming specific applications.",
            "Amazon WorkSpaces Secure Browser provides managed browser-based access for supported workloads with isolation and policy controls. It targets controlled access to websites and web applications rather than a full persistent virtual desktop. Exact availability and product names evolve."
          ]
        },
        {
          "heading": "3. Frontend deployment",
          "paragraphs": [
            "AWS Amplify provides tools and managed capabilities for building and hosting supported frontend web applications, including deployment from source workflows and backend integrations. It can simplify getting a frontend online, while you still own app code, authentication design and configuration.",
            "AWS AppSync is a managed API service associated with GraphQL and real-time application data capabilities in older course material; it is absent from the current in-scope list checked December 2026. Treat it as optional context, not a priority over Amplify and API Gateway for the current exam.",
            "For context, AppSync can expose managed GraphQL APIs and real-time application data capabilities, while Amplify supports frontend application development/deployment and API Gateway manages supported APIs. Older exam resources may emphasize AppSync; prioritize the current guide and understand why these products are not identical."
          ]
        },
        {
          "heading": "4. Connect physical devices",
          "paragraphs": [
            "AWS IoT Core provides managed connectivity for supported IoT devices and messaging, including MQTT use cases. Devices can authenticate and publish telemetry or receive appropriate messages under configured policies. IoT Core is not the database that automatically stores all device data forever; routing and storage must be configured.",
            "Device identity, secure credential provisioning, network reliability, message format and lifecycle management matter. A sensor may send temperature readings to IoT Core, rules can route relevant events, and downstream services can store or analyze the data."
          ]
        },
        {
          "heading": "5. Separate application requirements",
          "paragraphs": [
            "For contact-center operations consider Connect; for transactional email SES; for virtual desktops WorkSpaces; for app streaming WorkSpaces Applications/AppStream; for managed secure web access WorkSpaces Secure Browser; for frontend build/hosting Amplify; for device messaging IoT Core. Choose the specific capability rather than the broad label 'cloud application'."
          ]
        }
      ],
      "example": "A support organization needs remote applications, a contact-center platform and transactional emails. It evaluates WorkSpaces Applications for app streaming, Connect for contact workflows and SES for email. Its web portal is hosted through an appropriate frontend deployment service.",
      "trap": "Amazon Connect is not Direct Connect. SES is not a queue. WorkSpaces is not an EC2 instance family. IoT Core is not an automatically persistent analytics database.",
      "interview": "Describe the architecture for a connected-device monitoring system: device authentication, message ingestion, durable storage, real-time processing, access control and a frontend dashboard.",
      "recall": [
        [
          "Contact center?",
          "Amazon Connect."
        ],
        [
          "Transactional email?",
          "Amazon SES."
        ],
        [
          "Device connectivity and messaging?",
          "AWS IoT Core."
        ]
      ],
      "quiz": [
        {
          "stem": "A company wants a managed cloud contact center for handling customer interactions. Which service?",
          "options": [
            "AWS Direct Connect",
            "Amazon Connect",
            "Amazon SNS",
            "Amazon WorkSpaces"
          ],
          "correct": [
            1
          ],
          "why": "Connect provides contact-center capabilities."
        },
        {
          "stem": "An application needs to send transactional order-confirmation emails. Which service?",
          "options": [
            "Amazon SQS",
            "Amazon CloudFront",
            "Amazon SES",
            "AWS Artifact"
          ],
          "correct": [
            2
          ],
          "why": "SES provides email sending capabilities."
        },
        {
          "stem": "A company wants to stream supported applications to employee devices without delivering a full desktop. Which service?",
          "options": [
            "Amazon WorkSpaces Applications (AppStream 2.0)",
            "AWS IoT Core",
            "Amazon EC2 Auto Scaling",
            "Amazon RDS"
          ],
          "correct": [
            0
          ],
          "why": "WorkSpaces Applications provides managed application streaming."
        },
        {
          "stem": "Which service provides managed connectivity for supported IoT devices and messages?",
          "options": [
            "AWS KMS",
            "AWS Amplify",
            "Amazon ECR",
            "AWS IoT Core"
          ],
          "correct": [
            3
          ],
          "why": "IoT Core supports device connectivity and messaging."
        },
        {
          "stem": "A university needs frontend hosting and managed virtual desktops. Which TWO service pairings fit?",
          "options": [
            "AWS Amplify — frontend deployment/hosting",
            "Amazon SES — block storage",
            "Amazon WorkSpaces — managed virtual desktops",
            "AWS Artifact — device messaging",
            "Amazon Connect — dedicated network circuit"
          ],
          "correct": [
            0,
            2
          ],
          "why": "Amplify supports frontend applications; WorkSpaces provides managed virtual desktops."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Current in-scope service list",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "Amazon Connect",
          "url": "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html"
        },
        {
          "title": "Amazon SES",
          "url": "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html"
        },
        {
          "title": "Amazon WorkSpaces",
          "url": "https://aws.amazon.com/workspaces/"
        },
        {
          "title": "WorkSpaces Applications",
          "url": "https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html"
        },
        {
          "title": "Amplify",
          "url": "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html"
        },
        {
          "title": "AWS IoT Core",
          "url": "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html"
        },
        {
          "title": "AWS AppSync documentation",
          "url": "https://docs.aws.amazon.com/appsync/latest/devguide/what-is-appsync.html"
        }
      ],
      "reference": {
        "lead": "The exam tests breadth as well as infrastructure. Identify what business problem a specialized service solves and avoid confusing similarly named products.",
        "tables": [
          {
            "title": "Specialized service map",
            "headers": [
              "Requirement",
              "Service"
            ],
            "rows": [
              [
                "Contact center and customer interactions",
                "Amazon Connect"
              ],
              [
                "Transactional email sending",
                "Amazon SES"
              ],
              [
                "Managed virtual desktops",
                "Amazon WorkSpaces"
              ],
              [
                "Stream applications to end-user devices",
                "WorkSpaces Applications / AppStream 2.0"
              ],
              [
                "Controlled managed web browsing",
                "WorkSpaces Secure Browser"
              ],
              [
                "Frontend web deployment/hosting",
                "AWS Amplify"
              ],
              [
                "Connect IoT devices and route telemetry",
                "AWS IoT Core"
              ]
            ]
          },
          {
            "title": "Common differences",
            "headers": [
              "Service A",
              "Service B",
              "Distinction"
            ],
            "rows": [
              [
                "SES",
                "SNS",
                "Email service vs application publish/subscribe"
              ],
              [
                "WorkSpaces",
                "WorkSpaces Applications",
                "Virtual desktop vs application streaming"
              ],
              [
                "Amplify",
                "API Gateway",
                "Frontend deployment vs API management"
              ],
              [
                "IoT Core",
                "Database",
                "Device messaging/connectivity vs durable data storage"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Contact center",
            "System for managing customer interactions."
          ],
          [
            "Virtual desktop",
            "Remote desktop environment hosted by a provider."
          ],
          [
            "Application streaming",
            "Deliver interactive remote applications to a client device."
          ],
          [
            "Transactional email",
            "Application-triggered email such as an order confirmation."
          ],
          [
            "IoT",
            "Internet of Things: connected physical devices."
          ],
          [
            "MQTT",
            "Lightweight messaging protocol commonly used by IoT devices."
          ]
        ],
        "summary": [
          "Connect is a cloud contact center; SES handles email.",
          "WorkSpaces provides virtual desktops; WorkSpaces Applications/AppStream streams apps; Secure Browser addresses controlled web access.",
          "Amplify supports frontend deployment and hosting.",
          "IoT Core handles supported device connectivity and messages.",
          "Older AppSync references are background; consult the current service list."
        ],
        "walkthrough": {
          "title": "Collect building sensor readings",
          "steps": [
            [
              "Device",
              "Sensor generates a temperature reading."
            ],
            [
              "Authenticate",
              "Device uses approved identity and secure connection configuration."
            ],
            [
              "Publish",
              "Send a message through supported IoT Core connectivity."
            ],
            [
              "Route",
              "Configured rules route the event to suitable processing/storage."
            ],
            [
              "Use",
              "Analytics or a frontend displays authorized readings."
            ]
          ],
          "note": "This is a logical example; device connectivity, permissions, processing and data storage require separate configuration."
        }
      }
    }
  ],
  "checkpoint": [
    {
      "stem": "A developer wants a declarative way to recreate an AWS environment consistently. Which service?",
      "options": [
        "CloudTrail",
        "CloudFormation",
        "CloudWatch",
        "AWS Health"
      ],
      "correct": [
        1
      ],
      "why": "CloudFormation provisions infrastructure from templates."
    },
    {
      "stem": "A team wants to correlate spans for a request across several microservices. Which service?",
      "options": [
        "AWS Config",
        "AWS Artifact",
        "AWS X-Ray",
        "AWS Organizations"
      ],
      "correct": [
        2
      ],
      "why": "X-Ray supports distributed tracing."
    },
    {
      "stem": "Which TWO services match fleet operations and broad best-practice recommendations respectively?",
      "options": [
        "AWS Systems Manager",
        "Amazon Polly",
        "Amazon Textract",
        "AWS Trusted Advisor",
        "Amazon ECR"
      ],
      "correct": [
        0,
        3
      ],
      "why": "Systems Manager supports fleet operations; Trusted Advisor offers best-practice checks."
    },
    {
      "stem": "A producer sends a notification to multiple independent subscriptions. Which service?",
      "options": [
        "Amazon SNS",
        "Amazon EBS",
        "AWS Glue",
        "Amazon RDS"
      ],
      "correct": [
        0
      ],
      "why": "SNS distributes messages to subscribed destinations."
    },
    {
      "stem": "A workflow must wait, branch, retry tasks and track state across steps. Which service?",
      "options": [
        "Amazon Route 53",
        "Amazon Inspector",
        "Amazon S3",
        "AWS Step Functions"
      ],
      "correct": [
        3
      ],
      "why": "Step Functions coordinates state-machine workflows."
    },
    {
      "stem": "A company needs to move compatible data from a source database to a target database with ongoing replication. Which service?",
      "options": [
        "AWS CodePipeline",
        "AWS DMS",
        "Amazon Kinesis Data Streams",
        "AWS WAF"
      ],
      "correct": [
        1
      ],
      "why": "DMS supports compatible database migration and replication."
    },
    {
      "stem": "Which AWS service offers SQL queries over S3 datasets without provisioning query servers?",
      "options": [
        "Amazon EMR",
        "Amazon Neptune",
        "Amazon Athena",
        "AWS Config"
      ],
      "correct": [
        2
      ],
      "why": "Athena provides serverless SQL query capabilities."
    },
    {
      "stem": "A business wants interactive data visualizations and dashboards. Which capability?",
      "options": [
        "Amazon SQS",
        "AWS License Manager",
        "AWS CloudTrail",
        "Quick Sight"
      ],
      "correct": [
        3
      ],
      "why": "Quick Sight is the BI/data visualization capability."
    },
    {
      "stem": "Which TWO services convert written text to speech and speech to text respectively?",
      "options": [
        "Amazon Polly",
        "Amazon Lex",
        "Amazon Transcribe",
        "Amazon Rekognition",
        "Amazon Redshift"
      ],
      "correct": [
        0,
        2
      ],
      "why": "Polly synthesizes speech; Transcribe produces text from speech."
    },
    {
      "stem": "An organization wants a cloud contact-center platform. Which service?",
      "options": [
        "AWS Direct Connect",
        "AWS Site-to-Site VPN",
        "Amazon Connect",
        "Amazon EFS"
      ],
      "correct": [
        2
      ],
      "why": "Connect handles contact-center operations."
    }
  ]
};
