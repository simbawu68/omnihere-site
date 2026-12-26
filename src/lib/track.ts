import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Records one entry per page view (including client-side navigation) via /api/track. */
export function usePageTracker() {
  const loc = useLocation()
  useEffect(() => {
    const host = window.location.hostname
    if (host === 'localhost' || host === '127.0.0.1') return
    if (loc.pathname.startsWith('/admin')) return
    const payload = JSON.stringify({ p: loc.pathname + loc.search, r: document.referrer })
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', new Blob([payload], { type: 'text/plain' }))
    } else {
      fetch('/api/track', { method: 'POST', body: payload, keepalive: true }).catch(() => {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname, loc.search])
}
