'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useProjects } from '@/app/hooks/useApi';
import { fadeInUp } from '@/app/lib/utils';
import ProjectCard from './ProjectCard';
import { ProjectCardSkeleton, EmptyState, ErrorState } from '@/app/components/ui/SkeletonCard';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';
import type { ProjectDomain, SortOption } from '@/types';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'latest',   label: 'Latest'   },
  { value: 'stars',    label: 'Stars'    },
];

export default function ProjectUniverse() {
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState<ProjectDomain | 'All'>('All');
  const [sort,   setSort]   = useState<SortOption>('featured');
  const [visible, setVisible] = useState(false);

  const { data: projects, isLoading, error, refetch } = useProjects({ domain, search, sort });

  // Trigger animations without IntersectionObserver dependency
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const domains: (ProjectDomain | 'All')[] = [
    'All',
    ...Array.from(new Set((projects ?? []).map((p) => p.domain))),
  ];

  return (
    <SectionWrapper id="projects" ariaLabel="All projects">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="// Project Universe"
          heading="All Systems"
          subheading="Search, filter, and explore every engineering project."
          headingId="projects-heading"
        />

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#6B7280' }} aria-hidden />
            <input
              type="search"
              placeholder="Search by name, tech..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search projects"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-[13px] outline-none transition-all"
              style={{
                background: 'rgba(15,15,26,0.9)',
                border:     '1px solid rgba(240,240,240,0.09)',
                color:      '#F0F0F0',
                fontFamily: 'DM Sans',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(255,107,107,0.34)')}
              onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(240,240,240,0.09)')}
            />
          </div>
          <div className="flex gap-2">
            {SORT_OPTIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => setSort(o.value)}
                className="px-3 py-2 rounded-lg text-[12px] font-medium transition-all"
                style={{
                  background: sort === o.value ? 'rgba(255,107,107,0.1)' : 'rgba(15,15,26,0.8)',
                  border:     `1px solid ${sort === o.value ? 'rgba(255,107,107,0.3)' : 'rgba(240,240,240,0.09)'}`,
                  color:      sort === o.value ? '#FF6B6B' : '#6B7280',
                  fontFamily: 'DM Sans',
                  cursor:     'pointer',
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domain filters */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter by domain">
          {domains.map((d) => (
            <button
              key={d}
              onClick={() => setDomain(d)}
              className="px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all"
              style={{
                background: domain === d ? 'rgba(255,107,107,0.1)' : 'rgba(15,15,26,0.8)',
                border:     `1px solid ${domain === d ? 'rgba(255,107,107,0.3)' : 'rgba(240,240,240,0.07)'}`,
                color:      domain === d ? '#FF6B6B' : '#6B7280',
                fontFamily: 'DM Sans',
                cursor:     'pointer',
              }}
            >
              {d}
            </button>
          ))}
        </div>

        {!isLoading && projects && (
          <p className="section-label mb-5" style={{ fontSize: 11, color: '#3F3F46' }}>
            Showing {projects.length} system{projects.length !== 1 ? 's' : ''}
          </p>
        )}

        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <ProjectCardSkeleton key={i} />)}
          </div>
        ) : !projects || projects.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No projects match"
            description="Try adjusting your search or filter."
            action={
              <button className="btn-secondary text-[13px]" onClick={() => { setSearch(''); setDomain('All'); }}>
                Clear filters
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                initial="hidden"
                animate={visible ? 'visible' : 'hidden'}
                transition={{ delay: i * 0.07 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}