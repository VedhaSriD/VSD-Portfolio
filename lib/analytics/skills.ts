import type { SkillsAnalytics, Project } from '@/types';
import { DOMAIN_COLORS } from '@/lib/constants';

export function buildSkillsAnalytics(projects: Project[]): SkillsAnalytics {
  // Language distribution
  const langBytes: Record<string, number>  = {};
  const langColors: Record<string, string> = {};
  projects.forEach((p) => p.languages.forEach((l) => {
    langBytes[l.name]  = (langBytes[l.name]  ?? 0) + (l.bytes ?? l.percentage);
    langColors[l.name] = l.color;
  }));
  const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0) || 1;
  const languageDistribution = Object.entries(langBytes)
    .sort(([, a], [, b]) => b - a).slice(0, 6)
    .map(([name, bytes]) => ({
      name, percentage: Math.round((bytes / totalBytes) * 100), color: langColors[name] ?? '#4B5563',
    }));

  // Domain distribution
  const domainCounts: Record<string, number> = {};
  projects.forEach((p) => { domainCounts[p.domain] = (domainCounts[p.domain] ?? 0) + 1; });
  const total = projects.length || 1;
  const domainDistribution = Object.entries(domainCounts).map(([domain, count]) => ({
    domain: domain as Project['domain'],
    count, color: DOMAIN_COLORS[domain as Project['domain']] ?? '#4B5563',
    percentage: Math.round((count / total) * 100),
  }));

  return {
    categories: [
      {
        category: 'Languages', icon: '💻',
        skills: [
          { name: 'JavaScript', level: 85, color: '#F59E0B' },
          { name: 'TypeScript', level: 75, color: '#22D3EE' },
          { name: 'Python',     level: 72, color: '#3B82F6' },
          { name: 'HTML5',      level: 88, color: '#E34F26' },
          { name: 'CSS3',       level: 82, color: '#1572B6' },
        ],
      },
      {
        category: 'Frameworks', icon: '⚛️',
        skills: [
          { name: 'React / Vite',  level: 80, color: '#61DAFB' },
          { name: 'Next.js',       level: 72, color: '#F0F0F0' },
          { name: 'FastAPI',       level: 75, color: '#34D399' },
          { name: 'Tailwind CSS',  level: 80, color: '#38BDF8' },
        ],
      },
      {
        category: 'ML & Data', icon: '🧠',
        skills: [
          { name: 'XGBoost',         level: 70, color: '#F59E0B' },
          { name: 'Pandas / NumPy',  level: 74, color: '#3B82F6' },
          { name: 'Scikit-learn',    level: 68, color: '#FF6B6B' },
          { name: 'Data Viz',        level: 78, color: '#A5B4FC' },
        ],
      },
      {
        category: 'Systems', icon: '⚙️',
        skills: [
          { name: 'LSM Storage',     level: 76, color: '#67E8F9' },
          { name: 'OS Concepts',     level: 74, color: '#34D399' },
          { name: 'PostgreSQL',      level: 70, color: '#336791' },
          { name: 'SQLite',          level: 72, color: '#94A3B8' },
        ],
      },
      {
        category: 'Tools', icon: '🛠️',
        skills: [
          { name: 'Git / GitHub', level: 85, color: '#F0F0F0' },
          { name: 'VS Code',      level: 92, color: '#22D3EE' },
          { name: 'JWT / Auth',   level: 72, color: '#FF8E53' },
          { name: 'Vercel',       level: 78, color: '#F0F0F0' },
        ],
      },
    ],
    languageDistribution: languageDistribution.length ? languageDistribution : [
      { name: 'JavaScript', percentage: 35, color: '#F59E0B' },
      { name: 'Python',     percentage: 30, color: '#3B82F6' },
      { name: 'TypeScript', percentage: 20, color: '#22D3EE' },
      { name: 'HTML/CSS',   percentage: 15, color: '#E34F26' },
    ],
    domainDistribution,
  };
}
