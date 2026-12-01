import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { DemoBadge } from '../components/ui/Shared'

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showReset, setShowReset] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const res = login(email, password)
    if (!res.ok) { setError(res.error ?? 'Login failed.'); return }
    if (email.toLowerCase().startsWith('admin@')) navigate('/admin')
    else if (email.toLowerCase().startsWith('seller@')) navigate('/seller')
    else navigate('/buyer')
  }

  const fill = (e: string) => { setEmail(e); setPassword('demo123'); setError('') }

  return (
    <main className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="card p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">Log in to your SkillNest account. <DemoBadge label="Demo auth" /></p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" autoComplete="email" /></div>
          <div><label className="label" htmlFor="password">Password</label><input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" autoComplete="current-password" /></div>
          {error && <p className="text-sm font-semibold text-red-600" role="alert">{error}</p>}
          <button type="submit" className="btn-primary w-full !py-3">Log In</button>
        </form>
        <button onClick={() => setShowReset((v) => !v)} className="mt-3 text-sm font-semibold text-brand hover:underline">Forgot password?</button>
        {showReset && (
          <div className="mt-3 rounded-2xl bg-blue-50 p-4 text-sm text-slate-600">
            {resetSent ? 'Password reset link sent (demo — in production Supabase Auth sends a real email).' : (<>
              <p>Enter your email above, then click send. In demo mode no email is actually sent.</p>
              <button onClick={() => setResetSent(true)} className="btn-outline mt-3 !py-2">Send reset link (demo)</button>
            </>)}
          </div>
        )}
        <p className="mt-4 text-center text-sm text-slate-500">No account? <Link to="/register" className="font-bold text-brand hover:underline">Sign up</Link></p>
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-800">Demo accounts — password demo123</p>
          <div className="mt-2 space-y-1.5 text-sm">
            <button onClick={() => fill('admin@skillnest.demo')} className="block w-full rounded-lg bg-white px-3 py-2 text-left font-semibold text-navy hover:ring-2 hover:ring-brand">Admin — admin@skillnest.demo</button>
            <button onClick={() => fill('seller@skillnest.demo')} className="block w-full rounded-lg bg-white px-3 py-2 text-left font-semibold text-navy hover:ring-2 hover:ring-brand">Seller — seller@skillnest.demo</button>
            <button onClick={() => fill('buyer@skillnest.demo')} className="block w-full rounded-lg bg-white px-3 py-2 text-left font-semibold text-navy hover:ring-2 hover:ring-brand">Buyer — buyer@skillnest.demo</button>
          </div>
          <p className="mt-2 text-xs text-slate-500">Demo auth stores the session in your browser only. Real email verification and password reset require Supabase Auth (see README).</p>
        </div>
      </div>
    </main>
  )
}
