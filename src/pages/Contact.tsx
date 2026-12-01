import { useState } from 'react'
import { Mail, MapPin } from 'lucide-react'

const FAQS = [
  { q: 'How does SkillNest earn money?', a: 'SkillNest charges a transparent 10% commission on successfully completed orders. Sellers keep 90%. For a ৳1,000 order, SkillNest earns ৳100 and the seller receives ৳900.' },
  { q: 'Who can sell on SkillNest?', a: 'At launch, University of Barishal students are prioritised. The platform is designed to open to other universities and the general public later.' },
  { q: 'How do I pay for an order?', a: 'The initial version uses a clearly labelled demo payment mode and an admin-confirmed manual payment workflow. Real bKash, Nagad and SSLCommerz integrations require merchant onboarding and are not live yet.' },
  { q: 'When do sellers get paid?', a: 'Seller earnings are released only after an order is completed and approved under the platform policy. Withdrawals can be requested via bKash, Nagad or bank transfer (demo in this version).' },
  { q: 'How are sellers verified?', a: 'Admins review seller applications, including university and student ID information. Private student information is never shown publicly.' },
]

export function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold text-navy">Contact us</h1>
      <p className="mt-1 text-slate-500">Questions about SkillNest? Send us a message — we reply as soon as we can.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="card p-6 sm:p-8">
          {sent ? (
            <div className="rounded-2xl bg-emerald-50 p-6 text-emerald-800" role="status">
              <p className="font-bold">Message received (demo).</p>
              <p className="mt-1 text-sm">Thanks, {form.name || 'friend'} — this is a demo form, so no email was actually sent. In production this connects to the SkillNest support inbox.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }} className="btn-outline mt-4">Send another message</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
              <div><label className="label" htmlFor="c-name">Your name *</label><input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
              <div><label className="label" htmlFor="c-email">Email *</label><input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" /></div>
              <div><label className="label" htmlFor="c-msg">Message *</label><textarea id="c-msg" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input resize-none" placeholder="How can we help?" /></div>
              <button type="submit" className="btn-primary">Send Message</button>
            </form>
          )}
          <section className="mt-10">
            <h2 className="text-lg font-bold text-navy">Frequently asked questions</h2>
            <div className="mt-4 space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="card !shadow-none p-4">
                  <summary className="cursor-pointer font-semibold text-navy">{f.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <aside className="space-y-4">
          <div className="card p-5">
            <p className="flex items-start gap-2 text-sm text-slate-600"><MapPin size={17} className="mt-0.5 shrink-0 text-brand" /> <span><strong className="text-navy">Location</strong><br />University of Barishal, Bangladesh</span></p>
            <p className="mt-3 flex items-start gap-2 text-sm text-slate-600"><Mail size={17} className="mt-0.5 shrink-0 text-brand" /> <span><strong className="text-navy">Email</strong><br />hello@skillnest.example <span className="text-slate-400">(placeholder)</span></span></p>
            <p className="mt-3 text-xs text-slate-500">No real phone number or official social accounts are published yet — these are placeholders until SkillNest announces them.</p>
          </div>
          <div className="rounded-2xl bg-navy p-5 text-white">
            <h2 className="font-bold">Want to sell your skills?</h2>
            <p className="mt-1 text-sm text-slate-300">Create a seller account and publish your first service in minutes.</p>
            <a href="#/register?role=seller" className="mt-4 inline-block rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-navy">Become a Seller</a>
          </div>
        </aside>
      </div>
    </main>
  )
}
