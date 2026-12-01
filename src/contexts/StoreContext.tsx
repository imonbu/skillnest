import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Order, OrderStatus, PlatformSettings, Seller, Service, Withdrawal } from '../types'
import { DEFAULT_SETTINGS, ORDERS, SELLERS, SERVICES, WITHDRAWALS } from '../data/demo'
import { splitPayment, uniqueRef } from '../utils/format'

interface StoreCtx {
  services: Service[]
  orders: Order[]
  sellers: Seller[]
  withdrawals: Withdrawal[]
  settings: PlatformSettings
  addService: (s: Omit<Service, 'id' | 'sellerName' | 'sellerAvatar' | 'rating' | 'reviewsCount' | 'ordersCount' | 'featured' | 'status' | 'createdAt'>) => void
  updateService: (id: string, patch: Partial<Service>) => void
  deleteService: (id: string) => void
  placeOrder: (service: Service, buyerName: string, buyerId: string, requirements: string) => Order
  updateOrderStatus: (id: string, status: OrderStatus, by: string) => void
  addWithdrawal: (w: Omit<Withdrawal, 'id' | 'status' | 'createdAt'>) => void
  updateWithdrawal: (id: string, status: Withdrawal['status']) => void
  updateSeller: (id: string, patch: Partial<Seller>) => void
  updateSettings: (patch: Partial<PlatformSettings>) => void
  resetDemo: () => void
}

const Ctx = createContext<StoreCtx | null>(null)
const KEY = 'skillnest-store-v1'

interface Persisted { services: Service[]; orders: Order[]; sellers: Seller[]; withdrawals: Withdrawal[]; settings: PlatformSettings }

function load(): Persisted {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Persisted
  } catch { /* fall through */ }
  return { services: SERVICES, orders: ORDERS, sellers: SELLERS, withdrawals: WITHDRAWALS, settings: DEFAULT_SETTINGS }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>(load)
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])

  const value = useMemo<StoreCtx>(() => ({
    ...state,
    addService(s) {
      setState((prev) => ({ ...prev, services: [{ ...s, id: `sv-${Date.now()}`, sellerName: 'You', sellerAvatar: '', rating: 0, reviewsCount: 0, ordersCount: 0, featured: false, status: 'pending', createdAt: new Date().toISOString() }, ...prev.services] }))
    },
    updateService(id, patch) {
      setState((prev) => ({ ...prev, services: prev.services.map((x) => (x.id === id ? { ...x, ...patch } : x)) }))
    },
    deleteService(id) {
      setState((prev) => ({ ...prev, services: prev.services.filter((x) => x.id !== id) }))
    },
    placeOrder(service, buyerName, buyerId, requirements) {
      const { commission, sellerEarnings } = splitPayment(service.price, state.settings.commissionRate)
      const order: Order = {
        id: `o-${Date.now()}`, ref: uniqueRef('SN'), serviceId: service.id, serviceTitle: service.title,
        serviceImage: service.image, buyerId, buyerName, sellerId: service.sellerId, sellerName: service.sellerName,
        amount: service.price, commission, sellerEarnings, status: 'Pending Payment', requirements,
        deliveryDays: service.deliveryDays, createdAt: new Date().toISOString(),
        history: [{ at: new Date().toISOString(), label: 'Order placed — awaiting payment (demo)', by: buyerName }],
      }
      setState((prev) => ({ ...prev, orders: [order, ...prev.orders] }))
      return order
    },
    updateOrderStatus(id, status, by) {
      setState((prev) => ({ ...prev, orders: prev.orders.map((o) => (o.id === id ? { ...o, status, history: [...o.history, { at: new Date().toISOString(), label: `Status changed to ${status}`, by }] } : o)) }))
    },
    addWithdrawal(w) {
      setState((prev) => ({ ...prev, withdrawals: [{ ...w, id: `w-${Date.now()}`, status: 'Pending', createdAt: new Date().toISOString() }, ...prev.withdrawals] }))
    },
    updateWithdrawal(id, status) {
      setState((prev) => ({ ...prev, withdrawals: prev.withdrawals.map((x) => (x.id === id ? { ...x, status } : x)) }))
    },
    updateSeller(id, patch) {
      setState((prev) => ({ ...prev, sellers: prev.sellers.map((x) => (x.id === id ? { ...x, ...patch } : x)) }))
    },
    updateSettings(patch) {
      setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }))
    },
    resetDemo() {
      localStorage.removeItem(KEY)
      setState({ services: SERVICES, orders: ORDERS, sellers: SELLERS, withdrawals: WITHDRAWALS, settings: DEFAULT_SETTINGS })
    },
  }), [state])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore(): StoreCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
