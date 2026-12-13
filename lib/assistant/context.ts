import type { Project } from '@/types';
import { PERSONAL_CONSTANTS } from '@/lib/constants';

export function buildAssistantContext(projects: Project[]): string {
  const p = PERSONAL_CONSTANTS;
  const projectList = projects
    .slice(0, 10)
    .map((pr) => `- ${pr.title} (${pr.domain}): ${pr.tagline}. Stack: ${pr.techStack.slice(0, 4).join(', ')}.${pr.liveUrl ? ` Live: ${pr.liveUrl}` : ''}${pr.githubUrl ? ` GitHub: ${pr.githubUrl}` : ''}`)
    .join('\n');

  return `PERSONAL:
Name: ${p.name}
Email: ${p.email} | Phone: ${p.phone}
GitHub: ${p.github} | LinkedIn: ${p.linkedin}
Location: ${p.location}

EDUCATION:
${p.education.degree} — ${p.education.college}
Year: ${p.education.year} | CGPA: ${p.education.cgpa}

PROJECTS (${projects.length} total):
${projectList}

SKILLS:
Languages: JavaScript, TypeScript, Python, HTML5, CSS3
Frameworks: React, Next.js, FastAPI, Tailwind CSS
ML/Data: XGBoost, Pandas, Scikit-learn
Systems: LSM Storage Engine, OS Concepts, PostgreSQL, SQLite
Tools: Git, VS Code, Vercel, JWT

CERTIFICATES:
- Technology Job Simulation — Deloitte, Forage (May 2026)
- Partnering with AI in the Workplace — Datacom, Forage (May 2026)
- Data Structures Using Python, OOP, Java, Arduino, Interfacing Arduino, Quantum Computing, Nanotechnology — Coursera

AVAILABILITY: Open to internships and project collaborations from 2025.
`.slice(0, 2500);
}
