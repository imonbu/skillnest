import { Link } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { DemoBadge, Logo } from '../ui/Shared'

export interface DashItem { id: string; label: string; icon: React.ReactNode; badge?: number }

export function DashboardLayout({ title, subtitle, items, active, onSelect, children, demoNote }: {
  title: string; subtitle: string; items: DashItem[]; active: string; onSelect: (id: string) => void; children: React.ReactNode; demoNote?: string
}) {
  const { user, logout } = useAuth()
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          <div className="mt-2 flex gap-2"><DemoBadge /><span className="text-xs text-slate-500">{demoNote ?? 'Demo mode — data is stored locally in your browser.'}</span></div>
        </div>
        {user && (
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 shadow-card">
            <img src={user.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
            <div className="text-sm leading-tight"><p className="font-bold text-navy">{user.name}</p><p className="text-xs capitalize text-slate-500">{user.role} · {user.email}</p></div>
            <button onClick={logout} className="ml-1 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Log out"><LogOut size={17} /></button>
          </div>
        )}
      </div>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-3 lg:sticky lg:top-24">
          <div className="mb-2 px-2 pt-1"><Logo /></div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Dashboard">
            {items.map((item) => (
              <button key={item.id} onClick={() => onSelect(item.id)} className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${active === item.id ? 'bg-navy text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                {item.icon}
                <span className="whitespace-nowrap">{item.label}</span>
                {item.badge ? <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-bold text-white">{item.badge}</span> : null}
              </button>
            ))}
          </nav>
          <Link to="/" className="mt-3 block rounded-xl px-3 py-2 text-sm font-semibold text-brand hover:bg-blue-50">← Back to marketplace</Link>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  )
}
