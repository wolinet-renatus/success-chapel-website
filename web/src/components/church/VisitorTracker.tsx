'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export function VisitorTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const lastTrackedRef = useRef<string>('')

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/api')) return

    const lang = searchParams?.get('lang') === 'sw' ? 'sw' : 'en'
    const key = `${pathname}?${lang}`
    if (lastTrackedRef.current === key) return
    lastTrackedRef.current = key

    const payload = JSON.stringify({
      path: pathname,
      locale: lang,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
    })

    try {
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {})
    } catch {
      // Ignore network errors silently
    }
  }, [pathname, searchParams])

  return null
}
