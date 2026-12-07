export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  currentStatus?: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date?: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  cardTechnologies: string[];
  techGroups?: {
    label: string;
    items: string[];
  }[];
  architectureNodes: {
    label: string;
    detail: string;
  }[];
  githubUrl?: string;
  liveDemoUrl?: string;
  screenshotUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  period?: string;
  subtitle?: string;
  description: string;
  credential?: string;
  certificateUrl?: string;
  certificateTitle?: string;
}

export interface ProfileLink {
  id: 'github' | 'linkedin' | 'leetcode';
  platform: string;
  handle: string;
  url: string;
  description: string;
}

export const PERSONAL_INFO = {
  fullName: 'Pratiksha Bapu Hekare',
  displayName: 'Pratiksha Hekare',
  title: 'Computer Engineering Student',
  headline: 'Engineering Practical Software From Clear Foundations.',
  shortIntro:
    'I am a Computer Engineering student who enjoys learning new technologies and building projects. I like exploring different areas of software development, improving my problem-solving skills, and learning through practical experience. I am always eager to take on new challenges, work with others, and grow as a developer.',
  location: 'Mumbai, Maharashtra',
  email: 'pratikshahekare2006@gmail.com',
  currentYear: 'Third Year B.Tech',
  graduationYear: '2028',
  cgpa: '9.05',
  collegeShort: 'SPIT, Mumbai',
  // Replace this local path when updating your photo in /public/assets/
  profilePhoto: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_6.07.57_PM_4bfd8f78.jpeg',
} as const;

