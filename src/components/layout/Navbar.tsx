import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, User, X } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { Logo } from '../ui/Shared'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Services' },
  { to: '/explore', label: 'Categories', hash: true },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)

  const dashboardPath = user?.role === 'admin' ? '/admin' : user?.role === 'seller' ? '/seller' : '/buyer'

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="SkillNest home"><Logo /></Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.label} to={l.to} className={({ isActive }) => `text-sm font-semibold transition hover:text-brand ${isActive ? 'text-brand' : 'text-slate-600'}`}>{l.label}</NavLink>
          ))}
          <a href="/#how-it-works" className="text-sm font-semibold text-slate-600 transition hover:text-brand">How It Works</a>
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <div className="relative">
              <button onClick={() => setMenu((v) => !v)} className="flex items-center gap-2 rounded-full border border-slate-200 py-1.5 pl-1.5 pr-3 text-sm font-semibold text-navy hover:border-brand" aria-haspopup="true" aria-expanded={menu}>
                <img src={user.avatar} alt="" className="h-7 w-7 rounded-full object-cover" />
                {user.name.split(' ')[0]}
              </button>
              {menu && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-100 bg-white p-2 shadow-lift">
                  <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{user.email}<br />{user.role}</p>
                  <Link to={dashboardPath} onClick={() => setMenu(false)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-slate-50"><LayoutDashboard size={16} /> Dashboard</Link>
                  <button onClick={() => { logout(); setMenu(false); navigate('/') }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"><LogOut size={16} /> Log out</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-outline">Login</Link>
              <Link to="/register" className="btn-primary">Sign Up</Link>
            </>
          )}
          <Link to="/register?role=seller" className="btn-navy hidden xl:inline-flex">Become a Seller</Link>
        </div>
        <button className="rounded-xl p-2 text-navy hover:bg-slate-100 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50">{l.label}</Link>
            ))}
            <a href="/#how-it-works" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50">How It Works</a>
            <div className="mt-3 flex gap-2">
              {user ? (
                <Link to={dashboardPath} onClick={() => setOpen(false)} className="btn-primary flex-1"><User size={16} /> Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-outline flex-1">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1">Sign Up</Link>
                </>
              )}
            </div>
            <Link to="/register?role=seller" onClick={() => setOpen(false)} className="btn-navy mt-2">Become a Seller</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
