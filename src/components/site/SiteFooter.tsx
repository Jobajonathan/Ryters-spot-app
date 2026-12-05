'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CLIENT_PORTAL_HREF, CONTACT, SERVICES } from '@/lib/site'
import { openConsentSettings } from './ConsentBanner'

export default function SiteFooter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function subscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer' }),
      })
      if (res.status === 409) { setStatus('success'); setMessage('You’re already subscribed.'); return }
      if (!res.ok) { setStatus('error'); setMessage('We couldn’t subscribe you. Please try again.'); return }
      setStatus('success'); setMessage('Subscribed. We’ll email you when a new article is ready.'); setEmail('')
    } catch {
      setStatus('error'); setMessage('We couldn’t subscribe you. Please try again.')
    }
  }

  return (
    <footer className="rs-footer">
      <div className="rs-container">
        <div className="rs-footer-grid">
          <div>
            <Link href="/" className="rs-brand" aria-label="Ryters Spot home">
              <span className="rs-brand-mark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-mark.png" alt="" width={30} height={40} />
              </span>
              <span>Ryters Spot</span>
            </Link>
            <p className="rs-footer-about">A Nigeria-based research and product development company for founders and small teams.</p>
            <form onSubmit={subscribe} noValidate aria-describedby="rs-news-status">
              <label htmlFor="rs-news-email" className="rs-newsletter-label">Get new articles by email</label>
              <div className="rs-newsletter">
                <input id="rs-news-email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={status === 'loading'} required />
                <button className="rs-btn rs-btn-primary rs-btn-sm" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Subscribe'}</button>
              </div>
              <p id="rs-news-status" className="rs-footer-note" role="status">{message}</p>
            </form>
          </div>

          <div>
            <h2>Services</h2>
            <ul>
              {Object.values(SERVICES).map((s) => <li key={s.href}><Link href={s.href}>{s.name}</Link></li>)}
              <li><Link href="/services">All services</Link></li>
            </ul>
          </div>

          <div>
            <h2>Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href={CLIENT_PORTAL_HREF}>Client Portal</Link></li>
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
              <li><span>{CONTACT.location}</span></li>
            </ul>
          </div>
        </div>

        <div className="rs-footer-bottom">
          <p>© {new Date().getFullYear()} Ryters Spot Limited</p>
          <p>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <button type="button" onClick={openConsentSettings}>Cookie settings</button>
          </p>
        </div>
      </div>
    </footer>
  )
}
