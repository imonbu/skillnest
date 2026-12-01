import { Link } from 'react-router-dom'
import { ABOUT_IMAGE, MISSION_IMAGE } from '../data/demo'
import { SmartImage } from '../components/ui/Shared'

export function About() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">About SkillNest</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">A student-powered skill marketplace</h1>
        <p className="mt-4 leading-relaxed text-slate-600">SkillNest is a student-powered skill marketplace designed to bridge the gap between talent and opportunity. We believe that everyone possesses valuable abilities, but not everyone has the right platform to turn those abilities into income.</p>
        <p className="mt-3 leading-relaxed text-slate-600">Starting from the University of Barishal, SkillNest aims to build a community where students can showcase their talents, connect with customers, gain practical experience, and develop their professional careers. Our ambition is to grow from a university-based initiative into a nationwide and eventually global marketplace.</p>
      </header>
      <SmartImage src={ABOUT_IMAGE} alt="Young entrepreneurs and university students working together" className="mt-8 h-64 w-full rounded-3xl object-cover sm:h-80" />

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-navy">Our Mission</h2>
          <p className="mt-3 leading-relaxed text-slate-600">To create an accessible, reliable, and opportunity-driven marketplace where skilled individuals can showcase their abilities, connect with potential customers, sell their services, and generate income.</p>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-navy">Our Vision</h2>
          <p className="mt-3 leading-relaxed text-slate-600">To become a trusted and leading skill-based marketplace that empowers individuals to transform their talents into income, starting from university campuses and expanding opportunities to the world.</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-navy">Core values</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Trust', 'Verified profiles, transparent 10% commission, and honest reviews.'],
            ['Opportunity', 'Every skill deserves a chance to earn — starting on campus.'],
            ['Quality', 'Great work, clear delivery times and fair revisions.'],
            ['Growth', 'From Barishal to Bangladesh to the world.'],
          ].map(([t, d]) => (
            <div key={t} className="card p-5"><h3 className="font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-slate-500">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid items-center gap-8 lg:grid-cols-2">
        <SmartImage src={MISSION_IMAGE} alt="Creative collaboration and global opportunity" className="h-64 w-full rounded-3xl object-cover sm:h-72" />
        <div>
          <h2 className="text-2xl font-extrabold text-navy">Our journey</h2>
          <ol className="mt-4 space-y-4">
            {[
              ['2026 — Launch at University of Barishal', 'Student sellers from Barishal publish the first services.'],
              ['Next — Across Bangladesh', 'Sellers from other universities and the general public join.'],
              ['Future — Beyond borders', 'Bangladeshi talent connects with international buyers.'],
            ].map(([t, d]) => (
              <li key={t}><p className="font-bold text-navy">{t}</p><p className="text-sm text-slate-500">{d}</p></li>
            ))}
          </ol>
          <div className="mt-6 flex gap-3">
            <Link to="/register?role=seller" className="btn-primary">Become a Seller</Link>
            <Link to="/explore" className="btn-outline">Explore Services</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
