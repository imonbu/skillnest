import { Link } from 'react-router-dom'
import { Clock, RefreshCw } from 'lucide-react'
import type { Service } from '../../types'
import { formatBDT } from '../../utils/format'
import { SmartImage, Stars, StatusPill } from '../ui/Shared'

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
      <Link to={`/service/${service.id}`} className="block">
        <div className="relative">
          <SmartImage src={service.image} alt={service.title} className="h-44 w-full object-cover" />
          {service.featured && <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-navy">★ Featured</span>}
          {service.status === 'pending' && <span className="absolute right-3 top-3"><StatusPill status="pending" /></span>}
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2">
            <SmartImage src={service.sellerAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'} alt={service.sellerName} className="h-7 w-7 rounded-full object-cover" />
            <span className="truncate text-sm font-semibold text-navy">{service.sellerName}</span>
            <span className="ml-auto shrink-0"><Stars rating={service.rating} /></span>
          </div>
          <h3 className="mt-3 line-clamp-2 min-h-[2.6rem] text-[15px] font-bold leading-snug text-navy group-hover:text-brand">{service.title}</h3>
          <p className="mt-1 text-xs font-medium text-slate-500">{service.category} · {service.ordersCount} orders</p>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="flex items-center gap-1.5 text-xs text-slate-500"><Clock size={13} /> {service.deliveryDays}d delivery · <RefreshCw size={13} /> {service.revisions} rev.</span>
            <span className="text-base font-extrabold text-navy">From {formatBDT(service.price)}</span>
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <Link to={`/service/${service.id}`} className="btn-primary w-full">Order Now</Link>
      </div>
    </article>
  )
}
