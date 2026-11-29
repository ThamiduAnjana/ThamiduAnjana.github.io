import type { Personal } from './types';
import portraitHero from '../assets/images/portrait-hero.jpg';
import portraitAbout from '../assets/images/portrait-about.jpg';

export const personal: Personal = {
  name: 'Thamidu Anjana',
  firstName: 'Thamidu',
  lastName: 'Anjana',
  initials: 'TA',
  title: 'Software Engineer',
  subtitle: 'Full-Stack Developer',
  headline: 'Building Digital Experiences Through Code.',
  tagline:
    "I'm Thamidu Anjana, a Software Engineer passionate about building scalable applications, intelligent business solutions, and modern digital experiences.",
  about: [
    'I am a Software Engineer with experience developing modern web-based business applications and enterprise software solutions. My work spans frontend and backend development, database management, API integration, and business application development.',
    'At Flexiata I work across the stack — Angular on the frontend, Laravel and PHP on the backend, and MySQL underneath — on products such as POS, food ordering, and property management applications. Before that, my internship at Mobios introduced me to the .NET ecosystem, MS SQL Server and Azure on healthcare and authentication systems.',
    'I enjoy transforming business requirements into practical, scalable, and maintainable software solutions.',
  ],
  philosophy:
    'Good software starts with understanding the business problem. Clean structure, clear APIs and maintainable code are what let a product keep growing after the first release.',
  interests: [
    'Scalable software architecture',
    'Full-stack business applications',
    'API design & integration',
    'Clean, maintainable code',
  ],
  location: 'Polonnaruwa, Sri Lanka',
  email: 'anjanapma@gmail.com',
  socials: {
    github: 'https://github.com/ThamiduAnjana',
    linkedin: 'https://www.linkedin.com/in/thamidu-anjana-b6a748128/',
  },
  cvUrl: './Thamidu-Anjana-CV.pdf',
  contactFormEndpoint: '',
  status: {
    enabled: true,
    label: 'Associate Software Engineer @ Flexiata',
    tone: 'active',
  },
  portrait: {
    hero: portraitHero,
    about: portraitAbout,
    alt: 'Portrait of Thamidu Anjana wearing a black shirt, outdoors',
  },
};
