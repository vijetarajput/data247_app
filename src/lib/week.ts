const TIME_ZONE = 'Asia/Kolkata'
const DAY_MS = 24 * 60 * 60 * 1000

const keyFormat = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })
const labelFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, weekday: 'short' })

/** The calendar day in India, such as "2026-12-23". The server runs in UTC. */
export function dayKey(date: Date): string {
  return keyFormat.format(date)
}

/** Today and the six days before it, oldest first. */
export function lastSevenDays(now = new Date()) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now.getTime() - (6 - i) * DAY_MS)
    const key = dayKey(date)
    return { key, date: Number(key.slice(-2)), label: labelFormat.format(date) }
  })
  return { days, since: new Date(now.getTime() - 7 * DAY_MS).toISOString() }
}
