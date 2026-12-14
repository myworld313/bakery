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
