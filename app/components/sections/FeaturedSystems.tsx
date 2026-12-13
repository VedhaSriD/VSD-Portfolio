'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useFeaturedProjects, useProjects } from '@/app/hooks/useApi';
import { fadeInUp } from '@/app/lib/utils';
import ProjectCard from './ProjectCard';
import { ProjectCardSkeleton, EmptyState, ErrorState } from '@/app/components/ui/SkeletonCard';
import SectionWrapper, { SectionHeader } from '@/app/components/ui/SectionWrapper';

export default function FeaturedSystems() {
  const [visible, setVisible] = useState(false);
  const featured = useFeaturedProjects();
  const all      = useProjects({ sort: 'featured' });

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const isLoading = featured.isLoading && all.isLoading;
  const error     = featured.error && all.error ? featured.error : null;

  let projects = featured.data && featured.data.length > 0
    ? featured.data
    : (all.data ?? []).filter((p) => p.featured).slice(0, 3);

  if (!isLoading && projects.length === 0 && all.data && all.data.length > 0) {
    projects = all.data.slice(0, 3);
  }

  const refetch = () => { featured.refetch(); all.refetch(); };

  return (
    <SectionWrapper id="featured" background="#FFFFFF"
      dividerColor="rgba(0,0,0,0.06)" ariaLabel="Featured systems">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader label="// Featured Systems" heading="Engineering Showcases"
          subheading="Selected systems built for real-world problems. Click View Intelligence to expand technical details."
          headingId="featured-heading" />
        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => <ProjectCardSkeleton key={i} />)}
          </div>
        ) : projects.length === 0 ? (
          <EmptyState icon="🔭" title="No featured systems yet"
            description="Featured projects will appear after the first GitHub sync." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <motion.div key={project.id} variants={fadeInUp} initial="hidden"
                animate={visible ? 'visible' : 'hidden'} transition={{ delay: i * 0.12 }}>
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </div>
        )}
        {projects.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={visible ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }} className="flex justify-center mt-10">
            <a href="#projects" className="btn-primary">View All Projects →</a>
          </motion.div>
        )}
      </div>
    </SectionWrapper>
  );
}