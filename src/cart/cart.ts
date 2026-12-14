import { createContext, useContext } from 'react'

export type CartItem = { id: number; name: string; priceCents: number; image: string; qty: number }

export type Cart = {
  items: CartItem[]
  count: number
  subtotalCents: number
  add: (item: Omit<CartItem, 'qty'>) => void
  setQty: (id: number, qty: number) => void
  remove: (id: number) => void
  confirmPayment: (session: string) => void
  updateItems: (items: CartItem[]) => void
  isOpen: boolean
  open: () => void
  close: () => void
}

export const CartContext = createContext<Cart | null>(null)

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside <CartProvider>')
  return cart
}
