export interface Skill {
  name: string;
  category: 'mobile' | 'backend' | 'realtime' | 'database' | 'tools';
  level: number; // 0 to 100
  experienceYears: string;
  description: string;
  iconName: string;
  highlight?: boolean;
  projectsUsedIn: string[];
}

export interface SkillCategory {
  id: 'all' | 'mobile' | 'backend' | 'realtime' | 'database' | 'tools';
  label: string;
  count: number;
  description: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: 'all', label: 'All Technologies', count: 18, description: 'Comprehensive engineering toolkit across the entire stack' },
  { id: 'mobile', label: 'Mobile Native & Cross-Platform', count: 5, description: 'High-performance Android Java/Kotlin & React Native ecosystems' },
  { id: 'realtime', label: 'Real-Time & Audio/Video', count: 3, description: 'Ultra-low latency streaming, Socket.IO WebSockets & Agora RTC' },
  { id: 'backend', label: 'Backend & APIs', count: 4, description: 'Scalable RESTful microservices, Node.js & Express.js architectures' },
  { id: 'database', label: 'Databases & Storage', count: 4, description: 'Distributed NoSQL, SQL schemas, Room ORM & Firebase Firestore' },
  { id: 'tools', label: 'DevOps & Tooling', count: 4, description: 'Android Studio, Git, CI/CD pipelines & debugging instrumentation' }
];

