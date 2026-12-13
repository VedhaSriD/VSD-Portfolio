'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useSkillsAnalytics } from '@/app/hooks/useApi';
import { fadeInLeft, fadeInRight } from '@/app/lib/utils';
import { SkillBarSkeleton, ErrorState } from '@/app/components/ui/SkeletonCard';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';
import type { Skill } from '@/types';

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[13px] font-medium" style={{ color: '#111111', fontFamily: 'DM Sans' }}>{skill.name}</span>
        <span className="text-[11px]" style={{ color: '#9CA3AF', fontFamily: 'JetBrains Mono' }}>{skill.level}%</span>
      </div>
      <div className="h-[6px] rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.08)' }}
        role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
        <motion.div className="h-full rounded-full" style={{ background: skill.color }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number; payload: { color: string } }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="px-3 py-2 rounded-lg text-[12px] bg-white"
      style={{ border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontFamily: 'Space Grotesk', color: '#111111' }}>
      <span style={{ color: d.payload.color }}>{d.name}</span>
      <span className="ml-2 font-bold">{d.value}%</span>
    </div>
  );
}

export default function SkillAnalytics() {
  const [activeTab, setActiveTab] = useState(0);
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { data, isLoading, error, refetch } = useSkillsAnalytics();

  const categories = data?.categories ?? [];
  const langDist   = data?.languageDistribution ?? [];
  const currentCat = categories[activeTab];

  return (
    <SectionWrapper id="skills" background="#FFFFFF" ariaLabel="Skill analytics">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="// Skill Intelligence"
          heading="Technology Proficiency"
          subheading="Aggregated from real project usage and GitHub repository data."
          headingId="skills-heading"
        />
        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : (
          <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left — skill bars */}
            <motion.div variants={fadeInLeft} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              <div className="flex flex-wrap gap-2 mb-8" role="tablist">
                {isLoading
                  ? Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="skeleton h-8 rounded-lg" style={{ width: 90 }} />
                    ))
                  : categories.map((cat, i) => (
                      <button key={cat.category} role="tab" aria-selected={activeTab === i}
                        onClick={() => setActiveTab(i)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all"
                        style={{
                          background: activeTab === i ? '#111111' : '#F4F4F5',
                          border:     `1px solid ${activeTab === i ? '#111111' : 'rgba(0,0,0,0.08)'}`,
                          color:      activeTab === i ? '#FFFFFF' : '#6B7280',
                          fontFamily: 'DM Sans', cursor: 'pointer',
                        }}>
                        <span aria-hidden>{cat.icon}</span> {cat.category}
                      </button>
                    ))
                }
              </div>

              <AnimatePresence mode="wait">
                {isLoading ? (
                  <div key="sk">{Array.from({ length: 5 }).map((_, i) => <SkillBarSkeleton key={i} />)}</div>
                ) : currentCat ? (
                  <motion.div key={activeTab}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} role="tabpanel">
                    {currentCat.skills.map((skill, i) => (
                      <SkillBar key={skill.name} skill={skill} delay={i * 0.08} />
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>

            {/* Right — donut + insights */}
            <motion.div variants={fadeInRight} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="flex flex-col gap-4">
              <div className="bg-white rounded-[20px] p-6"
                style={{ border: '1px solid rgba(0,0,0,0.07)', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
                <p className="text-[14px] font-semibold mb-1" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk' }}>
                  Language Distribution
                </p>
                <p className="text-[12px] mb-5" style={{ color: '#9CA3AF' }}>Across all repositories</p>
                {isLoading ? (
                  <div className="skeleton h-[130px] w-[130px] rounded-full" />
                ) : (
                  <div className="flex items-center gap-6">
                    <div className="w-[130px] h-[130px] flex-shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={langDist} cx="50%" cy="50%" innerRadius={38} outerRadius={60}
                            paddingAngle={3} dataKey="percentage">
                            {langDist.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      {langDist.map((lang) => (
                        <div key={lang.name} className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-[3px] flex-shrink-0"
                              style={{ background: lang.color }} aria-hidden />
                            <span className="text-[12px]" style={{ color: '#6B7280' }}>{lang.name}</span>
                          </div>
                          <span className="text-[12px] font-bold"
                            style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk' }}>{lang.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '9+',   label: 'Systems Built',  color: '#FF6B6B' },
                  { value: '6+',   label: 'Technologies',   color: '#8B5CF6' },
                  { value: '8.27', label: 'CGPA / 10',      color: '#10B981' },
                  { value: '5+',   label: 'Domains',        color: '#F59E0B' },
                ].map(({ value, label, color }) => (
                  <div key={label} className="bg-white rounded-2xl px-4 py-3.5"
                    style={{ border: '1px solid rgba(0,0,0,0.07)', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>
                    <div className="text-[20px] font-bold mb-0.5" style={{ color, fontFamily: 'Space Grotesk' }}>{value}</div>
                    <div className="text-[12px]" style={{ color: '#6B7280' }}>{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}