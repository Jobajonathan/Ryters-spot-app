/**
 * GA4 event helper for the public site.
 *
 * Rules:
 * - Never send names, emails, phone numbers or free text from forms.
 * - Only low-cardinality, non-personal parameters (service slug, CTA location).
 * - Silently does nothing when GA4 is not loaded (local, staging, or no ID set).
 */

type Gtag = (command: 'event' | 'consent' | 'config' | 'js', ...args: unknown[]) => void

declare global {
  interface Window {
    gtag?: Gtag
    dataLayer?: unknown[]
  }
}

export type AnalyticsEvent =
  | { name: 'service_card_click'; params: { service: string; location: string } }
  | { name: 'cta_click'; params: { cta: 'discuss_project'; location: string; service?: string } }
  | { name: 'form_start'; params: { form: 'contact'; service?: string } }
  | { name: 'generate_lead'; params: { form: 'contact'; service?: string } }

export function track(event: AnalyticsEvent) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', event.name, event.params)
}

/** localStorage key holding the visitor's analytics choice: 'granted' | 'denied'. */
export const CONSENT_KEY = 'rs-analytics-consent'

/** Fired on window whenever the visitor changes their analytics choice. */
export const CONSENT_CHANGED = 'rs:consent-changed'

export function readConsent(): 'granted' | 'denied' | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function saveConsent(choice: 'granted' | 'denied') {
  try { localStorage.setItem(CONSENT_KEY, choice) } catch { /* storage blocked: choice lasts this page view */ }
  window.gtag?.('consent', 'update', { analytics_storage: choice })
  if (choice === 'denied') clearAnalyticsCookies()
  window.dispatchEvent(new Event(CONSENT_CHANGED))
}

/** Remove Google Analytics cookies (_ga, _ga_<id>) for this host and its parent domain. */
function clearAnalyticsCookies() {
  const host = location.hostname
  const domains = ['', host, `.${host.replace(/^www\./, '')}`]
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga')) continue
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
  }
}
