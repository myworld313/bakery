import type { CartItem } from './cart.ts'

const KEY = 'sunday-loaf-cart'
export const MAX_QTY = 20
type SavedCart = { items: CartItem[]; session?: string }

function validItem(item: CartItem): boolean {
  return item != null && Number.isSafeInteger(item.id) && item.id > 0 &&
    typeof item.name === 'string' && typeof item.image === 'string' &&
    Number.isSafeInteger(item.priceCents) && item.priceCents >= 0 &&
    Number.isInteger(item.qty) && item.qty >= 1 && item.qty <= MAX_QTY
}

export function loadCart(): SavedCart {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    // Older versions stored the item array directly.
    const items = Array.isArray(saved) ? saved : saved?.items
    if (Array.isArray(items) && items.every(validItem) &&
        new Set(items.map(i => i.id)).size === items.length) {
      return { items, session: typeof saved.session === 'string' ? saved.session : undefined }
    }
  } catch {
    // Storage can be blocked or contain unreadable JSON.
  }
  return { items: [] }
}

// Returns false when the browser would not save it (blocked or full storage).
export function saveCart(items: CartItem[], checkoutUrl?: string): boolean {
  // Hosted Stripe checkout links include the session in the path, before the fragment.
  const session = checkoutUrl && new URL(checkoutUrl).pathname.split('/').find(part => part.startsWith('cs_'))
  try {
    localStorage.setItem(KEY, JSON.stringify({ items, session }))
    return true
  } catch {
    // Cart edits ignore this: the in-memory cart still works when storage is blocked or full.
    // Checkout must not, or the cart can't be cleared after payment.
    return false
  }
}

export function completePurchase(session: string) {
  if (loadCart().session !== session) return false
  // If the clear didn't stick, a reload would bring the paid items back, so don't report success.
  return saveCart([])
}

export function refreshItems(items: CartItem[], products: {
  id: number; name: string; price_cents: number; sold_out: boolean
}[]) {
  return items.flatMap(item => {
    const product = products.find(p => p.id === item.id)
    if (!product || product.sold_out) return []
    return [{ ...item, name: product.name, priceCents: product.price_cents }]
  })
}
