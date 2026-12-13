'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL } from '@/app/lib/constants';
import { useActiveSection } from '@/app/hooks/useActiveSection';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.href.slice(1)));

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300"
        style={{
          background:    scrolled ? 'rgba(248,249,250,0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom:  scrolled ? '1px solid rgba(0,0,0,0.07)' : 'none',
        }}
        aria-label="Main navigation"
      >
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5" aria-label="Home">
            <div
              className="w-8 h-8 rounded-[9px] flex items-center justify-center relative flex-shrink-0"
              style={{ background: '#111111', border: '1px solid rgba(0,0,0,0.15)' }}
              aria-hidden
            >
              <Terminal size={14} color="#FFFFFF" />
              <span className="absolute top-[3px] right-[3px] w-[6px] h-[6px] rounded-full pulse-dot"
                style={{ background: '#10B981' }} aria-hidden />
            </div>
            <span style={{ fontFamily: 'Space Grotesk', fontSize: 14, fontWeight: 700, color: '#0A0A0A' }}>
              {PERSONAL.initials}
              <span style={{ color: '#6B7280', fontWeight: 400 }}>.dev</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-[2px]">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = active === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  className="relative px-3 py-1.5 text-[13px] rounded-lg transition-colors duration-200"
                  style={{ color: isActive ? '#111111' : '#6B7280', fontFamily: 'DM Sans', fontWeight: isActive ? 600 : 400 }}
                  onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = '#111111'; }}
                  onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = '#6B7280'; }}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.08)' }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[9px] text-[13px] font-semibold transition-all"
            style={{ color: '#FFFFFF', background: '#111111', fontFamily: 'Space Grotesk', border: '1px solid #111111' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#333333'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#111111'; }}
          >
            <Mail size={13} aria-hidden /> Contact
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ color: '#6B7280' }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden px-4 pb-4 pt-3"
            style={{ background: 'rgba(248,249,250,0.98)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,0,0,0.07)' }}
            role="menu"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  role="menuitem"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-3 rounded-xl text-[13px] font-medium"
                  style={{
                    color: active === href.slice(1) ? '#111111' : '#6B7280',
                    background: active === href.slice(1) ? 'rgba(0,0,0,0.05)' : 'transparent',
                    fontFamily: 'DM Sans',
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </motion.a>
              ))}
              <a href="#contact" className="btn-primary mt-2 justify-center" onClick={() => setMenuOpen(false)}>
                Get in Touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}