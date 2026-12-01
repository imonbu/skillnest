import { useState } from 'react'
import { Send } from 'lucide-react'
import type { Order, OrderStatus } from '../../types'
import { useStore } from '../../contexts/StoreContext'
import { useAuth } from '../../contexts/AuthContext'
import { CONVERSATIONS } from '../../data/demo'
import { formatBDT, formatDate } from '../../utils/format'
import { EmptyState, SmartImage, StatusPill } from '../ui/Shared'

export const ORDER_FLOW: OrderStatus[] = ['Pending Payment', 'Payment Confirmed', 'Order Accepted', 'In Progress', 'Work Submitted', 'Revision Requested', 'Completed']

export function OrderList({ orders, role }: { orders: Order[]; role: 'buyer' | 'seller' | 'admin' }) {
  const { updateOrderStatus } = useStore()
  const { user } = useAuth()
  const [openId, setOpenId] = useState<string | null>(null)

  if (orders.length === 0) return <EmptyState title="No orders here yet" text="Orders placed on the marketplace will appear here with full status tracking." />

  const sellerActions = (o: Order) => {
    const acts: { label: string; to: OrderStatus; cls: string }[] = []
    if (o.status === 'Payment Confirmed') acts.push({ label: 'Accept Order', to: 'Order Accepted', cls: 'btn-primary' })
    if (o.status === 'Order Accepted') acts.push({ label: 'Start Work', to: 'In Progress', cls: 'btn-primary' })
    if (o.status === 'In Progress' || o.status === 'Revision Requested') acts.push({ label: 'Submit Work', to: 'Work Submitted', cls: 'btn-primary' })
    return acts
  }
  const buyerActions = (o: Order) => {
    const acts: { label: string; to: OrderStatus; cls: string }[] = []
    if (o.status === 'Work Submitted') {
      acts.push({ label: 'Accept & Complete', to: 'Completed', cls: 'btn-primary' })
      acts.push({ label: 'Request Revision', to: 'Revision Requested', cls: 'btn-outline' })
    }
    if (o.status === 'Pending Payment') acts.push({ label: 'Cancel Order', to: 'Cancelled', cls: 'btn-outline' })
    if (['In Progress', 'Order Accepted', 'Payment Confirmed'].includes(o.status)) acts.push({ label: 'Raise Dispute', to: 'Disputed', cls: 'btn-outline' })
    return acts
  }

  return (
    <div className="space-y-4">
      {orders.map((o) => {
        const acts = role === 'seller' ? sellerActions(o) : role === 'buyer' ? buyerActions(o) : []
        const open = openId === o.id
        return (
          <article key={o.id} className="card p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex gap-3">
                <SmartImage src={o.serviceImage} alt={o.serviceTitle} className="h-16 w-16 rounded-xl object-cover" />
                <div>
                  <p className="text-sm font-bold text-navy">{o.serviceTitle}</p>
                  <p className="text-xs text-slate-500">{o.ref} · {role === 'buyer' ? `Seller: ${o.sellerName}` : `Buyer: ${o.buyerName}`} · {formatDate(o.createdAt)}</p>
                  <p className="mt-1 text-xs text-slate-500">Requirements: {o.requirements}</p>
                </div>
              </div>
              <div className="text-right">
                <StatusPill status={o.status} />
                <p className="mt-2 text-lg font-extrabold text-navy">{formatBDT(o.amount)}</p>
                <p className="text-xs text-slate-500">Commission {formatBDT(o.commission)} · Seller {formatBDT(o.sellerEarnings)}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {acts.map((a) => (
                <button key={a.label} onClick={() => updateOrderStatus(o.id, a.to, user?.name ?? role)} className={`${a.cls} !py-2 !px-4`}>{a.label}</button>
              ))}
              <button onClick={() => setOpenId(open ? null : o.id)} className="btn-outline !py-2 !px-4">{open ? 'Hide history' : 'Activity history'}</button>
            </div>
            {open && (
              <ol className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {o.history.map((h, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-600"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" /><span>{h.label} — <strong className="text-navy">{h.by}</strong> · {formatDate(h.at)}</span></li>
                ))}
              </ol>
            )}
          </article>
        )
      })}
    </div>
  )
}

export function MessagesPanel() {
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id)
  const [draft, setDraft] = useState('')
  const [convs, setConvs] = useState(CONVERSATIONS)
  const active = convs.find((c) => c.id === activeId) ?? convs[0]

  const send = () => {
    if (!draft.trim()) return
    setConvs((prev) => prev.map((c) => (c.id === active.id ? { ...c, lastMessage: draft.trim(), lastAt: new Date().toISOString(), messages: [...c.messages, { from: 'me' as const, text: draft.trim(), at: new Date().toISOString() }] } : c)))
    setDraft('')
  }

  return (
    <div className="card grid overflow-hidden md:grid-cols-[280px_1fr]">
      <div className="border-b border-slate-100 md:border-b-0 md:border-r">
        <h3 className="border-b border-slate-100 px-4 py-3 text-sm font-bold text-navy">Conversations <span className="demo-badge ml-1">Demo</span></h3>
        {convs.map((c) => (
          <button key={c.id} onClick={() => setActiveId(c.id)} className={`flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 ${c.id === active.id ? 'bg-blue-50' : ''}`}>
            <SmartImage src={c.withAvatar} alt={`Portrait of ${c.withName}`} className="h-10 w-10 shrink-0 rounded-full object-cover" />
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-sm font-bold text-navy">{c.withName}{c.unread > 0 && <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">{c.unread}</span>}</span>
              <span className="block truncate text-xs text-slate-500">{c.lastMessage}</span>
              {c.orderRef && <span className="text-[11px] font-semibold text-brand">Order {c.orderRef}</span>}
            </span>
          </button>
        ))}
      </div>
      <div className="flex min-h-[380px] flex-col">
        <div className="border-b border-slate-100 px-4 py-3 text-sm font-bold text-navy">{active.withName} {active.orderRef ? `· Order ${active.orderRef}` : ''}</div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {active.messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${m.from === 'me' ? 'bg-brand text-white' : 'bg-slate-100 text-navy'}`}>{m.text}<span className={`mt-1 block text-[11px] ${m.from === 'me' ? 'text-blue-100' : 'text-slate-400'}`}>{new Date(m.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 border-t border-slate-100 p-3">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send() }} placeholder="Write a message…" className="input" aria-label="Write a message" />
          <button onClick={send} className="btn-primary !px-4" aria-label="Send message"><Send size={17} /></button>
        </div>
        <p className="px-4 pb-3 text-xs text-slate-500">Demo chat — messages are stored locally. Only the buyer and seller on an order can access that conversation.</p>
      </div>
    </div>
  )
}
