// Stripe's hosted payment page. Checkout only ever sends customers here.
const STRIPE_CHECKOUT_HOST = 'checkout.stripe.com'

export function isStripeCheckoutUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.hostname === STRIPE_CHECKOUT_HOST
  } catch {
    return false // not a URL at all
  }
}
