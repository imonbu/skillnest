import type { ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { StoreProvider } from './contexts/StoreContext'
import type { Role } from './types'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { ExploreServices } from './pages/ExploreServices'
import { ServiceDetails } from './pages/ServiceDetails'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { SellerDashboard } from './pages/SellerDashboard'
import { BuyerDashboard } from './pages/BuyerDashboard'
import { AdminDashboard } from './pages/AdminDashboard'
import { Legal } from './pages/Legal'

function Protected({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (!roles.includes(user.role)) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold text-navy">Access denied</h1>
        <p className="mt-2 text-slate-500">This page is for {roles.join(' / ')} accounts. You are signed in as a {user.role}.</p>
        <a href="#/" className="btn-primary mt-6 inline-flex">Back to Home</a>
      </main>
    )
  }
  return <>{children}</>
}

function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <h1 className="text-4xl font-extrabold text-navy">404</h1>
      <p className="mt-2 text-slate-500">This page does not exist. It may have been moved, or the link may be wrong.</p>
      <a href="#/" className="btn-primary mt-6 inline-flex">Back to Home</a>
    </main>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <HashRouter>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/explore" element={<ExploreServices />} />
                <Route path="/service/:id" element={<ServiceDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/privacy" element={<Legal kind="privacy" />} />
                <Route path="/terms" element={<Legal kind="terms" />} />
                <Route path="/seller" element={<Protected roles={['seller', 'admin']}><SellerDashboard /></Protected>} />
                <Route path="/buyer" element={<Protected roles={['buyer', 'admin']}><BuyerDashboard /></Protected>} />
                <Route path="/admin" element={<Protected roles={['admin']}><AdminDashboard /></Protected>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </HashRouter>
      </StoreProvider>
    </AuthProvider>
  )
}
