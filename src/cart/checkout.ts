import { FunctionsHttpError } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import type { CartItem } from './cart'
import { isStripeCheckoutUrl } from './stripe'

export type CheckoutDetails = {
  customer_name: string
  customer_email: string | null
  customer_phone: string | null
  pickup_at: string // ISO time
  notes: string | null
}

// Sends ids + quantities only; the server looks up prices. Returns Stripe's payment page URL.
export async function startCheckout(items: CartItem[], details: CheckoutDetails, signal: AbortSignal): Promise<string> {
  if (!supabase) throw new Error('We couldn’t reach the bakery. Check your connection and try again.')
  const { data, error } = await supabase.functions.invoke<{ url: string; order_id: string }>('create-checkout', {
    signal,
    body: { ...details, items: items.map((i) => ({ product_id: i.id, quantity: i.qty })) },
  })
  if (error) {
    // The function puts a customer-ready message in { error }
    if (error instanceof FunctionsHttpError) {
      const body = (await error.context.json().catch(() => null)) as { error?: string } | null
      throw new Error(body?.error ?? 'Could not place the order')
    }
    throw new Error('We couldn’t reach the bakery. Check your connection and try again.')
  }
  if (!data?.url || !isStripeCheckoutUrl(data.url)) throw new Error('Could not place the order')
  return data.url
}
