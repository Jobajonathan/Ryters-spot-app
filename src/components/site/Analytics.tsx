'use client'

import Script from 'next/script'
import { useSyncExternalStore } from 'react'
import { CONSENT_CHANGED, readConsent } from '@/lib/analytics'

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGED, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_CHANGED, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/**
 * The single GA4 installation for the whole app (public site and portal).
 * Rendered by the root layout only when IS_PRODUCTION and a measurement ID
 * is configured, so local and preview traffic never reaches production reports.
 *
 * Nothing is loaded from Google until the visitor chooses "Allow analytics".
 * If they later decline, the consent update in saveConsent() stops collection
 * and their _ga cookies are removed.
 */
export default function Analytics({ id }: { id: string }) {
  const granted = useSyncExternalStore(subscribe, () => readConsent() === 'granted', () => false)
  if (!granted || !/^G-[A-Z0-9]+$/.test(id)) return null
  const init = `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());
gtag('config','${id}');`
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">{init}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    </>
  )
}
