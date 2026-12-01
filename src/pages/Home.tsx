import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Camera, CheckCircle2, Clapperboard, Code2, GraduationCap, Megaphone, Palette, PenLine, Presentation, Search, ShieldCheck, Sparkles, Star, Terminal, TrendingUp, Users, Wallet, Zap } from 'lucide-react'
import { ABOUT_IMAGE, CATEGORIES, HERO_IMAGE, MISSION_IMAGE, PLATFORM_STATS, SELLERS, TESTIMONIALS } from '../data/demo'
import { useStore } from '../contexts/StoreContext'
import { DemoBadge, SmartImage, Stars } from '../components/ui/Shared'
import { ServiceCard } from '../components/marketplace/ServiceCard'

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Palette: <Palette size={26} />, Clapperboard: <Clapperboard size={26} />, Camera: <Camera size={26} />,
  Megaphone: <Megaphone size={26} />, Presentation: <Presentation size={26} />, PenLine: <PenLine size={26} />,
  Code2: <Code2 size={26} />, Terminal: <Terminal size={26} />, TrendingUp: <TrendingUp size={26} />, GraduationCap: <GraduationCap size={26} />,
}

export function Home() {
  const { services } = useStore()
  const featured = services.filter((s) => s.featured && s.status === 'approved').slice(0, 4)
  const topSellers = SELLERS.slice(0, 4)

  return (
    <main>
      {/* HERO */}
      <section className="bg-gradient-to-b from-navy via-navy to-[#1B3A5F] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="chip !bg-white/10 !text-brand-light">Student-Powered Marketplace · University of Barishal</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">Your Skills Deserve the World.</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">Discover opportunities, showcase your talents, and turn your skills into income. SkillNest connects talented students and skilled individuals with people who need their services.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/explore" className="btn-primary !px-6 !py-3 !text-base">Explore Services <ArrowRight size={18} /></Link>
              <Link to="/register?role=seller" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10">Become a Seller</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-success" /> Verified profiles</span>
              <span className="flex items-center gap-1.5"><Wallet size={16} className="text-success" /> 10% transparent commission</span>
              <span className="flex items-center gap-1.5"><Zap size={16} className="text-success" /> Pay in BDT (৳)</span>
            </div>
          </div>
          <div className="relative">
            <SmartImage src={HERO_IMAGE} alt="University students collaborating on creative digital work with laptops" className="h-72 w-full rounded-3xl object-cover shadow-lift sm:h-96" />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-lift sm:left-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-success"><CheckCircle2 size={20} /></span>
              <div className="text-sm leading-tight"><p className="font-extrabold">1,240+ orders completed</p><p className="text-xs text-slate-500">Demo statistics — see below</p></div>
            </div>
            <div className="absolute -top-4 right-4 rounded-2xl bg-white px-4 py-3 text-navy shadow-lift">
              <p className="flex items-center gap-1 text-sm font-extrabold"><Star size={15} className="fill-amber-400 text-amber-400" /> 4.9 / 5 average rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-label="Platform statistics">
        <div className="mb-5 flex flex-wrap items-center gap-3"><h2 className="text-xl font-extrabold text-navy">A marketplace that is growing</h2><DemoBadge label="Demo statistics" /></div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Registered Sellers', value: PLATFORM_STATS.sellers.toLocaleString(), icon: <Users size={20} /> },
            { label: 'Available Services', value: PLATFORM_STATS.services.toLocaleString(), icon: <Sparkles size={20} /> },
            { label: 'Completed Orders', value: PLATFORM_STATS.completedOrders.toLocaleString(), icon: <CheckCircle2 size={20} /> },
            { label: 'Happy Customers', value: PLATFORM_STATS.happyCustomers.toLocaleString(), icon: <Star size={20} /> },
          ].map((s) => (
            <div key={s.label} className="card p-5 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand">{s.icon}</span>
              <p className="mt-3 text-3xl font-extrabold text-navy">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">These figures are demonstration data shown until real platform statistics are connected. They are not live platform statistics.</p>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Popular service categories</h2><p className="mt-1 text-slate-500">Find the exact skill you need — from design to tutoring.</p></div>
          <Link to="/explore" className="btn-outline">View all services</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/explore?category=${c.slug}`} className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
              <SmartImage src={c.image} alt={`${c.name} — service category`} className="h-28 w-full object-cover" />
              <div className="p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-brand">{CATEGORY_ICONS[c.icon]}</span>
                <h3 className="mt-3 text-sm font-bold text-navy group-hover:text-brand">{c.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{c.description}</p>
                <p className="mt-2 text-xs font-bold text-brand">{c.serviceCount} services →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div><h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Featured services</h2><p className="mt-1 text-slate-500">Hand-picked services from verified student talent.</p></div>
            <Link to="/explore" className="btn-outline">Browse marketplace</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s) => <ServiceCard key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      {/* TOP TALENTS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Top talents</h2>
        <p className="mt-1 text-slate-500">Verified sellers from the University of Barishal. <DemoBadge /></p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topSellers.map((s) => (
            <article key={s.id} className="card p-5 text-center transition hover:shadow-lift">
              <SmartImage src={s.avatar} alt={`Portrait of ${s.name}`} className="mx-auto h-20 w-20 rounded-full object-cover ring-4 ring-blue-50" />
              <h3 className="mt-3 flex items-center justify-center gap-1.5 font-bold text-navy">{s.name}{s.verified && <BadgeCheck size={16} className="text-brand" />}</h3>
              <p className="text-xs text-slate-500">{s.university} · {s.department}</p>
              <p className="mt-2"><Stars rating={s.rating} /> <span className="text-xs text-slate-500">({s.reviewsCount})</span></p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">{s.skills.map((k) => <span key={k} className="chip">{k}</span>)}</div>
              <p className="mt-3 text-xs text-slate-500">{s.completedOrders} orders completed · Responds {s.responseTime}</p>
              <Link to={`/explore?search=${encodeURIComponent(s.skills[0])}`} className="btn-outline mt-4 w-full">View Profile</Link>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-extrabold sm:text-3xl">How SkillNest works</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {[
              { title: 'For Sellers', steps: [['Join SkillNest', 'Create your free account and verified student profile.'], ['Showcase Your Skills', 'Publish services with portfolio, pricing and delivery time.'], ['Get Orders and Earn Money', 'Deliver great work, get paid 90% of every completed order.']] },
              { title: 'For Buyers', steps: [['Explore Services', 'Search and filter by category, price and rating.'], ['Choose Your Talent', 'Compare verified profiles, portfolios and reviews.'], ['Get Your Work Done', 'Place an order, track progress and approve the delivery.']] },
            ].map((col) => (
              <div key={col.title} className="rounded-3xl bg-white/5 p-6 sm:p-8">
                <h3 className="text-lg font-bold">{col.title}</h3>
                <ol className="mt-5 space-y-5">
                  {col.steps.map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-extrabold">{i + 1}</span>
                      <div><p className="font-bold">{t}</p><p className="text-sm text-slate-300">{d}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY + MISSION */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Why choose SkillNest</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Student Empowerment', 'Students earn while they study, building real careers before graduation.'],
            ['Affordable Services', 'Quality work at student-friendly prices, in BDT.'],
            ['Verified Profiles', 'Seller identities and university details are checked by admins.'],
            ['Transparent Commission', 'A flat, honest 10% on completed orders. Sellers keep 90%.'],
            ['Multiple Skill Categories', 'Ten categories — design, code, writing, tutoring and more.'],
            ['Easy Communication', 'Built-in messaging keeps every order in one place.'],
            ['Growing Opportunities', 'New categories and universities are added as we grow.'],
            ['Local, Then Global', 'Starting in Barishal, expanding across Bangladesh and beyond.'],
          ].map(([t, d]) => (
            <div key={t} className="card p-5"><CheckCircle2 className="text-success" size={22} /><h3 className="mt-3 font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-slate-500">{d}</p></div>
          ))}
        </div>

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-2">
          <SmartImage src={MISSION_IMAGE} alt="Young entrepreneurs and university students working together" className="h-72 w-full rounded-3xl object-cover sm:h-80" />
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Mission &amp; Vision</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">From Campus to the World.</h2>
            <p className="mt-4 text-slate-600"><strong className="text-navy">Mission:</strong> To create an accessible, reliable, and opportunity-driven marketplace where skilled individuals can showcase their abilities, connect with potential customers, sell their services, and generate income.</p>
            <p className="mt-3 text-slate-600"><strong className="text-navy">Vision:</strong> To become a trusted and leading skill-based marketplace that empowers individuals to transform their talents into income, starting from university campuses and expanding opportunities to the world.</p>
            <ol className="mt-5 space-y-2 text-sm font-semibold text-navy">
              <li className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">1</span> University of Barishal — our launch campus</li>
              <li className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">2</span> Universities across Bangladesh</li>
              <li className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">3</span> Bangladeshi talent, international opportunities</li>
            </ol>
          </div>
        </div>
        <div className="mt-10 overflow-hidden rounded-3xl">
          <SmartImage src={ABOUT_IMAGE} alt="University students collaborating on creative digital projects" className="h-56 w-full object-cover sm:h-72" />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3"><h2 className="text-2xl font-extrabold text-navy sm:text-3xl">What people say</h2><DemoBadge label="Demo testimonials" /></div>
          <p className="mt-1 text-sm text-slate-500">Sample testimonials shown for demonstration. They are not genuine customer feedback.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card p-6">
                <Stars rating={5} />
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-600">“{t.text}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <SmartImage src={t.avatar} alt={`Portrait of ${t.name}`} className="h-10 w-10 rounded-full object-cover" />
                  <div><p className="text-sm font-bold text-navy">{t.name}</p><p className="text-xs text-slate-500">{t.role}</p></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-navy to-brand px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Have a Skill? It&apos;s Time to Earn.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">Join SkillNest and turn your talent into real opportunities.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/register?role=seller" className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-navy transition hover:bg-slate-100">Start Selling</Link>
            <Link to="/explore" className="rounded-xl border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">Explore Services</Link>
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-300"><Search size={13} /> No listing fees to start · 10% commission only on completed orders</p>
        </div>
      </section>
    </main>
  )
}
