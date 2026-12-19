import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { supabase } from '../lib/supabase'
import { bakeryZone } from '../cart/pickup'
import { useCart } from '../cart/cart'

type Summary = {
  payment_status: 'unpaid' | 'paid' | 'expired' | 'failed' | 'refunded'
  total_cents: number
  pickup_at: string
  items: { name: string; quantity: number; unit_price_cents: number }[]
}

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

// The database types items as generic JSON and payment_status as a plain string,
// so we narrow them to the shapes the Supabase session documented.
async function getOrderSummary(sessionId: string) {
  // No database settings: report a failed lookup so the page offers a retry instead of crashing
  if (!supabase) return { data: null, error: new Error('Supabase is not configured') }
  const { data, error } = await supabase
    .rpc('get_order_summary', { checkout_session_id: sessionId })
    .maybeSingle()
  return { data: data as unknown as Summary | null, error }
}

export default function OrderSuccess() {
  const [params] = useSearchParams()
  const sessionId = params.get('session_id')
  const { confirmPayment } = useCart()
  const [order, setOrder] = useState<Summary | null>(null)
  const [state, setState] = useState<
    'loading' | 'paid' | 'waiting' | 'stopped' | 'missing' | 'error' | 'problem' | 'refunded'
  >(sessionId ? 'loading' : 'missing')
  // Bumped by the "Check again" button to start a fresh round of checks
  const [round, setRound] = useState(0)

  useEffect(() => {
    if (!sessionId) return
    const id = sessionId
    let stop = false
    let tries = 0
    let errors = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    // Stripe's confirmation can arrive a few seconds after the customer does: check every 2s for ~20s
    async function check() {
      const { data, error } = await getOrderSummary(id)
      if (stop) return
      // A failed lookup is not a missing order: try a few more times, then offer a retry.
      if (error) {
        if (errors++ < 3) timer = setTimeout(() => void check(), 2000)
        else setState('error')
        return
      }
      if (!data) {
        setState('missing')
        return
      }
      setOrder(data)
      if (data.payment_status === 'paid') {
        setState('paid')
        confirmPayment(id)
      } else if (data.payment_status === 'unpaid') {
        if (tries++ < 10) {
          setState('waiting')
          timer = setTimeout(() => void check(), 2000)
        } else {
          setState('stopped') // automatic checks are done; the button below restarts them
        }
      } else {
        setState(data.payment_status === 'refunded' ? 'refunded' : 'problem')
      }
    }

    void check()
    return () => {
      stop = true
      clearTimeout(timer)
    }
  }, [sessionId, confirmPayment, round])

  function checkAgain() {
    setState('loading')
    setRound((n) => n + 1)
  }

  return (
    <section className="mx-auto flex w-full max-w-[40rem] flex-col gap-space-24 px-(--page-x) pt-space-48">
      <h1 className="text-heading font-extrabold uppercase">
        {state === 'refunded' ? 'Order refunded' : state === 'paid' ? 'Order confirmed' : state === 'missing' ? 'Order not found' : 'Thank you'}
      </h1>
      <p role="status" className="text-body-lg">
        {state === 'loading' && 'Checking your order…'}
        {state === 'waiting' && 'We’re confirming your payment. This page updates on its own, or refresh in a minute.'}
        {state === 'paid' && 'Thanks! We’ll have it warm and ready for you.'}
        {state === 'stopped' && 'We haven’t seen your payment confirmed yet. Check again in a minute. If you were charged, call us and we’ll sort it out.'}
        {state === 'missing' && 'We couldn’t find this order. If you were charged, call us and we’ll sort it out.'}
        {state === 'error' && 'We couldn’t look up your order just now. Check your connection and try again.'}
        {state === 'refunded' && 'Your payment was refunded. Please contact the bakery with any questions.'}
        {state === 'problem' && 'Payment was not completed. Please check your cart and try again.'}
      </p>

      {(state === 'stopped' || state === 'error') && (
        <button
          type="button"
          onClick={checkAgain}
          className="h-13 self-start rounded-md bg-primary px-space-24 text-price font-bold text-on-primary uppercase hover:bg-primary-hover"
        >
          {state === 'error' ? 'Try again' : 'Check again'}
        </button>
      )}

      {order && state === 'paid' && (
        <div className="flex flex-col gap-space-16 rounded-lg bg-surface p-space-24">
          <p className="font-bold">
            Pickup:{' '}
            {new Date(order.pickup_at).toLocaleString([], {
              timeZone: bakeryZone,
              timeZoneName: 'short',
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })}
          </p>
          <ul className="flex flex-col gap-space-8">
            {order.items.map((i) => (
              <li key={i.name} className="flex justify-between">
                <span>
                  {i.quantity} × {i.name}
                </span>
                <span>{money(i.unit_price_cents * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-border pt-space-16 text-price font-bold">
            <span>Paid</span>
            <span>{money(order.total_cents)}</span>
          </p>
        </div>
      )}

      <a href="/" className="self-start text-button font-bold underline">
        Back to the bakery
      </a>
    </section>
  )
}
