import { classifyDomain } from '@/lib/domain-classifier';
import { DOMAIN_COLORS, getLangColor } from '@/lib/constants';
import type { Project, ComplexityLevel, LanguageUsage } from '@/types';

const PROJECT_META: Record<string, { githubUrl: string | null; liveUrl: string | null }> = {
  'school-management-system':              { githubUrl: null, liveUrl: null },
  'news-intelligence-dashboard':           { githubUrl: 'https://github.com/VedhaSriD/news-intelligence-dashboard', liveUrl: null },
  'ecoloop-waste-collection-optimization': { githubUrl: 'https://github.com/VedhaSriD/ecoloop-waste-collection-optimization', liveUrl: 'https://ecoloop-waste-collection-optimizati-ivory.vercel.app' },
  'lsm-storage-engine':                    { githubUrl: 'https://github.com/VedhaSriD/lsm-storage-engine', liveUrl: null },
  'phishlens':                             { githubUrl: 'https://github.com/VedhaSriD/phishlens', liveUrl: 'https://phishlens-1.netlify.app' },
  'cia-risk-dashboard':                    { githubUrl: 'https://github.com/VedhaSriD/cia-risk-dashboard', liveUrl: 'https://cia-risk-dashboard-ax2d.vercel.app' },
  'smart-grid':                            { githubUrl: 'https://github.com/VedhaSriD/Smart-Grid', liveUrl: null },
  'disk-scheduling-visualizer':            { githubUrl: 'https://github.com/VedhaSriD/disk-scheduling-visualizer', liveUrl: null },
  'my-health-dashboard':                   { githubUrl: 'https://github.com/VedhaSriD/my-health-dashboard', liveUrl: null },
};

const PRIVATE_REPOS = new Set(['school-management-system', 'project-atlas']);

// Featured slugs — fuzzy matched so partial names also work
const FEATURED_KEYWORDS = [
  'school-management',
  'news-intelligence',
  'ecoloop',
];

export function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function isFeatured(slug: string): boolean {
  return FEATURED_KEYWORDS.some((kw) => slug.includes(kw));
}

function formatTitle(name: string): string {
  return name
    .replace(/[-_]/g, ' ')
    .replace(/\s+v\d+(\.\d+)*$/i, '')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function inferStatus(pushedAt: string, archived: boolean): Project['status'] {
  if (archived) return 'archived';
  const days = (Date.now() - new Date(pushedAt).getTime()) / 86_400_000;
  return days < 45 ? 'active' : 'completed';
}

function inferComplexity(readme: string, stars: number, topics: string[]): ComplexityLevel {
  const text = readme.toLowerCase() + topics.join(' ').toLowerCase();
  if (stars > 50 || /production|enterprise|distributed/.test(text)) return 'Senior';
  if (/advanced|architecture|system.design|pipeline|engine/.test(text)) return 'Advanced';
  if (stars < 2 && readme.length < 300) return 'Junior';
  return 'Intermediate';
}

function inferArch(domain: string, langs: LanguageUsage[]): string {
  const map: Record<string, string> = {
    'AI / ML': 'ML Pipeline + API', 'Full Stack': 'SPA + REST API',
    'Systems': 'Storage Engine', 'OS Concepts': 'System Simulation',
    'Data Viz': 'Visualization App', 'Algorithms': 'Algorithm Visualizer',
    'Frontend': `${langs[0]?.name ?? 'JS'} SPA`, 'APIs': 'REST / GraphQL API',
    'Backend': 'Microservice API', 'Databases': 'Data Layer + ORM',
  };
  return map[domain] ?? `${langs[0]?.name ?? 'Multi-lang'} Application`;
}

function extractLiveUrl(homepage: string | null, readme: string): string | null {
  if (homepage?.startsWith('http')) return homepage;
  const patterns = [
    /\[(?:Live|Demo|Preview)\]\((https?:\/\/[^)]+)\)/i,
    /https?:\/\/[^\s)"']+\.vercel\.app[^\s)"']*/,
    /https?:\/\/[^\s)"']+\.netlify\.app[^\s)"']*/,
    /https?:\/\/[^\s)"']+\.github\.io[^\s)"']*/,
  ];
  for (const p of patterns) {
    const m = readme.match(p);
    const url = m?.[1] ?? m?.[0];
    if (url && !url.includes('github.com') && !url.includes('badge')) return url;
  }
  return null;
}

