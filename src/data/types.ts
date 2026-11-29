import type { IconKey } from '../components/common/TechIcon';

export interface SocialLinks {
  github: string;
  linkedin: string;
}

export interface StatusIndicator {
  /** Set to false to hide the hero status pill. */
  enabled: boolean;
  /** Text shown in the pill. Keep it factual — e.g. your current role, or "Open to opportunities" only if true. */
  label: string;
  /** Visual tone of the pulsing dot. */
  tone: 'active' | 'available' | 'busy';
}

export interface Personal {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  subtitle: string;
  headline: string;
  tagline: string;
  about: string[];
  philosophy: string;
  interests: string[];
  location: string;
  email: string;
  socials: SocialLinks;
  /** Path or URL to your CV (e.g. './Thamidu-Anjana-CV.pdf' placed in /public). Leave empty to show "Request CV" (mailto) instead. */
  cvUrl: string;
  /** Optional external form endpoint (e.g. Formspree). Leave empty to use email only. */
  contactFormEndpoint: string;
  status: StatusIndicator;
  portrait: { hero: string; about: string; alt: string };
}

export interface Skill {
  name: string;
  icon: IconKey;
}

export interface SkillGroup {
  id: string;
  title: string;
  caption: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: 'Full-time' | 'Internship' | 'Contract' | 'Part-time';
  period: string;
  start: string;
  end: string;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  tech: string[];
}

export interface Education {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  description: string;
  tags: string[];
}

export type ProjectCategory = 'professional' | 'internship' | 'personal' | 'academic';

export type MockupVariant =
  | 'pos'
  | 'food'
  | 'property'
  | 'hospital'
  | 'auth'
  | 'workforce'
  | 'ecommerce'
  | 'mobile'
  | 'invoice';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  /** Where/how the work was done, e.g. "Flexiata (Pvt) Ltd". */
  context: string;
  /** Your honest role on the project. */
  role: string;
  description: string;
  details: string[];
  tech: string[];
  mockup: MockupVariant;
  accent: string;
  featured?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  /** Note shown when source code is private / not public. */
  sourceNote?: string;
}

export interface RepoHighlight {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
}
