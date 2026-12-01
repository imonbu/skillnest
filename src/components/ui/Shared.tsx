import { useState } from 'react'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`flex items-center justify-center rounded-xl bg-navy font-extrabold text-white ${size === 'lg' ? 'h-11 w-11 text-xl' : 'h-9 w-9 text-base'}`}>
        <span className="text-brand-light">S</span>N
      </span>
      <span className="leading-none">
        <span className={`block font-extrabold tracking-tight text-navy ${size === 'lg' ? 'text-2xl' : 'text-xl'}`}>SkillNest</span>
        <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">From Campus to the World</span>
      </span>
    </span>
  )
}

/** Image with a gradient fallback so a failed remote image never breaks the layout. */
export function SmartImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-navy via-brand to-brand-light text-white ${className ?? ''}`} role="img" aria-label={alt}>
        <span className="px-4 text-center text-sm font-bold">SkillNest</span>
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
}

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(rating) ? '#F59E0B' : '#E2E8F0'} aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-bold text-navy">{rating.toFixed(1)}</span>
    </span>
  )
}

export function DemoBadge({ label = 'Demo data' }: { label?: string }) {
  return <span className="demo-badge">● {label}</span>
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <p className="text-base font-bold text-navy">{title}</p>
      <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">{text}</p>
    </div>
  )
}

export function StatCard({ label, value, sub, icon }: { label: string; value: string; sub?: string; icon: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-1.5 text-2xl font-extrabold text-navy">{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-brand">{icon}</span>
      </div>
    </div>
  )
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Completed: 'bg-emerald-100 text-emerald-800', 'Payment Confirmed': 'bg-emerald-100 text-emerald-800',
    'In Progress': 'bg-blue-100 text-blue-800', 'Order Accepted': 'bg-blue-100 text-blue-800',
    'Work Submitted': 'bg-violet-100 text-violet-800', 'Revision Requested': 'bg-amber-100 text-amber-800',
    'Pending Payment': 'bg-amber-100 text-amber-800', Pending: 'bg-amber-100 text-amber-800',
    Cancelled: 'bg-red-100 text-red-800', Disputed: 'bg-red-100 text-red-800', Refunded: 'bg-slate-200 text-slate-700',
    approved: 'bg-emerald-100 text-emerald-800', pending: 'bg-amber-100 text-amber-800', rejected: 'bg-red-100 text-red-800',
    Paid: 'bg-emerald-100 text-emerald-800', Approved: 'bg-emerald-100 text-emerald-800', Rejected: 'bg-red-100 text-red-800',
  }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${map[status] ?? 'bg-slate-100 text-slate-700'}`}>{status}</span>
}
