import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { CATEGORIES } from '../../data/demo'
import { Logo } from '../ui/Shared'

function SocialIcon({ label, href, path }: { label: string; href: string; path: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} (placeholder)`} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
    </a>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="rounded-2xl bg-white/95 p-3 inline-block"><Logo /></div>
          <p className="mt-4 text-sm leading-relaxed">Your Skills. Your Income. Your Future.<br />A student-powered skill marketplace — from campus to the world.</p>
          <p className="mt-3 flex items-start gap-2 text-sm"><MapPin size={16} className="mt-0.5 shrink-0" /> University of Barishal, Bangladesh</p>
          <div className="mt-4 flex gap-2">
            <SocialIcon label="Facebook" href="https://facebook.com" path="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.5v7h3z" />
            <SocialIcon label="Instagram" href="https://instagram.com" path="M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zm6.8-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM12 4.2c-2.5 0-2.8 0-3.8.1a5 5 0 0 0-1.7.3 3.4 3.4 0 0 0-1.9 1.9 5 5 0 0 0-.3 1.7c-.1 1-.1 1.3-.1 3.8s0 2.8.1 3.8a5 5 0 0 0 .3 1.7 3.4 3.4 0 0 0 1.9 1.9 5 5 0 0 0 1.7.3c1 .1 1.3.1 3.8.1s2.8 0 3.8-.1a5 5 0 0 0 1.7-.3 3.4 3.4 0 0 0 1.9-1.9 5 5 0 0 0 .3-1.7c.1-1 .1-1.3.1-3.8s0-2.8-.1-3.8a5 5 0 0 0-.3-1.7 3.4 3.4 0 0 0-1.9-1.9 5 5 0 0 0-1.7-.3c-1-.1-1.3-.1-3.8-.1zM12 2.5c2.6 0 2.9 0 3.9.1a6.7 6.7 0 0 1 2.2.4 5.1 5.1 0 0 1 2.9 2.9 6.7 6.7 0 0 1 .4 2.2c.1 1 .1 1.3.1 3.9s0 2.9-.1 3.9a6.7 6.7 0 0 1-.4 2.2 5.1 5.1 0 0 1-2.9 2.9 6.7 6.7 0 0 1-2.2.4c-1 .1-1.3.1-3.9.1s-2.9 0-3.9-.1a6.7 6.7 0 0 1-2.2-.4 5.1 5.1 0 0 1-2.9-2.9 6.7 6.7 0 0 1-.4-2.2c-.1-1-.1-1.3-.1-3.9s0-2.9.1-3.9a6.7 6.7 0 0 1 .4-2.2 5.1 5.1 0 0 1 2.9-2.9 6.7 6.7 0 0 1 2.2-.4c1-.1 1.3-.1 3.9-.1z" />
            <SocialIcon label="LinkedIn" href="https://linkedin.com" path="M6.9 8.6H3.6V21h3.3V8.6zM5.2 3.5a1.9 1.9 0 1 0 0 3.9 1.9 1.9 0 0 0 0-3.9zM21 13.4c0-3.2-1.7-4.8-4-4.8-1.5 0-2.5.8-3 1.6V8.6h-3.3V21h3.3v-6.6c0-1.6.7-2.6 2-2.6 1.2 0 1.8.8 1.8 2.6V21H21v-7.6z" />
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-white" to="/">Home</Link></li>
            <li><Link className="hover:text-white" to="/explore">Explore Services</Link></li>
            <li><Link className="hover:text-white" to="/about">About Us</Link></li>
            <li><Link className="hover:text-white" to="/contact">Contact Us</Link></li>
            <li><Link className="hover:text-white" to="/register?role=seller">Become a Seller</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">Service Categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.id}><Link className="hover:text-white" to={`/explore?category=${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">Legal</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-white" to="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white" to="/terms">Terms and Conditions</Link></li>
            <li><Link className="hover:text-white" to="/about">Our Mission</Link></li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">Contact email and official social accounts are placeholders until SkillNest publishes them.</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} SkillNest. All rights reserved.</p>
          <p>Commission: 10% on completed orders · Prices in BDT (৳)</p>
        </div>
      </div>
    </footer>
  )
}
