import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Variants } from 'framer-motion';
import type { ProjectDomain, ProjectStatus, ComplexityLevel, TimelineType } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Domain colors (coral-indigo theme) ──────────────────
export const DOMAIN_COLORS: Record<ProjectDomain, string> = {
  'AI / ML':         '#C084FC',
  'Full Stack':      '#FF6B6B',
  'Backend':         '#34D399',
  'Databases':       '#F59E0B',
  'Automation':      '#67E8F9',
  'APIs':            '#FF8E53',
  'Developer Tools': '#94A3B8',
  'IoT':             '#86EFAC',
  'Frontend':        '#FF6B6B',
  'OS Concepts':     '#34D399',
  'Data Viz':        '#F59E0B',
  'Algorithms':      '#A5B4FC',
  'Systems':         '#67E8F9',
  'Other':           '#4B5563',
};

export const STATUS_CONFIG: Record<ProjectStatus, { label: string; color: string; bg: string; pulse: boolean }> = {
  active:    { label: 'Active',    color: '#34D399', bg: 'rgba(52,211,153,0.09)',   pulse: true  },
  completed: { label: 'Completed', color: '#94A3B8', bg: 'rgba(148,163,184,0.09)', pulse: false },
  archived:  { label: 'Archived',  color: '#F59E0B', bg: 'rgba(245,158,11,0.09)',  pulse: false },
};

export const COMPLEXITY_COLORS: Record<ComplexityLevel, string> = {
  Junior:       '#34D399',
  Intermediate: '#A5B4FC',
  Advanced:     '#FF6B6B',
  Senior:       '#FF6B6B',
};

export const TIMELINE_CONFIG: Record<TimelineType, { color: string; icon: string; bg: string }> = {
  project:     { color: '#FF6B6B', icon: '📁', bg: 'rgba(255,107,107,0.1)'  },
  learning:    { color: '#A5B4FC', icon: '📖', bg: 'rgba(165,180,252,0.1)'  },
  achievement: { color: '#34D399', icon: '🏆', bg: 'rgba(52,211,153,0.1)'   },
  milestone:   { color: '#34D399', icon: '🚀', bg: 'rgba(52,211,153,0.1)'   },
};

// ── Framer Motion variants ───────────────────────────────
export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeInLeft: Variants = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeInRight: Variants = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.82 },
  visible: { opacity: 1, scale: 1,    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

export const staggerFast: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07 } },
};

// ── Helpers ──────────────────────────────────────────────
export function getDomainColor(domain: string): string {
  return DOMAIN_COLORS[domain as ProjectDomain] ?? '#4B5563';
}

export function getStatusConfig(status: string) {
  return STATUS_CONFIG[status as ProjectStatus] ?? STATUS_CONFIG.completed;
}

export function getComplexityColor(cx: string): string {
  return COMPLEXITY_COLORS[cx as ComplexityLevel] ?? '#F0F0F0';
}

export function getTimelineConfig(type: string) {
  return TIMELINE_CONFIG[type as TimelineType] ?? TIMELINE_CONFIG.project;
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}
