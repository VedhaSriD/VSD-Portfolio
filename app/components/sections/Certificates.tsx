'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { CERTIFICATES } from '@/app/lib/constants';
import { staggerContainer, fadeInUp } from '@/app/lib/utils';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';

export default function Certificates() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="certificates" background="linear-gradient(180deg,#0C0C16 0%,#08080F 100%)" ariaLabel="Certificates and achievements">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="// Certificates & Achievements"
          heading="Credentials"
          subheading="Completed programs in engineering, AI, and emerging technologies."
          headingId="certs-heading"
        />

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {CERTIFICATES.map((cert, i) => (
            <motion.div
              key={cert.id}
              variants={fadeInUp}
              className="group flex items-center gap-3.5 p-4 rounded-xl transition-all duration-250"
              style={{
                background:    'rgba(15,15,26,0.88)',
                border:        '1px solid rgba(240,240,240,0.07)',
                backdropFilter: 'blur(8px)',
              }}
              whileHover={{ x: 4, borderColor: `${cert.color}30` } as object}
            >
              {/* Color accent bar */}
              <div className="w-1 rounded-full flex-shrink-0 self-stretch min-h-[36px]"
                style={{ background: cert.color }} aria-hidden />

              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold truncate"
                  style={{ color: '#F0F0F0', fontFamily: 'Space Grotesk' }}>
                  {cert.title}
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: '#6B7280', fontFamily: 'DM Sans' }}>
                  {cert.issuer} · {cert.platform} · {cert.date}
                </div>
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  style={{
                    background: `${cert.color}12`,
                    border:     `1px solid ${cert.color}25`,
                    color:      cert.color,
                  }}
                  aria-label={`Verify ${cert.title}`}
                >
                  <ExternalLink size={10} aria-hidden /> Verify
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
