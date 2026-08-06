export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-Time' | 'Internship' | 'Current';
  badge: string;
  description: string;
  highlights: string[];
  skills: string[];
  accentColor: string;
}

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 'alize-software',
    role: 'Full Stack Mobile Developer',
    company: 'Alize Software Services LLP',
    location: 'Thanjavur, Tamil Nadu',
    period: 'Jan 2025 – Present',
    type: 'Current',
    badge: 'Current Role',
    description: 'Leading the end-to-end development of high-performance Android and React Native mobile applications, real-time backend microservices, and media streaming infrastructures.',
    highlights: [
      'Architecting and developing native Android and cross-platform React Native applications with 60fps animations.',
      'Designing and implementing high-throughput RESTful APIs using Node.js, Express.js, and MongoDB.',
      'Building ultra-low latency real-time chat, voice, and video calling ecosystems powered by Socket.IO and Agora SDK.',
      'Managing MongoDB database schemas, compound indexing, aggregation pipelines, and data consistency.',
      'Implementing secure Firebase Authentication, custom token auth, and FCM high-priority push notifications.',
      'Overseeing complete Software Development Life Cycle (SDLC) from requirements analysis to CI/CD and deployment.'
    ],
    skills: ['Android SDK', 'React Native', 'Node.js', 'Express.js', 'Socket.IO', 'Agora SDK', 'MongoDB', 'Firebase', 'FCM'],
    accentColor: '#6366F1'
  },
  {
    id: 'ishop-solutions',
    role: 'Android Developer',
    company: 'Ishop Software Solutions',
    location: 'Tiruvarur, Tamil Nadu',
    period: 'Aug 2024 – Dec 2024',
    type: 'Full-Time',
    badge: 'Production Systems',
    description: 'Specialized in retail billing, grocery logistics, and commercial enterprise applications with complex multi-role workflows.',
    highlights: [
      'Developed retail billing and grocery inventory management mobile applications with offline-first caching.',
      'Integrated MongoDB backends and RESTful APIs for fast transactional synchronization.',
      'Implemented robust multi-role authentication systems supporting Admin, Customer, and Delivery Agent workflows.',
      'Designed sleek responsive UI utilizing modern Android layouts, Material Design components, and custom widgets.',
      'Profiled and optimized application memory usage, reducing frame drops and resolving production issues.'
    ],
    skills: ['Android SDK', 'Java', 'Material Design', 'MongoDB', 'RESTful APIs', 'Multi-Role RBAC', 'Performance Optimization'],
    accentColor: '#10B981'
  },
  {
    id: 'netcom-computers',
    role: 'Android Developer',
    company: 'Netcom Computers Pvt. Ltd',
    location: 'Tirunelveli, Tamil Nadu',
    period: 'Dec 2022 – Jul 2024',
    type: 'Full-Time',
    badge: 'Enterprise & EdTech',
    description: 'Engineered modular mobile platforms for educational institutions and enterprise workforce operations.',
    highlights: [
      'Developed feature-rich educational learning systems and employee attendance tracking platforms.',
      'Designed modular application architectures enabling reusable feature modules across corporate client apps.',
      'Integrated backend REST services and local SQLite / Room database operations with compile-time query safety.',
      'Implemented automated attendance tracking, role-based permissions, and time-clock audit trails.',
      'Conducted unit testing, regression debugging, instrumentation tests, and production releases.'
    ],
    skills: ['Android SDK', 'Java', 'Modular Architecture', 'SQLite / Room', 'REST APIs', 'Role-Based Access', 'Testing & CI'],
    accentColor: '#3B82F6'
  },
  {
    id: 'oneglance-software',
    role: 'Android Developer',
    company: 'OneGlance Software Services',
    location: 'Chennai, Tamil Nadu',
    period: 'Oct 2017 – Oct 2018',
    type: 'Full-Time',
    badge: 'Healthcare & Payments',
    description: 'Engineered secure telehealth applications connecting patients, specialists, diagnostic centers, and payment processors.',
    highlights: [
      'Developed a comprehensive medical consultation mobile application with specialist search and booking.',
      'Implemented automated hospital appointment booking, calendar slot reservations, and schedule syncing.',
      'Built secure diagnostic lab report access with encrypted PDF rendering in sandboxed viewers.',
      'Integrated third-party payment gateway SDKs for instant online consultation settlements.',
      'Managed MySQL relational backend connectivity and optimized appointment query transactions.'
    ],
    skills: ['Android SDK', 'Java', 'MySQL', 'Payment Gateways', 'Encrypted PDF Viewer', 'Telehealth Systems'],
    accentColor: '#06B6D4'
  },
  {
    id: 'mazelon-technologies',
    role: 'Android Developer',
    company: 'Mazelon Technologies Pvt. Ltd',
    location: 'Chennai, Tamil Nadu',
    period: 'Sep 2016 – Mar 2017',
    type: 'Full-Time',
    badge: 'EdTech & Simulators',
    description: 'Built interactive educational exam preparation platforms with extensive question banks and timed test simulations.',
    highlights: [
      'Developed the Key2Exam mobile application enabling students to practice full-length competitive mock exams.',
      'Integrated MySQL database backends and asynchronous REST APIs for continuous question sync.',
      'Engineered timed mock test simulators with real-time countdown clocks, answer rationale, and score analytics.',
      'Implemented offline test package caching to allow students to practice without active internet connections.'
    ],
    skills: ['Android SDK', 'Java', 'MySQL', 'SQLite', 'Test Engines', 'Data Analytics'],
    accentColor: '#EC4899'
  },
  {
    id: 'thapovan-info-systems',
    role: 'Android Intern',
    company: 'Thapovan Info Systems Inc.',
    location: 'Chennai, Tamil Nadu',
    period: 'Internship',
    type: 'Internship',
    badge: 'Foundation & R&D',
    description: 'Gained foundational hands-on industry experience in native Android application lifecycle, debugging, and UI design.',
    highlights: [
      'Assisted senior engineering teams in developing Android UI layouts and activity lifecycle management.',
      'Supported debugging, error logging, and functional testing activities across multiple Android device form factors.',
      'Participated in code reviews, Git version control workflows, and agile sprint standups.'
    ],
    skills: ['Android Fundamentals', 'Java', 'UI Layouts', 'Debugging', 'Git'],
    accentColor: '#8B5CF6'
  }
];
