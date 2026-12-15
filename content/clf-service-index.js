/* Official service-scope index, manually mapped to lessons on 2026-12-14. */
const CLF_SERVICE_GROUPS=[
  [
    "Analytics",
    {
      "Athena": "analytics-services",
      "EMR": "analytics-services",
      "Glue": "analytics-services",
      "Kinesis": "analytics-services",
      "OpenSearch Service": "analytics-services",
      "Amazon Quick (Quick Sight)": "analytics-services",
      "Redshift": "analytics-services"
    }
  ],
  [
    "Application integration",
    {
      "EventBridge": "messaging-integration",
      "Simple Notification Service (SNS)": "messaging-integration",
      "Simple Queue Service (SQS)": "messaging-integration",
      "Step Functions": "messaging-integration"
    }
  ],
  [
    "Business applications",
    {
      "Amazon Connect": "business-enduser-services",
      "Simple Email Service (SES)": "business-enduser-services"
    }
  ],
  [
    "Financial management",
    {
      "Budgets": "cost-management-tools",
      "Cost and Usage Reports": "cost-management-tools",
      "Cost Explorer": "cost-management-tools",
      "Marketplace": "support-resources"
    }
  ],
  [
    "Compute",
    {
      "AWS Batch": "ec2-compute",
      "EC2": "ec2-compute",
      "Elastic Beanstalk": "ec2-compute",
      "Lightsail": "ec2-compute",
      "Outposts": "ec2-compute"
    }
  ],
  [
    "Containers",
    {
      "Elastic Container Registry (ECR)": "containers-serverless",
      "Elastic Container Service (ECS)": "containers-serverless",
      "Elastic Kubernetes Service (EKS)": "containers-serverless"
    }
  ],
  [
    "Customer enablement",
    {
      "AWS Support": "support-resources"
    }
  ],
  [
    "Database",
    {
      "Aurora": "database-services",
      "DocumentDB": "database-services",
      "DynamoDB": "database-services",
      "ElastiCache": "database-services",
      "Neptune": "database-services",
      "RDS": "database-services"
    }
  ],
  [
    "Developer tools",
    {
      "AWS CLI": "deployment-tools",
      "CodeBuild": "deployment-tools",
      "CodePipeline": "deployment-tools",
      "X-Ray": "deployment-tools"
    }
  ],
  [
    "End user computing",
    {
      "AppStream 2.0 (WorkSpaces Applications)": "business-enduser-services",
      "WorkSpaces": "business-enduser-services",
      "WorkSpaces Secure Browser": "business-enduser-services"
    }
  ],
  [
    "Frontend and mobile",
    {
      "Amplify": "business-enduser-services"
    }
  ],
  [
    "IoT",
    {
      "IoT Core": "business-enduser-services"
    }
  ],
  [
    "Machine learning",
    {
      "Comprehend": "ai-ml-services",
      "Lex": "ai-ml-services",
      "Polly": "ai-ml-services",
      "Amazon Q": "ai-ml-services",
      "Rekognition": "ai-ml-services",
      "SageMaker AI": "ai-ml-services",
      "Textract": "ai-ml-services",
      "Transcribe": "ai-ml-services",
      "Translate": "ai-ml-services"
    }
  ],
  [
    "Management and governance",
    {
      "AWS Auto Scaling": "ec2-compute",
      "CloudFormation": "deployment-tools",
      "CloudTrail": "audit-governance",
      "CloudWatch": "audit-governance",
      "Compute Optimizer": "operations-management",
      "Config": "audit-governance",
      "Control Tower": "operations-management",
      "Health Dashboard": "operations-management",
      "License Manager": "operations-management",
      "Management Console": "deployment-tools",
      "Organizations": "organizations-billing",
      "Service Catalog": "operations-management",
      "Service Quotas": "operations-management",
      "Systems Manager": "operations-management",
      "Trusted Advisor": "operations-management",
      "Well-Architected Tool": "operations-management"
    }
  ],
  [
    "Migration and transfer",
    {
      "Application Discovery Service": "migration-services",
      "Application Migration Service": "migration-services",
      "Database Migration Service (DMS)": "migration-services",
      "Migration Evaluator": "migration-services",
      "Migration Hub": "migration-services",
      "Schema Conversion Tool": "migration-services"
    }
  ],
  [
    "Networking and content delivery",
    {
      "API Gateway": "network-delivery",
      "CloudFront": "network-delivery",
      "Direct Connect": "network-delivery",
      "Global Accelerator": "network-delivery",
      "PrivateLink": "vpc-networking",
      "Route 53": "network-delivery",
      "Transit Gateway": "vpc-networking",
      "VPC": "vpc-networking",
      "AWS VPN": "network-delivery",
      "Site-to-Site VPN": "network-delivery",
      "Client VPN": "network-delivery"
    }
  ],
  [
    "Security, identity and compliance",
    {
      "Artifact": "audit-governance",
      "Certificate Manager": "encryption-data",
      "CloudHSM": "encryption-data",
      "Cognito": "identity-protection",
      "Detective": "security-services",
      "Directory Service": "identity-protection",
      "Firewall Manager": "security-services",
      "GuardDuty": "security-services",
      "Identity and Access Management (IAM)": "iam-policies",
      "IAM Identity Center": "identity-protection",
      "Inspector": "security-services",
      "Key Management Service (KMS)": "encryption-data",
      "Macie": "encryption-data",
      "Resource Access Manager": "audit-governance",
      "Secrets Manager": "identity-protection",
      "Security Hub": "security-services",
      "Shield": "security-services",
      "WAF": "security-services"
    }
  ],
  [
    "Serverless",
    {
      "Fargate": "containers-serverless",
      "Lambda": "containers-serverless"
    }
  ],
  [
    "Storage",
    {
      "AWS Backup": "block-file-backup",
      "Elastic Block Store (EBS)": "block-file-backup",
      "Elastic File System (EFS)": "block-file-backup",
      "Elastic Disaster Recovery": "block-file-backup",
      "FSx": "block-file-backup",
      "S3": "s3-object-storage",
      "S3 Glacier": "s3-object-storage",
      "Storage Gateway": "block-file-backup"
    }
  ]
];
