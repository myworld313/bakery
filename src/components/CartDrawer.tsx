import { useEffect, useRef, useState } from 'react'
import { useCart, type CartItem } from '../cart/cart'
import { verifyCart } from '../cart/verify'
import closeIcon from '../assets/icon-close.svg'
import sunrise from '../assets/sunrise.svg'
import { MAX_QTY } from '../cart/storage'
import CheckoutForm from './CheckoutForm'

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

export default function CartDrawer() {
  const { items, count, subtotalCents, isOpen, close, setQty, remove, updateItems } = useCart()
  const ref = useRef<HTMLDialogElement>(null)
  // 'items' = the list, 'details' = the checkout form
  const [step, setStep] = useState<'items' | 'details'>('items')

  const [verified, setVerified] = useState<CartItem[] | null>(null)
  const [notice, setNotice] = useState('')
  const [failed, setFailed] = useState(false)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    if (!isOpen || !items.length || verified === items) return
    const controller = new AbortController()
    verifyCart(items, controller.signal).then(next => {
      if (controller.signal.aborted) return
      if (next !== items) {
        updateItems(next)
        setNotice('Prices or availability changed. Please review your updated order.')
      }
      setFailed(false)
      setVerified(next)
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [isOpen, items, verified, retry, updateItems])

  function reviewChanges(next: CartItem[]) {
    updateItems(next)
    setVerified(next)
    setNotice('Prices or availability changed. Please review your updated order.')
    setStep('items')
  }

  // Open or close the real <dialog> when the cart says so
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={ref}
      aria-labelledby="cart-heading"
      // Fires on every close (Esc, Close button, backdrop): always come back to the list next time
      onCancel={close}
      onClose={() => {
        setVerified(null)
        setNotice('')
        setFailed(false)
        setStep('items')
        close()
      }}
      // A click on the dark backdrop lands on the dialog itself
      onClick={(e) => e.target === e.currentTarget && close()}
      className="cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[28rem] bg-background p-0 text-text shadow-2xl backdrop:bg-bakery-chocolate-deep/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border pl-space-24 pr-space-16 py-3">
          <h2 id="cart-heading" className="flex items-center gap-3 font-serif text-2xl font-extrabold uppercase">
            {step === 'items' ? 'Your order' : 'Pickup details'}
            {step === 'items' && count > 0 && (
              <span className="rounded-full bg-surface px-2.5 font-sans text-sm leading-6">{count}</span>
            )}
          </h2>
          <button type="button" aria-label="Close" onClick={close} className="size-11 rounded-full hover:bg-surface">
            <img src={closeIcon} alt="" className="size-full" />
          </button>
        </div>

        {isOpen && step === 'details' ? (
          <CheckoutForm onChanged={reviewChanges} onBack={() => setStep('items')} />
        ) : (
          <>
            {notice && <p role="status" className="p-space-16">{notice}</p>}
            {failed && items.length > 0 && (
              <p role="alert" className="p-space-16">
                Could not check prices.{' '}
                <button type="button" className="underline" onClick={() => {
                  setFailed(false)
                  setRetry(n => n + 1)
                }}>Try again</button>
              </p>
            )}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 pb-12 text-center">
                <img src={sunrise} alt="" className="w-24" />
                <p className="font-serif text-subheading font-extrabold">Your cart is empty</p>
                <a href="/#menu" onClick={close} className="rounded-md bg-primary px-6 py-3 font-bold text-on-primary hover:bg-primary-hover">
                  Browse the menu →
                </a>
              </div>
            ) : (
              <ul className="flex-1 overflow-y-auto px-space-24 max-[360px]:px-4">
                {items.map((item) => (
                  <li key={item.id} className="flex items-start gap-space-16 border-b border-border py-space-24 max-[360px]:gap-3">
                    {item.image ? (
                      <img src={item.image} alt="" className="size-20 shrink-0 rounded-lg object-cover max-[360px]:size-16" />
                    ) : (
                      <div aria-hidden="true" className="size-20 shrink-0 rounded-lg bg-surface max-[360px]:size-16" />
                    )}
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <p className="flex justify-between gap-space-8 font-bold leading-tight">
                        <span className="wrap-anywhere">{item.name}</span>
                        <span className="tabular-nums">{money(item.priceCents * item.qty)}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            aria-label={`One less ${item.name}`}
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="size-10 rounded-full text-lg font-bold enabled:hover:bg-surface disabled:opacity-40"
                          >
                            −
                          </button>
                          <span aria-live="polite" className="w-5 text-center font-bold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            disabled={item.qty >= MAX_QTY}
                            aria-label={`One more ${item.name}`}
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="size-10 rounded-full text-lg font-bold enabled:hover:bg-surface disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>
                        <button type="button" onClick={() => remove(item.id)} className="ml-auto min-h-10 text-sm text-text-muted underline underline-offset-4 hover:text-text">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <div className="mt-auto flex flex-col gap-3 border-t border-border bg-surface/40 p-space-24">
                <p className="flex justify-between text-price font-bold">
                  <span>Subtotal</span>
                  <span>{money(subtotalCents)}</span>
                </p>
                <p className="text-sm text-text-muted">Choose your pickup time at checkout.</p>
                <button
                  type="button"
                  disabled={!items.length || verified !== items}
                  onClick={() => setStep('details')}
                  className="h-13 rounded-md bg-primary text-price font-bold text-on-primary uppercase hover:bg-primary-hover disabled:opacity-60"
                >
                  {items.length && verified !== items && !failed ? 'Checking prices…' : 'Checkout'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </dialog>
  )
}
