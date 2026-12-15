/* Original Week 2 curriculum. */
CLF_CURRICULUM.weeks[1] = {
  "id": "week-2",
  "title": "Security & compliance",
  "summary": "Ownership of security, permissions, authentication, encryption, audit evidence, compliance and threat protection.",
  "topics": [
    {
      "id": "shared-responsibility",
      "title": "AWS shared responsibility model",
      "minutes": 40,
      "objective": "Determine which security and compliance tasks belong to AWS, the customer, or both, and explain why the boundary changes with service choice (2.1).",
      "sections": [
        {
          "heading": "1. Start with a familiar application",
          "paragraphs": [
            "Imagine running your Java API on your own laptop. You control the hardware, operating system, application, libraries, credentials and data. If you move the API to a cloud virtual machine, the physical machine is no longer yours, but your software and its configuration remain your responsibility.",
            "A security incident can originate at any layer. A failed physical disk, unpatched guest OS, leaked credential and public bucket are distinct problems. Assign the preventive and corrective controls to their respective owners."
          ]
        },
        {
          "heading": "2. Security OF the cloud",
          "paragraphs": [
            "AWS protects the facilities, physical servers, foundational networks, host systems and virtualization infrastructure used to deliver cloud services. You do not enter an AWS data center to replace the physical drive or patch its hypervisor.",
            "Provider-operated controls can be inherited by a customer, but inherited controls are not a blanket guarantee that an application complies with every regulation. The chosen service, Region, configuration and applicable requirements matter."
          ]
        },
        {
          "heading": "3. Security IN the cloud",
          "paragraphs": [
            "Customers protect their workloads, information, access permissions and service configurations. On EC2, they generally manage the guest OS, application packages, security group rules and data. Using a more managed service removes certain operational tasks, not ownership of the application and data.",
            "For RDS, AWS operates the host, guest platform and database engine maintenance according to the service model; customers choose configurations, database users, network access and data protection. They still plan updates and validate behavior. For Lambda, AWS operates the execution infrastructure; customers secure function code, dependencies, execution roles and data. For S3, AWS operates the storage infrastructure; customers manage authorized access, data lifecycle and applicable protection settings."
          ]
        },
        {
          "heading": "4. Shared controls and compliance",
          "paragraphs": [
            "Patch management illustrates shared control: AWS patches infrastructure it operates, and a customer patches customer-managed software. Configuration management is similar: each party manages the parts it controls. Training, awareness and incident response also have respective obligations.",
            "Do not mistake an AWS compliance certification for certification of your specific workload. Download relevant AWS evidence, map applicable customer controls and document how your own application satisfies requirements."
          ]
        },
        {
          "heading": "5. A repeatable decision method",
          "paragraphs": [
            "First identify the service. Next identify the exact layer or asset mentioned in a question. Determine whether the customer controls its configuration or AWS operates it. Finally, distinguish an AWS-managed implementation from the customer's decision to configure or use that feature. For example, KMS operates a key-management service; the customer remains responsible for appropriate key policies and use."
          ]
        }
      ],
      "example": "A repository analytics API reads S3 exports from EC2. AWS replaces defective host hardware. Your team patches its Java libraries, grants the instance role only necessary object access and restricts the API's network entry points. If the API moves to Lambda, guest OS maintenance is no longer your task, but function dependencies and access policies are.",
      "trap": "Security of the cloud is not security of your application. Managed does not mean customer responsibility disappears. Ask about the specific layer, not whether the service is generally managed.",
      "interview": "Compare the threat model of an EC2 deployment and a Lambda function. Explain which attack surfaces disappear or change, and what identity, data, code and observability responsibilities remain.",
      "recall": [
        [
          "Who secures the AWS physical infrastructure?",
          "AWS."
        ],
        [
          "Who patches an EC2 guest OS?",
          "The customer."
        ],
        [
          "Does using a managed service make an application compliant automatically?",
          "No; the customer must still implement workload-specific controls."
        ]
      ],
      "quiz": [
        {
          "stem": "A customer installs a vulnerable web server package inside an EC2 instance. Who must update that package?",
          "options": [
            "AWS data-center team",
            "The customer",
            "AWS Support automatically",
            "The network provider"
          ],
          "correct": [
            1
          ],
          "why": "The customer operates the guest OS and its installed packages."
        },
        {
          "stem": "Which TWO tasks belong to AWS under the shared responsibility model?",
          "options": [
            "Configure the customer's application permissions",
            "Secure AWS data-center facilities",
            "Classify the customer's database records",
            "Maintain the underlying EC2 virtualization infrastructure",
            "Choose the customer's backup retention"
          ],
          "correct": [
            1,
            3
          ],
          "why": "AWS operates physical facilities and the virtualization infrastructure."
        },
        {
          "stem": "Moving a database from EC2 to Amazon RDS shifts which operational responsibility to the AWS-managed service?",
          "options": [
            "Deciding who may query the data",
            "Classifying customer records",
            "Maintaining the underlying database platform OS",
            "Authorizing application users"
          ],
          "correct": [
            2
          ],
          "why": "RDS operates its underlying platform; database access and data protection choices remain customer responsibilities."
        },
        {
          "stem": "A team stores confidential documents in S3. Who must configure appropriate access permissions?",
          "options": [
            "The customer",
            "The internet provider",
            "AWS physical security personnel",
            "The customer only if using EC2"
          ],
          "correct": [
            0
          ],
          "why": "S3 customers determine authorized access to their data."
        },
        {
          "stem": "An auditor asks whether a workload is compliant solely because AWS has a relevant certification. What is the best answer?",
          "options": [
            "Yes, all workload controls are inherited",
            "Yes, if it uses a managed database",
            "Yes, if it runs in one Region",
            "No, evaluate AWS evidence and the customer's controls"
          ],
          "correct": [
            3
          ],
          "why": "Provider attestations can support compliance but do not automatically certify customer applications."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Security and Compliance",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
        },
        {
          "title": "AWS shared responsibility",
          "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
        },
        {
          "title": "Well-Architected security boundary",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec-shared-responsibility.html"
        }
      ],
      "reference": {
        "lead": "Cloud security starts with ownership. Before configuring a control, identify who operates the layer that control protects.",
        "tables": [
          {
            "title": "Responsibility by service",
            "headers": [
              "Layer / control",
              "EC2",
              "RDS",
              "Lambda / S3"
            ],
            "rows": [
              [
                "Facility, host hardware",
                "AWS",
                "AWS",
                "AWS"
              ],
              [
                "Guest OS maintenance",
                "Customer",
                "AWS-managed platform",
                "AWS-managed platform"
              ],
              [
                "Application code and dependencies",
                "Customer",
                "Customer application",
                "Customer function code or object data"
              ],
              [
                "Permissions, data protection choices",
                "Customer",
                "Customer",
                "Customer"
              ]
            ]
          },
          {
            "title": "Identify the owner",
            "headers": [
              "Scenario",
              "Responsible party"
            ],
            "rows": [
              [
                "Replace failed physical hardware",
                "AWS"
              ],
              [
                "Patch a customer-installed EC2 package",
                "Customer"
              ],
              [
                "Configure a security group",
                "Customer"
              ],
              [
                "Protect AWS-managed host systems",
                "AWS"
              ],
              [
                "Set access and data-classification rules",
                "Customer"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Inherited control",
            "Control implemented by a provider that a customer can rely on within its applicable scope."
          ],
          [
            "Guest OS",
            "Operating system running inside a virtual machine."
          ],
          [
            "Shared control",
            "A control category implemented by each party for the layers it operates."
          ],
          [
            "Data classification",
            "Identify data sensitivity and required protection."
          ]
        ],
        "summary": [
          "AWS secures the infrastructure delivering cloud services.",
          "Customer responsibilities include data, identity, configuration and customer-operated software.",
          "EC2 has more customer-managed layers than RDS or Lambda.",
          "Compliance is a workload responsibility, not automatic inheritance of every AWS certification."
        ],
        "walkthrough": {
          "title": "Inspect a leaked credential incident",
          "steps": [
            [
              "Identify the asset",
              "An application uses an overprivileged access key."
            ],
            [
              "Locate the boundary",
              "The credential and its policy are customer-controlled."
            ],
            [
              "Contain",
              "Revoke or rotate the affected credential and restrict access."
            ],
            [
              "Investigate",
              "Use authorized logs and incident response procedures to assess impact."
            ],
            [
              "Improve",
              "Use temporary role credentials and reduce permissions."
            ]
          ],
          "note": "An AWS-operated service can help execute a customer control; that does not transfer the customer's accountability."
        }
      }
    },
    {
      "id": "iam-policies",
      "title": "IAM identities, roles and permissions",
      "minutes": 50,
      "objective": "Distinguish users, groups, roles, identity policies, resource policies, AWS-managed and customer-managed policies, and least privilege (2.3).",
      "sections": [
        {
          "heading": "1. Identity and authorization",
          "paragraphs": [
            "An application attempting to read an S3 object sends a signed request using AWS credentials. AWS identifies the principal, evaluates applicable permission policies and either authorizes or rejects the request. Signing in successfully does not mean every operation is allowed.",
            "An IAM user is an identity in an AWS account that can have long-term credentials. A group is a collection of IAM users used to attach permissions consistently; a group does not itself sign requests. A role is an assumable identity: an authorized principal obtains temporary credentials for its permissions."
          ]
        },
        {
          "heading": "2. How policies express intent",
          "paragraphs": [
            "Policies are documents, commonly JSON, containing statements. An identity policy attaches to a user, group or role; a resource policy attaches to a supported resource (for example, an S3 bucket). A policy statement describes an effect (Allow or Deny), the relevant actions, resources and optionally conditions. Resource-based statements identify authorized principals where appropriate.",
            "AWS-managed policies are created and maintained by AWS; customer-managed policies are authored and maintained in your account and can be reused. Inline policies are embedded in a single identity. A managed policy may be broader than your application requires; evaluate it rather than blindly attaching it."
          ]
        },
        {
          "heading": "3. Default denial and explicit denial",
          "paragraphs": [
            "For ordinary AWS authorization, start from implicit deny. An applicable allow is required, subject to other controls. An applicable explicit deny overrides an allow. Additional limits, including service control policies, permissions boundaries, resource control policies and session policies, may constrain effective access. Cross-account access has extra trust and permission requirements.",
            "Least privilege is not just a small-looking policy. Restrict actions, resources and conditions to legitimate tasks, test them and remove unused access. A read-only S3 role should not be able to delete buckets, change IAM policies or read unrelated customer data."
          ]
        },
        {
          "heading": "4. Roles for workloads and cross-account access",
          "paragraphs": [
            "EC2, Lambda and other services can use IAM roles so applications obtain short-lived credentials without storing permanent access keys in source code. A role's trust policy defines who may assume it; its permissions policies describe allowed operations. AWS STS issues temporary credentials for eligible role sessions.",
            "For cross-account work, create a role in the target account with appropriate trust and permissions and authorize the requesting principal where needed. Assuming a role does not automatically grant unrestricted access to the destination account."
          ]
        },
        {
          "heading": "5. Access review and practical habits",
          "paragraphs": [
            "Use IAM Access Analyzer for supported policy/access analysis, credential reports for IAM user credential status, and access information to identify unused permissions. Review permissions periodically. Separate human access from workload access, and do not share a single root or administrator credential across developers."
          ]
        }
      ],
      "example": "Your API needs to read reports from one S3 prefix. Give its EC2 or Lambda role s3:GetObject only for the required objects; list access is separate and should be granted only if needed. Do not store static credentials in a repository or attach an administrator policy merely to make a request succeed.",
      "trap": "Roles are not groups. Policies do not authenticate a user. An Allow does not beat an applicable explicit Deny. A role can have permissions without trusting the principal that tries to assume it.",
      "interview": "Design a least-privilege access model for a GitHub Actions deployment and a running backend. Explain separation of identities, short-lived credentials, trust restrictions and the audit trail.",
      "recall": [
        [
          "Authentication vs authorization?",
          "Verify identity vs determine permitted actions."
        ],
        [
          "What does a role trust policy describe?",
          "Which principals can assume the role and under what conditions."
        ],
        [
          "What happens if applicable policies allow and explicitly deny the same operation?",
          "Explicit denial takes precedence."
        ]
      ],
      "quiz": [
        {
          "stem": "An EC2 application needs S3 read access without storing permanent keys. Which approach fits?",
          "options": [
            "IAM group attached to the server",
            "IAM role associated with the instance",
            "Root access keys in configuration",
            "IAM user password in source code"
          ],
          "correct": [
            1
          ],
          "why": "An EC2 role supplies temporary credentials to the application."
        },
        {
          "stem": "A company wants one custom permission set reused by several IAM roles. Which policy type is most suitable?",
          "options": [
            "Inline policy embedded in one role",
            "A security group",
            "Customer-managed IAM policy",
            "An access key"
          ],
          "correct": [
            2
          ],
          "why": "Customer-managed policies can be attached to multiple identities."
        },
        {
          "stem": "An ordinary IAM request has an applicable Allow and an applicable explicit Deny. What is the decision?",
          "options": [
            "Allow if the request uses the console",
            "Allow if the policy is newer",
            "Allow if MFA was used",
            "Deny"
          ],
          "correct": [
            3
          ],
          "why": "An applicable explicit Deny takes precedence."
        },
        {
          "stem": "Which TWO statements describe IAM roles?",
          "options": [
            "They are assumed by authorized principals",
            "They require a shared permanent password",
            "They can provide temporary credentials",
            "They are collections of IAM users",
            "They automatically grant administrator access"
          ],
          "correct": [
            0,
            2
          ],
          "why": "An assumable role supplies short-lived credentials with scoped permissions."
        },
        {
          "stem": "Which element defines which principals are allowed to assume an IAM role?",
          "options": [
            "VPC route table",
            "Role trust policy",
            "S3 lifecycle policy",
            "Cost allocation tag"
          ],
          "correct": [
            1
          ],
          "why": "The trust policy controls who may assume the role."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Security and Compliance",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
        },
        {
          "title": "IAM introduction",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
        },
        {
          "title": "IAM policy evaluation",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
        },
        {
          "title": "IAM security best practices",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        }
      ],
      "reference": {
        "lead": "Authentication answers who you are. Authorization answers what that identity is allowed to do. IAM is where these decisions become enforceable.",
        "tables": [
          {
            "title": "Identity types",
            "headers": [
              "Item",
              "Purpose",
              "Credentials"
            ],
            "rows": [
              [
                "IAM user",
                "Specific account identity",
                "Can have long-term credentials"
              ],
              [
                "IAM group",
                "Assign permissions to IAM users",
                "None"
              ],
              [
                "IAM role",
                "Assumable identity",
                "Temporary session credentials"
              ],
              [
                "Federated principal",
                "Use external identity provider",
                "Typically temporary session"
              ]
            ]
          },
          {
            "title": "Policy categories",
            "headers": [
              "Policy",
              "Use"
            ],
            "rows": [
              [
                "AWS-managed",
                "Reusable policy maintained by AWS"
              ],
              [
                "Customer-managed",
                "Reusable account-owned policy"
              ],
              [
                "Inline",
                "Policy embedded in one identity"
              ],
              [
                "Resource-based",
                "Permission on a supported resource"
              ],
              [
                "Trust policy",
                "Who can assume a role"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Principal",
            "Identity or entity making an AWS request."
          ],
          [
            "Action",
            "API operation such as s3:GetObject."
          ],
          [
            "Resource",
            "AWS entity to which a policy applies, commonly identified by ARN."
          ],
          [
            "ARN",
            "Amazon Resource Name."
          ],
          [
            "STS",
            "Security Token Service for temporary credentials."
          ],
          [
            "Explicit deny",
            "A matching denial statement that overrides a matching allow."
          ]
        ],
        "summary": [
          "AWS Identity and Access Management (IAM) controls who can perform actions on resources. It does not provision compute.",
          "Users may have long-term credentials; roles provide temporary sessions; groups organize users.",
          "Trust policy and permissions policy answer different questions.",
          "Implicit denial is the default; an applicable explicit denial wins.",
          "Apply least privilege and prefer temporary credentials."
        ],
        "walkthrough": {
          "title": "Authorize one S3 object read",
          "steps": [
            [
              "Request",
              "A backend makes a signed s3:GetObject request."
            ],
            [
              "Principal",
              "AWS identifies its assumed IAM role session."
            ],
            [
              "Action and resource",
              "Determine the exact object and API action."
            ],
            [
              "Policy evaluation",
              "Check applicable allows, denies and permission limits."
            ],
            [
              "Decision",
              "Return the object if authorized; otherwise deny the request."
            ]
          ],
          "note": "This is a simplified identity-policy flow; resource-based and cross-account evaluation have additional rules."
        }
      }
    },
    {
      "id": "identity-protection",
      "title": "Root protection, MFA and identity federation",
      "minutes": 40,
      "objective": "Recognize safe access methods, root-only operations, Identity Center, federation, credential storage, MFA and temporary credentials (2.3).",
      "sections": [
        {
          "heading": "1. Root user and account recovery",
          "paragraphs": [
            "The root user of a conventional AWS account is the initial highly privileged account identity. It can perform special account-level tasks that ordinary administrators cannot, including certain root credential/account changes. Exact root-only operations depend on account type and AWS account-management features; consult the current root-task list.",
            "Protect root sign-in and email recovery mechanisms, configure MFA, avoid root access keys and use a separate administrative identity for daily tasks. For AWS Organizations member accounts, centralized root access can remove long-term root credentials and enable scoped privileged sessions for supported tasks. Some operations still require root credentials or account recovery.",
            "Concrete root-required examples in a conventional standalone account include changing the root email or password, closing the standalone account, restoring permissions after the only IAM administrator locks themselves out, and initially enabling IAM access to the Billing and Cost Management console. AWS also documents special S3/SQS policy recovery and MFA Delete operations. Routine EC2 provisioning and ordinary IAM administration do not normally require root.",
            "Centralized root access and account-management features change some boundaries for Organizations member accounts: authorized administrators can close member accounts centrally and supported privileged sessions can recover a resource policy that denies all principals. Consult the official root-required task list for exceptions; not all account settings require root."
          ]
        },
        {
          "heading": "2. Factors and credentials",
          "paragraphs": [
            "A password is a knowledge factor; a security key or authenticator is a possession factor. Multi-factor authentication adds a separate verification requirement. It helps protect interactive sign-in against stolen passwords, but cannot repair an overbroad authorization policy.",
            "Console access, API access and role sessions use different credential forms. Long-term access keys consist of an access key ID and secret access key; temporary AWS sessions also include a session token and expiration. Treat secrets as sensitive; never place them in public Git commits, client-side JavaScript or shared screenshots.",
            "An account's IAM password policy can set length, character-type requirements, expiration and reuse rules for IAM user console passwords. It does not govern the account root password or access keys. If an IAM user password expires, existing active access keys may still work; separately manage and revoke those credentials when required. For federated users, use the identity provider's relevant policies. Prefer temporary access and phishing-resistant authentication where appropriate."
          ]
        },
        {
          "heading": "3. Workforce access and federation",
          "paragraphs": [
            "Identity federation lets people authenticate through an identity provider, such as an enterprise directory, and access AWS through temporary sessions. AWS IAM Identity Center provides centralized access to AWS accounts and applications and can integrate external identity providers. Permission sets define account access through provisioned IAM roles.",
            "Use IAM users only where long-term credentials are genuinely necessary, rather than creating individual permanent cloud keys by default. MFA and password policies apply to the relevant identity system. Federation reduces duplicated credential management and simplifies offboarding."
          ]
        },
        {
          "heading": "4. Application identity and secrets",
          "paragraphs": [
            "AWS STS temporary credentials support assumed roles. AWS Secrets Manager stores and can rotate supported application secrets such as database credentials; Systems Manager Parameter Store stores configuration and can store encrypted SecureString values. Neither replaces IAM policy evaluation.",
            "Amazon Cognito supports identity and access flows for application users, such as customer sign-in. AWS Directory Service provides managed directory capabilities for workloads needing directory integration. These solve different problems from IAM Identity Center workforce access."
          ]
        },
        {
          "heading": "5. Responding to exposed credentials",
          "paragraphs": [
            "If a credential is exposed, treat it as a security incident. Revoke or disable the compromised credential where possible, assess logs and affected resources, rotate dependent secrets and reduce privileges. Deleting a secret from the latest Git commit does not invalidate the credential or remove it from history."
          ]
        }
      ],
      "example": "A CI pipeline should use a narrowly scoped federated role instead of a permanent administrator key. The running backend has a distinct execution role and retrieves a database credential from an approved secret store. A developer signs in through Identity Center and does not need the account root password.",
      "trap": "MFA is not an IAM role. Secrets Manager is not a workforce SSO service. An IAM administrator is not the root identity. Old credentials remain dangerous after being removed from code.",
      "interview": "Describe a credential leak response for a public Git repository. Cover revocation, audit evidence, incident containment, secret rotation, temporary credentials and testing whether access was abused.",
      "recall": [
        [
          "When should root be used?",
          "Only for operations requiring its privileged account identity, subject to supported centralized access."
        ],
        [
          "What is the purpose of IAM Identity Center?",
          "Centrally manage workforce access to AWS accounts and applications."
        ],
        [
          "Which service is designed to store and rotate supported secrets?",
          "AWS Secrets Manager."
        ]
      ],
      "quiz": [
        {
          "stem": "Which practice best protects a conventional AWS account root identity?",
          "options": [
            "Use it for every deployment",
            "Share its password with developers",
            "Enable MFA and reserve it for root-required tasks",
            "Create a root access key for CI"
          ],
          "correct": [
            2
          ],
          "why": "Secure root access and use separate identities for routine work."
        },
        {
          "stem": "A company wants employees to access several AWS accounts using one workforce identity system. Which service fits?",
          "options": [
            "AWS Shield",
            "IAM Identity Center",
            "Amazon CloudFront",
            "AWS KMS"
          ],
          "correct": [
            1
          ],
          "why": "IAM Identity Center centralizes workforce access across accounts and applications."
        },
        {
          "stem": "Which service supports customer sign-in for a mobile application?",
          "options": [
            "AWS Organizations",
            "AWS Artifact",
            "AWS Config",
            "Amazon Cognito"
          ],
          "correct": [
            3
          ],
          "why": "Cognito provides application-user identity capabilities."
        },
        {
          "stem": "Which TWO practices reduce long-term credential risk?",
          "options": [
            "Assume scoped IAM roles for workloads",
            "Commit keys in private repositories",
            "Reuse root access keys",
            "Use workforce federation",
            "Share one IAM user across a team"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Roles and federation can supply temporary sessions instead of permanent shared credentials."
        },
        {
          "stem": "An application needs securely stored database credentials with managed rotation for a supported engine. Which service fits?",
          "options": [
            "Amazon Route 53",
            "AWS Secrets Manager",
            "Amazon EBS",
            "AWS Cost Explorer"
          ],
          "correct": [
            1
          ],
          "why": "Secrets Manager stores application secrets and supports rotation configurations."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Security and Compliance",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
        },
        {
          "title": "Root best practices",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
        },
        {
          "title": "Root-required tasks",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html"
        },
        {
          "title": "IAM Identity Center",
          "url": "https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html"
        },
        {
          "title": "Secrets Manager",
          "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
        },
        {
          "title": "IAM account password policy",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html"
        }
      ],
      "reference": {
        "lead": "The most powerful credential should be the least frequently used. Separate account recovery, workforce access and application access.",
        "tables": [
          {
            "title": "Access and identity tools",
            "headers": [
              "Need",
              "Recommended service or method"
            ],
            "rows": [
              [
                "Employee access to several AWS accounts",
                "IAM Identity Center and federation"
              ],
              [
                "Application access to AWS APIs",
                "IAM role / temporary STS session"
              ],
              [
                "Application customer sign-in",
                "Amazon Cognito"
              ],
              [
                "Managed directory integration",
                "AWS Directory Service"
              ],
              [
                "Database password storage and rotation",
                "AWS Secrets Manager"
              ],
              [
                "Configuration values and SecureString",
                "Systems Manager Parameter Store"
              ]
            ]
          },
          {
            "title": "Protect the root",
            "headers": [
              "Do",
              "Avoid"
            ],
            "rows": [
              [
                "Configure MFA and secure recovery email",
                "Daily root sign-in"
              ],
              [
                "Use scoped administrator identity",
                "Root access keys"
              ],
              [
                "Review supported privileged root tasks",
                "Sharing account credentials"
              ],
              [
                "Use centralized root access for eligible member accounts",
                "Assuming all account tasks require root"
              ]
            ]
          }
        ],
        "terms": [
          [
            "MFA",
            "Verification using more than one distinct authentication factor."
          ],
          [
            "Federation",
            "Trust an identity provider and obtain access without a separate permanent AWS user."
          ],
          [
            "Permission set",
            "IAM Identity Center definition of an account access level."
          ],
          [
            "Secret",
            "Sensitive value such as a password or API token."
          ],
          [
            "Session token",
            "Additional credential component for temporary AWS access."
          ]
        ],
        "summary": [
          "Reserve root for required privileged tasks and protect recovery paths.",
          "MFA strengthens authentication, not authorization.",
          "Use temporary credentials for human and workload access when possible.",
          "Identity Center is for workforce access; Cognito is commonly used for application users.",
          "Secrets Manager stores and rotates supported secrets; Parameter Store manages configuration.",
          "IAM account password policies govern IAM user console passwords, not root passwords or API access keys.",
          "Know examples of standalone-account root-required operations and the member-account exceptions."
        ],
        "walkthrough": {
          "title": "An employee accesses a development account",
          "steps": [
            [
              "Authenticate",
              "Sign in to the organization identity provider."
            ],
            [
              "Verify",
              "Meet MFA requirements configured for the identity system."
            ],
            [
              "Select",
              "Choose the AWS account and authorized permission set."
            ],
            [
              "Session",
              "Obtain temporary access for the corresponding role."
            ],
            [
              "Expire",
              "Session credentials expire; offboarding removes future access."
            ]
          ],
          "note": "Federation and permission sets simplify account access, but effective permissions must still be designed and reviewed."
        }
      }
    },
    {
      "id": "encryption-data",
      "title": "Encryption and data protection",
      "minutes": 40,
      "objective": "Distinguish encryption at rest and in transit, encryption services, key management and appropriate data protection decisions (2.2).",
      "sections": [
        {
          "heading": "1. Data at rest and in transit",
          "paragraphs": [
            "Data at rest is persisted in storage such as a database volume, S3 object or backup. Encryption at rest protects the stored representation against certain unauthorized access paths. Data in transit travels through a network. TLS protects data on a properly configured connection from observation and tampering and authenticates endpoints according to certificate validation.",
            "Data in use is being processed by a system. Encryption at rest and in transit do not prevent a compromised authorized application from reading plaintext. Access control, secure software and auditing are still needed."
          ]
        },
        {
          "heading": "2. Keys and envelope encryption",
          "paragraphs": [
            "A cryptographic key is sensitive material used in cryptographic operations. AWS KMS is a managed key management service for creating and controlling KMS keys and using cryptographic operations. Many AWS services integrate with KMS for encryption.",
            "Conceptually, envelope encryption encrypts data with a data key and protects that data key with a higher-level key. This separates data encryption from management of the key that protects the data key. Key policies, permissions and lifecycle must be planned. A disabled or deleted required key can make encrypted data inaccessible."
          ]
        },
        {
          "heading": "3. Certificates and hardware modules",
          "paragraphs": [
            "AWS Certificate Manager (ACM) provisions and manages supported TLS certificates for integrated services. A certificate identifies an endpoint through a public-key trust mechanism; a certificate is not itself a KMS key or a storage-encryption policy.",
            "AWS CloudHSM provides dedicated hardware security modules with customer-controlled cryptographic operations. It may fit requirements for direct HSM control. KMS is usually simpler for managed AWS encryption integrations. Exact compliance suitability depends on the requirement."
          ]
        },
        {
          "heading": "4. Data protection as a system",
          "paragraphs": [
            "For a web application, use TLS between client and endpoint, restrict access between services, enable appropriate encryption at rest, restrict KMS key permissions and maintain backups. Data classification, retention and deletion requirements determine how sensitive information is handled.",
            "Use Amazon Macie to help discover sensitive data in S3. Discovery is not encryption or remediation by itself. Choose where logs are retained and who may read them; logs can also contain sensitive information."
          ]
        },
        {
          "heading": "5. Example design decisions",
          "paragraphs": [
            "A customer-managed KMS key can provide configurable policy and lifecycle control where supported. AWS-managed or service-managed options may reduce maintenance where requirements permit. Avoid assuming every service has identical key choices, defaults or permissions behavior. Consult service-specific documentation."
          ]
        }
      ],
      "example": "A team stores confidential customer exports in S3 and exposes an HTTPS download endpoint. It uses an appropriate encryption configuration, restricts object access and key usage, configures an ACM certificate on the integrated endpoint, and reviews retention. It does not put permanent AWS credentials in the browser.",
      "trap": "KMS is not a secret rotation service. TLS does not encrypt backups at rest. Encryption does not grant access to a user and does not stop an authorized but compromised application.",
      "interview": "Explain why a web API using HTTPS may still leak sensitive data. Discuss authorization, application logging, secrets, storage encryption and key access without suggesting encryption alone is sufficient.",
      "recall": [
        [
          "At rest vs in transit?",
          "Stored data vs data moving across a network."
        ],
        [
          "KMS vs ACM?",
          "Cryptographic key management vs TLS certificate management."
        ],
        [
          "What is envelope encryption?",
          "Data encrypted with a data key; the data key is protected using a higher-level key."
        ]
      ],
      "quiz": [
        {
          "stem": "An application needs an HTTPS certificate for an integrated AWS load balancer. Which service?",
          "options": [
            "AWS KMS",
            "Amazon Macie",
            "AWS Certificate Manager",
            "AWS Artifact"
          ],
          "correct": [
            2
          ],
          "why": "ACM provisions and manages supported TLS certificates."
        },
        {
          "stem": "Which service manages cryptographic keys used by many AWS encryption integrations?",
          "options": [
            "AWS KMS",
            "AWS CloudTrail",
            "Amazon SES",
            "AWS Budgets"
          ],
          "correct": [
            0
          ],
          "why": "KMS provides managed cryptographic key capabilities."
        },
        {
          "stem": "Which TWO controls address encryption at rest and in transit respectively?",
          "options": [
            "An encrypted EBS volume",
            "A cost allocation tag",
            "A security group without TLS",
            "HTTPS/TLS",
            "A billing alarm"
          ],
          "correct": [
            0,
            3
          ],
          "why": "Encrypted EBS protects stored blocks; TLS protects network communication."
        },
        {
          "stem": "An organization requires dedicated hardware security modules with customer-managed cryptographic operations. Which service should it evaluate?",
          "options": [
            "Amazon GuardDuty",
            "AWS CloudHSM",
            "AWS Config",
            "Amazon SQS"
          ],
          "correct": [
            1
          ],
          "why": "CloudHSM provides dedicated HSMs."
        },
        {
          "stem": "A security team wants to discover sensitive information stored in S3 objects. Which service fits?",
          "options": [
            "AWS Shield",
            "Amazon Inspector",
            "AWS Certificate Manager",
            "Amazon Macie"
          ],
          "correct": [
            3
          ],
          "why": "Macie helps discover sensitive data in Amazon S3."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Security and Compliance",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
        },
        {
          "title": "AWS KMS",
          "url": "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html"
        },
        {
          "title": "AWS Certificate Manager",
          "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
        },
        {
          "title": "CloudHSM",
          "url": "https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html"
        },
        {
          "title": "Amazon Macie",
          "url": "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html"
        }
      ],
      "reference": {
        "lead": "Encrypting data means transforming it into a protected representation that requires authorized cryptographic access to recover. The objective is confidentiality, not automatic access control.",
        "tables": [
          {
            "title": "Encryption concepts",
            "headers": [
              "Concept",
              "Protects / purpose",
              "Example"
            ],
            "rows": [
              [
                "At rest",
                "Persisted data representation",
                "Encrypted RDS storage"
              ],
              [
                "In transit",
                "Network communication",
                "HTTPS/TLS"
              ],
              [
                "Key management",
                "Control cryptographic keys and access",
                "AWS KMS"
              ],
              [
                "Certificate management",
                "TLS endpoint certificates",
                "ACM"
              ],
              [
                "Dedicated HSM",
                "Customer-controlled hardware crypto",
                "CloudHSM"
              ]
            ]
          },
          {
            "title": "Service choice",
            "headers": [
              "Requirement",
              "Service"
            ],
            "rows": [
              [
                "Manage keys for AWS storage integrations",
                "KMS"
              ],
              [
                "Provision certificate for a load balancer",
                "ACM"
              ],
              [
                "Dedicated HSM control",
                "CloudHSM"
              ],
              [
                "Discover sensitive data in S3",
                "Macie"
              ],
              [
                "Store and rotate database password",
                "Secrets Manager"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Plaintext",
            "Data in readable, unencrypted form."
          ],
          [
            "Ciphertext",
            "Encrypted data representation."
          ],
          [
            "TLS",
            "Protocol protecting network connections."
          ],
          [
            "Envelope encryption",
            "Protect data with a data key and protect that key with another key."
          ],
          [
            "HSM",
            "Hardware security module."
          ]
        ],
        "summary": [
          "Encryption at rest and in transit protect different stages of data handling.",
          "KMS manages keys; ACM manages TLS certificates; CloudHSM supplies dedicated HSM capability.",
          "Encryption does not replace IAM, classification or backups.",
          "Plan key permissions and lifecycle to avoid loss of data access."
        ],
        "walkthrough": {
          "title": "Secure an uploaded report",
          "steps": [
            [
              "Client",
              "Transmit file through an authenticated TLS connection."
            ],
            [
              "Authorization",
              "Application verifies who can upload or read it."
            ],
            [
              "Storage",
              "Store the object with an appropriate at-rest encryption configuration."
            ],
            [
              "Key access",
              "Limit who can use or administer required keys."
            ],
            [
              "Review",
              "Audit access and apply retention and recovery requirements."
            ]
          ],
          "note": "A secure connection protects data in transit to its endpoint; protect the other connections and stored data separately."
        }
      }
    },
    {
      "id": "audit-governance",
      "title": "Monitoring, auditing and compliance",
      "minutes": 45,
      "objective": "Select CloudWatch, CloudTrail, Config, Artifact, Audit Manager and related resources for monitoring, governance and evidence (2.2).",
      "sections": [
        {
          "heading": "1. Three kinds of evidence",
          "paragraphs": [
            "A metric is a numerical observation over time, such as request count or CPU usage. Logs record events or messages. An audit event records an action and its context; configuration history captures the state of a resource over time. These records complement one another.",
            "Amazon CloudWatch provides metrics, logs, alarms and operational observability capabilities. For an EC2 CPU spike or application-error alarm, start with CloudWatch. Application logs must be emitted and configured for collection; not every log appears automatically."
          ]
        },
        {
          "heading": "2. CloudTrail and Config",
          "paragraphs": [
            "AWS CloudTrail records supported AWS API and account activity, including who made a request and what operation was called. Event history covers supported management events; additional trails or event data stores and event types must be configured as needed. CloudTrail is not primarily a CPU monitor.",
            "AWS Config records supported resource configuration changes and can evaluate resources against configured rules. Use it to inspect historical configurations or identify resources that violate a configuration requirement. It is not itself a network firewall or a general application log collector."
          ]
        },
        {
          "heading": "3. Evidence for compliance",
          "paragraphs": [
            "AWS Artifact provides access to AWS compliance reports and relevant agreements. If an auditor needs AWS's provider-side attestations, Artifact is a starting point. AWS Audit Manager helps collect and organize evidence for assessments. It does not independently certify your organization or eliminate the need for human judgment.",
            "Compliance requirements can differ by industry, geography, service and data processing. Check applicable programs, AWS service scope and customer obligations. An AWS certification report is not proof that your entire application is compliant."
          ]
        },
        {
          "heading": "4. Governance across accounts",
          "paragraphs": [
            "AWS Organizations groups accounts and applies organizational controls, including service control policies (SCPs), to eligible member accounts. SCPs define permission ceilings; they do not grant access by themselves. AWS Control Tower helps establish and govern a multi-account landing zone with controls and account provisioning.",
            "AWS Resource Access Manager (RAM) enables sharing supported AWS resources with other accounts under appropriate controls. AWS Service Catalog provides governed catalogs of approved products. Use IAM access reports and Access Analyzer to understand access; these do not replace configuration recording."
          ]
        },
        {
          "heading": "5. Build an evidence chain",
          "paragraphs": [
            "For an unexpectedly exposed S3 resource, identify when configuration changed with Config, review relevant API events with CloudTrail, examine monitoring and application context with CloudWatch, and track evidence against an internal compliance requirement. Configure retention, protection and centralized access to relevant logs before an incident."
          ]
        }
      ],
      "example": "An engineering team finds that a storage policy changed unexpectedly. It uses Config history to identify the change, CloudTrail to identify relevant API activity, CloudWatch to understand workload impact, and Artifact/Audit Manager for appropriate compliance evidence.",
      "trap": "CloudTrail is not CloudWatch. Config is not CloudFormation. Artifact gives AWS reports, not a certificate for your application. SCPs constrain permissions; they do not create permissions.",
      "interview": "Explain how you would investigate an unintended production deployment. Identify audit events, configuration history, application telemetry, deployment correlation and safe rollback.",
      "recall": [
        [
          "CloudWatch vs CloudTrail?",
          "Operational telemetry vs AWS API/account audit activity."
        ],
        [
          "What is AWS Config used for?",
          "Resource configuration history and rule-based compliance evaluation."
        ],
        [
          "Artifact vs Audit Manager?",
          "Access AWS reports/agreements vs collect assessment evidence."
        ]
      ],
      "quiz": [
        {
          "stem": "Which service helps identify the identity that called an AWS API to modify a security group?",
          "options": [
            "AWS Artifact",
            "Amazon CloudWatch metrics",
            "AWS CloudTrail",
            "AWS Pricing Calculator"
          ],
          "correct": [
            2
          ],
          "why": "CloudTrail records supported AWS API activity and identity context."
        },
        {
          "stem": "A team wants to alarm when an application's error metric exceeds a threshold. Which service?",
          "options": [
            "AWS Config",
            "Amazon CloudWatch",
            "AWS Artifact",
            "AWS Organizations"
          ],
          "correct": [
            1
          ],
          "why": "CloudWatch alarms evaluate operational metrics."
        },
        {
          "stem": "Which service evaluates recorded resources against configuration rules?",
          "options": [
            "AWS Config",
            "AWS CloudFormation",
            "AWS Shield",
            "Amazon Cognito"
          ],
          "correct": [
            0
          ],
          "why": "Config records and evaluates supported resource configurations."
        },
        {
          "stem": "Which TWO services support compliance evidence retrieval or collection?",
          "options": [
            "Amazon Route 53",
            "AWS Artifact",
            "Amazon EBS",
            "AWS Audit Manager",
            "AWS Fargate"
          ],
          "correct": [
            1,
            3
          ],
          "why": "Artifact provides reports; Audit Manager assists evidence collection."
        },
        {
          "stem": "Which statement about a service control policy is correct?",
          "options": [
            "It grants every user the actions it lists",
            "It replaces all identity policies",
            "It is an EC2 security group",
            "It constrains permissions in applicable organization accounts"
          ],
          "correct": [
            3
          ],
          "why": "SCPs establish permission guardrails and do not independently grant access."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Security and Compliance",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
        },
        {
          "title": "CloudWatch",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html"
        },
        {
          "title": "CloudTrail",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
        },
        {
          "title": "AWS Config",
          "url": "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
        },
        {
          "title": "AWS Artifact",
          "url": "https://aws.amazon.com/artifact/"
        },
        {
          "title": "AWS Audit Manager",
          "url": "https://aws.amazon.com/audit-manager/"
        }
      ],
      "reference": {
        "lead": "A trustworthy system must show what is happening, who changed it and whether its configuration meets policy. Those are different questions.",
        "tables": [
          {
            "title": "Choose the right evidence tool",
            "headers": [
              "Question",
              "Service"
            ],
            "rows": [
              [
                "Is CPU or error rate high?",
                "CloudWatch"
              ],
              [
                "Who called an AWS API?",
                "CloudTrail"
              ],
              [
                "How did the resource configuration change?",
                "AWS Config"
              ],
              [
                "Where can I download AWS compliance reports?",
                "Artifact"
              ],
              [
                "How do I gather assessment evidence?",
                "Audit Manager"
              ]
            ]
          },
          {
            "title": "Governance tools",
            "headers": [
              "Need",
              "Service"
            ],
            "rows": [
              [
                "Manage account hierarchy and guardrails",
                "AWS Organizations"
              ],
              [
                "Establish governed landing zone",
                "Control Tower"
              ],
              [
                "Share supported resources across accounts",
                "RAM"
              ],
              [
                "Publish approved provisioning products",
                "Service Catalog"
              ],
              [
                "Inspect potential access exposure",
                "IAM Access Analyzer"
              ]
            ]
          }
        ],
        "terms": [
          [
            "Metric",
            "Numerical measurement over time."
          ],
          [
            "Audit trail",
            "Record of actions and identity context."
          ],
          [
            "Configuration history",
            "Recorded changes to resource configuration."
          ],
          [
            "SCP",
            "Organization-level permission guardrail for applicable accounts."
          ],
          [
            "Landing zone",
            "Governed multi-account environment for cloud adoption."
          ]
        ],
        "summary": [
          "CloudWatch monitors workload behavior; CloudTrail audits AWS activity; Config tracks resource configurations.",
          "Artifact provides AWS reports; Audit Manager helps collect assessment evidence.",
          "SCPs restrict maximum permissions and do not grant IAM access.",
          "Compliance must be evaluated for the workload and applicable requirements."
        ],
        "walkthrough": {
          "title": "Investigate an unexpected configuration change",
          "steps": [
            [
              "Observe",
              "An alarm or finding draws attention to a resource."
            ],
            [
              "Inspect state",
              "Review the current and historical configuration with Config if recorded."
            ],
            [
              "Identify change",
              "Search relevant CloudTrail events for the API action and identity."
            ],
            [
              "Correlate",
              "Review application and operational signals in CloudWatch."
            ],
            [
              "Remediate",
              "Fix authorized configuration, preserve evidence and reassess controls."
            ]
          ],
          "note": "These tools require appropriate permissions, recording and retention settings. The presence of a service does not guarantee that every event was captured."
        }
      }
    },
    {
      "id": "security-services",
      "title": "Threat detection, protection and security services",
      "minutes": 45,
      "objective": "Choose security services for threats, vulnerabilities, findings, web protection, DDoS protection and centralized security management; locate security resources (2.2, 2.4).",
      "sections": [
        {
          "heading": "1. Prevention versus detection",
          "paragraphs": [
            "A web application firewall controls HTTP/S requests based on rules; a network control limits connectivity; a threat detector identifies suspicious activity; a vulnerability scanner finds exposures. A good design combines controls with monitoring and incident response.",
            "AWS WAF lets you define web request rules for supported integrations, including matches for malicious request patterns and rate-based rules. AWS Shield provides DDoS protection capabilities; Shield Standard provides baseline protection for supported resources, while Shield Advanced adds enhanced features and support subject to terms."
          ]
        },
        {
          "heading": "2. Detective services",
          "paragraphs": [
            "Amazon GuardDuty analyzes supported signals to identify threats and suspicious behavior. Amazon Inspector performs vulnerability management for supported compute and software workloads, such as eligible EC2 instances, container images and Lambda functions. GuardDuty is not a general package-vulnerability scanner; Inspector is not the primary anomaly-based threat detector.",
            "Amazon Macie focuses on discovering sensitive data and evaluating certain security characteristics of S3. Amazon Detective helps investigate security events and relationships between relevant entities. These services provide findings or investigation context rather than automatically solving all incidents."
          ]
        },
        {
          "heading": "3. Consolidation and central management",
          "paragraphs": [
            "AWS Security Hub centralizes security findings and posture/security management capabilities; its exact features and plan names evolve. Use it to correlate security posture and findings across supported sources, not as an HTTP request filter.",
            "AWS Firewall Manager helps centrally administer supported firewall policies across accounts and resources. It is particularly useful when an organization needs consistent security policy management. AWS Trusted Advisor provides recommendations/checks in categories including security, cost and performance; check availability by support plan."
          ]
        },
        {
          "heading": "4. Security services in context",
          "paragraphs": [
            "IAM controls AWS access, KMS handles keys, ACM handles supported TLS certificates, Secrets Manager stores secrets, and VPC security groups/network ACLs control network traffic. These are complementary layers. A WAF rule does not grant IAM permissions, and an IAM role does not inspect malicious SQL injection payloads.",
            "AWS Marketplace includes third-party security products. Evaluate provider, license, deployment responsibility and organizational approval before adopting one. Official security documentation, Security Blog, AWS Security Center and AWS Knowledge Center/re:Post provide guidance."
          ]
        },
        {
          "heading": "5. Choosing under exam constraints",
          "paragraphs": [
            "Start with the symptom in the question. HTTP request pattern: WAF. Large network-layer DDoS: Shield. Vulnerable package: Inspector. Suspicious account or workload behavior: GuardDuty. Sensitive S3 content: Macie. Investigation: Detective. Central findings/posture: Security Hub. Central firewall policies: Firewall Manager. Security recommendations: Trusted Advisor."
          ]
        }
      ],
      "example": "A SaaS API is exposed to the web. The team filters suspicious HTTP requests with WAF, uses DDoS protection, reviews Inspector vulnerability findings, investigates unusual activity detected by GuardDuty and centralizes relevant findings across accounts. It also audits IAM permissions and protects sensitive data.",
      "trap": "Do not answer every security scenario with GuardDuty. Threat detection, vulnerability management, data discovery, DDoS protection and traffic filtering are distinct.",
      "interview": "Explain a defense-in-depth architecture for an API: network controls, WAF, identity, workload vulnerability review, detection, incident response and recovery. Describe what each control cannot do.",
      "recall": [
        [
          "GuardDuty vs Inspector?",
          "Threat detection vs vulnerability management."
        ],
        [
          "WAF vs Shield?",
          "HTTP request filtering vs DDoS protection."
        ],
        [
          "Macie vs Security Hub?",
          "Sensitive S3 data discovery vs centralized security findings/posture."
        ]
      ],
      "quiz": [
        {
          "stem": "A company wants to block requests matching SQL injection patterns at a supported HTTP endpoint. Which service?",
          "options": [
            "AWS WAF",
            "AWS Artifact",
            "AWS KMS",
            "AWS Backup"
          ],
          "correct": [
            0
          ],
          "why": "WAF applies web request filtering rules to supported resources."
        },
        {
          "stem": "Which service discovers software vulnerabilities in supported EC2, container image or Lambda workloads?",
          "options": [
            "Amazon Macie",
            "Amazon Inspector",
            "AWS Shield",
            "AWS Organizations"
          ],
          "correct": [
            1
          ],
          "why": "Inspector is a vulnerability management service."
        },
        {
          "stem": "A team wants to detect suspicious AWS activity using supported threat signals. Which service?",
          "options": [
            "AWS License Manager",
            "AWS CloudFormation",
            "Amazon GuardDuty",
            "Amazon EFS"
          ],
          "correct": [
            2
          ],
          "why": "GuardDuty detects threats and suspicious behavior."
        },
        {
          "stem": "Which TWO service-to-purpose pairings are accurate?",
          "options": [
            "AWS Shield — database backup",
            "Amazon Macie — sensitive S3 data discovery",
            "AWS KMS — HTTP filtering",
            "AWS Firewall Manager — centralized firewall policies",
            "AWS WAF — workforce federation"
          ],
          "correct": [
            1,
            3
          ],
          "why": "Macie focuses on S3 data discovery and Firewall Manager centrally administers supported firewall policies."
        },
        {
          "stem": "An investigator needs to explore relationships between entities involved in a security event. Which service is designed for investigation?",
          "options": [
            "AWS Pricing Calculator",
            "Amazon SES",
            "AWS Budgets",
            "Amazon Detective"
          ],
          "correct": [
            3
          ],
          "why": "Detective helps investigate security findings and relationships."
        }
      ],
      "sources": [
        {
          "title": "Official CLF-C02 — Security and Compliance",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html"
        },
        {
          "title": "AWS security services",
          "url": "https://aws.amazon.com/security/"
        },
        {
          "title": "AWS WAF",
          "url": "https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html"
        },
        {
          "title": "GuardDuty",
          "url": "https://aws.amazon.com/guardduty/"
        },
        {
          "title": "Inspector",
          "url": "https://aws.amazon.com/inspector/"
        },
        {
          "title": "Security Hub",
          "url": "https://aws.amazon.com/security-hub/"
        },
        {
          "title": "AWS Security Blog",
          "url": "https://aws.amazon.com/blogs/security/"
        }
      ],
      "reference": {
        "lead": "Security tools do not all block attacks. Some discover risks, others detect suspicious behavior, others aggregate evidence, and others enforce traffic rules.",
        "tables": [
          {
            "title": "Security decision table",
            "headers": [
              "Problem",
              "Service",
              "Main role"
            ],
            "rows": [
              [
                "Malicious HTTP requests",
                "AWS WAF",
                "Filter web requests"
              ],
              [
                "DDoS attacks",
                "AWS Shield",
                "DDoS protection"
              ],
              [
                "Suspicious cloud activity",
                "GuardDuty",
                "Threat detection"
              ],
              [
                "Vulnerable packages / supported workloads",
                "Inspector",
                "Vulnerability management"
              ],
              [
                "Sensitive S3 data",
                "Macie",
                "Data discovery"
              ],
              [
                "Investigate security relationships",
                "Detective",
                "Investigation"
              ],
              [
                "Central findings and posture",
                "Security Hub",
                "Central security visibility"
              ],
              [
                "Central firewall policies",
                "Firewall Manager",
                "Policy administration"
              ]
            ]
          },
          {
            "title": "Controls in a web stack",
            "headers": [
              "Layer",
              "Control"
            ],
            "rows": [
              [
                "AWS API authorization",
                "IAM"
              ],
              [
                "Network reachability",
                "Security groups / network ACLs"
              ],
              [
                "HTTP request filtering",
                "WAF"
              ],
              [
                "Cryptographic keys",
                "KMS"
              ],
              [
                "Credential storage",
                "Secrets Manager"
              ]
            ]
          }
        ],
        "terms": [
          [
            "DDoS",
            "Distributed denial-of-service attack that overwhelms availability."
          ],
          [
            "WAF",
            "Web application firewall."
          ],
          [
            "Vulnerability",
            "Weakness that may be exploitable."
          ],
          [
            "Finding",
            "Structured observation of a potential security issue."
          ],
          [
            "Security posture",
            "Current state of security configuration, controls and risks."
          ]
        ],
        "summary": [
          "WAF filters web requests; Shield protects against DDoS.",
          "GuardDuty detects threats; Inspector manages vulnerabilities; Macie discovers sensitive S3 data.",
          "Detective supports investigation; Security Hub centralizes security findings/posture.",
          "Firewall Manager centralizes firewall policies; Trusted Advisor offers recommendations.",
          "Use security resources and Marketplace appropriately; customers still own remediation."
        ],
        "walkthrough": {
          "title": "Trace a security finding",
          "steps": [
            [
              "Protect",
              "WAF and network controls reduce exposure at the entry point."
            ],
            [
              "Detect",
              "GuardDuty identifies suspicious activity from supported signals."
            ],
            [
              "Correlate",
              "Security Hub brings together supported findings and security context."
            ],
            [
              "Investigate",
              "Use Detective and authorized audit logs to establish scope."
            ],
            [
              "Respond",
              "Contain affected resources, remediate causes and verify controls."
            ]
          ],
          "note": "This is a conceptual workflow; enable and configure the relevant services and integrations for the workload."
        }
      }
    }
  ],
  "checkpoint": [
    {
      "stem": "An AWS-managed RDS instance is used to store customer data. Which responsibility remains with the customer?",
      "options": [
        "Replace physical storage devices",
        "Maintain AWS host infrastructure",
        "Manage database users and data access",
        "Operate AWS data-center cooling"
      ],
      "correct": [
        2
      ],
      "why": "The customer controls access to its database and data."
    },
    {
      "stem": "A workload's role must access objects in only one approved S3 bucket. Which principle governs its policy?",
      "options": [
        "Economies of scale",
        "Least privilege",
        "High availability",
        "Consolidated billing"
      ],
      "correct": [
        1
      ],
      "why": "Grant only the actions and resources required."
    },
    {
      "stem": "Which TWO controls protect identity access without relying on shared long-term credentials?",
      "options": [
        "Workforce federation",
        "A root key shared among engineers",
        "A password in source control",
        "Short-lived role sessions",
        "A shared administrator user"
      ],
      "correct": [
        0,
        3
      ],
      "why": "Federation and role sessions support temporary credentials."
    },
    {
      "stem": "Which service is the appropriate source for AWS compliance reports?",
      "options": [
        "CloudWatch",
        "CloudTrail",
        "AWS Config",
        "AWS Artifact"
      ],
      "correct": [
        3
      ],
      "why": "Artifact provides AWS compliance documentation and agreements."
    },
    {
      "stem": "A team needs the history of a supported resource configuration and the identity that made an API change. Which TWO services fit?",
      "options": [
        "Amazon Route 53",
        "AWS Config",
        "AWS CloudTrail",
        "AWS KMS",
        "AWS Secrets Manager"
      ],
      "correct": [
        1,
        2
      ],
      "why": "Config tracks configuration state; CloudTrail records API activity."
    },
    {
      "stem": "Which service manages cryptographic keys used by AWS encryption integrations?",
      "options": [
        "AWS KMS",
        "AWS WAF",
        "Amazon Cognito",
        "AWS IAM Identity Center"
      ],
      "correct": [
        0
      ],
      "why": "KMS provides managed key management."
    },
    {
      "stem": "A public website needs DDoS protection capabilities rather than SQL injection rules alone. Which service?",
      "options": [
        "Inspector",
        "Macie",
        "AWS Shield",
        "AWS Artifact"
      ],
      "correct": [
        2
      ],
      "why": "Shield is designed for DDoS protection."
    },
    {
      "stem": "A company wants centrally aggregated security findings and posture management across supported sources. Which service?",
      "options": [
        "Amazon SES",
        "AWS Security Hub",
        "AWS Certificate Manager",
        "AWS Snow Family"
      ],
      "correct": [
        1
      ],
      "why": "Security Hub centralizes security findings and posture capabilities."
    }
  ]
};
