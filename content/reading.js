// References reviewed against their publishers on December 14, 2026.
const READING = {
  "streams": ["Oracle · Stream pipelines","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html"],
  "exceptions": ["Oracle · Custom exceptions","https://docs.oracle.com/javase/tutorial/essential/exceptions/creating.html"],
  "threads": ["Oracle · Thread behavior","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html"],
  "monitors": ["Oracle · Wait and notify","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html"],
  "memory": ["Java Language Specification · Threads and locks","https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html"],
  "atomic": ["Oracle · AtomicInteger","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html"],
  "aws0": [
    "AWS · Cloud computing explained",
    "https://aws.amazon.com/what-is-cloud-computing/"
  ],
  "aws1": [
    "AWS · Certification preparation",
    "https://aws.amazon.com/certification/certification-prep/"
  ],
  "aws2": [
    "AWS · Well-Architected Framework",
    "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
  ],
  "aws3": [
    "AWS · Solutions Architect Associate guide",
    "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
  ],
  "dsa0": [
    "MIT · Introduction to Algorithms",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
  ],
  "dsa1": [
    "Oracle · Java HashMap",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html"
  ],
  "dsa2": [
    "CP-Algorithms · Binary search",
    "https://cp-algorithms.com/num_methods/binary_search.html"
  ],
  "dsa3": [
    "CP-Algorithms · Breadth-first search",
    "https://cp-algorithms.com/graph/breadth-first-search.html"
  ],
  "dsa4": [
    "CSES · Problem set",
    "https://cses.fi/problemset/"
  ],
  "dsa5": [
    "USACO Guide · Two pointers",
    "https://usaco.guide/silver/two-pointers"
  ],
  "design0": [
    "Google SRE · Monitoring distributed systems",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
  ],
  "design1": [
    "AWS · Timeouts, retries and jitter",
    "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
  ],
  "design2": [
    "Java · Interfaces",
    "https://dev.java/learn/interfaces/"
  ],
  "design3": [
    "Refactoring Guru · Strategy pattern",
    "https://refactoring.guru/design-patterns/strategy"
  ],
  "design4": [
    "Google SRE · Cascading failures",
    "https://sre.google/sre-book/addressing-cascading-failures/"
  ],
  "design5": [
    "HTTP standard · Idempotent methods",
    "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2"
  ],
  "back0": [
    "Go · Interactive tour",
    "https://go.dev/tour/welcome/1"
  ],
  "back1": [
    "Go · Pipelines and cancellation",
    "https://go.dev/blog/pipelines"
  ],
  "back2": [
    "Oracle · Collections",
    "https://docs.oracle.com/javase/tutorial/collections/"
  ],
  "back3": [
    "Oracle · Concurrency",
    "https://docs.oracle.com/javase/tutorial/essential/concurrency/"
  ],
  "back4": [
    "PostgreSQL · SQL tutorial",
    "https://www.postgresql.org/docs/current/tutorial.html"
  ],
  "back5": [
    "PostgreSQL · Reading EXPLAIN",
    "https://www.postgresql.org/docs/current/using-explain.html"
  ],
  "api0": [
    "MDN · HTTP methods",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"
  ],
  "api1": [
    "HTTP semantics · RFC 9110",
    "https://www.rfc-editor.org/rfc/rfc9110.html"
  ],
  "api2": [
    "Spring · Build a REST service",
    "https://spring.io/guides/gs/rest-service/"
  ],
  "api3": [
    "Spring Boot · Testing",
    "https://docs.spring.io/spring-boot/reference/testing/index.html"
  ],
  "web0": [
    "MDN · Structure with HTML",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"
  ],
  "web1": [
    "W3C · Labeling controls",
    "https://www.w3.org/WAI/tutorials/forms/labels/"
  ],
  "web2": [
    "MDN · Flexbox",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox"
  ],
  "web3": [
    "MDN · Promises",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"
  ],
  "web4": [
    "MDN · Using Fetch",
    "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
  ],
  "react0": [
    "TypeScript · Everyday types",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
  ],
  "react1": [
    "TypeScript · Narrowing",
    "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
  ],
  "react2": [
    "React · Thinking in React",
    "https://react.dev/learn/thinking-in-react"
  ],
  "react3": [
    "React · When to use effects",
    "https://react.dev/learn/you-might-not-need-an-effect"
  ],
  "ops0": [
    "Wisconsin · Operating Systems in Three Easy Pieces",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  ],
  "ops1": [
    "Beej · Network programming",
    "https://beej.us/guide/bgnet/"
  ],
  "ops2": [
    "Docker · Container basics",
    "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"
  ],
  "ops3": [
    "Docker · Multi-stage builds",
    "https://docs.docker.com/build/building/multi-stage/"
  ],
  "ops4": [
    "Kubernetes · Pods",
    "https://kubernetes.io/docs/concepts/workloads/pods/"
  ],
  "ops5": [
    "Kubernetes · Probes",
    "https://kubernetes.io/docs/concepts/workloads/pods/probes/"
  ],
  "ship0": [
    "GitHub · Understand Actions",
    "https://docs.github.com/en/actions/get-started/understand-github-actions"
  ],
  "ship1": [
    "GitHub · Java with Maven",
    "https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-maven"
  ],
  "ship2": [
    "Terraform · State",
    "https://developer.hashicorp.com/terraform/language/state"
  ],
  "ship3": [
    "Terraform · Refactor modules",
    "https://developer.hashicorp.com/terraform/language/modules/develop/refactoring"
  ],
  "ship4": [
    "Git · Branches",
    "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
  ],
  "career0": [
    "Microsoft · Technical interviews",
    "https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html"
  ],
  "career1": [
    "Amazon · University SDE assessment",
    "https://amazon.jobs/content/en/how-we-hire/university-roles/sde"
  ],
  "career2": [
    "Google Summer of Code",
    "https://summerofcode.withgoogle.com/"
  ],
  "career3": [
    "GSoC · Student guide",
    "https://google.github.io/gsocguides/student/"
  ],
  "career4": [
    "Harvard · Résumé guide",
    "https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/"
  ],
  "extras0": [
    "CP-Algorithms · Dynamic programming",
    "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html"
  ],
  "extras1": [
    "CP-Algorithms · Dijkstra",
    "https://cp-algorithms.com/graph/dijkstra.html"
  ],
  "extras2": [
    "GitHub · Contributing to a project",
    "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project"
  ],
  "extras3": [
    "Google · GSoC timeline",
    "https://developers.google.com/open-source/gsoc/timeline"
  ],
  "extras4": [
    "AWS · S3 overview",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  ],
  "extras5": [
    "AWS · Disaster recovery strategies",
    "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
  ]
};

