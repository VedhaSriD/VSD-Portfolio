'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  User,
  Cpu,
  FolderGit2,
  GitBranch,
  Award,
  Orbit,
  Mail,
  Download,
  Terminal,
} from 'lucide-react';
import { PERSONAL } from '@/app/lib/constants';
import { useGitHubStats } from '@/app/hooks/useApi';
import VedhaAssistant from '@/app/components/assistant/VedhaAssistant';

const SCREENS = [
  {
    id: 'about',
    href: '/about',
    title: 'About',
    icon: User,
    preview: 'B.Tech CSE · CGPA 8.31 · Python Intern',
  },
  {
    id: 'skills',
    href: '/skills',
    title: 'Skills',
    icon: Cpu,
    preview: 'Holographic circuit board · 6 domains',
  },
  {
    id: 'projects',
    href: '/projects',
    title: 'Projects',
    icon: FolderGit2,
    preview: 'School Mgmt, NewsIntel, EcoLoop + more',
  },
  {
    id: 'journey',
    href: '/journey',
    title: 'Journey',
    icon: GitBranch,
    preview: '2021 – 2026 · Education & Milestones',
  },
  {
    id: 'certificates',
    href: '/certificates',
    title: 'Certificates',
    icon: Award,
    preview: 'IBM SkillsBuild, Pursuit, Forage, Coursera',
  },
  {
    id: 'domains',
    href: '/domains',
    title: 'Domains',
    icon: Orbit,
    preview: 'AI/ML, Full Stack, Security, Systems',
  },
  {
    id: 'contact',
    href: '/contact',
    title: 'Contact',
    icon: Mail,
    preview: 'dhangarvedha@gmail.com · Direct message',
  },
] as const;

export default function CommandCenterHub() {
  const shouldReduce = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { data: stats } = useGitHubStats();

  return (
    <div
      className="min-h-screen relative overflow-x-hidden flex flex-col"
      style={{ background: 'linear-gradient(180deg, #050A14 0%, #0A1830 100%)', color: '#F2F8FF' }}
    >
      {/* Faint command-center grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(53,224,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(53,224,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />

      {/* Slim top navbar */}
      <header
        className="sticky top-0 z-40 h-14 border-b"
        style={{
          background: 'rgba(5,10,20,0.82)',
          backdropFilter: 'blur(16px)',
          borderColor: 'rgba(53,224,255,0.16)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(53,224,255,0.12)', border: '1px solid rgba(53,224,255,0.35)' }}
            >
              <Terminal size={13} color="#35E0FF" />
            </div>
            <span className="font-bold text-[15px]" style={{ fontFamily: 'Space Grotesk', color: '#F2F8FF' }}>
              vedhasri<span style={{ color: '#35E0FF' }}>.dev</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Quick navigation">
            {SCREENS.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="px-3 py-1.5 rounded-lg text-[14px] transition-colors hover:text-[#35E0FF]"
                style={{ color: '#9DB2C9', fontFamily: 'DM Sans' }}
              >
                {s.title}
              </Link>
            ))}
          </nav>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[14px] font-medium"
            style={{
              background: 'rgba(53,224,255,0.12)',
              border: '1px solid rgba(53,224,255,0.35)',
              color: '#35E0FF',
              fontFamily: 'Space Grotesk',
            }}
          >
            <Download size={14} aria-hidden />
            <span>Resume</span>
          </a>
        </div>
      </header>

      {/* Main Command Center */}
      <main className="relative z-10 flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col justify-between gap-8">
        {/* Top-left Identity + Hint */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[14px] mb-1" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
              // COMMAND CENTER · {stats?.totalRepos ?? 22} PUBLIC REPOS
            </p>
            <h1
              className="text-3xl sm:text-5xl font-bold tracking-tight"
              style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}
            >
              {PERSONAL.name}
            </h1>
            <p className="text-[15px] sm:text-[16px] mt-1.5 max-w-[600px]" style={{ color: '#9DB2C9' }}>
              Full Stack Developer | CSE Student — building zero-knowledge security tools, full-stack platforms, and data-driven systems.
            </p>
          </div>

          <p
            className="text-[14px] px-3.5 py-1.5 rounded-full self-start sm:self-end"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(53,224,255,0.22)',
              color: '#35E0FF',
              fontFamily: 'JetBrains Mono',
            }}
          >
            Choose a screen to explore.
          </p>
        </div>

        {/* Interactive Holographic Robot Command Center */}
        <div className="relative w-full max-w-[780px] mx-auto my-auto">
          <div className="relative rounded-3xl overflow-hidden border border-[#35E0FF]/25 shadow-[0_0_50px_rgba(53,224,255,0.12)]">
            <img
              src="/images/robot-hub.jpg"
              alt="Command Center Robot with clickable holographic portfolio screens"
              className="w-full h-auto block select-none"
            />

            {/* Clickable Holographic Hotspots matching each screen in the image */}
            {[
              { id: 'skills',       href: '/skills',       label: 'Skills',       style: { top: '14%', left: '61%', width: '16%', height: '13%' } },
              { id: 'domains',      href: '/domains',      label: 'Domains',      style: { top: '23%', left: '51%', width: '13%', height: '14%' } },
              { id: 'about',        href: '/about',        label: 'About',        style: { top: '31%', left: '58%', width: '16%', height: '18%' } },
              { id: 'projects',     href: '/projects',     label: 'Projects',     style: { top: '26%', left: '78%', width: '14%', height: '15%' } },
              { id: 'certificates', href: '/certificates', label: 'Certificates', style: { top: '44%', left: '84%', width: '13%', height: '14%' } },
              { id: 'journey',      href: '/journey',      label: 'Journey',      style: { top: '49%', left: '47%', width: '14%', height: '14%' } },
              { id: 'contact',      href: '/contact',      label: 'Contact',      style: { top: '64%', left: '71%', width: '14%', height: '12%' } },
            ].map((spot) => (
              <Link
                key={spot.id}
                href={spot.href}
                aria-label={`Open ${spot.label}`}
                title={`Open ${spot.label}`}
                style={spot.style}
                className="hidden md:block absolute rounded-xl transition-all duration-200 border border-transparent hover:border-[#35E0FF] hover:bg-[#35E0FF]/15 hover:shadow-[0_0_24px_rgba(53,224,255,0.45)] focus:outline-none focus:border-[#35E0FF]"
              />
            ))}
          </div>

          {/* Mobile tappable cards */}
          <div className="grid grid-cols-2 gap-2.5 mt-4 md:hidden">
            {SCREENS.map((screen) => {
              const Icon = screen.icon;
              return (
                <Link
                  key={screen.id}
                  href={screen.href}
                  className="rounded-xl p-3 flex items-center gap-2"
                  style={{
                    background: 'rgba(53,224,255,0.10)',
                    border: '1px solid rgba(53,224,255,0.35)',
                    color: '#F2F8FF',
                  }}
                >
                  <Icon size={16} color="#35E0FF" aria-hidden />
                  <span className="text-[14px] font-semibold" style={{ fontFamily: 'Space Grotesk' }}>
                    {screen.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <VedhaAssistant />
    </div>
  );
}
