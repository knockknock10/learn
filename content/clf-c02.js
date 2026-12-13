/* Original learning material. Source links are included per lesson. */
const CLF_CURRICULUM = {
  "course": "aws/cloud-practitioner",
  "version": 1,
  "weeks": [
    {
      "id": "week-1",
      "title": "Cloud fundamentals",
      "summary": "Cloud value, global infrastructure, resilience, economics, architecture principles and adoption.",
      "topics": [
        {
          "id": "cloud-basics",
          "title": "Cloud computing from zero",
          "minutes": 35,
          "objective": "Explain the cloud value proposition, the service models and when cloud resources are useful. (1.1, 3.1)",
          "sections": [
            {
              "heading": "Before the cloud",
              "paragraphs": [
                "Imagine your team needs a website and a database. Traditionally, you buy or lease servers, arrange power and cooling, install an operating system, deploy software and keep spare capacity for demand spikes. Even unused equipment costs money.",
                "Cloud computing lets you provision computing resources such as virtual machines, storage and managed databases through a provider's APIs, console or tools. You can request capacity when required and release it afterward. The hardware still exists; someone else operates the physical facilities."
              ]
            },
            {
              "heading": "Why businesses adopt cloud",
              "paragraphs": [
                "Provision resources quickly, experiment without procuring hardware, and deploy nearer to customers. Sharing large-scale infrastructure can lower unit costs. Usage-based pricing converts many upfront infrastructure purchases into ongoing operating costs.",
                "Elastic resources help avoid committing to an inaccurate capacity forecast. The provider takes over physical data-center work, freeing teams to focus on their applications. These benefits require good engineering and cost management; moving to cloud does not guarantee savings or availability."
              ]
            },
            {
              "heading": "Service models: where your responsibility ends",
              "paragraphs": [
                "IaaS (infrastructure as a service): rent compute, network and storage. With a typical Amazon EC2 virtual machine, the customer manages the guest OS and application; AWS manages the physical infrastructure.",
                "PaaS (platform as a service): use a managed application platform that takes care of more infrastructure and runtime operations. Your team supplies application code, configuration and data. AWS Elastic Beanstalk is a managed deployment platform example; underlying resources and responsibilities still matter.",
                "SaaS (software as a service): consume a ready-to-use application, such as hosted email. You configure access and use the software rather than operating its runtime. SaaS customers remain responsible for appropriate access and data handling."
              ]
            },
            {
              "heading": "Deployment models",
              "paragraphs": [
                "Public cloud uses provider-operated resources offered to many customers with logical isolation. Private cloud is dedicated to one organization and can be operated on-premises or elsewhere. Hybrid cloud integrates cloud services with an existing environment. Multi-cloud uses more than one cloud provider. These are deployment choices, not service models."
              ]
            }
          ],
          "example": "Your campus project needs a backend for one month. Instead of purchasing a physical server, use a temporary cloud resource, configure access, deploy the app, monitor usage and delete resources afterward. Managed hosting can reduce maintenance, but you still own application correctness and access control.",
          "trap": "Do not confuse public cloud with publicly accessible data. Do not assume cloud means free, automatically secure, or automatically highly available. Public/private/hybrid describe deployment; IaaS/PaaS/SaaS describe what is managed.",
          "interview": "Explain to an interviewer why a startup might choose a managed platform instead of a virtual machine, and why a company with custom OS requirements might make the opposite choice. Discuss ownership, time to market, cost and operational effort.",
          "recall": [
            [
              "What is cloud computing?",
              "On-demand access to computing resources over a network, often billed by usage."
            ],
            [
              "IaaS vs PaaS vs SaaS?",
              "Infrastructure control, managed application platform, ready-to-use application, respectively."
            ],
            [
              "What is hybrid cloud?",
              "An integrated combination of an existing environment and cloud resources."
            ]
          ],
          "quiz": [
            {
              "stem": "A small team wants to run an existing application with a custom guest operating system. Which model fits best?",
              "options": [
                "SaaS",
                "IaaS",
                "PaaS",
                "A hosted email service"
              ],
              "correct": [
                1
              ],
              "why": "IaaS provides virtual infrastructure and control over the guest operating system; a managed platform or SaaS abstracts more of that control."
            },
            {
              "stem": "Which two outcomes are typical benefits of cloud adoption? Select TWO.",
              "options": [
                "Eliminating all security responsibilities",
                "Provisioning resources without purchasing servers",
                "Guaranteed lower cost for every workload",
                "Expanding infrastructure capacity as demand grows",
                "Eliminating every network dependency"
              ],
              "correct": [
                1,
                3
              ],
              "why": "On-demand provisioning and the ability to adjust capacity are benefits. Customers still have security duties, costs depend on usage and architecture, and network dependencies remain."
            },
            {
              "stem": "An organization integrates its on-premises database with an application running in AWS. Which deployment model does this describe?",
              "options": [
                "Private cloud only",
                "Hybrid cloud",
                "SaaS",
                "Multi-cloud necessarily"
              ],
              "correct": [
                1
              ],
              "why": "Hybrid combines existing infrastructure and cloud resources. Multi-cloud specifically involves more than one cloud provider."
            },
            {
              "stem": "A business uses a provider-managed web email application without deploying its own code. Which service model best describes it?",
              "options": [
                "IaaS",
                "Private cloud",
                "SaaS",
                "Bare metal"
              ],
              "correct": [
                2
              ],
              "why": "SaaS delivers a complete application for consumption rather than infrastructure for hosting your own application."
            },
            {
              "stem": "A team can create a test environment in minutes instead of waiting weeks for hardware delivery. Which benefit is most directly demonstrated?",
              "options": [
                "Agility",
                "Data sovereignty",
                "Fault isolation",
                "Reserved pricing"
              ],
              "correct": [
                0
              ],
              "why": "Agility is the ability to provision and experiment quickly; the other choices refer to different properties."
            }
          ],
          "sources": [
            {
              "title": "CLF-C02 — Cloud Concepts",
              "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
            },
            {
              "title": "AWS — six advantages of cloud computing",
              "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
            },
            {
              "title": "AWS — cloud computing models",
              "url": "https://aws.amazon.com/types-of-cloud-computing/"
            }
          ]
        },
        {
          "id": "global-infrastructure",
          "title": "Regions, AZs and edge locations",
          "minutes": 30,
          "objective": "Distinguish Regions, Availability Zones and edge delivery; choose a location based on requirements. (1.1, 3.2)",
          "sections": [
            {
              "heading": "Region",
              "paragraphs": [
                "An AWS Region is a distinct geographic area that contains multiple Availability Zones. When creating a regional resource, select a Region according to latency, applicable data-location requirements, service availability and price. Resources and data are not automatically copied to every Region."
              ]
            },
            {
              "heading": "Availability Zone (AZ)",
              "paragraphs": [
                "An AZ is a physically separated fault-isolation location within a Region, composed of one or more data centers. AZs in a Region are connected by high-speed private networking. Deploying redundant application instances across AZs reduces dependence on a single location, provided routing and data architecture also tolerate the failure.",
                "A Region is not a single data center. Two instances in one AZ can still share a failure domain. Cross-Region architecture is a separate decision, commonly involving disaster recovery, geographic reach or regulatory constraints."
              ]
            },
            {
              "heading": "Edge locations and content delivery",
              "paragraphs": [
                "Edge locations bring network services closer to users. Amazon CloudFront is a content delivery network (CDN) that can cache eligible content at edge locations. On a cache hit, content is delivered without going all the way to the origin. A miss requires fetching from an origin such as an S3 bucket or an HTTP application.",
                "Edge locations are not interchangeable with Regions or AZs. A CDN does not make the origin database globally replicated, and dynamic traffic may still require a trip to the origin."
              ]
            },
            {
              "heading": "How to choose",
              "paragraphs": [
                "For an India-facing app, start by checking suitable Regions, legal and organizational constraints, supported services, latency measurements and estimated cost. For resilience, design across fault domains; for global static-content latency, consider a CDN. Multi-Region is not always needed: it adds replication, consistency and operational complexity."
              ]
            }
          ],
          "example": "An online store serves customers in India and Europe. Host the application in a suitable Region, deploy app servers across multiple AZs, and use CloudFront to deliver cacheable product images closer to users. This solves different problems: AZ redundancy improves resilience; edge caching reduces repeated origin fetches.",
          "trap": "Region ≠ AZ ≠ edge location. Multi-AZ improves availability within a Region; multi-Region is a separate strategy. CloudFront caches content, not an entire application's database.",
          "interview": "Draw a request path: browser → CDN edge → origin load balancer → application instances in two AZs → database. Explain what happens during a cache miss and during one AZ outage. This is a useful system-design foundation, not a CLF-C02 architecture requirement.",
          "recall": [
            [
              "Region vs AZ?",
              "Region is a geographic area; AZ is an isolated infrastructure location inside it."
            ],
            [
              "What does CloudFront primarily provide?",
              "Content delivery through a distributed edge network, including caching eligible content."
            ],
            [
              "Four considerations for choosing a Region?",
              "Latency, compliance/data location, service availability and cost."
            ]
          ],
          "quiz": [
            {
              "stem": "A company wants to reduce exposure to a single Availability Zone outage. Which approach is most suitable?",
              "options": [
                "Two instances in the same AZ",
                "Application instances across multiple AZs with fault-tolerant routing",
                "A larger single instance",
                "CloudFront alone"
              ],
              "correct": [
                1
              ],
              "why": "Redundant instances across separate fault domains plus routing can maintain service after an AZ failure."
            },
            {
              "stem": "Which AWS service is designed to deliver cacheable website content from locations closer to users?",
              "options": [
                "Amazon EBS",
                "Amazon RDS",
                "Amazon CloudFront",
                "AWS IAM"
              ],
              "correct": [
                2
              ],
              "why": "CloudFront is AWS's CDN; EBS is block storage, RDS is managed relational database hosting, and IAM manages access."
            },
            {
              "stem": "A company must store its data in a permitted jurisdiction. Which infrastructure choice should be evaluated first?",
              "options": [
                "AWS Region",
                "EC2 instance family",
                "CloudFront cache duration",
                "IAM group"
              ],
              "correct": [
                0
              ],
              "why": "Region selection is a primary geographic data-location decision; service-specific residency and replication settings also matter."
            },
            {
              "stem": "Which two statements accurately distinguish AWS infrastructure concepts? Select TWO.",
              "options": [
                "Every AZ is an independent Region",
                "A Region contains multiple AZs",
                "A CDN automatically replicates all database writes",
                "AZs provide distinct fault-isolation locations",
                "Every workload automatically runs in all Regions"
              ],
              "correct": [
                1,
                3
              ],
              "why": "Regions contain AZs; AZs are separate infrastructure failure domains. CDN caching is not general database replication, and resources are not automatically global."
            },
            {
              "stem": "A visitor requests an image that is not currently in a CloudFront edge cache. What typically happens?",
              "options": [
                "The origin is contacted to retrieve the content",
                "The user's request is sent to an IAM user",
                "A new AWS Region is created",
                "The image must be manually copied to the edge"
              ],
              "correct": [
                0
              ],
              "why": "On a cache miss CloudFront obtains the response from an appropriate cache/origin path, subject to its configuration."
            }
          ],
          "sources": [
            {
              "title": "CLF-C02 — Cloud Concepts",
              "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
            },
            {
              "title": "AWS — Regions and Availability Zones",
              "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
            },
            {
              "title": "Amazon CloudFront developer guide",
              "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
            }
          ]
        },
        {
          "id": "resilience-scaling",
          "title": "Elasticity, scalability and availability",
          "minutes": 35,
          "objective": "Distinguish capacity, availability, fault tolerance and disaster recovery. (1.1)",
          "sections": [
            {
              "heading": "Scalability",
              "paragraphs": [
                "Scalability is a system's ability to accommodate increased workload by adding resources. Vertical scaling (scale up) adds resources to an individual machine. Horizontal scaling (scale out) adds machines or workers. Scaling down/in removes capacity. Horizontal scaling often requires stateless application instances or carefully designed shared state."
              ]
            },
            {
              "heading": "Elasticity",
              "paragraphs": [
                "Elasticity is adjusting provisioned resources to changing demand over time, including releasing capacity when demand drops. A configured EC2 Auto Scaling group can adjust instance count based on policies and metrics. Elasticity is not synonymous with infinite capacity: quotas, warm-up time and downstream bottlenecks matter."
              ]
            },
            {
              "heading": "Availability, fault tolerance, recovery",
              "paragraphs": [
                "Availability is the extent to which a service can be used when required. Redundancy and health checks can help minimize downtime. Fault tolerance means continuing operation despite component failure, within the failures the design anticipates. Disaster recovery concerns restoring service after a major disruption.",
                "RTO (recovery time objective) is the target maximum restoration duration; RPO (recovery point objective) is the target maximum tolerable data-loss window measured in time. Backups support recovery, but a backup by itself does not keep a service online."
              ]
            },
            {
              "heading": "Distribute load and remove bottlenecks",
              "paragraphs": [
                "A load balancer routes incoming traffic among healthy targets. Auto Scaling changes target capacity; a load balancer alone does not add servers. An application may have elastic compute but a saturated database; always examine the whole request path."
              ]
            }
          ],
          "example": "A ticket-booking service normally needs 2 workers but sees a 10× surge at launch. Horizontal scaling may add workers; elasticity removes them after traffic normalizes. Spread workers across AZs and route away from unhealthy targets. If the database is the bottleneck, adding workers alone may worsen pressure.",
          "trap": "Scalability handles growth; elasticity adjusts to changing demand. High availability reduces downtime; disaster recovery restores after disruption. Neither backups nor a load balancer alone guarantees uptime.",
          "interview": "Given a service with unpredictable traffic, explain why you would separate stateless application instances from durable state. Discuss load distribution, metrics, database capacity and failure handling before suggesting more servers.",
          "recall": [
            [
              "Scalability vs elasticity?",
              "Scalability handles growth; elasticity adjusts resources to current demand, including scale-in."
            ],
            [
              "Load balancing vs Auto Scaling?",
              "A load balancer distributes traffic; Auto Scaling changes capacity."
            ],
            [
              "RTO vs RPO?",
              "RTO targets restoration time; RPO targets the tolerable data-loss window."
            ]
          ],
          "quiz": [
            {
              "stem": "A retailer increases capacity before a sale and removes it automatically after traffic drops. Which cloud property is best illustrated?",
              "options": [
                "Durability",
                "Elasticity",
                "Data residency",
                "Encryption"
              ],
              "correct": [
                1
              ],
              "why": "Elasticity matches available capacity to changing demand and releases it when not needed."
            },
            {
              "stem": "A team replaces one server with a server that has more CPU and RAM. What kind of scaling is this?",
              "options": [
                "Horizontal scaling",
                "Vertical scaling",
                "Multi-Region replication",
                "Load balancing"
              ],
              "correct": [
                1
              ],
              "why": "Adding resources to one machine is vertical scaling; horizontal scaling adds machines."
            },
            {
              "stem": "Which two measures help an application remain available after a single application server fails? Select TWO.",
              "options": [
                "Run redundant instances",
                "Use only a larger instance",
                "Route traffic to healthy instances",
                "Keep a backup with no restore process",
                "Disable health monitoring"
              ],
              "correct": [
                0,
                2
              ],
              "why": "Redundancy plus health-aware routing can keep the application serving requests when one instance fails."
            },
            {
              "stem": "A disaster recovery plan targets at most 15 minutes of lost data. Which term describes this target?",
              "options": [
                "RTO",
                "RPO",
                "Throughput",
                "Latency"
              ],
              "correct": [
                1
              ],
              "why": "RPO is the acceptable data-loss window in time; RTO concerns restoration duration."
            },
            {
              "stem": "An application adds web servers but response time remains slow because its database is saturated. What is the best explanation?",
              "options": [
                "The database is a remaining bottleneck",
                "Elasticity eliminates database limits",
                "A CDN always increases write capacity",
                "Horizontal scaling means adding CPU to the database"
              ],
              "correct": [
                0
              ],
              "why": "Scaling one tier does not remove bottlenecks in another tier. Examine the system end to end."
            }
          ],
          "sources": [
            {
              "title": "CLF-C02 — Cloud Concepts",
              "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
            },
            {
              "title": "AWS — six advantages of cloud computing",
              "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
            },
            {
              "title": "AWS Well-Architected Framework",
              "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
            },
            {
              "title": "Amazon EC2 Auto Scaling",
              "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
            }
          ]
        },
        {
          "id": "cloud-economics",
          "title": "Cloud economics and cost decisions",
          "minutes": 35,
          "objective": "Understand fixed and variable costs, rightsizing, economies of scale, automation and licensing. (1.4)",
          "sections": [
            {
              "heading": "Fixed versus variable",
              "paragraphs": [
                "Purchasing servers requires capital expenditure (CapEx), often before the equipment is needed. Cloud usage is commonly operating expenditure (OpEx) that varies with consumption. Some commitments and enterprise arrangements also create fixed obligations; accounting treatment depends on the organization and arrangement.",
                "Total cost of ownership (TCO) compares more than hardware or monthly VM rates: include licenses, maintenance, people, electricity, facilities, networking, migration and operating expenses. Compare equivalent workload requirements over the same period."
              ]
            },
            {
              "heading": "Economies of scale and rightsizing",
              "paragraphs": [
                "A provider can aggregate demand and purchase/operate infrastructure at scale. This can reduce per-unit costs. Rightsizing means matching the resource type and size to measured workload requirements instead of automatically choosing oversized resources. Preserve necessary performance and resilience."
              ]
            },
            {
              "heading": "Licensing and automation",
              "paragraphs": [
                "BYOL (bring your own license) means using eligible existing software licenses under their terms. License-included options bundle license charges into service pricing. Check eligibility, restrictions and support before choosing.",
                "Infrastructure automation and repeatable deployments reduce manual effort and configuration drift. Automating shutdown of unused development resources can cut avoidable spending; idle storage, snapshots, networking and logging may still cost money."
              ]
            },
            {
              "heading": "Pricing intuition",
              "paragraphs": [
                "Pay-as-you-go reduces the need for large upfront hardware purchases. Commitments may reduce effective cost for predictable usage but trade away flexibility. Interruptible capacity may suit fault-tolerant batch jobs, not workloads unable to withstand interruption. Detailed AWS pricing options come in Week 5."
              ]
            }
          ],
          "example": "Illustrative calculation (not actual AWS pricing): a VM costs $0.10 per hour. Running 24×30 hours costs $72; using it 8 hours per weekday for 22 days costs $17.60, before storage, networking and taxes. Difference: $54.40. The lesson is to match uptime to requirements, not assume all charges stop with compute.",
          "trap": "Cloud is not always cheaper. Rightsizing is not just selecting the smallest resource. Stopping an instance is not the same as deleting all billable resources. BYOL is subject to license terms.",
          "interview": "In an interview, explain how you would reduce a service's cloud bill without damaging reliability: inspect usage, identify idle resources, measure CPU/memory and latency, rightsize, review commitments and track cost per request.",
          "recall": [
            [
              "What is rightsizing?",
              "Match resource type and size to measured demand and performance needs."
            ],
            [
              "Why compare TCO?",
              "It includes the whole cost of owning and operating equivalent systems, not just compute price."
            ],
            [
              "BYOL vs license included?",
              "BYOL uses eligible existing licenses; license-included pricing bundles the license."
            ]
          ],
          "quiz": [
            {
              "stem": "A company moves from buying servers upfront to paying for compute hours as used. Which shift is illustrated?",
              "options": [
                "Variable expense toward fixed expense",
                "Fixed expense toward variable expense",
                "Revenue toward capital expenditure",
                "Availability toward durability"
              ],
              "correct": [
                1
              ],
              "why": "Usage-based cloud spending can replace some fixed upfront infrastructure purchases with variable operating expense."
            },
            {
              "stem": "Monitoring shows an oversized VM has persistently low utilization and can meet requirements with a smaller configuration. What action is appropriate?",
              "options": [
                "Rightsizing",
                "Multi-Region migration",
                "Repurchasing software",
                "Increasing retention indefinitely"
              ],
              "correct": [
                0
              ],
              "why": "Rightsizing uses measured workload needs to choose appropriately sized resources."
            },
            {
              "stem": "A fictional service charges $0.20 per hour. It runs 100 hours in one month. Ignoring all other fees, what is the compute cost?",
              "options": [
                "$5",
                "$20",
                "$50",
                "$200"
              ],
              "correct": [
                1
              ],
              "why": "100 × $0.20 = $20. This is a hypothetical calculation, not an actual service price."
            },
            {
              "stem": "Which two items should be included when comparing on-premises and cloud TCO? Select TWO.",
              "options": [
                "Only the cloud VM list price",
                "Hardware maintenance and staff effort",
                "The unrelated value of the company's logo",
                "Software licensing and networking costs",
                "Only the first day of usage"
              ],
              "correct": [
                1,
                3
              ],
              "why": "A meaningful TCO includes maintenance, labor, licensing and networking as well as infrastructure costs over a comparable period."
            },
            {
              "stem": "A company has eligible existing software licenses and wants to use them in a cloud environment. Which approach should it evaluate?",
              "options": [
                "License included only",
                "BYOL",
                "CloudFront caching",
                "Horizontal scaling"
              ],
              "correct": [
                1
              ],
              "why": "Bring your own license may reuse eligible licenses under their terms; license-included pricing bundles a new license charge."
            }
          ],
          "sources": [
            {
              "title": "CLF-C02 — Cloud Concepts",
              "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
            },
            {
              "title": "AWS — six advantages of cloud computing",
              "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
            }
          ]
        },
        {
          "id": "well-architected",
          "title": "AWS Well-Architected Framework",
          "minutes": 35,
          "objective": "Identify the six pillars and distinguish the qualities they address. (1.2)",
          "sections": [
            {
              "heading": "What is the framework?",
              "paragraphs": [
                "The AWS Well-Architected Framework helps teams evaluate architecture decisions against best practices. It is a review and improvement method, not a service that automatically fixes an application. The current framework continues to use six pillars."
              ]
            },
            {
              "heading": "Operational excellence and security",
              "paragraphs": [
                "Operational excellence: develop and operate workloads effectively, observe behavior and improve procedures. Examples include runbooks, monitoring, small reversible changes and learning from incidents.",
                "Security: protect data, identities, infrastructure and workloads. Examples include least privilege, encryption, detecting suspicious events and preparing incident response."
              ]
            },
            {
              "heading": "Reliability and performance efficiency",
              "paragraphs": [
                "Reliability: ensure a workload performs its intended function correctly and consistently; prepare for and recover from failure. Examples include redundancy, recovery testing and controlled change.",
                "Performance efficiency: select and use computing resources effectively to meet performance requirements as workload and technology evolve. Examples include load testing, choosing suitable resource types and monitoring bottlenecks."
              ]
            },
            {
              "heading": "Cost optimization and sustainability",
              "paragraphs": [
                "Cost optimization: deliver required business value without unnecessary expenditure. Examples include eliminating idle resources and choosing cost-effective capacity.",
                "Sustainability: reduce environmental impacts associated with workloads. Examples include improving utilization, minimizing unnecessary resource consumption and using efficient software and hardware."
              ]
            },
            {
              "heading": "Trade-offs and overlap",
              "paragraphs": [
                "One action may support several pillars. A smaller appropriately sized instance can improve cost and sustainability; health checks can support operational excellence and reliability. On exam questions, identify the stated primary objective rather than matching a keyword blindly."
              ]
            }
          ],
          "example": "For a payment API: implement limited access (security); redundant instances and tested restores (reliability); dashboards and deployment runbooks (operational excellence); latency testing (performance efficiency); remove wasted resources (cost optimization); reduce needless processing (sustainability).",
          "trap": "Reliability asks whether the workload continues working correctly; performance efficiency asks whether it meets performance needs efficiently. Cost focuses on expenditure and value; sustainability focuses on environmental impact. Do not assume actions belong to exactly one pillar.",
          "interview": "Review your own backend as if it were a production service. For each pillar, name one measurable risk, one improvement and the trade-off. This is more useful than merely reciting six names.",
          "recall": [
            [
              "Name the six pillars.",
              "Operational excellence, security, reliability, performance efficiency, cost optimization, sustainability."
            ],
            [
              "Reliability vs operational excellence?",
              "Reliability concerns correct continuous operation and recovery; operational excellence focuses on operating and improving the workload effectively."
            ],
            [
              "Cost optimization vs sustainability?",
              "Cost optimization targets expenditure and value; sustainability targets environmental impact."
            ]
          ],
          "quiz": [
            {
              "stem": "A team tests restoring data after a simulated infrastructure failure. Which pillar is the primary focus?",
              "options": [
                "Cost optimization",
                "Reliability",
                "Sustainability",
                "Performance efficiency"
              ],
              "correct": [
                1
              ],
              "why": "Recovery testing checks that the system can recover as intended after a disruption."
            },
            {
              "stem": "A team implements least-privilege access for application roles. Which pillar is most directly addressed?",
              "options": [
                "Security",
                "Operational excellence",
                "Sustainability",
                "Cost optimization"
              ],
              "correct": [
                0
              ],
              "why": "Restricting access to necessary permissions protects resources and data."
            },
            {
              "stem": "A team measures latency and chooses a more suitable instance family to meet a response-time goal efficiently. Which pillar is the primary focus?",
              "options": [
                "Reliability",
                "Security",
                "Performance efficiency",
                "Sustainability"
              ],
              "correct": [
                2
              ],
              "why": "The stated aim is efficient resource selection to meet a performance requirement."
            },
            {
              "stem": "A business creates runbooks, improves deployment procedures and learns from incidents. Which pillar most directly matches this work?",
              "options": [
                "Operational excellence",
                "Cost optimization",
                "Security",
                "Performance efficiency"
              ],
              "correct": [
                0
              ],
              "why": "Operational excellence includes effective operations and continuous process improvement."
            },
            {
              "stem": "Which two objectives are explicitly represented by distinct Well-Architected pillars? Select TWO.",
              "options": [
                "Guaranteed revenue growth",
                "Cost optimization",
                "Maximum vendor lock-in",
                "Sustainability",
                "Mandatory multi-Region deployment"
              ],
              "correct": [
                1,
                3
              ],
              "why": "Cost optimization and sustainability are pillars. Revenue guarantees, lock-in and mandatory multi-Region designs are not pillars."
            }
          ],
          "sources": [
            {
              "title": "CLF-C02 — Cloud Concepts",
              "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
            },
            {
              "title": "AWS Well-Architected Framework",
              "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
            }
          ]
        },
        {
          "id": "cloud-adoption",
          "title": "Cloud adoption and migration strategies",
          "minutes": 40,
          "objective": "Identify AWS CAF perspectives, business benefits and the seven migration strategies. (1.3)",
          "sections": [
            {
              "heading": "AWS CAF: organization-wide readiness",
              "paragraphs": [
                "The AWS Cloud Adoption Framework (CAF) helps organizations plan a transformation, identify readiness gaps and prioritize business outcomes. It is broader than moving servers. Potential outcomes include better risk management, operational efficiency, revenue opportunities and improved environmental, social and governance performance."
              ]
            },
            {
              "heading": "Six perspectives",
              "paragraphs": [
                "Business aligns cloud investments with outcomes. People develops skills, organizational structure and change readiness. Governance coordinates controls, decisions and risk. Platform supports cloud foundations and workload delivery. Security protects workloads and information. Operations manages service health, availability and day-to-day delivery.",
                "CAF asks whether the organization is ready for adoption; Well-Architected evaluates architectural decisions. The two frameworks complement each other."
              ]
            },
            {
              "heading": "Seven Rs: decide per workload",
              "paragraphs": [
                "Retire: decommission a workload no longer needed. Retain: keep it in the existing environment for now. Rehost: move it with minimal application changes (lift and shift). Relocate: move workloads or an infrastructure environment largely as-is at the infrastructure level.",
                "Repurchase: replace with a different product, often SaaS. Replatform: make limited platform optimizations without fundamentally redesigning the application. Refactor/re-architect: substantially change architecture to use cloud-native capabilities."
              ]
            },
            {
              "heading": "Migration sequence and data",
              "paragraphs": [
                "Assess the application portfolio, dependencies and business goals. Prepare accounts, access controls, networking and migration processes. Migrate in waves, validate the application and plan rollback. Database replication can reduce cutover downtime, but validation, replication lag and a controlled cutover still matter."
              ]
            }
          ],
          "example": "An organization has an unused reporting app (retire), a legacy workload that cannot move yet (retain), an unchanged VM-based app (rehost), an app moving its database to a managed relational service with minor changes (replatform), and a monolith redesigned into independently deployable services (refactor). Choose a strategy based on constraints, not fashion.",
          "trap": "Rehost = minimal application change; replatform = limited optimization; refactor = architectural redesign. Repurchase means switching products, not buying a larger VM. CAF is not the same as Well-Architected.",
          "interview": "Imagine migrating a production API with a live database. Explain discovery, dependency mapping, migration strategy, replication, validation, cutover and rollback. Describe what could go wrong and how you would measure success.",
          "recall": [
            [
              "Name the six CAF perspectives.",
              "Business, People, Governance, Platform, Security, Operations."
            ],
            [
              "Rehost vs replatform vs refactor?",
              "Move with minimal app changes; make limited platform changes; substantially redesign architecture."
            ],
            [
              "Why use database replication during migration?",
              "To keep destination data up to date and reduce cutover downtime, with validation and lag monitoring."
            ]
          ],
          "quiz": [
            {
              "stem": "An application is moved from on-premises virtual machines to EC2 with minimal changes to the application. Which strategy fits?",
              "options": [
                "Refactor",
                "Retire",
                "Rehost",
                "Repurchase"
              ],
              "correct": [
                2
              ],
              "why": "Rehosting moves the workload with minimal application change."
            },
            {
              "stem": "An organization replaces an on-premises email application with a SaaS email product. Which migration strategy applies?",
              "options": [
                "Retain",
                "Repurchase",
                "Rehost",
                "Relocate"
              ],
              "correct": [
                1
              ],
              "why": "Repurchasing replaces the existing application with a different product."
            },
            {
              "stem": "A team has a skills gap and must prepare staff for new cloud operating practices. Which CAF perspective is the most direct fit?",
              "options": [
                "People",
                "Platform",
                "Security",
                "Governance"
              ],
              "correct": [
                0
              ],
              "why": "The People perspective addresses skills, organizational change and readiness."
            },
            {
              "stem": "Which two are AWS CAF perspectives? Select TWO.",
              "options": [
                "Availability Zone",
                "Governance",
                "Reserved Instance",
                "Operations",
                "Content delivery"
              ],
              "correct": [
                1,
                3
              ],
              "why": "Governance and Operations are CAF perspectives; the other options are cloud concepts or services."
            },
            {
              "stem": "A team migrates a database to a managed platform with limited application changes and no fundamental architectural redesign. Which strategy best fits?",
              "options": [
                "Retire",
                "Refactor",
                "Replatform",
                "Retain"
              ],
              "correct": [
                2
              ],
              "why": "Replatforming introduces limited cloud/platform improvements without a substantial architecture redesign."
            }
          ],
          "sources": [
            {
              "title": "CLF-C02 — Cloud Concepts",
              "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html"
            },
            {
              "title": "AWS Cloud Adoption Framework",
              "url": "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html"
            },
            {
              "title": "AWS — seven migration strategies",
              "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html"
            }
          ]
        }
      ],
      "checkpoint": [
        {
          "stem": "A training platform expects short daily bursts of traffic and low demand overnight. Which capability helps it avoid paying for permanently provisioned peak compute?",
          "options": [
            "Elasticity",
            "Data residency",
            "Dedicated hardware ownership",
            "Manual snapshot creation"
          ],
          "correct": [
            0
          ],
          "why": "Elastic capacity can expand during bursts and shrink afterward, reducing idle compute."
        },
        {
          "stem": "A team wants to withstand a single AZ failure while keeping its application in one geographic Region. What should it design?",
          "options": [
            "A larger server in one AZ",
            "Redundant resources and routing across AZs",
            "A single edge cache as its database",
            "A backup that has never been restored"
          ],
          "correct": [
            1
          ],
          "why": "Multi-AZ redundancy with failure-aware routing reduces dependency on one AZ."
        },
        {
          "stem": "Which two considerations directly affect the suitability of an AWS Region? Select TWO.",
          "options": [
            "The font of the application",
            "Service availability in that Region",
            "The number of IAM usernames",
            "Data location requirements",
            "The name of the source code branch"
          ],
          "correct": [
            1,
            3
          ],
          "why": "Services differ by Region and data-location requirements constrain geographical placement."
        },
        {
          "stem": "A retailer uses existing eligible commercial software licenses in the cloud rather than paying a bundled license price. What is this approach called?",
          "options": [
            "Rehost",
            "Rightsizing",
            "BYOL",
            "SaaS"
          ],
          "correct": [
            2
          ],
          "why": "BYOL refers to using eligible existing licenses; migration strategy is a separate question."
        },
        {
          "stem": "A company replaces a monolithic architecture with a cloud-native event-driven design. Which migration strategy is described?",
          "options": [
            "Retain",
            "Relocate",
            "Refactor",
            "Retire"
          ],
          "correct": [
            2
          ],
          "why": "A major redesign is refactoring or re-architecting."
        },
        {
          "stem": "A team removes unused infrastructure primarily to reduce monthly expenditure. Which Well-Architected pillar best matches the stated goal?",
          "options": [
            "Reliability",
            "Security",
            "Operational excellence",
            "Cost optimization"
          ],
          "correct": [
            3
          ],
          "why": "Reducing unnecessary expense while preserving value is cost optimization."
        },
        {
          "stem": "A new product team needs to focus on application code rather than managing operating systems and underlying infrastructure. Which service model is closest to that requirement?",
          "options": [
            "PaaS",
            "IaaS",
            "Private cloud only",
            "Bare-metal hosting"
          ],
          "correct": [
            0
          ],
          "why": "A managed application platform abstracts much of the infrastructure/runtime operation while the team provides its application."
        },
        {
          "stem": "A recovery requirement says a service should be restored within two hours after a major outage. Which objective is this?",
          "options": [
            "RPO",
            "RTO",
            "CPU utilization",
            "Cache hit ratio"
          ],
          "correct": [
            1
          ],
          "why": "RTO targets the maximum acceptable restoration duration."
        }
      ]
    },
    {
      "id": "week-2",
      "title": "Security & compliance",
      "summary": "Shared responsibility, IAM, governance, encryption, compliance and security services.",
      "planned": [
        "Shared responsibility",
        "IAM and identity federation",
        "Root account protection and MFA",
        "Encryption and secrets",
        "Monitoring, audit and compliance",
        "Security services and governance"
      ]
    },
    {
      "id": "week-3",
      "title": "Core AWS infrastructure",
      "summary": "Compute, networking, storage and databases.",
      "planned": [
        "EC2, containers and serverless",
        "VPC, subnets and connectivity",
        "S3, EBS, EFS and storage classes",
        "RDS, Aurora, DynamoDB and database choices",
        "Load balancing, scaling and DNS",
        "Hands-on architecture walkthrough"
      ]
    },
    {
      "id": "week-4",
      "title": "AWS services & operations",
      "summary": "Deployment, operations, integration, analytics, AI/ML and other in-scope services.",
      "planned": [
        "Console, CLI, SDKs and IaC",
        "Monitoring and management",
        "Messaging and integration",
        "Migration and data transfer",
        "Analytics and AI/ML",
        "Other in-scope services"
      ]
    },
    {
      "id": "week-5",
      "title": "Billing, pricing & support",
      "summary": "Purchasing models, billing tools, budgets, support and AWS resources.",
      "planned": [
        "Compute purchasing and pricing",
        "Storage and transfer costs",
        "Budgets, Cost Explorer and billing",
        "Organizations and consolidated billing",
        "Support plans and technical resources",
        "Cost decision scenarios"
      ]
    },
    {
      "id": "week-6",
      "title": "Exam preparation",
      "summary": "Mixed-domain practice, exam simulation and targeted remediation.",
      "planned": [
        "Service selection drills",
        "Mixed-domain assessments",
        "Timed practice exam",
        "Error analysis and targeted review",
        "Final readiness check"
      ]
    }
  ]
};
