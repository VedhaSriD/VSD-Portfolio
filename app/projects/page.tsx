'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import CommandShell from '@/app/components/layout/CommandShell';
import { useProjects, useFeaturedProjects } from '@/app/hooks/useApi';

export default function ProjectsPage() {
  const { data: featured } = useFeaturedProjects();
  const { data: allProjects, isLoading } = useProjects({ sort: 'featured' });
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('All');

  const domains = useMemo(() => {
    const set = new Set<string>(['All']);
    (allProjects ?? []).forEach((p) => set.add(p.domain));
    return Array.from(set);
  }, [allProjects]);

  const filtered = useMemo(() => {
    return (allProjects ?? []).filter((p) => {
      if (domain !== 'All' && p.domain !== domain) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allProjects, domain, search]);

  return (
    <CommandShell
      code="// SYSTEMS ARCHIVE"
      title="Projects & Featured Systems"
      subtitle="Click any project to open it in the holographic inspector."
    >
      {/* Featured 3 */}
      {(featured ?? []).length > 0 && (
        <div className="mb-8">
          <h2 className="text-[15px] uppercase tracking-wider mb-3" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>
            Featured Systems
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(featured ?? []).map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="rounded-xl p-5 transition-all hover:border-[#35E0FF] flex flex-col justify-between"
                style={{ background: 'rgba(53,224,255,0.07)', border: '1px solid rgba(53,224,255,0.28)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[12px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>{p.domain}</span>
                    <ArrowUpRight size={16} color="#35E0FF" aria-hidden />
                  </div>
                  <h3 className="text-[18px] font-bold mb-1.5" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                    {p.title}
                  </h3>
                  <p className="text-[14px] line-clamp-3" style={{ color: '#9DB2C9' }}>
                    {p.tagline}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.techStack.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-[12px]" style={{ background: 'rgba(255,255,255,0.08)', color: '#F2F8FF' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Search + Domain Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9DB2C9]" aria-hidden />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or stack..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-[14px] bg-white/5 border border-white/15 text-[#F2F8FF] outline-none focus:border-[#35E0FF]"
          />
        </div>
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          aria-label="Filter by domain"
          className="px-4 py-2.5 rounded-xl text-[14px] bg-[#0A1830] border border-white/15 text-[#F2F8FF] outline-none focus:border-[#35E0FF]"
        >
          {domains.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {/* All Projects Grid */}
      {isLoading ? (
        <p className="text-[15px]" style={{ color: '#9DB2C9' }}>Loading repositories...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="rounded-xl p-5 transition-all hover:border-[#35E0FF] flex flex-col justify-between"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[12px]" style={{ color: '#35E0FF', fontFamily: 'JetBrains Mono' }}>{p.domain}</span>
                  <ArrowUpRight size={15} color="#35E0FF" aria-hidden />
                </div>
                <h3 className="text-[16px] font-bold mb-1.5" style={{ color: '#F2F8FF', fontFamily: 'Space Grotesk' }}>
                  {p.title}
                </h3>
                <p className="text-[14px] line-clamp-2" style={{ color: '#9DB2C9' }}>
                  {p.tagline}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.techStack.slice(0, 3).map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-[12px]" style={{ background: 'rgba(255,255,255,0.07)', color: '#9DB2C9' }}>
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </CommandShell>
  );
}
