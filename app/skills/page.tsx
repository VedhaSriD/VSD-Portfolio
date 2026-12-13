'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, ArrowUpRight } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { useProjects } from '@/app/hooks/useApi';

const SKILL_GROUPS = [
  {
    category: 'Languages',
    skills: ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Backend & Frameworks',
    skills: ['FastAPI', 'React', 'Next.js', 'REST APIs', 'JWT', 'SQLAlchemy', 'PostgreSQL', 'SQLite'],
  },
  {
    category: 'Security & Crypto',
    skills: ['AES-256-GCM', 'X25519', 'Zero-Knowledge', 'Secret Detection'],
  },
  {
    category: 'Data & ML',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Random Forest', 'K-Means'],
  },
  {
    category: 'Core CS',
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Concurrency'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Vite', 'Tailwind', 'Vercel', 'Railway', 'PyPI', 'pytest'],
  },
] as const;

export default function SkillsPage() {
  const shouldReduce = useReducedMotion();
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');
  const { data: projects, isLoading } = useProjects({ sort: 'featured' });

  const matchingProjects = useMemo(() => {
    if (!projects) return [];
    const q = selectedSkill.toLowerCase();
    return projects.filter((p) => {
      const hay = [
        p.title,
        p.tagline,
        p.domain,
        ...p.techStack,
        ...p.languages.map((l) => l.name),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [projects, selectedSkill]);

  return (
    <CommandShell
      code="// CIRCUIT BOARD"
      title="Technical Skills"
      subtitle="Select any node on the holographic circuit board to highlight matching projects."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Circuit Board Groups */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={shouldReduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              className="rounded-xl p-4 relative"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(53,224,255,0.18)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Cpu size={15} color="#35E0FF" aria-hidden />
                <h2 className="text-[15px] font-semibold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                  {group.category}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const active = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className="px-3 py-1.5 rounded-lg text-[14px] transition-all cursor-pointer"
                      style={{
                        background: active ? 'rgba(53,224,255,0.18)' : 'rgba(255,255,255,0.05)',
                        border: active ? '1px solid #35E0FF' : '1px solid rgba(255,255,255,0.12)',
                        color: active ? '#35E0FF' : '#F2F8FF',
                        boxShadow: active ? '0 0 16px rgba(53,224,255,0.25)' : 'none',
                        fontFamily: 'DM Sans',
                      }}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlighted Projects Panel */}
        <div
          className="lg:col-span-5 rounded-xl p-5 flex flex-col"
          style={{
            background: 'rgba(5,10,20,0.65)',
            border: '1px solid rgba(53,224,255,0.24)',
          }}
        >
          <div className="mb-4 pb-3 border-b border-white/10">
            <p className="text-[14px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
              ACTIVE NODE: {selectedSkill}
            </p>
            <p className="text-[14px] mt-1" style={{ color: '#9DB2C9' }}>
              {isLoading
                ? 'Scanning repositories...'
                : `${matchingProjects.length} project${matchingProjects.length === 1 ? '' : 's'} using ${selectedSkill}`}
            </p>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[420px] pr-1">
            {matchingProjects.length === 0 && !isLoading ? (
              <p className="text-[14px]" style={{ color: '#9DB2C9' }}>
                No public repositories matched &ldquo;{selectedSkill}&rdquo; directly. Try another node.
              </p>
            ) : (
              matchingProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="block rounded-xl p-4 transition-all hover:border-[#35E0FF]"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(53,224,255,0.2)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[16px] font-semibold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                      {project.title}
                    </h3>
                    <ArrowUpRight size={16} color="#35E0FF" className="flex-shrink-0 mt-0.5" aria-hidden />
                  </div>
                  <p className="text-[14px] mt-1 line-clamp-2" style={{ color: '#9DB2C9' }}>
                    {project.tagline}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </CommandShell>
  );
}
