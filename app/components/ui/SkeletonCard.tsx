'use client';

import { cn } from '@/app/lib/utils';

export function Skeleton({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={cn('skeleton', className)} style={style} aria-hidden />;
}

export function ProjectCardSkeleton() {
  return (
    <div className="bg-white rounded-[20px] p-6" style={{ border:'1px solid rgba(0,0,0,0.07)', boxShadow:'0 2px 12px rgba(0,0,0,0.05)' }} aria-busy="true">
      <div className="flex gap-2 mb-4">
        <Skeleton style={{ height:26, width:90, borderRadius:8 }} />
        <Skeleton style={{ height:26, width:72, borderRadius:8 }} />
      </div>
      <Skeleton style={{ height:20, width:'70%', borderRadius:6, marginBottom:10 }} />
      <Skeleton style={{ height:14, width:'92%', borderRadius:5, marginBottom:6 }} />
      <Skeleton style={{ height:14, width:'75%', borderRadius:5, marginBottom:18 }} />
      <div className="flex gap-2 mb-5">
        {[70,82,64].map((w,i) => <Skeleton key={i} style={{ height:24, width:w, borderRadius:6 }} />)}
      </div>
      <Skeleton style={{ height:18, width:140, borderRadius:5 }} />
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-5" style={{ border:'1px solid rgba(0,0,0,0.07)' }} aria-busy="true">
      <Skeleton style={{ height:13, width:60, borderRadius:4, marginBottom:8 }} />
      <Skeleton style={{ height:28, width:50, borderRadius:5 }} />
    </div>
  );
}

export function DomainCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-4" style={{ border:'1px solid rgba(0,0,0,0.07)' }} aria-busy="true">
      <Skeleton style={{ width:36, height:36, borderRadius:10, marginBottom:10 }} />
      <Skeleton style={{ height:14, width:'60%', borderRadius:5, marginBottom:6 }} />
      <Skeleton style={{ height:11, width:'40%', borderRadius:4 }} />
    </div>
  );
}

export function TimelineItemSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-5" style={{ border:'1px solid rgba(0,0,0,0.07)' }} aria-busy="true">
      <Skeleton style={{ height:11, width:80, borderRadius:4, marginBottom:10 }} />
      <Skeleton style={{ height:16, width:'65%', borderRadius:5, marginBottom:8 }} />
      <Skeleton style={{ height:12, width:'90%', borderRadius:4, marginBottom:6 }} />
      <Skeleton style={{ height:12, width:'72%', borderRadius:4, marginBottom:14 }} />
      <div className="flex gap-1.5">
        {[60,78,68].map((w,i) => <Skeleton key={i} style={{ height:20, width:w, borderRadius:6 }} />)}
      </div>
    </div>
  );
}

export function SkillBarSkeleton() {
  return (
    <div className="mb-4" aria-busy="true">
      <div className="flex justify-between mb-1.5">
        <Skeleton style={{ height:13, width:100, borderRadius:4 }} />
        <Skeleton style={{ height:13, width:32,  borderRadius:4 }} />
      </div>
      <Skeleton style={{ height:6, width:'100%', borderRadius:999 }} />
    </div>
  );
}

export function CertificateSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 flex items-center gap-3" style={{ border:'1px solid rgba(0,0,0,0.07)' }} aria-busy="true">
      <Skeleton style={{ width:4, height:44, borderRadius:999 }} />
      <div className="flex-1">
        <Skeleton style={{ height:14, width:'70%', borderRadius:5, marginBottom:6 }} />
        <Skeleton style={{ height:11, width:'45%', borderRadius:4 }} />
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: {
  icon: string; title: string; description: string; action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center rounded-2xl"
      style={{ border:'1px dashed rgba(0,0,0,0.1)', background:'rgba(0,0,0,0.02)' }} role="status">
      <span className="text-4xl mb-4" aria-hidden>{icon}</span>
      <p className="text-[15px] font-semibold mb-2" style={{ color:'#0A0A0A', fontFamily:'Space Grotesk' }}>{title}</p>
      <p className="text-[13px] max-w-[320px] leading-[1.7]" style={{ color:'#6B7280', fontFamily:'DM Sans' }}>{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center rounded-2xl"
      style={{ border:'1px solid rgba(239,68,68,0.2)', background:'rgba(239,68,68,0.03)' }} role="alert">
      <span className="text-3xl mb-3" aria-hidden>⚠️</span>
      <p className="text-[14px] mb-1" style={{ color:'#DC2626', fontFamily:'Space Grotesk' }}>Failed to load</p>
      <p className="text-[12px] mb-4" style={{ color:'#6B7280' }}>{message}</p>
      {onRetry && <button className="btn-secondary text-[13px]" onClick={onRetry}>Try again</button>}
    </div>
  );
}