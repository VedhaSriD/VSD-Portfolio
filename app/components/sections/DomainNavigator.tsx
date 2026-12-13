'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useDomains } from '@/app/hooks/useApi';
import { staggerContainer, scaleIn } from '@/app/lib/utils';
import { DomainCardSkeleton, EmptyState, ErrorState } from '@/app/components/ui/SkeletonCard';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';
import type { Domain } from '@/types';

function DomainButton({ domain, isActive, onEnter, onLeave, onClick }: {
  domain: Domain; isActive: boolean;
  onEnter: () => void; onLeave: () => void; onClick: () => void;
}) {
  return (
    <motion.button variants={scaleIn}
      className="relative flex flex-col items-start w-full p-4 rounded-2xl text-left transition-all duration-250 bg-white"
      style={{
        border:     `1px solid ${isActive ? domain.color + '40' : 'rgba(0,0,0,0.07)'}`,
        boxShadow:  isActive ? `0 4px 20px ${domain.color}18, 0 1px 6px rgba(0,0,0,0.06)` : '0 1px 6px rgba(0,0,0,0.05)',
        background: isActive ? `${domain.color}05` : '#FFFFFF',
      }}
      onMouseEnter={onEnter} onMouseLeave={onLeave} onClick={onClick}
      whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
      aria-pressed={isActive} aria-label={`${domain.label} — ${domain.projectCount} projects`}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 text-lg transition-all duration-250"
        style={{ background: isActive ? `${domain.color}15` : '#F4F4F5', border: `1px solid ${isActive ? domain.color + '30' : 'rgba(0,0,0,0.07)'}` }}
        aria-hidden>{domain.icon}</div>
      <span className="text-[13px] font-semibold mb-0.5 block"
        style={{ fontFamily: 'Space Grotesk', color: isActive ? domain.color : '#0A0A0A' }}>{domain.label}</span>
      <span className="text-[11px]" style={{ color: '#9CA3AF' }}>
        {domain.projectCount} project{domain.projectCount !== 1 ? 's' : ''}
      </span>
      <AnimatePresence>
        {isActive && (
          <motion.span layoutId="domain-dot"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}
            className="absolute top-3 right-3 w-[7px] h-[7px] rounded-full"
            style={{ background: domain.color }} transition={{ type: 'spring', bounce: 0.3 }} aria-hidden />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function DetailPanel({ domain }: { domain: Domain }) {
  return (
    <motion.div key={domain.id}
      initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl p-6 h-full"
      style={{ border: `1px solid ${domain.color}25`, boxShadow: `0 4px 24px ${domain.color}12, 0 1px 8px rgba(0,0,0,0.06)` }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-[42px] h-[42px] rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `${domain.color}12` }} aria-hidden>{domain.icon}</div>
        <div>
          <h3 className="text-[17px] font-bold" style={{ fontFamily: 'Space Grotesk', color: domain.color }}>{domain.label}</h3>
          <span className="text-[11px]" style={{ color: '#9CA3AF' }}>{domain.projectCount} project{domain.projectCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
      <p className="text-[13px] leading-[1.75] mb-4" style={{ color: '#6B7280', fontFamily: 'DM Sans' }}>{domain.description}</p>
      <div className="text-[11px] px-3 py-2 rounded-lg mb-4"
        style={{ background: `${domain.color}08`, border: `1px solid ${domain.color}18`, color: domain.color, fontFamily: 'JetBrains Mono' }}>
        // {domain.focus}
      </div>
      <div className="flex flex-wrap gap-2 mb-5">
        {domain.technologies.map((t) => (
          <span key={t} className="px-2.5 py-1 rounded-lg text-[11px]"
            style={{ background: '#F4F4F5', border: '1px solid rgba(0,0,0,0.07)', color: '#6B7280' }}>{t}</span>
        ))}
      </div>
      <motion.a href="#projects" className="inline-flex items-center gap-1.5 text-[13px] font-semibold"
        style={{ color: domain.color, fontFamily: 'Space Grotesk' }} whileHover={{ x: 4 }}>
        Explore projects <ArrowRight size={13} aria-hidden />
      </motion.a>
    </motion.div>
  );
}

function Placeholder() {
  return (
    <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-[260px] rounded-2xl"
      style={{ border: '1px dashed rgba(0,0,0,0.1)', background: 'rgba(0,0,0,0.02)' }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
        style={{ background: '#F4F4F5' }} aria-hidden>🌐</div>
      <p className="text-[13px]" style={{ color: '#9CA3AF', fontFamily: 'DM Sans' }}>Hover a domain to explore</p>
    </motion.div>
  );
}

export default function DomainNavigator() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned,  setPinned]  = useState<string | null>(null);
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { data: domains, isLoading, error, refetch } = useDomains();
  const selected = (domains ?? []).find((d) => d.id === (pinned ?? hovered));

  return (
    <SectionWrapper id="domains" background="#F8F9FA" ariaLabel="Engineering domains">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader label="// Engineering Domains" heading="What I Build"
          subheading="Hover or click a domain to explore its technologies, focus area, and related systems."
          headingId="domains-heading" />
        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : (
          <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-9 items-start">
            <motion.div variants={staggerContainer} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="list">
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => <DomainCardSkeleton key={i} />)
                : (domains ?? []).map((domain) => {
                    const isActive = pinned === domain.id || hovered === domain.id;
                    return (
                      <div key={domain.id} role="listitem">
                        <DomainButton domain={domain} isActive={isActive}
                          onEnter={() => { if (!pinned) setHovered(domain.id); }}
                          onLeave={() => { if (!pinned) setHovered(null); }}
                          onClick={() => setPinned((p) => p === domain.id ? null : domain.id)} />
                      </div>
                    );
                  })
              }
            </motion.div>
            <div className="relative min-h-[260px]" role="region" aria-live="polite">
              <AnimatePresence mode="wait">
                {selected ? <DetailPanel domain={selected} /> : <Placeholder />}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}