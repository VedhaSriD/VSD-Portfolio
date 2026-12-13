import { success, error } from '@/lib/api-response';
import { fetchAllRepos, fetchLanguages } from '@/lib/github/repos';
import { fetchReadme } from '@/lib/github/readme';
import { classifyDomain } from '@/lib/domain-classifier';
import { DOMAIN_COLORS } from '@/lib/constants';
import { getEnv } from '@/lib/env';
import type { Domain, ProjectDomain } from '@/types';

export const revalidate = 300;

const DOMAIN_META: Record<ProjectDomain, { icon: string; description: string; technologies: string[]; focus: string }> = {
  'AI / ML':         { icon: '🧠', description: 'Machine learning pipelines, predictive models, and AI-powered classification systems.', technologies: ['Python','XGBoost','Scikit-learn','Pandas','TensorFlow'], focus: 'Building data-driven intelligence from raw datasets' },
  'Full Stack':      { icon: '📦', description: 'End-to-end web applications combining frontend interfaces with robust backend APIs.', technologies: ['React','FastAPI','PostgreSQL','JWT','REST APIs'], focus: 'Seamless systems from database to user interface' },
  'Systems':         { icon: '⚙️', description: 'Low-level storage engines, database internals, and systems programming.', technologies: ['LSM Tree','WAL','MemTable','SSTable','Bloom Filters'], focus: 'Engineering storage and data structure fundamentals' },
  'OS Concepts':     { icon: '🖥️', description: 'Applied operating systems: scheduling, synchronization, and process management.', technologies: ['Multithreading','Priority Scheduling','Semaphores','Queue Mgmt'], focus: 'Translating OS theory into demonstrable simulations' },
  'Data Viz':        { icon: '📊', description: 'Interactive dashboards and data visualizations transforming raw data into insight.', technologies: ['Chart.js','React','Canvas API','HTML5','CSS3'], focus: 'Making complex data immediately understandable' },
  'Algorithms':      { icon: '🧮', description: 'Algorithm visualizers with step-by-step animation and performance analysis.', technologies: ['FCFS','SSTF','SCAN','React.js','Animation API'], focus: 'Demonstrating algorithmic concepts visually' },
  'APIs':            { icon: '🔌', description: 'REST API design, AI-powered classification services, and security tools.', technologies: ['FastAPI','Python','Scikit-learn','SVM','TF-IDF'], focus: 'Secure, well-documented API engineering' },
  'Frontend':        { icon: '🖼️', description: 'Responsive and interactive user interfaces built with modern web technologies.', technologies: ['React','HTML5','CSS3','JavaScript','Tailwind'], focus: 'Pixel-perfect, accessible user experiences' },
  'Backend':         { icon: '🗄️', description: 'Server-side logic, database design, and scalable service architecture.', technologies: ['Node.js','Express','PostgreSQL','SQLite'], focus: 'Reliable, performant backend engineering' },
  'Databases':       { icon: '🗃️', description: 'Database design, query optimization, and data modelling.', technologies: ['PostgreSQL','SQLite','SQL','ORM'], focus: 'Structured data at scale' },
  'Automation':      { icon: '🤖', description: 'CI/CD pipelines, deployment automation, and DevOps tooling.', technologies: ['GitHub Actions','Docker','Vercel','Shell'], focus: 'Removing manual toil from engineering workflows' },
  'Developer Tools': { icon: '🛠️', description: 'CLI utilities, plugins, and tools that improve developer experience.', technologies: ['Node.js','TypeScript','CLI','npm'], focus: 'Tools that make engineers faster' },
  'IoT':             { icon: '📡', description: 'Embedded systems, sensor integration, and IoT protocols.', technologies: ['Arduino','MQTT','Sensors','Embedded C'], focus: 'Bridging hardware and software' },
  'Other':           { icon: '📁', description: 'Miscellaneous engineering experiments and exploratory projects.', technologies: [], focus: 'Exploration and learning' },
};

export async function GET() {
  try {
    const { GITHUB_USERNAME } = getEnv();
    const repos = await fetchAllRepos(GITHUB_USERNAME);

    const domainCounts: Partial<Record<ProjectDomain, number>> = {};

    await Promise.all(
      repos.map(async (repo) => {
        const [languages, readme] = await Promise.all([
          fetchLanguages(GITHUB_USERNAME, repo.name),
          fetchReadme(GITHUB_USERNAME, repo.name),
        ]);
        const domain = classifyDomain({
          name: repo.name, description: repo.description ?? '',
          topics: repo.topics ?? [], languages: languages.map((l) => l.name), readme,
        });
        domainCounts[domain] = (domainCounts[domain] ?? 0) + 1;
      })
    );

    const domains: Domain[] = Object.entries(domainCounts)
      .filter(([, count]) => (count ?? 0) > 0)
      .map(([d, count]) => {
        const domain = d as ProjectDomain;
        const meta   = DOMAIN_META[domain];
        return {
          id:           domain.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          label:        domain,
          icon:         meta.icon,
          color:        DOMAIN_COLORS[domain],
          description:  meta.description,
          projectCount: count ?? 0,
          technologies: meta.technologies,
          focus:        meta.focus,
        };
      })
      .sort((a, b) => b.projectCount - a.projectCount);

    return success(domains);
  } catch (err: unknown) {
    return error(err instanceof Error ? err.message : 'Failed to fetch domains', 'DOMAINS_ERROR');
  }
}
