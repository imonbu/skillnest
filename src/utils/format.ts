export const COMMISSION_RATE = 0.1

/** ৳1,000 order -> commission ৳100, seller earns ৳900. */
export function splitPayment(amount: number, commissionRate = COMMISSION_RATE) {
  const commission = Math.round(amount * commissionRate)
  return { amount, commission, sellerEarnings: amount - commission, commissionRate }
}

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export function uniqueRef(prefix: string): string {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}
