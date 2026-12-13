'use client';

import { motion } from 'framer-motion';
import { Terminal, Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import { PERSONAL, NAV_LINKS } from '@/app/lib/constants';

export default function Footer() {
  return (
    <footer style={{ background:'#F1F3F5', borderTop:'1px solid rgba(0,0,0,0.07)', padding:'56px 0 26px' }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-[9px] flex items-center justify-center relative"
                style={{ background:'#111111', border:'1px solid rgba(0,0,0,0.15)' }} aria-hidden>
                <Terminal size={14} color="#FFFFFF" />
                <span className="absolute top-[3px] right-[3px] w-[6px] h-[6px] rounded-full pulse-dot"
                  style={{ background:'#10B981' }} aria-hidden />
              </div>
              <span style={{ fontFamily:'Space Grotesk', fontSize:14, fontWeight:700, color:'#0A0A0A' }}>
                {PERSONAL.name}
              </span>
            </div>
            <p className="text-[13px] leading-[1.7] mb-5 max-w-[230px]" style={{ color:'#6B7280', fontFamily:'DM Sans' }}>
              Full Stack Developer & CSE Student. Building systems that matter.
            </p>
            <div className="flex gap-2.5">
              {[
                { href:PERSONAL.github,   Icon:Github,   label:'GitHub'   },
                { href:PERSONAL.linkedin, Icon:Linkedin, label:'LinkedIn' },
                { href:`mailto:${PERSONAL.email}`, Icon:Mail, label:'Email' },
              ].map(({ href, Icon, label }) => (
                <motion.a key={label} href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-9 h-9 rounded-[9px] flex items-center justify-center transition-all"
                  style={{ background:'#FFFFFF', border:'1px solid rgba(0,0,0,0.09)', color:'#6B7280', boxShadow:'0 1px 4px rgba(0,0,0,0.05)' }}
                  whileHover={{ borderColor:'rgba(0,0,0,0.2)', color:'#111111' }}
                  aria-label={label}>
                  <Icon size={15} aria-hidden />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label mb-4" style={{ fontSize:10 }}>Navigation</p>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map(({ href, label }) => (
                <a key={href} href={href} className="text-[13px] transition-colors"
                  style={{ color:'#6B7280', fontFamily:'DM Sans', textDecoration:'none' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#111111')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#6B7280')}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label mb-4" style={{ fontSize:10 }}>System Status</p>
            <div className="flex flex-col gap-2.5">
              {[
                { label:'Portfolio Engine', value:'v2.0.0',      color:'#10B981' },
                { label:'GitHub Sync',      value:'Operational', color:'#10B981' },
                { label:'AI Classifier',    value:'Online',      color:'#10B981' },
                { label:'Last Update',      value:'Just now',    color:'#FF6B6B' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-[12px]" style={{ color:'#6B7280', fontFamily:'DM Sans' }}>{label}</span>
                  <span className="text-[11px]" style={{ color, fontFamily:'JetBrains Mono' }}>● {value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr style={{ border:'none', borderTop:'1px solid rgba(0,0,0,0.07)', marginBottom:20 }} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] flex items-center gap-1.5" style={{ color:'#9CA3AF', fontFamily:'DM Sans' }}>
            Built with <Heart size={11} color="#FF6B6B" fill="#FF6B6B" aria-hidden /> by {PERSONAL.name}
          </p>
          <div className="flex items-center gap-3.5">
            <span className="text-[11px]" style={{ color:'#D1D5DB', fontFamily:'JetBrains Mono' }}>
              Next.js 15 · TypeScript · Framer Motion
            </span>
            <motion.button
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background:'#FFFFFF', border:'1px solid rgba(0,0,0,0.09)', color:'#6B7280', cursor:'pointer' }}
              onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
              whileHover={{ borderColor:'rgba(0,0,0,0.2)', color:'#111111' }}
              whileTap={{ scale:0.92 }}
              aria-label="Back to top">
              <ArrowUp size={13} aria-hidden />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}