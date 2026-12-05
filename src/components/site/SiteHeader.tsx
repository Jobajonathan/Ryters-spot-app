'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CLIENT_PORTAL_HREF, MAIN_NAV, SERVICES } from '@/lib/site'
import TrackedLink from './TrackedLink'

export default function SiteHeader() {
  const pathname = usePathname()
  // The menu is open only for the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpenOn(null); buttonRef.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header className="rs-header">
      <div className="rs-container rs-header-inner">
        <Link href="/" className="rs-brand" aria-label="Ryters Spot home">
          <span className="rs-brand-mark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-mark.png" alt="" width={30} height={40} />
          </span>
          <span>Ryters Spot</span>
        </Link>

        <nav className="rs-nav" aria-label="Main">
          <ul>
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rs-header-actions">
          <Link href={CLIENT_PORTAL_HREF} className="rs-utility">Client Portal</Link>
          <TrackedLink href="/contact" className="rs-btn rs-btn-primary rs-btn-sm" event={{ name: 'cta_click', params: { cta: 'discuss_project', location: 'header' } }}>
            Discuss your project
          </TrackedLink>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="rs-menu-btn"
          aria-expanded={open}
          aria-controls="rs-mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{open ? 'Close menu' : 'Open menu'}</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <div id="rs-mobile-menu" className="rs-mobile-panel" data-open={open} hidden={!open}>
        <nav className="rs-container" aria-label="Mobile">
          <ul>
            <li><Link href="/services" aria-current={pathname === '/services' ? 'page' : undefined}>Services</Link></li>
            {Object.values(SERVICES).map((s) => (
              <li key={s.href} className="rs-sub"><Link href={s.href} aria-current={pathname === s.href ? 'page' : undefined}>{s.name}</Link></li>
            ))}
            {MAIN_NAV.slice(1).map((item) => (
              <li key={item.href}><Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</Link></li>
            ))}
            <li><Link href={CLIENT_PORTAL_HREF}>Client Portal</Link></li>
          </ul>
          <div className="rs-actions">
            <TrackedLink href="/contact" className="rs-btn rs-btn-primary" event={{ name: 'cta_click', params: { cta: 'discuss_project', location: 'mobile_menu' } }}>
              Discuss your project
            </TrackedLink>
          </div>
        </nav>
      </div>
    </header>
  )
}
