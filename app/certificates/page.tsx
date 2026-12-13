'use client';

import { Award, ExternalLink } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { CERTIFICATES } from '@/app/lib/constants';

export default function CertificatesPage() {
  return (
    <CommandShell
      code="// CREDENTIALS"
      title="Certificates & Badges"
      subtitle="Verified technical certifications, internship excellence, and coursework."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            className="rounded-xl p-5 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(53,224,255,0.2)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Award size={18} color="#35E0FF" aria-hidden />
                <span className="text-[13px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
                  {cert.date}
                </span>
              </div>
              <h2 className="text-[16px] font-bold mb-1" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                {cert.title}
              </h2>
              <p className="text-[14px]" style={{ color: '#9DB2C9' }}>
                {cert.issuer} · {cert.platform}
              </p>
            </div>

            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium"
                style={{ color: '#35E0FF' }}
              >
                Verify Credential <ExternalLink size={14} aria-hidden />
              </a>
            )}
          </div>
        ))}
      </div>
    </CommandShell>
  );
}
