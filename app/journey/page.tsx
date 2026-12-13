'use client';

import CommandShell from '@/app/components/layout/CommandShell';
import { useTimeline } from '@/app/hooks/useApi';

export default function JourneyPage() {
  const { data: entries, isLoading } = useTimeline();

  return (
    <CommandShell
      code="// BUILD LOG"
      title="Engineering Journey"
      subtitle="Chronological milestones across education, internship, and shipped systems."
    >
      {isLoading ? (
        <p className="text-[15px]" style={{ color: '#9DB2C9' }}>Loading timeline...</p>
      ) : (
        <div className="relative pl-6 border-l-2 space-y-6" style={{ borderColor: 'rgba(53,224,255,0.35)' }}>
          {(entries ?? []).map((entry) => (
            <div key={entry.id} className="relative">
              <span
                className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full"
                style={{ background: '#35E0FF', boxShadow: '0 0 12px #35E0FF' }}
                aria-hidden
              />
              <div
                className="rounded-xl p-5"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(53,224,255,0.2)',
                }}
              >
                <p className="text-[13px] mb-1" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
                  {entry.date}
                </p>
                <h2 className="text-[17px] font-bold mb-1" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                  {entry.title}
                </h2>
                <p className="text-[14px] leading-relaxed" style={{ color: '#9DB2C9' }}>
                  {entry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </CommandShell>
  );
}
