import { test } from 'node:test'
import assert from 'node:assert/strict'
import { completePurchase, loadCart, refreshItems, saveCart } from '../src/cart/storage.ts'
import { earliestPickup, pickupIso, tampaTime } from '../src/cart/pickup.ts'
import { isStripeCheckoutUrl } from '../src/cart/stripe.ts'

const loaf = { id: 1, name: 'Loaf', qty: 2, priceCents: 400, image: 'loaf.jpg' }

function storage(t, initial) {
  let value = initial
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: () => value, setItem: (_, next) => { value = next } },
  })
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor)
    else delete globalThis.localStorage
  })
}

test('reads existing carts and rejects malformed or duplicated lines', t => {
  storage(t, JSON.stringify([loaf]))
  assert.deepEqual(loadCart().items, [loaf])
  for (const value of ['[', '[null]', 'null', '[{}]', JSON.stringify([loaf, loaf]),
    JSON.stringify([{ ...loaf, qty: 21 }]), JSON.stringify([{ ...loaf, priceCents: '400' }])]) {
    localStorage.setItem('', value)
    assert.deepEqual(loadCart().items, [])
  }
})

test('storage denial does not break cart use', t => {
  storage(t)
  localStorage.getItem = localStorage.setItem = () => { throw new Error('blocked') }
  assert.deepEqual(loadCart().items, [])
  assert.doesNotThrow(() => saveCart([loaf]))
  assert.equal(saveCart([loaf]), false)
})

test('saveCart reports whether the write stuck', t => {
  storage(t)
  assert.equal(saveCart([loaf], 'https://checkout.stripe.com/c/pay/cs_test_ok'), true)
  assert.equal(loadCart().session, 'cs_test_ok')
})

test('a paid session whose cart cannot be cleared is not reported as complete', t => {
  storage(t)
  saveCart([loaf], 'https://checkout.stripe.com/c/pay/cs_test_stuck')
  localStorage.setItem = () => { throw new Error('blocked') }
  assert.equal(completePurchase('cs_test_stuck'), false)
  assert.deepEqual(loadCart().items, [loaf])
})

test('only the matching payment clears the cart, once', t => {
  storage(t)
  saveCart([loaf], 'https://checkout.stripe.com/c/pay/cs_test_current#fragment')
  assert.equal(completePurchase('cs_test_previous'), false)
  assert.deepEqual(loadCart().items, [loaf])
  assert.equal(completePurchase('cs_test_current'), true)
  assert.deepEqual(loadCart().items, [])
  saveCart([loaf])
  assert.equal(completePurchase('cs_test_current'), false)
  assert.deepEqual(loadCart().items, [loaf])
})

test('an edit invalidates a pending checkout', t => {
  storage(t)
  saveCart([loaf], 'https://checkout.stripe.com/c/pay/cs_live_pending')
  saveCart([{ ...loaf, qty: 3 }])
  assert.equal(completePurchase('cs_live_pending'), false)
  assert.equal(loadCart().items[0].qty, 3)
})

test('uses current prices and removes sold-out and unpublished items', () => {
  const items = [loaf, { ...loaf, id: 2 }, { ...loaf, id: 3 }]
  const current = refreshItems(items, [
    { id: 1, price_cents: 500, name: 'Loaf', sold_out: false },
    { id: 2, price_cents: 250, name: 'Bun', sold_out: true },
  ])
  assert.deepEqual(current, [{ ...loaf, priceCents: 500 }])
})

test('Tampa pickup times round-trip in winter and summer', () => {
  for (const [local, utc] of [
    ['2026-01-10T09:30', '2026-01-10T14:30:00.000Z'],
    ['2026-07-10T09:30', '2026-07-10T13:30:00.000Z'],
  ]) {
    assert.equal(pickupIso(local), utc)
    assert.equal(tampaTime(Date.parse(utc)), local)
  }
})

test('rejects missing spring hour and picks first occurrence of repeated fall hour', () => {
  assert.throws(() => pickupIso('2026-03-08T02:30'))
  assert.equal(pickupIso('2026-11-01T01:30'), '2026-11-01T05:30:00.000Z')
})

test('earliest pickup survives the repeated fall hour', () => {
  for (const now of ['2027-11-07T05:30:00Z', '2027-11-07T04:50:00Z', '2026-11-01T05:10:00Z',
    '2026-01-10T12:00:30Z', '2026-03-08T06:30:00Z']) {
    const ms = Date.parse(now)
    const lead = Date.parse(pickupIso(earliestPickup(ms))) - ms
    assert.ok(lead >= 64 * 60_000 && lead <= 125 * 60_000, `${now}: ${lead / 60_000} min`)
  }
  // 01:35 would round-trip to the first (EDT) 01:35, only 5 minutes away
  assert.equal(earliestPickup(Date.parse('2027-11-07T05:30:00Z')), '2027-11-07T02:00')
  assert.equal(earliestPickup(Date.parse('2026-07-10T12:00:00Z')), '2026-07-10T09:05')
})

test('only the Stripe hosted checkout counts as a payment link', () => {
  assert.equal(isStripeCheckoutUrl('https://checkout.stripe.com/c/pay/cs_test_ok#fragment'), true)
  for (const url of ['http://checkout.stripe.com/c/pay/cs_test_ok',
    'https://checkout.stripe.com.evil.example/c/pay/cs_test_ok',
    'https://evil.example/?next=https://checkout.stripe.com',
    'javascript:alert(1)', 'not a link', '']) {
    assert.equal(isStripeCheckoutUrl(url), false, url)
  }
})
