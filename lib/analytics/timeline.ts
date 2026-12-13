import type { TimelineEntry, Project } from '@/types';

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function buildTimeline(projects: Project[]): TimelineEntry[] {
  const entries: TimelineEntry[] = [
    {
      id: 'tl-edu-start', date: 'Aug 2024', dateRaw: '2024-08-01T00:00:00Z',
      title: 'Enrolled at Woxsen University',
      description: 'Started B.Tech CSE. Began learning Python, C, and web fundamentals from ground up.',
      type: 'milestone', tags: ['B.Tech CSE', 'Woxsen', '2024 Batch'],
    },
  ];

  const sorted = [...projects]
    .filter((p) => !!p.lastUpdatedRaw)
    .sort((a, b) => new Date(b.lastUpdatedRaw).getTime() - new Date(a.lastUpdatedRaw).getTime())
    .slice(0, 10);

  sorted.forEach((p) => {
    entries.push({
      id:          `tl-${p.id}`,
      date:        fmtDate(p.lastUpdatedRaw),
      dateRaw:     p.lastUpdatedRaw,
      title:       p.title,
      description: p.tagline,
      type:        'project',
      tags:        p.techStack.slice(0, 3),
      projectId:   p.id,
    });
  });

  entries.push({
    id: 'tl-portfolio', date: 'Apr 2025', dateRaw: '2025-04-01T00:00:00Z',
    title: 'Semantic Portfolio Engine v2',
    description: 'Designed and launched this AI-powered self-updating portfolio with GitHub sync.',
    type: 'milestone', tags: ['Next.js 15', 'AI', 'Full Stack'],
  });

  return entries.sort((a, b) => new Date(b.dateRaw).getTime() - new Date(a.dateRaw).getTime());
}
