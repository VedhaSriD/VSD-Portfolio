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
${p.education.degree} — ${p.education.college} (${p.education.year}, CGPA: ${p.education.cgpa})
${p.secondaryEducation.degree} — ${p.secondaryEducation.college} (${p.secondaryEducation.year}, Score: ${p.secondaryEducation.score})

EXPERIENCE:
${p.experience.role} — ${p.experience.company} (${p.experience.period}, Cert ID: ${p.experience.certId}, ${p.experience.award})

PROJECTS (${projects.length} total):
${projectList}

SKILLS:
Languages: Python, Java, SQL, JavaScript, TypeScript, HTML, CSS
Backend & Frameworks: FastAPI, React.js, Next.js, REST APIs, JWT Authentication, SQLAlchemy, PostgreSQL, SQLite
Security & Crypto: AES-256-GCM, X25519 key wrapping, Zero-knowledge architecture, Secret detection
Data & ML: Pandas, NumPy, Scikit-learn, XGBoost, Random Forest, K-Means
Core CS: DSA, OOP, DBMS, Operating Systems, Computer Networks, Concurrency
Tools: Git, GitHub, Vite, Tailwind CSS, Vercel, Railway, PyPI, pytest

CERTIFICATES:
- Data Fundamentals — IBM SkillsBuild (Dec 2026)
- Python Internship Completion & Performance of Excellence — Pursuit Future Technologies (2026, Cert ID: PFC1435)
- Technology Job Simulation — Deloitte, Forage (May 2026)
- Partnering with AI in the Workplace — Datacom, Forage (May 2026)
- Coursera: Data Structures Using Python, OOP, Java, Arduino, Interfacing Arduino, Quantum Computing, Nanotechnology and Nanosensors

ACHIEVEMENTS:
- National-level hackathon participant (Tensor V2.0, UDHGAM 2.0, 2026)
- Top 3 Peer Learning Recognition
- Class Representative — Woxsen University (2 consecutive years)
`.slice(0, 2500);
}
