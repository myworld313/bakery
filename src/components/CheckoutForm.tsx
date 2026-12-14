import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { useCart, type CartItem } from '../cart/cart'
import { startCheckout } from '../cart/checkout'
import { earliestPickup, pickupIso, tampaTime } from '../cart/pickup'
import { saveCart } from '../cart/storage'
import { verifyCart } from '../cart/verify'

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

function pickupWindow(now: number) {
  return { min: earliestPickup(now), max: tampaTime(now + 14 * 24 * 60 * 60_000) }
}

export default function CheckoutForm({ onBack, onChanged }: {
  onBack: () => void
  onChanged: (items: CartItem[]) => void
}) {
  const request = useRef<AbortController | null>(null)
  useLayoutEffect(() => () => request.current?.abort(), [])
  const { items, subtotalCents } = useCart()
  const [status, setStatus] = useState<'idle' | 'sending'>('idle')
  const [message, setMessage] = useState('')

  // Same window the database enforces: 1 hour to 14 days from now (+5 min of slack for filling the form).
  const [{ min, max }, setWindow] = useState(() => pickupWindow(Date.now()))
  // null = the customer hasn't picked a time, so the field follows the earliest one
  const [pickup, setPickup] = useState<string | null>(null)

  // Keep the window current while the form sits open, so the default never goes stale.
  // A time the customer picked stays put; the submit check below still guards it.
  useEffect(() => {
    const timer = setInterval(() => setWindow(pickupWindow(Date.now())), 30_000)
    return () => clearInterval(timer)
  }, [])

  // Back from Stripe: browsers that restore this page from the back-forward cache keep the
  // "Opening payment…" state, so reset it. A normal reload starts idle anyway.
  useEffect(() => {
    function onPageShow(e: PageTransitionEvent) {
      if (!e.persisted) return
      request.current = null
      setStatus('idle')
      setWindow(pickupWindow(Date.now()))
    }
    window.addEventListener('pageshow', onPageShow)
    return () => window.removeEventListener('pageshow', onPageShow)
  }, [])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '').trim() || null
    const email = text('email')
    const phone = text('phone')

    if (!email && !phone) {
      setMessage('Please add an email or a phone number so we can reach you.')
      return
    }

    if (request.current) return
    request.current = new AbortController()
    const { signal } = request.current
    setStatus('sending')
    setMessage('')
    try {
      const pickup = pickupIso(String(form.get('pickup')))
      if (Date.parse(pickup) < Date.now() + 60 * 60_000) {
        throw new Error('Choose a pickup time at least one hour from now.')
      }
      const current = await verifyCart(items, signal)
      if (signal.aborted) return
      if (current !== items) {
        onChanged(current)
        return
      }
      const url = await startCheckout(items, {
        customer_name: text('name') ?? '',
        customer_email: email,
        customer_phone: phone,
        pickup_at: pickup,
        notes: text('notes'),
      }, signal)
      if (signal.aborted) return
      // Without the saved session we couldn't clear the cart after payment, so stop here.
      if (!saveCart(items, url)) {
        throw new Error('Your browser wouldn’t save your order, so we can’t open payment. Turn off private browsing or allow site data, then try again.')
      }
      window.location.assign(url) // off to Stripe
    } catch (err) {
      if (signal.aborted) return
      request.current = null
      setMessage(err instanceof Error ? err.message : 'Could not place the order')
      setStatus('idle')
    }
  }

  const field = 'h-12 rounded-md border border-border bg-background px-space-16 text-body font-normal'

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-space-16 overflow-y-auto p-space-24">
      <button type="button" onClick={onBack} className="self-start text-label underline">
        ← Back to your order
      </button>

      <label className="flex flex-col gap-space-4 font-bold">
        Name
        <input name="name" required maxLength={80} autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-space-4 font-bold">
        Email
        <input name="email" type="email" maxLength={254} autoComplete="email" className={field} />
      </label>
      <label className="flex flex-col gap-space-4 font-bold">
        <span>
          Phone <span className="font-normal text-text-muted">(email or phone is fine)</span>
        </span>
        <input name="phone" type="tel" maxLength={20} autoComplete="tel" className={field} />
      </label>
      <label className="flex flex-col gap-space-4 font-bold">
        Pickup time (Tampa, Eastern time)
        <input
          name="pickup"
          type="datetime-local"
          required
          min={min}
          max={max}
          value={pickup ?? min}
          onChange={(e) => setPickup(e.target.value)}
          className={field}
        />
      </label>
      <label className="flex flex-col gap-space-4 font-bold">
        <span>
          Notes <span className="font-normal text-text-muted">(optional)</span>
        </span>
        <textarea
          name="notes"
          maxLength={500}
          rows={3}
          className="rounded-md border border-border bg-background p-space-16 text-body font-normal"
        />
      </label>

      {message && (
        <p role="alert" className="rounded-md bg-surface p-space-16 text-body">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending' || items.length === 0}
        className="mt-auto h-13 shrink-0 rounded-md bg-primary text-price font-bold text-on-primary uppercase hover:bg-primary-hover disabled:opacity-60"
      >
        {status === 'sending' ? 'Opening payment…' : `Pay ${money(subtotalCents)}`}
      </button>
      <p className="text-center text-label text-text-muted">Secure payment by Stripe. Test mode, so no real charges.</p>
    </form>
  )
}