// Extra readings belong to the courses that use them.
Object.assign(READING,{
  "applied1": [
    "MIT · Algorithms",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/"
  ],
  "applied2": [
    "USACO · Prefix sums",
    "https://usaco.guide/silver/prefix-sums"
  ],
  "applied38": [
    "Java · Dispatch",
    "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12"
  ],
  "applied7": [
    "Java · Object contracts",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html"
  ],
  "applied8": [
    "Java · Executors",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html"
  ],
  "applied11": [
    "PostgreSQL · Isolation",
    "https://www.postgresql.org/docs/current/transaction-iso.html"
  ],
  "applied12": [
    "PostgreSQL · Indexes",
    "https://www.postgresql.org/docs/current/indexes-multicolumn.html"
  ],
  "applied35": [
    "PostgreSQL · Locks",
    "https://www.postgresql.org/docs/current/explicit-locking.html"
  ],
  "applied9": [
    "Go · Slices",
    "https://go.dev/blog/slices-intro"
  ],
  "applied10": [
    "Go · Language specification",
    "https://go.dev/ref/spec"
  ],
  "applied13": [
    "MDN · HTTP conditions",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests"
  ],
  "applied6": [
    "HTTP caching",
    "https://www.rfc-editor.org/rfc/rfc9111.html"
  ],
  "applied4": [
    "OSTEP · Systems",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  ],
  "applied3": [
    "Linux · Virtual memory",
    "https://docs.kernel.org/admin-guide/mm/concepts.html"
  ],
  "applied5": [
    "Internet standard · TCP",
    "https://www.rfc-editor.org/rfc/rfc9293.html"
  ],
  "applied27": [
    "TLS 1.3 · Handshake",
    "https://www.rfc-editor.org/rfc/rfc8446.html"
  ],
  "applied28": [
    "IPv4 · CIDR",
    "https://www.rfc-editor.org/rfc/rfc4632.html"
  ],
  "applied23": [
    "Docker · Volumes",
    "https://docs.docker.com/engine/storage/volumes/"
  ],
  "applied31": [
    "Build cache · Docker",
    "https://docs.docker.com/build/cache/invalidation/"
  ],
  "applied29": [
    "Kubernetes · Horizontal scaling",
    "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
  ],
  "applied24": [
    "Kubernetes · Disruptions",
    "https://kubernetes.io/docs/concepts/workloads/pods/disruptions/"
  ],
  "applied34": [
    "Kubernetes · Jobs",
    "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
  ],
  "applied25": [
    "GitHub · Matrix jobs",
    "https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs"
  ],
  "applied33": [
    "GitHub · Workflow artifacts",
    "https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts"
  ],
  "applied26": [
    "Terraform · for_each",
    "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each"
  ],
  "applied32": [
    "Terraform · Lifecycle",
    "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
  ],
  "applied14": [
    "Google SRE · Monitoring",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
  ],
  "applied15": [
    "Java · Composition with interfaces",
    "https://dev.java/learn/interfaces/"
  ],
  "applied16": [
    "AWS · Transactional outbox",
    "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
  ],
  "applied39": [
    "AWS · File storage",
    "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html"
  ],
  "applied40": [
    "AWS · Storage",
    "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html"
  ],
  "applied17": [
    "AWS · S3 versioning",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
  ],
  "applied41": [
    "AWS · RDS read replicas",
    "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html"
  ],
  "applied18": [
    "AWS · Queue scaling",
    "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html"
  ],
  "applied19": [
    "MDN · Responsive images",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images"
  ],
  "applied37": [
    "HTML · Forms",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation"
  ],
  "applied20": [
    "MDN · Promise.all",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
  ],
  "applied21": [
    "TypeScript · Generics",
    "https://www.typescriptlang.org/docs/handbook/2/generics.html"
  ],
  "applied22": [
    "React · State updates",
    "https://react.dev/learn/queueing-a-series-of-state-updates"
  ],
  "applied36": [
    "React · Choosing state",
    "https://react.dev/learn/choosing-the-state-structure"
  ]
});
const APPLIED_READING={
  "dsa/fundamentals": "applied1",
  "dsa/patterns": "applied2 applied1",
  "dsa/advanced": "applied1",
  "backend/java": "applied38 applied7 applied8",
  "backend/databases": "applied11 applied12 applied35",
  "backend/go": "applied9 applied10",
  "backend/apis": "applied13 applied6",
  "devops/linux": "applied4 applied3 applied5 applied27 applied28",
  "devops/docker": "applied23 applied31",
  "devops/kubernetes": "applied29 applied24 applied34",
  "devops/cicd": "applied25 applied33",
  "devops/terraform": "applied26 applied32",
  "system-design/fundamentals": "applied14",
  "system-design/lld": "applied15",
  "system-design/hld": "applied16",
  "aws/fundamentals": "applied39 applied40 applied17",
  "aws/solutions-architect": "applied41 applied18",
  "frontend/web": "applied19 applied37",
  "frontend/javascript": "applied20",
  "frontend/typescript": "applied21",
  "frontend/react": "applied22 applied36"
};
