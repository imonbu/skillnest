import { splitPayment, uniqueRef } from '../utils/format'

/**
 * Payment provider adapter architecture.
 *
 * Real money NEVER moves in this app until a genuine merchant gateway is
 * connected server-side. No card details are collected or stored, and no
 * secret API keys exist in frontend code. Payment verification must happen
 * in a Supabase Edge Function using the provider's trusted response.
 *
 * Future providers (bKash, Nagad, SSLCommerz) implement PaymentProvider
 * on the backend; the frontend only ever calls `initiateDemoPayment` or
 * an admin-confirmed manual payment.
 */

export interface PaymentRequest {
  orderRef: string
  amount: number
  currency: string
  buyerName: string
  method: 'bKash' | 'Nagad' | 'SSLCommerz' | 'Bank Transfer' | 'Demo'
}

export interface PaymentResult {
  ok: boolean
  transactionRef: string
  provider: string
  status: 'demo-confirmed' | 'manual-pending' | 'failed'
  message: string
}

export interface PaymentProvider {
  name: string
  /** Live providers are NOT implemented in the browser build. */
  initiate(_req: PaymentRequest): Promise<PaymentResult>
  verify(_transactionRef: string): Promise<boolean>
}

/** Demo provider: simulates a successful payment for demonstration only. */
export class DemoPaymentProvider implements PaymentProvider {
  name = 'Demo (no real money)'
  async initiate(req: PaymentRequest): Promise<PaymentResult> {
    await new Promise((r) => setTimeout(r, 900))
    return {
      ok: true,
      transactionRef: uniqueRef('TXN'),
      provider: this.name,
      status: 'demo-confirmed',
      message: `Demo payment of ৳${req.amount.toLocaleString('en-US')} recorded for order ${req.orderRef}. No real money moved.`,
    }
  }
  async verify(_transactionRef: string): Promise<boolean> {
    // In production, verify against the provider's server-side API.
    return true
  }
}

/** Placeholder adapters — intentionally unimplemented until merchant onboarding. */
export class BkashProvider implements PaymentProvider {
  name = 'bKash'
  async initiate(): Promise<PaymentResult> { throw new Error('bKash is not connected. Complete merchant onboarding and deploy the server-side adapter first.') }
  async verify(): Promise<boolean> { throw new Error('bKash is not connected.') }
}
export class NagadProvider implements PaymentProvider {
  name = 'Nagad'
  async initiate(): Promise<PaymentResult> { throw new Error('Nagad is not connected. Complete merchant onboarding and deploy the server-side adapter first.') }
  async verify(): Promise<boolean> { throw new Error('Nagad is not connected.') }
}
export class SslCommerzProvider implements PaymentProvider {
  name = 'SSLCommerz'
  async initiate(): Promise<PaymentResult> { throw new Error('SSLCommerz is not connected. Complete merchant onboarding and deploy the server-side adapter first.') }
  async verify(): Promise<boolean> { throw new Error('SSLCommerz is not connected.') }
}

export const demoProvider = new DemoPaymentProvider()

/**
 * Commission split for an order. Idempotent by order ref: callers must
 * record the split once per order and never re-deduct on retries.
 * Example: ৳1,000 -> commission ৳100, seller earns ৳900.
 */
export function calculateCommission(amount: number, commissionRate: number) {
  return splitPayment(amount, commissionRate)
}

/** Manual payment workflow: an admin confirms receipt (e.g. bKash send-money) before an order moves to Payment Confirmed. */
export function manualPaymentInstructions(method: string): string {
  return `Manual payment via ${method}: the buyer sends payment outside the platform and an admin confirms receipt before the order is marked Payment Confirmed. Seller earnings are released only after the order is Completed and approved.`
}
