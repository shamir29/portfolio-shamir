export interface ChapterMeta {
  id: string;
  index: string;
  navLabel: string;
  chapterTitle: string;
}

export type SkillCategory =
  | 'All'
  | 'Backend & APIs'
  | 'Frontend & UI'
  | 'AI & Security'
  | 'Databases'
  | 'Tools & Cloud'
  | 'CS Foundations';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  role: string;
  featured?: boolean;
}

export interface ArchitectureLayer {
  layer: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  timeframe?: string;
  category: string;
  summary: string;
  /** Replace this path with your own live screenshot whenever ready. */
  image: string;
  imageAlt: string;
  isPlaceholderVisual: boolean;
  techStack: string[];
  problemStatement: string;
  keyFeatures: string[];
  architecture: ArchitectureLayer[];
  /** Leave undefined if not yet published; never fabricate links. */
  githubRepoUrl?: string;
  liveDemoUrl?: string;
  githubProfileFallback: string;
}

export interface ExperimentItem {
  id: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  focus: string;
  approach: string;
  technologies: string[];
}

export interface MilestoneItem {
  id: string;
  period: string;
  category: 'Education' | 'Internship' | 'Certification' | 'Coding Progress';
  title: string;
  organization: string;
  detail: string;
  metric?: string;
  link?: {
    label: string;
    url: string;
  };
}

export interface AspirationItem {
  index: string;
  title: string;
  description: string;
  technologies: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Mohamed Shamir',
  legalName: 'Mohamed Shamir S',
  title: 'AI Full Stack Developer',
  concept: 'THE INFINITE JOURNEY',
  location: 'Coimbatore, India',
  heroStatementLine1: "I don't just write code.",
  heroStatementLine2: 'I build experiences that move ideas forward.',
  supportingText:
    'Exploring the intersection of software engineering, artificial intelligence and real-world innovation.',
  portraitPath: '/src/assets/images/hero_burgundy_standing_portrait_1796835357392.jpg',
  resumePdfPath: '/assets/aistudio/MOHAMED_SHAMIR_RESUME_445345b1.pdf',
  resumeFileName: 'Mohamed_Shamir_Resume.pdf',
  email: 'mohamedshamir45@gmail.com',
  phone: '+91 89460 11657',
  phoneRaw: '8946011657',
  links: {
    github: 'https://github.com/shamir29',
    linkedin: 'https://www.linkedin.com/in/mohamed-shamir-a2725b2a5',
    leetcode: 'https://leetcode.com/u/shamir0829/',
    skillrack:
      'https://www.skillrack.com/faces/resume.xhtml?id=551338&key=464000ee0026ddcb3b74ef37e463630f20c041d3',
  },
  codingStats: {
    totalSolved: '510+',
    leetcodeSolved: '150+',
    skillrackSolved: '368+',
    fullStackApps: '3+',
  },
  closingStatement:
    'Every system begins as a quiet question—and becomes meaningful only when engineered with clarity, restraint, and purpose.',
} as const;

export const CHAPTERS: ChapterMeta[] = [
  { id: 'chapter-00', index: '00', navLabel: 'Home', chapterTitle: 'Introduction' },
  { id: 'chapter-01', index: '01', navLabel: 'Journey', chapterTitle: 'My Journey' },
  { id: 'chapter-02', index: '02', navLabel: 'Engineering', chapterTitle: 'Engineering' },
  { id: 'chapter-03', index: '03', navLabel: 'Projects', chapterTitle: 'Selected Productions' },
  { id: 'chapter-04', index: '04', navLabel: 'Experiments', chapterTitle: 'Experiments' },
  { id: 'chapter-05', index: '05', navLabel: 'About', chapterTitle: 'Milestones' },
  { id: 'chapter-06', index: '06', navLabel: 'Next', chapterTitle: "What's Next" },
  { id: 'chapter-07', index: '07', navLabel: 'Contact', chapterTitle: 'Contact' },
];

