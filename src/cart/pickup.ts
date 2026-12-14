export const bakeryZone = 'America/New_York'
const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: bakeryZone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})

export function tampaTime(ms: number) {
  return clock.format(ms).replace(' ', 'T')
}

// Resolve wall time using the offsets on either side of a possible DST transition.
export function pickupIso(value: string) {
  const wall = Date.parse(value + 'Z')
  if (Number.isFinite(wall)) {
    for (const sample of [wall - 86400000, wall + 86400000]) {
      const offset = Date.parse(tampaTime(sample) + 'Z') - sample
      const instant = wall - offset
      if (tampaTime(instant) === value) return new Date(instant).toISOString()
    }
  }
  throw new Error('Choose a valid Tampa pickup time. The clocks may change that day.')
}

// Earliest pickup to offer: 65 minutes out (+5 min of slack for filling the form).
// On the fall-back night a wall time like 01:35 happens twice and pickupIso picks the
// first one, which can be too soon. Step forward a minute at a time until it round-trips
// to a time that is still at least 64 minutes away (the picker drops the seconds).
export function earliestPickup(now: number) {
  for (let ms = now + 65 * 60_000; ; ms += 60_000) {
    const wall = tampaTime(ms)
    if (Date.parse(pickupIso(wall)) >= now + 64 * 60_000) return wall
  }
}
