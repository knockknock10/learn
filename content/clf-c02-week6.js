/* Original Week 6 lessons and independent mock bank. Reviewed against AWS CLF-C02 guide 2026-12-14. */
CLF_CURRICULUM.weeks[5] = {
  "id": "week-6",
  "title": "Exam preparation",
  "summary": "Exam reasoning, cross-domain architecture, revision strategy and two original timed 65-question mocks.",
  "topics": [
    {
      "id": "exam-reasoning",
      "title": "Exam format and scenario reasoning",
      "minutes": 30,
      "objective": "Understand the current CLF-C02 format, distinguish raw practice marks from scaled scores, and apply a repeatable reasoning method.",
      "sections": [
        {
          "heading": "1. Understand what AWS is assessing",
          "paragraphs": [
            "The AWS Certified Cloud Practitioner exam tests foundational knowledge of cloud concepts, security and compliance, technology and services, and billing/pricing/support. It is independent of a specific technical job role. Coding, designing full cloud architectures, implementing systems and troubleshooting are outside the stated target-candidate tasks. Those remain important engineering skills, which is why this course separates engineering extensions from exam preparation.",
            "AWS publishes 65 questions in 90 minutes, consisting of multiple-choice and multiple-response questions. The guide states that 50 questions affect the score and 15 do not; candidates cannot identify the unscored questions. Domain weightings describe scored content: Cloud Concepts 24%, Security and Compliance 30%, Technology and Services 34%, Billing/Pricing/Support 12%."
          ]
        },
        {
          "heading": "2. Understand scores honestly",
          "paragraphs": [
            "The official passing score is 700 on a scaled 100–1,000 range. It does not mean that exactly 70% of questions must be correct. AWS uses scaling to account for variation in exam forms. The compensatory scoring model requires an overall passing result rather than an independent pass in every domain.",
            "This site's percentages are raw practice scores, not a simulation of AWS's proprietary scaled score. Use the 80% topic threshold as a learning milestone, not a promise of exam success. Aim for consistently strong performance on genuinely unseen, mixed practice rather than memorizing the current bank."
          ]
        },
        {
          "heading": "3. Read the requirement first",
          "paragraphs": [
            "Read the final question to identify the requested outcome. Is the question asking for the cheapest appropriate option, minimal operational overhead, a compliance report, a private connection, a specific data format or a security responsibility? Then read the scenario for constraints. The words 'dedicated', 'temporary', 'SQL', 'event-driven', 'at rest' and 'who changed' often express a decisive distinction.",
            "Eliminate services that do not provide the requested capability. Compare the remaining choices against the exact constraints. A technically possible solution may be a poor answer when another option is directly designed for the stated need. Do not invent unstated requirements, such as assuming every application needs multiple Regions."
          ]
        },
        {
          "heading": "4. Handle multiple-response questions carefully",
          "paragraphs": [
            "A single-choice question has one correct response and three distractors. A multiple-response question requires two or more correct responses from at least five options. Read the stated selection count and evaluate each option independently against the scenario; avoid assuming two services are interchangeable because both belong to the same category.",
            "AWS states unanswered questions are scored incorrectly and guessing has no penalty. Practice completing every question. If uncertain, flag it, move to another question, and return if time remains. In this site's quizzes, multiple-response scoring requires the exact set of correct choices; this is a transparent practice convention."
          ]
        },
        {
          "heading": "5. Use the clock as a tool",
          "paragraphs": [
            "Ninety minutes across 65 questions gives about 83 seconds per question on average. A reasonable practice strategy is approximately 65 minutes for the first pass and 25 minutes for flagged or uncertain questions. Adjust this to your own reading speed. Do not spend several minutes trying to rescue one question early in the exam.",
            "Each mock counts all 65 questions toward a raw practice score and uses an approximately domain-weighted distribution. The official exam includes unscored questions and reports a scaled score."
          ]
        }
      ],
      "example": "Question: a new service needs a forecasted cost estimate before any resources are created. Identify the timing of the question: before deployment. Pricing Calculator models planned usage, whereas Cost Explorer analyzes recorded usage and Budgets monitors thresholds.",
      "trap": "Do not assume every question is asking for a full architecture. Do not treat 700 scaled as exactly 70% raw. Do not use leaked question dumps. Read the requested outcome and distinguish relevant constraints from incidental details.",
      "interview": "Practice explaining a decision aloud in the format: requirement, options, trade-off, choice, validation. This prepares you for engineering interviews in a way that a certificate alone cannot.",
      "recall": [
        [
          "How many CLF-C02 questions are scored?",
          "50 of 65; the 15 unscored questions are not identified."
        ],
        [
          "Does 700 scaled imply 70% raw?",
          "No. AWS scales results across exam forms."
        ],
        [
          "What should you do when unsure and running out of time?",
          "Select the most defensible answer, flag if useful and move on; unanswered questions are incorrect."
        ]
      ],
      "quiz": [
        {
          "stem": "Which statement correctly describes the official CLF-C02 scoring format?",
          "options": [
            "All 65 questions are scored equally",
            "The passing scaled score guarantees a 70% raw cutoff",
            "50 questions are scored and 15 are unscored",
            "Each content domain must be passed independently"
          ],
          "correct": [
            2
          ],
          "why": "AWS states 50 questions affect the score and 15 are unscored; scoring is scaled and compensatory."
        },
        {
          "stem": "A candidate finishes a local practice test with 88% raw accuracy. What can they conclude?",
          "options": [
            "They performed at 88% on that question set",
            "Their official AWS scaled score will be exactly 880",
            "They have a guaranteed exam pass",
            "They may ignore all remaining weak topics"
          ],
          "correct": [
            0
          ],
          "why": "A raw practice score describes performance on that assessment only."
        },
        {
          "stem": "A scenario asks which service audits who modified an AWS resource. What should a candidate identify first?",
          "options": [
            "The most expensive service",
            "The primary requirement: AWS API audit activity",
            "The largest exam domain",
            "Whether the service has a web dashboard"
          ],
          "correct": [
            1
          ],
          "why": "Start with the required capability, which is API audit activity."
        },
        {
          "stem": "Which TWO strategies are appropriate for a timed practice assessment?",
          "options": [
            "Flag uncertain questions and revisit them",
            "Ignore all multiple-response instructions",
            "Leave difficult questions unanswered deliberately",
            "Allocate time for a final review",
            "Assume a repeated question proves transferable mastery"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Time allocation and revisiting uncertainty help complete the assessment."
        },
        {
          "stem": "Which job task is explicitly outside the target scope of this foundational exam?",
          "options": [
            "Recognizing AWS shared responsibility",
            "Identifying core storage services",
            "Understanding cost management",
            "Implementing and troubleshooting a full cloud architecture"
          ],
          "correct": [
            3
          ],
          "why": "Implementation and troubleshooting are outside the stated CLF-C02 target tasks."
        }
      ],
      "sources": [
        {
          "title": "Official AWS CLF-C02 exam guide",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/"
        },
        {
          "title": "Current in-scope services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "AWS certification exam overview",
          "url": "https://aws.amazon.com/certification/certified-cloud-practitioner/"
        }
      ],
      "reference": {
        "lead": "The exam rewards recognizing the underlying requirement, not memorizing a list of service names. Train yourself to identify the decisive evidence in a scenario.",
        "tables": [
          {
            "title": "Exam facts",
            "headers": [
              "Property",
              "Current official format"
            ],
            "rows": [
              [
                "Exam code",
                "CLF-C02"
              ],
              [
                "Duration",
                "90 minutes"
              ],
              [
                "Total questions",
                "65"
              ],
              [
                "Scored questions",
                "50"
              ],
              [
                "Unscored questions",
                "15; not identified"
              ],
              [
                "Official passing scaled score",
                "700 / 1,000 scale (range starts at 100)"
              ],
              [
                "Question formats",
                "Single choice and multiple response"
              ]
            ]
          },
          {
            "title": "Domain weights and study focus",
            "headers": [
              "Domain",
              "Weight",
              "Main skill"
            ],
            "rows": [
              [
                "Cloud Concepts",
                "24%",
                "Value, design principles, migration and economics"
              ],
              [
                "Security and Compliance",
                "30%",
                "Responsibilities, IAM, protection, audit and governance"
              ],
              [
                "Cloud Technology and Services",
                "34%",
                "Recognize core and specialized services and select by scenario"
              ],
              [
                "Billing, Pricing and Support",
                "12%",
                "Purchase options, cost tools and technical resources"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Scaled score",
            "Transformed exam score accounting for form difficulty; not the same as raw percentage."
          ],
          [
            "Distractor",
            "Plausible incorrect option that tests a misconception."
          ],
          [
            "Compensatory scoring",
            "Overall pass requirement rather than a separate pass in each domain."
          ],
          [
            "Multiple response",
            "Question requiring more than one correct option."
          ]
        ],
        "summary": [
          "CLF-C02 measures cloud literacy, not production engineering implementation.",
          "The exam has 65 questions in 90 minutes; 50 are scored and 15 are not.",
          "700 is a scaled score, not a guaranteed raw percentage threshold.",
          "Select based on the required capability and constraints.",
          "Answer every question, flag uncertain items and revisit them."
        ],
        "walkthrough": {
          "title": "Work through a scenario systematically",
          "steps": [
            [
              "Requirement",
              "A team needs evidence of who changed a security group."
            ],
            [
              "Constraints",
              "It asks for API activity and identity context, not performance metrics."
            ],
            [
              "Eliminate",
              "CloudWatch primarily addresses operational telemetry; Config primarily addresses configuration history."
            ],
            [
              "Decide",
              "CloudTrail provides the relevant supported AWS API audit events."
            ],
            [
              "Explain",
              "State why the correct service matches and why each alternative misses the requirement."
            ]
          ],
          "note": "Use the reasoning pattern even when you know the service name immediately."
        }
      }
    },
    {
      "id": "integrated-service-selection",
      "title": "Cross-domain service selection and architecture reasoning",
      "minutes": 40,
      "objective": "Integrate fundamental concepts and select the appropriate service or control from plausible alternatives across all four domains.",
      "sections": [
        {
          "heading": "1. Work backward from the user",
          "paragraphs": [
            "Imagine a repository analytics service. Users sign in to an application, request repository analysis and later download a report. The system must process requests, maintain job status, persist reports and restrict access. Start by identifying functional needs and nonfunctional requirements: latency, availability, privacy, cost and operational effort.",
            "A possible AWS design uses Route 53 for DNS, CloudFront for eligible content delivery, API Gateway with Lambda for bounded API work or ELB with ECS/EC2 for a continuously running service, SQS for buffered report jobs, a suitable database for state and S3 for exported reports. This is illustrative, not the only correct architecture."
          ]
        },
        {
          "heading": "2. Choose compute and data by access pattern",
          "paragraphs": [
            "If analysis tasks are short and event-driven, Lambda can fit; if they are long-running containers or need a specific runtime environment, ECS/EKS with suitable capacity or EC2 may fit better. ECR stores images and Fargate supplies supported container capacity. Choose the service from workload constraints rather than the assumption that all serverless options are equivalent.",
            "Job state that uses simple key-based access may suit DynamoDB; complex relational queries and constraints may suit RDS. S3 stores generated report objects. A shared POSIX filesystem might require EFS instead. A cache such as ElastiCache can reduce repeated reads but needs a consistency strategy."
          ]
        },
        {
          "heading": "3. Layer security and operations",
          "paragraphs": [
            "Users authenticate through appropriate application identity services; the backend uses narrowly scoped IAM roles for AWS API access. Network controls manage reachability. TLS protects network connections; storage encryption and key policies protect stored information. GuardDuty detects supported threats, Inspector evaluates vulnerabilities, and WAF filters appropriate HTTP traffic.",
            "CloudWatch monitors operational metrics and logs; CloudTrail provides AWS activity evidence; Config evaluates recorded configurations. Use backups and tested recovery to match RTO/RPO, and multi-AZ design when appropriate. Provider-managed services do not remove customer ownership of application behavior and data."
          ]
        },
        {
          "heading": "4. Recognize message patterns and failure boundaries",
          "paragraphs": [
            "A queue can isolate the API's response time from long report processing. Workers may retry work after failures, so processing must handle duplicates safely. SNS supports fan-out, EventBridge routes events, and Step Functions coordinates workflows. For a multi-step report generation process, select the tool that matches the required coordination.",
            "If an AZ fails, availability depends on redundant capacity, routing, state and the application's failure behavior. A CDN may reduce origin traffic but does not create database failover. If an application is slow, tracing and metrics help identify bottlenecks rather than assuming that more compute will fix it."
          ]
        },
        {
          "heading": "5. Control the cost and validate the decision",
          "paragraphs": [
            "Estimate cost using the Pricing Calculator, analyze actual usage with Cost Explorer, and set appropriate budget notifications. Tag eligible resources and activate cost allocation tags for attribution. Select storage classes according to access requirements. Consider commitments only after measuring a stable usage baseline, and Spot only for workloads that tolerate interruption.",
            "A good decision states the problem solved, why alternatives are less suitable, what remains the customer's responsibility, what failure or cost remains possible, and how to verify success. This is the bridge from certification knowledge to engineering judgment."
          ]
        }
      ],
      "example": "A report job may take 20 minutes. Instead of blocking the user's HTTP request, return a job ID, queue the work and use a suitable long-running worker. Store reports in S3 and status in an appropriate database. This meets asynchronous processing requirements without making the API wait for all work.",
      "trap": "Do not choose Lambda simply because it is serverless when execution constraints do not fit. Do not use S3 as an arbitrary relational database. Do not assume a queue removes duplicate-processing risk.",
      "interview": "Whiteboard the report-generation architecture. Explain why work is asynchronous, how to avoid duplicate side effects, how authorization is enforced, how recovery works and which costs scale with traffic.",
      "recall": [
        [
          "Why queue long-running work?",
          "Decouple request latency from worker processing and buffer demand."
        ],
        [
          "What is the difference between IAM and network security groups?",
          "AWS API authorization vs network reachability controls."
        ],
        [
          "Why does CloudFront not replace a database failover strategy?",
          "It delivers/caches content; it does not guarantee durable database availability."
        ]
      ],
      "quiz": [
        {
          "stem": "An API must acknowledge a long-running job immediately and let workers process jobs independently. Which capability directly supports buffering?",
          "options": [
            "Amazon SQS",
            "AWS Artifact",
            "AWS KMS",
            "Amazon Route 53"
          ],
          "correct": [
            0
          ],
          "why": "SQS buffers messages between the producer and workers."
        },
        {
          "stem": "A service needs to store relational user/project memberships with SQL joins. Which option most directly fits?",
          "options": [
            "Amazon CloudFront",
            "Amazon RDS",
            "Amazon S3 Glacier",
            "AWS SNS"
          ],
          "correct": [
            1
          ],
          "why": "RDS supports relational engines and SQL access patterns."
        },
        {
          "stem": "Which TWO services directly address edge content delivery and storing generated report objects?",
          "options": [
            "Amazon CloudFront",
            "Amazon Inspector",
            "Amazon S3",
            "Amazon Lex",
            "AWS Organizations"
          ],
          "correct": [
            0,
            2
          ],
          "why": "CloudFront delivers eligible content; S3 stores objects."
        },
        {
          "stem": "A security team wants a managed service to discover software vulnerabilities in supported compute workloads. Which choice?",
          "options": [
            "AWS Shield",
            "AWS Artifact",
            "AWS WAF",
            "Amazon Inspector"
          ],
          "correct": [
            3
          ],
          "why": "Inspector addresses vulnerability management."
        },
        {
          "stem": "The platform experiences unexpected spend. Which tool should the team use to analyze recorded cost trends by supported dimensions?",
          "options": [
            "AWS Pricing Calculator",
            "AWS Cost Explorer",
            "AWS CloudFormation",
            "Amazon Cognito"
          ],
          "correct": [
            1
          ],
          "why": "Cost Explorer analyzes recorded usage and cost."
        }
      ],
      "sources": [
        {
          "title": "Official AWS CLF-C02 exam guide",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/"
        },
        {
          "title": "Current in-scope services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        }
      ],
      "reference": {
        "lead": "One workload uses several services because each solves a separate problem. Mastery means understanding where one service ends and another begins.",
        "tables": [
          {
            "title": "One workload, distinct service roles",
            "headers": [
              "Need",
              "Possible choice",
              "Reason"
            ],
            "rows": [
              [
                "Domain name",
                "Route 53",
                "DNS"
              ],
              [
                "Cacheable report delivery",
                "CloudFront",
                "Edge delivery"
              ],
              [
                "Event-driven compute",
                "Lambda",
                "Bounded function execution"
              ],
              [
                "Long-lived container workers",
                "ECS or EKS",
                "Orchestration"
              ],
              [
                "Buffer report requests",
                "SQS",
                "Decoupled worker queue"
              ],
              [
                "Job lookup by key",
                "DynamoDB",
                "Key-value access"
              ],
              [
                "Relational transactions",
                "RDS",
                "Managed SQL engine"
              ],
              [
                "Export objects",
                "S3",
                "Object storage"
              ],
              [
                "Encrypt data/key control",
                "KMS",
                "Cryptographic key management"
              ]
            ]
          },
          {
            "title": "Decisive contrasts",
            "headers": [
              "If the question asks for…",
              "Choose",
              "Not primarily"
            ],
            "rows": [
              [
                "Who made an API call",
                "CloudTrail",
                "CloudWatch"
              ],
              [
                "Resource compliance/configuration history",
                "Config",
                "CloudFormation"
              ],
              [
                "Provider compliance report",
                "Artifact",
                "Inspector"
              ],
              [
                "Threat detection",
                "GuardDuty",
                "WAF"
              ],
              [
                "Malicious HTTP pattern filtering",
                "WAF",
                "GuardDuty"
              ],
              [
                "Historical spend",
                "Cost Explorer",
                "Pricing Calculator"
              ],
              [
                "Planned cost estimate",
                "Pricing Calculator",
                "AWS Budgets"
              ],
              [
                "Cost threshold alert",
                "AWS Budgets",
                "CUR"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Functional requirement",
            "What the system needs to do."
          ],
          [
            "Nonfunctional requirement",
            "Quality or constraint such as latency, security or availability."
          ],
          [
            "Failure domain",
            "Scope of components affected by a shared fault."
          ],
          [
            "Decoupling",
            "Reduce direct timing/implementation dependence between components."
          ],
          [
            "Trade-off",
            "Choose among competing requirements with explicit rationale."
          ]
        ],
        "summary": [
          "Select services according to their precise role, not their category name alone.",
          "Separate request processing, data storage, message delivery, identity and observability.",
          "Combine controls according to failure and security requirements.",
          "Manage cost through estimation, measurement and informed decisions.",
          "Keep architecture reasoning as an engineering extension beyond the foundational exam."
        ],
        "walkthrough": {
          "title": "Trace a queued analysis request",
          "steps": [
            [
              "Request",
              "An authenticated user requests repository analysis."
            ],
            [
              "Accept",
              "API authorizes the request, writes a job record and queues work."
            ],
            [
              "Process",
              "An appropriate worker retrieves the message and performs analysis."
            ],
            [
              "Persist",
              "Save status and generated report to suitable data stores."
            ],
            [
              "Deliver",
              "Return job status and an authorized report download to the user."
            ],
            [
              "Operate",
              "Monitor errors, retries, permissions, recovery and cost."
            ]
          ],
          "note": "Conceptual example, not a deployment template. Real implementations require careful identity, consistency, network and failure design."
        }
      }
    },
    {
      "id": "revision-readiness",
      "title": "Error analysis, revision and exam readiness",
      "minutes": 35,
      "objective": "Build a repeatable remediation and spaced-review process; judge readiness using first-attempt evidence across all domains.",
      "sections": [
        {
          "heading": "1. Classify the mistake",
          "paragraphs": [
            "After an assessment, review each incorrect response. Identify why you chose it: missing knowledge, confusion between similar services, overlooked constraint, multiple-response error or time pressure. Record the underlying concept rather than copying the answer letter.",
            "For example, confusing CloudWatch with CloudTrail is a service-boundary error. Choosing a Spot instance for a critical noninterruptible workload is a requirement/constraint error. Each needs a different remedy."
          ]
        },
        {
          "heading": "2. Repair the mental model",
          "paragraphs": [
            "Return to the relevant full lesson if the concept is missing. Use the quick-reference comparison table if the mistake is a service distinction. Explain the concept without looking: what it does, what it does not do, and one real scenario. Then verify your explanation against official documentation where needed.",
            "Create a short personal note in the Notes section. Example: 'Config records supported resource configurations; CloudTrail audits AWS API activity; CloudFormation creates and manages infrastructure stacks.' The note is more durable than memorizing three unrelated definitions."
          ]
        },
        {
          "heading": "3. Retrieval and spaced repetition",
          "paragraphs": [
            "Active recall means attempting to retrieve knowledge from memory before looking at the explanation. Revisit recall cards and take topic quizzes without reading the answers immediately before. This site schedules review after 1, 3, 7, 14 and 30 days following successful on-time retests; an unsuccessful assessment schedules next-day review. Early successful retests do not artificially advance the interval.",
            "A quiz's best score and last score convey different information. Best score shows previously demonstrated performance; last score shows more recent performance. An early memorized retake can improve the number without proving long-term retention."
          ]
        },
        {
          "heading": "4. Measure evidence across domains",
          "paragraphs": [
            "Track reading separately from quiz performance. Completing lessons is not the same as understanding them. Review raw practice scores by domain and identify areas where you cannot explain your choices. A balanced study plan gives particular attention to security and services because those domains carry substantial exam weight, while still covering concepts and billing.",
            "Use original, unseen mixed questions whenever possible. This site has two distinct 65-question forms with questions separate from the lesson and weekly banks. After reviewing the first form, use the other as fresh practice. Keep track of which questions you have already seen. Additional official practice resources can provide fresh evidence."
          ]
        },
        {
          "heading": "5. Prepare for a reliable exam session",
          "paragraphs": [
            "Before scheduling, confirm the current exam guide, official exam format, account eligibility and exam provider requirements. Use official practice resources such as AWS Skill Builder practice question sets and available practice exams, subject to access. Revisit weak areas instead of relying on a single best score.",
            "A practical study target is 90% or higher on multiple fresh mixed assessments, with the ability to justify why wrong options are wrong. This is a conservative personal benchmark, not an official pass threshold or guarantee. Continue broader engineering projects separately: certification knowledge alone does not establish MAANG-level coding or system-design ability."
          ]
        }
      ],
      "example": "You score well on compute but confuse security and billing services. Rather than rereading every lesson in order, prioritize the specific comparisons and missed concepts, then try new mixed questions. Preserve a small error log and review it at spaced intervals.",
      "trap": "Do not treat a 100% memorized retake as equivalent to fresh assessment performance. Do not compare raw local scores directly to the official scaled result. Avoid unauthorized real exam questions.",
      "interview": "Apply the same feedback loop to coding interviews: identify the pattern you missed, rederive the solution, explain complexity and edge cases, then solve a fresh variation after a delay.",
      "recall": [
        [
          "Why distinguish last and best scores?",
          "Recent performance and previously demonstrated performance are different."
        ],
        [
          "What is stronger evidence of exam readiness?",
          "Consistently strong results on fresh mixed assessments plus explanation of the reasoning."
        ],
        [
          "What is a good response to a service-confusion mistake?",
          "Review a precise comparison and apply it to a new scenario."
        ]
      ],
      "quiz": [
        {
          "stem": "A learner repeatedly scores 100% on the exact same quiz immediately after seeing answers. What is the key limitation?",
          "options": [
            "The score proves long-term retention",
            "Familiarity may inflate performance without transferable understanding",
            "The learner has automatically passed the real exam",
            "Every domain is now mastered"
          ],
          "correct": [
            1
          ],
          "why": "Repeated exposure can improve recall of answers without demonstrating reasoning on new situations."
        },
        {
          "stem": "A learner confuses SQS and SNS. What is the best remediation?",
          "options": [
            "Read only the service names",
            "Take the real exam immediately",
            "Compare queue versus publish/subscribe and solve a new scenario",
            "Memorize the previous answer letter"
          ],
          "correct": [
            2
          ],
          "why": "Repair the underlying communication-pattern distinction."
        },
        {
          "stem": "Which TWO metrics are useful when reviewing preparedness?",
          "options": [
            "Performance on fresh mixed assessments",
            "Number of pages opened regardless of learning",
            "Ability to explain missed concepts",
            "Exact number of times an answer was memorized",
            "The site's color theme"
          ],
          "correct": [
            0,
            2
          ],
          "why": "Fresh assessment performance and explanation quality provide useful evidence."
        },
        {
          "stem": "Why should a learner review weak concepts after a delay?",
          "options": [
            "It tests whether the knowledge can be retrieved without immediate answer familiarity",
            "It changes AWS exam scoring",
            "It automatically guarantees correct answers",
            "It eliminates the need to study other domains"
          ],
          "correct": [
            0
          ],
          "why": "Delayed recall provides better evidence of retention than immediate repetition."
        },
        {
          "stem": "Which statement about a local practice threshold is accurate?",
          "options": [
            "It is AWS's official passing raw percentage",
            "It proves readiness for every software engineering role",
            "It guarantees a certification pass",
            "It is a study benchmark, not an official AWS scaled result"
          ],
          "correct": [
            3
          ],
          "why": "Local thresholds are practice metrics rather than official exam scoring."
        }
      ],
      "sources": [
        {
          "title": "Official AWS CLF-C02 exam guide",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/"
        },
        {
          "title": "Current in-scope services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html"
        },
        {
          "title": "AWS Skill Builder",
          "url": "https://skillbuilder.aws/"
        },
        {
          "title": "AWS official certification page and exam prep resources",
          "url": "https://aws.amazon.com/certification/certified-cloud-practitioner/"
        }
      ],
      "reference": {
        "lead": "The purpose of testing is to reveal what you do not understand yet. A missed question is useful evidence, not a reason to rush into the next chapter.",
        "tables": [
          {
            "title": "Mistake-to-remediation map",
            "headers": [
              "Mistake",
              "What to do"
            ],
            "rows": [
              [
                "Unknown concept",
                "Read the full lesson and explain from zero"
              ],
              [
                "Service confusion",
                "Compare purposes and failure boundaries"
              ],
              [
                "Missed constraint",
                "Underline decisive requirement; create a contrasting scenario"
              ],
              [
                "Multiple-response error",
                "Evaluate options independently and check selection count"
              ],
              [
                "Time pressure",
                "Practice pacing and flagging"
              ],
              [
                "Repeated memorized answer",
                "Find fresh scenario questions"
              ]
            ]
          },
          {
            "title": "Readiness signals",
            "headers": [
              "Useful evidence",
              "Misleading substitute"
            ],
            "rows": [
              [
                "Explain concepts from memory",
                "Lesson marked as read only"
              ],
              [
                "Fresh mixed-assessment accuracy",
                "Repeated best score on a known quiz"
              ],
              [
                "Domain-level weak-topic review",
                "One overall score without error analysis"
              ],
              [
                "Consistent performance after spaced review",
                "Immediate retakes only"
              ],
              [
                "Official exam guide alignment",
                "Old exam dumps or outdated service lists"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Active recall",
            "Retrieve knowledge without first viewing the explanation."
          ],
          [
            "Spaced review",
            "Review knowledge at increasing intervals when retention is demonstrated."
          ],
          [
            "Remediation",
            "Targeted study to address a specific misunderstanding."
          ],
          [
            "First-attempt evidence",
            "Performance before familiarity with the same question set."
          ],
          [
            "Domain accuracy",
            "Raw correct answers divided by attempted assessment items in a content domain."
          ]
        ],
        "summary": [
          "Separate completion, mastery and long-term retention.",
          "Analyze why an answer was wrong and repair the specific misconception.",
          "Use quick references for revision and full lessons for missing mental models.",
          "Fresh mixed performance is stronger readiness evidence than memorized retakes.",
          "Local raw scores cannot guarantee the official AWS exam result."
        ],
        "walkthrough": {
          "title": "Turn a missed question into a study plan",
          "steps": [
            [
              "Identify",
              "You chose Cost Explorer for estimating an architecture that does not exist yet."
            ],
            [
              "Classify",
              "The error is confusing historical analysis with planned estimation."
            ],
            [
              "Repair",
              "Review the Pricing Calculator / Cost Explorer / Budgets comparison."
            ],
            [
              "Recall",
              "Explain which tool answers before-, during- and after-usage cost questions."
            ],
            [
              "Retest",
              "Attempt a new scenario after the scheduled review interval."
            ]
          ],
          "note": "The site's review schedule is a simple study aid, not a scientifically personalized prediction of memory."
        }
      }
    }
  ],
  "checkpoint": [
    {
      "stem": "A simulation repeatedly performs large CPU-bound calculations with modest memory needs. Which EC2 instance category is the most natural starting point?",
      "options": [
        "Memory optimized",
        "Compute optimized",
        "Storage optimized",
        "General purpose burstable necessarily"
      ],
      "correct": [
        1
      ],
      "why": "Compute-optimized instances target CPU-intensive workloads.",
      "domain": 3,
      "topic": "ec2-compute"
    },
    {
      "stem": "A company runs its own database engine on EC2. Which security maintenance task remains its responsibility?",
      "options": [
        "Repair AWS physical host hardware",
        "Patch its installed database software",
        "Secure the physical AWS facility",
        "Maintain the AWS virtualization layer"
      ],
      "correct": [
        1
      ],
      "why": "Customers operate their installed database and guest software on EC2.",
      "domain": 2,
      "topic": "shared-responsibility"
    },
    {
      "stem": "A company spends months ordering hardware before testing a new product. Which AWS cloud advantage most directly improves its ability to experiment quickly?",
      "options": [
        "Economies of scale",
        "Speed and agility",
        "Data durability",
        "License portability"
      ],
      "correct": [
        1
      ],
      "why": "Rapid provisioning reduces the delay between an idea and an experiment.",
      "domain": 1,
      "topic": "cloud-basics"
    },
    {
      "stem": "A company needs a simplified packaged virtual server for a small web project and prefers a straightforward resource bundle. Which AWS service should it evaluate?",
      "options": [
        "Amazon Lightsail",
        "Amazon ECR",
        "AWS Lambda",
        "AWS Direct Connect"
      ],
      "correct": [
        0
      ],
      "why": "Lightsail packages virtual server and related resources for simpler deployments.",
      "domain": 3,
      "topic": "ec2-compute"
    },
    {
      "stem": "Which TWO tasks are customer responsibilities when using a managed cloud storage service?",
      "options": [
        "Manage authorized access to customer objects",
        "Patch AWS storage infrastructure hardware",
        "Operate AWS data-center cooling",
        "Classify stored customer information and choose appropriate protection",
        "Replace AWS provider-managed network switches"
      ],
      "correct": [
        0,
        3
      ],
      "why": "Customers retain responsibility for data classification and access controls.",
      "domain": 2,
      "topic": "shared-responsibility"
    },
    {
      "stem": "A team wants reduced pricing for eligible steady compute usage while retaining flexibility to change EC2 instance families or move some workloads to Lambda. Which option?",
      "options": [
        "EC2 Instance Savings Plans",
        "Compute Savings Plans",
        "Zonal Standard Reserved Instances",
        "Dedicated Hosts"
      ],
      "correct": [
        1
      ],
      "why": "Compute Savings Plans cover eligible EC2, Fargate and Lambda usage with broader flexibility.",
      "domain": 4,
      "topic": "compute-pricing"
    },
    {
      "stem": "A business wants to consume a finished hosted collaboration product rather than operate application runtimes. Which delivery model describes this choice?",
      "options": [
        "IaaS",
        "Hybrid cloud",
        "SaaS",
        "Private cloud"
      ],
      "correct": [
        2
      ],
      "why": "SaaS provides a ready-to-use application; hybrid and private describe deployment environments.",
      "domain": 1,
      "topic": "cloud-basics"
    },
    {
      "stem": "A company already has Kubernetes manifests and wants to use a managed AWS Kubernetes control plane. Which choice?",
      "options": [
        "AWS Fargate alone",
        "Amazon ECS",
        "Amazon EKS",
        "Amazon ECR"
      ],
      "correct": [
        2
      ],
      "why": "EKS provides managed Kubernetes control-plane capabilities.",
      "domain": 3,
      "topic": "containers-serverless"
    },
    {
      "stem": "An application needs temporary AWS credentials with permission to read only its own S3 objects. Which construct should it use?",
      "options": [
        "IAM group password",
        "Root access key",
        "IAM role with scoped permissions",
        "AWS Organizations invoice"
      ],
      "correct": [
        2
      ],
      "why": "Roles supply temporary sessions and can be scoped to required actions/resources.",
      "domain": 2,
      "topic": "iam-policies"
    },
    {
      "stem": "A business selects an AWS Region primarily because regulations restrict where customer records may be stored. Which decision factor is it evaluating?",
      "options": [
        "Data residency and compliance",
        "Instance storage throughput",
        "IAM password policy",
        "Container orchestration"
      ],
      "correct": [
        0
      ],
      "why": "The geographic location of data is a Region-selection requirement.",
      "domain": 1,
      "topic": "global-infrastructure"
    },
    {
      "stem": "Which TWO components are appropriate to store a container image and run supported ECS tasks without operating servers respectively?",
      "options": [
        "Amazon ECR",
        "AWS Lambda",
        "Amazon RDS",
        "AWS Fargate",
        "Amazon VPC"
      ],
      "correct": [
        0,
        3
      ],
      "why": "ECR stores images; Fargate supplies serverless container capacity.",
      "domain": 3,
      "topic": "containers-serverless"
    },
    {
      "stem": "A team requires matching compute capacity in one AZ but does not want an RI-style term discount commitment. Which option should it evaluate for immediate-use capacity?",
      "options": [
        "Regional Reserved Instance",
        "Spot Instances",
        "EC2 On-Demand Capacity Reservation",
        "Compute Savings Plans"
      ],
      "correct": [
        2
      ],
      "why": "Immediate-use Capacity Reservations reserve matching AZ capacity without an RI-style term pricing commitment.",
      "domain": 4,
      "topic": "compute-pricing"
    },
    {
      "stem": "A developer needs to add several IAM users to the same set of reusable permissions. Which IAM identity construct groups them?",
      "options": [
        "IAM group",
        "IAM role trust policy only",
        "Amazon Cognito identity pool necessarily",
        "Resource access manager"
      ],
      "correct": [
        0
      ],
      "why": "IAM groups organize IAM users for shared policies.",
      "domain": 2,
      "topic": "iam-policies"
    },
    {
      "stem": "A retailer wants its website to withstand a local infrastructure failure without creating a second AWS Region. Which design principle fits?",
      "options": [
        "Deploy all components to a single larger instance",
        "Keep all application replicas in one AZ",
        "Use only CDN cache for all state",
        "Distribute appropriate redundant resources across AZs"
      ],
      "correct": [
        3
      ],
      "why": "Multiple AZs provide separate local fault domains within a Region.",
      "domain": 1,
      "topic": "global-infrastructure"
    },
    {
      "stem": "An HTTP service requires routing incoming requests to registered healthy web targets. Which component is designed for this function?",
      "options": [
        "Amazon EC2 Auto Scaling group alone",
        "Amazon EBS",
        "AWS Batch",
        "Application Load Balancer"
      ],
      "correct": [
        3
      ],
      "why": "An ALB distributes HTTP/S requests according to its configuration.",
      "domain": 3,
      "topic": "ec2-compute"
    },
    {
      "stem": "A request is permitted by an identity policy but denied by an applicable organization-level SCP. What happens?",
      "options": [
        "The request is allowed because identity policy wins",
        "The request succeeds if made through CLI",
        "The request succeeds if made through console",
        "The request is denied"
      ],
      "correct": [
        3
      ],
      "why": "Applicable explicit denies take precedence, including organizational guardrails.",
      "domain": 2,
      "topic": "iam-policies"
    },
    {
      "stem": "Which network control operates at the subnet boundary and requires stateless allow/deny rules for traffic?",
      "options": [
        "Security group",
        "Network ACL",
        "IAM identity policy",
        "Internet gateway"
      ],
      "correct": [
        1
      ],
      "why": "NACLs are subnet-level stateless traffic controls.",
      "domain": 3,
      "topic": "vpc-networking"
    },
    {
      "stem": "Which feature restricts the maximum permissions available to applicable AWS Organizations member accounts without granting permissions itself?",
      "options": [
        "Security group",
        "Service control policy",
        "AWS managed IAM policy attached to one user",
        "CloudFront cache policy"
      ],
      "correct": [
        1
      ],
      "why": "SCPs define organizational permission guardrails, not grants.",
      "domain": 2,
      "topic": "iam-policies"
    },
    {
      "stem": "A backend can add workers to handle more requests, but the operator adds them manually and never removes them. Which property has it demonstrated most directly?",
      "options": [
        "Scalability",
        "Automatic elasticity",
        "Disaster recovery",
        "Data durability"
      ],
      "correct": [
        0
      ],
      "why": "The ability to add capacity demonstrates scalability; automatic adjustment to changing demand would demonstrate elasticity.",
      "domain": 1,
      "topic": "resilience-scaling"
    },
    {
      "stem": "A VPC needs private access to a supported service using network interfaces rather than public internet access. Which technology?",
      "options": [
        "AWS PrivateLink",
        "Public Route 53 zone",
        "EC2 Auto Scaling",
        "AWS Shield"
      ],
      "correct": [
        0
      ],
      "why": "PrivateLink enables private service connectivity using interface endpoints.",
      "domain": 3,
      "topic": "vpc-networking"
    },
    {
      "stem": "An engineer uses an enterprise identity provider to access an AWS account without a permanent IAM user access key. Which concept is this?",
      "options": [
        "Federation",
        "Instance storage",
        "Consolidated billing",
        "Network address translation"
      ],
      "correct": [
        0
      ],
      "why": "Federation trusts an external identity source and supports temporary access.",
      "domain": 2,
      "topic": "identity-protection"
    },
    {
      "stem": "An application reads archived objects frequently after an unexpected usage change. What should the team evaluate before assuming the archive tier is still cheapest?",
      "options": [
        "Only the object key length",
        "Only the bucket's name",
        "Only the original purchase date",
        "Storage, retrieval/request charges and access-delay requirements"
      ],
      "correct": [
        3
      ],
      "why": "Archive economics depend on access pattern, retrieval charges and operational needs.",
      "domain": 4,
      "topic": "storage-transfer-pricing"
    },
    {
      "stem": "A team documents that after a disaster, a system should recover with no more than five minutes of recent data missing. Which target does this describe?",
      "options": [
        "RTO",
        "RPO",
        "Request latency",
        "Service quota"
      ],
      "correct": [
        1
      ],
      "why": "RPO is the acceptable data-loss window.",
      "domain": 1,
      "topic": "resilience-scaling"
    },
    {
      "stem": "A business needs encrypted network-to-network connectivity between its office and a VPC over available internet connectivity. Which service?",
      "options": [
        "AWS Client VPN for individual users",
        "AWS Global Accelerator",
        "AWS Site-to-Site VPN",
        "Amazon CloudFront"
      ],
      "correct": [
        2
      ],
      "why": "Site-to-Site VPN provides encrypted connectivity between networks.",
      "domain": 3,
      "topic": "network-delivery"
    },
    {
      "stem": "A company wants to reduce risk from leaked database passwords and automate supported password rotation. Which service?",
      "options": [
        "AWS Certificate Manager",
        "AWS CloudTrail",
        "AWS Secrets Manager",
        "AWS Config"
      ],
      "correct": [
        2
      ],
      "why": "Secrets Manager supports storing and rotating supported application secrets.",
      "domain": 2,
      "topic": "identity-protection"
    },
    {
      "stem": "Which TWO changes can reduce unnecessary ongoing resource expenditure without relying on a long-term purchase commitment?",
      "options": [
        "Rightsize measured overprovisioned resources",
        "Reserve every possible future resource",
        "Delete required production backups without review",
        "Automate shutdown of approved idle development environments",
        "Choose the largest instance type for every application"
      ],
      "correct": [
        0,
        3
      ],
      "why": "Rightsizing and approved shutdown reduce wasted allocated capacity or runtime.",
      "domain": 1,
      "topic": "cloud-economics"
    },
    {
      "stem": "A global TCP service needs stable entry IPs and routing across the AWS global network, not HTTP response caching. Which service?",
      "options": [
        "Amazon CloudFront",
        "AWS Global Accelerator",
        "AWS Direct Connect",
        "Amazon Route 53 alone"
      ],
      "correct": [
        1
      ],
      "why": "Global Accelerator routes supported TCP/UDP traffic to regional endpoints and supplies static entry IPs.",
      "domain": 3,
      "topic": "network-delivery"
    },
    {
      "stem": "A finance team needs detailed machine-readable line-item billing data to build its own reports. Which resource?",
      "options": [
        "AWS Cost and Usage Reports / Data Exports",
        "AWS Pricing Calculator",
        "AWS Health Dashboard",
        "AWS Systems Manager"
      ],
      "correct": [
        0
      ],
      "why": "CUR and Data Exports provide detailed billing and usage datasets.",
      "domain": 4,
      "topic": "cost-management-tools"
    },
    {
      "stem": "Which TWO measures are appropriate for securing the conventional AWS root user?",
      "options": [
        "Share root credentials with the infrastructure team",
        "Configure MFA and protect account recovery",
        "Generate a root key for each deployment",
        "Use root for every routine API call",
        "Use a separate authorized administrative identity for daily work"
      ],
      "correct": [
        1,
        4
      ],
      "why": "Root should be protected and used only for operations that require it.",
      "domain": 2,
      "topic": "identity-protection"
    },
    {
      "stem": "A large cloud provider obtains better unit economics by operating infrastructure for many customers. Which concept is illustrated?",
      "options": [
        "Elasticity",
        "Horizontal scaling",
        "Economies of scale",
        "Multi-factor authentication"
      ],
      "correct": [
        2
      ],
      "why": "Economies of scale result from aggregated operations and purchasing.",
      "domain": 1,
      "topic": "cloud-economics"
    },
    {
      "stem": "A company retains archive objects for years and can wait many hours for retrieval. It seeks a class designed for very rarely accessed long-term archives. Which class?",
      "options": [
        "S3 Standard",
        "S3 Standard-IA",
        "S3 Glacier Instant Retrieval",
        "S3 Glacier Deep Archive"
      ],
      "correct": [
        3
      ],
      "why": "Deep Archive targets very rarely accessed long-term storage with longer restore times.",
      "domain": 3,
      "topic": "s3-object-storage"
    },
    {
      "stem": "A website needs managed application-user sign-up and authentication capabilities, not workforce access to AWS accounts. Which service fits?",
      "options": [
        "IAM Identity Center",
        "AWS Directory Service",
        "AWS Organizations",
        "Amazon Cognito"
      ],
      "correct": [
        3
      ],
      "why": "Cognito targets application-user identity capabilities.",
      "domain": 2,
      "topic": "identity-protection"
    },
    {
      "stem": "A company wants to retain previous object versions to recover from accidental overwrites. Which S3 feature?",
      "options": [
        "Versioning",
        "S3 Express One Zone",
        "An internet gateway",
        "Route 53 failover routing"
      ],
      "correct": [
        0
      ],
      "why": "Versioning preserves object versions, subject to configured deletion and lifecycle behavior.",
      "domain": 3,
      "topic": "s3-object-storage"
    },
    {
      "stem": "A company wants to integrate customer-managed cryptographic keys with supported AWS storage encryption. Which service is designed for key management?",
      "options": [
        "AWS KMS",
        "AWS Certificate Manager",
        "AWS WAF",
        "Amazon Inspector"
      ],
      "correct": [
        0
      ],
      "why": "KMS manages cryptographic keys and operations.",
      "domain": 2,
      "topic": "encryption-data"
    },
    {
      "stem": "A team updates incident runbooks and implements small reversible releases as part of continuous improvement. Which pillar is the primary focus?",
      "options": [
        "Reliability",
        "Security",
        "Performance efficiency",
        "Operational excellence"
      ],
      "correct": [
        3
      ],
      "why": "Operational excellence emphasizes effective operations and continuous improvement.",
      "domain": 1,
      "topic": "well-architected"
    },
    {
      "stem": "A Windows-based application requires managed shared files over a Windows-compatible SMB protocol. Which service?",
      "options": [
        "Amazon EFS",
        "Amazon EBS",
        "Amazon FSx for Windows File Server",
        "Amazon S3 Glacier"
      ],
      "correct": [
        2
      ],
      "why": "FSx for Windows File Server supports compatible Windows shared files.",
      "domain": 3,
      "topic": "block-file-backup"
    },
    {
      "stem": "Which option protects customer information while it travels over a network connection?",
      "options": [
        "Object versioning",
        "TLS encryption",
        "S3 Lifecycle expiration",
        "EBS snapshot retention"
      ],
      "correct": [
        1
      ],
      "why": "TLS protects data in transit when appropriately configured.",
      "domain": 2,
      "topic": "encryption-data"
    },
    {
      "stem": "An organization wants a notification if estimated future monthly AWS spend crosses its target. Which tool directly supports this?",
      "options": [
        "AWS Artifact",
        "AWS Cost Explorer only",
        "AWS Budgets",
        "AWS Config"
      ],
      "correct": [
        2
      ],
      "why": "Budgets supports notifications based on forecast spending thresholds.",
      "domain": 4,
      "topic": "cost-management-tools"
    },
    {
      "stem": "A company replaces wasteful processing to reduce the environmental impact of delivering the same service. Which pillar most directly expresses this objective?",
      "options": [
        "Cost optimization",
        "Sustainability",
        "Reliability",
        "Security"
      ],
      "correct": [
        1
      ],
      "why": "Sustainability focuses on environmental impact; cost benefits can overlap.",
      "domain": 1,
      "topic": "well-architected"
    },
    {
      "stem": "Which TWO choices provide persistent block storage and centralized supported backup policy management respectively?",
      "options": [
        "Amazon S3 object tags",
        "Amazon EBS",
        "AWS Backup",
        "EC2 instance store",
        "AWS Certificate Manager"
      ],
      "correct": [
        1,
        2
      ],
      "why": "EBS supplies persistent block volumes; AWS Backup centralizes supported backup policies.",
      "domain": 3,
      "topic": "block-file-backup"
    },
    {
      "stem": "A company requires a dedicated hardware security module capability for its own cryptographic operations. Which service?",
      "options": [
        "AWS Artifact",
        "AWS Secrets Manager",
        "AWS CloudHSM",
        "Amazon Macie"
      ],
      "correct": [
        2
      ],
      "why": "CloudHSM provides dedicated HSMs for customer-controlled cryptographic operations.",
      "domain": 2,
      "topic": "encryption-data"
    },
    {
      "stem": "Which TWO changes primarily address reliability and performance efficiency respectively?",
      "options": [
        "Test automatic recovery after a component failure",
        "Publish a new corporate brand guide",
        "Benchmark instance types against latency requirements",
        "Purchase software without assessing need",
        "Share administrator credentials"
      ],
      "correct": [
        0,
        2
      ],
      "why": "Recovery testing addresses reliability; resource benchmarking for performance requirements addresses performance efficiency.",
      "domain": 1,
      "topic": "well-architected"
    },
    {
      "stem": "A team needs a managed database specialized for graph relationships and traversals. Which service?",
      "options": [
        "Amazon DocumentDB",
        "Amazon DynamoDB",
        "Amazon RDS",
        "Amazon Neptune"
      ],
      "correct": [
        3
      ],
      "why": "Neptune targets graph databases.",
      "domain": 3,
      "topic": "database-services"
    },
    {
      "stem": "Which TWO actions are needed to attribute supported resource costs to a customer-defined project tag in relevant billing reports?",
      "options": [
        "Attach an administrator IAM policy",
        "Apply the user-defined tag to supported resources",
        "Create a Route 53 hosted zone",
        "Activate the applicable cost allocation tag key",
        "Create a Dedicated Host"
      ],
      "correct": [
        1,
        3
      ],
      "why": "Apply supported metadata and activate eligible tag keys for cost allocation.",
      "domain": 4,
      "topic": "organizations-billing"
    },
    {
      "stem": "A reviewer needs historical resource state to determine when an EC2 configuration became noncompliant with a defined rule. Which service?",
      "options": [
        "AWS CloudFormation",
        "AWS Config",
        "Amazon CloudWatch",
        "AWS Trusted Advisor"
      ],
      "correct": [
        1
      ],
      "why": "Config records supported resource configurations and can evaluate them against rules.",
      "domain": 2,
      "topic": "audit-governance"
    },
    {
      "stem": "An organization keeps a regulatory-constrained workload in its current environment during a migration program. Which migration strategy is this?",
      "options": [
        "Retain",
        "Rehost",
        "Repurchase",
        "Retire"
      ],
      "correct": [
        0
      ],
      "why": "Retain keeps a workload in its existing environment for now.",
      "domain": 1,
      "topic": "cloud-adoption"
    },
    {
      "stem": "A workload needs a managed relational engine compatible with supported MySQL or PostgreSQL ecosystems and AWS's distinct distributed storage architecture. Which service?",
      "options": [
        "Amazon ElastiCache",
        "Amazon Aurora",
        "Amazon DynamoDB",
        "Amazon OpenSearch Service"
      ],
      "correct": [
        1
      ],
      "why": "Aurora is an AWS-managed relational engine with supported MySQL/PostgreSQL compatibility.",
      "domain": 3,
      "topic": "database-services"
    },
    {
      "stem": "Which service gives an auditor access to relevant AWS provider compliance documentation?",
      "options": [
        "AWS Audit Manager",
        "AWS Config",
        "AWS Security Hub",
        "AWS Artifact"
      ],
      "correct": [
        3
      ],
      "why": "Artifact provides access to AWS compliance reports and agreements.",
      "domain": 2,
      "topic": "audit-governance"
    },
    {
      "stem": "An application changing database engines needs help assessing and converting supported schema objects, distinct from copying rows. Which tool?",
      "options": [
        "AWS Schema Conversion Tool",
        "Amazon SQS",
        "AWS Application Migration Service",
        "AWS Backup"
      ],
      "correct": [
        0
      ],
      "why": "SCT helps assess and convert supported database schemas.",
      "domain": 3,
      "topic": "database-services"
    },
    {
      "stem": "Which TWO services most directly address who called an AWS API and an alarm on an operational metric respectively?",
      "options": [
        "AWS CloudTrail",
        "AWS KMS",
        "Amazon CloudWatch",
        "AWS Certificate Manager",
        "AWS Marketplace"
      ],
      "correct": [
        0,
        2
      ],
      "why": "CloudTrail audits supported AWS activity; CloudWatch monitors metrics and alarms.",
      "domain": 2,
      "topic": "audit-governance"
    },
    {
      "stem": "A business adopts a managed SaaS CRM instead of migrating its existing self-hosted CRM application. Which strategy?",
      "options": [
        "Relocate",
        "Replatform",
        "Repurchase",
        "Rehost"
      ],
      "correct": [
        2
      ],
      "why": "Repurchasing replaces the current workload with a different product.",
      "domain": 1,
      "topic": "cloud-adoption"
    },
    {
      "stem": "A team wants an approved CI process to compile its Java application and execute tests in a managed build environment. Which service?",
      "options": [
        "AWS CodePipeline",
        "AWS CloudFormation",
        "AWS CodeBuild",
        "AWS CloudTrail"
      ],
      "correct": [
        2
      ],
      "why": "CodeBuild executes configured build and test steps.",
      "domain": 3,
      "topic": "deployment-tools"
    },
    {
      "stem": "A team receives a finding involving suspicious activity in supported AWS workloads. Which managed threat detection service is most closely associated with this need?",
      "options": [
        "Amazon Inspector",
        "Amazon Macie",
        "Amazon GuardDuty",
        "AWS Artifact"
      ],
      "correct": [
        2
      ],
      "why": "GuardDuty detects threats based on supported signals.",
      "domain": 2,
      "topic": "security-services"
    },
    {
      "stem": "A business needs technical and proactive expert guidance for business-critical workloads under the current support offerings, beyond the baseline production plan. Which plan is positioned for this requirement?",
      "options": [
        "Basic Support",
        "AWS Enterprise Support",
        "Legacy Developer Support",
        "AWS Organizations"
      ],
      "correct": [
        1
      ],
      "why": "Enterprise Support is positioned for business-critical workloads with enhanced guidance.",
      "domain": 4,
      "topic": "support-resources"
    },
    {
      "stem": "An organization must establish oversight of cloud decisions, control frameworks and risk management. Which AWS CAF perspective is most directly relevant?",
      "options": [
        "People",
        "Platform",
        "Operations",
        "Governance"
      ],
      "correct": [
        3
      ],
      "why": "Governance focuses on organizational oversight, decision processes and risk.",
      "domain": 1,
      "topic": "cloud-adoption"
    },
    {
      "stem": "An administrator wants a governed multi-account foundation with controls and account provisioning. Which service?",
      "options": [
        "AWS Service Quotas",
        "AWS Control Tower",
        "AWS Compute Optimizer",
        "Amazon CloudFront"
      ],
      "correct": [
        1
      ],
      "why": "Control Tower helps establish and govern a multi-account landing zone.",
      "domain": 3,
      "topic": "operations-management"
    },
    {
      "stem": "An organization wants to centrally apply supported firewall policies across AWS accounts. Which service fits?",
      "options": [
        "AWS Firewall Manager",
        "AWS Shield Standard",
        "Amazon Detective",
        "AWS Certificate Manager"
      ],
      "correct": [
        0
      ],
      "why": "Firewall Manager centrally administers supported firewall policies.",
      "domain": 2,
      "topic": "security-services"
    },
    {
      "stem": "A service runs in AWS but depends on an integrated on-premises identity system and database. Which deployment concept best describes the combined environment?",
      "options": [
        "Public internet only",
        "Hybrid cloud",
        "SaaS",
        "Private cloud necessarily"
      ],
      "correct": [
        1
      ],
      "why": "Hybrid integrates cloud and existing environments.",
      "domain": 1,
      "topic": "cloud-basics"
    },
    {
      "stem": "Several components should react to structured application events according to filtering rules without each producer calling every consumer. Which service?",
      "options": [
        "Amazon EBS",
        "Amazon Route 53",
        "AWS Artifact",
        "Amazon EventBridge"
      ],
      "correct": [
        3
      ],
      "why": "EventBridge routes events to configured targets based on rules.",
      "domain": 3,
      "topic": "messaging-integration"
    },
    {
      "stem": "A team wants official architectural migration guidance before designing a solution, rather than submitting a technical support case or buying third-party software. Which resource?",
      "options": [
        "AWS Marketplace",
        "AWS Trust and Safety",
        "AWS Support Center case history",
        "AWS Prescriptive Guidance"
      ],
      "correct": [
        3
      ],
      "why": "Prescriptive Guidance provides technical and migration decision guidance.",
      "domain": 4,
      "topic": "support-resources"
    },
    {
      "stem": "Which TWO services address finding sensitive S3 content and assessing vulnerabilities in supported workloads respectively?",
      "options": [
        "AWS Shield",
        "Amazon Macie",
        "AWS CloudTrail",
        "Amazon Inspector",
        "Amazon Route 53"
      ],
      "correct": [
        1,
        3
      ],
      "why": "Macie discovers sensitive S3 data; Inspector evaluates software vulnerabilities.",
      "domain": 2,
      "topic": "security-services"
    },
    {
      "stem": "A team compares on-premises and cloud options using server purchases, power, facilities, operations, licenses and migration effort. What type of analysis is it performing?",
      "options": [
        "Total cost of ownership",
        "CloudTrail event analysis",
        "Availability Zone selection only",
        "Storage lifecycle selection"
      ],
      "correct": [
        0
      ],
      "why": "TCO accounts for costs across operating the equivalent workload.",
      "domain": 1,
      "topic": "cloud-economics"
    },
    {
      "stem": "A company needs distributed processing using Apache Spark-compatible workflows for large datasets. Which service?",
      "options": [
        "Amazon EMR",
        "Amazon Athena only",
        "Amazon Quick Sight",
        "Amazon Cognito"
      ],
      "correct": [
        0
      ],
      "why": "EMR provides managed big-data processing using supported frameworks.",
      "domain": 3,
      "topic": "analytics-services"
    },
    {
      "stem": "Which TWO services are appropriate for identifying supported text entities/sentiment and generating synthesized speech from text respectively?",
      "options": [
        "Amazon Rekognition",
        "Amazon Comprehend",
        "Amazon Textract",
        "Amazon Polly",
        "Amazon Redshift"
      ],
      "correct": [
        1,
        3
      ],
      "why": "Comprehend analyzes text; Polly synthesizes speech.",
      "domain": 3,
      "topic": "ai-ml-services"
    },
    {
      "stem": "An organization needs managed full virtual desktops for remote employees rather than streaming individual applications. Which service?",
      "options": [
        "AWS Amplify",
        "Amazon Connect",
        "Amazon WorkSpaces",
        "AWS IoT Core"
      ],
      "correct": [
        2
      ],
      "why": "WorkSpaces provides managed virtual desktop capabilities.",
      "domain": 3,
      "topic": "business-enduser-services"
    }
  ],
  "timedMinutes": 90,
  "assessmentTitle": "Full mock exam A",
  "benchmark": 90
};
CLF_CURRICULUM.coverage = [
  [
    "1.1",
    "Cloud value and global infrastructure benefits",
    [
      "cloud-basics",
      "global-infrastructure",
      "resilience-scaling"
    ]
  ],
  [
    "1.2",
    "Well-Architected design principles",
    [
      "well-architected",
      "operations-management"
    ]
  ],
  [
    "1.3",
    "Cloud adoption and migration",
    [
      "cloud-adoption",
      "migration-services"
    ]
  ],
  [
    "1.4",
    "Cloud economics",
    [
      "cloud-economics",
      "storage-transfer-pricing"
    ]
  ],
  [
    "2.1",
    "Shared responsibility",
    [
      "shared-responsibility"
    ]
  ],
  [
    "2.2",
    "Security, governance and compliance",
    [
      "shared-responsibility",
      "encryption-data",
      "audit-governance",
      "security-services"
    ]
  ],
  [
    "2.3",
    "Access management",
    [
      "iam-policies",
      "identity-protection"
    ]
  ],
  [
    "2.4",
    "Security components and resources",
    [
      "security-services",
      "support-resources"
    ]
  ],
  [
    "3.1",
    "Deploy and operate in the cloud",
    [
      "cloud-basics",
      "deployment-tools",
      "operations-management"
    ]
  ],
  [
    "3.2",
    "Global infrastructure",
    [
      "global-infrastructure",
      "network-delivery",
      "resilience-scaling"
    ]
  ],
  [
    "3.3",
    "Compute",
    [
      "ec2-compute",
      "containers-serverless"
    ]
  ],
  [
    "3.4",
    "Databases and migration",
    [
      "database-services",
      "migration-services"
    ]
  ],
  [
    "3.5",
    "Networking",
    [
      "vpc-networking",
      "network-delivery"
    ]
  ],
  [
    "3.6",
    "Storage",
    [
      "s3-object-storage",
      "block-file-backup"
    ]
  ],
  [
    "3.7",
    "AI/ML and analytics",
    [
      "analytics-services",
      "ai-ml-services"
    ]
  ],
  [
    "3.8",
    "Other services and tools",
    [
      "deployment-tools",
      "operations-management",
      "messaging-integration",
      "business-enduser-services",
      "support-resources"
    ]
  ],
  [
    "4.1",
    "Pricing models",
    [
      "compute-pricing",
      "storage-transfer-pricing",
      "s3-object-storage"
    ]
  ],
  [
    "4.2",
    "Billing and cost management",
    [
      "cost-management-tools",
      "organizations-billing"
    ]
  ],
  [
    "4.3",
    "Support and technical resources",
    [
      "support-resources",
      "operations-management"
    ]
  ]
];
CLF_CURRICULUM.scopeReviewed = '2026-12-14';

// Exam-prep lessons reinforce objectives through mixed practice and study skills.
CLF_CURRICULUM.coveragePractice = [
  ['exam-reasoning', 'All four domains · Exam format and how to reason through the task statements'],
  ['integrated-service-selection', '1.2 · 2.1–2.4 · 3.2–3.6 · 3.8 · 4.1–4.2 · Apply service choices, boundaries and cost trade-offs'],
  ['revision-readiness', 'All four domains · Use domain results to diagnose mistakes and schedule review'],
];
