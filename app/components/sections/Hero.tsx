'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Award, GraduationCap, FolderGit2 } from 'lucide-react';
import { PERSONAL } from '@/app/lib/constants';
import { useGitHubStats } from '@/app/hooks/useApi';
import { useTyping } from '@/app/hooks/useTyping';

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const role = useTyping(PERSONAL.roles);
  const { data: stats } = useGitHubStats();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #05090B 0%, #0A1518 100%)' }}
      aria-label="Introduction"
    >
      {/* Subtle cyan ambient glow */}
      <div
        className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(34,229,240,0.08) 0%, transparent 68%)' }}
        aria-hidden
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Name, Role, Intro, Buttons */}
        <motion.div
          className="lg:col-span-6"
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 text-[12px]"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(16px)',
              color: '#22E5F0',
              fontFamily: 'JetBrains Mono',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#22E5F0] animate-pulse" aria-hidden />
            <span>{role || 'Full Stack Developer'}</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight mb-4"
            style={{ color: '#F4FAFB', fontFamily: 'Space Grotesk', lineHeight: 1.08 }}
          >
            {PERSONAL.name}
          </h1>

          <p
            className="text-[16px] sm:text-[17px] leading-relaxed mb-8 max-w-[540px]"
            style={{ color: '#93A8AD', fontFamily: 'DM Sans' }}
          >
            {PERSONAL.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold transition-all"
              style={{
                background: '#22E5F0',
                color: '#05090B',
                fontFamily: 'Space Grotesk',
                boxShadow: '0 0 24px rgba(34,229,240,0.28)',
              }}
            >
              View Projects <ArrowRight size={16} aria-hidden />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold transition-all"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(16px)',
                color: '#F4FAFB',
                fontFamily: 'Space Grotesk',
              }}
            >
              <Download size={16} aria-hidden /> Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right: Robotic Hand raising a Quick-Facts Glass Card with Cyan Ring */}
        <motion.div
          className="lg:col-span-6 relative flex flex-col items-center justify-center"
          initial={shouldReduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {/* Thin cyan ring behind the panel */}
          <div
            className="absolute w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] rounded-full pointer-events-none"
            style={{
              border: '1px solid rgba(34,229,240,0.35)',
              boxShadow: '0 0 40px rgba(34,229,240,0.12), inset 0 0 40px rgba(34,229,240,0.06)',
            }}
            aria-hidden
          />

          {/* Quick-Facts Glass Card */}
          <div
            className="relative z-10 w-full max-w-[380px] rounded-2xl p-6"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 0 32px rgba(34,229,240,0.12)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-[11px] uppercase tracking-wider"
                style={{ color: '#22E5F0', fontFamily: 'JetBrains Mono' }}
              >
                // Quick Facts
              </span>
              <span className="text-[11px]" style={{ color: '#93A8AD', fontFamily: 'JetBrains Mono' }}>
                {PERSONAL.location}
              </span>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <GraduationCap size={17} className="mt-0.5 flex-shrink-0" style={{ color: '#22E5F0' }} aria-hidden />
                <div>
                  <div className="text-[13px] font-semibold" style={{ color: '#F4FAFB', fontFamily: 'Space Grotesk' }}>
                    B.Tech CSE · CGPA 8.31 / 10
                  </div>
                  <div className="text-[12px]" style={{ color: '#93A8AD' }}>
                    Woxsen University (2024 – 2028)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award size={17} className="mt-0.5 flex-shrink-0" style={{ color: '#22E5F0' }} aria-hidden />
                <div>
                  <div className="text-[13px] font-semibold" style={{ color: '#F4FAFB', fontFamily: 'Space Grotesk' }}>
                    Python Intern · Performance of Excellence
                  </div>
                  <div className="text-[12px]" style={{ color: '#93A8AD' }}>
                    Pursuit Future Technologies (May–Aug 2026)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FolderGit2 size={17} className="mt-0.5 flex-shrink-0" style={{ color: '#22E5F0' }} aria-hidden />
                <div>
                  <div className="text-[13px] font-semibold" style={{ color: '#F4FAFB', fontFamily: 'Space Grotesk' }}>
                    {stats?.totalRepos ?? '22'} Public Repositories
                  </div>
                  <div className="text-[12px]" style={{ color: '#93A8AD' }}>
                    Live-synced from GitHub ({PERSONAL.githubUser})
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/10">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#F4FAFB',
                }}
              >
                <Github size={13} aria-hidden /> GitHub
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors"
                style={{
                  background: 'rgba(34,229,240,0.1)',
                  border: '1px solid rgba(34,229,240,0.28)',
                  color: '#22E5F0',
                }}
              >
                <Linkedin size={13} aria-hidden /> LinkedIn
              </a>
            </div>
          </div>

          {/* Robotic hand visual */}
          <div className="mt-2 w-[260px] sm:w-[300px] pointer-events-none select-none">
            <img
              src="/images/robot-hand.jpg"
              alt="Robotic hand holding quick facts panel"
              className="w-full h-auto object-contain opacity-95 mix-blend-lighten"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
