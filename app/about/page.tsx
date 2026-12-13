'use client';

import { Download, GraduationCap, Briefcase, Trophy } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { PERSONAL_CONSTANTS } from '@/lib/constants';

export default function AboutPage() {
  const p = PERSONAL_CONSTANTS;
  return (
    <CommandShell
      code="// PROFILE"
      title="About Vedha Sri"
      subtitle="Computer Science Engineering student building full-stack, zero-knowledge, and ML systems."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Statement + Experience */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(53,224,255,0.18)' }}>
            <h2 className="text-[18px] font-bold mb-2" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
              Personal Statement
            </h2>
            <p className="text-[15px] leading-relaxed" style={{ color: '#9DB2C9' }}>
              {p.bio}
            </p>
            <a
              href="/resume.pdf"
              download
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[14px] font-semibold"
              style={{ background: '#35E0FF', color: '#050A14', fontFamily: 'Space Grotesk' }}
            >
              <Download size={15} aria-hidden /> Download Resume (PDF)
            </a>
          </div>

          <div className="rounded-xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(53,224,255,0.18)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Briefcase size={17} color="#35E0FF" aria-hidden />
              <h2 className="text-[18px] font-bold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                Experience
              </h2>
            </div>
            <p className="text-[16px] font-semibold" style={{ color: '#F2F8FF' }}>
              {p.experience.role} — {p.experience.company}
            </p>
            <p className="text-[14px] mt-0.5" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
              {p.experience.period} · Cert ID: {p.experience.certId} · {p.experience.award}
            </p>
            <p className="text-[14px] mt-2 leading-relaxed" style={{ color: '#9DB2C9' }}>
              {p.experience.summary}
            </p>
          </div>
        </div>

        {/* Right Column: Education + Achievements */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(53,224,255,0.18)' }}>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap size={17} color="#35E0FF" aria-hidden />
              <h2 className="text-[18px] font-bold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                Education
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[15px] font-semibold" style={{ color: '#F2F8FF' }}>{p.education.college}</p>
                <p className="text-[14px]" style={{ color: '#9DB2C9' }}>{p.education.degree}</p>
                <p className="text-[14px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
                  {p.education.year} · CGPA {p.education.cgpa}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="text-[15px] font-semibold" style={{ color: '#F2F8FF' }}>{p.secondaryEducation.college}</p>
                <p className="text-[14px]" style={{ color: '#9DB2C9' }}>{p.secondaryEducation.degree}</p>
                <p className="text-[14px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
                  {p.secondaryEducation.year} · Score {p.secondaryEducation.score}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(53,224,255,0.18)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Trophy size={17} color="#35E0FF" aria-hidden />
              <h2 className="text-[18px] font-bold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                Achievements
              </h2>
            </div>
            <ul className="space-y-2.5">
              {p.achievements.map((item) => (
                <li key={item} className="text-[14px] flex items-start gap-2" style={{ color: '#9DB2C9' }}>
                  <span className="text-[#35E0FF] mt-0.5">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </CommandShell>
  );
}
