'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { readConsent, saveConsent } from '@/lib/analytics'
const OPEN_EVENT = 'rs:open-consent'

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

/**
 * Cookie settings. Google Analytics only loads after "Allow analytics"
 * (see Analytics.tsx). The banner appears by itself only when analytics is
 * active and the visitor hasn't chosen yet; "Cookie settings" in the footer
 * reopens it at any time, including when analytics is switched off.
 */
export default function ConsentBanner({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState<'granted' | 'denied' | null>(null)

  useEffect(() => {
    const open = () => { setCurrent(readConsent()); setVisible(true) }
    if (enabled && readConsent() === null) requestAnimationFrame(open)
    window.addEventListener(OPEN_EVENT, open)
    return () => window.removeEventListener(OPEN_EVENT, open)
  }, [enabled])

  function choose(choice: 'granted' | 'denied') {
    saveConsent(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="rs-consent" role="region" aria-label="Cookie settings">
      <p className="rs-consent-title">Cookie settings</p>
      {enabled ? (
        <>
          <p>
            We use essential cookies to run the site and Client Portal. With your permission, we’d also like to use Google Analytics to see which pages help visitors. It never receives what you type into our forms.{' '}
            <Link href="/privacy#cookies">How we use cookies</Link>
          </p>
          {current && <p className="rs-consent-current">Your current choice: analytics {current === 'granted' ? 'allowed' : 'declined'}.</p>}
          <div className="rs-actions">
            <button type="button" className="rs-btn rs-btn-primary rs-btn-sm" onClick={() => choose('granted')}>Allow analytics</button>
            <button type="button" className="rs-btn rs-btn-secondary-light rs-btn-sm" onClick={() => choose('denied')}>Essential only</button>
          </div>
        </>
      ) : (
        <>
          <p>
            We only use essential cookies at the moment, to run the site and Client Portal. There’s nothing to switch on or off.{' '}
            <Link href="/privacy#cookies">How we use cookies</Link>
          </p>
          <div className="rs-actions">
            <button type="button" className="rs-btn rs-btn-secondary-light rs-btn-sm" onClick={() => setVisible(false)}>Close</button>
          </div>
        </>
      )}
    </div>
  )
}
