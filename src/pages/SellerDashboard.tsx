import { useMemo, useState } from 'react'
import { Briefcase, CheckCircle2, DollarSign, Eye, Inbox, LayoutDashboard, MessageSquare, Plus, Settings, Star, Trash2, User, Wallet } from 'lucide-react'
import { CATEGORIES, REVIEWS } from '../data/demo'
import { useAuth } from '../contexts/AuthContext'
import { useStore } from '../contexts/StoreContext'
import { formatBDT } from '../utils/format'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import type { DashItem } from '../components/layout/DashboardLayout'
import { MessagesPanel, OrderList } from '../components/dashboard/OrdersAndMessages'
import { EmptyState, StatCard, StatusPill } from '../components/ui/Shared'

export function SellerDashboard() {
  const { user, updateProfile } = useAuth()
  const { services, orders, withdrawals, addService, updateService, deleteService, addWithdrawal } = useStore()
  const [tab, setTab] = useState('overview')
  const [orderFilter, setOrderFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({ title: '', categorySlug: 'graphic-design', price: 1000, deliveryDays: 3, revisions: 2, description: '', image: '' })
  const [withdrawForm, setWithdrawForm] = useState({ amount: 1000, method: 'bKash' as 'bKash' | 'Nagad' | 'Bank Transfer', account: '' })

  const myServices = useMemo(() => services.filter((s) => s.sellerId === 's1' || s.sellerName === user?.name || s.sellerName === 'You'), [services, user])
  const myOrders = useMemo(() => orders.filter((o) => o.sellerId === 's1' || o.sellerName === user?.name), [orders, user])
  const myWithdrawals = useMemo(() => withdrawals.filter((w) => w.sellerId === 's1' || w.sellerName === user?.name), [withdrawals, user])
  const completed = myOrders.filter((o) => o.status === 'Completed')
  const active = myOrders.filter((o) => ['Payment Confirmed', 'Order Accepted', 'In Progress', 'Work Submitted', 'Revision Requested'].includes(o.status))
  const totalEarnings = completed.reduce((sum, o) => sum + o.sellerEarnings, 0)
  const pendingBalance = active.reduce((sum, o) => sum + o.sellerEarnings, 0)
  const paidOut = myWithdrawals.filter((w) => w.status === 'Paid').reduce((sum, w) => sum + w.amount, 0)
  const available = Math.max(0, totalEarnings - paidOut)
  const avgRating = myServices.length ? (myServices.reduce((s, x) => s + x.rating, 0) / myServices.length) : 0

  const items: DashItem[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={17} /> },
    { id: 'profile', label: 'My Profile', icon: <User size={17} /> },
    { id: 'services', label: 'My Services', icon: <Briefcase size={17} /> },
    { id: 'add', label: 'Add New Service', icon: <Plus size={17} /> },
    { id: 'orders', label: 'Orders', icon: <Inbox size={17} />, badge: active.length || undefined },
    { id: 'messages', label: 'Messages', icon: <MessageSquare size={17} />, badge: 1 },
    { id: 'earnings', label: 'Earnings', icon: <DollarSign size={17} /> },
    { id: 'withdrawals', label: 'Withdrawal Requests', icon: <Wallet size={17} /> },
    { id: 'reviews', label: 'Reviews', icon: <Star size={17} /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings size={17} /> },
  ]

  const filteredOrders = orderFilter === 'all' ? myOrders : orderFilter === 'active' ? active : orderFilter === 'completed' ? completed : myOrders.filter((o) => o.status === 'Pending Payment')

  const submitService = (e: React.FormEvent) => {
    e.preventDefault()
    const cat = CATEGORIES.find((c) => c.slug === form.categorySlug) ?? CATEGORIES[0]
    addService({ title: form.title, description: form.description, category: cat.name, categorySlug: cat.slug, price: form.price, deliveryDays: form.deliveryDays, revisions: form.revisions, image: form.image || cat.image, sellerId: 's1' })
    setNotice('Service submitted for admin approval. It will appear publicly once approved.')
    setForm({ title: '', categorySlug: 'graphic-design', price: 1000, deliveryDays: 3, revisions: 2, description: '', image: '' })
    setTab('services')
  }

  const submitWithdrawal = (e: React.FormEvent) => {
    e.preventDefault()
    if (withdrawForm.amount > available) { setNotice(`Withdrawal amount exceeds your available balance (${formatBDT(available)}).`); return }
    if (withdrawForm.amount < 500) { setNotice('Minimum withdrawal is ৳500.'); return }
    addWithdrawal({ sellerId: 's1', sellerName: user?.name ?? 'Ayesha Rahman', amount: withdrawForm.amount, method: withdrawForm.method, account: withdrawForm.account || 'Not provided (demo)' })
    setNotice('Withdrawal request submitted (demo). An admin will review it.')
  }

  return (
    <DashboardLayout title="Seller Dashboard" subtitle="Manage your services, orders and earnings." items={items} active={tab} onSelect={setTab}>
      {notice && <div className="mb-4 flex items-start justify-between gap-3 rounded-2xl bg-blue-50 p-4 text-sm font-semibold text-navy" role="status"><span className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-success" />{notice}</span><button onClick={() => setNotice('')} className="text-slate-400" aria-label="Dismiss">✕</button></div>}

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total Earnings" value={formatBDT(totalEarnings)} sub="90% of completed orders" icon={<DollarSign size={20} />} />
            <StatCard label="Available Balance" value={formatBDT(available)} sub="Ready to withdraw" icon={<Wallet size={20} />} />
            <StatCard label="Pending Balance" value={formatBDT(pendingBalance)} sub="Orders in progress" icon={<Eye size={20} />} />
            <StatCard label="Average Rating" value={avgRating.toFixed(1)} sub={`${myServices.length} services`} icon={<Star size={20} />} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Completed Orders" value={String(completed.length)} icon={<CheckCircle2 size={20} />} />
            <StatCard label="Active Orders" value={String(active.length)} icon={<Inbox size={20} />} />
            <StatCard label="Total Services" value={String(myServices.length)} icon={<Briefcase size={20} />} />
          </div>
          <div className="card p-5">
            <h2 className="font-bold text-navy">How your earnings work</h2>
            <p className="mt-2 text-sm text-slate-600">SkillNest takes a transparent 10% commission on completed orders only. Example: a {formatBDT(1000)} order → commission {formatBDT(100)} → you receive {formatBDT(900)}. Earnings are released after the buyer approves the completed order.</p>
          </div>
          <h2 className="text-lg font-bold text-navy">Recent orders</h2>
          <OrderList orders={myOrders.slice(0, 3)} role="seller" />
        </div>
      )}

      {tab === 'profile' && (
        <div className="card p-6">
          <h2 className="text-lg font-bold text-navy">My Profile</h2>
          <p className="mt-1 text-sm text-slate-500">Your public profile. Student ID and phone are never shown publicly.</p>
          <div className="mt-5 space-y-4">
            <div><label className="label" htmlFor="p-name">Full name</label><input id="p-name" className="input" defaultValue={user?.name} onBlur={(e) => updateProfile({ name: e.target.value })} /></div>
            <div><label className="label" htmlFor="p-bio">Bio</label><textarea id="p-bio" rows={3} className="input resize-none" defaultValue={user?.bio ?? ''} onBlur={(e) => updateProfile({ bio: e.target.value })} /></div>
            <p className="text-sm text-slate-500">University: {user?.university ?? 'University of Barishal'} · Department: {user?.department ?? '—'} · Verified: {user?.verified ? 'Yes' : 'Pending admin verification'}</p>
            <button className="btn-primary" onClick={() => setNotice('Profile saved (demo).')}>Save Profile</button>
          </div>
        </div>
      )}

      {tab === 'services' && (
        <div className="space-y-4">
          <div className="flex justify-between"><h2 className="text-lg font-bold text-navy">My Services ({myServices.length})</h2><button onClick={() => setTab('add')} className="btn-primary !py-2"><Plus size={16} /> Add New Service</button></div>
          {myServices.length === 0 ? <EmptyState title="No services yet" text="Publish your first service to start receiving orders." /> : myServices.map((s) => (
            <article key={s.id} className="card flex flex-wrap items-center gap-4 p-4">
              <img src={s.image} alt={s.title} className="h-16 w-24 rounded-xl object-cover" />
              <div className="min-w-0 flex-1"><p className="font-bold text-navy">{s.title}</p><p className="text-sm text-slate-500">{s.category} · {formatBDT(s.price)} · {s.ordersCount} orders</p></div>
              <StatusPill status={s.status} />
              <div className="flex gap-2">
                <button onClick={() => { updateService(s.id, { featured: !s.featured }); setNotice(s.featured ? 'Featured placement removed (demo).' : 'Featured placement requested — admin approval and payment required (demo).') }} className="btn-outline !py-2 !px-3">★ Feature</button>
                <button onClick={() => { if (window.confirm('Delete this service?')) { deleteService(s.id); setNotice('Service deleted (demo).') } }} className="rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50" aria-label={`Delete ${s.title}`}><Trash2 size={16} /></button>
              </div>
            </article>
          ))}
          <p className="text-xs text-slate-500">New services require admin approval before they become publicly visible.</p>
        </div>
      )}

      {tab === 'add' && (
        <form onSubmit={submitService} className="card space-y-4 p-6">
          <h2 className="text-lg font-bold text-navy">Add New Service</h2>
          <div><label className="label" htmlFor="s-title">Service title *</label><input id="s-title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" placeholder="I will design…" /></div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="label" htmlFor="s-cat">Category *</label><select id="s-cat" value={form.categorySlug} onChange={(e) => setForm({ ...form, categorySlug: e.target.value })} className="input">{CATEGORIES.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}</select></div>
            <div><label className="label" htmlFor="s-price">Price (BDT) *</label><input id="s-price" type="number" min={100} required value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="input" /></div>
            <div><label className="label" htmlFor="s-days">Delivery (days) *</label><input id="s-days" type="number" min={1} required value={form.deliveryDays} onChange={(e) => setForm({ ...form, deliveryDays: Number(e.target.value) })} className="input" /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="s-rev">Revision limit</label><input id="s-rev" type="number" min={0} value={form.revisions} onChange={(e) => setForm({ ...form, revisions: Number(e.target.value) })} className="input" /></div>
            <div><label className="label" htmlFor="s-img">Image URL (optional)</label><input id="s-img" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input" placeholder="https://… (uses category image if empty)" /></div>
          </div>
          <div><label className="label" htmlFor="s-desc">Description *</label><textarea id="s-desc" required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input resize-none" placeholder="Describe what buyers get…" /></div>
          <p className="text-sm text-slate-500">You will earn 90% — e.g. {formatBDT(form.price)} → you receive {formatBDT(Math.round(form.price * 0.9))} after the 10% commission.</p>
          <button type="submit" className="btn-primary">Submit for Approval</button>
        </form>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['all', 'active', 'completed', 'pending'] as const).map((f) => (
              <button key={f} onClick={() => setOrderFilter(f)} className={`rounded-full px-4 py-2 text-xs font-bold capitalize ${orderFilter === f ? 'bg-navy text-white' : 'bg-white text-slate-600 shadow-card'}`}>{f === 'pending' ? 'Pending Payment' : f}</button>
            ))}
          </div>
          <OrderList orders={filteredOrders} role="seller" />
        </div>
      )}

      {tab === 'messages' && <MessagesPanel />}

      {tab === 'earnings' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total Order Value" value={formatBDT(completed.reduce((s, o) => s + o.amount, 0) + active.reduce((s, o) => s + o.amount, 0))} icon={<DollarSign size={20} />} />
            <StatCard label="SkillNest Commission (10%)" value={formatBDT(completed.reduce((s, o) => s + o.commission, 0))} sub="Deducted once per completed order" icon={<DollarSign size={20} />} />
            <StatCard label="Your Earnings (90%)" value={formatBDT(totalEarnings)} icon={<Wallet size={20} />} />
          </div>
          <div className="card p-5">
            <h2 className="font-bold text-navy">Transaction history</h2>
            <div className="mt-3 divide-y divide-slate-100">
              {myOrders.map((o) => (
                <div key={o.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span><strong className="text-navy">{o.ref}</strong> · {o.serviceTitle} · <StatusPill status={o.status} /></span><span className="font-bold text-navy">{formatBDT(o.amount)} → you {formatBDT(o.sellerEarnings)}</span></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'withdrawals' && (
        <div className="space-y-4">
          <form onSubmit={submitWithdrawal} className="card space-y-4 p-6">
            <h2 className="text-lg font-bold text-navy">Request Withdrawal</h2>
            <p className="text-sm text-slate-500">Available balance: <strong className="text-navy">{formatBDT(available)}</strong> · Minimum ৳500 · Demo — no real money is sent.</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div><label className="label" htmlFor="w-amount">Amount (BDT)</label><input id="w-amount" type="number" min={500} value={withdrawForm.amount} onChange={(e) => setWithdrawForm({ ...withdrawForm, amount: Number(e.target.value) })} className="input" /></div>
              <div><label className="label" htmlFor="w-method">Method</label><select id="w-method" value={withdrawForm.method} onChange={(e) => setWithdrawForm({ ...withdrawForm, method: e.target.value as typeof withdrawForm.method })} className="input"><option>bKash</option><option>Nagad</option><option>Bank Transfer</option></select></div>
              <div><label className="label" htmlFor="w-account">Account number</label><input id="w-account" value={withdrawForm.account} onChange={(e) => setWithdrawForm({ ...withdrawForm, account: e.target.value })} className="input" placeholder="01XXXXXXXXX" /></div>
            </div>
            <button type="submit" className="btn-primary">Submit Withdrawal Request</button>
          </form>
          <div className="card p-5">
            <h2 className="font-bold text-navy">Withdrawal history</h2>
            {myWithdrawals.map((w) => (
              <div key={w.id} className="flex flex-wrap justify-between gap-2 border-b border-slate-100 py-3 text-sm last:border-0"><span><strong className="text-navy">{formatBDT(w.amount)}</strong> via {w.method} · {w.account}</span><StatusPill status={w.status} /></div>
            ))}
          </div>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-navy">Reviews <span className="text-sm font-medium text-slate-500">(demo reviews)</span></h2>
          {REVIEWS.map((r) => (
            <article key={r.id} className="card p-4"><p className="font-bold text-navy">{r.buyerName} · {'★'.repeat(r.rating)}</p><p className="mt-1 text-sm text-slate-600">{r.comment}</p><p className="mt-1 text-xs text-slate-500">{r.serviceTitle}</p></article>
          ))}
        </div>
      )}

      {tab === 'settings' && (
        <div className="card space-y-4 p-6">
          <h2 className="text-lg font-bold text-navy">Account Settings</h2>
          <p className="text-sm text-slate-600">Email: {user?.email} · Role: {user?.role} · Joined: {user?.joinedAt ? new Date(user.joinedAt).toLocaleDateString('en-GB') : '—'}</p>
          <label className="flex items-center gap-3 text-sm font-semibold text-navy"><input type="checkbox" defaultChecked className="h-4 w-4 accent-[#2563EB]" /> Email me when I receive a new order</label>
          <label className="flex items-center gap-3 text-sm font-semibold text-navy"><input type="checkbox" defaultChecked className="h-4 w-4 accent-[#2563EB]" /> Email me when a buyer messages me</label>
          <button className="btn-primary" onClick={() => setNotice('Settings saved (demo).')}>Save Settings</button>
        </div>
      )}
    </DashboardLayout>
  )
}
