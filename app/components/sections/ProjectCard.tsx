'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronDown, Activity } from 'lucide-react';
import { getStatusConfig, fadeInUp } from '@/app/lib/utils';
import IntelligencePanel from './IntelligencePanel';
import type { Project } from '@/types';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const sc = getStatusConfig(project.status);

  return (
    <motion.article
      variants={fadeInUp}
      custom={index}
      className="relative rounded-[20px] overflow-hidden transition-all duration-300"
      style={{
        background: '#FFFFFF',
        border:     `1px solid ${expanded ? project.domainColor + '40' : 'rgba(0,0,0,0.07)'}`,
        boxShadow:  expanded
          ? `0 8px 40px rgba(0,0,0,0.1), 0 0 0 1px ${project.domainColor}20`
          : '0 2px 12px rgba(0,0,0,0.06)',
      }}
      whileHover={!expanded ? { y:-3, boxShadow:'0 8px 32px rgba(0,0,0,0.1)' } : {}}
      transition={{ duration:0.3, ease:[0.22,1,0.36,1] }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[3px] transition-opacity duration-300"
        style={{ background:`linear-gradient(90deg,transparent,${project.domainColor},transparent)`, opacity: expanded ? 1 : 0 }}
        aria-hidden />

      <div className="p-6">
        {/* Badges */}
        <div className="flex items-start justify-between flex-wrap gap-2 mb-4">
          <div className="flex gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold"
              style={{ background:`${project.domainColor}12`, border:`1px solid ${project.domainColor}28`, color:project.domainColor, fontFamily:'JetBrains Mono' }}>
              {project.domain}
            </span>
            <span className="flex items-center gap-[5px] px-2.5 py-1 rounded-lg text-[11px]"
              style={{ background:sc.bg, border:`1px solid ${sc.color}22`, color:sc.color }}>
              <span className="w-[5px] h-[5px] rounded-full flex-shrink-0"
                style={{ background:sc.color, animation: sc.pulse ? 'pulse-dot 2s ease-in-out infinite' : 'none' }} aria-hidden />
              {sc.label}
            </span>
          </div>
          <span className="flex items-center gap-1 text-[12px]" style={{ color:'#9CA3AF' }}>
            <Star size={11} color="#F59E0B" aria-hidden /> {project.stars}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[16px] font-bold mb-1.5 leading-[1.35] transition-colors duration-200"
          style={{ fontFamily:'Space Grotesk', color: expanded ? project.domainColor : '#0A0A0A' }}>
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="text-[13px] leading-[1.65] mb-4" style={{ color:'#6B7280', fontFamily:'DM Sans' }}>
          {project.tagline}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0,5).map((t) => (
            <span key={t} className="px-2 py-[3px] rounded-md text-[11px]"
              style={{ background:'#F4F4F5', border:'1px solid rgba(0,0,0,0.07)', color:'#6B7280' }}>
              {t}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="text-[11px] px-2 py-[3px]" style={{ color:'#9CA3AF' }}>+{project.techStack.length - 5}</span>
          )}
        </div>

        {/* Expand button */}
        <button
          className="flex items-center gap-1.5 text-[12px] font-medium transition-colors duration-200"
          style={{ color: expanded ? project.domainColor : '#9CA3AF', fontFamily:'Space Grotesk', background:'none', border:'none', cursor:'pointer', padding:0 }}
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          <Activity size={11} aria-hidden />
          {expanded ? 'Hide Intelligence' : 'View Intelligence'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration:0.3 }} aria-hidden>
            <ChevronDown size={12} />
          </motion.span>
        </button>
      </div>

      <div className="px-6 pb-6">
        <IntelligencePanel project={project} open={expanded} />
      </div>
    </motion.article>
  );
}