import type { ProjectDomain } from '@/types';

export const GITHUB_USERNAME = 'VedhaSriD';

export const PERSONAL_CONSTANTS = {
  name:       'Vedha Sri Dumpati',
  nameShort:  'Vedha Sri',
  initials:   'VSD',
  title:      'Full Stack Developer | Computer Science Engineering Student',
  location:   'Hyderabad, India',
  email:      'dhangarvedha@gmail.com',
  phone:      '+91 77021 58893',
  github:     'https://github.com/VedhaSriD',
  githubUser: 'VedhaSriD',
  linkedin:   'https://www.linkedin.com/in/vedha-sri-dumpati-39377133a/',
  bio:        'Computer Science Engineering student at Woxsen University building full-stack applications, zero-knowledge security tools, and data-driven systems.',
  philosophy: 'The best systems are invisible — users only experience the outcome. Every layer must earn its place: no dead code, no leaky abstractions, no performance debt left unpaid.',
  roles:      ['Full Stack Developer','Zero-Knowledge Security','ML Practitioner','CSE Student @ Woxsen'],
  education: {
    degree:  'B.Tech — Computer Science & Engineering',
    college: 'Woxsen University, Hyderabad',
    cgpa:    '8.31 / 10',
    year:    '2024 – 2028',
  },
  secondaryEducation: {
    degree:  'Class XII (MPC)',
    college: 'Narayana Junior College, Hyderabad',
    score:   '927 / 1000',
    year:    '2021 – 2023',
  },
  experience: {
    role:    'Python Intern',
    company: 'Pursuit Future Technologies, Hyderabad',
    period:  'May 2026 – Aug 2026',
    certId:  'PFC1435',
    award:   'Performance of Excellence Award',
    summary: 'Completed a 4-month intensive Python internship focused on practical development, problem-solving, and software engineering fundamentals.',
  },
  achievements: [
    'National-Level Hackathon Participant — Tensor V2.0, UDHGAM 2.0, Woxsen University (2026)',
    'Top 3 Peer Learning Recognition — Recognised among the top three peer learners for academic collaboration',
    'Class Representative — Woxsen University (2 consecutive years)',
  ],
} as const;

export const DOMAIN_COLORS: Record<ProjectDomain, string> = {
  'AI / ML':         '#C084FC',
  'Full Stack':      '#FF6B6B',
  'Backend':         '#34D399',
  'Databases':       '#F59E0B',
  'Automation':      '#67E8F9',
  'APIs':            '#FF8E53',
  'Developer Tools': '#94A3B8',
  'IoT':             '#86EFAC',
  'Frontend':        '#FF6B6B',
  'OS Concepts':     '#34D399',
  'Data Viz':        '#F59E0B',
  'Algorithms':      '#A5B4FC',
  'Systems':         '#67E8F9',
  'Other':           '#4B5563',
};

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript:   '#22D3EE', JavaScript: '#F59E0B', Python:     '#3B82F6',
  Go:           '#00ADD8', Rust:       '#F97316', Java:       '#EF4444',
  'C++':        '#A5B4FC', C:          '#94A3B8', HTML:       '#E34F26',
  CSS:          '#1572B6', SCSS:       '#CF649A', Shell:      '#94A3B8',
  Dockerfile:   '#2496ED', Vue:        '#42B883', Svelte:     '#FF3E00',
  'Jupyter Notebook': '#F37626',                 Other:      '#4B5563',
};

export function getLangColor(lang: string): string {
  return LANGUAGE_COLORS[lang] ?? LANGUAGE_COLORS.Other;
}

// Featured project order — top 3 as requested
export const FEATURED_SLUGS = [
  'school-management-system',
  'news-intelligence-dashboard',
  'ecoloop-waste-collection-optimization',
] as const;

// Projects with no public GitHub URL
export const PRIVATE_REPO_SLUGS = new Set([
  'school-management-system',
  'project-atlas',
]);