export const ABOUT_DETAILS = {
  paragraphs: [
    'I am currently a Third Year Computer Engineering undergraduate at Bharatiya Vidya Bhavan’s Sardar Patel Institute of Technology (SPIT), Mumbai, building on a strong foundation from my Diploma in Computer Engineering.',
    'My work focuses on full-stack web engineering and practical, user-centered problem solving—ranging from AI-assisted multilingual writing workflows to offline-capable emergency response interfaces built with React, TypeScript, Node.js, and relational databases.',
    'I learn best by shipping real systems, writing clean maintainable code, and strengthening core fundamentals in Data Structures, Algorithms, Operating Systems, Computer Networks, and DBMS. I am looking forward to software engineering internships and collaborative engineering teams where I can contribute meaningfully and keep growing.',
  ],
  focusAreas: [
    {
      label: 'Engineering Approach',
      detail: 'Start with clear problem scoping, reliable data modeling, and accessible interfaces that work cleanly across devices.',
    },
    {
      label: 'Learning Mindset',
      detail: 'Bridge classroom CS fundamentals with hands-on projects—testing ideas quickly and refining them through feedback.',
    },
    {
      label: 'Career Objective',
      detail: 'Contribute to thoughtful software engineering teams as an intern or developer while expanding depth across backend and frontend systems.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'spit',
    institution: "Bharatiya Vidya Bhavan's Sardar Patel Institute of Technology",
    location: 'Andheri West, Mumbai',
    degree: 'Bachelor of Technology (B.Tech) in Computer Engineering',
    period: '2025 – 2028',
    currentStatus: 'Third Year · Class of 2028',
    scoreLabel: 'CGPA',
    scoreValue: '9.05 / 10',
  },
  {
    id: 'gp-dhule',
    institution: 'Government Polytechnic, Dhule',
    location: 'Dhule, Maharashtra',
    degree: 'Diploma in Computer Engineering',
    period: '2022 – 2025',
    scoreLabel: 'Percentage',
    scoreValue: '92.63%',
  },
  {
    id: 'kamalabai-highschool',
    institution: 'Kamalabai Girls Highschool, Dhule',
    location: 'Dhule, Maharashtra',
    degree: 'Secondary School Certificate (SSC)',
    period: '2012 – 2022',
    scoreLabel: 'Percentage',
    scoreValue: '95.20%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core languages used for object-oriented programming, problem solving, and relational querying.',
    items: ['Java', 'SQL'],
  },
  {
    id: 'frontend',
    category: 'Frontend Technologies',
    description: 'Building responsive, accessible interfaces and component-driven single-page applications.',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    category: 'Backend Technologies',
    description: 'Server-side JavaScript runtime for APIs and application logic.',
    items: ['Node.js'],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Relational schema design, normalization, and structured data querying.',
    items: ['MySQL'],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    description: 'Daily version control, collaboration, and local development environment.',
    items: ['Git', 'GitHub', 'VS Code', 'Windows'],
  },
  {
    id: 'core-cs',
    category: 'Core Computer Science',
    description: 'Academic foundations supporting reliable software design and algorithmic thinking.',
    items: [
      'Data Structures & Algorithms (DSA)',
      'Computer Networks',
      'Operating Systems (OS)',
      'Database Management Systems (DBMS)',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'storybuddy-ai',
    title: 'StoryBuddy AI',
    subtitle: 'AI-Powered Multilingual Creative Writing Assistant',
    date: 'Jan 2025',
    category: 'AI Web Application',
    summary:
      'A guided creative writing platform combining step-by-step writing wizards, Google Gemini AI contextual suggestions, multilingual composition, and browser-native voice dictation.',
    highlights: [
      'Built an AI-powered creative writing platform with step-by-step writing wizards, using Google Gemini AI for contextual story and essay suggestions.',
      'Added multilingual support (English, Hindi, Marathi) and a voice-to-text dictation feature via the Web Speech API.',
      'Designed a responsive, animated UI with React, TypeScript, Tailwind CSS, Shadcn UI, and Framer Motion.',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Gemini AI',
      'Tailwind CSS',
      'Vite',
      'Web Speech API',
      'Shadcn UI',
      'Framer Motion',
    ],
    cardTechnologies: ['React.js', 'TypeScript', 'Gemini AI', 'Web Speech'],
    architectureNodes: [
      { label: 'Input Layer', detail: 'Web Speech API Voice Dictation & Step-by-Step Wizards' },
      { label: 'Language Scope', detail: 'English · हिन्दी (Hindi) · मराठी (Marathi)' },
      { label: 'AI Engine', detail: 'Google Gemini AI Contextual Story & Essay Guidance' },
    ],
    // Add direct repository or live demo URLs here when published
    githubUrl: 'https://github.com/pratikshahekare1312',
  },
  {
    id: 'warimitra-warios',
    title: 'WariMitra × WariOS',
    subtitle: 'Real-Time Pilgrimage Safety & Emergency Response Platform',
    date: 'Jun 2025',
    category: 'Full-Stack PWA & Safety Systems',
    summary:
      'A two-sided real-time safety platform connecting pilgrims and authorities for SOS alerts, incident reporting, live maps, and offline-first auto-syncing.',
    highlights: [
      'Built a two-sided real-time safety platform connecting pilgrims and authorities for incident reporting, SOS alerts, and crowd management.',
      'Developed an authority control dashboard with live maps and an offline-first, auto-syncing incident queue powered by Supabase.',
      'Implemented voice-based incident reporting with AI-assisted extraction and multilingual accessibility support.',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Leaflet',
      'PWA',
      'Gemini AI',
      'Web Speech API',
    ],
    cardTechnologies: ['React.js', 'TypeScript', 'Supabase', 'Leaflet'],
    architectureNodes: [
      { label: 'Pilgrim Client (PWA)', detail: 'Voice-Based SOS Reporting & Offline Auto-Sync Queue' },
      { label: 'Data & Sync Layer', detail: 'Supabase Real-Time & PostgreSQL + AI Extraction' },
      { label: 'Authority Console', detail: 'Live Leaflet Map Monitoring & Crowd Incident Dispatch' },
    ],
    // Add direct repository or live demo URLs here when published
    githubUrl: 'https://github.com/pratikshahekare1312',
  },
  {
    id: 'tripsorted',
    title: 'TripSorted',
    subtitle: 'AI-Powered Group Travel Planning & Management Platform',
    category: 'Full-Stack AI Travel Platform',
    summary:
      'An intelligent travel companion that simplifies group trip planning through personalized AI-generated itineraries, destination discovery, expense splitting, and contextual travel recommendations.',
    highlights: [
      'AI-Powered Trip Planning: Generates personalized day-wise travel itineraries based on destination, budget, travel companions, interests, and travel preferences using Gemini AI.',
      'Smart Destination Discovery: Recommends destinations based on travel preferences, hobbies, budget, and travel vibe.',
      'Real-World Places Discovery: Integrates OpenStreetMap Overpass API to retrieve points of interest, including cafes, viewpoints, temples, trails, and heritage locations.',
      'Group Expense Management: Implements Splitwise-style expense tracking, balance calculation, and optimized settle-up suggestions.',
      'Contextual Travel Nudges: Provides personalized recommendations based on travel interests and selected locations.',
      'Collaborative Trip Tools: Includes group decision polls, packing checklists, saved places, past itineraries, and trip recaps.',
      'Exportable Itineraries: Allows users to download their generated travel plans as PDF documents.',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Google Gemini API',
      'OpenStreetMap',
      'Overpass API',
      'Vite',
      'jsPDF',
      'Lucide React',
      'Motion',
    ],
    cardTechnologies: ['React.js', 'Node.js', 'Gemini API', 'OpenStreetMap'],
    techGroups: [
      { label: 'Frontend', items: ['React.js', 'TypeScript', 'Tailwind CSS'] },
      { label: 'Backend', items: ['Node.js', 'Express.js'] },
      { label: 'AI Integration', items: ['Google Gemini API'] },
      {
        label: 'Location & Data',
        items: ['OpenStreetMap', 'Overpass API', 'JSON-based data storage'],
      },
      {
        label: 'Libraries & Tools',
        items: ['Vite', 'jsPDF', 'Lucide React', 'Motion'],
      },
    ],
    architectureNodes: [
      {
        label: 'AI & Discovery',
        detail: 'Google Gemini API Itineraries + OpenStreetMap Overpass API POIs',
      },
      {
        label: 'Group Coordination',
        detail: 'Splitwise-Style Expense Balances, Polls & Packing Checklists',
      },
      {
        label: 'Backend & Export',
        detail: 'Node.js & Express.js API + jsPDF Exportable Travel Plans',
      },
    ],
    // Add direct repository or live demo URLs here when published
    githubUrl: 'https://github.com/pratikshahekare1312',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'oculus-spit',
    role: 'Head of Public Relations',
    organization: 'Oculus — SPIT',
    type: 'Position of Responsibility',
    subtitle: 'Annual Tech & Cultural Fest, Sardar Patel Institute of Technology',
    description:
      'Led public relations and outreach for the Oculus tech fest, managing media coverage, promotional content, and cross-team communication across organizing committees.',
  },
  {
    id: 'agastya-school-challenge',
    role: 'Volunteer & Student Mentor',
    organization: 'The Schools Challenge Mumbai',
    type: 'Certification & Outreach',
    period: '2025 – 2026',
    subtitle: 'Organised by Agastya International Foundation and J.P. Morgan',
    credential: 'Certificate of Participation — Agastya International Foundation',
    certificateUrl: '/assets/aistudio/image_d3334a98.png',
    certificateTitle: 'Certificate of Participation — The Schools Challenge Mumbai (2025–2026)',
    description:
      'Mentored school students through hands-on STEM and innovation activities as part of a city-wide outreach initiative, guiding teams through practical problem solving.',
  },
];

export const CODING_PROFILES: ProfileLink[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@pratikshahekare1312',
    url: 'https://github.com/pratikshahekare1312',
    description: 'Source code, web application repositories, and ongoing coursework experiments.',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: '@pratiksha_13_12',
    url: 'https://leetcode.com/u/pratiksha_13_12/',
    description: 'Data structures, algorithms, and daily coding problem-solving practice.',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'pratiksha-hekare-7b9475377',
    url: 'https://www.linkedin.com/in/pratiksha-hekare-7b9475377',
    description: 'Academic background, campus leadership, and professional networking.',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;
