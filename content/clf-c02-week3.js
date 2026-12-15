/* Original Week 3 curriculum. */
CLF_CURRICULUM.weeks[2] = {
  "id": "week-3",
  "title": "Core AWS infrastructure",
  "summary": "Compute, containers, serverless, VPC networking, global connectivity, storage and databases.",
  "topics": [
    {
      "id": "ec2-compute",
      "title": "Amazon EC2 and virtual computing",
      "minutes": 50,
      "objective": "Explain virtual machines, AMIs, instance families, persistent storage, scaling and compute service selection (3.3).",
      "sections": [
        {
          "heading": "1. What actually runs your code?",
          "paragraphs": [
            "A CPU executes instructions, RAM holds working data, and storage persists files. An operating system manages these resources and processes. A hypervisor or virtualization system isolates virtual machines so each can run its own guest operating system on provider-managed hardware.",
            "An EC2 instance is a virtual server (or supported bare-metal instance type) provisioned from an Amazon Machine Image (AMI). You choose the OS image, instance type, subnet, network access, role and storage configuration. The AMI defines the starting software and configuration; the instance type specifies hardware capacity and capabilities."
          ]
        },
        {
          "heading": "2. Instance families",
          "paragraphs": [
            "General-purpose instances balance compute, memory and networking; burstable types are useful for appropriate intermittent CPU workloads. Compute-optimized types fit CPU-heavy services; memory-optimized types fit workloads requiring large working sets in memory. Storage-optimized types target demanding local data access, and accelerated computing types supply accelerators such as GPUs for suitable workloads.",
            "Do not choose a family by its name alone. Measure CPU, memory, disk I/O and network utilization against latency and throughput requirements. A memory-constrained database cannot necessarily be fixed by adding CPU, and a GPU is not useful for every compute-heavy application."
          ]
        },
        {
          "heading": "3. From AMI to running application",
          "paragraphs": [
            "The AMI provides the initial image. An EBS-backed root volume normally persists according to lifecycle and delete-on-termination settings. Instance store is local temporary storage, suitable for data that can be recreated; it can be lost on stop/termination or host failure. Security groups control network reachability; an IAM role grants AWS API access.",
            "User data can bootstrap a newly launched instance, for example installing application dependencies. A launch template specifies repeatable instance configuration. Keep credentials out of images and scripts, use appropriate roles, and plan patching and recovery."
          ]
        },
        {
          "heading": "4. Scaling and load distribution",
          "paragraphs": [
            "Elastic Load Balancing routes incoming requests to registered healthy targets based on its configuration. An Application Load Balancer operates at HTTP/HTTPS application level, while Network Load Balancer serves transport-level workloads such as TCP or UDP. Gateway Load Balancer integrates virtual network appliances.",
            "An EC2 Auto Scaling group manages a fleet's desired/minimum/maximum size and can add, remove or replace instances using configuration and policies. Use multiple AZs for redundancy where appropriate. A load balancer does not add servers by itself; an Auto Scaling group does not replace a database capacity plan.",
            "AWS Auto Scaling scaling plans can coordinate scaling strategies for supported resources associated with an application, such as resources grouped by tags or CloudFormation stacks. Dynamic scaling reacts to metrics and predictive scaling can prepare eligible capacity based on forecasts. Amazon EC2 Auto Scaling specifically manages EC2 instance fleets; the broader scaling-plan concept is not an alternative to load balancing. For production design, check the current service-specific scaling capabilities and constraints."
          ]
        },
        {
          "heading": "5. Compute service choices",
          "paragraphs": [
            "Elastic Beanstalk deploys and manages supporting application infrastructure; EC2 offers more direct machine control. Lightsail packages resources for simpler workloads. AWS Batch schedules and runs batch computing jobs using configured compute environments. AWS Outposts extends selected AWS infrastructure and services into customer sites for local needs.",
            "These choices express different management boundaries and workload needs. For short event-triggered functions, Lambda may remove the need for persistent servers; for containerized services, ECS or EKS can manage orchestration. Detailed pricing choices are covered in Week 5."
          ]
        }
      ],
      "example": "A Java analytics API needs custom system packages and a continuously running process. EC2 offers the necessary control. A load balancer distributes requests across multiple instances, an Auto Scaling group adjusts fleet size, and a managed database stores durable state. The team maintains OS updates and deployment automation.",
      "trap": "An AMI is not an instance type. Instance store is not persistent EBS. ELB is not Auto Scaling. Larger hardware cannot resolve every application bottleneck.",
      "interview": "Given a high-CPU API, decide whether to scale up, scale out or optimize code. Explain measurement, shared state, connection pools, health checks and failure capacity.",
      "recall": [
        [
          "AMI vs instance type?",
          "Initial machine image vs hardware resources/capabilities."
        ],
        [
          "Which EC2 family fits a large in-memory workload?",
          "Memory optimized."
        ],
        [
          "ELB vs Auto Scaling?",
          "Traffic distribution vs fleet capacity management."
        ]
      ],
      "quiz": [
        {
          "stem": "Which EC2 component specifies initial operating system and software configuration?",
          "options": [
            "Security group",
            "Instance type",
            "Amazon Machine Image",
            "Target group"
          ],
          "correct": [
            2
          ],
          "why": "An AMI provides the initial image; instance type specifies compute capacity."
        },
        {
          "stem": "A workload's working set requires substantial RAM. Which instance family is most directly suited?",
          "options": [
            "Memory optimized",
            "Compute optimized",
            "Storage optimized",
            "Burstable general purpose"
          ],
          "correct": [
            0
          ],
          "why": "Memory-optimized families target large in-memory workloads."
        },
        {
          "stem": "Which TWO components help a web fleet respond to increasing demand and distribute incoming requests?",
          "options": [
            "Amazon EC2 Auto Scaling",
            "AWS Artifact",
            "Amazon Macie",
            "Elastic Load Balancing",
            "AWS License Manager"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Auto Scaling adjusts fleet size; ELB distributes requests."
        },
        {
          "stem": "Which storage option is suitable for temporary scratch files that can be recreated after losing an instance?",
          "options": [
            "An Amazon RDS backup",
            "EC2 instance store",
            "Amazon EFS shared home directories",
            "S3 Glacier Deep Archive"
          ],
          "correct": [
            1
          ],
          "why": "Instance store is temporary local block storage."
        },
        {
          "stem": "A company wants a managed service for scheduling and running queued batch computing jobs. Which service?",
          "options": [
            "AWS WAF",
            "AWS CloudTrail",
            "Amazon Route 53",
            "AWS Batch"
          ],
          "correct": [
            3
          ],
          "why": "AWS Batch manages batch job scheduling and execution."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "EC2 user guide",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
        },
        {
          "title": "EC2 instance type specifications",
          "url": "https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-instance-type-specifications.html"
        },
        {
          "title": "EC2 Auto Scaling",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
        },
        {
          "title": "Elastic Load Balancing",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
        },
        {
          "title": "AWS Batch",
          "url": "https://aws.amazon.com/batch/"
        },
        {
          "title": "How AWS Auto Scaling plans work",
          "url": "https://docs.aws.amazon.com/autoscaling/plans/userguide/how-it-works.html"
        }
      ],
      "reference": {
        "lead": "Compute runs your application. EC2 provides virtual server capacity when you need control of the machine, operating system and runtime.",
        "tables": [
          {
            "title": "EC2 building blocks",
            "headers": [
              "Component",
              "Role"
            ],
            "rows": [
              [
                "AMI",
                "Starting machine image"
              ],
              [
                "Instance type",
                "CPU, RAM, networking and other capacity"
              ],
              [
                "EBS volume",
                "Persistent block storage"
              ],
              [
                "Instance store",
                "Temporary local block storage"
              ],
              [
                "Security group",
                "Stateful network traffic rules"
              ],
              [
                "IAM role",
                "AWS API permissions for workload"
              ],
              [
                "Launch template",
                "Reusable instance configuration"
              ]
            ]
          },
          {
            "title": "Choose compute",
            "headers": [
              "Need",
              "Start with"
            ],
            "rows": [
              [
                "Custom OS/runtime",
                "EC2"
              ],
              [
                "CPU-intensive processing",
                "Compute-optimized EC2"
              ],
              [
                "Large in-memory working set",
                "Memory-optimized EC2"
              ],
              [
                "GPU/accelerator workload",
                "Accelerated computing EC2"
              ],
              [
                "Managed web app deployment",
                "Elastic Beanstalk"
              ],
              [
                "Simple packaged VPS",
                "Lightsail"
              ],
              [
                "Schedule batch jobs",
                "AWS Batch"
              ],
              [
                "AWS infrastructure at customer site",
                "Outposts"
              ],
              [
                "Coordinate supported scaling plans across application resources",
                "AWS Auto Scaling"
              ]
            ]
          }
        ],
        "terms": [
          [
            "AMI",
            "Amazon Machine Image used to initialize instances."
          ],
          [
            "vCPU",
            "Virtual CPU execution capacity."
          ],
          [
            "Instance family",
            "Grouping of instance types with similar workload characteristics."
          ],
          [
            "Target group",
            "Registered destinations used by a load balancer."
          ],
          [
            "Desired capacity",
            "Fleet size an Auto Scaling group aims to maintain."
          ]
        ],
        "summary": [
          "EC2 supplies compute; AMI supplies starting software; instance type supplies capacity.",
          "Choose families based on bottlenecks, not memorized model names.",
          "An EC2 customer normally manages guest OS and application.",
          "Auto Scaling adjusts fleet capacity; ELB distributes traffic.",
          "Persistent EBS and temporary instance store have different failure and lifecycle behavior."
        ],
        "walkthrough": {
          "title": "Launch an API on EC2",
          "steps": [
            [
              "Image",
              "Select a trusted AMI with a supported OS."
            ],
            [
              "Capacity",
              "Choose an instance type matching measured requirements."
            ],
            [
              "Network and identity",
              "Place it in an appropriate subnet, apply security groups and assign a scoped role."
            ],
            [
              "Boot",
              "Start the instance and deploy the application."
            ],
            [
              "Operate",
              "Monitor, patch, scale, back up and replace unhealthy capacity."
            ]
          ],
          "note": "Conceptual walkthrough only; creating cloud resources may incur charges."
        }
      }
    },
    {
      "id": "containers-serverless",
      "title": "Containers, ECS, EKS, Fargate and Lambda",
      "minutes": 50,
      "objective": "Distinguish container images, registries, orchestrators, serverless container capacity and event-driven functions (3.3).",
      "sections": [
        {
          "heading": "1. From a VM to a container",
          "paragraphs": [
            "A VM runs a guest OS on virtual hardware. A container packages application files, dependencies and runtime configuration and normally shares the host kernel through operating-system isolation. An image is a packaged template; a container is a running instance of that image. Containers do not eliminate the need for compute or security.",
            "Amazon Elastic Container Registry (ECR) stores container images. It is not an execution platform. A build pipeline can create an image, push it to ECR and deploy it to an appropriate compute/orchestration service."
          ]
        },
        {
          "heading": "2. Why orchestration exists",
          "paragraphs": [
            "Running a single container locally is easy. Operating dozens of replicas across hosts introduces scheduling, placement, deployment, replacement, service discovery and desired-state management. An orchestrator coordinates those tasks based on configuration.",
            "Amazon Elastic Container Service (ECS) runs and coordinates containers. Amazon Elastic Kubernetes Service (EKS) provides managed Kubernetes control-plane capabilities so teams can use Kubernetes APIs and tooling. Both can run appropriate workloads on EC2-backed capacity or supported Fargate capacity. The choice depends on portability, Kubernetes skills, integration and operational complexity."
          ]
        },
        {
          "heading": "3. Fargate and compute ownership",
          "paragraphs": [
            "AWS Fargate supplies serverless compute capacity for supported ECS tasks and EKS pods. You specify workload resource requirements rather than operating a fleet of underlying servers. You still own the container image, application behavior, configuration, access permissions and supported networking setup.",
            "Fargate is capacity, not the container image registry and not itself the ECS/EKS orchestration control plane. EC2-backed containers may be suitable when workloads need host-level control or custom capacity characteristics."
          ]
        },
        {
          "heading": "4. Lambda and event-driven execution",
          "paragraphs": [
            "AWS Lambda runs functions in response to invocations, such as an API request, object-created event or queue event. AWS manages the execution infrastructure and scales supported invocations. Functions have runtime, concurrency, duration and other constraints; avoid assuming they are ideal for every long-running process.",
            "Functions should tolerate repeated events where delivery semantics require it. Keep durable application state outside individual executions. Lambda can use supported container images as a packaging format, but that does not make it a general-purpose container orchestrator."
          ]
        },
        {
          "heading": "5. Select the right abstraction",
          "paragraphs": [
            "For a continuously running containerized API, ECS or EKS may be natural; Fargate removes much host management. For event-triggered work with bounded execution, Lambda can be appropriate. For CPU-heavy queued jobs, evaluate Batch. For custom kernel/OS requirements, EC2 offers more control.",
            "Serverless does not mean servers cease to exist or costs are zero. Evaluate execution, request volume, networking, storage and dependent service costs. Choose the simplest abstraction satisfying requirements."
          ]
        }
      ],
      "example": "A Go API is built into a container image and pushed to ECR. ECS maintains the desired number of tasks on Fargate. An S3 upload separately triggers a short Lambda function to create metadata. Both workloads use scoped IAM roles.",
      "trap": "Fargate is not an image registry. ECR cannot run an image by itself. Lambda is not automatically the best choice for long-lived workloads. Serverless does not eliminate application security.",
      "interview": "Compare ECS on EC2, ECS on Fargate and Lambda for an API. Discuss workload shape, startup latency, runtime constraints, networking, control, cost and team skill.",
      "recall": [
        [
          "Where are container images stored?",
          "ECR."
        ],
        [
          "ECS vs EKS?",
          "AWS-native container orchestration vs managed Kubernetes."
        ],
        [
          "Fargate vs Lambda?",
          "Serverless container capacity vs function execution."
        ]
      ],
      "quiz": [
        {
          "stem": "A team needs a private managed registry for container images. Which service?",
          "options": [
            "Amazon ECS",
            "Amazon EKS",
            "AWS Lambda",
            "Amazon ECR"
          ],
          "correct": [
            3
          ],
          "why": "ECR stores and distributes container images."
        },
        {
          "stem": "An organization already uses Kubernetes APIs and wants an AWS-managed Kubernetes control plane. Which service?",
          "options": [
            "Amazon EKS",
            "AWS Batch",
            "Amazon ECR",
            "AWS Elastic Beanstalk"
          ],
          "correct": [
            0
          ],
          "why": "EKS provides managed Kubernetes capabilities."
        },
        {
          "stem": "Which service supplies serverless compute capacity for supported ECS tasks?",
          "options": [
            "Amazon CloudFront",
            "AWS Fargate",
            "Amazon Route 53",
            "Amazon EFS"
          ],
          "correct": [
            1
          ],
          "why": "Fargate runs supported container tasks without customer-managed host fleets."
        },
        {
          "stem": "Which TWO services are container orchestration choices?",
          "options": [
            "Amazon ECS",
            "Amazon S3",
            "Amazon EKS",
            "AWS Secrets Manager",
            "AWS Budgets"
          ],
          "correct": [
            0,
            2
          ],
          "why": "ECS and EKS coordinate container workloads."
        },
        {
          "stem": "An S3 object-created event should trigger a short image processing function. Which compute service is a natural fit?",
          "options": [
            "Amazon Lightsail",
            "AWS Outposts",
            "AWS Lambda",
            "Amazon ECR"
          ],
          "correct": [
            2
          ],
          "why": "Lambda can execute a function in response to supported events."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Amazon ECS",
          "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html"
        },
        {
          "title": "Amazon EKS",
          "url": "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html"
        },
        {
          "title": "Amazon ECR",
          "url": "https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html"
        },
        {
          "title": "AWS Fargate",
          "url": "https://aws.amazon.com/fargate/"
        },
        {
          "title": "AWS Lambda",
          "url": "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
        }
      ],
      "reference": {
        "lead": "The question is not simply VM versus container. Separate application packaging, orchestration and the capacity on which it runs.",
        "tables": [
          {
            "title": "Container layers",
            "headers": [
              "Component",
              "Responsibility"
            ],
            "rows": [
              [
                "Docker/container image",
                "Packaged application"
              ],
              [
                "ECR",
                "Store and distribute images"
              ],
              [
                "ECS",
                "AWS container orchestration"
              ],
              [
                "EKS",
                "Managed Kubernetes control plane"
              ],
              [
                "EC2",
                "Customer-managed worker capacity"
              ],
              [
                "Fargate",
                "Serverless container capacity"
              ],
              [
                "Lambda",
                "Event-driven function execution"
              ]
            ]
          },
          {
            "title": "Workload decisions",
            "headers": [
              "Scenario",
              "Service"
            ],
            "rows": [
              [
                "Store an OCI-compatible container image",
                "ECR"
              ],
              [
                "Manage container tasks using AWS-native orchestration",
                "ECS"
              ],
              [
                "Use Kubernetes APIs and ecosystem",
                "EKS"
              ],
              [
                "Run supported container tasks without managing hosts",
                "Fargate"
              ],
              [
                "Resize image after an upload event",
                "Lambda"
              ],
              [
                "Host requires custom operating-system access",
                "EC2"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Image",
            "Packaged filesystem and metadata used to run a container."
          ],
          [
            "Container",
            "Isolated running workload created from an image."
          ],
          [
            "Orchestrator",
            "System coordinating deployment, scheduling and desired workload state."
          ],
          [
            "Function",
            "Code invoked to perform a bounded task."
          ],
          [
            "Concurrency",
            "Number of executions or requests handled simultaneously."
          ]
        ],
        "summary": [
          "ECR stores images; ECS and EKS orchestrate; EC2 or Fargate provides capacity.",
          "EKS is the Kubernetes choice, not the registry.",
          "Fargate avoids host fleet administration for supported container workloads.",
          "Lambda executes functions on demand and has execution constraints.",
          "Customer responsibility for code, dependencies and access remains."
        ],
        "walkthrough": {
          "title": "Ship a containerized API",
          "steps": [
            [
              "Build",
              "Package application and dependencies into a container image."
            ],
            [
              "Store",
              "Push the image to ECR under authorized access."
            ],
            [
              "Orchestrate",
              "Configure ECS service or Kubernetes workload on EKS."
            ],
            [
              "Supply capacity",
              "Choose supported EC2 or Fargate capacity."
            ],
            [
              "Operate",
              "Observe health, roll out changes, scale and replace failed tasks."
            ]
          ],
          "note": "Conceptual deployment path. Provisioning resources in AWS is not required to learn it."
        }
      }
    },
    {
      "id": "vpc-networking",
      "title": "VPC, subnets, routing and network security",
      "minutes": 55,
      "objective": "Identify VPC components and distinguish routing, internet/NAT gateways, security groups and network ACLs (3.5).",
      "sections": [
        {
          "heading": "1. Network basics before AWS",
          "paragraphs": [
            "An IP address identifies a network interface. CIDR notation describes a range of addresses, for example 10.0.0.0/16. A route table matches destinations and identifies where packets should be forwarded. A port identifies a transport-level application endpoint, such as TCP 443 for many HTTPS services.",
            "Amazon VPC is scoped to a Region. Subnets are ranges of addresses within a VPC, and each subnet belongs to one AZ. A VPC can contain subnets in several AZs to support resilient architecture."
          ]
        },
        {
          "heading": "2. Public and private subnets",
          "paragraphs": [
            "A public subnet has a route to an internet gateway. For direct IPv4 internet connectivity, an EC2 instance also needs a suitable public address, network rules and operating configuration. A private subnet has no direct internet gateway route; its resources may still reach services through configured private connectivity or outbound routes.",
            "An internet gateway enables appropriate communication between a VPC and the internet. A public NAT gateway can let private-subnet IPv4 resources initiate outbound connections to the internet while not allowing unsolicited inbound connections through that NAT path. Public NAT gateways normally reside in public subnets and require appropriate routes."
          ]
        },
        {
          "heading": "3. Security groups and NACLs",
          "paragraphs": [
            "A security group acts as a stateful virtual firewall for associated network interfaces/resources. It supports allow rules, and return traffic for permitted flows is automatically allowed by stateful behavior. A network ACL acts at the subnet boundary, is stateless and supports both allow and deny rules; response traffic must be permitted by the applicable rules.",
            "Security groups and NACLs are not IAM policies. IAM authorizes AWS API operations; network security controls packet reachability. An instance can have permission to read S3 but still lack an appropriate network path."
          ]
        },
        {
          "heading": "4. Private service connectivity",
          "paragraphs": [
            "VPC endpoints provide private connectivity to supported services without requiring an internet gateway or NAT path. Gateway endpoints support S3 and DynamoDB in relevant configurations; interface endpoints use AWS PrivateLink technology and private network interfaces. PrivateLink can expose supported services privately across VPCs/accounts without exposing them publicly.",
            "VPC peering connects compatible VPC networks directly; it is not transitive routing. Transit Gateway provides a central connectivity hub for many networks. Network design also requires compatible address ranges, routing, DNS and permissions."
          ]
        },
        {
          "heading": "5. A secure three-tier mental model",
          "paragraphs": [
            "A public-facing load balancer can receive HTTPS traffic, application instances can run in private subnets, and databases can occupy private database subnets. Allow app access from the load balancer where appropriate, and database access from the application security group. Avoid opening a database directly to the internet.",
            "Use multiple AZs and appropriate routing/failure planning. NAT and other connectivity services may incur costs. Do not assume a private subnet is automatically isolated from all other networks; review its route tables and network controls."
          ]
        }
      ],
      "example": "A public ALB serves an API running on EC2 in two private subnets. The API reaches a database in private subnets and accesses S3 via an appropriate VPC endpoint. The database allows application connections only, and workloads use IAM roles for AWS APIs.",
      "trap": "Public subnet does not guarantee public reachability. NAT gateway is not a reverse proxy. NACL is stateless, security group stateful. IAM and packet filtering solve different problems.",
      "interview": "Design the networking boundaries for a multi-AZ service. Explain subnet placement, egress, network security, IAM, endpoint access and what happens if a route or security rule is incorrect.",
      "recall": [
        [
          "VPC vs subnet?",
          "Regional network vs address range within one AZ."
        ],
        [
          "Security group vs NACL?",
          "Stateful resource-associated allow rules vs stateless subnet allow/deny rules."
        ],
        [
          "Private outbound IPv4 internet connectivity?",
          "Appropriate public NAT gateway and routing."
        ]
      ],
      "quiz": [
        {
          "stem": "An AWS subnet belongs to how many Availability Zones?",
          "options": [
            "All AZs in its Region",
            "One AZ",
            "Two AZs at minimum",
            "Any number chosen at runtime"
          ],
          "correct": [
            1
          ],
          "why": "A subnet is created in a single Availability Zone."
        },
        {
          "stem": "A private IPv4 EC2 instance needs to initiate internet connections without accepting unsolicited inbound connections through the egress path. Which service?",
          "options": [
            "AWS CloudTrail",
            "Amazon Route 53 private hosted zone",
            "Public NAT gateway",
            "Amazon ECR"
          ],
          "correct": [
            2
          ],
          "why": "A public NAT gateway provides appropriate outbound connectivity via translation."
        },
        {
          "stem": "Which TWO characteristics describe security groups?",
          "options": [
            "They are stateful",
            "They support explicit deny rules",
            "They are only attached to a Region",
            "They use allow rules",
            "They replace IAM policies"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Security groups are stateful virtual firewalls with allow rules."
        },
        {
          "stem": "A team wants a private connection from a VPC to a supported AWS service without an internet path. Which component should it evaluate?",
          "options": [
            "Public IP address",
            "Internet gateway only",
            "CloudWatch alarm",
            "VPC endpoint"
          ],
          "correct": [
            3
          ],
          "why": "VPC endpoints provide private connectivity to supported services."
        },
        {
          "stem": "Which component determines the next hop for packets based on their destination?",
          "options": [
            "Route table",
            "IAM group",
            "AWS KMS key",
            "EC2 AMI"
          ],
          "correct": [
            0
          ],
          "why": "Route tables describe forwarding decisions."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Amazon VPC",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
        },
        {
          "title": "VPC security groups",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
        },
        {
          "title": "Network ACLs",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
        },
        {
          "title": "NAT gateways",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
        },
        {
          "title": "AWS PrivateLink",
          "url": "https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html"
        }
      ],
      "reference": {
        "lead": "A VPC is a logically isolated network environment. A route says where traffic can go; a firewall rule says whether it may pass.",
        "tables": [
          {
            "title": "VPC components",
            "headers": [
              "Component",
              "Function"
            ],
            "rows": [
              [
                "VPC",
                "Regional logical network"
              ],
              [
                "Subnet",
                "IP range within one AZ"
              ],
              [
                "Route table",
                "Destination to next hop mapping"
              ],
              [
                "Internet gateway",
                "Internet connectivity for appropriately configured resources"
              ],
              [
                "Public NAT gateway",
                "Private IPv4 outbound internet access"
              ],
              [
                "VPC endpoint",
                "Private access to supported services"
              ],
              [
                "PrivateLink",
                "Private interface-based service connectivity"
              ],
              [
                "Transit Gateway",
                "Central network connectivity hub"
              ]
            ]
          },
          {
            "title": "Security groups vs network ACLs",
            "headers": [
              "Property",
              "Security group",
              "Network ACL"
            ],
            "rows": [
              [
                "Scope",
                "Associated network interfaces/resources",
                "Subnet boundary"
              ],
              [
                "State",
                "Stateful",
                "Stateless"
              ],
              [
                "Rules",
                "Allow only",
                "Allow and deny"
              ],
              [
                "Return traffic",
                "Automatically allowed for permitted connections",
                "Explicit appropriate rules required"
              ]
            ]
          }
        ],
        "terms": [
          [
            "CIDR",
            "Notation identifying an IP network range."
          ],
          [
            "AZ",
            "Availability Zone; a subnet is assigned to one AZ."
          ],
          [
            "Route",
            "Rule selecting a next hop for a destination range."
          ],
          [
            "Stateful",
            "Tracks connections so corresponding response traffic is permitted."
          ],
          [
            "NAT",
            "Network address translation."
          ]
        ],
        "summary": [
          "VPC is regional; a subnet is AZ-specific.",
          "Public subnet routing is not the same as automatically public access.",
          "NAT lets appropriate private resources initiate outbound connectivity; it is not an inbound application endpoint.",
          "Security groups are stateful and allow-only; NACLs are stateless and can deny.",
          "Endpoints and PrivateLink enable private service access."
        ],
        "walkthrough": {
          "title": "Follow a request through a three-tier application",
          "steps": [
            [
              "Public entry",
              "A browser connects to an internet-facing load balancer."
            ],
            [
              "Route",
              "VPC routing delivers the packet along the configured path."
            ],
            [
              "Application tier",
              "Only allowed traffic reaches the private application targets."
            ],
            [
              "Data tier",
              "Database network rules permit intended application connections."
            ],
            [
              "Response",
              "The response travels back through the authorized network path."
            ]
          ],
          "note": "This is a conceptual layout, not a complete network configuration. Actual routing, endpoint and security rules must be designed and tested."
        }
      }
    },
    {
      "id": "network-delivery",
      "title": "DNS, hybrid connectivity and global delivery",
      "minutes": 40,
      "objective": "Choose Route 53, CloudFront, Global Accelerator, API Gateway, VPN, Direct Connect and other connectivity services (3.2, 3.5).",
      "sections": [
        {
          "heading": "1. DNS and Route 53",
          "paragraphs": [
            "The Domain Name System resolves human-friendly names into records used by clients to find endpoints. Amazon Route 53 provides DNS hosting, domain registration and health check/routing capabilities. It can route DNS answers according to policies such as weighted, latency, failover or geolocation where configured.",
            "DNS resolution and health-based routing are not packet forwarding by a load balancer. DNS answers may be cached for their time-to-live (TTL); do not assume every client sees an updated record instantly."
          ]
        },
        {
          "heading": "2. CDN versus global traffic acceleration",
          "paragraphs": [
            "CloudFront delivers HTTP/S content using distributed edge locations and can cache eligible responses, including static files. Cache policy and origin behavior determine whether requests reach the origin. AWS Global Accelerator provides fixed entry IP addresses and routes supported TCP/UDP traffic across the AWS global network to healthy regional endpoints; it does not serve as a content cache.",
            "Use a CDN when reducing origin fetches and delivering web content from edge locations matters. Evaluate Global Accelerator for applications needing stable global entry points and improved routing for supported traffic. The two may complement other routing and load-balancing services."
          ]
        },
        {
          "heading": "3. Expose an application API",
          "paragraphs": [
            "Amazon API Gateway provides managed capabilities to create, publish, secure, monitor and manage supported APIs. It can integrate with Lambda or HTTP backends and apply appropriate throttling and authentication features. An Application Load Balancer primarily distributes HTTP/S traffic to registered healthy targets.",
            "API Gateway does not replace business authorization or code correctness; backend applications still own their business rules and data. For private service exposure between networks, evaluate PrivateLink rather than assuming every service needs a public endpoint."
          ]
        },
        {
          "heading": "4. Connect existing networks",
          "paragraphs": [
            "AWS Site-to-Site VPN provides encrypted connectivity between networks such as a corporate data center and AWS, generally using IPsec tunnels over network connectivity. AWS Client VPN connects authorized individual clients to supported network resources. AWS Direct Connect provides a dedicated network connection to AWS through supported locations/providers; encryption is not automatically implied by a dedicated link.",
            "Transit Gateway can consolidate connectivity among VPCs and on-premises networks. Outposts places selected AWS infrastructure at a customer site. Choose according to bandwidth, latency, predictability, security, cost and provisioning time. Multiple connectivity paths may be needed for resilience."
          ]
        },
        {
          "heading": "5. Distinguish the path",
          "paragraphs": [
            "A user types a domain name; DNS supplies an endpoint; a CDN or accelerator may receive traffic; a load balancer or API Gateway may route it to backend resources. Corporate traffic may instead enter via a VPN or dedicated connection. Each component has an independent purpose and failure mode."
          ]
        }
      ],
      "example": "A company needs a predictable dedicated connection from its data center to AWS and a secure remote access option for individual staff. It evaluates Direct Connect for the dedicated link and Client VPN for users. Public product images use CloudFront, while Route 53 manages the domain.",
      "trap": "Route 53 is not a CDN. Direct Connect is not inherently encrypted. A VPN does not cache website assets. Global Accelerator routes rather than caches.",
      "interview": "Explain how DNS, CDN and application load balancing interact for a global API. Discuss TTL, cache hits, health checks, origin failover and the distinction between connection routing and application routing.",
      "recall": [
        [
          "DNS service?",
          "Amazon Route 53."
        ],
        [
          "CDN versus Global Accelerator?",
          "HTTP content delivery/caching versus optimized routing for supported TCP/UDP traffic."
        ],
        [
          "VPN vs Direct Connect?",
          "Encrypted virtual connectivity versus dedicated physical/network connectivity."
        ]
      ],
      "quiz": [
        {
          "stem": "A website wants to register a domain and manage its authoritative DNS records. Which service?",
          "options": [
            "Amazon CloudFront",
            "AWS Direct Connect",
            "Amazon Route 53",
            "Amazon EBS"
          ],
          "correct": [
            2
          ],
          "why": "Route 53 provides DNS and domain registration capabilities."
        },
        {
          "stem": "Which service is designed to cache eligible website content at edge locations?",
          "options": [
            "AWS Global Accelerator",
            "Amazon CloudFront",
            "AWS Transit Gateway",
            "AWS Client VPN"
          ],
          "correct": [
            1
          ],
          "why": "CloudFront is AWS's CDN."
        },
        {
          "stem": "A company needs a dedicated connection between its data center and AWS. Which service?",
          "options": [
            "AWS Site-to-Site VPN",
            "AWS Lambda",
            "Amazon API Gateway",
            "AWS Direct Connect"
          ],
          "correct": [
            3
          ],
          "why": "Direct Connect provides dedicated network connectivity."
        },
        {
          "stem": "Which service provides managed capabilities for publishing and managing APIs that can invoke Lambda?",
          "options": [
            "Amazon API Gateway",
            "Amazon ECR",
            "AWS Artifact",
            "Amazon EFS"
          ],
          "correct": [
            0
          ],
          "why": "API Gateway creates and manages API endpoints."
        },
        {
          "stem": "Which TWO statements about global network services are accurate?",
          "options": [
            "Route 53 can manage DNS routing",
            "Global Accelerator caches all database queries",
            "CloudFront replaces all backend compute",
            "Global Accelerator routes supported TCP/UDP traffic to healthy endpoints",
            "Direct Connect automatically encrypts every payload"
          ],
          "correct": [
            0,
            3
          ],
          "why": "DNS routing and accelerator traffic routing are distinct supported capabilities."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Route 53",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html"
        },
        {
          "title": "CloudFront",
          "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
        },
        {
          "title": "Global Accelerator",
          "url": "https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html"
        },
        {
          "title": "API Gateway",
          "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html"
        },
        {
          "title": "Direct Connect",
          "url": "https://aws.amazon.com/directconnect/"
        },
        {
          "title": "AWS VPN",
          "url": "https://aws.amazon.com/vpn/"
        }
      ],
      "reference": {
        "lead": "Networking services solve distinct problems: finding an endpoint, connecting networks, accelerating traffic and exposing APIs.",
        "tables": [
          {
            "title": "Network service selection",
            "headers": [
              "Requirement",
              "Service"
            ],
            "rows": [
              [
                "DNS/domain registration/health-based DNS routing",
                "Route 53"
              ],
              [
                "Cache and deliver web content",
                "CloudFront"
              ],
              [
                "Static global IPs and optimized supported traffic routing",
                "Global Accelerator"
              ],
              [
                "Manage HTTP/REST/WebSocket APIs where supported",
                "API Gateway"
              ],
              [
                "Distribute web traffic to healthy targets",
                "Application Load Balancer"
              ],
              [
                "Encrypt network-to-network connection",
                "Site-to-Site VPN"
              ],
              [
                "Individual remote access",
                "Client VPN"
              ],
              [
                "Dedicated network link to AWS",
                "Direct Connect"
              ],
              [
                "Connect many networks through a hub",
                "Transit Gateway"
              ]
            ]
          },
          {
            "title": "CDN, DNS and accelerator",
            "headers": [
              "Service",
              "Primary operation"
            ],
            "rows": [
              [
                "Route 53",
                "Respond to DNS queries"
              ],
              [
                "CloudFront",
                "Deliver/cache HTTP content"
              ],
              [
                "Global Accelerator",
                "Route supported TCP/UDP to regional endpoints"
              ],
              [
                "ELB",
                "Distribute traffic to registered targets"
              ]
            ]
          }
        ],
        "terms": [
          [
            "DNS",
            "Domain Name System."
          ],
          [
            "TTL",
            "Time-to-live for a cached DNS record or other cached item."
          ],
          [
            "CDN",
            "Content delivery network."
          ],
          [
            "IPsec",
            "Protocol suite commonly used to secure VPN traffic."
          ],
          [
            "Dedicated connection",
            "Provisioned network link through an approved provider/location."
          ]
        ],
        "summary": [
          "Route 53 handles DNS; CloudFront handles content delivery.",
          "Global Accelerator does not cache content.",
          "API Gateway manages APIs; ELB distributes traffic.",
          "VPN provides encrypted network connectivity; Direct Connect provides dedicated connectivity, not automatically encryption.",
          "Select network options according to the problem and failure requirements."
        ],
        "walkthrough": {
          "title": "A global client reaches an API",
          "steps": [
            [
              "Resolve",
              "Route 53 returns DNS information according to configured records."
            ],
            [
              "Enter",
              "CloudFront or another entry service receives suitable traffic."
            ],
            [
              "Route",
              "A request that needs backend processing reaches an origin/API endpoint."
            ],
            [
              "Process",
              "The API authenticates and handles the request."
            ],
            [
              "Return",
              "Response travels back, and eligible content may be cached."
            ]
          ],
          "note": "The exact service chain depends on the architecture; not every request needs all services."
        }
      }
    },
    {
      "id": "s3-object-storage",
      "title": "Amazon S3, durability and storage classes",
      "minutes": 50,
      "objective": "Explain object storage, buckets and keys, durability versus availability, storage class choices, lifecycle rules and data protection (3.6, 4.1).",
      "sections": [
        {
          "heading": "1. What is an object?",
          "paragraphs": [
            "An S3 object contains bytes and associated metadata and is identified by a key within a bucket. General-purpose buckets use a flat key namespace; prefixes can resemble folders but are not a conventional disk directory hierarchy. S3 is useful for images, reports, logs, backups, static assets and data lakes.",
            "Applications interact with S3 through APIs and authorized requests. It is not the same as EBS, which presents block storage to compute, or EFS, which exposes a shared file system. S3 provides strong read-after-write consistency for supported object operations, but application concurrency and update semantics still require design."
          ]
        },
        {
          "heading": "2. Durability, availability and protection",
          "paragraphs": [
            "Durability describes how reliably stored data is retained; availability describes whether it can be accessed when required. S3 Standard is designed for eleven nines of durability and 99.99% availability over a year; these are design targets, not a guarantee against every customer error.",
            "Multi-AZ classes distribute data across multiple AZs. Single-AZ classes have different resilience characteristics. Enable appropriate access controls, Block Public Access where needed, encryption and logging. Versioning can preserve older object versions and help recover accidental overwrite/delete; it also creates additional retained data and cost."
          ]
        },
        {
          "heading": "3. Frequent versus infrequent access",
          "paragraphs": [
            "S3 Standard is the default general-purpose frequent-access class. Standard-IA targets long-lived infrequently accessed data with rapid access, but has retrieval charges and minimum-duration/size considerations. One Zone-IA stores data in one AZ and can suit recreatable infrequently accessed data; it is not resilient to losing that AZ.",
            "S3 Intelligent-Tiering automatically moves eligible objects between access tiers based on access patterns, with monitoring/automation charges for applicable objects and optional archive tiers. It is useful for unknown or changing access patterns. Express One Zone provides high-performance single-AZ object storage for suitable latency-sensitive workloads; it is distinct from One Zone-IA."
          ]
        },
        {
          "heading": "4. Archive classes",
          "paragraphs": [
            "Glacier Instant Retrieval is for rarely accessed long-lived archives that need immediate access. Glacier Flexible Retrieval is for archives where restore delays of minutes to hours can be tolerated, depending on retrieval option. Glacier Deep Archive targets very rarely accessed long-term records with longer restoration windows. Evaluate retrieval, minimum duration and access requirements, not just per-GB price.",
            "An archived object that requires restoration is not equivalent to a continuously accessible database. A legal archive may need a defined retention policy, Object Lock where appropriate, and a retrieval procedure; a cheap class alone does not satisfy a regulatory requirement."
          ]
        },
        {
          "heading": "5. Lifecycle, replication and cost",
          "paragraphs": [
            "S3 Lifecycle rules can transition eligible objects to another storage class or expire objects according to configured age and filters. Versioning, replication and lifecycle serve different purposes: keep versions, copy eligible objects, and automate transitions/deletions respectively. Plan retention for current and noncurrent versions.",
            "Charges may include storage, requests, retrieval, data transfer, minimum-duration charges and other features. Use current official pricing and model your access pattern. A transition that looks cheap can cost more for small objects or frequently retrieved archives."
          ]
        }
      ],
      "example": "Your API generates monthly reports. Recent reports are frequently downloaded; old ones are rarely opened but must be retained. Use an appropriate S3 class for active reports, evaluate lifecycle transitions for older data and ensure retrieval deadlines and retention policies are met.",
      "trap": "Standard-IA is not Glacier Deep Archive. One Zone-IA is not multi-AZ. Eleven nines of durability does not mean zero risk of accidental deletion. Lifecycle does not guarantee the lowest possible bill.",
      "interview": "Design a storage lifecycle for billions of objects. Discuss access patterns, retention, versioning, cost per request, retrieval time, data residency and recovery from accidental deletion.",
      "recall": [
        [
          "S3 object vs EBS block?",
          "Object API storage vs attached block volume."
        ],
        [
          "What fits changing access patterns?",
          "S3 Intelligent-Tiering when applicable."
        ],
        [
          "How automate transitions or expiration?",
          "S3 Lifecycle rules."
        ]
      ],
      "quiz": [
        {
          "stem": "Which service is best suited for storing website images as individually addressable objects?",
          "options": [
            "Amazon EBS",
            "Amazon S3",
            "Amazon EC2 instance store",
            "Amazon EFS"
          ],
          "correct": [
            1
          ],
          "why": "S3 stores objects accessed via service APIs."
        },
        {
          "stem": "Which S3 storage class is designed to optimize eligible objects with unknown or changing access patterns?",
          "options": [
            "S3 One Zone-IA",
            "S3 Glacier Deep Archive",
            "S3 Intelligent-Tiering",
            "S3 Express One Zone"
          ],
          "correct": [
            2
          ],
          "why": "Intelligent-Tiering adjusts eligible object tiers based on access patterns."
        },
        {
          "stem": "Records are rarely accessed, but when requested they need immediate millisecond access. Which archive class fits?",
          "options": [
            "S3 Glacier Instant Retrieval",
            "S3 Glacier Flexible Retrieval",
            "S3 Glacier Deep Archive",
            "S3 One Zone-IA"
          ],
          "correct": [
            0
          ],
          "why": "Glacier Instant Retrieval supports immediate access for rare long-lived archives."
        },
        {
          "stem": "Which TWO statements about S3 features are correct?",
          "options": [
            "Versioning guarantees all data can never be deleted",
            "Lifecycle rules can transition eligible objects",
            "One Zone-IA survives complete AZ loss by design",
            "Versioning can preserve prior object versions",
            "Every Glacier class has immediate access"
          ],
          "correct": [
            1,
            3
          ],
          "why": "Lifecycle automates transitions and versioning retains object versions."
        },
        {
          "stem": "Which storage class specifically targets high-performance latency-sensitive object workloads in one AZ?",
          "options": [
            "S3 Standard-IA",
            "S3 Glacier Deep Archive",
            "S3 Standard",
            "S3 Express One Zone"
          ],
          "correct": [
            3
          ],
          "why": "Express One Zone provides high-performance single-zone object storage."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "S3 concepts",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
        },
        {
          "title": "S3 storage classes",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
        },
        {
          "title": "S3 lifecycle",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
        },
        {
          "title": "S3 versioning",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
        },
        {
          "title": "S3 pricing",
          "url": "https://aws.amazon.com/s3/pricing/"
        }
      ],
      "reference": {
        "lead": "Object storage is an API-accessible collection of data objects, not a normal attached disk. Choose the storage class by access pattern and recovery needs.",
        "tables": [
          {
            "title": "Storage class decision",
            "headers": [
              "Class",
              "Best fit",
              "Access/resilience consideration"
            ],
            "rows": [
              [
                "Standard",
                "Frequently accessed objects",
                "Fast, multi-AZ"
              ],
              [
                "Intelligent-Tiering",
                "Unknown/changing access",
                "Automated eligible tiers, monitoring cost"
              ],
              [
                "Standard-IA",
                "Infrequent but quickly accessed",
                "Multi-AZ, retrieval fees"
              ],
              [
                "One Zone-IA",
                "Recreatable infrequent objects",
                "Single AZ, retrieval fees"
              ],
              [
                "Express One Zone",
                "Latency-sensitive high-performance objects",
                "Single AZ"
              ],
              [
                "Glacier Instant Retrieval",
                "Rare archive, immediate access",
                "Rapid access, retrieval fees"
              ],
              [
                "Glacier Flexible Retrieval",
                "Long-lived archive",
                "Restore delay"
              ],
              [
                "Glacier Deep Archive",
                "Very rarely retrieved archive",
                "Longer restore delay"
              ]
            ]
          },
          {
            "title": "Data protection features",
            "headers": [
              "Feature",
              "What it addresses"
            ],
            "rows": [
              [
                "Block Public Access",
                "Restricts public access configurations"
              ],
              [
                "Versioning",
                "Retains object versions"
              ],
              [
                "Lifecycle",
                "Transitions/expirations under rules"
              ],
              [
                "Replication",
                "Copies eligible objects to configured destinations"
              ],
              [
                "Object Lock",
                "Retention controls for eligible objects"
              ],
              [
                "Encryption",
                "Protects data representation and access paths"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Bucket",
            "Container for S3 objects."
          ],
          [
            "Object key",
            "Identifier of an object within a bucket."
          ],
          [
            "Durability",
            "Likelihood data remains intact over time."
          ],
          [
            "Availability",
            "Ability to access the service/data when needed."
          ],
          [
            "Lifecycle",
            "Rules for storage transitions and expiry."
          ],
          [
            "Retrieval fee",
            "Charge associated with accessing eligible infrequent/archive storage."
          ]
        ],
        "summary": [
          "S3 is object storage, not an attached block disk.",
          "Durability and availability are different.",
          "Choose storage class by access frequency, restoration delay, resilience and total cost.",
          "Versioning, lifecycle and replication have distinct purposes.",
          "Private access and data retention remain customer responsibilities."
        ],
        "walkthrough": {
          "title": "Manage a report throughout its lifetime",
          "steps": [
            [
              "Upload",
              "Write a report to an authorized bucket with the required protection settings."
            ],
            [
              "Active",
              "Keep it in a suitable frequent-access class while users request it."
            ],
            [
              "Cool down",
              "Evaluate lifecycle transition after access declines."
            ],
            [
              "Archive",
              "Choose a class matching the required retrieval window."
            ],
            [
              "Expire",
              "Delete according to verified retention policy, including version handling."
            ]
          ],
          "note": "Lifecycle behavior and charges depend on object size, class, transitions, versioning and applicable rules."
        }
      }
    },
    {
      "id": "block-file-backup",
      "title": "EBS, EFS, FSx, Storage Gateway and recovery",
      "minutes": 45,
      "objective": "Distinguish block, file and object storage; select EBS, instance store, EFS, FSx, Storage Gateway, Backup and disaster recovery tools (3.6).",
      "sections": [
        {
          "heading": "1. Block storage",
          "paragraphs": [
            "Block storage presents addressable blocks that an operating system can format as a file system or use directly. Amazon Elastic Block Store (EBS) provides persistent block volumes for EC2 within the relevant AZ. Volumes can be detached or attached subject to supported configurations; root-volume deletion depends on termination settings.",
            "EBS volume types differ in performance and cost, including SSD-oriented general-purpose and provisioned IOPS types and throughput-oriented HDD types for appropriate workloads. EBS snapshots back up volume data and can be used to create new volumes, including supported cross-AZ restore paths. A snapshot is not a continuously running database replica."
          ]
        },
        {
          "heading": "2. Temporary local storage",
          "paragraphs": [
            "EC2 instance store provides block storage physically associated with the host for supported instance types. It is suited to scratch data, caches or replicated data that can be rebuilt. Data can be lost when the instance stops, terminates or the underlying device fails. Do not rely on instance store for the only copy of essential data."
          ]
        },
        {
          "heading": "3. Shared file storage",
          "paragraphs": [
            "Amazon Elastic File System (EFS) offers managed file storage accessed through the Network File System (NFS) protocol for supported Linux-compatible workloads. Multiple compatible clients can mount the file system and share files. Regional and One Zone configurations have different resilience properties.",
            "Amazon FSx provides managed file systems for particular technologies, including Windows File Server, Lustre, NetApp ONTAP and OpenZFS. Choose Windows File Server for compatible SMB/Windows use cases; Lustre for high-performance parallel file processing; ONTAP or OpenZFS for corresponding filesystem requirements. Check engine and feature support."
          ]
        },
        {
          "heading": "4. Hybrid storage and centralized backups",
          "paragraphs": [
            "AWS Storage Gateway connects on-premises applications to supported cloud-backed storage interfaces with local caching where applicable. File Gateway supports file protocols for cloud-backed file/object workflows; volume and tape gateway use cases differ. It helps integrate existing systems without rewriting every storage client.",
            "AWS Backup centralizes backup policy, scheduling, retention and supported recovery management across eligible services. Its coverage and features depend on resource type and Region. AWS Elastic Disaster Recovery helps replicate supported source servers for recovery on AWS with orchestrated recovery capabilities; backups and disaster recovery solve related but distinct problems."
          ]
        },
        {
          "heading": "5. Match protection to recovery objectives",
          "paragraphs": [
            "Define RPO and RTO. A periodic snapshot may be adequate when some data-loss window and restore delay are acceptable. Continuous replication can reduce data loss but may propagate logical corruption; independent recovery points and restore tests still matter. Monitor backup completion, encrypt and restrict access, and test restoration."
          ]
        }
      ],
      "example": "A Linux analytics service shares processing files across several instances, while each instance has its own boot volume. EFS supports shared files, EBS supports the boot volume, and AWS Backup can help centralize appropriate backup policies. The application tests restoration before relying on its backups.",
      "trap": "EBS is not a general multi-AZ shared NFS filesystem. Instance store is not a backup. AWS Backup is not itself a load balancer or continuous availability guarantee.",
      "interview": "Explain how to choose persistent storage and disaster recovery for a database and a stateless worker fleet. Discuss failure domains, recovery-point consistency, backup encryption, restore testing and cost.",
      "recall": [
        [
          "EBS vs EFS?",
          "Block volumes for compute vs managed shared NFS files."
        ],
        [
          "Windows SMB shared file service?",
          "FSx for Windows File Server."
        ],
        [
          "Which service centralizes backup policies?",
          "AWS Backup."
        ]
      ],
      "quiz": [
        {
          "stem": "A Linux application needs shared NFS filesystem access from several compatible EC2 instances. Which service?",
          "options": [
            "Amazon EBS",
            "Amazon S3 Glacier",
            "Amazon EFS",
            "EC2 instance store"
          ],
          "correct": [
            2
          ],
          "why": "EFS is a managed NFS file system suitable for shared access."
        },
        {
          "stem": "A Windows application requires a managed SMB-compatible file system. Which option?",
          "options": [
            "FSx for Windows File Server",
            "Amazon EBS snapshot",
            "Amazon DynamoDB",
            "Amazon S3 Glacier Deep Archive"
          ],
          "correct": [
            0
          ],
          "why": "FSx for Windows File Server supports Windows-compatible file sharing."
        },
        {
          "stem": "A team needs persistent block storage for an EC2 boot disk. Which service?",
          "options": [
            "Amazon SQS",
            "Amazon EBS",
            "Amazon EFS",
            "AWS Storage Gateway tape interface"
          ],
          "correct": [
            1
          ],
          "why": "EBS supplies persistent block storage for EC2."
        },
        {
          "stem": "Which TWO services are appropriate for centralized backup management and hybrid storage integration respectively?",
          "options": [
            "Amazon Route 53",
            "AWS Backup",
            "Amazon CloudFront",
            "AWS Storage Gateway",
            "Amazon Cognito"
          ],
          "correct": [
            1,
            3
          ],
          "why": "AWS Backup manages supported backups; Storage Gateway connects existing storage workflows to AWS."
        },
        {
          "stem": "A company wants to replicate supported servers and recover them in AWS after a disaster. Which service specifically addresses this?",
          "options": [
            "AWS Config",
            "Amazon Athena",
            "Amazon Macie",
            "AWS Elastic Disaster Recovery"
          ],
          "correct": [
            3
          ],
          "why": "Elastic Disaster Recovery supports server replication and recovery in AWS."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Amazon EBS",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html"
        },
        {
          "title": "Instance store",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html"
        },
        {
          "title": "Amazon EFS",
          "url": "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html"
        },
        {
          "title": "Amazon FSx",
          "url": "https://aws.amazon.com/fsx/"
        },
        {
          "title": "AWS Backup",
          "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
        },
        {
          "title": "Storage Gateway",
          "url": "https://aws.amazon.com/storagegateway/"
        }
      ],
      "reference": {
        "lead": "The storage interface matters as much as capacity. A database block device, shared filesystem and object store are not interchangeable.",
        "tables": [
          {
            "title": "Storage interfaces",
            "headers": [
              "Need",
              "AWS option",
              "Interface"
            ],
            "rows": [
              [
                "EC2 boot disk / application volume",
                "EBS",
                "Block"
              ],
              [
                "Temporary local scratch",
                "Instance store",
                "Block"
              ],
              [
                "Shared Linux files",
                "EFS",
                "NFS file"
              ],
              [
                "Managed Windows shared files",
                "FSx for Windows File Server",
                "SMB file"
              ],
              [
                "Parallel HPC filesystem",
                "FSx for Lustre",
                "File"
              ],
              [
                "Object archives and media",
                "S3",
                "Object API"
              ],
              [
                "Existing on-prem storage access",
                "Storage Gateway",
                "Hybrid file/volume/tape patterns"
              ]
            ]
          },
          {
            "title": "Recovery decisions",
            "headers": [
              "Goal",
              "Tool / concept"
            ],
            "rows": [
              [
                "Recover volume from a point in time",
                "EBS snapshot"
              ],
              [
                "Centralize supported backup policies",
                "AWS Backup"
              ],
              [
                "Recover supported source servers in AWS",
                "Elastic Disaster Recovery"
              ],
              [
                "Keep app available across faults",
                "Redundancy and failover design"
              ],
              [
                "Confirm recoverability",
                "Restore testing"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Block storage",
            "Storage addressed as blocks, typically exposed as a device."
          ],
          [
            "File storage",
            "Shared hierarchical files and directories using filesystem protocols."
          ],
          [
            "NFS",
            "Network File System protocol."
          ],
          [
            "SMB",
            "Server Message Block file-sharing protocol."
          ],
          [
            "Snapshot",
            "Point-in-time backup representation of supported data."
          ],
          [
            "Restore",
            "Reconstruct usable data or infrastructure from a recovery source."
          ]
        ],
        "summary": [
          "EBS provides persistent block volumes; instance store is temporary local storage.",
          "EFS provides shared NFS file access; FSx offers specialized managed file systems.",
          "Storage Gateway connects hybrid storage workflows.",
          "AWS Backup centralizes supported backup management; disaster recovery requires a recovery plan.",
          "Test recovery against RPO/RTO rather than assuming successful backup equals successful restore."
        ],
        "walkthrough": {
          "title": "Recover a failed EC2 data volume",
          "steps": [
            [
              "Prepare",
              "Define backup frequency, retention and permissions."
            ],
            [
              "Capture",
              "Create a supported EBS snapshot before a failure."
            ],
            [
              "Failure",
              "The application's existing volume becomes unavailable."
            ],
            [
              "Restore",
              "Create a compatible volume from a recovery point and attach as appropriate."
            ],
            [
              "Validate",
              "Check filesystem and application consistency before serving traffic."
            ]
          ],
          "note": "A crash-consistent snapshot may not guarantee application-level consistency. Use workload-appropriate backup coordination."
        }
      }
    },
    {
      "id": "database-services",
      "title": "Relational, NoSQL, cache and database migration",
      "minutes": 55,
      "objective": "Select relational and nonrelational databases, caching, managed versus self-managed choices, availability/replicas and DMS/SCT (3.4).",
      "sections": [
        {
          "heading": "1. Start with data shape and queries",
          "paragraphs": [
            "A relational database represents data in tables with rows, columns and relationships. SQL enables queries, joins and transactions. A repository analytics app may use relational tables for users, projects and membership relationships. Transactions can group updates that must succeed or fail together.",
            "NoSQL describes several nonrelational models. A key-value or document design often starts with access patterns: what keys do requests use, what relationships matter, and what latency/throughput is expected? It is not automatically schema-free in application practice or always faster than relational storage."
          ]
        },
        {
          "heading": "2. Relational databases and management boundaries",
          "paragraphs": [
            "Amazon RDS manages infrastructure and common administration for supported relational engines such as PostgreSQL and MySQL. Amazon Aurora is an AWS-managed relational engine compatible with supported MySQL/PostgreSQL ecosystems and has a distinct distributed storage architecture. RDS does not eliminate schema design, query tuning, access and capacity decisions.",
            "A self-managed database on EC2 may suit requirements for unsupported extensions, specific versions or OS-level control. It increases customer responsibilities for backups, patching and high availability. Start with a managed database when it satisfies requirements, not by default in every case."
          ]
        },
        {
          "heading": "3. Multi-AZ and replicas",
          "paragraphs": [
            "A traditional RDS Multi-AZ DB instance deployment uses a standby in another AZ for redundancy and automatic failover; that standby is not used for read scaling. Read replicas are commonly used to offload read traffic and may be asynchronously replicated. Multi-AZ DB cluster deployments are a distinct configuration with readable secondary instances; Aurora also has its own architecture.",
            "Read scaling and disaster recovery are different goals. Replication lag and failover behavior affect correctness; a replica is not an independent point-in-time backup. Avoid absolute statements that every Multi-AZ configuration is unreadable."
          ]
        },
        {
          "heading": "4. NoSQL and in-memory services",
          "paragraphs": [
            "Amazon DynamoDB provides managed key-value and document database capabilities. Design partition keys and access patterns deliberately. Amazon DocumentDB provides a managed document database with MongoDB compatibility for supported features; Amazon Neptune targets graph relationships and graph queries.",
            "Amazon ElastiCache provides managed in-memory caching/data-store capabilities using supported engines. A cache can reduce repeated database reads, but invalidation, eviction, consistency and cache misses need design. It should not be treated as the only durable data store unless the selected engine/configuration and application requirements specifically justify it."
          ]
        },
        {
          "heading": "5. Migrate the database",
          "paragraphs": [
            "AWS Database Migration Service (DMS) supports data migration and ongoing replication for compatible source and target combinations. AWS Schema Conversion Tool (SCT) helps assess and convert schema/database objects in supported heterogeneous migrations. Schema conversion and data replication are different tasks.",
            "Plan compatible types and features, migrate initial data, track ongoing changes when applicable, validate counts and semantics, and cut over safely. Check official service availability and alternatives because tooling evolves."
          ]
        }
      ],
      "example": "A backend uses PostgreSQL and performs transactions across membership and project tables. RDS reduces infrastructure operations, ElastiCache can reduce repetitive read load, and a separate S3 bucket stores generated exports. If a key-value workload requires predictable key access at scale, evaluate DynamoDB rather than forcing every query into one database.",
      "trap": "RDS and DynamoDB are not interchangeable. ElastiCache is not object storage. A read replica is not identical to a traditional Multi-AZ standby. DMS does not automatically convert every schema.",
      "interview": "Compare RDS PostgreSQL, DynamoDB and ElastiCache for an API. Explain access patterns, transactions, hot keys, caching consistency, replication lag and failure recovery.",
      "recall": [
        [
          "RDS vs DynamoDB?",
          "Managed relational engines vs managed key-value/document database."
        ],
        [
          "ElastiCache purpose?",
          "In-memory caching/data-store capabilities."
        ],
        [
          "DMS vs SCT?",
          "Data migration/replication vs schema assessment/conversion."
        ]
      ],
      "quiz": [
        {
          "stem": "A workload requires managed PostgreSQL with relational tables and transactions. Which service is most appropriate?",
          "options": [
            "Amazon DynamoDB",
            "Amazon Neptune",
            "Amazon RDS",
            "Amazon S3"
          ],
          "correct": [
            2
          ],
          "why": "RDS supports managed relational engines including PostgreSQL."
        },
        {
          "stem": "An application needs managed key-value access using well-defined partition keys. Which service?",
          "options": [
            "Amazon DynamoDB",
            "Amazon DocumentDB",
            "Amazon EFS",
            "Amazon Redshift"
          ],
          "correct": [
            0
          ],
          "why": "DynamoDB provides managed key-value and document database capabilities."
        },
        {
          "stem": "A team wants to reduce repeated database reads using a managed in-memory cache. Which service?",
          "options": [
            "AWS DMS",
            "Amazon Neptune",
            "Amazon RDS Multi-AZ standby",
            "Amazon ElastiCache"
          ],
          "correct": [
            3
          ],
          "why": "ElastiCache provides managed in-memory caching/data-store capabilities."
        },
        {
          "stem": "Which TWO services are used for data migration/replication and supported heterogeneous schema conversion respectively?",
          "options": [
            "AWS Database Migration Service",
            "Amazon CloudFront",
            "Amazon ECR",
            "AWS Schema Conversion Tool",
            "AWS Shield"
          ],
          "correct": [
            0,
            3
          ],
          "why": "DMS moves data; SCT helps assess and convert schemas."
        },
        {
          "stem": "In a traditional RDS Multi-AZ DB instance deployment, what is the primary role of the standby?",
          "options": [
            "Serve all independent read queries",
            "Provide redundancy and failover",
            "Store unrelated objects",
            "Replace all database backups"
          ],
          "correct": [
            1
          ],
          "why": "The traditional standby is used for failover rather than read scaling."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Cloud Technology and Services",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html"
        },
        {
          "title": "Amazon RDS",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
        },
        {
          "title": "Amazon Aurora",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"
        },
        {
          "title": "DynamoDB",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
        },
        {
          "title": "Amazon ElastiCache",
          "url": "https://aws.amazon.com/elasticache/"
        },
        {
          "title": "AWS DMS",
          "url": "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html"
        },
        {
          "title": "AWS SCT",
          "url": "https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html"
        }
      ],
      "reference": {
        "lead": "Choose a database by its access patterns, consistency requirements and operational constraints, not simply by which product is popular.",
        "tables": [
          {
            "title": "Database choice",
            "headers": [
              "Data / access pattern",
              "Service"
            ],
            "rows": [
              [
                "Relational SQL, managed engines",
                "Amazon RDS"
              ],
              [
                "AWS relational engine compatible with MySQL/PostgreSQL",
                "Amazon Aurora"
              ],
              [
                "Key-value/document access at scale",
                "Amazon DynamoDB"
              ],
              [
                "MongoDB-compatible document workloads",
                "Amazon DocumentDB"
              ],
              [
                "Graph traversal and relationships",
                "Amazon Neptune"
              ],
              [
                "In-memory caching/data store",
                "Amazon ElastiCache"
              ],
              [
                "Custom database engine/OS control",
                "Self-managed on EC2"
              ]
            ]
          },
          {
            "title": "Availability and migration",
            "headers": [
              "Feature",
              "Primary goal"
            ],
            "rows": [
              [
                "Traditional RDS Multi-AZ instance deployment",
                "Redundancy and failover"
              ],
              [
                "Read replica",
                "Read scaling, with replication considerations"
              ],
              [
                "Multi-AZ DB cluster",
                "Availability with readable secondaries in supported configurations"
              ],
              [
                "Backup",
                "Point-in-time recovery / restore"
              ],
              [
                "DMS",
                "Move or replicate compatible data"
              ],
              [
                "SCT",
                "Assess/convert supported database schemas"
              ]
            ]
          }
        ],
        "terms": [
          [
            "SQL",
            "Structured Query Language for relational operations."
          ],
          [
            "Transaction",
            "Logical unit of work with defined consistency semantics."
          ],
          [
            "Partition key",
            "Attribute used in distributing and accessing items in supported databases."
          ],
          [
            "Read replica",
            "Replica intended for read workloads, with replication constraints."
          ],
          [
            "Cache",
            "Fast storage for frequently accessed data."
          ],
          [
            "Replication lag",
            "Delay between source changes and replica application."
          ]
        ],
        "summary": [
          "Relational databases suit structured relationships and transactions; NoSQL choices follow access patterns.",
          "RDS and Aurora reduce database infrastructure management.",
          "Traditional Multi-AZ standby is for failover; read replicas address reads; Multi-AZ cluster is a distinct readable-secondary design.",
          "DynamoDB, DocumentDB, Neptune and ElastiCache solve different data problems.",
          "DMS moves/replicates data; SCT helps with schema conversion."
        ],
        "walkthrough": {
          "title": "Select storage for a repository service",
          "steps": [
            [
              "Model",
              "Users, projects and permissions have relational relationships."
            ],
            [
              "Choose",
              "Evaluate RDS PostgreSQL for relational constraints and SQL queries."
            ],
            [
              "Improve",
              "Add an appropriate cache for frequently requested summaries."
            ],
            [
              "Protect",
              "Use backups and appropriate multi-AZ/failover configuration."
            ],
            [
              "Observe",
              "Measure query latency, connection limits, replication behavior and cost."
            ]
          ],
          "note": "Illustrative architecture only; the best service depends on actual application requirements."
        }
      }
    }
  ],
  "checkpoint": [
    {
      "stem": "A team needs full guest OS control for a long-running application. Which service provides this most directly?",
      "options": [
        "AWS Lambda",
        "Amazon EC2",
        "Amazon S3",
        "Amazon ECR"
      ],
      "correct": [
        1
      ],
      "why": "EC2 virtual machines provide guest OS control."
    },
    {
      "stem": "A containerized workload should run without the team maintaining worker hosts. Which compute option fits supported ECS tasks?",
      "options": [
        "Amazon RDS",
        "AWS Fargate",
        "Amazon ECR",
        "AWS Direct Connect"
      ],
      "correct": [
        1
      ],
      "why": "Fargate supplies serverless container capacity."
    },
    {
      "stem": "Which TWO components are associated with private VPC connectivity and subnet-level stateless filtering?",
      "options": [
        "VPC endpoint",
        "Amazon Route 53 domain registration",
        "Network ACL",
        "IAM group",
        "S3 Lifecycle"
      ],
      "correct": [
        0,
        2
      ],
      "why": "Endpoints provide private service access; NACLs filter at subnet level."
    },
    {
      "stem": "An organization needs dedicated connectivity from its facility to AWS. Which service?",
      "options": [
        "Amazon CloudFront",
        "AWS Client VPN",
        "AWS Direct Connect",
        "AWS API Gateway"
      ],
      "correct": [
        2
      ],
      "why": "Direct Connect provides a dedicated connection."
    },
    {
      "stem": "A report must be retained for years and rarely retrieved; longer restore times are acceptable. Which S3 class is designed for this?",
      "options": [
        "S3 Standard",
        "S3 Express One Zone",
        "S3 Standard-IA",
        "S3 Glacier Deep Archive"
      ],
      "correct": [
        3
      ],
      "why": "Deep Archive targets very rarely retrieved long-term archive objects."
    },
    {
      "stem": "Multiple Linux instances need access to one shared file hierarchy over NFS. Which service?",
      "options": [
        "Amazon EFS",
        "Amazon EBS snapshots",
        "Amazon SQS",
        "Amazon DocumentDB"
      ],
      "correct": [
        0
      ],
      "why": "EFS supports shared NFS files."
    },
    {
      "stem": "A graph application traverses relationships between entities. Which managed database?",
      "options": [
        "Amazon Neptune",
        "Amazon RDS",
        "Amazon ElastiCache",
        "Amazon S3"
      ],
      "correct": [
        0
      ],
      "why": "Neptune is designed for graph databases."
    },
    {
      "stem": "A team wants to route HTTP requests to healthy targets and adjust the size of the target fleet. Which TWO capabilities?",
      "options": [
        "Amazon Macie",
        "Elastic Load Balancing",
        "AWS Secrets Manager",
        "EC2 Auto Scaling",
        "AWS Artifact"
      ],
      "correct": [
        1,
        3
      ],
      "why": "ELB distributes traffic and Auto Scaling manages fleet size."
    },
    {
      "stem": "Which service can privately expose supported services over interface endpoints?",
      "options": [
        "AWS PrivateLink",
        "AWS Budgets",
        "AWS WAF",
        "AWS Batch"
      ],
      "correct": [
        0
      ],
      "why": "PrivateLink supports private service connectivity."
    },
    {
      "stem": "Which service helps centralize backup policy and retention for supported AWS resources?",
      "options": [
        "Amazon ECR",
        "Amazon SES",
        "AWS Backup",
        "AWS Config"
      ],
      "correct": [
        2
      ],
      "why": "AWS Backup centralizes backup management."
    }
  ]
};
