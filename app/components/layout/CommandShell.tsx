'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Terminal } from 'lucide-react';
import VedhaAssistant from '@/app/components/assistant/VedhaAssistant';

const COMMAND_LINKS = [
  { href: '/', label: 'Hub' },
  { href: '/about', label: 'About' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/journey', label: 'Journey' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/domains', label: 'Domains' },
  { href: '/contact', label: 'Contact' },
] as const;

interface CommandShellProps {
  title: string;
  subtitle?: string;
  code?: string;
  children: React.ReactNode;
}

export default function CommandShell({ title, subtitle, code = '// SECTION', children }: CommandShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pathname !== '/') {
        router.push('/');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pathname, router]);

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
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
      {/* Soft cyan & violet ambient glow */}
      <div
        className="fixed -top-40 right-0 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(53,224,255,0.10) 0%, transparent 70%)' }}
        aria-hidden
      />
      <div
        className="fixed bottom-0 -left-40 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }}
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

          <nav className="hidden md:flex items-center gap-1" aria-label="Command Center navigation">
            {COMMAND_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-lg text-[14px] transition-colors"
                  style={{
                    color: active ? '#35E0FF' : '#9DB2C9',
                    background: active ? 'rgba(53,224,255,0.10)' : 'transparent',
                    fontFamily: 'DM Sans',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[14px] font-medium transition-colors"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(53,224,255,0.28)',
              color: '#35E0FF',
              fontFamily: 'JetBrains Mono',
            }}
          >
            <ArrowLeft size={14} aria-hidden />
            <span>Hub</span>
          </Link>
        </div>
      </header>

      {/* Main Holographic Glass Panel */}
      <main className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <motion.div
          initial={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: shouldReduce ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl p-6 sm:p-8"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(53,224,255,0.24)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 0 40px rgba(53,224,255,0.08)',
          }}
        >
          {/* Thin corner brackets */}
          <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#35E0FF] rounded-tl-2xl pointer-events-none" aria-hidden />
          <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#35E0FF] rounded-tr-2xl pointer-events-none" aria-hidden />
          <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#35E0FF] rounded-bl-2xl pointer-events-none" aria-hidden />
          <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#35E0FF] rounded-br-2xl pointer-events-none" aria-hidden />

          <div className="mb-8 pb-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p className="text-[14px] mb-1" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
                {code}
              </p>
              <h1 className="text-2xl sm:text-4xl font-bold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                {title}
              </h1>
              {subtitle && (
                <p className="text-[15px] mt-1.5" style={{ color: '#9DB2C9', fontFamily: 'DM Sans' }}>
                  {subtitle}
                </p>
              )}
            </div>
            <span className="text-[14px]" style={{ color: '#9DB2C9', fontFamily: 'JetBrains Mono' }}>
              Press Esc to return
            </span>
          </div>

          {children}
        </motion.div>
      </main>

      <VedhaAssistant />
    </div>
  );
}
