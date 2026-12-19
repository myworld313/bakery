import type { CartItem } from './cart'
import { supabase } from '../lib/supabase'
import { refreshItems } from './storage'

export async function verifyCart(items: CartItem[], signal: AbortSignal) {
  if (!supabase) throw new Error('Could not verify current prices. Please try again.')
  const { data, error } = await supabase.from('products')
    .select('id,name,price_cents,sold_out')
    .eq('is_published', true)
    .in('id', items.map(i => i.id))
    .abortSignal(signal)
  if (error) throw new Error('Could not verify current prices. Please try again.')
  const updated = refreshItems(items, data)
  const changed = updated.length !== items.length || updated.some((item, i) =>
    item.priceCents !== items[i].priceCents || item.name !== items[i].name)
  return changed ? updated : items
}
