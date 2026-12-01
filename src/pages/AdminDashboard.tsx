import { useState } from 'react'
import { AlertTriangle, Briefcase, CheckCircle2, Crown, DollarSign, Flag, LayoutDashboard, Settings, ShieldCheck, Star, Users, Wallet } from 'lucide-react'
import { CATEGORIES, PLATFORM_STATS, REVIEWS } from '../data/demo'
import { useStore } from '../contexts/StoreContext'
import { formatBDT } from '../utils/format'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import type { DashItem } from '../components/layout/DashboardLayout'
import { OrderList } from '../components/dashboard/OrdersAndMessages'
import { EmptyState, StatCard, StatusPill } from '../components/ui/Shared'

export function AdminDashboard() {
  const { services, orders, sellers, withdrawals, settings, updateService, updateSeller, updateWithdrawal, updateSettings, resetDemo } = useStore()
  const [tab, setTab] = useState('overview')
  const [notice, setNotice] = useState('')

  const completed = orders.filter((o) => o.status === 'Completed')
  const gtv = orders.reduce((s, o) => s + o.amount, 0)
  const totalCommission = orders.reduce((s, o) => s + o.commission, 0)
  const pendingWithdrawals = withdrawals.filter((w) => w.status === 'Pending')
  const pendingServices = services.filter((s) => s.status === 'pending')
  const pendingSellers = sellers.filter((s) => !s.verified)

  const items: DashItem[] = [
    { id: 'overview', label: 'Dashboard Overview', icon: <LayoutDashboard size={17} /> },
    { id: 'users', label: 'User Management', icon: <Users size={17} /> },
    { id: 'sellers', label: 'Seller Verification', icon: <ShieldCheck size={17} />, badge: pendingSellers.length || undefined },
    { id: 'services', label: 'Service Management', icon: <Briefcase size={17} />, badge: pendingServices.length || undefined },
    { id: 'categories', label: 'Category Management', icon: <Star size={17} /> },
    { id: 'orders', label: 'Order Management', icon: <CheckCircle2 size={17} /> },
    { id: 'payments', label: 'Payment Management', icon: <DollarSign size={17} /> },
    { id: 'commission', label: 'Commission Reports', icon: <DollarSign size={17} /> },
    { id: 'withdrawals', label: 'Withdrawal Requests', icon: <Wallet size={17} />, badge: pendingWithdrawals.length || undefined },
    { id: 'featured', label: 'Featured Services', icon: <Star size={17} /> },
    { id: 'premium', label: 'Premium Memberships', icon: <Crown size={17} /> },
    { id: 'disputes', label: 'Dispute Management', icon: <Flag size={17} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={17} /> },
  ]

  return (
    <DashboardLayout title="Admin Dashboard" subtitle="Platform oversight — admin actions are enforced on the backend in production (RLS + Edge Functions)." items={items} active={tab} onSelect={setTab}>
      {notice && <div className="mb-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800" role="status">{notice}</div>}

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total Users" value={String(PLATFORM_STATS.sellers + 312)} sub={`${PLATFORM_STATS.sellers} sellers · 312 buyers (demo)`} icon={<Users size={20} />} />
            <StatCard label="Total Services" value={String(services.length)} icon={<Briefcase size={20} />} />
            <StatCard label="Total Orders" value={String(orders.length)} sub={`${completed.length} completed`} icon={<CheckCircle2 size={20} />} />
            <StatCard label="Gross Transaction Value" value={formatBDT(gtv)} sub="Demo orders only" icon={<DollarSign size={20} />} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total Commission (10%)" value={formatBDT(totalCommission)} sub="From completed + active demo orders" icon={<DollarSign size={20} />} />
            <StatCard label="Pending Withdrawals" value={formatBDT(pendingWithdrawals.reduce((s, w) => s + w.amount, 0))} sub={`${pendingWithdrawals.length} request(s)`} icon={<Wallet size={20} />} />
            <StatCard label="Pending Approvals" value={String(pendingServices.length + pendingSellers.length)} sub="Services + sellers" icon={<AlertTriangle size={20} />} />
          </div>
          <div className="card p-5">
            <h2 className="font-bold text-navy">Needs your attention</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>• {pendingServices.length} service(s) awaiting approval — see Service Management.</li>
              <li>• {pendingSellers.length} seller(s) awaiting verification — see Seller Verification.</li>
              <li>• {pendingWithdrawals.length} withdrawal request(s) pending — see Withdrawal Requests.</li>
              <li>• {orders.filter((o) => o.status === 'Disputed').length} open dispute(s).</li>
            </ul>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="card p-5">
          <h2 className="font-bold text-navy">User Management <span className="demo-badge ml-1">Demo users</span></h2>
          <div className="mt-3 divide-y divide-slate-100">
            {sellers.map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="flex items-center gap-3"><img src={s.avatar} alt="" className="h-10 w-10 rounded-full object-cover" /><span><strong className="text-navy">{s.name}</strong><span className="block text-xs text-slate-500">{s.university} · {s.department} · Seller</span></span></span>
                <span className="flex items-center gap-2"><StatusPill status={s.verified ? 'approved' : 'pending'} />
                  <button onClick={() => { updateSeller(s.id, { verified: !s.verified }); setNotice(`${s.name} ${s.verified ? 'suspended (demo)' : 'verified (demo)'}.`) }} className="btn-outline !py-1.5 !px-3">{s.verified ? 'Suspend' : 'Verify'}</button>
                </span>
              </div>
            ))}
            <p className="pt-3 text-sm text-slate-500">Buyers: Karim Uddin, Fatema Begum, Sakib Rahman (demo). Suspension and verification are admin-only in production — enforced by RLS, not just hidden in the UI.</p>
          </div>
        </div>
      )}

      {tab === 'sellers' && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-navy">Seller Verification</h2>
          {pendingSellers.length === 0 ? <EmptyState title="All sellers verified" text="New seller applications will appear here for review." /> : pendingSellers.map((s) => (
            <article key={s.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="flex items-center gap-3"><img src={s.avatar} alt="" className="h-11 w-11 rounded-full object-cover" /><span><strong className="text-navy">{s.name}</strong><span className="block text-xs text-slate-500">{s.university} · {s.department} · Skills: {s.skills.join(', ')}</span></span></span>
              <span className="flex gap-2">
                <button onClick={() => { updateSeller(s.id, { verified: true }); setNotice(`${s.name} approved (demo).`) }} className="btn-primary !py-2">Approve</button>
                <button onClick={() => { updateSeller(s.id, { verified: false }); setNotice(`${s.name} kept pending (demo).`) }} className="btn-outline !py-2">Reject</button>
              </span>
            </article>
          ))}
        </div>
      )}

      {tab === 'services' && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-navy">Service Management</h2>
          {services.map((s) => (
            <article key={s.id} className="card flex flex-wrap items-center gap-4 p-4">
              <img src={s.image} alt="" className="h-14 w-20 rounded-xl object-cover" />
              <div className="min-w-0 flex-1"><p className="font-bold text-navy">{s.title}</p><p className="text-xs text-slate-500">{s.sellerName} · {s.category} · {formatBDT(s.price)}</p></div>
              <StatusPill status={s.status} />
              {s.status === 'pending' && <button onClick={() => { updateService(s.id, { status: 'approved' }); setNotice(`“${s.title}” approved and now public (demo).`) }} className="btn-primary !py-2">Approve</button>}
              {s.status === 'approved' && <button onClick={() => { updateService(s.id, { status: 'rejected' }); setNotice(`“${s.title}” rejected (demo).`) }} className="btn-outline !py-2">Reject</button>}
            </article>
          ))}
        </div>
      )}

      {tab === 'categories' && (
        <div className="card p-5">
          <h2 className="font-bold text-navy">Category Management</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-2xl border border-slate-100 p-3 text-sm"><span><strong className="text-navy">{c.name}</strong><span className="block text-xs text-slate-500">{c.serviceCount} services</span></span><span className="chip">Active</span></div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">Adding or renaming categories in production updates the categories table (admin-only RLS policy).</p>
        </div>
      )}

      {tab === 'orders' && <OrderList orders={orders} role="admin" />}
      {tab === 'payments' && (
        <div className="card p-5">
          <h2 className="font-bold text-navy">Payment Management</h2>
          <p className="mt-1 text-sm text-slate-500">Demo payment mode is active. Real gateways (bKash / Nagad / SSLCommerz) are not connected. Manual payments are confirmed by an admin before an order moves to Payment Confirmed.</p>
          <div className="mt-3 divide-y divide-slate-100">
            {orders.map((o) => (
              <div key={o.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span><strong className="text-navy">{o.ref}</strong> · {o.serviceTitle}</span><span><StatusPill status={o.status} /> <strong className="ml-2 text-navy">{formatBDT(o.amount)}</strong></span></div>
            ))}
          </div>
        </div>
      )}

      {tab === 'commission' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Gross Transaction Value" value={formatBDT(gtv)} icon={<DollarSign size={20} />} />
            <StatCard label="Commission Earned (10%)" value={formatBDT(totalCommission)} icon={<DollarSign size={20} />} />
            <StatCard label="Paid to Sellers (90%)" value={formatBDT(gtv - totalCommission)} icon={<Wallet size={20} />} />
          </div>
          <div className="card p-5">
            <h2 className="font-bold text-navy">Per-order commission (demo)</h2>
            <div className="mt-3 divide-y divide-slate-100">
              {orders.map((o) => (
                <div key={o.id} className="flex flex-wrap justify-between gap-2 py-2.5 text-sm"><span>{o.ref} · {o.serviceTitle}</span><span>Order {formatBDT(o.amount)} · Commission {formatBDT(o.commission)} · Seller {formatBDT(o.sellerEarnings)}</span></div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">Commission is calculated once per order by the Edge Function and recorded separately from seller earnings — duplicate deductions are prevented by the unique order reference.</p>
          </div>
        </div>
      )}

      {tab === 'withdrawals' && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-navy">Withdrawal Requests</h2>
          {withdrawals.map((w) => (
            <article key={w.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <span><strong className="text-navy">{w.sellerName}</strong> — {formatBDT(w.amount)} via {w.method} ({w.account})</span>
              <span className="flex items-center gap-2"><StatusPill status={w.status} />
                {w.status === 'Pending' && (<><button onClick={() => { updateWithdrawal(w.id, 'Approved'); setNotice('Withdrawal approved (demo).') }} className="btn-primary !py-2">Approve</button><button onClick={() => { updateWithdrawal(w.id, 'Rejected'); setNotice('Withdrawal rejected (demo).') }} className="btn-outline !py-2">Reject</button></>)}
                {w.status === 'Approved' && <button onClick={() => { updateWithdrawal(w.id, 'Paid'); setNotice('Withdrawal marked as paid (demo).') }} className="btn-primary !py-2">Mark Paid</button>}
              </span>
            </article>
          ))}
        </div>
      )}

      {tab === 'featured' && (
        <div className="card p-5">
          <h2 className="font-bold text-navy">Featured Services</h2>
          <p className="mt-1 text-sm text-slate-500">Featured price: {formatBDT(settings.featuredPrice)} for {settings.featuredDurationDays} days (admin-configurable below). Featured payments stay in demo mode until a gateway is connected.</p>
          <div className="mt-4 space-y-3">
            {services.filter((s) => s.featured).map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 p-3 text-sm"><span><strong className="text-navy">{s.title}</strong> · {s.sellerName}</span><button onClick={() => { updateService(s.id, { featured: false }); setNotice('Featured placement removed (demo).') }} className="btn-outline !py-1.5 !px-3">Remove feature</button></div>
            ))}
          </div>
          <label className="label mt-5" htmlFor="feat-price">Featured price (BDT)</label>
          <input id="feat-price" type="number" value={settings.featuredPrice} onChange={(e) => updateSettings({ featuredPrice: Number(e.target.value) })} className="input max-w-xs" />
        </div>
      )}

      {tab === 'premium' && (
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { name: 'Free Plan', price: 0, perks: ['Basic seller profile', 'Up to 3 active services', 'Standard marketplace visibility'] },
            { name: 'Premium Plan', price: settings.premiumPrice, perks: ['Up to 20 active services', 'Premium profile badge', 'Extra portfolio visibility', 'Promotional opportunities', 'Advanced performance statistics'] },
          ].map((p) => (
            <div key={p.name} className="card p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy"><Crown size={19} className="text-amber-500" /> {p.name}</h3>
              <p className="mt-2 text-2xl font-extrabold text-navy">{p.price === 0 ? 'Free' : `${formatBDT(p.price)}/month`}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">{p.perks.map((x) => <li key={x}>✓ {x}</li>)}</ul>
            </div>
          ))}
          <div className="card p-5 md:col-span-2">
            <label className="label" htmlFor="prem-price">Premium price (BDT / month)</label>
            <input id="prem-price" type="number" value={settings.premiumPrice} onChange={(e) => updateSettings({ premiumPrice: Number(e.target.value) })} className="input max-w-xs" />
            <p className="mt-2 text-xs text-slate-500">Premium payments remain in demo mode until a genuine supported payment gateway is connected.</p>
          </div>
        </div>
      )}

      {tab === 'disputes' && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-navy">Dispute Management</h2>
          {orders.filter((o) => o.status === 'Disputed').length === 0 ? <EmptyState title="No open disputes" text="Disputed orders appear here for admin review, with the full order history and messages." /> : <OrderList orders={orders.filter((o) => o.status === 'Disputed')} role="admin" />}
          <div className="card p-5">
            <h3 className="font-bold text-navy">Recent reviews & reports (demo)</h3>
            {REVIEWS.map((r) => <p key={r.id} className="mt-2 text-sm text-slate-600">• {r.buyerName} on “{r.serviceTitle}”: {r.comment}</p>)}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="card space-y-4 p-6">
          <h2 className="text-lg font-bold text-navy">Platform Settings</h2>
          <div><label className="label" htmlFor="set-commission">Commission rate (%)</label>
            <input id="set-commission" type="number" min={0} max={50} step={1} value={Math.round(settings.commissionRate * 100)} onChange={(e) => updateSettings({ commissionRate: Number(e.target.value) / 100 })} className="input max-w-xs" />
            <p className="mt-1 text-xs text-slate-500">Current: {Math.round(settings.commissionRate * 100)}% — e.g. a ৳1,000 order → commission ৳{Math.round(1000 * settings.commissionRate)}, seller ৳{1000 - Math.round(1000 * settings.commissionRate)}.</p>
          </div>
          <button onClick={() => { resetDemo(); setNotice('Demo data reset to the original sample data.') }} className="btn-outline">Reset Demo Data</button>
          <p className="text-xs text-slate-500">In production these settings live in the platform_settings table and are editable only by admins (RLS).</p>
        </div>
      )}
    </DashboardLayout>
  )
}
