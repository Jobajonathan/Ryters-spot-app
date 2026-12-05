'use client'

import { openConsentSettings } from '@/components/site/ConsentBanner'

export default function CookieSettingsButton() {
  return (
    <button type="button" className="rs-btn rs-btn-secondary-light rs-btn-sm" onClick={openConsentSettings} style={{ marginLeft: '0.25rem' }}>
      Open cookie settings
    </button>
  )
}
