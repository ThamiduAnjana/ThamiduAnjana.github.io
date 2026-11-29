import type { Experience } from './types';

export const experiences: Experience[] = [
  {
    id: 'flexiata',
    role: 'Associate Software Engineer',
    company: 'Flexiata (Pvt) Ltd',
    type: 'Full-time',
    period: '2022 — Present',
    start: '2022',
    end: 'Present',
    summary:
      'Full-stack development of business applications — from Angular interfaces to Laravel APIs and MySQL databases.',
    responsibilities: [
      'Full-stack development of business applications.',
      'POS system development and maintenance.',
      'Development of food ordering applications.',
      'Frontend development using Angular.',
      'Backend development using Laravel and PHP.',
      'Database design and management using MySQL.',
      'API development and integration.',
      'Bug fixing, feature implementation, and software maintenance.',
    ],
    contributions: [
      'POS system — development and ongoing maintenance',
      'GO4Eates — food ordering application',
      'Propple — contributing to property management application development',
    ],
    tech: ['Angular', 'TypeScript', 'Laravel', 'PHP', 'MySQL', 'REST APIs', 'Git', 'Jira'],
  },
  {
    id: 'mobios',
    role: 'Software Engineer Intern',
    company: 'Mobios (Pvt) Ltd',
    type: 'Internship',
    period: '2022',
    start: '2022',
    end: '2022',
    summary:
      'Contributed to software development projects in the Microsoft ecosystem, including healthcare and authentication systems.',
    responsibilities: [
      'Contributed to software development projects.',
      'Worked on a global authentication system.',
      'Contributed to the Medica Hospital Management System.',
      'Worked with ASP.NET, .NET, MS SQL Server and Azure.',
    ],
    contributions: ['Global Authentication System', 'Medica Hospital Management System'],
    tech: ['ASP.NET', '.NET', 'C#', 'MS SQL Server', 'Azure'],
  },
];
