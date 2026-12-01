import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
const forceDemo = import.meta.env.VITE_DEMO_MODE === 'true'

/** True when no Supabase credentials are configured (or demo is forced). */
export const isDemoMode = forceDemo || !url || !anonKey

export const supabase = !isDemoMode
  ? createClient(url as string, anonKey as string)
  : null

/** In production, auth/order/payment calls go through Supabase.
 *  In demo mode the app uses local demo data (src/data/demo.ts) and
 *  localStorage, and every demo surface is labelled DEMO. */
export function supabaseStatus(): { mode: 'demo' | 'live'; configured: boolean } {
  return { mode: isDemoMode ? 'demo' : 'live', configured: !isDemoMode }
}
