import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import type { Role } from '../types'
import { useAuth } from '../contexts/AuthContext'
import { DemoBadge } from '../components/ui/Shared'

export function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [role, setRole] = useState<Role>((params.get('role') as Role) || 'buyer')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', university: 'University of Barishal', department: '', studentId: '', skills: '', bio: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (role === 'seller' && (!form.university || !form.department || !form.studentId)) { setError('Sellers must provide university, department and student ID (demo verification).'); return }
    const res = register({ name: form.name, email: form.email, password: form.password, role, university: form.university, department: form.department })
    if (!res.ok) { setError(res.error ?? 'Registration failed.'); return }
    setSuccess(true)
    setTimeout(() => navigate(role === 'seller' ? '/seller' : '/buyer'), 1200)
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="card p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy">Create your account</h1>
        <p className="mt-1 text-sm text-slate-500">Join SkillNest — from campus to the world. <DemoBadge label="Demo auth" /></p>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5" role="group" aria-label="Choose account type">
          {(['buyer', 'seller'] as Role[]).map((r) => (
            <button key={r} type="button" onClick={() => setRole(r)} className={`rounded-xl px-4 py-3 text-sm font-bold capitalize ${role === r ? 'bg-navy text-white shadow' : 'text-slate-600 hover:bg-white'}`}>
              {r === 'buyer' ? '🛒 Buyer Account' : '💼 Seller Account'}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">{role === 'seller' ? 'Sell your skills and earn 90% of every completed order. University of Barishal students are prioritised at launch.' : 'Hire verified student talent for your projects. You can apply to become a seller later from your dashboard.'}</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label" htmlFor="name">Full name *</label><input id="name" required value={form.name} onChange={set('name')} className="input" placeholder="Your full name" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="email">Email *</label><input id="email" type="email" required value={form.email} onChange={set('email')} className="input" placeholder="you@example.com" /></div>
            <div><label className="label" htmlFor="phone">Phone number *</label><input id="phone" type="tel" required value={form.phone} onChange={set('phone')} className="input" placeholder="01XXXXXXXXX" /></div>
          </div>
          <div><label className="label" htmlFor="password">Password *</label><input id="password" type="password" required minLength={6} value={form.password} onChange={set('password')} className="input" placeholder="At least 6 characters" /></div>
          {role === 'seller' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="university">University *</label>
                  <select id="university" value={form.university} onChange={set('university')} className="input">
                    <option>University of Barishal</option><option>University of Dhaka</option><option>BUET</option><option>Other university</option><option>Not a student (general public — coming soon)</option>
                  </select>
                </div>
                <div><label className="label" htmlFor="department">Department *</label><input id="department" required={role === 'seller'} value={form.department} onChange={set('department')} className="input" placeholder="e.g. Computer Science & Engineering" /></div>
              </div>
              <div><label className="label" htmlFor="studentId">Student ID *</label><input id="studentId" required={role === 'seller'} value={form.studentId} onChange={set('studentId')} className="input" placeholder="Your student ID (kept private — never shown publicly)" /></div>
              <div><label className="label" htmlFor="skills">Your skills</label><input id="skills" value={form.skills} onChange={set('skills')} className="input" placeholder="Logo Design, Figma, Video Editing…" /></div>
              <div><label className="label" htmlFor="bio">Short biography</label><textarea id="bio" rows={3} value={form.bio} onChange={set('bio')} className="input resize-none" placeholder="Tell buyers what you do best…" /></div>
            </>
          )}
          {error && <p className="text-sm font-semibold text-red-600" role="alert">{error}</p>}
          {success && <p className="rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700" role="status">Account created (demo). Email verification is simulated in demo mode — in production Supabase Auth sends a real verification email. Redirecting…</p>}
          <button type="submit" className="btn-primary w-full !py-3">Create Account</button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-brand hover:underline">Log in</Link></p>
      </div>
    </main>
  )
}
