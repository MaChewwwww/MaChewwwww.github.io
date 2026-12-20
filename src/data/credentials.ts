export interface AcademicPerformanceGroup {
  institution: string;
  period: string;
  records: string[];
}

export interface OtherAcademicCredential {
  title: string;
  subtitle?: string;
  badge?: string;
  url?: string;
  kind: 'diamond' | 'award' | 'scholarship' | 'panelist';
}

export interface AcademicOverview {
  performance: AcademicPerformanceGroup[];
  leadership: string[];
  otherCredentials: OtherAcademicCredential[];
}

export interface CertificateProvider {
  provider: string;
  type: 'certification' | 'seminar' | 'webinar';
  certificates: string[];
}

export interface EsportsRecord {
  organization: string;
  role: string;
  period: string;
  description: string[];
}

export const academicOverview: AcademicOverview = {
  performance: [
    {
      institution: 'Valley High Academy — TVL ICT Strand',
      period: '2021 - 2023',
      records: [
        'Grade 12: 96 GWA - With High Honors',
        'Grade 11: 91 GWA - With Honors',
      ],
    },
    {
      institution: 'Polytechnic University of the Philippines - Quezon City',
      period: '2023 - Present',
      records: [
        "First Year - 1st Semester: 1.29 GWA - President's Lister",
        "First Year - 2nd Semester: 1.33 GWA - President's Lister",
        "Second Year - 1st Semester: 1.57 GWA - Dean's Lister",
        "Second Year - 2nd Semester: 1.46 GWA - President's Lister",
        "Third Year - 1st Semester: 1.54 GWA - Dean's Lister",
        "Third Year - 2nd Semester: 1.57 GWA - Dean's Lister",
      ],
    },
  ],
  leadership: [
    'CommITs A.Y. 2025-2026: Lead Developer',
    'CommITs A.Y. 2024-2025: Backend Developer',
    'Google Developer Group A.Y. 2024-2025: Web Development Member',
    'Software Research Group 13th Generation: Lead Developer',
  ],
  otherCredentials: [
    {
      title: 'Alpaca x lablab.ai AI Trading Agents Hackathon — Global Finalist & Social Engagement Award',
      subtitle: 'Lead Developer & DevOps Engineer',
      badge: '1,268 Teams Globally',
      url: 'https://lnkd.in/p/g2sc6PxR',
      kind: 'diamond',
    },
    {
      title: 'Rank 3 Among Overall BSIT First Year Students',
      kind: 'award',
    },
    {
      title: 'Prototype Hackathon - 1st Place (PUPQC IT Month 2025)',
      kind: 'award',
    },
    {
      title: 'PUPQC Multi Media Film Festival 2025 - Best Picture',
      kind: 'award',
    },
    {
      title: 'Iskolar ni Gob (Rizal) - Nina Ynares',
      kind: 'scholarship',
    },
    {
      title: 'Research - Served as a Panelist for title defense of 3rd Year BSIT Students',
      kind: 'panelist',
    },
    {
      title: 'Intro To Computing - Served as a Panelist for web design of 1st Year BSIT Students',
      kind: 'panelist',
    },
  ],
};

export const certificateData: CertificateProvider[] = [
  {
    provider: 'Department of Information and Communications Technology',
    type: 'certification',
    certificates: [
      'Programming for Beginners Using Python',
      'Programming for Intermediate Using Python',
      'Learn Basic Statistics with Python',
      'Analyze Data with Python',
      'Visualize Data with Python',
      'Build Python Web Apps with Flask',
      'Principles of Web Development',
      'Using HTML and CSS to Design a Website',
      'Basic Javascript for Web Development',
      'Developing a Static Website',
      'Digital Transformation 101',
      'Intermediate Level of Digital Transformation',
      'Advanced Level of Digital Transformation',
    ],
  },
  {
    provider: 'FreeCodeCamp',
    type: 'certification',
    certificates: ['Foundational C# with Microsoft'],
  },
  {
    provider: 'Core Research Foundation',
    type: 'seminar',
    certificates: [
      'Are Schools Ready for the Cyberstorm? Building Resilience in a Globalized World',
    ],
  },
  {
    provider: 'Commonwealth Information Technology Society',
    type: 'seminar',
    certificates: ['Career in the Era of Artificial Intelligence'],
  },
];

