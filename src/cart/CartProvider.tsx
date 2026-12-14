import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { CartContext, type CartItem } from './cart'
import { completePurchase, loadCart, MAX_QTY, saveCart } from './storage'

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadCart().items)
  // Coming back from a cancelled Stripe payment (?cart=open) opens the cart straight away
  const [isOpen, setIsOpen] = useState(() => new URLSearchParams(window.location.search).get('cart') === 'open')

  // Tidy ?cart=open out of the address bar so a refresh doesn't reopen it
  useEffect(() => {
    const url = new URL(window.location.href)
    if (url.searchParams.has('cart')) {
      url.searchParams.delete('cart')
      window.history.replaceState(window.history.state, '', url)
    }
  }, [])

  const confirmPayment = useCallback((session: string) => {
    if (completePurchase(session)) setItems([])
  }, [])

  // Only edits invalidate the pending payment. Mounting a receipt must preserve it.
  const updateItems = useCallback((next: CartItem[]) => {
    saveCart(next)
    setItems(next)
  }, [])

  function add(item: Omit<CartItem, 'qty'>) {
    updateItems(
      items.some(i => i.id === item.id)
        ? items.map(i => i.id === item.id ? { ...item, qty: Math.min(i.qty + 1, MAX_QTY) } : i)
        : [...items, { ...item, qty: 1 }],
    )
    setIsOpen(true)
  }

  // 0 or less removes the item
  function setQty(id: number, qty: number) {
    updateItems(
      qty < 1
        ? items.filter((i) => i.id !== id)
        : items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, MAX_QTY) } : i)),
    )
  }

  const value = {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotalCents: items.reduce((sum, i) => sum + i.priceCents * i.qty, 0),
    add,
    setQty,
    remove: (id: number) => setQty(id, 0),
    confirmPayment,
    updateItems,
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }

  return <CartContext value={value}>{children}</CartContext>
}
