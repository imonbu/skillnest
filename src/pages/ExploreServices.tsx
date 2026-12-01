import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { CATEGORIES } from '../data/demo'
import { useStore } from '../contexts/StoreContext'
import { DemoBadge, EmptyState } from '../components/ui/Shared'
import { ServiceCard } from '../components/marketplace/ServiceCard'

const PAGE_SIZE = 8

export function ExploreServices() {
  const { services } = useStore()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('search') ?? '')
  const [category, setCategory] = useState(params.get('category') ?? 'all')
  const [maxPrice, setMaxPrice] = useState(10000)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState('popular')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = services.filter((s) => s.status === 'approved')
    if (category !== 'all') list = list.filter((s) => s.categorySlug === category)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((s) => `${s.title} ${s.description} ${s.category} ${s.sellerName} ${s.sellerId}`.toLowerCase().includes(q))
    }
    list = list.filter((s) => s.price <= maxPrice && s.rating >= minRating)
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price)
    else if (sort === 'newest') list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    else list = [...list].sort((a, b) => b.ordersCount - a.ordersCount)
    return list
  }, [services, category, query, maxPrice, minRating, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const applyCategory = (slug: string) => {
    setCategory(slug); setPage(1)
    if (slug === 'all') params.delete('category'); else params.set('category', slug)
    setParams(params, { replace: true })
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">Explore services</h1>
        <DemoBadge />
      </div>
      <p className="mt-1 text-slate-500">Browse verified student talent. Prices in BDT (৳). Demo listings — no real orders are placed.</p>

      <div className="card mt-6 p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} placeholder="Search services, skills or sellers…" className="input !pl-10" aria-label="Search services" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input lg:w-56" aria-label="Sort services">
            <option value="popular">Sort: Most popular</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-low">Price: Low to high</option>
            <option value="price-high">Price: High to low</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500"><SlidersHorizontal size={14} /> Filters:</span>
          <button onClick={() => applyCategory('all')} className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${category === 'all' ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>All categories</button>
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => applyCategory(c.slug)} className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${category === c.slug ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{c.name}</button>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-navy">Max price: ৳{maxPrice.toLocaleString('en-US')}
            <input type="range" min={500} max={10000} step={100} value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1) }} className="mt-1 w-full accent-[#2563EB]" />
          </label>
          <label className="text-sm font-semibold text-navy">Minimum rating
            <select value={minRating} onChange={(e) => { setMinRating(Number(e.target.value)); setPage(1) }} className="input mt-1">
              <option value={0}>Any rating</option><option value={4}>4.0 and above</option><option value={4.5}>4.5 and above</option><option value={4.8}>4.8 and above</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500">{filtered.length} service{filtered.length === 1 ? '' : 's'} found · Page {currentPage} of {pages}</p>

      {pageItems.length === 0 ? (
        <div className="mt-4"><EmptyState title="No services match your filters" text="Try a different search term, a higher price range, or clear the category filter." /></div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pageItems.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      )}

      {pages > 1 && (
        <nav className="mt-8 flex justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} className={`h-10 w-10 rounded-xl text-sm font-bold ${n === currentPage ? 'bg-navy text-white' : 'bg-white text-navy shadow-card hover:bg-slate-50'}`} aria-current={n === currentPage ? 'page' : undefined}>{n}</button>
          ))}
        </nav>
      )}
    </main>
  )
}