export const TOP_NAV_CHAPTER_IDS = [
  'chapter-00',
  'chapter-01',
  'chapter-02',
  'chapter-03',
  'chapter-04',
  'chapter-05',
  'chapter-07',
];

export const JOURNEY_CONTENT = {
  lead:
    'From diploma engineering foundations to building AI-assisted full-stack architectures at Sri Eshwar College of Engineering, my path has always followed one principle: software should solve tangible human problems with structural clarity.',
  pillars: [
    {
      index: '01',
      title: 'Engineering Philosophy',
      body: 'I approach every build from the architecture inward—pairing dependable backend APIs, relational data integrity, and secure role-based workflows with interfaces that respect the user’s focus.',
    },
    {
      index: '02',
      title: 'Practical Industry Grounding',
      body: 'Across hands-on internships in MERN stack development at Aptitude Guru Hem (2025) and modern frontend engineering at IT To All (2024), I translated classroom theory into production CRUD workflows, REST APIs, and responsive client experiences.',
    },
    {
      index: '03',
      title: 'AI & Real-World Focus',
      body: 'My current work centers on bringing Gemini AI and deterministic analysis tools into practical engineering workflows—from automated pull request security reviews to intelligent student internship platforms.',
    },
    {
      index: '04',
      title: 'Career Direction',
      body: 'Seeking high-ownership full-stack and AI engineering environments where clean system design, Java/Spring Boot or TypeScript/Next.js depth, and thoughtful user experiences intersect.',
    },
  ],
  internships: [
    {
      period: '2025',
      role: 'MERN Stack Development Intern',
      company: 'Aptitude Guru Hem',
      highlights: [
        'Completed practical full-stack web application training with MongoDB, Express.js, React.js, and Node.js.',
        'Developed RESTful APIs, CRUD workflows, and seamless frontend-to-backend data integration.',
        'Strengthened Git version control, Postman API verification, schema design, and responsive UI delivery.',
      ],
    },
    {
      period: '2024',
      role: 'Frontend Development Intern',
      company: 'IT To All',
      highlights: [
        'Built interactive web pages and responsive UI components using modern JavaScript, HTML, and CSS.',
        'Sharpened debugging discipline, component structure, and frontend problem-solving across practical assignments.',
      ],
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Backend & APIs',
  'Frontend & UI',
  'AI & Security',
  'Databases',
  'Tools & Cloud',
  'CS Foundations',
];

export const SKILLS: SkillItem[] = [
  // Backend & Languages
  {
    name: 'Java',
    category: 'Backend & APIs',
    role: 'Primary backend language for enterprise workflows, Spring Boot services, and algorithmic problem solving.',
    featured: true,
  },
  {
    name: 'Spring Boot',
    category: 'Backend & APIs',
    role: 'Production REST APIs, JWT role-based authentication, WebSocket messaging, and layered service architecture.',
    featured: true,
  },
  {
    name: 'Python',
    category: 'Backend & APIs',
    role: 'AI scripting, rapid backend prototyping, and automation tooling.',
    featured: true,
  },
  {
    name: 'Node.js & Express.js',
    category: 'Backend & APIs',
    role: 'RESTful backend services, booking workflows, and MERN stack API orchestration.',
  },
  {
    name: 'C++',
    category: 'Backend & APIs',
    role: 'Core data structures, algorithmic complexity analysis, and foundational programming.',
  },

  // Frontend & UI
  {
    name: 'React',
    category: 'Frontend & UI',
    role: 'Modular component architectures, interactive booking flows, and responsive state-driven web apps.',
    featured: true,
  },
  {
    name: 'Next.js',
    category: 'Frontend & UI',
    role: 'Structured full-stack React applications with clean routing and SEO-ready rendering.',
    featured: true,
  },
  {
    name: 'TypeScript',
    category: 'Frontend & UI',
    role: 'Strict end-to-end type safety across UI components, API contracts, and domain models.',
    featured: true,
  },
  {
    name: 'JavaScript & Tailwind CSS',
    category: 'Frontend & UI',
    role: 'Interactive DOM logic, modern ES workflows, and precision editorial styling.',
  },

  // AI & Security
  {
    name: 'AI APIs (Gemini)',
    category: 'AI & Security',
    role: 'Automated resume analysis, intelligent pull-request review reasoning, and context-aware assistants.',
    featured: true,
  },
  {
    name: 'Semgrep & JWT Security',
    category: 'AI & Security',
    role: 'Static code security scanning paired with stateless JWT role-based access control.',
  },

  // Databases
  {
    name: 'MySQL',
    category: 'Databases',
    role: 'Normalized relational schemas for ERP systems, internship pipelines, and transactional records.',
    featured: true,
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    role: 'Relational data modeling, indexed query design, and reliable backend persistence.',
    featured: true,
  },
  {
    name: 'MongoDB',
    category: 'Databases',
    role: 'Document-oriented schemas for route schedules, reservations, and MERN applications.',
  },

  // Tools & Cloud
  {
    name: 'Git & GitHub',
    category: 'Tools & Cloud',
    role: 'Branching workflows, pull request reviews, and collaborative repository management.',
    featured: true,
  },
  {
    name: 'Docker',
    category: 'Tools & Cloud',
    role: 'Reproducible local development environments and containerized service delivery.',
    featured: true,
  },
  {
    name: 'AWS, Vercel & Postman',
    category: 'Tools & Cloud',
    role: 'Cloud deployment workflows, API testing collections, and MongoDB Compass inspection.',
  },

  // CS Foundations
  {
    name: 'DSA & OOPS',
    category: 'CS Foundations',
    role: '510+ solved problems across LeetCode (150+) and SkillRack (368+) with clean object-oriented design.',
  },
  {
    name: 'DBMS, OS, CN & System Design',
    category: 'CS Foundations',
    role: 'Strong grounding in database internals, networking protocols, concurrency, and scalable architecture.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'eduverse-ai',
    index: '01',
    title: 'Eduverse AI',
    subtitle: 'AI-Powered Student Internship & Educational Platform',
    timeframe: 'July 2026',
    category: 'AI Platform · Full Stack',
    summary:
      'An AI-powered student internship management and educational platform that streamlines internship applications, AI-based resume analysis, recruiter collaboration, and progress tracking through secure role-based access.',
    image: '/src/assets/images/eduverse_colorful_ui_1796834293525.jpg',
    imageAlt: 'Eduverse AI colorful web dashboard showing AI resume match score, active internship applications, and Gemini AI feedback',
    isPlaceholderVisual: false,
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Java',
      'Spring Boot',
      'MySQL',
      'JWT Auth',
      'Gemini API',
    ],
    problemStatement:
      'Students, academic coordinators, and recruiters often juggle disconnected spreadsheets, unstructured resume reviews, and manual status updates during internship cycles—slowing placement feedback and visibility.',
    keyFeatures: [
      'AI-based resume evaluation powered by Gemini API to surface skill alignment and actionable improvements.',
      'Role-based access control via Spring Boot & JWT separating student, recruiter, and coordinator workflows.',
      'End-to-end internship application lifecycle with structured progress tracking and recruiter collaboration.',
      'Normalized MySQL schema ensuring consistent relational integrity across applications, profiles, and milestones.',
    ],
    architecture: [
      {
        layer: 'Client Layer',
        detail: 'Next.js, React, TypeScript & Tailwind CSS delivering role-specific workspaces and responsive dashboards.',
      },
      {
        layer: 'Service & Security Layer',
        detail: 'Java Spring Boot REST API secured with stateless JWT authentication and granular role guards.',
      },
      {
        layer: 'Intelligence Layer',
        detail: 'Gemini API integration analyzing structured resume text against internship role criteria.',
      },
      {
        layer: 'Persistence Layer',
        detail: 'MySQL relational database storing user roles, internship listings, evaluations, and tracking logs.',
      },
    ],
    githubProfileFallback: PORTFOLIO_PROFILE.links.github,
  },
  {
    id: 'securepr',
    index: '02',
    title: 'SecurePR',
    subtitle: 'AI GitHub Pull Request Security Reviewer',
    category: 'Security Engineering · AI',
    summary:
      'An automated GitHub pull request security reviewer combining deterministic Semgrep static analysis with Gemini AI contextual reasoning inside a Java Spring Boot pipeline.',
    image: '/src/assets/images/securepr_colorful_ui_1796834293037.jpg',
    imageAlt: 'SecurePR colorful code review interface displaying pull request diffs, vulnerability alerts, Semgrep rules, and AI remediation patches',
    isPlaceholderVisual: false,
    techStack: ['Java', 'Spring Boot', 'Semgrep', 'Gemini AI'],
    problemStatement:
      'Manual security code reviews struggle to keep pace with rapid pull request velocity, while standalone static analyzers often emit noisy findings lacking actionable developer context.',
    keyFeatures: [
      'Pull request diff inspection orchestrating Semgrep static analysis rules directly on changed code paths.',
      'Gemini AI triage layer translating raw security alerts into clear risk explanations and remediation guidance.',
      'Spring Boot service architecture structuring webhook ingestion, analysis execution, and review summaries.',
      'Developer-focused output designed to surface high-signal security issues before merge.',
    ],
    architecture: [
      {
        layer: 'Event Ingestion',
        detail: 'Spring Boot endpoints receiving pull request metadata and changed file diffs from GitHub workflows.',
      },
      {
        layer: 'Deterministic Scanner',
        detail: 'Semgrep rule engine scanning code changes for injection vectors, insecure patterns, and exposed secrets.',
      },
      {
        layer: 'AI Reasoning Engine',
        detail: 'Gemini AI synthesizing scanner findings with surrounding code context to suggest concrete patches.',
      },
      {
        layer: 'Review Delivery',
        detail: 'Structured security findings formatted back onto the pull request for clear engineering triage.',
      },
    ],
    githubProfileFallback: PORTFOLIO_PROFILE.links.github,
  },
  {
    id: 'movie-ticket-booking',
    index: '03',
    title: 'Movie Ticket Booking Platform',
    subtitle: 'Full-Stack Cinema Discovery & Seat Reservation System',
    category: 'Full Stack · Transactional UX',
    summary:
      'An advanced movie booking experience featuring title discovery, showtime browsing, interactive auditorium seat selection, reservation workflows, and full backend integration.',
    image: '/src/assets/images/movie_booking_colorful_ui_1796834293768.jpg',
    imageAlt: 'Movie Ticket Booking Platform colorful cinema UI showcasing movie posters, interactive seat selection map, and order summary',
    isPlaceholderVisual: false,
    techStack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'MySQL'],
    problemStatement:
      'Booking cinema tickets requires synchronized seat availability, low-friction showtime filtering, and reliable reservation confirmation so two users never collide on the same seat.',
    keyFeatures: [
      'Movie catalog discovery with showtime schedules, theater screens, and clear ticket breakdowns.',
      'Interactive auditorium seat-selection grid distinguishing available, selected, and reserved seats in real time.',
      'Multi-step booking workflow carrying seat holds cleanly through confirmation and booking history.',
      'Backend API integration enforcing transactional seat consistency and structured booking records.',
    ],
    architecture: [
      {
        layer: 'Interactive Client',
        detail: 'Responsive React seat-map interface with instant selection state and accessible keyboard controls.',
      },
      {
        layer: 'Booking API Layer',
        detail: 'RESTful backend services coordinating movie catalogs, screen layouts, showtimes, and booking validation.',
      },
      {
        layer: 'Consistency & State',
        detail: 'Transactional seat reservation checks preventing double-booking across concurrent checkout flows.',
      },
      {
        layer: 'Relational Storage',
        detail: 'Structured database tables modeling theaters, screens, seats, shows, and confirmed tickets.',
      },
    ],
    githubProfileFallback: PORTFOLIO_PROFILE.links.github,
  },
  {
    id: 'enterprise-erp',
    index: '04',
    title: 'Enterprise ERP Platform',
    subtitle: 'Institutional Academic Workflow Management System',
    category: 'Enterprise Systems · Full Stack',
    summary:
      'A centralized academic workflow platform unifying student attendance tracking, examination marks, fee records, and course information on a React, Java Spring Boot, and MySQL foundation.',
    image: '/src/assets/images/enterprise_erp_colorful_ui_1796834294885.jpg',
    imageAlt: 'Enterprise ERP Platform colorful academic dashboard showing tuition metrics, attendance rings, exam scores, and weekly course schedules',
    isPlaceholderVisual: false,
    techStack: ['React', 'Java', 'Spring Boot', 'MySQL'],
    problemStatement:
      'Academic institutions routinely split attendance sheets, exam grades, tuition statements, and course catalogs across fragmented portals—creating administrative friction for both students and faculty.',
    keyFeatures: [
      'Unified student and academic dashboards consolidating attendance percentages, mark ledgers, and course enrollment.',
      'Fee information module presenting transparent payment histories and structured balance summaries.',
      'Spring Boot REST APIs providing clean separation between academic business rules and client views.',
      'Relational MySQL database architecture supporting structured institutional queries and reporting.',
    ],
    architecture: [
      {
        layer: 'Presentation Layer',
        detail: 'React interface structured around tabular academic views for schedules, attendance, marks, and fees.',
      },
      {
        layer: 'Application Layer',
        detail: 'Java Spring Boot controllers and domain services handling institutional records and role workflows.',
      },
      {
        layer: 'Data Layer',
        detail: 'MySQL normalized schema connecting students, courses, attendance entries, exam results, and fee ledgers.',
      },
    ],
    githubProfileFallback: PORTFOLIO_PROFILE.links.github,
  },
  {
    id: 'ship-booking-platform',
    index: '05',
    title: 'Ship Booking Platform',
    subtitle: 'Full-Stack Maritime Route & Ticket Reservation App',
    timeframe: 'December 2025',
    category: 'MERN Stack · Reservations',
    summary:
      'A full-stack ship booking platform built to replace manual ticket reservations by enabling travelers to search maritime routes, inspect vessel schedules, securely book tickets, and manage reservations.',
    image: '/src/assets/images/ship_booking_colorful_ui_1796834297953.jpg',
    imageAlt: 'Ship Booking Platform colorful maritime booking interface displaying interactive sea route map, vessel departures, and cabin reservations',
    isPlaceholderVisual: false,
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    problemStatement:
      'Manual maritime ticket reservation processes create scheduling bottlenecks, limited route transparency, and cumbersome booking modifications for passengers and operators.',
    keyFeatures: [
      'Route discovery and vessel departure timetable lookup across available coastal itineraries.',
      'Secure end-to-end ticket booking and reservation management in a responsive web interface.',
      'RESTful Node.js & Express backend handling schedule queries, bookings, and passenger records.',
      'Flexible MongoDB document collections modeling routes, vessel capacities, and confirmed reservations.',
    ],
    architecture: [
      {
        layer: 'Frontend Experience',
        detail: 'React.js single-page application for route filtering, schedule comparison, and reservation management.',
      },
      {
        layer: 'API & Business Logic',
        detail: 'Node.js and Express.js REST endpoints managing route search, ticket creation, and cancellations.',
      },
      {
        layer: 'Document Persistence',
        detail: 'MongoDB collections indexing vessel timetables, route legs, and customer booking states.',
      },
    ],
    githubProfileFallback: PORTFOLIO_PROFILE.links.github,
  },
  {
    id: 'realtime-chat-platform',
    index: '06',
    title: 'Real-Time Chat Platform',
    subtitle: 'WebSocket Messaging, File Sharing & Group Chat System',
    timeframe: 'September 2025',
    category: 'Real-Time Systems · Spring Boot',
    summary:
      'A real-time messaging application engineered with Spring Boot, JWT authentication, and WebSockets supporting instant direct messaging, group chat rooms, and file sharing.',
    image: '/src/assets/images/realtime_chat_colorful_ui_1796834297007.jpg',
    imageAlt: 'Real-Time Chat Platform colorful messaging workspace showing group channels, active members, chat threads, and shared files',
    isPlaceholderVisual: false,
    techStack: ['Java', 'Spring Boot', 'WebSockets', 'JWT Auth', 'HTML', 'CSS', 'JavaScript'],
    problemStatement:
      'Traditional HTTP polling introduces unnecessary latency and server overhead for conversational apps that require instant message delivery, shared rooms, and authenticated sessions.',
    keyFeatures: [
      'Low-latency bidirectional messaging powered by Spring Boot WebSocket channels.',
      'Stateless JWT authentication securing user sessions, socket handshakes, and message routes.',
      'Group chat room management alongside direct one-to-one conversation threads.',
      'Built-in file sharing allowing participants to exchange documents and media inside active chats.',
    ],
    architecture: [
      {
        layer: 'Web Client',
        detail: 'Lightweight JavaScript, HTML, and CSS client maintaining active socket subscriptions and live threads.',
      },
      {
        layer: 'Realtime Broker',
        detail: 'Spring Boot WebSocket message handling routing direct and group payloads instantaneously.',
      },
      {
        layer: 'Identity & Security',
        detail: 'JWT token validation enforcing authenticated access across REST endpoints and WebSocket sessions.',
      },
    ],
    githubProfileFallback: PORTFOLIO_PROFILE.links.github,
  },
];

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: 'exp-hybrid-sast-llm',
    index: '01',
    title: 'Hybrid Static Analysis + LLM Triage',
    domain: 'AI Security Engineering',
    summary:
      'Combining deterministic AST rule matching (Semgrep) with Gemini AI contextual prompts to reduce security false positives during pull request review.',
    focus: 'Deterministic precision paired with human-readable developer remediation.',
    approach:
      'Rather than feeding entire repositories blindly to an LLM, deterministic Semgrep scans isolate exact vulnerable hunks first, passing bounded context windows to Gemini AI for impact explanation and patch drafting.',
    technologies: ['Semgrep', 'Gemini AI', 'Java', 'Spring Boot'],
  },
  {
    id: 'exp-ai-resume-alignment',
    index: '02',
    title: 'Structured AI Resume Parsing & Role Fit',
    domain: 'Applied AI Workflows',
    summary:
      'Exploring structured JSON prompt contracts with Gemini API to evaluate student resumes consistently against internship skill matrices.',
    focus: 'Repeatable, schema-constrained outputs for educational workflows.',
    approach:
      'Designing constrained prompt rubrics inside Eduverse AI so resume feedback produces clear skill gaps and actionable edits rather than generic prose.',
    technologies: ['Gemini API', 'TypeScript', 'Next.js', 'Spring Boot'],
  },
  {
    id: 'exp-websocket-jwt-handshake',
    index: '03',
    title: 'Authenticated WebSocket Concurrency Patterns',
    domain: 'Real-Time Backend Systems',
    summary:
      'Securing persistent WebSocket messaging channels with JWT handshake verification and clean group-room fanout in Spring Boot.',
    focus: 'Session integrity across long-lived bidirectional connections.',
    approach:
      'Validating bearer tokens at upgrade and message-broker boundaries while keeping group broadcasts and file-transfer metadata decoupled.',
    technologies: ['Spring Boot', 'WebSockets', 'JWT', 'Java'],
  },
  {
    id: 'exp-transactional-seat-state',
    index: '04',
    title: 'Transactional Reservation & Seat-Hold Modeling',
    domain: 'System Design & Databases',
    summary:
      'Modeling atomic seat locks, schedule inventory, and conflict prevention across cinema and maritime ticket booking workflows.',
    focus: 'Data consistency under concurrent user reservations.',
    approach:
      'Comparing relational row-level constraints in MySQL/PostgreSQL against document reservation states in MongoDB to guarantee clean checkout guarantees.',
    technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'System Design'],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'ms-college',
    period: '2024 — 2028',
    category: 'Education',
    title: 'Bachelor of Engineering',
    organization: 'Sri Eshwar College of Engineering, Coimbatore',
    detail:
      'Advancing core software engineering, system design, full-stack application development, and applied AI systems.',
    metric: '7.45 CGPA',
  },
  {
    id: 'ms-mern-intern',
    period: '2025',
    category: 'Internship',
    title: 'MERN Stack Development Intern',
    organization: 'Aptitude Guru Hem',
    detail:
      'Built full-stack web applications with MongoDB, Express.js, React.js, and Node.js; engineered RESTful APIs, CRUD flows, database schemas, and Postman-verified integrations.',
  },
  {
    id: 'ms-oracle-cert',
    period: '2025',
    category: 'Certification',
    title: 'Java Oracle Badge',
    organization: 'Oracle',
    detail: 'Recognized proficiency in core Java language fundamentals and object-oriented engineering practices.',
  },
  {
    id: 'ms-hackerrank-cert',
    period: '2025',
    category: 'Certification',
    title: 'Java (Basic) & SQL (Basic) Certifications',
    organization: 'HackerRank',
    detail: 'Verified foundations in Java programming logic and relational SQL querying.',
  },
  {
    id: 'ms-coding-progress',
    period: 'Ongoing',
    category: 'Coding Progress',
    title: '510+ Algorithmic Problems Solved',
    organization: 'LeetCode (150+) & SkillRack (368+)',
    detail:
      'Consistent daily practice in Data Structures, Algorithms, OOPS, and problem decomposition across competitive and structured platforms.',
    metric: '510+ Solved',
    link: {
      label: 'View LeetCode Profile',
      url: PORTFOLIO_PROFILE.links.leetcode,
    },
  },
  {
    id: 'ms-frontend-intern',
    period: '2024',
    category: 'Internship',
    title: 'Frontend Development Intern',
    organization: 'IT To All',
    detail:
      'Hands-on training in modern JavaScript, responsive UI component construction, and practical frontend debugging.',
  },
  {
    id: 'ms-diploma',
    period: '2022 — 2025',
    category: 'Education',
    title: 'Engineering Diploma',
    organization: 'Natchimthu Polytechnic College',
    detail: 'Built strong applied engineering discipline and practical technical fundamentals.',
    metric: '76.7%',
  },
  {
    id: 'ms-schooling',
    period: '2021 — 2022',
    category: 'Education',
    title: 'Higher Secondary Schooling',
    organization: 'Arokiamatha Matriculation Higher Secondary School',
    detail: 'Completed foundational higher secondary education.',
    metric: '59%',
  },
];

export const ASPIRATIONS: AspirationItem[] = [
  {
    index: '01',
    title: 'Autonomous AI Developer Tooling',
    description:
      'Advancing beyond single-prompt integrations toward reliable, multi-step AI review pipelines that combine static analysis, repository context, and verifiable guardrails.',
    technologies: ['Gemini AI', 'Semgrep', 'Spring Boot', 'TypeScript'],
  },
  {
    index: '02',
    title: 'Cloud-Native & Containerized Systems',
    description:
      'Deepening production readiness through containerized microservice deployments, observability, automated CI/CD pipelines, and resilient AWS infrastructure.',
    technologies: ['Docker', 'AWS', 'PostgreSQL', 'System Design'],
  },
  {
    index: '03',
    title: 'High-Craft Full-Stack Products',
    description:
      'Joining ambitious engineering teams to ship software where architectural rigor on the backend meets calm, editorial clarity on the screen.',
    technologies: ['Java', 'Next.js', 'React', 'Distributed APIs'],
  },
];
