/* Course metadata only. Add lesson and practice content separately. */
const CATALOG = [
 {id:'aws',title:'AWS',description:'Cloud fundamentals, AWS services and certification paths.',icon:'cloud',courses:[
  {id:'fundamentals',title:'AWS Fundamentals',description:'Start with cloud computing and the AWS ecosystem.',icon:'cloud'},
  {id:'cloud-practitioner',title:'Cloud Practitioner',description:'AWS Certified Cloud Practitioner · CLF-C02',icon:'award',modules:[{id:'cloud',title:'Cloud Concepts',weight:24},{id:'security',title:'Security and Compliance',weight:30},{id:'technology',title:'Cloud Technology and Services',weight:34},{id:'billing',title:'Billing, Pricing, and Support',weight:12}],source:{label:'Official AWS exam guide',url:'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html'}},
  {id:'solutions-architect',title:'Solutions Architect',description:'An architecture workshop on availability, storage, queues and recovery.',icon:'layers'}
 ]},
 {id:'dsa',title:'Data Structures & Algorithms',description:'Build problem-solving skills, patterns and interview readiness.',icon:'nodes',courses:[
  {id:'fundamentals',title:'DSA Fundamentals',description:'Complexity, problem-solving and core data structures.',icon:'nodes'},
  {id:'patterns',title:'Problem-solving Patterns',description:'Recognize and apply common algorithmic patterns.',icon:'code'},
  {id:'advanced',title:'Advanced DSA',description:'Graphs, dynamic programming and advanced structures.',icon:'layers'}
 ]},
 {id:'system-design',title:'System Design',description:'Design reliable, scalable and maintainable systems.',icon:'layers',courses:[
  {id:'fundamentals',title:'System Design Fundamentals',description:'Core concepts and architectural trade-offs.',icon:'layers'},
  {id:'lld',title:'Low-level Design',description:'Object-oriented design, abstractions and patterns.',icon:'code'},
  {id:'hld',title:'High-level Design',description:'Distributed systems and end-to-end architecture.',icon:'network'}
 ]},
 {id:'backend',title:'Backend',description:'Write robust services, APIs and data-intensive applications.',icon:'server',courses:[
  {id:'go',title:'Go',description:'The language, concurrency and backend services.',icon:'terminal'},
  {id:'java',title:'Java',description:'Core Java, the JVM and backend development.',icon:'code'},
  {id:'databases',title:'Databases',description:'SQL, data modeling, transactions and storage.',icon:'database'},
  {id:'apis',title:'APIs & Backend Architecture',description:'Service design, authentication and reliability.',icon:'server'}
 ]},
 {id:'frontend',title:'Frontend',description:'Build accessible, responsive and performant web interfaces.',icon:'browser',courses:[
  {id:'web',title:'HTML & CSS',description:'Web foundations, layouts and accessibility.',icon:'browser'},
  {id:'javascript',title:'JavaScript',description:'The language, DOM, asynchronous programming and the browser.',icon:'code'},
  {id:'typescript',title:'TypeScript',description:'Type-safe application development.',icon:'code'},
  {id:'react',title:'React',description:'Component architecture, state and frontend performance.',icon:'nodes'}
 ]},
 {id:'devops',title:'Cloud & DevOps',description:'Learn to ship, operate and automate software in production.',icon:'terminal',courses:[
  {id:'linux',title:'Linux & Networking',description:'Processes, CPU scheduling, paging, synchronization and TCP/IP.',icon:'terminal'},
  {id:'docker',title:'Docker',description:'Containers, images and application packaging.',icon:'layers'},
  {id:'kubernetes',title:'Kubernetes',description:'Container orchestration and workload operations.',icon:'network'},
  {id:'cicd',title:'CI/CD',description:'Build pipelines, test automation and releases.',icon:'nodes'},
  {id:'terraform',title:'Terraform',description:'Infrastructure as code and reproducible environments.',icon:'cloud'}
 ]}
];