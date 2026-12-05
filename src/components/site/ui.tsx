import Link from 'next/link'
import type { ReactNode } from 'react'
import TrackedLink from './TrackedLink'
import { contactHref } from '@/lib/site'

/* ------------------------------------------------------------------
   Reusable glass component set for the public site.
   - Glass: translucent tinted panel. Use on dark bands only.
     `blur` adds backdrop blur; use it only where content sits behind.
   - Frost: light frosted panel for proof panels on cream bands.
   - Solid: near-opaque surface for long copy and forms.
   ------------------------------------------------------------------ */

type BoxProps = { as?: 'div' | 'section' | 'article' | 'aside'; className?: string; children: ReactNode; 'aria-label'?: string; 'aria-labelledby'?: string }

export function Glass({ as: Tag = 'div', className = '', blur = false, children, ...rest }: BoxProps & { blur?: boolean }) {
  return <Tag className={`rs-glass${blur ? ' rs-glass-blur' : ''} ${className}`.trim()} {...rest}>{children}</Tag>
}

export function Frost({ as: Tag = 'div', className = '', children, ...rest }: BoxProps) {
  return <Tag className={`rs-frost ${className}`.trim()} {...rest}>{children}</Tag>
}

export function Solid({ as: Tag = 'div', className = '', children, ...rest }: BoxProps) {
  return <Tag className={`rs-solid ${className}`.trim()} {...rest}>{children}</Tag>
}

export function Arrow() {
  return <span className="rs-arrow" aria-hidden="true">→</span>
}

/** Primary CTA. Always "Discuss your project", always tracked. */
export function DiscussButton({ location, service, label = 'Discuss your project', className = '' }: { location: string; service?: string; label?: string; className?: string }) {
  return (
    <TrackedLink
      href={contactHref(service)}
      className={`rs-btn rs-btn-primary ${className}`.trim()}
      event={{ name: 'cta_click', params: { cta: 'discuss_project', location, ...(service ? { service } : {}) } }}
    >
      {label}
    </TrackedLink>
  )
}

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="rs-breadcrumb" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={item.label}>
            {item.href && i < items.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({ title, lede, crumbs, children }: { title: string; lede?: ReactNode; crumbs?: { href?: string; label: string }[]; children?: ReactNode }) {
  return (
    <header className="rs-dark rs-page-hero">
      <div className="rs-container">
        {crumbs && <Breadcrumb items={crumbs} />}
        <h1>{title}</h1>
        {lede && <p className="rs-lede">{lede}</p>}
        {children}
      </div>
    </header>
  )
}

/** The hero diagram: Find the opportunity → Decide what to build → Launch and learn. */
export function FlowDiagram() {
  const steps = [
    ['Find the opportunity', 'Who has the problem, what they use today and why they would switch.'],
    ['Decide what to build', 'Agree what to prototype, test or build first, and what success looks like.'],
    ['Launch and learn', 'Put the first version in front of customers and improve it with what you learn.'],
  ]
  return (
    <Glass as="aside" blur className="rs-flow" aria-label="How a Ryters Spot project moves: find the opportunity, decide what to build, launch and learn">
      <p className="rs-flow-title">How a project moves</p>
      <ol>
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span className="rs-flow-num" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="rs-flow-loop"><span aria-hidden="true">↺</span> What you learn at launch feeds the next decision.</p>
    </Glass>
  )
}

export function CtaBand({ title, text, location, service }: { title: string; text: string; location: string; service?: string }) {
  return (
    <section className="rs-section-tight rs-light" aria-labelledby={`cta-${location}`}>
      <div className="rs-container">
        <Glass className="rs-cta">
          <div>
            <div className="rs-accent-rule" aria-hidden="true" />
            <h2 id={`cta-${location}`}>{title}</h2>
            <p className="rs-dark-muted rs-lede">{text}</p>
          </div>
          <DiscussButton location={location} service={service} />
        </Glass>
      </div>
    </section>
  )
}
