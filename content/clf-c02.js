/* Original learning material. Official references per lesson. */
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
          "minutes": 45,
          "objective": "Explain why cloud computing exists, recognize the six AWS cloud benefits, distinguish service and deployment models, and reason about who manages each part of a workload. CLF-C02 task 1.1; supporting foundations for later domains.",
          "sections": [
            {
              "heading": "1. Start from zero: what is a server?",
              "paragraphs": [
                "A server is a computer or software process that provides something to another computer. When a browser requests a web page or a mobile application calls an API, a server receives the request, processes it and returns a response. A typical web application also needs persistent storage, a database and a network connection.",
                "Consider a small GitHub analytics application: its backend reads repository metadata, stores application data and serves requests. Locally you can run the backend and database on your laptop, but once other users need access, the application needs a reachable, reliably operated environment. This is an example, not a requirement to use AWS."
              ]
            },
            {
              "heading": "2. The traditional data-center problem",
              "paragraphs": [
                "Imagine launching this application on equipment your team owns. First estimate traffic, buy machines, configure networks and storage, install operating systems, arrange physical security, cooling and power, and hire or train people to operate the equipment. You must do this before knowing how much traffic the application will actually receive.",
                "Underestimate demand and requests queue or fail. Overestimate demand and hardware sits idle. Buying more equipment may take weeks. You also remain responsible for replacing failed components and protecting the physical facility."
              ]
            },
            {
              "heading": "3. What cloud computing changes",
              "paragraphs": [
                "Cloud computing gives you access to remotely operated computing capabilities through a network. You can request resources when needed, use them and release them when finished. A cloud provider owns and operates physical infrastructure; customers configure and use services according to their needs.",
                "Three basic resource categories are compute (run instructions), storage (persist bytes) and networking (move information). A database is specialized software or a managed service for storing, querying and changing structured application data.",
                "On AWS, you can provision resources through the AWS Management Console, CLI, SDKs or infrastructure-as-code tools. The request goes through a service API. AWS creates or allocates the requested capacity according to the service and configuration, then measures billable usage. This is not magical remote hardware: it is infrastructure exposed through programmable services."
              ]
            },
            {
              "heading": "4. The six AWS cloud advantages",
              "paragraphs": [
                "Variable expense rather than large fixed infrastructure purchases: use capacity according to demand instead of buying all of it upfront. Not every cloud cost is variable; commitments and other fixed obligations still exist.",
                "Economies of scale: a provider spreads infrastructure and operational investment across many customers, which can lower unit cost. This is a provider-level effect, distinct from scaling one application.",
                "Reduce capacity forecasting risk: allocate resources to observed demand and adjust them. You still plan limits, database capacity and failure behavior.",
                "Speed and agility: environments can be provisioned quickly and discarded after an experiment. Developers spend less time waiting on physical infrastructure.",
                "Less data-center operations: AWS handles facilities and physical infrastructure, leaving customers more time for workloads. Application operations, access and configuration responsibilities remain.",
                "Global deployment: use available AWS Regions and delivery services to reach geographically distributed users. Region selection, data location and latency still require deliberate decisions."
              ]
            },
            {
              "heading": "5. Service models: what do you manage?",
              "paragraphs": [
                "Infrastructure as a Service (IaaS): request infrastructure and manage more of the stack yourself. With Amazon EC2, AWS manages the physical host and virtualization layer, while you normally manage the guest OS, installed runtime, application, permissions and data.",
                "Platform as a Service (PaaS): a managed application platform takes over more infrastructure and deployment work. AWS Elastic Beanstalk can provision and manage supporting resources, while the customer supplies code and configuration and still owns relevant security and maintenance choices. AWS service boundaries vary; do not assume every platform service has identical responsibilities.",
                "Software as a Service (SaaS): use a finished application instead of deploying your own runtime. A hosted business email product is an example. Customers still manage appropriate user access, settings and how their data is used.",
                "The right model depends on control versus operational effort. A VM gives flexibility when you need custom system packages or OS settings. A platform can speed up delivery. A SaaS product makes sense when the application itself is not your differentiating work."
              ]
            },
            {
              "heading": "6. Deployment models: where do workloads run?",
              "paragraphs": [
                "Public cloud is provider-operated cloud infrastructure available to multiple customers. The term does not mean the resources, application or data are publicly accessible. Access depends on your configuration and authorization.",
                "Private cloud is a cloud environment dedicated to one organization. It may be operated in an organization's data center or hosted elsewhere. Not every traditional on-premises server environment is automatically a private cloud.",
                "Hybrid cloud combines cloud and existing environments in an integrated architecture. For example, an AWS application may query an on-premises database through private connectivity. Multi-cloud refers to using more than one cloud provider; a system can be hybrid and multi-cloud at the same time."
              ]
            },
            {
              "heading": "7. Meet the first AWS services",
              "paragraphs": [
                "Amazon EC2 provides virtual server instances. Amazon S3 is object storage for files and other objects. Amazon RDS is managed relational database infrastructure. Amazon VPC lets you define logically isolated network environments. You will learn the service-specific details later; for now identify their fundamental roles.",
                "For the example application, imagine an API on EC2, a relational database on RDS and exported reports in S3. A VPC provides the network environment for appropriate resources. Each service solves a different problem. A database should not be replaced with object storage simply because both persist information."
              ]
            },
            {
              "heading": "8. How to reason about a cloud decision",
              "paragraphs": [
                "Start with the workload: what does it do, how many requests does it serve, what data must persist, and what failures are acceptable? Decide how much control you need, what work can be managed by a provider and how resources will be secured.",
                "Estimate cost across the entire workload, not just a VM. Design for reliability, measure performance and monitor usage. Cloud resources make these decisions easier to implement and change; cloud adoption does not make a weak architecture automatically good.",
                "For this certification, focus on understanding the service category and business value. Designing a production network, writing deployment manifests and diagnosing a running workload are valuable later engineering skills, not required hands-on tasks for this foundational exam."
              ]
            }
          ],
          "example": "Suppose a repository analytics API uses one web process, PostgreSQL and exported reports. You can deploy the application code to a managed platform or run it on an EC2 instance. A managed relational database can reduce database server administration; object storage can hold generated reports. If traffic is unpredictable, avoid permanently allocating capacity for an unmeasured peak. Make a small test deployment, observe actual demand, check security and estimate costs before scaling. This is a conceptual example; no account or paid lab is required.",
          "trap": "Cloud is not free, automatically secure, or automatically fault tolerant. Public cloud is not the same as public access. Economies of scale describes the provider's unit-cost advantage; elasticity describes adjusting your workload capacity. IaaS/PaaS/SaaS describe the management boundary, while public/private/hybrid describe the deployment environment.",
          "interview": "A team is building an internal API. Explain when you would choose EC2 instead of a managed application platform. A strong answer discusses application constraints, the amount of OS control required, operational expertise, deployment speed, monitoring, security, failure recovery and total cost. Do not choose a service solely because it is popular.",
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
            },
            {
              "title": "AWS — cloud deployment strategies",
              "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-education-hybrid-multicloud/cloud-deployment-strategies.html"
            },
            {
              "title": "AWS Cloud Essentials",
              "url": "https://aws.amazon.com/getting-started/cloud-essentials/"
            }
          ],
          "reference": {
            "lead": "Cloud is a delivery model for programmable computing resources. AWS is one provider; the cloud is not a synonym for AWS, the internet or remote storage.",
            "terms": [
              [
                "Compute",
                "Executes applications and instructions."
              ],
              [
                "Storage",
                "Keeps bytes beyond an individual request or process."
              ],
              [
                "Networking",
                "Connects clients, services and resources."
              ],
              [
                "Database",
                "Organizes persistent application data for querying and updates."
              ],
              [
                "Provisioning",
                "Allocating and configuring a resource."
              ],
              [
                "On-demand",
                "Request resources when needed rather than purchasing infrastructure in advance."
              ]
            ],
            "tables": [
              {
                "title": "Service model comparison",
                "headers": [
                  "Model",
                  "You mainly manage",
                  "Provider manages more of",
                  "Example"
                ],
                "rows": [
                  [
                    "IaaS",
                    "Guest OS, runtime, application, data and access",
                    "Physical infrastructure, virtualization",
                    "EC2 virtual instance"
                  ],
                  [
                    "PaaS",
                    "Application, configuration, data and access",
                    "Platform and supporting infrastructure",
                    "Elastic Beanstalk (service-specific boundaries)"
                  ],
                  [
                    "SaaS",
                    "Usage, settings, access and data handling",
                    "Complete application stack",
                    "Hosted business email"
                  ]
                ]
              },
              {
                "title": "Deployment model comparison",
                "headers": [
                  "Model",
                  "Meaning",
                  "When it fits"
                ],
                "rows": [
                  [
                    "Public cloud",
                    "Provider-operated shared cloud infrastructure",
                    "On-demand resources with logical isolation"
                  ],
                  [
                    "Private cloud",
                    "Cloud environment dedicated to one organization",
                    "Dedicated operating or regulatory requirements"
                  ],
                  [
                    "Hybrid cloud",
                    "Integrated cloud and existing infrastructure",
                    "Keep some systems on-premises while extending others"
                  ],
                  [
                    "Multi-cloud",
                    "Two or more cloud providers",
                    "Provider-specific needs or organizational constraints"
                  ]
                ]
              },
              {
                "title": "Six advantages: exam recognition",
                "headers": [
                  "Advantage",
                  "Scenario clue"
                ],
                "rows": [
                  [
                    "Fixed to variable expense",
                    "Avoid purchasing capacity upfront"
                  ],
                  [
                    "Economies of scale",
                    "Provider aggregates demand across customers"
                  ],
                  [
                    "Less capacity guessing",
                    "Adjust resources to measured demand"
                  ],
                  [
                    "Speed and agility",
                    "Create an environment quickly"
                  ],
                  [
                    "Less data-center maintenance",
                    "Focus on applications rather than physical facilities"
                  ],
                  [
                    "Global reach",
                    "Deploy closer to users in other geographies"
                  ]
                ]
              }
            ],
            "summary": [
              "Cloud resources are provisioned through service interfaces and can be allocated and released as needed.",
              "Compute, storage, networking and databases are different building blocks.",
              "IaaS, PaaS and SaaS differ in how much of the stack the customer controls and operates.",
              "Deployment models describe where and with whom workloads run; public cloud does not imply public data.",
              "AWS reduces physical infrastructure work but does not remove customer responsibilities."
            ],
            "walkthrough": {
              "title": "Follow one web request",
              "steps": [
                [
                  "Browser",
                  "Sends a request for repository statistics."
                ],
                [
                  "Network",
                  "Routes the request to the application's reachable endpoint."
                ],
                [
                  "Compute",
                  "The API validates the request and runs application logic."
                ],
                [
                  "Database",
                  "Returns persisted repository metadata if needed."
                ],
                [
                  "Response",
                  "The API serializes the result and sends it back to the browser."
                ]
              ],
              "note": "The same logical request path can exist on a local machine or in cloud infrastructure. Cloud changes how the supporting resources are provisioned and operated."
            }
          }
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
              "heading": "Other infrastructure extensions",
              "paragraphs": [
                "AWS Local Zones extend selected AWS infrastructure capabilities closer to metropolitan users for workloads with strict latency needs. Wavelength Zones bring selected compute and storage capabilities into telecommunications 5G edge environments. Both differ from CloudFront edge locations, which support network/content delivery services.",
                "For the foundational exam, prioritize the core distinction between Regions, AZs and CloudFront edge locations. Check the official infrastructure documentation for supported locations and capabilities rather than memorizing a changing count."
              ]
            },
            {
              "heading": "How to choose",
              "paragraphs": [
                "For an India-facing app, start by checking suitable Regions, legal and organizational constraints, supported services, latency measurements and estimated cost. For resilience, design across fault domains; for global static-content latency, consider a CDN. Multi-Region is not always needed: it adds replication, consistency and operational complexity.",
                "A second Region may be justified by regional disaster recovery, business continuity, geographic latency or data-sovereignty requirements. It adds replication, failover, networking and operational complexity. Multiple AZs isolate many infrastructure failures within one Region; they are designed without shared single points of failure, but this does not promise that an application can never have shared dependencies or experience correlated disruptions."
              ]
            },
            {
              "heading": "Reason from the failure boundary",
              "paragraphs": [
                "Imagine two identical API servers, one in each AZ, each able to handle 100 requests per second in a simplified model. Both can serve 150 requests per second together, but after one AZ fails the surviving server cannot handle that demand. Multi-AZ deployment improves fault isolation; enough surviving capacity, health-aware routing and available data are also necessary.",
                "A Region-wide disruption has a different failure scope. A multi-Region recovery plan needs a usable application environment, data recovery or replication, routing and operational procedures. More AZs in one Region do not solve that scenario. CloudFront can deliver eligible cached content but is not a substitute for a recovery database."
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
            },
            {
              "title": "AWS — how CloudFront delivers content",
              "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html"
            }
          ],
          "reference": {
            "lead": "A Region answers where; an Availability Zone answers which local failure domain; an edge location answers how network services reach viewers closer to them.",
            "terms": [
              [
                "Region",
                "Separate geographic area with multiple Availability Zones."
              ],
              [
                "Availability Zone",
                "Isolated location within a Region, containing one or more data centers."
              ],
              [
                "Edge location / POP",
                "Location used to bring network services such as CloudFront closer to users."
              ],
              [
                "Origin",
                "Source that supplies content to a CDN."
              ],
              [
                "Latency",
                "Time required for a request or network operation."
              ],
              [
                "Cache hit",
                "Requested cacheable response is already available in a cache."
              ]
            ],
            "tables": [
              {
                "title": "Location types",
                "headers": [
                  "Concept",
                  "Purpose",
                  "Typical decision"
                ],
                "rows": [
                  [
                    "Region",
                    "Geographic placement",
                    "Data location, service availability, cost and latency"
                  ],
                  [
                    "AZ",
                    "Fault isolation within a Region",
                    "Spread redundant application resources"
                  ],
                  [
                    "Edge / POP",
                    "Distributed network delivery",
                    "Deliver cacheable content closer to users"
                  ],
                  [
                    "Local Zone",
                    "Selected compute/storage closer to a metropolitan area",
                    "Latency-sensitive regional workloads"
                  ],
                  [
                    "Wavelength Zone",
                    "AWS infrastructure associated with telecom 5G edge environments",
                    "Ultra-low-latency 5G workloads"
                  ]
                ]
              },
              {
                "title": "Architecture decision",
                "headers": [
                  "Requirement",
                  "Start with"
                ],
                "rows": [
                  [
                    "Data must stay in a permitted geography",
                    "Region selection plus service-specific residency controls"
                  ],
                  [
                    "Avoid a single AZ failure",
                    "Multi-AZ redundancy and failure-aware routing"
                  ],
                  [
                    "Reduce static asset delivery latency",
                    "CloudFront and appropriate cache policy"
                  ],
                  [
                    "Recover from a regional disaster",
                    "Evaluate multi-Region disaster recovery with defined RTO/RPO"
                  ]
                ]
              }
            ],
            "summary": [
              "Regions are geographically distinct; AZs are isolated locations within Regions.",
              "Deploying in multiple AZs is not the same as deploying in multiple Regions.",
              "CloudFront caches eligible content; it does not replicate every database operation.",
              "Choose a Region based on measured latency, legal constraints, service support and cost.",
              "Local Zones and Wavelength Zones are distinct from CloudFront points of presence.",
              "Use multiple Regions only for justified regional recovery, geographic latency, sovereignty or business continuity requirements."
            ],
            "walkthrough": {
              "title": "A cache miss and a cache hit",
              "steps": [
                [
                  "First request",
                  "The viewer requests a product image."
                ],
                [
                  "Edge cache",
                  "If the image is absent, CloudFront follows its configured cache/origin path."
                ],
                [
                  "Origin response",
                  "The origin returns the object; eligible content may be cached."
                ],
                [
                  "Later request",
                  "If the image is cached and usable, the edge returns it without fetching the origin again."
                ]
              ],
              "note": "The path may include regional edge caches. Cache behavior depends on policies, freshness and request characteristics."
            }
          }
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
            },
            {
              "heading": "Derive capacity and recovery objectives",
              "paragraphs": [
                "One worker serves 100 requests per second. A larger worker serving 200 illustrates scaling up; adding a second worker illustrates scaling out. Automatically adding and removing workers as demand changes illustrates elasticity. Real scaling is not perfectly linear: startup, shared state, quotas and other dependencies matter.",
                "If three workers handle 100 requests/s each but the shared database handles only 180, adding a fourth worker does not fix the database bottleneck. Measure the constrained dependency before selecting query optimization, caching or additional capacity. Load balancing distributes work; it does not create capacity.",
                "If an outage begins at 10:00 and service returns at 10:35, recovery took 35 minutes. If the last recoverable data is from 09:55, five minutes of recent data may be lost. Compare those actual outcomes with the RTO and RPO targets respectively. Availability concerns usable service; durability concerns retained data. Redundancy and backups solve different parts of the problem."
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
            },
            {
              "title": "AWS — availability and recovery objectives",
              "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html"
            }
          ],
          "reference": {
            "lead": "A resilient application needs enough capacity and a design that continues or recovers when components fail. Scaling and reliability solve related but different problems.",
            "terms": [
              [
                "Scale up",
                "Increase resources of one machine."
              ],
              [
                "Scale out",
                "Add machines or workers."
              ],
              [
                "Elasticity",
                "Adjust resources up or down to changing demand."
              ],
              [
                "Availability",
                "Fraction of time or requests for which a workload meets its agreed function."
              ],
              [
                "Fault tolerance",
                "Continue operating despite anticipated component failures."
              ],
              [
                "RTO",
                "Target maximum interruption duration after a disaster."
              ],
              [
                "RPO",
                "Target maximum age of the recoverable data after a disaster."
              ]
            ],
            "tables": [
              {
                "title": "Commonly confused concepts",
                "headers": [
                  "Term",
                  "What changes",
                  "Example"
                ],
                "rows": [
                  [
                    "Scalability",
                    "Capacity supported by design",
                    "Add web workers as user traffic grows"
                  ],
                  [
                    "Elasticity",
                    "Capacity provisioned over time",
                    "Add and remove workers with traffic"
                  ],
                  [
                    "Load balancing",
                    "Distribution of work",
                    "Route requests to healthy targets"
                  ],
                  [
                    "High availability",
                    "Exposure to downtime",
                    "Redundant instances across AZs"
                  ],
                  [
                    "Disaster recovery",
                    "Restoration after major disruption",
                    "Restore and validate from a recovery copy"
                  ]
                ]
              },
              {
                "title": "Recovery timeline",
                "headers": [
                  "Target",
                  "Question to ask",
                  "Illustration"
                ],
                "rows": [
                  [
                    "RTO",
                    "How long can the application be down?",
                    "Restore within 60 minutes"
                  ],
                  [
                    "RPO",
                    "How much recent data can be lost?",
                    "Recover data no older than 15 minutes"
                  ]
                ]
              }
            ],
            "summary": [
              "Scale up means a larger resource; scale out means more resources.",
              "A load balancer distributes work; scaling changes capacity.",
              "Redundancy needs failure-aware routing and a state/data strategy.",
              "Backups support recovery but do not automatically keep a service available.",
              "RTO concerns downtime; RPO concerns data loss."
            ],
            "walkthrough": {
              "title": "An application server fails",
              "steps": [
                [
                  "Normal state",
                  "Two application workers handle requests."
                ],
                [
                  "Failure",
                  "One worker stops responding."
                ],
                [
                  "Detection",
                  "Configured health checks detect the unhealthy target."
                ],
                [
                  "Routing",
                  "Traffic is directed to healthy capacity."
                ],
                [
                  "Recovery",
                  "Replace failed capacity and verify the workload is healthy."
                ]
              ],
              "note": "The remaining worker must have sufficient capacity; if not, some requests may still fail. This is why failure capacity and monitoring matter."
            }
          }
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
            },
            {
              "heading": "Work through a total cost comparison",
              "paragraphs": [
                "Illustrative numbers only: equipment costs $12,000 for three years, plus $2,400 annually for facilities and maintenance. This portion of three-year ownership totals $19,200. A cloud alternative costs $400 per month for compute and $100 for other resources: $18,000 over 36 months. Neither is automatically better; include staff, licenses, migration, downtime, resilience and other charges when comparing equivalent requirements.",
                "A development server is needed for 176 hours in a month. At a fictional $0.10/hour, 720 hours of continuous use costs $72; 176 hours costs $17.60 before other charges. Avoiding unused runtime is the source of savings. Storage and networking may still be billed.",
                "Economies of scale concern provider unit economics; rightsizing matches resource configuration to observed needs; elasticity adjusts capacity over time. Automation can help both consistency and waste reduction, but these ideas answer different questions."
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
          ],
          "reference": {
            "lead": "Cloud economics is about the cost of delivering business value, not just the price of a server. Compare equivalent workload outcomes and measure actual usage.",
            "terms": [
              [
                "CapEx",
                "Investment in long-lived assets, such as purchased equipment."
              ],
              [
                "OpEx",
                "Ongoing operating expenditure."
              ],
              [
                "TCO",
                "Total cost of ownership across a defined period."
              ],
              [
                "Rightsizing",
                "Select resource capacity appropriate to observed requirements."
              ],
              [
                "BYOL",
                "Use eligible existing licenses subject to their terms."
              ],
              [
                "Economies of scale",
                "Lower unit costs potentially achieved through aggregated provider operations."
              ]
            ],
            "tables": [
              {
                "title": "Compare the full cost",
                "headers": [
                  "On-premises considerations",
                  "Cloud considerations"
                ],
                "rows": [
                  [
                    "Hardware purchase or lease",
                    "Compute usage and commitments"
                  ],
                  [
                    "Power, cooling and physical facilities",
                    "Storage, networking and service charges"
                  ],
                  [
                    "Hardware and software maintenance",
                    "Service configuration and application operations"
                  ],
                  [
                    "Software licenses",
                    "License-included charges or eligible BYOL"
                  ],
                  [
                    "Capacity held for growth",
                    "Idle resources, overprovisioning and scaling policies"
                  ]
                ]
              },
              {
                "title": "Cost decision clues",
                "headers": [
                  "Clue",
                  "Concept"
                ],
                "rows": [
                  [
                    "Avoid large upfront infrastructure purchases",
                    "Variable expense"
                  ],
                  [
                    "Many customers share provider infrastructure",
                    "Economies of scale"
                  ],
                  [
                    "Oversized instance underuses resources",
                    "Rightsizing"
                  ],
                  [
                    "Repeatable deployments and automatic shutdown",
                    "Automation"
                  ],
                  [
                    "Use an existing eligible software license",
                    "BYOL"
                  ]
                ]
              }
            ],
            "summary": [
              "Usage-based cloud cost can vary with demand; some commitments create fixed obligations.",
              "TCO includes people, licenses, migration, networking, facilities and operations.",
              "Rightsizing requires performance measurements and business requirements.",
              "Stopping compute does not necessarily stop storage or networking charges.",
              "Always check license terms and current official pricing."
            ],
            "walkthrough": {
              "title": "Review a monthly compute bill",
              "steps": [
                [
                  "Measure",
                  "Record running hours and required service hours."
                ],
                [
                  "Compare",
                  "At a fictional $0.10/hour, 720 hours cost $72; 176 hours cost $17.60."
                ],
                [
                  "Decide",
                  "If the workload is genuinely non-production, schedule shutdown outside required hours."
                ],
                [
                  "Verify",
                  "Check remaining storage/network charges and whether service requirements are met."
                ]
              ],
              "note": "Illustrative prices only. Actual AWS rates depend on Region, service, usage, purchase option and other charges."
            }
          }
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
            },
            {
              "heading": "Review a workload through all six lenses",
              "paragraphs": [
                "Consider an API that accepts report jobs and uses background workers to store results. Operational excellence asks whether releases are repeatable and alerts actionable. Security asks whether access is scoped and sensitive data protected. Reliability asks whether failed workers can be replaced and data recovered.",
                "Performance efficiency asks whether the system meets latency and throughput requirements with appropriate resources. Cost optimization asks whether the same business value can be delivered without unnecessary expenditure. Sustainability asks whether avoidable environmental impacts can be reduced.",
                "One change may improve several pillars. More efficient code may reduce latency, expense and resource consumption. Identify the primary objective in the question, then explain overlaps. The Well-Architected Framework is a review method, not an automatic repair mechanism; the Well-Architected Tool helps record and manage reviews."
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
            },
            {
              "title": "AWS — Well-Architected overview",
              "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/waf.html"
            }
          ],
          "reference": {
            "lead": "Well-Architected is a method for asking whether a workload meets business requirements across six distinct but overlapping architectural qualities.",
            "terms": [
              [
                "Workload",
                "A collection of components delivering a business function."
              ],
              [
                "Pillar",
                "An area of architectural best practices."
              ],
              [
                "Trade-off",
                "A deliberate decision balancing competing constraints."
              ],
              [
                "Runbook",
                "Documented steps for a routine or incident response operation."
              ],
              [
                "Least privilege",
                "Grant only the access required to perform a task."
              ]
            ],
            "tables": [
              {
                "title": "All six pillars",
                "headers": [
                  "Pillar",
                  "Primary concern",
                  "Example"
                ],
                "rows": [
                  [
                    "Operational excellence",
                    "Effective operations and continuous improvement",
                    "Monitoring, runbooks, small reversible releases"
                  ],
                  [
                    "Security",
                    "Protect identities, systems and information",
                    "Least privilege and encryption"
                  ],
                  [
                    "Reliability",
                    "Correct function and recovery from failures",
                    "Redundant components and recovery testing"
                  ],
                  [
                    "Performance efficiency",
                    "Use suitable resources to meet performance needs",
                    "Load tests and resource selection"
                  ],
                  [
                    "Cost optimization",
                    "Deliver value without unnecessary spending",
                    "Remove idle resources and choose economical capacity"
                  ],
                  [
                    "Sustainability",
                    "Reduce workload environmental impacts",
                    "Improve utilization and eliminate needless work"
                  ]
                ]
              },
              {
                "title": "Distinguish the primary objective",
                "headers": [
                  "Scenario",
                  "Most directly related pillar"
                ],
                "rows": [
                  [
                    "Test restoration after failure",
                    "Reliability"
                  ],
                  [
                    "Improve incident procedures",
                    "Operational excellence"
                  ],
                  [
                    "Meet latency targets efficiently",
                    "Performance efficiency"
                  ],
                  [
                    "Restrict application permissions",
                    "Security"
                  ],
                  [
                    "Reduce unnecessary monthly expense",
                    "Cost optimization"
                  ],
                  [
                    "Reduce unnecessary processing to lower environmental impact",
                    "Sustainability"
                  ]
                ]
              }
            ],
            "summary": [
              "The six pillars are operational excellence, security, reliability, performance efficiency, cost optimization and sustainability.",
              "Well-Architected evaluates a workload; it is not an automatic repair service.",
              "A single improvement can support multiple pillars. Identify the primary objective in exam scenarios.",
              "Security and operational practices remain essential even when optimizing costs or performance."
            ],
            "walkthrough": {
              "title": "Review a payment API",
              "steps": [
                [
                  "Identify requirements",
                  "Transactions must be secure, correct and responsive."
                ],
                [
                  "Examine failure modes",
                  "Look for single points of failure and test recovery."
                ],
                [
                  "Examine operations",
                  "Verify monitoring, deployment procedures and permissions."
                ],
                [
                  "Balance efficiency",
                  "Measure latency, cost and avoidable resource use."
                ],
                [
                  "Improve",
                  "Prioritize risks, implement changes and measure results."
                ]
              ],
              "note": "Use the framework as an ongoing review process rather than a one-time checklist."
            }
          }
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
            },
            {
              "heading": "Reason about organizational and workload changes",
              "paragraphs": [
                "A migration can fail despite sound server replication if employees lack skills, decisions have no owner or compliance responsibilities are unclear. CAF addresses organizational readiness: People concerns skills/change, Governance concerns decision rights and risk, Platform concerns technical foundations, and the other perspectives cover business outcomes, security and operations.",
                "Classify individual workloads before selecting a strategy: retire an obsolete tool; retain a workload with unresolved constraints; rehost a VM with minimal changes; relocate a compatible virtualized environment; repurchase email as SaaS; replatform to a managed database with limited changes; refactor when a substantial redesign is justified.",
                "Database migration requires compatibility checks, dependency analysis, data reconciliation and a controlled cutover. Replication can reduce downtime but does not guarantee correctness. Older guides may mention offline Snowball transfer; the current English guide no longer lists Snow Family in scope. Check service availability for real projects."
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
            },
            {
              "title": "AWS — Migration Lens",
              "url": "https://docs.aws.amazon.com/wellarchitected/latest/migration-lens/migration-lens.html"
            }
          ],
          "reference": {
            "lead": "AWS CAF focuses on an organization's ability to adopt cloud; migration strategies describe what to do with individual workloads.",
            "terms": [
              [
                "AWS CAF",
                "Cloud Adoption Framework: guidance for organizational transformation."
              ],
              [
                "Application portfolio",
                "Inventory of applications and their dependencies."
              ],
              [
                "Migration wave",
                "A group of workloads migrated together in a planned sequence."
              ],
              [
                "Cutover",
                "Switch production traffic or users to a destination environment."
              ],
              [
                "Replication lag",
                "Delay between changes in the source and their arrival at a replica."
              ],
              [
                "Rollback",
                "A planned way to return to a safe previous state."
              ]
            ],
            "tables": [
              {
                "title": "Six CAF perspectives",
                "headers": [
                  "Perspective",
                  "Main focus"
                ],
                "rows": [
                  [
                    "Business",
                    "Business outcomes and value"
                  ],
                  [
                    "People",
                    "Skills, organizational readiness and change"
                  ],
                  [
                    "Governance",
                    "Risk, oversight and decision processes"
                  ],
                  [
                    "Platform",
                    "Cloud foundations and workload delivery"
                  ],
                  [
                    "Security",
                    "Protection of workloads and information"
                  ],
                  [
                    "Operations",
                    "Operational delivery and service health"
                  ]
                ]
              },
              {
                "title": "Seven migration strategies",
                "headers": [
                  "Strategy",
                  "Decision",
                  "Example"
                ],
                "rows": [
                  [
                    "Retire",
                    "Remove a workload no longer needed",
                    "Decommission obsolete reporting app"
                  ],
                  [
                    "Retain",
                    "Keep the workload for now",
                    "Keep a constrained legacy app on-premises"
                  ],
                  [
                    "Rehost",
                    "Move with minimal application change",
                    "Lift and shift a VM-based application"
                  ],
                  [
                    "Relocate",
                    "Move infrastructure largely as-is",
                    "Move a compatible virtualization environment"
                  ],
                  [
                    "Repurchase",
                    "Replace with a different product",
                    "Adopt SaaS email"
                  ],
                  [
                    "Replatform",
                    "Optimize the platform without substantial redesign",
                    "Move to a managed database with limited changes"
                  ],
                  [
                    "Refactor / re-architect",
                    "Substantially redesign the application",
                    "Redesign a monolith as cloud-native services"
                  ]
                ]
              }
            ],
            "summary": [
              "CAF's six perspectives help organizations prepare for transformation.",
              "CAF is not the same as the Well-Architected Framework.",
              "Select a migration strategy per workload, based on constraints, value and risk.",
              "Rehost, replatform and refactor differ mainly in the degree of application change.",
              "Migration requires assessment, preparation, validation and a safe cutover; replication alone is not a migration plan."
            ],
            "walkthrough": {
              "title": "Move a production database",
              "steps": [
                [
                  "Assess",
                  "Identify data size, dependencies, acceptable downtime and recovery targets."
                ],
                [
                  "Prepare",
                  "Set up destination security, networking and compatible database configuration."
                ],
                [
                  "Replicate",
                  "Copy existing data and track ongoing changes."
                ],
                [
                  "Validate",
                  "Compare data and application behavior; measure replication lag."
                ],
                [
                  "Cut over",
                  "Switch application connectivity under a controlled plan and monitor; roll back if required."
                ]
              ],
              "note": "The exact tooling and method depend on database engines and constraints. Detailed AWS migration services belong in later weeks."
            }
          }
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
