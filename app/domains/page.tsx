'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Orbit, ArrowUpRight } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { useDomains, useProjects } from '@/app/hooks/useApi';

export default function DomainsPage() {
  const { data: domains, isLoading } = useDomains();
  const [selected, setSelected] = useState<string | null>(null);
  const { data: projects } = useProjects();

  const activeDomain = selected ?? domains?.[0]?.label ?? null;

  return (
    <CommandShell
      code="// DOMAIN ORBIT"
      title="Engineering Domains"
      subtitle="Select a domain node to inspect its repositories."
    >
      {isLoading ? (
        <p className="text-[15px]" style={{ color: '#9DB2C9' }}>Loading domains...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {(domains ?? []).map((d) => {
              const isActive = activeDomain === d.label;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelected(d.label)}
                  className="text-left rounded-xl p-4 transition-all cursor-pointer flex items-center justify-between"
                  style={{
                    background: isActive ? 'rgba(53,224,255,0.12)' : 'rgba(255,255,255,0.04)',
                    border: isActive ? '1px solid #35E0FF' : '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Orbit size={16} color="#35E0FF" aria-hidden />
                    <span className="text-[15px] font-semibold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                      {d.label}
                    </span>
                  </div>
                  <span className="text-[14px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
                    {d.projectCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 space-y-3">
            {(projects ?? [])
              .filter((p) => !activeDomain || p.domain === activeDomain)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="block rounded-xl p-4 transition-all hover:border-[#35E0FF]"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(53,224,255,0.2)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[16px] font-bold" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                      {p.title}
                    </h3>
                    <ArrowUpRight size={16} color="#35E0FF" aria-hidden />
                  </div>
                  <p className="text-[14px] mt-1" style={{ color: '#9DB2C9' }}>
                    {p.tagline}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      )}
    </CommandShell>
  );
}