function buildTechStack(langs: LanguageUsage[], topics: string[], readme: string): string[] {
  const stack = new Set<string>(langs.map((l) => l.name));
  const fwMap: Record<string, string> = {
    react: 'React', nextjs: 'Next.js', vue: 'Vue.js', fastapi: 'FastAPI',
    django: 'Django', flask: 'Flask', tailwind: 'Tailwind CSS',
    pytorch: 'PyTorch', tensorflow: 'TensorFlow', xgboost: 'XGBoost',
  };
  topics.forEach((t) => { const v = fwMap[t.toLowerCase()]; if (v) stack.add(v); });
  if (/xgboost/i.test(readme)) stack.add('XGBoost');
  if (/fastapi/i.test(readme)) stack.add('FastAPI');
  if (/react/i.test(readme))   stack.add('React');
  return Array.from(stack).slice(0, 8);
}

function inferFocus(domain: string, topics: string[]): string[] {
  const base: Record<string, string[]> = {
    'AI / ML':    ['Machine Learning', 'Model Training', 'Data Pipeline'],
    'Full Stack': ['API Design', 'Database Integration', 'Frontend'],
    'Systems':    ['WAL', 'MemTable', 'SSTable', 'Compaction'],
    'OS Concepts':['Process Scheduling', 'Synchronization', 'Queue Mgmt'],
    'Data Viz':   ['Interactive Charts', 'Data Analysis', 'Visualization'],
    'Algorithms': ['Time Complexity', 'Step Animation', 'Comparison'],
    'APIs':       ['REST Design', 'Security', 'Detection'],
    'Frontend':   ['UI/UX', 'Responsive Design', 'Accessibility'],
  };
  const b = base[domain] ?? ['Engineering', 'Software Design'];
  const t = topics.slice(0, 2).map((x) =>
    x.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  );
  return [...new Set([...b, ...t])].slice(0, 5);
}

function relativeTime(iso: string): string {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (d === 0) return 'Today';
  if (d === 1) return 'Yesterday';
  if (d < 30)  return `${d} days ago`;
  if (d < 365) return `${Math.floor(d / 30)} month${Math.floor(d / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(d / 365)} year${Math.floor(d / 365) > 1 ? 's' : ''} ago`;
}

interface RawRepo {
  id: number; name: string; description: string | null;
  html_url: string; homepage: string | null; topics: string[];
  language: string | null; default_branch: string;
  stargazers_count: number; forks_count: number; watchers_count: number;
  pushed_at: string; archived?: boolean;
}

export function transformRepo(
  repo: RawRepo, languages: LanguageUsage[],
  readme: string, commits: number | null,
): Project {
  const slug   = toSlug(repo.name);
  const domain = classifyDomain({
    name: repo.name, description: repo.description ?? '',
    topics: repo.topics, languages: languages.map((l) => l.name), readme,
  });

  const meta    = PROJECT_META[slug];
  const liveUrl = meta?.liveUrl ?? extractLiveUrl(repo.homepage, readme);

  return {
    id:               slug,
    repoId:           repo.id,
    title:            formatTitle(repo.name),
    tagline:          (repo.description ?? '').slice(0, 100) || `A ${domain} project`,
    description:      repo.description ?? `${domain} system.`,
    domain,
    domainColor:      DOMAIN_COLORS[domain],
    techStack:        buildTechStack(languages, repo.topics, readme),
    languages,
    status:           inferStatus(repo.pushed_at, repo.archived ?? false),
    featured:         isFeatured(slug),
    complexity:       inferComplexity(readme, repo.stargazers_count, repo.topics),
    architectureType: inferArch(domain, languages),
    duration:         '—',
    githubUrl:        meta?.githubUrl !== undefined
                        ? meta.githubUrl
                        : (PRIVATE_REPOS.has(slug) ? null : repo.html_url),
    liveUrl:          liveUrl ?? null,
    stars:            repo.stargazers_count,
    forks:            repo.forks_count,
    commits,
    watchers:         repo.watchers_count,
    lastUpdated:      relativeTime(repo.pushed_at),
    lastUpdatedRaw:   repo.pushed_at,
    engineeringFocus: inferFocus(domain, repo.topics),
    topics:           repo.topics,
    syncedAt:         new Date().toISOString(),
    repoPrivate:      PRIVATE_REPOS.has(slug),
  };
}