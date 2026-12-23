export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface MethodologyGroup {
  id: 'architecture' | 'devops' | 'ai-engineering' | 'delivery-qa';
  category: string;
  subtitle: string;
  items: string[];
}

export interface Principle {
  id: 'architecture' | 'ai' | 'collaboration' | 'mastery';
  title: string;
  description: string;
}

export interface JourneyChapter {
  step: string;
  title: string;
  summary: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  tagline: string;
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
  journeyChapters: JourneyChapter[];
  principles: Principle[];
  skillCategories: SkillCategory[];
  methodologies: MethodologyGroup[];
}

export const profileData: ProfileData = {
  name: 'John Mathew Parocha',
  handle: 'MaChewwwww',
  role: 'Aspiring Software Engineer',
  tagline:
    'I build end-to-end systems with a strong backend focus. Balancing academics with freelance technical consulting, I help students and local businesses turn ideas into real-world software.',
  availability: 'Available for new projects',
  cutoutImage: 'Formal_Picture.png',
  studioImage: 'Formal_Picture_BG.png',
  resumeUrl: 'John_Mathew_Parocha_CV.pdf',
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
    { label: 'Years Exp', value: '2+' },
    { label: 'Projects', value: '20+' },
    { label: 'Certificates', value: '15+' },
  ],
  journey: [
    'From an early age, I have nurtured a strong passion for technology, which led me to pursue software development during Senior High School. This early start allowed me to explore the fundamentals of programming and problem-solving, laying the groundwork for my future career in the tech industry.',
    'Throughout college, I dedicated myself to building robust, scalable, and well-structured systems, ensuring that each project, case study, and system I developed would serve as a solid foundation for my professional growth. With a particular interest in backend engineering, I focus on designing efficient architectures, optimizing performance, and ensuring reliability in every solution I create.',
    'Beyond academics, I balanced my role as a consistent honor student with my enthusiasm for esports, where I also applied my development skills to support and pioneer initiatives within our campus community. This combination of technical expertise, leadership, and collaboration continues to shape my approach to solving real-world challenges.',
  ],
  journeyChapters: [
    {
      step: '01',
      title: 'Early Curiosity',
      summary:
        'Started building software in Senior High School (TVL-ICT) and carried that curiosity into college — treating every case study, research platform, and capstone as an opportunity to engineer clean, reliable full-stack systems with strong backend architecture.',
    },
    {
      step: '02',
      title: 'Honors, Research & Development & Community Leadership',
      summary:
        "While maintaining consistent President's and Dean's Lister standing, I serve as Lead Developer for CommITs and Software Research Group. I also help build collegiate esports organizations — combining hands-on engineering with clear communication and team execution.",
    },
    {
      step: '03',
      title: 'Technical Consultant While Balancing Academics',
      summary:
        'Alongside my BSIT studies, I freelance as a technical consultant helping students, startups, and local businesses turn ideas into working software — shipping custom payroll engines, POS & inventory tools, event platforms, and AI-assisted web apps.',
    },
  ],
  principles: [
    {
      id: 'architecture',
      title: 'Reliable Architecture',
      description:
        'Designing clean, well-structured backend and full-stack systems that hold up cleanly under real-world usage.',
    },
    {
      id: 'ai',
      title: 'Practical AI & Data',
      description:
        'Applying computer vision, demand forecasting, and LLMs where they solve real bottlenecks — not just for buzz.',
    },
    {
      id: 'collaboration',
      title: 'Client & Team Clarity',
      description:
        'Translating goals from local business owners and student teams into clear technical plans and shipped software.',
    },
    {
      id: 'mastery',
      title: 'Disciplined Growth',
      description:
        'Balancing honors coursework with real freelance engagements to sharpen engineering judgment every semester.',
    },
  ],
  skillCategories: [
    {
      id: 'backend',
      label: 'Backend',
      items: [
        'Python',
        'TypeScript',
        'JavaScript',
        'PHP',
        'C++',
        'RESTful APIs',
        'Blockchain',
        'RabbitMQ',
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      items: ['HTML5', 'CSS3', 'Tailwind CSS', 'ShadCN UI', 'React'],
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
        'MongoDB',
        'Supabase',
        'Prisma',
        'ClickHouse',
      ],
    },
    {
      id: 'storage',
      label: 'Storage',
      items: ['Google Cloud Storage', 'MinIO', 'RustFS'],
    },
    {
      id: 'framework',
      label: 'Frameworks',
      items: ['FastAPI', 'Django', 'Next.js', 'Laravel', 'React Native (Expo)'],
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
        'Contabo',
        'Azure',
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
        'InsightFace.ai',
        'Gemini AI',
        'Prophet',
        'XGBoost',
        'Ollama',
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
      id: 'architecture',
      category: 'System Architecture',
      subtitle: 'Designing modular, secure, and maintainable backend foundations.',
      items: [
        'Microservices',
        'RESTful API Design',
        'Event-Driven Architecture',
        'RBAC & JWT Security',
        'MVC & Repository Pattern',
      ],
    },
    {
      id: 'devops',
      category: 'DevOps & CI/CD',
      subtitle: 'Automating builds, containerized deployments, and live observability.',
      items: [
        'DevOps',
        'CI/CD Pipelines',
        'Docker Containerization',
        'Reverse Proxy & Nginx',
        'Monitoring & Logging',
      ],
    },
    {
      id: 'ai-engineering',
      category: 'AI-Assisted Engineering',
      subtitle: 'Shipping faster with modern specs, agents, and applied LLM pipelines.',
      items: [
        'AI-Assisted Development',
        'Agentic Software Engineering',
        'Spec-Driven Development',
        'RAG & Vector Search',
        'Prompt Engineering',
      ],
    },
    {
      id: 'delivery-qa',
      category: 'Agile, Delivery & QA',
      subtitle: 'Structured iteration paired with verification before every release.',
      items: [
        'Agile',
        'Scrum',
        'Waterfall',
        'Unit Testing',
        'Manual Testing',
        'QA Automation',
      ],
    },
  ],
};
