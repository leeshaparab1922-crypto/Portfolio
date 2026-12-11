export interface EducationItem {
  degree: string;
  institution: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  keyFeatures: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  label: string;
  meta?: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: 'Sanika Parab',
  heroKicker: "HELLO, I'M",
  heroHeading: 'SANIKA PARAB',
  heroHeadline: 'Aspiring AI Engineer & Full-Stack Developer',
  heroDescription:
    'Building intelligent applications, exploring Generative AI and turning ideas into impactful digital experiences.',
  professionalTitle:
    'Aspiring AI Engineer | Full-Stack Developer | Generative AI Enthusiast',
  location: 'Maharashtra, India',
  email: 'leeshaparab1922@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/parab-sanika',
  linkedinLabel: 'linkedin.com/in/parab-sanika',
  githubUrl: 'https://github.com/leeshaparab1922-crypto',
  githubLabel: 'github.com/leeshaparab1922-crypto',
  contactCta:
    "Have an idea or opportunity? Let's build something meaningful together.",
} as const;

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Computer Science Engineering (AI & ML) student based in Maharashtra, India, currently pursuing my B.E. degree at Finolex Academy of Management and Technology, Ratnagiri.',
  'I enjoy building intelligent applications, experimenting with Generative AI, developing agentic workflows, and creating full-stack software solutions that feel clean and purposeful.',
  'I am genuinely curious about how thoughtful engineering can solve real-world problems, and I am continuously learning new tools, architectures, and workflows as I look for opportunities to contribute and grow.',
];

export const EDUCATION: EducationItem[] = [
  {
    degree:
      'B.E. Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    institution:
      'Finolex Academy of Management and Technology (FAMT), Ratnagiri',
    detail: 'Currently Pursuing · Expected 2027',
  },
  {
    degree: '11th & 12th (Higher Secondary Education)',
    institution: 'N A D Topiwala Junior College, Malwan',
    detail: 'Percentage: 64.67%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: ['React', 'HTML', 'CSS', 'JavaScript', 'JSX'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: ['FastAPI', 'REST APIs'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    skills: [
      'Machine Learning',
      'Generative AI',
      'LLMs',
      'RAG',
      'Agentic AI',
      'LLM Orchestration',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    skills: ['Pandas', 'NumPy', 'Power BI', 'SQL', 'Data Visualization'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    skills: ['GitHub', 'VS Code', 'PostgreSQL', 'pgvector', 'Redis'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'uniadapt-ai',
    title: 'UniAdapt AI',
    category: 'Final-Year Project · AI-Powered Adaptive Learning Platform',
    description:
      'An intelligent adaptive learning platform designed to personalize the learning experience of engineering students based on their syllabus, academic performance, learning gaps and available study time.',
    keyFeatures: [
      'Personalized daily and weekly study plans.',
      'AI-powered syllabus processing and knowledge retrieval using RAG.',
      'AI-based quiz and assessment generation.',
      'Student, Teacher and Admin roles.',
      'Learning progress and performance tracking.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'RAG',
      'LLMs',
      'Celery',
    ],
    githubUrl: 'https://github.com/leeshaparab1922-crypto',
  },
  {
    id: 'spendwise',
    title: 'SpendWise',
    category: 'Full-Stack Development · Expense Management',
    description:
      'A web-based expense management application designed to help users track, organize and manage their expenses through an intuitive interface.',
    keyFeatures: [
      'Expense logging and clear category-based organization.',
      'Intuitive interface built for fast day-to-day financial tracking.',
      'Cloud persistence with Supabase and AI support via Gemini AI.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Gemini AI'],
    githubUrl: 'https://github.com/leeshaparab1922-crypto',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics Project',
    category: 'Data Analytics · EDA & Visualization',
    description:
      'Practical work in data analytics covering data cleaning, exploratory data analysis, data processing, and visualization using Python, Pandas, SQL, and Power BI. Structured so specific dataset details can be expanded as needed.',
    keyFeatures: [
      'Data cleaning and structured preprocessing using Python and Pandas.',
      'Exploratory data analysis and relational querying with SQL.',
      'Clear visual exploration and dashboard reporting in Power BI.',
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'Power BI'],
    githubUrl: 'https://github.com/leeshaparab1922-crypto',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'lenovo-leap',
    organization: 'Lenovo LEAP – NextGen Scholar',
    label: 'Domain: Generative AI & Agentic Systems Engineering',
    description:
      'Participated in the Lenovo LEAP learning program focused on Generative AI and Agentic Systems Engineering, gaining exposure to modern AI technologies, LLM-based applications and agentic AI concepts.',
  },
  {
    id: 'agratas-edutech',
    organization: 'Agratas Edutech',
    label: 'Role: AI/ML Intern',
    meta: 'June 2025 – August 2025',
    description:
      'Gained practical learning experience in Artificial Intelligence and Machine Learning fundamentals, including concepts and applications of AI/ML.',
  },
];
