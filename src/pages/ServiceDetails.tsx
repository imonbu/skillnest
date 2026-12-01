import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BadgeCheck, CheckCircle2, Clock, MessageCircle, RefreshCw, ShieldCheck } from 'lucide-react'
import { REVIEWS, SELLERS } from '../data/demo'
import { useAuth } from '../contexts/AuthContext'
import { useStore } from '../contexts/StoreContext'
import { demoProvider } from '../services/payment'
import { formatBDT, splitPayment } from '../utils/format'
import { DemoBadge, EmptyState, SmartImage, Stars, StatusPill } from '../components/ui/Shared'
import { ServiceCard } from '../components/marketplace/ServiceCard'

export function ServiceDetails() {
  const { id } = useParams<{ id: string }>()
  const { services, placeOrder, updateOrderStatus } = useStore()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [requirements, setRequirements] = useState('')
  const [placing, setPlacing] = useState(false)
  const [done, setDone] = useState<string | null>(null)
  const [error, setError] = useState('')

  const service = services.find((s) => s.id === id)
  if (!service) {
    return <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><EmptyState title="Service not found" text="This service may have been removed. Browse the marketplace for similar services." /><Link to="/explore" className="btn-primary mt-6">Back to Explore</Link></main>
  }
  const seller = SELLERS.find((s) => s.id === service.sellerId)
  const reviews = REVIEWS.filter((r) => r.serviceId === service.id)
  const related = services.filter((s) => s.categorySlug === service.categorySlug && s.id !== service.id && s.status === 'approved').slice(0, 4)
  const { commission, sellerEarnings } = splitPayment(service.price)

  const handleOrder = async () => {
    if (!user) { navigate('/login'); return }
    if (requirements.trim().length < 10) { setError('Please describe your project requirements (at least 10 characters).'); return }
    setError(''); setPlacing(true)
    const order = placeOrder(service, user.name, user.id, requirements.trim())
    const result = await demoProvider.initiate({ orderRef: order.ref, amount: order.amount, currency: 'BDT', buyerName: user.name, method: 'Demo' })
    if (result.ok) updateOrderStatus(order.id, 'Payment Confirmed', user.name)
    setPlacing(false)
    setDone(order.ref)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb"><Link to="/" className="hover:text-brand">Home</Link> / <Link to="/explore" className="hover:text-brand">Explore</Link> / <span className="text-navy">{service.category}</span></nav>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <SmartImage src={service.image} alt={service.title} className="h-64 w-full rounded-3xl object-cover sm:h-96" />
          <div className="mt-4 flex flex-wrap items-center gap-2"><StatusPill status={service.status} /><DemoBadge /></div>
          <h1 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">{service.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500"><Stars rating={service.rating} /> ({service.reviewsCount} reviews) · {service.ordersCount} orders · {service.category}</p>
          <h2 className="mt-8 text-lg font-bold text-navy">About this service</h2>
          <p className="mt-2 leading-relaxed text-slate-600">{service.description}</p>
          {seller && (
            <div className="card mt-6 p-5">
              <h2 className="text-lg font-bold text-navy">About the seller</h2>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <SmartImage src={seller.avatar} alt={`Portrait of ${seller.name}`} className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <p className="flex items-center gap-1.5 font-bold text-navy">{seller.name}{seller.verified && <BadgeCheck size={17} className="text-brand" />}</p>
                  <p className="text-sm text-slate-500">{seller.university} · {seller.department}</p>
                  <p className="text-sm text-slate-500">{seller.level} · {seller.completedOrders} orders · Responds {seller.responseTime}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">{seller.bio}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{seller.skills.map((k) => <span key={k} className="chip">{k}</span>)}</div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {seller.portfolio.map((p, i) => <SmartImage key={i} src={p} alt={`${seller.name} portfolio sample ${i + 1}`} className="h-28 w-full rounded-xl object-cover" />)}
              </div>
            </div>
          )}
          <h2 className="mt-8 text-lg font-bold text-navy">Customer reviews <span className="text-sm font-medium text-slate-500">(demo reviews)</span></h2>
          {reviews.length === 0 ? (
            <div className="mt-3"><EmptyState title="No reviews yet" text="Be the first to order this service and share your experience." /></div>
          ) : (
            <div className="mt-3 space-y-3">
              {reviews.map((r) => (
                <article key={r.id} className="card p-4">
                  <div className="flex items-center gap-3">
                    <SmartImage src={r.buyerAvatar} alt={`Portrait of ${r.buyerName}`} className="h-9 w-9 rounded-full object-cover" />
                    <div><p className="text-sm font-bold text-navy">{r.buyerName}</p><Stars rating={r.rating} /></div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{r.comment}</p>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="card p-5">
            <p className="text-3xl font-extrabold text-navy">{formatBDT(service.price)}</p>
            <p className="mt-1 text-sm text-slate-500">One-time payment · Prices in BDT (৳)</p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2"><Clock size={16} className="text-brand" /> {service.deliveryDays} day{service.deliveryDays === 1 ? '' : 's'} delivery</li>
              <li className="flex items-center gap-2"><RefreshCw size={16} className="text-brand" /> {service.revisions} revision{service.revisions === 1 ? '' : 's'} included</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-success" /> SkillNest commission 10%: {formatBDT(commission)} · Seller receives {formatBDT(sellerEarnings)}</li>
            </ul>
            <label className="label mt-5" htmlFor="requirements">Project requirements</label>
            <textarea id="requirements" value={requirements} onChange={(e) => setRequirements(e.target.value)} rows={4} placeholder="Describe what you need, deadlines, files, style references…" className="input resize-none" />
            {error && <p className="mt-2 text-sm font-semibold text-red-600" role="alert">{error}</p>}
            {done ? (
              <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
                <p className="flex items-center gap-2 font-bold"><CheckCircle2 size={17} /> Demo order placed!</p>
                <p className="mt-1">Order ref <strong>{done}</strong> — demo payment confirmed, no real money moved. Track it in your buyer dashboard.</p>
                <Link to="/buyer" className="btn-primary mt-3 w-full">View My Orders</Link>
              </div>
            ) : (
              <button onClick={handleOrder} disabled={placing} className="btn-primary mt-4 w-full !py-3">
                {placing ? 'Processing demo payment…' : user ? 'Place Order — Demo Payment' : 'Login to Place Order'}
              </button>
            )}
            <p className="mt-3 text-center text-xs text-slate-500">Demo payment mode. Real payments (bKash / Nagad / SSLCommerz) are not connected yet.</p>
            <Link to="/contact" className="btn-outline mt-3 w-full"><MessageCircle size={16} /> Contact Seller</Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-navy">Related services</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
        </section>
      )}
    </main>
  )
}
