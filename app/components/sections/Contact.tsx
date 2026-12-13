'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react';
import { PERSONAL } from '@/app/lib/constants';
import { fadeInLeft, fadeInRight } from '@/app/lib/utils';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';

const CONTACTS = [
  { icon: Mail,     label: 'Email',    value: PERSONAL.email,              href: `mailto:${PERSONAL.email}`,                    color: '#FF6B6B', bg: 'rgba(255,107,107,0.08)' },
  { icon: Phone,    label: 'Phone',    value: PERSONAL.phone,              href: `tel:${PERSONAL.phone.replace(/\s/g,'')}`,      color: '#10B981', bg: 'rgba(16,185,129,0.08)'  },
  { icon: Github,   label: 'GitHub',   value: 'github.com/VedhaSriD',      href: PERSONAL.github,                               color: '#111111', bg: 'rgba(0,0,0,0.05)'       },
  { icon: Linkedin, label: 'LinkedIn', value: 'vedha-sri-dumpati',         href: PERSONAL.linkedin,                             color: '#0A66C2', bg: 'rgba(10,102,194,0.08)'  },
  { icon: MapPin,   label: 'Location', value: PERSONAL.location,           href: null,                                          color: '#8B5CF6', bg: 'rgba(139,92,246,0.08)'  },
] as const;

const INPUT_STYLE: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: 10,
  background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.1)',
  color: '#111111', fontSize: 13, fontFamily: 'DM Sans, sans-serif', outline: 'none',
  transition: 'border-color 0.22s, box-shadow 0.22s',
};

function ContactForm() {
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg,  setErrorMsg]  = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setLoading(true);
    setErrorMsg(null);
    setSubmitted(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:    String(fd.get('name') ?? ''),
          email:   String(fd.get('email') ?? ''),
          subject: String(fd.get('subject') ?? ''),
          message: String(fd.get('message') ?? ''),
          website: String(fd.get('website') ?? ''),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? 'Failed to send message. Please try again.');
        return;
      }
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setErrorMsg('Network error while sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Honeypot field for basic spam protection */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
        {(['Name', 'Email'] as const).map((f) => (
          <div key={f}>
            <label className="block text-[12px] mb-1.5 font-medium" style={{ color: '#6E6259', fontFamily: 'DM Sans' }}
              htmlFor={`cf-${f.toLowerCase()}`}>{f}</label>
            <input id={`cf-${f.toLowerCase()}`} name={f.toLowerCase()} type={f === 'Email' ? 'email' : 'text'}
              placeholder={`Your ${f.toLowerCase()}`} required style={INPUT_STYLE}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#6F4E37'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(111,78,55,0.1)'; }}
              onBlur={(e)  => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';  e.currentTarget.style.boxShadow = 'none'; }}
              autoComplete={f === 'Email' ? 'email' : 'name'} />
          </div>
        ))}
      </div>
      <div className="mb-3.5">
        <label className="block text-[12px] mb-1.5 font-medium" style={{ color: '#6E6259', fontFamily: 'DM Sans' }}
          htmlFor="cf-subject">Subject</label>
        <input id="cf-subject" name="subject" type="text" placeholder="What would you like to discuss?" style={INPUT_STYLE}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#6F4E37'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(111,78,55,0.1)'; }}
          onBlur={(e)  => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';  e.currentTarget.style.boxShadow = 'none'; }} />
      </div>
      {errorMsg && (
        <p className="mb-3 text-[12px] font-medium" style={{ color: '#B91C1C' }} role="alert">
          {errorMsg}
        </p>
      )}
      <div className="mb-5">
        <label className="block text-[12px] mb-1.5 font-medium" style={{ color: '#6B7280', fontFamily: 'DM Sans' }}
          htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={4} required placeholder="Describe your project, opportunity, or question..."
          style={{ ...INPUT_STYLE, resize: 'none' }}
          onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.3)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,0,0,0.05)'; }}
          onBlur={(e)  => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';  e.currentTarget.style.boxShadow = 'none'; }} />
      </div>
      <motion.button type="submit" disabled={loading || submitted}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[13px] font-semibold"
        style={{
          background: submitted ? '#10B981' : '#111111',
          color: '#FFFFFF', fontFamily: 'Space Grotesk', border: 'none',
          cursor: loading ? 'wait' : 'pointer',
        }}
        whileHover={!loading && !submitted ? { background: '#333333' } : {}}
        whileTap={!loading && !submitted ? { scale: 0.98 } : {}}>
        {submitted ? (
          <><CheckCircle size={14} aria-hidden /> Sent! I&apos;ll reply soon.</>
        ) : loading ? (
          <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden /> Sending...</>
        ) : (
          <><Send size={14} aria-hidden /> Send Message</>
        )}
      </motion.button>
    </form>
  );
}

export default function Contact() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="contact" background="#F1F3F5" ariaLabel="Contact">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader label="// Contact" heading="Let's Build Something"
          subheading="Open to internships, project collaborations, and technical conversations." center headingId="contact-heading" />

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-[900px] mx-auto">
          {/* Info */}
          <motion.div variants={fadeInLeft} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <div className="flex flex-col gap-2.5">
              {CONTACTS.map(({ icon: Icon, label, value, href, color, bg }) => {
                const inner = (
                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white transition-all"
                    style={{ border: '1px solid rgba(0,0,0,0.07)', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>
                    <div className="w-10 h-10 rounded-[11px] flex items-center justify-center flex-shrink-0"
                      style={{ background: bg }} aria-hidden>
                      <Icon size={17} color={color} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] mb-0.5" style={{ color: '#9CA3AF', fontFamily: 'DM Sans' }}>{label}</p>
                      <p className="text-[13px] font-semibold truncate" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk' }}>{value}</p>
                    </div>
                  </div>
                );
                return href ? (
                  <motion.a key={label} href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ x: 4 }} aria-label={`${label}: ${value}`}>{inner}</motion.a>
                ) : <div key={label}>{inner}</div>;
              })}
            </div>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl mt-3 bg-white"
              style={{ border: '1px solid rgba(16,185,129,0.2)', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>
              <span className="w-2 h-2 rounded-full flex-shrink-0 pulse-dot" style={{ background: '#10B981' }} aria-hidden />
              <p className="text-[13px]" style={{ color: '#10B981', fontFamily: 'DM Sans' }}>
                Open to internships &amp; projects from 2025
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeInRight} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <div className="bg-white rounded-[20px] p-6"
              style={{ border: '1px solid rgba(0,0,0,0.07)', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}