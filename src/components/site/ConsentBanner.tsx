'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { CONSENT_KEY } from '@/lib/analytics'
const OPEN_EVENT = 'rs:open-consent'

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

/**
 * Analytics consent. GA4 loads with Consent Mode defaults set to "denied"
 * (see Analytics.tsx); this banner only updates that state. Shown only when
 * GA4 is active on the page.
 */
export default function ConsentBanner({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    try {
      if (!localStorage.getItem(CONSENT_KEY)) requestAnimationFrame(() => setVisible(true))
    } catch { /* storage blocked: leave consent denied */ }
    const reopen = () => setVisible(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [enabled])

  function choose(choice: 'granted' | 'denied') {
    try { localStorage.setItem(CONSENT_KEY, choice) } catch { /* ignore */ }
    window.gtag?.('consent', 'update', { analytics_storage: choice })
    setVisible(false)
  }

  if (!enabled || !visible) return null

  return (
    <div className="rs-consent" role="region" aria-label="Analytics cookies">
      <p>We use Google Analytics to see which pages help visitors find what they need. It never receives what you type into our forms. <Link href="/privacy#analytics">Privacy notice</Link></p>
      <div className="rs-actions">
        <button type="button" className="rs-btn rs-btn-primary rs-btn-sm" onClick={() => choose('granted')}>Allow analytics</button>
        <button type="button" className="rs-btn rs-btn-secondary-light rs-btn-sm" onClick={() => choose('denied')}>Decline</button>
      </div>
    </div>
  )
}
