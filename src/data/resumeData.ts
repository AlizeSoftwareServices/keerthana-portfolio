export interface Education {
  degree: string;
  institution: string;
  universityOrBoard: string;
  year: string;
  score: string;
  type: 'higher_education' | 'schooling';
  highlights: string[];
}

export interface Metric {
  label: string;
  value: string;
  suffix?: string;
  description: string;
}

export interface ResumeData {
  name: string;
  title: string;
  subtitle: string;
  roles: string[];
  email: string;
  phone: string;
  formattedPhone: string;
  location: string;
  address: string;
  bio: string;
  experienceYears: number;
  status: {
    available: boolean;
    text: string;
  };
  metrics: Metric[];
  coreCompetencies: string[];
  education: Education[];
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    phone: string;
    whatsapp: string;
  };
}

export const RESUME_DATA: ResumeData = {
  name: "K. S. Keerthana",
  title: "Full Stack Mobile Application Developer",
  subtitle: "Specializing in High-Performance Android, Cross-Platform React Native, Real-Time Audio/Video & Scalable Cloud Backends",
  roles: [
    "Lead Mobile Engineer",
    "React Native & Android Architect",
    "Real-Time Video & Chat Engineer",
    "Full Stack Node.js Developer",
    "UI/UX Design Craftsman"
  ],
  email: "keerthanasrivatsa@gmail.com",
  phone: "+918526838993",
  formattedPhone: "+91 85268 38993",
  location: "Tiruvarur, Tamil Nadu, India",
  address: "9/6, Perumal Kovil Mela Veedhi, Madappuram, Tiruvarur, Tamil Nadu",
  bio: "Full Stack Mobile Application Developer with 5+ years of production experience engineering native Android and cross-platform React Native systems. Master of real-time communication architectures including Socket.IO websockets and Agora SDK low-latency voice/video calling. Proven track record across 9+ commercial applications spanning real-time messaging, e-commerce, telehealth, and enterprise operations.",
  experienceYears: 5,
  status: {
    available: true,
    text: "Open to High-Impact Senior Roles & Architectural Consulting"
  },
  metrics: [
    {
      label: "Years Experience",
      value: "5",
      suffix: "+",
      description: "Delivering production-grade native & cross-platform applications"
    },
    {
      label: "Production Systems",
      value: "9",
      suffix: "+",
      description: "Commercial apps shipped across Android, React Native & Web"
    },
    {
      label: "Academic Excellence",
      value: "8.53",
      suffix: " CGPA",
      description: "Master of Computer Applications (Anna University, St. Joseph's)"
    },
    {
      label: "Real-Time Latency",
      value: "<120",
      suffix: "ms",
      description: "Optimized Agora SDK & Socket.IO audio/video/chat pipelines"
    }
  ],
  coreCompetencies: [
    "Android Native Application Development (Java / Kotlin)",
    "React Native Cross-Platform Architecture (CLI & Expo)",
    "Backend API Engineering (Node.js, Express.js, REST)",
    "Real-Time Communications (Socket.IO, Agora SDK Video/Voice)",
    "Firebase Cloud Architecture (Auth, Firestore, FCM Push, Storage)",
    "High-Performance Database Design (MongoDB, MySQL, SQLite, Room)",
    "Application Performance Profiling & 60fps Optimization",
    "End-to-End SDLC & Agile Product Delivery"
  ],
  education: [
    {
      degree: "MCA (Master of Computer Applications)",
      institution: "St. Joseph's College of Engineering, Chennai",
      universityOrBoard: "Anna University",
      year: "2016",
      score: "8.53 CGPA",
      type: "higher_education",
      highlights: [
        "Specialized in Advanced Mobile Architecture, Algorithms & Distributed Systems",
        "Graduated with Distinction (8.53 CGPA)",
        "Led multiple technical symposiums and mobile development projects"
      ]
    },
    {
      degree: "BCA (Bachelor of Computer Applications)",
      institution: "Swami Dayananda College of Arts & Science, Manjakkudi",
      universityOrBoard: "Bharathidasan University",
      year: "2014",
      score: "8.06 CGPA",
      type: "higher_education",
      highlights: [
        "Core focus on Object-Oriented Programming, Database Management, and Software Engineering",
        "Achieved First Class with Distinction (8.06 CGPA)"
      ]
    },
    {
      degree: "HSC (Higher Secondary Certificate - 12th Grade)",
      institution: "Sri G.R.M. Girls' Hr. Sec. School, Tiruvarur",
      universityOrBoard: "Tamil Nadu State Board",
      year: "2011",
      score: "87%",
      type: "schooling",
      highlights: [
        "Top academic standing in Mathematics and Computer Science"
      ]
    },
    {
      degree: "SSLC (Secondary School Leaving Certificate - 10th Grade)",
      institution: "Sri G.R.M. Girls' Hr. Sec. School, Tiruvarur",
      universityOrBoard: "Tamil Nadu State Board",
      year: "2009",
      score: "87%",
      type: "schooling",
      highlights: [
        "Distinction in Science and Mathematics"
      ]
    }
  ],
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://www.linkedin.com/in/keerthana-siriyalu-649ab6b5",
    email: "mailto:keerthanasrivatsa@gmail.com",
    phone: "tel:+918526838993",
    whatsapp: "https://wa.me/918526838993?text=Hi%20Keerthana,%20I%20reviewed%20your%20portfolio%20and%20would%20love%20to%20connect!"
  }
};
