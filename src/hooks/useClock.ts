import { useEffect, useState } from 'react'

const format = (timeZone: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())

/** Wall-clock time in a given zone, refreshed often enough to never look stale. */
export function useClock(timeZone: string): string {
  const [time, setTime] = useState(() => format(timeZone))

  useEffect(() => {
    const tick = () => setTime(format(timeZone))
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return time
}
