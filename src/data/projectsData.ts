export interface Project {
  id: string;
  title: string;
  category: 'realtime' | 'ecommerce' | 'enterprise' | 'healthcare_edtech';
  categoryLabel: string;
  period: string;
  tagline: string;
  description: string;
  techStack: string[];
  featured: boolean;
  accentColor: string;
  accentGlow: string;
  badge: string;
  stats: { label: string; value: string }[];
  challenges: string[];
  solutions: string[];
  features: string[];
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    realtime: string;
  };
  mockScreens: {
    title: string;
    subtitle: string;
    accent: string;
    items: { title: string; desc: string; icon: string; status?: string }[];
  };
  githubUrl?: string;
  liveDemoUrl?: string;
}

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects (9)' },
  { id: 'realtime', label: 'Real-Time & Audio/Video' },
  { id: 'ecommerce', label: 'E-Commerce & Delivery' },
  { id: 'enterprise', label: 'Enterprise & Operations' },
  { id: 'healthcare_edtech', label: 'Healthcare & EdTech' }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'unique-id-chat-app',
    title: 'Unique ID Real-Time Chat & Video Calling Ecosystem',
    category: 'realtime',
    categoryLabel: 'Real-Time & Audio/Video',
    period: 'Dec 2025 – Present',
    tagline: 'WhatsApp-grade privacy-focused real-time chat with Agora RTC voice/video calling & zero-mobile-number auth.',
    description: 'Developed a high-concurrency real-time messaging and calling application engineered for maximum privacy. Users authenticate via a generated cryptographic Unique ID without disclosing personal phone numbers. Features crystal-clear voice and 1080p video calls powered by Agora SDK, sub-100ms real-time chat messaging via Socket.IO, status updates, scheduled task reminders, and automated background push notifications through Firebase Cloud Messaging (FCM).',
    techStack: ['Java', 'Kotlin', 'React Native', 'Node.js', 'MongoDB', 'Firebase Auth', 'Agora SDK', 'Socket.IO', 'FCM'],
    featured: true,
    accentColor: '#6366F1',
    accentGlow: 'rgba(99, 102, 241, 0.4)',
    badge: 'Flagship Project',
    stats: [
      { label: 'RTC Latency', value: '<110ms' },
      { label: 'Auth Method', value: 'Unique ID' },
      { label: 'Call Quality', value: '1080p HD' },
      { label: 'Delivery Rate', value: '99.9%' }
    ],
    challenges: [
      'Maintaining sub-120ms audio/video latency across low-bandwidth 3G/4G cellular networks.',
      'Guaranteeing absolute privacy by removing mobile number dependencies from the authentication layer while preventing spam registration.',
      'Synchronizing multi-device message delivery states (Sent, Delivered, Read) seamlessly during sporadic network disconnections.'
    ],
    solutions: [
      'Integrated Agora RTC SDK with adaptive bitrate switching and dynamic channel token generation on Node.js.',
      'Engineered an encrypted Unique ID generation system paired with Firebase custom token authentication.',
      'Designed an offline-first SQLite/Room cache with Socket.IO ACK queues and background FCM sync payloads.'
    ],
    features: [
      'Privacy-First Unique ID Authentication (No phone number or SIM required)',
      '1-on-1 and Multi-User Group Messaging with instant typing indicators & read receipts',
      'High-Definition Voice and Video Calling with dynamic mute/speaker toggle via Agora RTC',
      'Ephemeral Status Updates with 24-hour automatic expiration logic',
      'Integrated Task Reminders & To-Do manager synced across active user sessions',
      'Encrypted Media & Document Sharing through Firebase Storage & MongoDB'
    ],
    architecture: {
      frontend: 'React Native & Native Android (Kotlin/Java) dual-runtime architecture',
      backend: 'Node.js & Express.js REST API with dynamic Agora RTC token generator',
      database: 'MongoDB for chat threads & user metadata + Local Room SQLite cache',
      realtime: 'Socket.IO WebSocket engine + Agora Audio/Video RTC + Firebase FCM'
    },
    mockScreens: {
      title: 'Chats & Active Call',
      subtitle: 'Encrypted Unique ID Session',
      accent: 'from-indigo-600 to-cyan-500',
      items: [
        { title: 'Sarah Jenkins (#UID-9482)', desc: 'Voice Call connected (04:12) • 1080p RTC', icon: 'PhoneCall', status: 'Live 60fps' },
        { title: 'Core Engineering Squad', desc: 'Alex: Pushed the latest Agora token fix.', icon: 'Users', status: '12 unread' },
        { title: 'Security Reminder', desc: 'End-to-end token refreshed via Firebase', icon: 'ShieldCheck', status: 'Encrypted' },
        { title: 'Status Update', desc: 'Updated 20m ago • 4 views', icon: 'Activity' }
      ]
    },
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://demo-unique-id-chat.internal'
  },
  {
    id: 'nurseryapp-ecommerce',
    title: 'NurseryApp – Plant E-Commerce & Inventory Ecosystem',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Delivery',
    period: 'Oct 2025 – Dec 2025',
    tagline: 'Cross-platform plant marketplace with dynamic product filtering, live order tracking & vendor inventory backend.',
    description: 'Engineered a modern botanical e-commerce application using React Native and Node.js. Built complete consumer shopping experiences including dynamic multi-attribute product filters, wishlist management, cart operations, payment integration, and step-by-step order tracking. Delivered an integrated admin portal for live inventory management, price adjustments, and targeted Firebase push notification broadcasts.',
    techStack: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'Firebase FCM', 'REST APIs', 'Redux Toolkit'],
    featured: true,
    accentColor: '#10B981',
    accentGlow: 'rgba(16, 185, 129, 0.4)',
    badge: 'Commercial Launch',
    stats: [
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Product Catalog', value: '500+ SKUs' },
      { label: 'Order Pipeline', value: 'Real-Time' },
      { label: 'Sync Latency', value: '<200ms' }
    ],
    challenges: [
      'Rendering heavy image-dense plant catalogs smoothly on low-end mobile devices without memory leaks.',
      'Preventing cart race conditions when multiple users order limited-stock rare botanical items simultaneously.',
      'Ensuring instant order status updates reach customers even when the application is killed in background.'
    ],
    solutions: [
      'Implemented progressive image rendering with Glide/FastImage caching and virtualized flat lists.',
      'Developed atomic MongoDB transactions and optimistic inventory locking mechanisms on the Node.js backend.',
      'Constructed high-priority Firebase Cloud Messaging (FCM) handlers that trigger immediate UI updates upon receipt.'
    ],
    features: [
      'Categorized Botanical Catalog with botanical care guides & sunlight indicators',
      'Fluid Cart & Wishlist with real-time stock recalculation',
      'Step-by-step Visual Order Tracking (Placed → Dispatched → In-Transit → Delivered)',
      'Merchant Admin Dashboard for instant stock count adjustments and price tiering',
      'Push Notifications for seasonal discounts, restocking alerts, and shipment updates'
    ],
    architecture: {
      frontend: 'React Native with React Navigation and Redux Toolkit state container',
      backend: 'Node.js & Express.js with modular routing and atomic transaction handlers',
      database: 'MongoDB with optimized compound indexes on SKU and category collections',
      realtime: 'Firebase Cloud Messaging + Polling Webhooks'
    },
    mockScreens: {
      title: 'Botanical Marketplace',
      subtitle: 'Order #PL-88902 In-Transit',
      accent: 'from-emerald-600 to-teal-500',
      items: [
        { title: 'Monstera Deliciosa (Variegated)', desc: '₹1,499 • In Stock (Qty: 2)', icon: 'Sparkles', status: 'Best Seller' },
        { title: 'Order Tracking: #PL-88902', desc: 'Out for delivery • Driver 1.2 km away', icon: 'Truck', status: 'Dispatched' },
        { title: 'Watering & Light Guide', desc: 'Direct Sunlight • Water every 3 days', icon: 'SunMedium' },
        { title: 'Plant Care Notification', desc: 'Time to mist your Fiddle Leaf Fig', icon: 'BellRing' }
      ]
    },
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://demo-nursery-app.internal'
  },
  {
    id: 'mamisum-ecommerce',
    title: 'Mamisum – Meat E-Commerce & Subscription Delivery',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Delivery',
    period: 'Aug 2025 – Oct 2025',
    tagline: 'Dual-dashboard customer & vendor platform with recurring subscription ordering & live logistics tracking.',
    description: 'Built a specialized e-commerce and subscription delivery platform catering to fresh meat delivery. Features tailored interfaces for both end-consumers and shop owners. Designed custom recurring weekly subscription billing plans, temperature-controlled delivery slot selections, secure REST API integrations, and robust merchant dispatch management.',
    techStack: ['React Native', 'Node.js', 'MongoDB', 'REST APIs', 'Express.js', 'JWT Auth'],
    featured: true,
    accentColor: '#F43F5E',
    accentGlow: 'rgba(244, 63, 94, 0.4)',
    badge: 'Multi-Vendor App',
    stats: [
      { label: 'Role Dashboards', value: '2 (User/Shop)' },
      { label: 'Subscription', value: 'Weekly/Monthly' },
      { label: 'API Uptime', value: '99.95%' },
      { label: 'Checkout Time', value: '<30s' }
    ],
    challenges: [
      'Managing time-sensitive delivery windows and recurring daily/weekly subscription schedules.',
      'Providing shop owners with real-time order acceptance buttons without requiring continuous manual page refreshes.'
    ],
    solutions: [
      'Engineered an automated Cron scheduler and subscription queue worker on Node.js.',
      'Designed a lightweight polling/webhook bridge with instant audio ping notifications for incoming merchant orders.'
    ],
    features: [
      'Dual-Role UI: Customer ordering front-end and Shop Owner fulfillment portal',
      'Flexible Recurring Subscription Engine (Daily, Alternate Days, Weekend special)',
      'Real-time cut selection (custom weights, cleaning preferences, packaging choices)',
      'Secure payment gateway integration with instant digital invoice generation',
      'Delivery partner coordination and dispatch timestamp logging'
    ],
    architecture: {
      frontend: 'React Native with tailored Shop Owner & Customer theme modes',
      backend: 'Node.js & Express.js REST API with automated recurring subscription cron',
      database: 'MongoDB with indexing on order status, merchant ID, and delivery date',
      realtime: 'RESTful polling & high-priority alert triggers'
    },
    mockScreens: {
      title: 'Mamisum Merchant & Order Hub',
      subtitle: 'Order #MS-4412 Verified',
      accent: 'from-rose-600 to-orange-500',
      items: [
        { title: 'Fresh Tender Cuts (1kg)', desc: 'Order #MS-4412 • Custom cleaning requested', icon: 'CheckCircle2', status: 'Accepted' },
        { title: 'Weekly Subscription Active', desc: 'Next delivery scheduled for Sunday 7:00 AM', icon: 'CalendarClock', status: 'Active' },
        { title: 'Merchant Revenue Today', desc: '₹14,850 • 28 orders completed', icon: 'TrendingUp', status: '+18%' },
        { title: 'Temperature Guard Pack', desc: 'Vacuum sealed & chilled dispatch', icon: 'Shield' }
      ]
    },
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://demo-mamisum.internal'
  },
  {
    id: 'billing-software-suite',
    title: 'Enterprise Billing & Automated Invoice Engine',
    category: 'enterprise',
    categoryLabel: 'Enterprise & Operations',
    period: 'Commercial Enterprise',
    tagline: 'High-speed desktop and mobile billing system with customer ledger tracking & thermal receipt printing.',
    description: 'Engineered a mission-critical billing and invoice management solution with Java and MongoDB. Provides ultra-fast barcode scanning, customer transaction ledger histories, taxation calculation (GST), automated credit limits, PDF receipt generation, and real-time inventory ledger auditing.',
    techStack: ['Java', 'MongoDB', 'Android SDK', 'ESC/POS Printing', 'REST APIs'],
    featured: false,
    accentColor: '#3B82F6',
    accentGlow: 'rgba(59, 130, 246, 0.4)',
    badge: 'Enterprise Software',
    stats: [
      { label: 'Speed', value: '<2s / Invoice' },
      { label: 'Printing', value: 'Bluetooth & ESC' },
      { label: 'DB Engine', value: 'MongoDB' },
      { label: 'Reliability', value: '100% Offline' }
    ],
    challenges: [
      'Maintaining sub-second invoice processing times during peak retail counter rush hours.',
      'Supporting Bluetooth thermal printer hardware drivers across various Android device manufacturers.'
    ],
    solutions: [
      'Built an in-memory transactional cache and optimized MongoDB batch inserts.',
      'Created a generic ESC/POS printing wrapper that interfaces seamlessly over Bluetooth and USB.'
    ],
    features: [
      'Instant barcode & SKU lookup with auto-suggest autocomplete',
      'Dynamic GST / Tax computation with multi-slab support',
      'Customer Credit Ledger & payment settlement history',
      'One-click Bluetooth Thermal Printer & PDF invoice export',
      'Daily, Monthly, and Annual revenue analytics with exportable spreadsheets'
    ],
    architecture: {
      frontend: 'Native Java Android UI with optimized keyboard navigation',
      backend: 'Modular local service architecture with sync adapters',
      database: 'MongoDB with indexing on invoice numbers and customer phone numbers',
      realtime: 'Direct ESC/POS socket connection to thermal printer hardware'
    },
    mockScreens: {
      title: 'Point of Sale Terminal',
      subtitle: 'Invoice #INV-2026-098',
      accent: 'from-blue-600 to-indigo-500',
      items: [
        { title: 'Total Invoice Amount', desc: '₹3,420.00 • Paid via UPI', icon: 'Receipt', status: 'Success' },
        { title: 'Customer Ledger: Rajesh K.', desc: 'Credit balance: ₹0.00 • 14 previous visits', icon: 'UserCheck' },
        { title: 'Hardware Status', desc: 'Thermal 58mm Printer connected via BT', icon: 'Printer', status: 'Online' },
        { title: 'End-of-Day Summary', desc: 'Total Sales: ₹48,900 • 62 Invoices', icon: 'BarChart3' }
      ]
    }
  },
  {
    id: 'grocery-management-app',
    title: 'Multi-Role Grocery & Logistics Management System',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Delivery',
    period: 'Commercial Production',
    tagline: 'Three-way role-based management suite connecting Customers, Store Admins, and Delivery Personnel.',
    description: 'Designed and deployed a comprehensive grocery ordering and fulfillment ecosystem. Created dedicated permission-controlled portals for Customers (browsing, cart, checkout), Store Admins (order validation, stock control, delivery assignment), and Delivery Personnel (turn-by-turn route navigation, OTP proof of delivery).',
    techStack: ['Java', 'MongoDB', 'Android Material Design', 'RESTful APIs', 'Google Maps API'],
    featured: false,
    accentColor: '#EAB308',
    accentGlow: 'rgba(234, 179, 8, 0.4)',
    badge: '3-Way RBAC System',
    stats: [
      { label: 'Roles', value: '3 Portals' },
      { label: 'Delivery Radius', value: '15 km' },
      { label: 'UI Architecture', value: 'Material Design' },
      { label: 'Security', value: 'Role-Based Access' }
    ],
    challenges: [
      'Coordinating live order handoff across three distinct user roles without race conditions or mismatched statuses.',
      'Designing intuitive UI workflows that delivery personnel can operate with one hand while on the move.'
    ],
    solutions: [
      'Implemented finite state machines on order statuses (Pending → Packed → Picked Up → Delivered).',
      'Crafted high-contrast Material Components with oversized touch targets and OTP verification.'
    ],
    features: [
      'Tri-role authentication gateway (Admin, Customer, Delivery Agent)',
      'Live GPS order routing and estimated time of arrival (ETA)',
      'Digital Proof of Delivery with customer OTP verification',
      'Inventory depletion warnings and automatic supplier purchase order alerts',
      'Daily driver payout calculations and tip management'
    ],
    architecture: {
      frontend: 'Native Java Android with Material Design Components',
      backend: 'RESTful API service with role-based JWT middleware',
      database: 'MongoDB geo-indexed geospatial collections for driver routing',
      realtime: 'Location broadcast webhooks + Push notifications'
    },
    mockScreens: {
      title: 'Delivery Partner Portal',
      subtitle: 'Delivery Batch #GR-104',
      accent: 'from-amber-600 to-yellow-500',
      items: [
        { title: 'Order #GR-104 (5 Items)', desc: 'Deliver to: 12th Cross, Madappuram • 1.8km', icon: 'MapPin', status: 'In Transit' },
        { title: 'Customer Contact', desc: 'Priya R. • Verified OTP #8839 required', icon: 'ShieldAlert' },
        { title: 'Admin Dispatcher Alert', desc: '2 new grocery orders waiting at Tiruvarur Hub', icon: 'Bell' },
        { title: 'Today\'s Earnings', desc: '₹1,240 • 14 deliveries completed', icon: 'Wallet', status: 'Paid' }
      ]
    }
  },
  {
    id: 'nems-employee-management',
    title: 'NEMS – Enterprise Employee & Attendance System',
    category: 'enterprise',
    categoryLabel: 'Enterprise & Operations',
    period: 'Commercial Production',
    tagline: 'Modular workforce platform featuring role-based portals for Admins, Employees, and Accountants.',
    description: 'Engineered a modular enterprise human resources and operational management application. Features automated geo-fenced attendance marking, leave approval workflows, employee payroll tracking for accountants, task assignment pipelines, and comprehensive organizational hierarchy visualizations.',
    techStack: ['Java', 'MongoDB', 'Android Studio', 'Modular Architecture', 'REST APIs'],
    featured: false,
    accentColor: '#8B5CF6',
    accentGlow: 'rgba(139, 92, 246, 0.4)',
    badge: 'HR & Operations',
    stats: [
      { label: 'Modules', value: '4 Core' },
      { label: 'Role Security', value: 'Admin/Emp/Acc' },
      { label: 'Payroll Engine', value: 'Automated' },
      { label: 'Accuracy', value: '99.9%' }
    ],
    challenges: [
      'Preventing proxy attendance and ensuring accurate time-clock logs across distributed offices.',
      'Securing sensitive employee compensation and tax data from unauthorized internal visibility.'
    ],
    solutions: [
      'Built biometric device sync and location-validated check-in endpoints.',
      'Enforced strict field-level cryptographic encryption and role-segregated API middleware.'
    ],
    features: [
      'Role-based dashboards (Admin, Employee, Accountant, HR Manager)',
      'Automated Attendance Tracking with leave balance calculation',
      'Sprint task assignment and project milestone tracking',
      'Automated payroll slip generation and deduction calculations',
      'Organization announcement broadcasts and document repository'
    ],
    architecture: {
      frontend: 'Modular Java Android with separated module dependencies',
      backend: 'RESTful API with strict role-based access control (RBAC)',
      database: 'MongoDB with employee audit trails and encrypted salary collections',
      realtime: 'Periodic background sync and push alerts'
    },
    mockScreens: {
      title: 'NEMS Enterprise Suite',
      subtitle: 'Employee Dashboard • Logged In',
      accent: 'from-purple-600 to-indigo-500',
      items: [
        { title: 'Check-In Status', desc: 'Clocked in at 09:02 AM • Tiruvarur Office', icon: 'Clock', status: 'On Time' },
        { title: 'Leave Application #LA-29', desc: 'Casual Leave (2 Days) • Approved by Admin', icon: 'FileText', status: 'Approved' },
        { title: 'Monthly Pay Slip Ready', desc: 'March 2026 Salary processed by Accountant', icon: 'CreditCard' },
        { title: 'Active Sprint Tasks', desc: '3 tasks in progress • Mobile API Integration', icon: 'CheckSquare' }
      ]
    }
  },
  {
    id: 'gillgall-tutorial-platform',
    title: 'Gillgall – Unit-Wise Video Learning & Test Platform',
    category: 'healthcare_edtech',
    categoryLabel: 'Healthcare & EdTech',
    period: 'Commercial EdTech',
    tagline: 'Interactive digital learning platform with structured unit-wise video lessons & student assessments.',
    description: 'Developed an educational video streaming and test assessment application. Students navigate structured course units, stream HD video lessons with resume playback capabilities, take timed chapter-end quizzes, and inspect interactive analytics showing strengths and areas for improvement.',
    techStack: ['Java', 'MongoDB', 'Android VideoView', 'ExoPlayer', 'REST APIs'],
    featured: false,
    accentColor: '#EC4899',
    accentGlow: 'rgba(236, 72, 153, 0.4)',
    badge: 'EdTech Streaming',
    stats: [
      { label: 'Video Player', value: 'Custom ExoPlayer' },
      { label: 'Course Units', value: 'Structured' },
      { label: 'Analytics', value: 'Interactive' },
      { label: 'Playback', value: 'Adaptive' }
    ],
    challenges: [
      'Delivering smooth video streaming without buffering on variable 3G mobile data connections.',
      'Preventing unauthorized screen recording and video link scraping.'
    ],
    solutions: [
      'Configured ExoPlayer with adaptive HLS chunk buffering and local playback state persistence.',
      'Enforced Android FLAG_SECURE window flags to prevent unauthorized screenshots and recordings.'
    ],
    features: [
      'Unit-wise organized course modules and video lessons',
      'Adaptive Video Player with speed controls (0.75x to 2x) and bookmarking',
      'Interactive timed practice quizzes with instant answer rationale',
      'Student performance telemetry with visual radar & progress charts',
      'Offline video download mode for remote study'
    ],
    architecture: {
      frontend: 'Native Java Android with customized ExoPlayer UI components',
      backend: 'Node.js REST API with tokenized video stream URLs',
      database: 'MongoDB storing student lesson timestamps and quiz score sheets',
      realtime: 'Telemetry event streaming'
    },
    mockScreens: {
      title: 'Gillgall Learning Hub',
      subtitle: 'Unit 4: Advanced Data Structures',
      accent: 'from-pink-600 to-rose-500',
      items: [
        { title: 'Lesson 4.2: Binary Trees', desc: 'Playing at 1080p • 14:32 / 28:00', icon: 'PlayCircle', status: 'In Progress' },
        { title: 'Chapter Assessment 3', desc: 'Score: 92% (18/20 correct) • Distinction', icon: 'Award', status: 'Completed' },
        { title: 'Next Unit Unlocked', desc: 'Unit 5: Graph Algorithms & Dynamic Programming', icon: 'Unlock' },
        { title: 'Study Streak', desc: '14 Days active • Top 5% in batch', icon: 'Flame' }
      ]
    }
  },
  {
    id: 'oneglance-telehealth',
    title: 'OneGlance – Telehealth & Medical Consultation App',
    category: 'healthcare_edtech',
    categoryLabel: 'Healthcare & EdTech',
    period: 'OneGlance Software',
    tagline: 'Doctor appointment scheduling, secure lab report access, and integrated healthcare payment gateway.',
    description: 'Engineered a patient-centric medical consultation mobile application during tenure at OneGlance Software Services. Allowed patients to search specialist doctors, book hospital consultation slots, securely view encrypted diagnostic laboratory reports, and complete digital consultation payments.',
    techStack: ['Java', 'MySQL', 'Payment Gateway SDK', 'Android SDK', 'REST APIs'],
    featured: false,
    accentColor: '#06B6D4',
    accentGlow: 'rgba(6, 182, 212, 0.4)',
    badge: 'Telehealth Portal',
    stats: [
      { label: 'Domain', value: 'Healthcare' },
      { label: 'Security', value: 'HIPAA Compliant' },
      { label: 'Payment', value: 'Integrated SDK' },
      { label: 'Records', value: 'Encrypted PDF' }
    ],
    challenges: [
      'Handling sensitive patient diagnostic health reports with strict privacy and secure viewing protocols.',
      'Preventing double-booking conflicts across busy doctor hospital consultation calendars.'
    ],
    solutions: [
      'Implemented AES-256 encrypted file streaming for lab report PDF rendering in a secure sandbox.',
      'Constructed database row-level locking on MySQL appointment slot reservation tables.'
    ],
    features: [
      'Doctor specialist search by department, location, and consultation fees',
      'Real-time calendar slot reservation with conflict detection',
      'Secure encrypted Diagnostic Laboratory Report viewer and download',
      'Integrated payment gateway for seamless consultation fee settlements',
      'Automated SMS & push appointment reminders'
    ],
    architecture: {
      frontend: 'Native Java Android UI with custom PDF rendering sandbox',
      backend: 'PHP / Java REST API with payment webhook handlers',
      database: 'MySQL relational database with ACID appointment transactions',
      realtime: 'SMS Gateway + Push notification webhooks'
    },
    mockScreens: {
      title: 'OneGlance Health Portal',
      subtitle: 'Dr. Ramesh K. • Cardiologist',
      accent: 'from-cyan-600 to-blue-500',
      items: [
        { title: 'Confirmed Appointment', desc: 'Tomorrow at 10:30 AM • Apollo Speciality', icon: 'Calendar', status: 'Confirmed' },
        { title: 'Lab Report: Blood Profile', desc: 'Diagnostic Labs • Verified by Chief Pathologist', icon: 'FileText', status: 'Ready' },
        { title: 'Payment Receipt', desc: '₹800.00 Consultation Fee • Paid via NetBanking', icon: 'CreditCard', status: 'Paid' },
        { title: 'Prescription Reminder', desc: 'Refill scheduled for next Monday', icon: 'Pill' }
      ]
    }
  },
  {
    id: 'key2exam-prep-app',
    title: 'Key2Exam – Adaptive Exam Preparation Engine',
    category: 'healthcare_edtech',
    categoryLabel: 'Healthcare & EdTech',
    period: 'Mazelon Technologies',
    tagline: 'Competitive examination simulator with timed mock tests, question banks, and answer rationale analytics.',
    description: 'Built an interactive competitive examination preparation application at Mazelon Technologies. Enabled thousands of aspirants to practice timed mock tests, bookmark difficult questions, review detailed step-by-step solutions, and analyze their subject-wise percentile rankings.',
    techStack: ['Java', 'MySQL', 'Android SDK', 'SQLite', 'REST APIs'],
    featured: false,
    accentColor: '#14B8A6',
    accentGlow: 'rgba(20, 184, 166, 0.4)',
    badge: 'Exam Simulator',
    stats: [
      { label: 'Question Bank', value: '10,000+ MCQs' },
      { label: 'Test Timer', value: 'Precision Engine' },
      { label: 'Mode', value: 'Online / Offline' },
      { label: 'Percentile', value: 'Real-Time' }
    ],
    challenges: [
      'Preserving student test progress and countdown timer state even if the phone receives an incoming call or restarts.',
      'Rendering mathematical formulas and complex diagrams rapidly without UI stuttering.'
    ],
    solutions: [
      'Implemented continuous on-device SQLite state checkpointing for every answered question.',
      'Built a custom lightweight SVG / MathJax rendering pipeline in Android WebViews.'
    ],
    features: [
      'Timed full-length mock examinations mimicking actual test patterns',
      'Subject-wise and topic-wise practice quiz modules',
      'Bookmark and question flag system for review prior to final submission',
      'Comprehensive performance breakdown (Accuracy, Speed, Weak Areas)',
      'Offline test pack downloads for practice without active internet'
    ],
    architecture: {
      frontend: 'Native Java Android with custom countdown timers and question pager',
      backend: 'MySQL backend with RESTful API endpoints for question sync',
      database: 'MySQL on server + SQLite on device for offline test caching',
      realtime: 'On-device timer interrupts and local sync'
    },
    mockScreens: {
      title: 'Key2Exam Mock Simulator',
      subtitle: 'All-India Mock Test #08',
      accent: 'from-teal-600 to-cyan-500',
      items: [
        { title: 'Question 42 of 100', desc: 'Mathematics: Calculus & Derivatives • 45m left', icon: 'HelpCircle', status: 'Answered' },
        { title: 'Current Score Estimate', desc: 'Predicted Percentile: 96.4% • Accuracy: 88%', icon: 'Target', status: 'High' },
        { title: 'Formula Sheet Quick Reference', desc: 'Saved 12 bookmarks for quick revision', icon: 'Bookmark' },
        { title: 'Instant Solution Review', desc: 'Step-by-step derivation available after submission', icon: 'CheckCircle' }
      ]
    }
  }
];
