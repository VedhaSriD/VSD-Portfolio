'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn, staggerContainer, fadeInUp } from '@/app/lib/utils';

interface SectionWrapperProps {
  id: string; children: React.ReactNode;
  className?: string; background?: string;
  dividerColor?: string; ariaLabel?: string;
}

export default function SectionWrapper({ id, children, className, background = '#F8F9FA', dividerColor, ariaLabel }: SectionWrapperProps) {
  return (
    <section id={id} className={cn('relative py-28 overflow-hidden', className)}
      style={{ background }} aria-label={ariaLabel}>
      <div className="section-divider"
        style={dividerColor ? { background:`linear-gradient(90deg,transparent,${dividerColor},transparent)` } : undefined}
        aria-hidden />
      {children}
    </section>
  );
}

export function SectionHeader({ label, heading, subheading, center=false, labelColor, headingId }: {
  label: string; heading: string; subheading?: string;
  center?: boolean; labelColor?: string; headingId?: string;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <motion.div ref={ref} variants={staggerContainer} initial="hidden" animate={inView?'visible':'hidden'}
      className={cn('mb-14', center && 'text-center')}>
      <motion.p variants={fadeInUp} className="section-label mb-2.5"
        style={labelColor ? { color:labelColor } : undefined}>
        {label}
      </motion.p>
      <motion.h2 id={headingId} variants={fadeInUp}
        className="text-[clamp(26px,3.5vw,40px)] font-bold mb-3" style={{ color:'#0A0A0A' }}>
        {heading}
      </motion.h2>
      {subheading && (
        <motion.p variants={fadeInUp}
          className={cn('text-[14px] leading-[1.8]', center && 'max-w-[480px] mx-auto')}
          style={{ color:'#6B7280', fontFamily:'DM Sans' }}>
          {subheading}
        </motion.p>
      )}
    </motion.div>
  );
}