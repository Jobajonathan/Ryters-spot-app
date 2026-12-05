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
