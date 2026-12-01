// SkillNest Edge Function: calculate-commission
// Deploys with:  supabase functions deploy calculate-commission
// Called (service role) when an order is marked Completed. It reads the
// order + platform_settings, computes the 10% commission exactly once
// (guarded by the unique commissions.order_id constraint), and writes the
// commission + transaction rows. Never trust a client-supplied split.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
)

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  const { order_id } = await req.json().catch(() => ({}))
  if (!order_id) return new Response(JSON.stringify({ error: 'order_id required' }), { status: 400 })

  const { data: order, error } = await supabase.from('orders').select('id, amount, status').eq('id', order_id).single()
  if (error || !order) return new Response(JSON.stringify({ error: 'order not found' }), { status: 404 })
  if (order.status !== 'Completed') return new Response(JSON.stringify({ error: 'order is not completed' }), { status: 409 })

  const { data: settings } = await supabase.from('platform_settings').select('commission_rate').eq('id', 1).single()
  const rate = Number(settings?.commission_rate ?? 0.1)
  const commission = Math.round(order.amount * rate)
  const sellerEarnings = order.amount - commission

  // Idempotent: the unique constraint on commissions.order_id rejects a second run.
  const { error: insertError } = await supabase.from('commissions').insert({ order_id, rate, amount: commission })
  if (insertError) {
    return new Response(JSON.stringify({ error: 'commission already recorded', detail: insertError.message }), { status: 409 })
  }
  await supabase.from('orders').update({ commission, seller_earnings: sellerEarnings }).eq('id', order_id)
  await supabase.from('transactions').insert([
    { order_id, ref: `TXN-COM-${order_id.slice(0, 8)}`, kind: 'commission', amount: commission, status: 'confirmed' },
    { order_id, ref: `TXN-EARN-${order_id.slice(0, 8)}`, kind: 'payout', amount: sellerEarnings, status: 'pending' },
  ])
  return new Response(JSON.stringify({ order_id, amount: order.amount, commission, seller_earnings: sellerEarnings, rate }), { headers: { 'Content-Type': 'application/json' } })
})
