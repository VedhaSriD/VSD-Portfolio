'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ChevronRight, Lock } from 'lucide-react';
import { getComplexityColor, getStatusConfig } from '@/app/lib/utils';
import type { Project } from '@/types';

export default function IntelligencePanel({ project, open }: { project: Project; open: boolean }) {
  const sc = getStatusConfig(project.status);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="panel"
          initial={{ opacity:0, height:0 }}
          animate={{ opacity:1, height:'auto' }}
          exit={{ opacity:0, height:0 }}
          transition={{ duration:0.46, ease:[0.22,1,0.36,1] }}
          style={{ overflow:'hidden' }}
        >
          <div className="mt-4 rounded-[14px] p-5"
            style={{ background:'#F8F9FA', border:'1px solid rgba(0,0,0,0.07)' }}>
            <p className="section-label mb-4" style={{ fontSize:10 }}>// Project Intelligence Card</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
              {[
                { label:'Complexity',   value:project.complexity,       color:getComplexityColor(project.complexity) },
                { label:'Architecture', value:project.architectureType, color:'#0A0A0A' },
                { label:'Duration',     value:project.duration,         color:'#0A0A0A' },
                { label:'Commits',      value:project.commits !== null ? `◉ ${project.commits}` : '—', color:'#FF6B6B' },
                { label:'Status',       value:sc.label,                 color:sc.color  },
                { label:'Updated',      value:project.lastUpdated,      color:'#0A0A0A' },
              ].map(({ label, value, color }) => (
                <div key={label} className="px-3 py-2.5 rounded-[10px] bg-white"
                  style={{ border:'1px solid rgba(0,0,0,0.06)' }}>
                  <div className="text-[11px] mb-1" style={{ color:'#9CA3AF' }}>{label}</div>
                  <div className="text-[12px] font-semibold" style={{ color, fontFamily:'Space Grotesk' }}>{value}</div>
                </div>
              ))}
            </div>

            {project.languages.length > 0 && (
              <>
                <p className="text-[11px] mb-1.5" style={{ color:'#9CA3AF' }}>Language Breakdown</p>
                <div className="flex rounded-full overflow-hidden h-[7px] gap-[2px] mb-2">
                  {project.languages.map((l) => (
                    <div key={l.name} className="h-full rounded-full"
                      style={{ width:`${l.percentage}%`, background:l.color }} title={`${l.name}: ${l.percentage}%`} />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mb-5">
                  {project.languages.map((l) => (
                    <div key={l.name} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ background:l.color }} aria-hidden />
                      <span className="text-[11px]" style={{ color:'#6B7280' }}>
                        {l.name} <strong style={{ color:'#0A0A0A' }}>{l.percentage}%</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {project.engineeringFocus.length > 0 && (
              <>
                <p className="text-[11px] mb-2" style={{ color:'#9CA3AF' }}>Engineering Focus</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.engineeringFocus.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 px-2.5 py-1 rounded-[8px] text-[11px]"
                      style={{ background:'rgba(255,107,107,0.06)', border:'1px solid rgba(255,107,107,0.18)', color:'#FF6B6B', fontFamily:'JetBrains Mono' }}>
                      <ChevronRight size={9} aria-hidden /> {tag}
                    </span>
                  ))}
                </div>
              </>
            )}

            <p className="text-[13px] leading-[1.75] mb-5" style={{ color:'#6B7280', fontFamily:'DM Sans' }}>
              {project.description}
            </p>

            <div className="flex gap-2.5 flex-wrap">
              {project.githubUrl ? (
                <motion.a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12px] font-semibold transition-all"
                  style={{ background:'#111111', color:'#FFFFFF', fontFamily:'Space Grotesk', border:'1px solid #111111' }}
                  whileHover={{ background:'#333333' }} whileTap={{ scale:0.97 }}>
                  <Github size={13} aria-hidden /> View Code
                </motion.a>
              ) : (
                <div className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12px]"
                  style={{ background:'#F4F4F5', border:'1px solid rgba(0,0,0,0.08)', color:'#9CA3AF', fontFamily:'Space Grotesk' }}>
                  <Lock size={11} aria-hidden /> Repository private
                </div>
              )}
              {project.liveUrl && (
                <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12px] font-semibold"
                  style={{ background:'rgba(255,107,107,0.08)', border:'1px solid rgba(255,107,107,0.25)', color:'#FF6B6B', fontFamily:'Space Grotesk' }}
                  whileHover={{ background:'rgba(255,107,107,0.15)' }} whileTap={{ scale:0.97 }}>
                  <ExternalLink size={13} aria-hidden /> Live Demo
                </motion.a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}