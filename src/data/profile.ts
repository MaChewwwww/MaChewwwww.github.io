export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface MethodologyGroup {
  category: string;
  items: string[];
}

export interface Principle {
  id: 'architecture' | 'ai' | 'collaboration' | 'mastery';
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  secondaryRole: string;
  availability: string;
  cutoutImage: string;
  studioImage: string;
  resumeUrl: string;
  email: string;
  githubUsername: string;
  education: {
    degree: string;
    institution: string;
    period: string;
  };
  social: {
    github: string;
    linkedin: string;
    facebook: string;
    instagram: string;
  };
  stats: {
    label: string;
    value: string;
  }[];
  journey: string[];
  principles: Principle[];
  skillCategories: SkillCategory[];
  methodologies: MethodologyGroup[];
}

export const profileData: ProfileData = {
  name: 'John Mathew Parocha',
  handle: 'MaChewwwww',
  role: 'Full-Stack Developer',
  secondaryRole: 'Software Engineer',
  availability: 'Available for new projects',
  cutoutImage: 'Formal_Picture.png',
  studioImage: 'Formal_Picture_BG.png',
  resumeUrl: 'PAROCHA-CV_v2.pdf',
  email: 'parocha.johnmathew23@gmail.com',
  githubUsername: 'MaChewwwww',
  education: {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Polytechnic University of the Philippines - Quezon City',
    period: '2023 - 2027',
  },
  social: {
    github: 'https://github.com/MaChewwwww',
    linkedin: 'https://www.linkedin.com/in/john-mathew-parocha-1b78b22b7/',
    facebook: 'https://www.facebook.com/MaChewww/',
    instagram: 'https://www.instagram.com/hello.machew/',
  },
  stats: [
    { label: 'Years Exp', value: '3+' },
    { label: 'Projects', value: '20+' },
    { label: 'Certificates', value: '15+' },
  ],
  journey: [
    'From an early age, I have nurtured a strong passion for technology, which led me to pursue software development during Senior High School. This early start allowed me to explore the fundamentals of programming and problem-solving, laying the groundwork for my future career in the tech industry.',
    'Throughout college, I dedicated myself to building robust, scalable, and well-structured systems, ensuring that each project, case study, and system I developed would serve as a solid foundation for my professional growth. With a particular interest in backend engineering, I focus on designing efficient architectures, optimizing performance, and ensuring reliability in every solution I create.',
    'Beyond academics, I balanced my role as a consistent honor student with my enthusiasm for esports, where I also applied my development skills to support and pioneer initiatives within our campus community. This combination of technical expertise, leadership, and collaboration continues to shape my approach to solving real-world challenges.',
  ],
  principles: [
    {
      id: 'architecture',
      title: 'Scalable Ecosystems',
      description:
        'Architecting scalable ecosystems that transform complex technical challenges into intuitive user solutions.',
    },
    {
      id: 'ai',
      title: 'Applied AI & Analytics',
      description:
        'Leveraging cutting-edge AI and predictive analytics to engineer intelligent, future-proof applications.',
    },
    {
      id: 'collaboration',
      title: 'Cohesive Execution',
      description:
        'Fostering high-performance collaboration to deliver exceptional, production-grade results as a cohesive team.',
    },
    {
      id: 'mastery',
      title: 'Continuous Mastery',
      description:
        'Pursuing technical mastery through continuous learning and a disciplined commitment to professional growth.',
    },
  ],
  skillCategories: [
    {
      id: 'backend',
      label: 'Backend',
      items: [
        'Python',
        'C++',
        'C#',
        'PHP',
        'JavaScript',
        'TypeScript',
        'RESTful APIs',
        'Blockchain',
        'RabbitMQ',
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      items: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'ShadCN UI', 'React'],
    },
    {
      id: 'database',
      label: 'Database',
      items: [
        'MySQL',
        'PostgreSQL',
        'SQLite',
        'Redis',
        'Google Cloud SQL',
        'Google Cloud Storage',
        'MongoDB',
        'Supabase',
        'Prisma',
        'ClickHouse',
      ],
    },
    {
      id: 'framework',
      label: 'Frameworks',
      items: ['Django', 'Laravel', 'ASP.NET', 'FastAPI', 'Next.js'],
    },
    {
      id: 'devops',
      label: 'DevOps & Cloud',
      items: [
        'Docker',
        'GitHub',
        'GitHub Actions',
        'Google Cloud',
        'Digital Ocean',
        'Vercel',
        'Redis Upstash',
        'Railway',
        'Grafana',
        'Loki',
        'Prometheus',
        'Nginx',
      ],
    },
    {
      id: 'ai-ml',
      label: 'AI & Machine Learning',
      items: [
        'OpenCV',
        'Ultralytics',
        'Roboflow',
        'Pandas',
        'NumPy',
        'InsightFace.ai',
        'Gemini AI',
        'Prophet',
        'XGBoost',
      ],
    },
    {
      id: 'ai-tools',
      label: 'AI-Assisted Programming',
      items: ['GitHub Copilot', 'Google Antigravity', 'Gemini', 'ChatGPT', 'Codex'],
    },
  ],
  methodologies: [
    {
      category: 'Agile & Workflows',
      items: ['Agile', 'Scrum', 'Waterfall'],
    },
    {
      category: 'Engineering Practices',
      items: ['Spec-Driven Development', 'Agentic Software Engineering'],
    },
    {
      category: 'Testing & QA',
      items: ['Unit Testing', 'Manual Testing', 'QA Automation'],
    },
  ],
};
