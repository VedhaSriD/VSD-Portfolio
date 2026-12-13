'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTimeline } from '@/app/hooks/useApi';
import { getTimelineConfig } from '@/app/lib/utils';
import { TimelineItemSkeleton, EmptyState, ErrorState } from '@/app/components/ui/SkeletonCard';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';
import type { TimelineEntry } from '@/types';

function TimelineCard({ entry, isLeft, index }: { entry: TimelineEntry; isLeft: boolean; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const cfg    = getTimelineConfig(entry.type);

  return (
    <motion.article ref={ref}
      initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="p-5 rounded-2xl bg-white transition-all duration-300"
      style={{ border: `1px solid ${cfg.color}22`, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
      whileHover={{ y: -2, boxShadow: '0 6px 24px rgba(0,0,0,0.09)' } as object}
    >
      <p className="text-[11px] mb-2" style={{ color: cfg.color, fontFamily: 'JetBrains Mono' }}>{entry.date}</p>
      <h3 className="text-[14px] font-bold mb-1.5" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk' }}>{entry.title}</h3>
      <p className="text-[12px] leading-[1.7] mb-3" style={{ color: '#6B7280', fontFamily: 'DM Sans' }}>{entry.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {entry.tags.map((tag) => (
          <span key={tag} className="px-2 py-[3px] rounded-md text-[10px]"
            style={{ background: `${cfg.color}10`, border: `1px solid ${cfg.color}25`, color: cfg.color }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function TimelineNode({ entry, index }: { entry: TimelineEntry; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const cfg    = getTimelineConfig(entry.type);
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, scale: 0 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.08 + 0.2, duration: 0.4, ease: 'backOut' }}
      className="flex justify-center items-start pt-4" aria-hidden>
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-base z-10 bg-white"
        style={{ border: `2px solid ${cfg.color}44`, boxShadow: `0 0 0 4px ${cfg.color}12`, fontSize: 16 }}>
        {cfg.icon}
      </div>
    </motion.div>
  );
}

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(sectionRef, { once: true });
  const { data: entries, isLoading, error, refetch } = useTimeline();

  return (
    <SectionWrapper id="timeline" background="#F8F9FA" ariaLabel="Engineering journey">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="// Engineering Journey"
          heading="The Build Log"
          subheading="Projects shipped, concepts mastered, and milestones reached."
          center headingId="timeline-heading"
        />
        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-4 max-w-xl mx-auto">
            {Array.from({ length: 5 }).map((_, i) => <TimelineItemSkeleton key={i} />)}
          </div>
        ) : !entries || entries.length === 0 ? (
          <EmptyState icon="📅" title="Journey loading" description="Timeline entries appear after GitHub sync." />
        ) : (
          <>
            {/* Desktop */}
            <div ref={sectionRef} className="hidden md:block relative">
              <motion.div
                initial={{ scaleY: 0 }} animate={lineInView ? { scaleY: 1 } : {}}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 bottom-0 w-px"
                style={{ left: '50%', transform: 'translateX(-50%)', transformOrigin: 'top', background: 'linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.05))' }}
                aria-hidden />
              <div className="grid gap-10" style={{ gridTemplateColumns: '1fr 60px 1fr' }}>
                {entries.map((entry, i) => {
                  const isLeft = i % 2 === 0;
                  return isLeft ? (
                    <div key={entry.id} className="contents">
                      <TimelineCard entry={entry} isLeft index={i} />
                      <TimelineNode entry={entry} index={i} />
                      <div />
                    </div>
                  ) : (
                    <div key={entry.id} className="contents">
                      <div />
                      <TimelineNode entry={entry} index={i} />
                      <TimelineCard entry={entry} isLeft={false} index={i} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile */}
            <div className="flex flex-col gap-4 md:hidden">
              {entries.map((entry, i) => {
                const cfg = getTimelineConfig(entry.type);
                return (
                  <motion.div key={entry.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.07, duration: 0.5 }}
                    className="p-5 rounded-2xl bg-white"
                    style={{ border: `1px solid ${cfg.color}22`, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm bg-white"
                        style={{ border: `1px solid ${cfg.color}30` }} aria-hidden>{cfg.icon}</div>
                      <span className="text-[11px]" style={{ color: cfg.color, fontFamily: 'JetBrains Mono' }}>{entry.date}</span>
                    </div>
                    <h3 className="text-[14px] font-bold mb-1.5" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk' }}>{entry.title}</h3>
                    <p className="text-[12px] leading-[1.7] mb-2.5" style={{ color: '#6B7280' }}>{entry.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="px-2 py-[3px] rounded-md text-[10px]"
                          style={{ background: `${cfg.color}10`, border: `1px solid ${cfg.color}25`, color: cfg.color }}>{tag}</span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </SectionWrapper>
  );
}