'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, GitCommit, Star, GitFork } from 'lucide-react';
import { PERSONAL } from '@/app/lib/constants';
import { useTyping } from '@/app/hooks/useTyping';
import { useGitHubStats } from '@/app/hooks/useApi';

function StatCard({ label, value, icon: Icon }: { label: string; value: number | string | null; icon: React.ElementType }) {
  return (
    <div className="bg-white rounded-2xl px-5 py-4 flex flex-col gap-1"
      style={{ border: '1px solid rgba(0,0,0,0.07)', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
      <div className="flex items-center gap-1.5">
        <Icon size={12} color="#6B7280" aria-hidden />
        <span className="text-[11px]" style={{ color: '#6B7280', fontFamily: 'DM Sans' }}>{label}</span>
      </div>
      <span className="text-[26px] font-bold" style={{ fontFamily: 'Space Grotesk', color: value === null ? '#D1D5DB' : '#0A0A0A' }}>
        {value === null ? '—' : value}
      </span>
    </div>
  );
}

function PipelineNode({ label, sub, color, delay, icon }: { label: string; sub: string; color: string; delay: number; icon: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="relative flex flex-col gap-1 px-4 py-3 rounded-xl"
      style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)', minWidth: 110 }}
    >
      <div className="flex items-center gap-1.5">
        <span style={{ fontSize: 14 }} aria-hidden>{icon}</span>
        <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full pulse-dot" style={{ background: color }} aria-hidden />
      </div>
      <span className="text-[12px] font-semibold" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk' }}>{label}</span>
      <span className="text-[10px]" style={{ color: '#9CA3AF', fontFamily: 'JetBrains Mono' }}>{sub}</span>
    </motion.div>
  );
}

const PIPELINE = [
  { label: 'GitHub API',      sub: 'Repo sync',      color: '#6B7280', icon: '🔗', delay: 1.0  },
  { label: 'AI Engine',       sub: 'Classify',       color: '#8B5CF6', icon: '🧠', delay: 1.15 },
  { label: 'Data Cache',      sub: 'Storage',        color: '#FF6B6B', icon: '💾', delay: 1.3  },
  { label: 'Dynamic UI',      sub: 'Live render',    color: '#10B981', icon: '⚡', delay: 1.45 },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y       = useTransform(scrollYProgress, [0, 1], shouldReduce ? [0,0] : [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, shouldReduce ? 1 : 0]);
  const role    = useTyping(PERSONAL.roles);
  const stats   = useGitHubStats();

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex flex-col justify-center pt-20 pb-16 overflow-hidden"
      style={{ background: '#F8F9FA' }} aria-label="Introduction">
      <div className="grid-bg absolute inset-0 pointer-events-none" aria-hidden />
      {/* Subtle ambient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(255,107,107,0.06) 0%,transparent 68%)' }} aria-hidden />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(0,0,0,0.08),transparent)' }} aria-hidden />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-[1200px] mx-auto px-6 w-full">
        <div className="max-w-[760px]">
          {/* Badge */}
          <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.05 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-7"
            style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.09)', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#10B981' }} aria-hidden />
            <span className="section-label" style={{ fontSize:11 }}>Active Development Cycle</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.12, duration:0.7, ease:[0.22,1,0.36,1] }}
            className="font-bold leading-[1.0] mb-4"
            style={{ fontSize:'clamp(44px,6.5vw,80px)', letterSpacing:'-0.03em', color:'#0A0A0A' }}>
            {PERSONAL.nameShort}{' '}
            <span className="gradient-text">{PERSONAL.name.split(' ').slice(-1)[0]}</span>
          </motion.h1>

          {/* Typing role */}
          <div className="flex items-center mb-4 h-9" aria-live="polite">
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}
              className="typing-cursor text-[clamp(17px,2.4vw,22px)] font-semibold"
              style={{ color:'#FF6B6B', fontFamily:'Space Grotesk' }}>
              {'> '}{role}
            </motion.div>
          </div>

          {/* Bio */}
          <motion.p initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.7 }}
            className="text-[15px] leading-[1.8] mb-8 max-w-[520px]"
            style={{ color:'#6B7280', fontFamily:'DM Sans' }}>
            {PERSONAL.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.8 }}
            className="flex flex-wrap gap-3.5 mb-12">
            <motion.a href="#projects" className="btn-primary" whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}>
              Explore Systems <ExternalLink size={13} aria-hidden />
            </motion.a>
            <motion.a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
              className="btn-secondary" whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}>
              <Github size={15} aria-hidden /> View GitHub
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.88 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
            <StatCard label="Systems" value={stats.data?.totalRepos  ?? 0}    icon={GitCommit} />
            <StatCard label="Stars"   value={stats.data?.totalStars  ?? 0}    icon={Star}      />
            <StatCard label="Forks"   value={stats.data?.totalForks  ?? 0}    icon={GitFork}   />
            <StatCard label="Commits" value={stats.data?.totalCommits ?? null} icon={GitCommit} />
          </motion.div>

          {/* Pipeline */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.0 }}>
            <p className="section-label mb-3">// System pipeline</p>
            <div className="flex items-center gap-2 flex-wrap"
              role="img" aria-label="Portfolio automation flow">
              {PIPELINE.map((node, i) => (
                <div key={node.label} className="flex items-center gap-2">
                  <PipelineNode {...node} />
                  {i < PIPELINE.length - 1 && (
                    <div className="h-px w-6 flex-shrink-0" style={{ background: 'rgba(0,0,0,0.12)' }} aria-hidden />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-2" style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'#D1D5DB' }}>SYNC RATE: 6H</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5" aria-hidden>
        <span className="text-[10px] tracking-[0.1em] uppercase" style={{ color:'#D1D5DB' }}>scroll</span>
        <div className="w-px h-7" style={{ background:'linear-gradient(180deg,#111111,transparent)' }} />
      </motion.div>
    </section>
  );
}