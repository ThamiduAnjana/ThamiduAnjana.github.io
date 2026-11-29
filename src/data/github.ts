import type { RepoHighlight } from './types';

export const githubUsername = 'ThamiduAnjana';

/**
 * Static fallback shown when the public GitHub API is unavailable (rate limit, offline).
 * Snapshot taken 29 Nov 2026 from https://api.github.com/users/ThamiduAnjana.
 */
export const githubSnapshot = {
  asOf: 'Nov 2026',
  publicRepos: 62,
  followers: 22,
  memberSince: 2018,
};

export const fallbackRepos: RepoHighlight[] = [
  {
    name: 'WebPage-LoginSignup-Form',
    description: 'Login / sign-up form design pack built with HTML and CSS.',
    language: 'HTML',
    stars: 24,
    url: 'https://github.com/ThamiduAnjana/WebPage-LoginSignup-Form',
  },
  {
    name: 'Group_Project_NSBM',
    description: 'Bootstrap e-commerce website (ShoppingCard.LK).',
    language: 'JavaScript',
    stars: 2,
    url: 'https://github.com/ThamiduAnjana/Group_Project_NSBM',
  },
  {
    name: 'MAD_Project_AndroidApp',
    description: 'MAD Project Android App.',
    language: 'Java',
    stars: 2,
    url: 'https://github.com/ThamiduAnjana/MAD_Project_AndroidApp',
  },
  {
    name: 'Employee-Attendance-Workforce-MP',
    description: 'Employee Attendance & Workforce Management Platform.',
    language: 'HTML',
    stars: 0,
    url: 'https://github.com/ThamiduAnjana/Employee-Attendance-Workforce-MP',
  },
  {
    name: 'Android_TipCalculator',
    description: 'Android Application (Tip Calculator).',
    language: 'Java',
    stars: 1,
    url: 'https://github.com/ThamiduAnjana/Android_TipCalculator',
  },
  {
    name: 'Code-Challenge-Invoice-System',
    description: 'Code Challenge Invoice System C# Project.',
    language: 'C#',
    stars: 0,
    url: 'https://github.com/ThamiduAnjana/Code-Challenge-Invoice-System',
  },
];
