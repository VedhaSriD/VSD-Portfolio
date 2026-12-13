'use client';

import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { PERSONAL } from '@/app/lib/constants';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
          name: String(fd.get('name') ?? ''),
          email: String(fd.get('email') ?? ''),
          subject: String(fd.get('subject') ?? ''),
          message: String(fd.get('message') ?? ''),
          website: String(fd.get('website') ?? ''),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? 'Failed to send message.');
        return;
      }
      setSubmitted(true);
      form.reset();
    } catch {
      setErrorMsg('Network error while sending message.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <CommandShell
      code="// DIRECT LINK"
      title="Contact Vedha Sri"
      subtitle="Send a message directly to dhangarvedha@gmail.com or connect via GitHub & LinkedIn."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          {[
            { icon: Mail, label: 'Email', value: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
            { icon: Phone, label: 'Phone', value: PERSONAL.phone, href: `tel:${PERSONAL.phone.replace(/\s/g, '')}` },
            { icon: Github, label: 'GitHub', value: 'github.com/VedhaSriD', href: PERSONAL.github },
            { icon: Linkedin, label: 'LinkedIn', value: 'vedha-sri-dumpati', href: PERSONAL.linkedin },
            { icon: MapPin, label: 'Location', value: PERSONAL.location, href: null },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl p-4 flex items-center gap-3"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(53,224,255,0.18)' }}
              >
                <Icon size={17} color="#35E0FF" aria-hidden />
                <div>
                  <p className="text-[12px]" style={{ color: '#9DB2C9' }}>{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[14px] font-medium" style={{ color: '#F2F8FF' }}>
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[14px] font-medium" style={{ color: '#F2F8FF' }}>{item.value}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-xl p-5 space-y-4"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(53,224,255,0.2)' }}
        >
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="c-name" className="block text-[14px] mb-1" style={{ color: '#9DB2C9' }}>Name</label>
              <input id="c-name" name="name" type="text" required placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-lg text-[14px] bg-white/5 border border-white/15 text-[#F2F8FF] outline-none focus:border-[#35E0FF]" />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-[14px] mb-1" style={{ color: '#9DB2C9' }}>Email</label>
              <input id="c-email" name="email" type="email" required placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg text-[14px] bg-white/5 border border-white/15 text-[#F2F8FF] outline-none focus:border-[#35E0FF]" />
            </div>
          </div>
          <div>
            <label htmlFor="c-subject" className="block text-[14px] mb-1" style={{ color: '#9DB2C9' }}>Subject</label>
            <input id="c-subject" name="subject" type="text" placeholder="Project or opportunity"
              className="w-full px-3.5 py-2.5 rounded-lg text-[14px] bg-white/5 border border-white/15 text-[#F2F8FF] outline-none focus:border-[#35E0FF]" />
          </div>
          <div>
            <label htmlFor="c-message" className="block text-[14px] mb-1" style={{ color: '#9DB2C9' }}>Message</label>
            <textarea id="c-message" name="message" rows={4} required placeholder="Write your message..."
              className="w-full px-3.5 py-2.5 rounded-lg text-[14px] bg-white/5 border border-white/15 text-[#F2F8FF] outline-none focus:border-[#35E0FF]" />
          </div>
          {errorMsg && <p className="text-[14px] text-red-400" role="alert">{errorMsg}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
            style={{ background: submitted ? '#10B981' : '#35E0FF', color: '#050A14', fontFamily: 'Space Grotesk' }}
          >
            {submitted ? (
              <><CheckCircle size={16} /> Message Sent!</>
            ) : loading ? (
              'Sending...'
            ) : (
              <><Send size={15} /> Send Message</>
            )}
          </button>
        </form>
      </div>
    </CommandShell>
  );
}
