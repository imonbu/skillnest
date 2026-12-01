import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, CheckCircle2, Clock, Inbox, LayoutDashboard, MessageSquare, Search, Settings, Star, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useStore } from '../contexts/StoreContext'
import { formatBDT } from '../utils/format'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import type { DashItem } from '../components/layout/DashboardLayout'
import { MessagesPanel, OrderList } from '../components/dashboard/OrdersAndMessages'
import { EmptyState, StatCard, StatusPill } from '../components/ui/Shared'
import { ServiceCard } from '../components/marketplace/ServiceCard'

export function BuyerDashboard() {
  const { user, updateProfile } = useAuth()
  const { orders, services } = useStore()
  const [tab, setTab] = useState('overview')
  const [saved, setSaved] = useState<string[]>(['sv4', 'sv1'])
  const [notice, setNotice] = useState('')
  const [reviewDraft, setReviewDraft] = useState('')
  const [rated, setRated] = useState(false)

  const myOrders = useMemo(() => orders.filter((o) => o.buyerId === 'b1' || o.buyerName === user?.name), [orders, user])
  const active = myOrders.filter((o) => ['Payment Confirmed', 'Order Accepted', 'In Progress', 'Work Submitted', 'Revision Requested'].includes(o.status))
  const completed = myOrders.filter((o) => o.status === 'Completed')
  const pending = myOrders.filter((o) => o.status === 'Pending Payment')
  const savedServices = services.filter((s) => saved.includes(s.id))

  const items: DashItem[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={17} /> },
    { id: 'orders', label: 'My Orders', icon: <Inbox size={17} />, badge: active.length || undefined },
    { id: 'active', label: 'Active Orders', icon: <Clock size={17} /> },
    { id: 'completed', label: 'Completed Orders', icon: <CheckCircle2 size={17} /> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare size={17} />, badge: 1 },
    { id: 'saved', label: 'Saved Services', icon: <Bookmark size={17} /> },
    { id: 'reviews', label: 'Reviews', icon: <Star size={17} /> },
    { id: 'payments', label: 'Payment History', icon: <User size={17} /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings size={17} /> },
  ]

  return (
    <DashboardLayout title="Buyer Dashboard" subtitle="Track your orders and discover great talent." items={items} active={tab} onSelect={setTab}>
      {notice && <div className="mb-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800" role="status">{notice}</div>}

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total Orders" value={String(myOrders.length)} icon={<Inbox size={20} />} />
            <StatCard label="Active Orders" value={String(active.length)} icon={<Clock size={20} />} />
            <StatCard label="Completed Orders" value={String(completed.length)} icon={<CheckCircle2 size={20} />} />
            <StatCard label="Pending Payment" value={String(pending.length)} icon={<Star size={20} />} />
          </div>
          <div className="card p-5">
            <h2 className="font-bold text-navy">Recent activity</h2>
            {myOrders.slice(0, 3).map((o) => (
              <p key={o.id} className="mt-2 text-sm text-slate-600">• <strong className="text-navy">{o.ref}</strong> — {o.serviceTitle} · <StatusPill status={o.status} /></p>
            ))}
          </div>
          <Link to="/explore" className="btn-primary"><Search size={16} /> Explore Services</Link>
          <h2 className="text-lg font-bold text-navy">Recent orders</h2>
          <OrderList orders={myOrders.slice(0, 3)} role="buyer" />
        </div>
      )}

      {tab === 'orders' && <OrderList orders={myOrders} role="buyer" />}
      {tab === 'active' && <OrderList orders={active} role="buyer" />}
      {tab === 'completed' && <OrderList orders={completed} role="buyer" />}
      {tab === 'messages' && <MessagesPanel />}

      {tab === 'saved' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-navy">Saved Services</h2>
          {savedServices.length === 0 ? <EmptyState title="No saved services" text="Save services from the marketplace to find them here later." /> : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {savedServices.map((s) => (
                <div key={s.id} className="relative">
                  <ServiceCard service={s} />
                  <button onClick={() => setSaved(saved.filter((x) => x !== s.id))} className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-red-600 shadow">Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'reviews' && (
        <div className="card p-6">
          <h2 className="text-lg font-bold text-navy">Leave a review</h2>
          <p className="mt-1 text-sm text-slate-500">Reviews are only available for completed orders. Demo review form — stored locally.</p>
          {completed.length === 0 ? <div className="mt-4"><EmptyState title="No completed orders yet" text="Once an order is completed you can rate the seller here." /></div> : (
            <div className="mt-4 space-y-3">
              <p className="text-sm font-semibold text-navy">Reviewing: {completed[0].serviceTitle}</p>
              <textarea value={reviewDraft} onChange={(e) => setReviewDraft(e.target.value)} rows={4} className="input resize-none" placeholder="How was the work?" />
              <button className="btn-primary" onClick={() => { if (reviewDraft.trim().length < 5) { setNotice('Please write a short review first.'); return } setRated(true); setNotice('Review submitted (demo). Thank you!') }}>Submit Review (Demo)</button>
              {rated && <p className="text-sm font-semibold text-emerald-700">★★★★★ — “{reviewDraft}”</p>}
            </div>
          )}
        </div>
      )}

      {tab === 'payments' && (
        <div className="card p-5">
          <h2 className="font-bold text-navy">Payment History <span className="demo-badge ml-1">Demo payments</span></h2>
          <p className="mt-1 text-sm text-slate-500">Every payment gets a unique transaction reference. No real money moves in demo mode.</p>
          <div className="mt-3 divide-y divide-slate-100">
            {myOrders.map((o) => (
              <div key={o.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span><strong className="text-navy">{o.ref}</strong> · {o.serviceTitle} · <StatusPill status={o.status} /></span><span className="font-bold text-navy">{formatBDT(o.amount)}</span></div>
            ))}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="card space-y-4 p-6">
          <h2 className="text-lg font-bold text-navy">Account Settings</h2>
          <div><label className="label" htmlFor="b-name">Full name</label><input id="b-name" className="input" defaultValue={user?.name} onBlur={(e) => updateProfile({ name: e.target.value })} /></div>
          <p className="text-sm text-slate-600">Email: {user?.email} · Role: {user?.role}</p>
          <p className="text-sm text-slate-600">Want to sell your skills too? <Link to="/register?role=seller" className="font-bold text-brand hover:underline">Apply to become a seller</Link> — your buyer account stays active.</p>
          <button className="btn-primary" onClick={() => setNotice('Settings saved (demo).')}>Save Settings</button>
        </div>
      )}
    </DashboardLayout>
  )
}
