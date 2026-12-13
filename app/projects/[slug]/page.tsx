'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { useProjects } from '@/app/hooks/useApi';
import { PRIVATE_REPO_SLUGS } from '@/lib/constants';

export default function ProjectInspectorPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const { data: projects, isLoading, error } = useProjects();
  const project = projects?.find((p) => p.id === slug);
  const hideRepo = PRIVATE_REPO_SLUGS.has(slug);

  return (
    <CommandShell
      code="// PROJECT INSPECTOR"
      title={project?.title ?? 'Inspecting System'}
      subtitle={project?.tagline}
    >
      <div className="mb-5">
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-[14px]" style={{ color: '#35E0FF' }}>
          <ArrowLeft size={14} /> Back to All Projects
        </Link>
      </div>

      {isLoading ? (
        <p className="text-[15px]" style={{ color: '#9DB2C9' }}>Loading project details...</p>
      ) : error || !project ? (
        <p className="text-[15px] text-red-400">Could not load this project.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-5">
            {project.description && (
              <div>
                <h2 className="text-[16px] font-bold mb-1" style={{ color: '#35E0FF', fontFamily: 'Space Grotesk' }}>Overview</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: '#9DB2C9' }}>{project.description}</p>
              </div>
            )}
            {project.architectureType && (
              <div>
                <h2 className="text-[16px] font-bold mb-1" style={{ color: '#35E0FF', fontFamily: 'Space Grotesk' }}>Architecture</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: '#9DB2C9' }}>{project.architectureType}</p>
              </div>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.techStack.map((t) => (
                <span key={t} className="px-3 py-1 rounded-lg text-[13px]" style={{ background: 'rgba(53,224,255,0.1)', border: '1px solid rgba(53,224,255,0.25)', color: '#35E0FF' }}>
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[14px] font-semibold"
                  style={{ background: '#35E0FF', color: '#050A14' }}>
                  <ExternalLink size={15} /> Live Demo
                </a>
              )}
              {!hideRepo && project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[14px] font-semibold"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.18)', color: '#F2F8FF' }}>
                  <Github size={15} /> Repository
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center">
            <img
              src="/images/robot-hand.jpg"
              alt="Robotic hand holding project inspector"
              className="w-[240px] h-auto object-contain rounded-xl mix-blend-lighten"
            />
          </div>
        </div>
      )}
    </CommandShell>
  );
}
