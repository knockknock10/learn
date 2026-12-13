/* Original Week 5 curriculum. */
CLF_CURRICULUM.weeks[4] = {
  "id": "week-5",
  "title": "Billing, pricing & support",
  "summary": "Purchasing options, real cost drivers, Free Tier safety, billing tools, consolidated billing and current support options.",
  "topics": [
    {
      "id": "compute-pricing",
      "title": "Compute purchasing options and commitments",
      "minutes": 50,
      "objective": "Compare On-Demand, Spot, Reserved Instances, Savings Plans, Dedicated Hosts/Instances and Capacity Reservations; distinguish price discounts from capacity guarantees (4.1).",
      "sections": [
        {
          "heading": "1. Separate the machine from the bill",
          "paragraphs": [
            "The EC2 instance type specifies resources such as CPU and memory; the purchasing option determines billing/commitment characteristics and sometimes capacity or tenancy. The same application can use several purchasing options for different portions of its capacity.",
            "On-Demand lets you use instances without a long-term pricing commitment. It is useful for experiments, uncertain traffic, temporary environments and workloads that cannot tolerate Spot interruptions. Charges depend on the instance configuration and usage; stopping an instance may not stop other resource charges."
          ]
        },
        {
          "heading": "2. Spot and interruptible work",
          "paragraphs": [
            "Spot Instances use spare EC2 capacity at reduced prices. AWS can interrupt them when it needs the capacity or other documented conditions apply. Appropriate workloads can tolerate interruption, restart from checkpoints or distribute work across replaceable workers.",
            "A batch analytics job with saved intermediate progress can often use Spot. A single production database with no failover is a poor default Spot candidate. Never equate lower cost with a guarantee that capacity will remain available."
          ]
        },
        {
          "heading": "3. Reserved Instances (RIs)",
          "paragraphs": [
            "EC2 Reserved Instances provide a pricing benefit for matching usage in exchange for a term commitment, generally one or three years. A regional RI provides a billing discount without reserving capacity. A zonal RI reserves matching capacity in the chosen AZ for the owning account and also provides the pricing benefit.",
            "Standard RIs are less flexible than Convertible RIs. Convertible RIs can be exchanged for eligible configurations under documented rules. Regional size flexibility is conditional, for example supported Linux/Unix default-tenancy configurations within the family. Do not assume every RI applies to every OS, tenancy, family or Region."
          ]
        },
        {
          "heading": "4. Savings Plans",
          "paragraphs": [
            "Savings Plans give pricing benefits for eligible usage in exchange for an hourly monetary commitment over a term, generally one or three years for compute plans. Compute Savings Plans apply flexibly across eligible EC2, Fargate and Lambda usage, including changes in instance family or Region. EC2 Instance Savings Plans are narrower: an instance family within a selected Region, with eligible configuration flexibility.",
            "Current Savings Plans documentation also lists Database Savings Plans and SageMaker AI Savings Plans. For the CLF-C02 compute comparison, focus on Compute and EC2 Instance plans. The hourly commitment is owed even if you do not fully use it; usage beyond eligible coverage is billed under its applicable pricing. Savings Plans do not reserve EC2 capacity."
          ]
        },
        {
          "heading": "5. Capacity and tenancy",
          "paragraphs": [
            "EC2 On-Demand Capacity Reservations reserve matching compute capacity in an AZ. Capacity Reservations alone do not supply an RI-style pricing discount; they may be combined with applicable discounts. Charges can apply to unused reserved capacity. Immediate-use and future-dated reservations have different commitment/cancellation conditions.",
            "Dedicated Hosts provide a physical server dedicated to your use, with host-level visibility/control relevant to supported server-bound license requirements. Dedicated Instances run on single-tenant hardware without the same host-level allocation/control. Neither means that the customer physically operates AWS data centers."
          ]
        },
        {
          "heading": "6. Build a workload portfolio",
          "paragraphs": [
            "Measure a stable baseline before making a long-term commitment. A service may use a Savings Plan for its steady eligible usage, On-Demand for uncertain demand and Spot for fault-tolerant background workers. Capacity Reservations may be needed independently for important scheduled capacity requirements.",
            "RI and Savings Plans billing benefits can be shared among eligible AWS Organizations accounts according to sharing settings. Zonal RI capacity belongs to the owner and is not the same as shareable billing discounts. Read the current terms and assess expected future usage before committing money."
          ]
        }
      ],
      "example": "A service needs three always-on API instances, short-lived extra capacity during promotions and a pool of retryable image-processing workers. It can evaluate a flexible commitment for its stable eligible baseline, On-Demand for unmeasured peaks and Spot for resumable workers. If an event needs guaranteed matching AZ capacity, evaluate a capacity reservation independently.",
      "trap": "Reserved pricing is not always a capacity reservation. Savings Plans are not a pre-paid balance that can be freely cancelled. Spot is not suitable for work that cannot survive interruption. Dedicated Host is not the same as Dedicated Instance.",
      "interview": "Explain a cost strategy for a production service with stable baseline traffic, variable peaks and retryable batch work. Include forecasting risk, interruption handling, commitments, capacity and cost per unit of work.",
      "recall": [
        [
          "Spot best fit?",
          "Interruption-tolerant and recoverable workloads."
        ],
        [
          "Compute Savings Plans vs EC2 Instance Savings Plans?",
          "Broader eligible EC2/Fargate/Lambda flexibility versus selected EC2 family and Region."
        ],
        [
          "Which RI reserves capacity?",
          "Zonal RI for matching capacity in the owning account/AZ."
        ]
      ],
      "quiz": [
        {
          "stem": "A team has a short unpredictable experiment and cannot commit to a usage term. Which EC2 purchase option fits?",
          "options": [
            "Standard Reserved Instances",
            "Dedicated Hosts",
            "On-Demand Instances",
            "Compute Savings Plans"
          ],
          "correct": [
            2
          ],
          "why": "On-Demand has no long-term pricing commitment."
        },
        {
          "stem": "A batch workload checkpoints progress and can tolerate EC2 interruptions. Which option is designed for spare capacity?",
          "options": [
            "Spot Instances",
            "Zonal Reserved Instances",
            "Dedicated Instances",
            "On-Demand Capacity Reservations"
          ],
          "correct": [
            0
          ],
          "why": "Spot uses spare capacity and can be interrupted."
        },
        {
          "stem": "Which option can discount eligible EC2, Fargate and Lambda usage under one flexible hourly compute commitment?",
          "options": [
            "EC2 Dedicated Host",
            "Compute Savings Plans",
            "EC2 Instance Savings Plans",
            "EC2 instance store"
          ],
          "correct": [
            1
          ],
          "why": "Compute Savings Plans apply to eligible EC2, Fargate and Lambda usage."
        },
        {
          "stem": "Which TWO options provide matching EC2 capacity reservation benefits in an AZ?",
          "options": [
            "Regional Reserved Instances",
            "Zonal Reserved Instances",
            "Compute Savings Plans",
            "On-Demand Capacity Reservations",
            "Spot Instances"
          ],
          "correct": [
            1,
            3
          ],
          "why": "Zonal RIs reserve matching capacity in an AZ; Capacity Reservations reserve matching capacity independently."
        },
        {
          "stem": "An organization needs physical host-level visibility and supported server-bound licensing. Which option best fits?",
          "options": [
            "Spot Instances",
            "On-Demand instances with default tenancy",
            "EC2 Instance Savings Plans",
            "Dedicated Hosts"
          ],
          "correct": [
            3
          ],
          "why": "Dedicated Hosts expose host-level allocation/control relevant to eligible licenses."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Billing, Pricing and Support",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
        },
        {
          "title": "EC2 purchasing options",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html"
        },
        {
          "title": "Regional versus zonal RIs",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html"
        },
        {
          "title": "Savings Plans types",
          "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html"
        },
        {
          "title": "Capacity Reservations",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html"
        },
        {
          "title": "Discount sharing",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html"
        }
      ],
      "reference": {
        "lead": "First decide whether a workload can be interrupted, whether its usage is predictable and whether capacity must be reserved. Then choose a purchasing model.",
        "tables": [
          {
            "title": "EC2 purchasing options",
            "headers": [
              "Option",
              "Best fit",
              "Important limitation"
            ],
            "rows": [
              [
                "On-Demand",
                "Uncertain or short-lived noninterruptible usage",
                "No long-term pricing discount commitment"
              ],
              [
                "Spot",
                "Fault-tolerant, interruptible work",
                "Capacity can be interrupted"
              ],
              [
                "Standard RI",
                "Stable matching usage",
                "Term/configuration restrictions"
              ],
              [
                "Convertible RI",
                "Matching usage with exchange flexibility",
                "Exchange eligibility and term obligations"
              ],
              [
                "Compute Savings Plans",
                "Flexible eligible compute baseline",
                "Hourly commitment; no capacity reservation"
              ],
              [
                "EC2 Instance Savings Plans",
                "Stable family and Region",
                "Narrower scope"
              ],
              [
                "Capacity Reservation",
                "Required AZ capacity",
                "No discount by itself; unused capacity may cost"
              ],
              [
                "Dedicated Host",
                "Host-level control / eligible licenses",
                "Physical host allocation"
              ],
              [
                "Dedicated Instance",
                "Single-tenant instance hardware",
                "Less host-level control"
              ]
            ]
          },
          {
            "title": "Discount versus capacity",
            "headers": [
              "Option",
              "Discount",
              "Capacity reserved"
            ],
            "rows": [
              [
                "Regional RI",
                "Yes, for matching usage",
                "No"
              ],
              [
                "Zonal RI",
                "Yes, for matching usage",
                "Yes, owning account in AZ"
              ],
              [
                "Savings Plans",
                "Yes, eligible usage within commitment",
                "No"
              ],
              [
                "On-Demand Capacity Reservation",
                "Not by itself",
                "Yes, matching capacity in AZ"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Commitment",
            "Obligation to pay according to agreed pricing terms over a period."
          ],
          [
            "Spot interruption",
            "AWS reclaiming interruptible EC2 capacity under documented conditions."
          ],
          [
            "Tenancy",
            "How compute hardware is allocated/shared."
          ],
          [
            "RI",
            "Reserved Instance pricing commitment."
          ],
          [
            "Savings Plan",
            "Monetary usage commitment that discounts eligible usage."
          ],
          [
            "Capacity Reservation",
            "Reserved matching capacity in a specified AZ."
          ]
        ],
        "summary": [
          "On-Demand for uncertain usage, Spot for interruption-tolerant workloads, commitments for measured stable baselines.",
          "Regional RI provides a discount, zonal RI can also reserve matching AZ capacity.",
          "Compute Savings Plans have broader compute flexibility than EC2 Instance Savings Plans.",
          "Savings Plans do not reserve capacity; Capacity Reservations alone do not provide discounts.",
          "Dedicated Hosts and Dedicated Instances differ in host-level control."
        ],
        "walkthrough": {
          "title": "Choose capacity for a mixed workload",
          "steps": [
            [
              "Measure",
              "Find always-on baseline and uncertain traffic peaks."
            ],
            [
              "Classify",
              "Identify which workers can tolerate interruption."
            ],
            [
              "Select",
              "Use suitable pricing options for each portion of the workload."
            ],
            [
              "Reserve if needed",
              "Evaluate AZ capacity separately from discounts."
            ],
            [
              "Review",
              "Compare utilization, coverage and operational requirements before committing."
            ]
          ],
          "note": "Illustrative decision process only. Do not buy an RI, Savings Plan or capacity reservation as a study exercise."
        }
      }
    },
    {
      "id": "storage-transfer-pricing",
      "title": "Storage, transfer pricing and safe Free Tier use",
      "minutes": 40,
      "objective": "Understand storage classes, transfer charge directions, fixed/variable costs and current AWS Free Tier plan behavior (4.1; supporting 1.4).",
      "sections": [
        {
          "heading": "1. Read a billable unit",
          "paragraphs": [
            "Compute may be billed by seconds/hours, requests or execution-related units. Storage is often billed by stored capacity over time. Data transfer can be priced by volume and direction, and managed services can have additional resource-specific units. Always multiply the appropriate billable quantity by the applicable rate, then include other charges.",
            "Do not apply one universal AWS price. Region, tier, service, transfer path, usage volume, purchase option and account conditions matter. Use official service pricing and the AWS Pricing Calculator for an estimate."
          ]
        },
        {
          "heading": "2. Storage economics",
          "paragraphs": [
            "S3 Standard fits frequent access; infrequent and archive classes may have lower storage prices but retrieval fees, minimum storage duration, object-size or other charges. Intelligent-Tiering targets unknown/changing access patterns with applicable monitoring/automation charges. One-zone storage has different resilience characteristics from multi-AZ classes.",
            "EBS pricing can include provisioned storage and provisioned performance components depending on volume type; snapshots are separate. EFS and FSx have filesystem-specific storage, performance and access pricing. Stopping compute does not automatically delete attached volumes, snapshots, objects or provisioned network services."
          ]
        },
        {
          "heading": "3. Data transfer directions",
          "paragraphs": [
            "Data transfer into AWS from the internet is often free of transfer charges for many standard services, but do not assume every path is free. Data transfer out to the internet commonly has service-specific charges and allowances. Inter-Region transfer and some cross-AZ traffic can also incur charges; some services and paths are exceptions.",
            "A request may traverse a load balancer, NAT gateway, multiple AZs and an internet-facing endpoint. Each can have its own billable dimensions. A NAT gateway may charge for hours and processed data. Architecture affects cost, so model the actual data path instead of assuming same-Region traffic is always free."
          ]
        },
        {
          "heading": "4. Current Free Tier terms",
          "paragraphs": [
            "For eligible new AWS accounts under the current account-plan model, AWS offers a Free account plan or Paid account plan. New customers can receive initial credits and earn additional eligible credits, and the Free plan ends after six months or when credits are exhausted, whichever occurs first. AWS states the Free plan does not incur charges while it remains on that plan; upgrading to Paid changes that protection.",
            "Service access, eligibility, credits and legacy Free Tier rules depend on account date, plan and offers. The Free plan may close when it expires unless upgraded, resulting in loss of resource/data access. Never assume an old 12-month free instance example applies to every new account or that a Paid plan has a hard free spending cap. Check your actual plan and current billing documentation."
          ]
        },
        {
          "heading": "5. A safe study workflow",
          "paragraphs": [
            "The learning website and all walkthroughs can be used without an AWS account or creating billable resources. If you later practice in an authorized AWS account, inspect its plan, credit balance, pricing and service restrictions first; set budgets and monitor usage. Use an isolated learning environment and remove only resources you created and no longer need.",
            "After a lab, check all relevant Regions and dependent resources, including volumes, snapshots, buckets, IP resources and NAT gateways. Budget notifications can arrive after costs accrue and are not a universal spending cap. Do not purchase commitments or activate paid support plans just for study."
          ]
        }
      ],
      "example": "A developer stops an EC2 test server after a lab but retains its EBS data volume and a NAT gateway. Compute usage may stop while storage and networking charges continue. A better cost check inventories each resource and verifies which items are safe to delete.",
      "trap": "Free Tier is not a blanket promise for every AWS account. Data transfer within one Region is not universally free. S3 Glacier is not always cheapest after retrieval and request charges.",
      "interview": "Explain how you would estimate the cost of an API serving large images. Include compute, requests, object storage, CDN/origin traffic, egress, cache hit rate and retention rather than quoting a single instance price.",
      "recall": [
        [
          "Why might a stopped EC2 instance still be associated with charges?",
          "Retained storage, snapshots, IP or networking resources may continue billing."
        ],
        [
          "What must you compare between S3 classes?",
          "Storage, request/retrieval charges, access delay, minimum duration and resilience."
        ],
        [
          "Is same-Region transfer always free?",
          "No; exact service, AZ path and pricing matter."
        ]
      ],
      "quiz": [
        {
          "stem": "A stopped EC2 test environment retains a provisioned EBS volume. What should the learner expect?",
          "options": [
            "Every charge automatically ends",
            "Only IAM fees continue",
            "Storage charges may continue",
            "The volume is always deleted"
          ],
          "correct": [
            2
          ],
          "why": "Retained EBS capacity can remain billable after instance compute stops."
        },
        {
          "stem": "A company chooses an S3 archive class. Which factors matter besides storage price?",
          "options": [
            "Retrieval delay, request/retrieval charges and retention needs",
            "Only bucket name",
            "Only the number of AWS users",
            "Only the EC2 instance family"
          ],
          "correct": [
            0
          ],
          "why": "Archive economics depend on retrieval and retention as well as storage."
        },
        {
          "stem": "Which statement about AWS data transfer pricing is accurate?",
          "options": [
            "All traffic within a Region is always free",
            "Charges depend on service, direction and path",
            "All internet egress is free",
            "Data transfer is charged only for S3"
          ],
          "correct": [
            1
          ],
          "why": "Pricing depends on the exact transfer path and service."
        },
        {
          "stem": "Which TWO actions reduce risk before using an AWS learning account?",
          "options": [
            "Check account plan and current Free Tier eligibility",
            "Purchase a long-term compute commitment immediately",
            "Assume every service is free",
            "Set budget notifications and monitor usage",
            "Enable paid support solely for practice"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Check the actual plan and monitor estimated/actual spending."
        },
        {
          "stem": "What happens when an eligible current Free account plan reaches its maximum duration or runs out of credits, absent an upgrade?",
          "options": [
            "All paid services automatically become free",
            "The plan never expires",
            "AWS renews credits without conditions",
            "The Free plan ends under its terms"
          ],
          "correct": [
            3
          ],
          "why": "The Free plan ends at the earlier of its duration and exhausted credits; consult current account-specific terms."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Billing, Pricing and Support",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
        },
        {
          "title": "AWS Free Tier",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier.html"
        },
        {
          "title": "Free and paid account plans",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html"
        },
        {
          "title": "AWS pricing",
          "url": "https://aws.amazon.com/pricing/"
        },
        {
          "title": "S3 pricing",
          "url": "https://aws.amazon.com/s3/pricing/"
        },
        {
          "title": "EC2 pricing",
          "url": "https://aws.amazon.com/ec2/pricing/"
        },
        {
          "title": "VPC pricing",
          "url": "https://aws.amazon.com/vpc/pricing/"
        }
      ],
      "reference": {
        "lead": "Cloud cost is the sum of billable resource usage, not just the server price. Storage, requests, data movement and retained resources can matter significantly.",
        "tables": [
          {
            "title": "Storage cost decisions",
            "headers": [
              "Workload",
              "Evaluate"
            ],
            "rows": [
              [
                "Frequent object reads",
                "S3 Standard"
              ],
              [
                "Unknown or varying object access",
                "Intelligent-Tiering"
              ],
              [
                "Rare but immediate archival access",
                "Glacier Instant Retrieval"
              ],
              [
                "Rare archive with restore time acceptable",
                "Glacier Flexible Retrieval / Deep Archive depending on need"
              ],
              [
                "EC2 disk",
                "EBS storage and applicable performance charges"
              ],
              [
                "Shared files",
                "EFS/FSx filesystem pricing and access needs"
              ]
            ]
          },
          {
            "title": "Transfer and Free Tier",
            "headers": [
              "Scenario",
              "Rule of thumb"
            ],
            "rows": [
              [
                "Internet ingress",
                "Often no standard transfer fee; verify service/path"
              ],
              [
                "Internet egress",
                "Often metered; check allowances and tiers"
              ],
              [
                "Cross-AZ / cross-Region",
                "Can incur fees; check exact service and direction"
              ],
              [
                "Stopped EC2",
                "Other associated resources may continue billing"
              ],
              [
                "Free account plan",
                "Check eligibility, expiry, credit balance and restrictions"
              ],
              [
                "Paid account plan",
                "Usage can create charges beyond credits/free allowances"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Ingress",
            "Data transferred into a service or network."
          ],
          [
            "Egress",
            "Data transferred out of a service or network."
          ],
          [
            "Minimum storage duration",
            "Period used in pricing certain storage classes; early deletion may incur charges."
          ],
          [
            "Provisioned resource",
            "Capacity allocated whether or not it is fully used."
          ],
          [
            "Credit",
            "Eligible promotional amount applied under its terms."
          ]
        ],
        "summary": [
          "Storage price alone is not total storage cost; include requests and retrieval.",
          "Check data transfer direction, AZ/Region paths and service-specific fees.",
          "Stopping an instance may leave other billable resources active.",
          "Current Free account plan terms differ from legacy Free Tier assumptions.",
          "All lessons can be studied without provisioning any resources."
        ],
        "walkthrough": {
          "title": "Estimate a monthly storage workflow",
          "steps": [
            [
              "Measure",
              "Estimate storage size, requests, retention and retrieval patterns."
            ],
            [
              "Trace",
              "Identify where data enters and leaves each service/Region/AZ."
            ],
            [
              "Price",
              "Use current service pricing for every billable unit."
            ],
            [
              "Compare",
              "Check archive tiers, request costs and retrieval deadlines."
            ],
            [
              "Review",
              "Inspect actual billing after authorized usage and remove unused study resources."
            ]
          ],
          "note": "No live resources or account changes are required. All numerical prices in lesson examples are fictional unless explicitly sourced."
        }
      }
    },
    {
      "id": "cost-management-tools",
      "title": "Billing, budgets, Cost Explorer and Pricing Calculator",
      "minutes": 40,
      "objective": "Choose resources for estimating future costs, analyzing recorded usage, monitoring budgets, detailed reporting and optimization (4.2).",
      "sections": [
        {
          "heading": "1. Before deployment: estimate",
          "paragraphs": [
            "AWS Pricing Calculator lets you estimate AWS costs from selected services, configurations, Regions and usage assumptions. It is useful for comparing planned architectures and producing a budget estimate before provisioning. It does not create the resources or guarantee that the real invoice will equal the estimate.",
            "Start with expected requests, compute usage, storage and transfer. Compare alternatives under the same availability and performance constraints. Include assumptions and uncertainty. The calculator is only as accurate as the model you supply."
          ]
        },
        {
          "heading": "2. After usage: investigate",
          "paragraphs": [
            "AWS Cost Explorer allows authorized users to visualize and analyze recorded cost and usage, group/filter by supported dimensions and access forecasting and recommendations where applicable. It is useful for questions like 'which service caused the increase in last month's bill?' Billing and Cost Management provides invoices, charges and related cost/account information.",
            "Data arrives with processing delays; Cost Explorer is not real-time packet telemetry. Forecasts rely on available usage history and assumptions and may be inaccurate after major architecture changes. Check the date ranges, filters and whether costs are amortized or unblended when comparing results."
          ]
        },
        {
          "heading": "3. During usage: control and alert",
          "paragraphs": [
            "AWS Budgets lets you set cost or usage budgets and receive notifications based on supported actual or forecast thresholds. It also provides budget types for certain RI/Savings Plans utilization and coverage. Budget Actions can take supported configured actions when authorized conditions are met.",
            "A budget alert alone is not a guaranteed hard spending cap. Notification delay, billing delay and service behavior can allow spending to continue. For strict financial constraints, combine account-plan protections where applicable, service limits, approved provisioning, least privilege and monitoring."
          ]
        },
        {
          "heading": "4. Detailed cost data and optimization",
          "paragraphs": [
            "AWS Cost and Usage Reports (CUR), including current CUR 2.0 through AWS Data Exports, provide detailed billing and usage line-item data for reporting/analysis. They are useful when an organization needs custom cost allocation and analysis beyond summary dashboards.",
            "AWS Compute Optimizer recommends supported resource optimization based on configuration and utilization. Trusted Advisor provides broader recommendations/checks, including cost optimization and security depending on plan. Cost Anomaly Detection can help identify unusual spending patterns; it is useful engineering context alongside core exam tools."
          ]
        },
        {
          "heading": "5. Build a cost feedback loop",
          "paragraphs": [
            "Before creating a service, estimate cost and establish an approved budget. During operation, monitor cost thresholds and workload metrics. Investigate increases using Cost Explorer and detailed reports. Identify optimization opportunities, test changes against requirements and compare actual results.",
            "Choose the primary objective in exam questions: forecast a new architecture from assumptions → Pricing Calculator; explore historical AWS spend → Cost Explorer; notify when a spending threshold is reached → AWS Budgets; detailed billing export → CUR/Data Exports."
          ]
        }
      ],
      "example": "A learning environment was estimated at a low amount but the actual bill increased. Cost Explorer identifies networking as the growing category, detailed usage data confirms the relevant charges, and the team investigates unnecessary NAT processing. It adjusts the design only after reviewing connectivity and availability requirements.",
      "trap": "Pricing Calculator does not analyze your actual historical invoice by itself. Cost Explorer is not a threshold notification replacement. Budgets alerts do not guarantee spending stops at the limit.",
      "interview": "Design a cost-observability system for multiple microservices: cost allocation, usage signals, budgets, anomaly detection, cost per request and how to avoid sacrificing reliability for short-term savings.",
      "recall": [
        [
          "Estimate a new AWS architecture?",
          "AWS Pricing Calculator."
        ],
        [
          "Analyze historical cost by service?",
          "AWS Cost Explorer."
        ],
        [
          "Alert on spending threshold and get detailed export?",
          "AWS Budgets for alerts; CUR/Data Exports for detailed line items."
        ]
      ],
      "quiz": [
        {
          "stem": "A company wants to estimate the monthly cost of an architecture before deploying it. Which tool?",
          "options": [
            "AWS Pricing Calculator",
            "AWS Config",
            "AWS CloudTrail",
            "Amazon CloudWatch Logs"
          ],
          "correct": [
            0
          ],
          "why": "Pricing Calculator estimates costs from planned service usage."
        },
        {
          "stem": "Which service visualizes recorded AWS cost and usage by supported dimensions?",
          "options": [
            "AWS Budgets Actions",
            "AWS CloudFormation",
            "AWS Cost Explorer",
            "AWS Artifact"
          ],
          "correct": [
            2
          ],
          "why": "Cost Explorer analyzes historical cost and usage and provides relevant forecasts."
        },
        {
          "stem": "A team needs notifications when actual or forecast spending exceeds a defined amount. Which service?",
          "options": [
            "AWS CodeBuild",
            "AWS Budgets",
            "AWS Direct Connect",
            "AWS Certificate Manager"
          ],
          "correct": [
            1
          ],
          "why": "Budgets supports actual/forecast threshold notifications."
        },
        {
          "stem": "Which resource provides detailed cost and usage line-item data for custom analysis?",
          "options": [
            "AWS Health Dashboard",
            "EC2 AMI catalog",
            "AWS WAF logs",
            "AWS Cost and Usage Reports"
          ],
          "correct": [
            3
          ],
          "why": "CUR and related Data Exports provide detailed billing datasets."
        },
        {
          "stem": "Which TWO tools provide recommendations rather than a guaranteed bill cap?",
          "options": [
            "AWS Compute Optimizer",
            "AWS root credentials",
            "AWS Trusted Advisor",
            "Amazon SQS",
            "Amazon VPC route tables"
          ],
          "correct": [
            0,
            2
          ],
          "why": "Compute Optimizer and Trusted Advisor provide optimization/best-practice recommendations."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Billing, Pricing and Support",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
        },
        {
          "title": "AWS Pricing Calculator",
          "url": "https://calculator.aws/"
        },
        {
          "title": "Cost Explorer",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
        },
        {
          "title": "AWS Budgets",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
        },
        {
          "title": "AWS Data Exports",
          "url": "https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html"
        },
        {
          "title": "Compute Optimizer",
          "url": "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"
        }
      ],
      "reference": {
        "lead": "Use the right tool for the timing of the cost question: before deployment, during consumption, after usage has been recorded, or when a threshold is exceeded.",
        "tables": [
          {
            "title": "Cost tools",
            "headers": [
              "Need",
              "Service",
              "Timing"
            ],
            "rows": [
              [
                "Estimate new architecture",
                "AWS Pricing Calculator",
                "Before deployment"
              ],
              [
                "Analyze historical cost / forecast",
                "AWS Cost Explorer",
                "Recorded usage"
              ],
              [
                "Alert on spending or forecast threshold",
                "AWS Budgets",
                "Ongoing monitoring"
              ],
              [
                "Detailed cost line items",
                "Cost and Usage Reports / Data Exports",
                "Detailed billing analysis"
              ],
              [
                "Recommend supported resource changes",
                "Compute Optimizer",
                "After collecting resource evidence"
              ],
              [
                "Broad cost/security recommendations",
                "Trusted Advisor",
                "Periodic review"
              ]
            ]
          },
          {
            "title": "Signals and limitations",
            "headers": [
              "Tool",
              "Does not guarantee"
            ],
            "rows": [
              [
                "Pricing Calculator",
                "Exact future bill"
              ],
              [
                "Cost Explorer forecast",
                "Future spending matches history"
              ],
              [
                "Budget alerts",
                "Immediate universal shutdown or hard cap"
              ],
              [
                "CUR",
                "An automatically correct cost-allocation model"
              ],
              [
                "Compute Optimizer",
                "A recommendation is safe without validation"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Forecast",
            "Estimate of future usage/cost based on available information."
          ],
          [
            "Budget",
            "Defined spending or usage threshold/target."
          ],
          [
            "CUR",
            "Cost and Usage Report, detailed cost/usage data."
          ],
          [
            "Coverage",
            "Share of eligible usage benefiting from a commitment discount."
          ],
          [
            "Utilization",
            "Share of purchased commitment used by eligible usage."
          ]
        ],
        "summary": [
          "Pricing Calculator estimates planned usage; Cost Explorer analyzes recorded costs and forecasts.",
          "Budgets monitors supported thresholds; alerts are not a universal hard cap.",
          "CUR/Data Exports supplies detailed billing data.",
          "Compute Optimizer and Trusted Advisor provide recommendations, not automatic safe fixes.",
          "Cost management is a loop of estimation, measurement, investigation and improvement."
        ],
        "walkthrough": {
          "title": "Investigate a surprise monthly bill",
          "steps": [
            [
              "Locate",
              "Open authorized Billing and Cost Management information."
            ],
            [
              "Compare",
              "Use Cost Explorer for service and date-range comparisons."
            ],
            [
              "Detail",
              "Inspect relevant CUR/Data Exports dimensions when needed."
            ],
            [
              "Remediate",
              "Identify authorized resources and verify safe optimization."
            ],
            [
              "Prevent",
              "Add appropriate budgets, controls and operational monitoring."
            ]
          ],
          "note": "Use only authorized accounts and billing data. Do not delete production resources to reduce a bill without understanding their purpose."
        }
      }
    },
    {
      "id": "organizations-billing",
      "title": "Organizations, consolidated billing and cost allocation",
      "minutes": 35,
      "objective": "Explain centralized billing, linked accounts, eligible discount sharing, resource/account tags and cost allocation reporting (4.2).",
      "sections": [
        {
          "heading": "1. Why several AWS accounts?",
          "paragraphs": [
            "Separate accounts help isolate environments, permissions and operational ownership. AWS Organizations groups accounts into a hierarchy with organizational units and organizational policies. A management account manages the organization and is responsible for consolidated payment for member-account usage.",
            "Consolidated billing provides a combined view and payment for organization accounts, with account-level cost visibility. It may combine eligible usage for volume pricing and share applicable Reserved Instance or Savings Plans discounts according to settings. It does not merge every account's IAM permissions or resources."
          ]
        },
        {
          "heading": "2. Cost attribution",
          "paragraphs": [
            "A bill divided only by service is insufficient when several teams use the same service. Cost allocation connects expenses to business owners, projects, environments or other meaningful dimensions. Tags are key-value metadata on supported resources, such as Project=Reports and Environment=Development.",
            "Tag consistently at creation where supported. A tag must be activated for cost allocation to appear in appropriate billing tools/reports, subject to service behavior and timing. Not all charges are resource-taggable, and tag coverage must be reviewed. Avoid placing confidential values or personal data in tags."
          ]
        },
        {
          "heading": "3. AWS-generated and user-defined tags",
          "paragraphs": [
            "AWS-generated cost allocation tags are defined and applied by AWS or certain supported vendors, such as the documented createdBy tag. User-defined tags are created and applied by the customer. Activate the appropriate tag keys through authorized billing controls; creation and activation are separate.",
            "Current AWS billing features also support account-level cost allocation tags for organizations and supported user/identity-based allocation dimensions. Resource tags remain the core exam concept. Account-level attribution helps cover costs that cannot be tagged at the individual resource level."
          ]
        },
        {
          "heading": "4. Discounts and chargeback",
          "paragraphs": [
            "RI and Savings Plans billing benefits can be applied across eligible organization accounts depending on sharing preferences and documented conditions. A discount owner and the account receiving a benefit are not necessarily the same. Zonal RI capacity belongs to its owning account; sharing discounts does not transfer that capacity.",
            "Organizations can define showback (report costs to teams) or chargeback (allocate internal charges) policies. Cost Explorer and detailed Cost and Usage Reports support analysis; internal allocation of shared resources such as networking requires a deliberate business rule."
          ]
        },
        {
          "heading": "5. Guardrails are not billing permissions",
          "paragraphs": [
            "SCPs can restrict actions in eligible member accounts, but they do not grant permission to view or change billing. IAM authorization, account-level settings and organizational governance remain relevant. Control Tower helps create governed account structures, while consolidated billing addresses payment and allocation.",
            "For a new project, choose ownership, tagging requirements, budget and account placement before resources proliferate. Review unallocated costs and stale tags during regular cost analysis."
          ]
        }
      ],
      "example": "A company has separate backend, frontend and data accounts under Organizations. The management account pays the combined bill; resource and account tags help the finance team identify spending by project. Eligible discounts are applied according to configured sharing policies without combining the teams' permissions.",
      "trap": "A tag on a resource does not automatically appear immediately in billing reports. Consolidated billing does not make all accounts one security boundary. An SCP does not grant permissions. Discount sharing does not share zonal RI capacity.",
      "interview": "Explain a FinOps model for a growing engineering organization: account boundaries, tagging enforcement, cost allocation, shared infrastructure, budgets, discount ownership and least-privilege billing access.",
      "recall": [
        [
          "Who pays consolidated organization usage?",
          "The management account owner."
        ],
        [
          "AWS-generated vs user-defined tags?",
          "AWS/vendor-defined supported metadata vs customer-defined metadata."
        ],
        [
          "Do tags need activation for cost allocation?",
          "Yes, eligible tag keys must be activated for appropriate billing reporting."
        ]
      ],
      "quiz": [
        {
          "stem": "Which service groups multiple AWS accounts and supports consolidated billing?",
          "options": [
            "AWS Config",
            "AWS Organizations",
            "AWS CloudTrail",
            "Amazon VPC"
          ],
          "correct": [
            1
          ],
          "why": "Organizations supports central account management and consolidated payment."
        },
        {
          "stem": "A finance team wants to track eligible cloud resource costs by project name. Which feature?",
          "options": [
            "Cost allocation tags",
            "Network ACLs",
            "AMI identifiers only",
            "Route 53 hosted zones"
          ],
          "correct": [
            0
          ],
          "why": "Activated cost allocation tags enable project-based attribution."
        },
        {
          "stem": "What should a customer do after applying a user-defined tag to supported resources if they want to use it in cost reporting?",
          "options": [
            "Convert it into an IAM role",
            "Use it as a root password",
            "Activate the applicable cost allocation tag key",
            "Delete the resource"
          ],
          "correct": [
            2
          ],
          "why": "Tag activation enables eligible cost reporting."
        },
        {
          "stem": "Which TWO statements about consolidated billing are correct?",
          "options": [
            "The management account is responsible for consolidated payment",
            "All member-account IAM permissions merge",
            "Every resource becomes publicly accessible",
            "Eligible commitment discounts may be shared according to settings",
            "Zonal RI capacity is automatically shared across every account"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Consolidated payment and eligible billing discount sharing are supported without merging resource/identity boundaries."
        },
        {
          "stem": "Which option is appropriate for detailed organization-wide cost allocation analysis?",
          "options": [
            "AWS WAF",
            "Amazon Lex",
            "Amazon ECR",
            "AWS Cost and Usage Reports"
          ],
          "correct": [
            3
          ],
          "why": "CUR provides detailed billing data for analysis."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Billing, Pricing and Support",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
        },
        {
          "title": "Organizations billing",
          "url": "https://docs.aws.amazon.com/organizations/latest/userguide/pricing.html"
        },
        {
          "title": "Cost allocation tags",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
        },
        {
          "title": "User-defined tags",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/custom-tags.html"
        },
        {
          "title": "Account tags",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/account-tags-cost-allocation.html"
        },
        {
          "title": "RI/Savings Plans discount sharing",
          "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html"
        }
      ],
      "reference": {
        "lead": "A growing company needs to know both who pays the AWS bill and which team caused each cost. Those are separate questions.",
        "tables": [
          {
            "title": "Organizations and billing",
            "headers": [
              "Concept",
              "Meaning"
            ],
            "rows": [
              [
                "Management account",
                "Manages organization and consolidated payment"
              ],
              [
                "Member account",
                "Separate AWS account in the organization"
              ],
              [
                "Organizational unit",
                "Grouping of accounts for organizational structure/controls"
              ],
              [
                "Consolidated billing",
                "Combined payment and cost visibility"
              ],
              [
                "Eligible discount sharing",
                "Apply RI/Savings Plans benefits per settings"
              ],
              [
                "SCP",
                "Permission ceiling, not a grant or billing report"
              ]
            ]
          },
          {
            "title": "Cost allocation",
            "headers": [
              "Tag / tool",
              "Purpose"
            ],
            "rows": [
              [
                "User-defined tag",
                "Customer-owned metadata such as Project"
              ],
              [
                "AWS-generated tag",
                "AWS/vendor-defined supported cost metadata"
              ],
              [
                "Account-level tag",
                "Attribution by organization account"
              ],
              [
                "Cost allocation activation",
                "Make eligible tag keys available in cost reporting"
              ],
              [
                "Cost Explorer",
                "Summarize/filter/group cost data"
              ],
              [
                "CUR / Data Exports",
                "Detailed cost allocation analysis"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Payer",
            "Account responsible for consolidated payment."
          ],
          [
            "Cost allocation tag",
            "Metadata activated for attributing eligible cost/usage."
          ],
          [
            "Showback",
            "Report usage cost to internal teams without necessarily charging them."
          ],
          [
            "Chargeback",
            "Allocate internal financial responsibility for usage."
          ],
          [
            "Shared cost",
            "Cost used by multiple workloads/teams requiring an allocation rule."
          ]
        ],
        "summary": [
          "Organizations groups accounts; consolidated billing combines payment.",
          "Eligible discount sharing depends on settings; capacity is a separate matter.",
          "AWS-generated and user-defined tags must be considered separately and activated where required.",
          "Tagging does not grant IAM access.",
          "Use Cost Explorer and detailed billing reports for attribution; review unallocated costs."
        ],
        "walkthrough": {
          "title": "Attribute cloud spend to teams",
          "steps": [
            [
              "Define",
              "Choose consistent Project, Team and Environment metadata."
            ],
            [
              "Apply",
              "Tag supported resources/accounts through authorized processes."
            ],
            [
              "Activate",
              "Enable applicable cost allocation tag keys in billing."
            ],
            [
              "Analyze",
              "Group expenses in Cost Explorer or detailed reports."
            ],
            [
              "Improve",
              "Investigate untagged/shared costs and refine allocation rules."
            ]
          ],
          "note": "Reporting availability and attribution vary by service and account configuration. Activation and billing data updates may take time."
        }
      }
    },
    {
      "id": "support-resources",
      "title": "AWS Support, technical resources and the Partner Network",
      "minutes": 40,
      "objective": "Identify support options, official technical resources, Trusted Advisor, Health, AWS Trust and Safety, Professional Services and partners (4.3).",
      "sections": [
        {
          "heading": "1. Begin with official self-service resources",
          "paragraphs": [
            "AWS Documentation provides service guides, APIs and configuration references. AWS whitepapers and Well-Architected guidance explain principles and architectural practices. AWS Prescriptive Guidance provides migration and implementation decision guidance. AWS blogs discuss examples and updates; verify older posts against current documentation.",
            "AWS re:Post is a community knowledge and Q&A resource, including AWS Knowledge Center guidance. For a question about how a service behaves, official documentation and appropriate knowledge articles are a sensible starting point. Do not paste private credentials, customer data or confidential logs into public forums."
          ]
        },
        {
          "heading": "2. Current AWS Support plans",
          "paragraphs": [
            "The current CLF-C02 guide and AWS Support documentation list Basic, AWS Business Support+, AWS Enterprise Support and AWS Unified Operations. Basic is included for AWS customers and provides account/billing assistance, self-service resources and service health information; it does not provide the same technical case access as paid plans.",
            "Business Support+ is the current paid baseline recommended by AWS for production workloads, offering technical support access and enhanced features. Enterprise Support adds capabilities and more proactive expert guidance for business-critical workloads. Unified Operations targets mission-critical operations requiring additional resilience and application-specific expertise.",
            "Do not memorize stale lists as current. As checked December 2026, AWS announces the discontinuation of Developer Support, legacy Business Support and Enterprise On-Ramp on January 1, 2027 (these plans remain available in AWS GovCloud (US)). Existing eligible customers may still encounter older plans during transition. Confirm current plan terms and pricing on AWS; do not purchase support for this study course.",
            "AWS's transition notice also covers Enterprise On-Ramp: customers transition to Enterprise Support during 2026 or by the announced end of support on January 1, 2027. Developer Support, legacy Business Support and Enterprise On-Ramp remain available in AWS GovCloud (US). The current English exam guide prioritizes Basic, Business Support+, Enterprise Support and Unified Operations."
          ]
        },
        {
          "heading": "3. Support cases and health",
          "paragraphs": [
            "AWS Support Center is the interface for creating and managing eligible support cases. Technical case response targets depend on severity, support plan and current terms; a response target is not a guarantee that the issue is resolved within that time. Provide concise problem descriptions, affected resources, timestamps and relevant sanitized evidence.",
            "AWS Health Dashboard and Health API provide AWS service-event information and supported account-specific impact. Trusted Advisor provides best-practice checks and recommendations, with access depending on plan and capability. Neither replaces monitoring your own application."
          ]
        },
        {
          "heading": "4. AWS partners and professional guidance",
          "paragraphs": [
            "The AWS Partner Network (APN) includes organizations such as independent software vendors (ISVs) and system integrators that build products and provide consulting/implementation services. Partners may gain access to training, certification, events and other program benefits, subject to eligibility. Select a partner based on verified capabilities, terms and project needs.",
            "AWS Marketplace provides a catalog for discovering, procuring and managing eligible third-party software, data and services. Marketplace capabilities can help procurement governance, entitlements and cost management. Third-party purchases may create charges and separate terms; Marketplace is not a blanket free software library.",
            "AWS Professional Services can provide structured engagements for transformation and implementation. AWS solutions architects can offer architecture guidance appropriate to their role and relationship. Distinguish assistance and advisory services from the customer's own responsibility to implement and operate the workload.",
            "Partner benefits can include training, certification support, partner events and eligible volume-based commercial incentives. Benefits depend on program membership, path, agreements and eligibility; they are not a guaranteed discount for every partner or customer. Enterprise On-Ramp appears in older support materials and should be recognized as a legacy offering, not an additional tier in the current guide's four-option list."
          ]
        },
        {
          "heading": "5. Report abuse appropriately",
          "paragraphs": [
            "AWS Trust and Safety handles reports of suspected abuse involving AWS resources, such as malicious traffic or spam. It is not the normal support route for a routine application configuration question. Use official abuse-reporting mechanisms and provide relevant evidence without exposing private credentials.",
            "For your own service incident, use internal incident response, workload telemetry, AWS Health and eligible AWS Support channels. For study, prioritize selecting the correct resource and understanding the current support plan tiers, rather than memorizing prices that may change."
          ]
        }
      ],
      "example": "A production API becomes unavailable. The team checks its telemetry, AWS Health and recent changes. If assistance is needed it opens an eligible technical case with the appropriate severity. A different team researching a service starts with official documentation or re:Post rather than paying for a support upgrade.",
      "trap": "Do not use obsolete support tiers as the current exam answer. Response time is not guaranteed resolution time. Trusted Advisor does not automatically remediate every issue. AWS Trust and Safety is not an ordinary architecture consulting team.",
      "interview": "Describe how an engineering team handles a production incident and decides when to escalate to a cloud provider. Include evidence quality, impact, communication, support plan constraints and post-incident learning.",
      "recall": [
        [
          "Current listed Support plans?",
          "Basic, Business Support+, Enterprise Support, Unified Operations."
        ],
        [
          "Health Dashboard vs Trusted Advisor?",
          "AWS service events/resource impact vs best-practice checks."
        ],
        [
          "Where to obtain third-party AWS-compatible products?",
          "AWS Marketplace."
        ]
      ],
      "quiz": [
        {
          "stem": "Which AWS Support option is included for AWS customers and provides self-service and account/billing assistance?",
          "options": [
            "AWS Unified Operations",
            "AWS Enterprise Support",
            "Basic Support",
            "AWS Business Support+"
          ],
          "correct": [
            2
          ],
          "why": "Basic is included for customers and has baseline account/billing and self-service resources."
        },
        {
          "stem": "Which current plan is positioned by AWS as paid baseline production-workload support?",
          "options": [
            "Basic Support",
            "AWS Business Support+",
            "Legacy Developer Support",
            "AWS Organizations"
          ],
          "correct": [
            1
          ],
          "why": "Business Support+ is the current AWS-recommended baseline paid production support plan."
        },
        {
          "stem": "Which resource helps customers understand relevant AWS service events and account-specific impacts where supported?",
          "options": [
            "AWS Health Dashboard",
            "Amazon SES",
            "AWS Pricing Calculator",
            "Amazon ECR"
          ],
          "correct": [
            0
          ],
          "why": "Health provides service-event and relevant impact information."
        },
        {
          "stem": "Which TWO resources help with official guidance and third-party software procurement respectively?",
          "options": [
            "AWS Prescriptive Guidance",
            "AWS WAF",
            "AWS Marketplace",
            "Amazon EC2 instance store",
            "Amazon SQS"
          ],
          "correct": [
            0,
            2
          ],
          "why": "Prescriptive Guidance provides technical guidance; Marketplace supports third-party procurement."
        },
        {
          "stem": "Where should a person report suspected abuse of AWS-hosted resources using official channels?",
          "options": [
            "AWS Cost Explorer",
            "AWS CodePipeline",
            "Amazon Route 53",
            "AWS Trust and Safety"
          ],
          "correct": [
            3
          ],
          "why": "AWS Trust and Safety handles reports of suspected abuse of AWS resources."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Billing, Pricing and Support",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html"
        },
        {
          "title": "AWS Support plans",
          "url": "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html"
        },
        {
          "title": "Current plan comparison",
          "url": "https://aws.amazon.com/premiumsupport/plans/"
        },
        {
          "title": "AWS re:Post",
          "url": "https://repost.aws/"
        },
        {
          "title": "AWS Prescriptive Guidance",
          "url": "https://aws.amazon.com/prescriptive-guidance/"
        },
        {
          "title": "AWS Partners",
          "url": "https://aws.amazon.com/partners/"
        },
        {
          "title": "AWS Marketplace",
          "url": "https://aws.amazon.com/marketplace/"
        },
        {
          "title": "Report AWS abuse",
          "url": "https://aws.amazon.com/premiumsupport/knowledge-center/report-aws-abuse/"
        },
        {
          "title": "AWS Professional Services",
          "url": "https://aws.amazon.com/professional-services/"
        },
        {
          "title": "AWS Support FAQ and transition details",
          "url": "https://aws.amazon.com/premiumsupport/faqs/"
        },
        {
          "title": "AWS Support legacy plans transition notice",
          "url": "https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html"
        }
      ],
      "reference": {
        "lead": "Different questions need different sources: product documentation for how a service works, Support for a case, Health for AWS events and partners for implementation assistance.",
        "tables": [
          {
            "title": "Support options (current review)",
            "headers": [
              "Plan",
              "Primary fit"
            ],
            "rows": [
              [
                "Basic",
                "Included account/billing help and self-service resources"
              ],
              [
                "Business Support+",
                "Paid technical support and enhanced production-workload assistance"
              ],
              [
                "Enterprise Support",
                "Business-critical workloads and more proactive expert guidance"
              ],
              [
                "Unified Operations",
                "Mission-critical operations and enhanced application-specific assistance"
              ],
              [
                "Developer / legacy Business / Enterprise On-Ramp",
                "Discontinue January 1, 2027 outside AWS GovCloud (US); transition terms vary"
              ]
            ]
          },
          {
            "title": "Choose the resource",
            "headers": [
              "Need",
              "Resource"
            ],
            "rows": [
              [
                "Official service usage / API behavior",
                "AWS Documentation"
              ],
              [
                "Architecture/migration guidance",
                "Well-Architected / AWS Prescriptive Guidance"
              ],
              [
                "Community Q&A and knowledge articles",
                "AWS re:Post / Knowledge Center"
              ],
              [
                "Create eligible case",
                "AWS Support Center"
              ],
              [
                "AWS events and resource impact",
                "AWS Health Dashboard / API"
              ],
              [
                "Best-practice recommendations",
                "Trusted Advisor"
              ],
              [
                "Report suspected AWS resource abuse",
                "AWS Trust and Safety"
              ],
              [
                "Procure third-party software/services",
                "AWS Marketplace"
              ],
              [
                "Structured consulting/implementation",
                "AWS Professional Services / qualified AWS Partners"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Support case",
            "Request for eligible assistance through AWS Support."
          ],
          [
            "Severity",
            "Reported business impact used in support case handling."
          ],
          [
            "TAM",
            "Technical Account Manager; proactive guidance role under applicable offerings."
          ],
          [
            "APN",
            "AWS Partner Network."
          ],
          [
            "ISV",
            "Independent software vendor."
          ],
          [
            "Entitlement",
            "Authorized right to use a purchased/subscribed product or capability."
          ]
        ],
        "summary": [
          "Use the current support plan list: Basic, Business Support+, Enterprise Support and Unified Operations.",
          "Developer, legacy Business and Enterprise On-Ramp end January 1, 2027 outside AWS GovCloud (US).",
          "Support Center manages cases; Health describes AWS events; Trusted Advisor offers recommendations.",
          "Use official documentation, Prescriptive Guidance and re:Post appropriately.",
          "Marketplace and partners provide eligible products/services; report suspected abuse to Trust and Safety."
        ],
        "walkthrough": {
          "title": "Find the correct assistance",
          "steps": [
            [
              "Identify",
              "Determine whether the problem is learning, service impact, billing, application issue or suspected abuse."
            ],
            [
              "Self-service",
              "Check relevant documentation and knowledge articles."
            ],
            [
              "Provider events",
              "Inspect AWS Health if a provider event may be involved."
            ],
            [
              "Escalate",
              "Use eligible Support Center cases or appropriate Trust and Safety channel."
            ],
            [
              "Follow up",
              "Document findings and apply authorized improvements."
            ]
          ],
          "note": "Support benefits, prices and availability can change. The lesson reflects official documentation checked December 2026; recheck before booking the exam."
        }
      }
    }
  ],
  "checkpoint": [
    {
      "stem": "An EC2 fleet's expected usage is uncertain and it cannot tolerate interruptions. Which purchasing option is appropriate without a long-term commitment?",
      "options": [
        "Spot",
        "On-Demand",
        "Standard RI",
        "EC2 Instance Savings Plans"
      ],
      "correct": [
        1
      ],
      "why": "On-Demand avoids the long-term commitment and Spot interruption model."
    },
    {
      "stem": "Which TWO purchasing constructs can reserve matching capacity in a particular Availability Zone?",
      "options": [
        "Zonal RI",
        "Compute Savings Plans",
        "On-Demand Capacity Reservation",
        "Regional RI",
        "Spot"
      ],
      "correct": [
        0,
        2
      ],
      "why": "Zonal RIs and Capacity Reservations provide AZ-specific capacity reservation benefits."
    },
    {
      "stem": "A team wants a flexible compute discount across eligible EC2, Fargate and Lambda usage. Which option?",
      "options": [
        "Dedicated Instance",
        "Zonal RI only",
        "Compute Savings Plans",
        "EC2 instance store"
      ],
      "correct": [
        2
      ],
      "why": "Compute Savings Plans support broad eligible compute usage."
    },
    {
      "stem": "Which cost tool is appropriate to model a new architecture before creating resources?",
      "options": [
        "AWS Config",
        "AWS CloudTrail",
        "AWS Artifact",
        "AWS Pricing Calculator"
      ],
      "correct": [
        3
      ],
      "why": "Pricing Calculator estimates planned costs."
    },
    {
      "stem": "A manager wants an alert when forecast monthly spending reaches a threshold. Which tool?",
      "options": [
        "AWS Budgets",
        "Amazon ECR",
        "AWS Directory Service",
        "Amazon VPC"
      ],
      "correct": [
        0
      ],
      "why": "Budgets supports forecast threshold notifications."
    },
    {
      "stem": "Which statement about an S3 class transition is correct?",
      "options": [
        "Every transition has no charges",
        "Storage class selection should consider retrieval, requests and minimum storage duration",
        "All Glacier classes allow immediate retrieval",
        "One Zone-IA stores in all Regions"
      ],
      "correct": [
        1
      ],
      "why": "Total cost includes access and retention behavior, not just storage."
    },
    {
      "stem": "Which TWO mechanisms support organization cost attribution and consolidated payment?",
      "options": [
        "AWS WAF",
        "Cost allocation tags",
        "Amazon Polly",
        "AWS Organizations",
        "Amazon EFS"
      ],
      "correct": [
        1,
        3
      ],
      "why": "Cost allocation tags help attribute eligible spend and Organizations enables consolidated billing."
    },
    {
      "stem": "A customer needs a structured way to purchase an eligible third-party software product on AWS. Which service?",
      "options": [
        "AWS CloudTrail",
        "Amazon Route 53",
        "AWS Marketplace",
        "AWS Artifact"
      ],
      "correct": [
        2
      ],
      "why": "Marketplace supports discovery and procurement of eligible third-party offerings."
    },
    {
      "stem": "A team wants to investigate provider-side service events during an incident. Which resource?",
      "options": [
        "AWS Health Dashboard",
        "AWS Cost Explorer",
        "AWS KMS",
        "AWS Batch"
      ],
      "correct": [
        0
      ],
      "why": "Health provides AWS service event information."
    },
    {
      "stem": "What is an important limitation of a budget notification?",
      "options": [
        "It guarantees instantaneous resource shutdown",
        "It is identical to purchasing Reserved Instances",
        "It removes the need for access controls",
        "It is not a guaranteed universal spending cap"
      ],
      "correct": [
        3
      ],
      "why": "Budget notifications may arrive after spending occurs; they do not guarantee a hard cap."
    }
  ]
};
