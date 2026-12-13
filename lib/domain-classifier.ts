import type { ProjectDomain } from '@/types';

interface ClassifyInput {
  name: string; description: string;
  topics: string[]; languages: string[]; readme: string;
}

export function classifyDomain(input: ClassifyInput): ProjectDomain {
  const text = `${input.name} ${input.description} ${input.topics.join(' ')} ${input.readme.slice(0, 600)}`.toLowerCase();
  const langs = input.languages.map((l) => l.toLowerCase());

  if (/ml|machine.learning|neural|pytorch|tensorflow|sklearn|llm|rag|embedding|vector|ai.model|xgboost|forecasting|clustering/.test(text)) return 'AI / ML';
  if (/lsm|wal|memtable|sstable|bloom.filter|compaction|storage.engine|b.tree|database.engine/.test(text)) return 'Systems';
  if (/schedule|disk|process|os|operating.system|thread|synchron|semaphore|kernel|preempt|queue.manag/.test(text)) return 'OS Concepts';
  if (/phish|malware|intrusion|threat|vulnerability|penetration|security.scan|cve/.test(text)) return 'APIs';
  if (/chart|visualization|dashboard|radar|bmi|health|d3|recharts|canvas|data.viz|analytics.dash/.test(text)) return 'Data Viz';
  if (/algorithm|fcfs|sstf|scan|sort|search|tree|dp|leetcode|data.structure/.test(text)) return 'Algorithms';
  if (/fastapi|django|flask|express|spring|node.*server|backend|microservice|rest.api|graphql/.test(text) &&
      /react|next|vue|angular|svelte|frontend/.test(text)) return 'Full Stack';
  if (/database|postgresql|mysql|mongodb|redis|sql|orm|prisma|supabase/.test(text)) return 'Databases';
  if (/docker|kubernetes|ci.cd|github.action|ansible|terraform|devops/.test(text)) return 'Automation';
  if (/api|rest|graphql|grpc|endpoint|openapi|swagger/.test(text)) return 'APIs';
  if (/iot|sensor|arduino|raspberry|mqtt|embedded/.test(text)) return 'IoT';
  if (/cli|tool|utility|plugin|extension/.test(text)) return 'Developer Tools';
  if (/server|backend|microservice/.test(text)) return 'Backend';
  if (langs.some((l) => ['typescript','javascript','html','css','react'].includes(l))) return 'Frontend';
  return 'Other';
}