export const SKILLS_DATA: Skill[] = [
  // Mobile
  {
    name: 'React Native',
    category: 'mobile',
    level: 95,
    experienceYears: '4+ Yrs',
    description: 'Cross-platform CLI & Expo architecture, custom native bridges, 60fps animations, memory management, and clean architecture.',
    iconName: 'Smartphone',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'NurseryApp E-Commerce', 'Mamisum Meat E-Commerce']
  },
  {
    name: 'Android SDK (Java & Kotlin)',
    category: 'mobile',
    level: 98,
    experienceYears: '5+ Yrs',
    description: 'Deep native Android lifecycle, Jetpack components, Material Design UI, background services, BroadcastReceivers, and IPC.',
    iconName: 'Cpu',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'Billing Software', 'Grocery App', 'NEMS', 'Gillgall', 'OneGlance', 'Key2Exam']
  },
  {
    name: 'Kotlin',
    category: 'mobile',
    level: 92,
    experienceYears: '3+ Yrs',
    description: 'Coroutines, Flow reactive streams, null-safety, concise DSLs, and high-performance native Android micro-architectures.',
    iconName: 'Code2',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'Modern Android Modules']
  },
  {
    name: 'Java (JDK 8/11/17)',
    category: 'mobile',
    level: 96,
    experienceYears: '5+ Yrs',
    description: 'Object-oriented patterns, multithreading, concurrency, memory profiling, garbage collection tuning, and enterprise backbones.',
    iconName: 'TerminalSquare',
    highlight: true,
    projectsUsedIn: ['Billing Software', 'Grocery Management App', 'NEMS', 'Gillgall', 'OneGlance', 'Key2Exam']
  },
  {
    name: 'Material Design & Layouts',
    category: 'mobile',
    level: 94,
    experienceYears: '5+ Yrs',
    description: 'Responsive constraint layouts, coordinator layouts, custom animated view transitions, and accessible design tokens.',
    iconName: 'Layout',
    projectsUsedIn: ['Unique ID Chat', 'Billing Software', 'Grocery App', 'NEMS', 'Gillgall', 'OneGlance', 'Key2Exam', 'Ishop Grocery App', 'OneGlance Telehealth']
  },

  // Real-Time & Audio/Video
  {
    name: 'Agora SDK (Voice & Video RTC)',
    category: 'realtime',
    level: 92,
    experienceYears: '2+ Yrs',
    description: 'Real-Time Interactive Audio/Video streaming, sub-150ms latency, dynamic channel token authentication, and audio track switching.',
    iconName: 'Video',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application']
  },
  {
    name: 'Socket.IO & WebSockets',
    category: 'realtime',
    level: 94,
    experienceYears: '3+ Yrs',
    description: 'Full-duplex real-time state synchronization, typing indicators, room broadcasting, offline queuing, and reconnection failovers.',
    iconName: 'Radio',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'Alize Software Live Systems']
  },
  {
    name: 'Firebase Cloud Messaging (FCM)',
    category: 'realtime',
    level: 95,
    experienceYears: '4+ Yrs',
    description: 'Targeted high-priority push notifications, background payload processing, token rotation, and silent synchronization triggers.',
    iconName: 'Bell',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'NurseryApp', 'Alize Software Services']
  },

  // Backend
  {
    name: 'Node.js & Express.js',
    category: 'backend',
    level: 90,
    experienceYears: '3+ Yrs',
    description: 'High-throughput asynchronous RESTful API servers, JWT/OAuth2 authentication, middleware pipelines, rate-limiting, and error handling.',
    iconName: 'Server',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'NurseryApp', 'Mamisum', 'Alize Software Services']
  },
  {
    name: 'RESTful API Architecture',
    category: 'backend',
    level: 96,
    experienceYears: '5+ Yrs',
    description: 'Stateless resource design, versioning, pagination, payload optimization, OpenAPI documentation, and robust status code contracts.',
    iconName: 'Globe2',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat', 'NurseryApp', 'Mamisum', 'Alize Live Systems', 'Billing Software', 'Grocery App', 'NEMS', 'Gillgall', 'OneGlance']
  },
  {
    name: 'Retrofit & Volley',
    category: 'backend',
    level: 95,
    experienceYears: '5+ Yrs',
    description: 'Type-safe HTTP client integration, OkHttp interceptors, automatic JSON serialization/deserialization, caching policies, and retry strategies.',
    iconName: 'Share2',
    projectsUsedIn: ['Billing Software', 'Grocery App', 'NEMS', 'Gillgall', 'OneGlance', 'Key2Exam', 'Ishop', 'Netcom Systems']
  },
  {
    name: 'JavaScript (ES6+) & TypeScript',
    category: 'backend',
    level: 92,
    experienceYears: '4+ Yrs',
    description: 'Modern asynchronous patterns (async/await, Promises), closures, prototypal inheritance, strict typing, and functional primitives.',
    iconName: 'FileCode2',
    projectsUsedIn: ['Unique ID Chat', 'NurseryApp', 'Mamisum', 'Alize Live Systems', 'Developer Portfolio', 'Internal Dashboards']
  },

  // Databases & Cloud
  {
    name: 'MongoDB & Mongoose',
    category: 'database',
    level: 90,
    experienceYears: '3+ Yrs',
    description: 'Document schema design, aggregation pipelines, compound indexing for millisecond queries, replica set transactions, and shard keys.',
    iconName: 'Database',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'NurseryApp', 'Mamisum', 'Billing Software', 'Grocery App', 'NEMS', 'Gillgall']
  },
  {
    name: 'Firebase (Auth, Firestore, Storage)',
    category: 'database',
    level: 92,
    experienceYears: '4+ Yrs',
    description: 'Serverless backend ecosystem, security rules, real-time snapshot listeners, cloud storage uploads, and multi-factor auth.',
    iconName: 'Flame',
    highlight: true,
    projectsUsedIn: ['Unique ID Chat Application', 'NurseryApp']
  },
  {
    name: 'MySQL & Relational Design',
    category: 'database',
    level: 88,
    experienceYears: '4+ Yrs',
    description: 'Normalized 3NF relational schemas, complex JOINs, foreign key cascades, transaction ACID compliance, and query indexing.',
    iconName: 'TableProperties',
    projectsUsedIn: ['OneGlance Medical Consultation', 'Key2Exam Preparation']
  },
  {
    name: 'SQLite & Room ORM',
    category: 'database',
    level: 94,
    experienceYears: '5+ Yrs',
    description: 'On-device embedded relational database, compile-time SQL verification, migrations, thread-safe DAO access, and offline-first caches.',
    iconName: 'HardDrive',
    projectsUsedIn: ['Offline-first Android applications', 'Ishop', 'Netcom', 'Billing Software', 'Grocery App']
  },

  // Tools
  {
    name: 'Android Studio & Gradle',
    category: 'tools',
    level: 96,
    experienceYears: '5+ Yrs',
    description: 'Advanced Android IDE debugging, APK/AAB build variants, Proguard/R8 code shrinking, layout inspectors, and profilers.',
    iconName: 'Terminal',
    projectsUsedIn: ['Unique ID Chat', 'NurseryApp', 'Mamisum', 'Billing Software', 'Grocery App', 'NEMS', 'Gillgall', 'OneGlance', 'Key2Exam', 'Ishop']
  },
  {
    name: 'Git & GitHub Collaboration',
    category: 'tools',
    level: 92,
    experienceYears: '5+ Yrs',
    description: 'Git flow branching strategies, pull requests, semantic versioning, resolving merge conflicts, and automated code review workflows.',
    iconName: 'GitBranch',
    projectsUsedIn: ['Unique ID Chat', 'NurseryApp', 'Mamisum', 'Billing Software', 'Grocery App', 'NEMS', 'Gillgall', 'OneGlance', 'Key2Exam', 'Ishop']
  }
];

export const RADAR_DATA = [
  { subject: 'Native Android', score: 98, fullMark: 100 },
  { subject: 'React Native', score: 95, fullMark: 100 },
  { subject: 'Node.js / Express', score: 90, fullMark: 100 },
  { subject: 'Real-Time RTC / Sockets', score: 94, fullMark: 100 },
  { subject: 'NoSQL / SQL DBs', score: 92, fullMark: 100 },
  { subject: 'Mobile UI/UX', score: 96, fullMark: 100 },
];