export const esportsData: EsportsRecord[] = [
  {
    organization: 'Converge FiberX Student League',
    role: 'FiberX Student League Member',
    period: 'December 2025 - Present',
    description: [
      'Selected as one of the 100 members representing the next generation of creators, leaders, and game-changers',
      'Participating in a comprehensive program designed to power student dreams and passions across gaming, content creation, and leadership',
      'Representing Converge in fostering a student-led ecosystem for innovators and storytellers',
      'Engaging in community initiatives to empower fellow students in their unique creative and professional journeys',
    ],
  },
  {
    organization: 'Siklaw Esports',
    role: 'MLBB Head',
    period: 'July 2025 - Present',
    description: [
      'Leading MLBB tournaments and team development at Siklaw Esports',
      'Oversee planning and execution of Mobile Legends: Bang Bang tournaments',
      'Manage competitive and casual teams, develop training programs to enhance player performance',
      'Coordinate with event partners and ensure smooth tournament operations',
      'Foster positive and inclusive esports environment aligned with organizational goals',
    ],
  },
  {
    organization: 'Moonton Student Leader',
    role: 'Campus Student Leader',
    period: 'March 2025 - Present',
    description: [
      'MSL representative candidate for PUP Quezon City campus',
      'Currently on final assessment to become fully fledged MSL representative of PUP Quezon City',
      'Assist in organizing events, tournaments, and initiatives that promote esports culture on campus',
      'Foster relationships between MLBB and the university community',
      'Facilitate collaborations and enhance student engagement with the game',
    ],
  },
  {
    organization: 'EG Empire',
    role: 'Operations Manager',
    period: 'March 2025 - June 2025',
    description: [
      'Managing day-to-day operations and resource allocation for esports organization',
      'Oversee day-to-day operations of the esports organization and events',
      'Coordinate between various departments like marketing, management, and player support',
      'Handle budgeting and resource allocation for events and teams',
      'Ensure efficient and effective management of all operational aspects',
    ],
  },
  {
    organization: 'PUPQC - IT Month 2025',
    role: 'Tournament Organizer',
    period: 'March 2025 - April 2025',
    description: [
      'Organized MLBB tournament with major sponsorships for IT Month 2025',
      'Coordinated and organized the MLBB Esports Tournament for IT Month 2025',
      'Managed all aspects of the event from planning to execution',
      'Secured sponsorships from EG Empire and Moonton Student Leaders',
      'Oversaw matches and maintained competitive integrity throughout the tournament',
      'Fostered student engagement in esports and strengthened MLBB community within university',
    ],
  },
  {
    organization: "Philippines' ROTC Games 2024",
    role: 'One-Time Coach',
    period: 'July 2024 - August 2024',
    description: [
      'Coached inexperienced team to 5th-8th place finish among Luzon universities',
      'Coached at the 2024 Philippine ROTC Games (MLBB), discovering passion for coaching',
      'Worked with players who had no prior tournament experience',
      'Faced off against big universities with dedicated esports organizations and facilities',
      'Starting from scratch, managed to secure 5th-8th place among all universities in Luzon',
    ],
  },
  {
    organization: 'Aroha Esports',
    role: 'Team Captain & Partly Management',
    period: 'February 2023 - July 2023',
    description: [
      'Led international esports team with professional development focus',
      'Invited by New Zealand manager to help start small esports team',
      'Trained to develop professional skills, behavior, and habits',
      'Provided with professional coach and opportunity to scrim with amateur PH teams',
      'Scrimmaged with MDL teams from other countries',
      'Created memorable team environment despite academic commitments ending the team',
    ],
  },
  {
    organization: 'Wisteria Esports',
    role: 'Co-Founder & Team Captain',
    period: '2020 - 2022',
    description: [
      'Co-founded popular esports community with 8 squads in Montalban',
      'Co-founded Wisteria Esports with manager Chelle, becoming popular in Montalban',
      'Built community consisting of eight different squads',
      'Designed unique logos and jerseys for each squad using personal editing skills',
      'Pioneered and fostered Mobile Legends competitiveness in Montalban',
    ],
  },
  {
    organization: 'Amihan Esports',
    role: 'Top Axie Player',
    period: '2021 - 2022',
    description: [
      "Top-performing Axie Infinity player during the game's peak era",
      'One of top-performing players in Amihan Esports during Axie Infinity peak',
      'Managed top-tier meta Axie team in play-to-earn gaming environment',
      'Earned money through gameplay with revenue sharing between manager and scholars',
      'Operated during the height of blockchain gaming popularity',
    ],
  },
];
