import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Role, User } from '../types'
import { U_SMALL } from '../data/demo'

const DEMO_USERS: (User & { password: string })[] = [
  { id: 'admin1', name: 'SkillNest Admin', email: 'admin@skillnest.demo', role: 'admin', avatar: U_SMALL('photo-1472099645785-5658abf4ff4e'), joinedAt: '2026-01-01T00:00:00Z', password: 'demo123' },
  { id: 's1', name: 'Ayesha Rahman', email: 'seller@skillnest.demo', role: 'seller', avatar: U_SMALL('photo-1494790108377-be9c29b29330'), university: 'University of Barishal', department: 'Computer Science & Engineering', bio: 'Brand designer helping startups look world-class.', skills: ['Logo Design', 'Branding', 'Figma'], verified: true, joinedAt: '2026-03-10T00:00:00Z', password: 'demo123' },
  { id: 'b1', name: 'Karim Uddin', email: 'buyer@skillnest.demo', role: 'buyer', avatar: U_SMALL('photo-1507003211169-0a1dd7228f2d'), joinedAt: '2026-05-02T00:00:00Z', password: 'demo123' },
]

export const DEMO_ACCOUNTS = DEMO_USERS.map(({ password: _p, ...u }) => u)

interface AuthCtx {
  user: User | null
  login: (email: string, password: string) => { ok: boolean; error?: string }
  register: (data: { name: string; email: string; password: string; role: Role; university?: string; department?: string }) => { ok: boolean; error?: string }
  logout: () => void
  updateProfile: (patch: Partial<User>) => void
}

const Ctx = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem('skillnest-user')
      return raw ? (JSON.parse(raw) as User) : null
    } catch { return null }
  })
  useEffect(() => {
    if (user) localStorage.setItem('skillnest-user', JSON.stringify(user))
    else localStorage.removeItem('skillnest-user')
  }, [user])

  const value = useMemo<AuthCtx>(() => ({
    user,
    login(email, password) {
      const found = DEMO_USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
      if (!found) return { ok: false, error: 'No demo account with that email. Use a demo account below, or register.' }
      if (found.password !== password) return { ok: false, error: 'Incorrect password for this demo account.' }
      const { password: _p, ...safe } = found
      setUser(safe)
      return { ok: true }
    },
    register(data) {
      if (DEMO_USERS.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase())) {
        return { ok: false, error: 'An account with this email already exists in demo mode.' }
      }
      const newUser: User = { id: `u-${Date.now()}`, name: data.name, email: data.email, role: data.role, avatar: U_SMALL('photo-1534528741775-53994a69daeb'), university: data.university, department: data.department, verified: false, joinedAt: new Date().toISOString() }
      setUser(newUser)
      return { ok: true }
    },
    logout() { setUser(null) },
    updateProfile(patch) { setUser((u) => (u ? { ...u, ...patch } : u)) },
  }), [user])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth(): AuthCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
