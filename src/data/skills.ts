import type { IconKey } from '../components/common/TechIcon';
import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    caption: 'Interfaces that are fast, responsive and easy to use.',
    skills: [
      { name: 'Angular', icon: 'angular' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Responsive UI', icon: 'responsive' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    caption: 'Business logic, services and REST APIs.',
    skills: [
      { name: 'Laravel', icon: 'laravel' },
      { name: 'PHP', icon: 'php' },
      { name: 'C# / .NET', icon: 'dotnet' },
      { name: 'Java', icon: 'java' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    caption: 'Relational design, queries and data integrity.',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MS SQL Server', icon: 'mssql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    caption: 'The workflow behind shipping software.',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Jira', icon: 'jira' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Visual Studio', icon: 'visualstudio' },
      { name: 'Azure', icon: 'azure' },
      { name: 'cPanel', icon: 'cpanel' },
    ],
  },
];

/** Logos shown in the scrolling tech strip under the hero. */
export const marqueeTech: { name: string; icon: IconKey }[] = [
  { name: 'Angular', icon: 'angular' },
  { name: 'Laravel', icon: 'laravel' },
  { name: 'PHP', icon: 'php' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: '.NET', icon: 'dotnet' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'MS SQL Server', icon: 'mssql' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Bootstrap', icon: 'bootstrap' },
  { name: 'Azure', icon: 'azure' },
  { name: 'Git', icon: 'git' },
  { name: 'Jira', icon: 'jira' },
];
