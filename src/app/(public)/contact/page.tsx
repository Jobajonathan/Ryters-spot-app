import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Glass, PageHero, Solid } from '@/components/site/ui'
import { CONTACT } from '@/lib/site'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact: discuss your project',
  description: 'Tell Ryters Spot what you’re working on. We reply to every enquiry within one working day.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact Ryters Spot', url: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Contact' }]}
        title="Tell us what you’re working on."
        lede="Share a few details and we’ll reply within one working day with a suggested next step."
      />
      <section className="rs-section rs-tint" aria-label="Enquiry form">
        <div className="rs-container rs-split rs-split-form">
          <Solid className="rs-card">
            <Suspense fallback={<p>Loading form…</p>}>
              <ContactForm />
            </Suspense>
          </Solid>
          <div className="rs-dark" style={{ borderRadius: 20 }}>
            <Glass className="rs-card">
              <h2 style={{ fontSize: '1.2rem' }}>Prefer to talk directly?</h2>
              <dl className="rs-details-list">
                <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
                <div><dt>Phone or WhatsApp</dt><dd><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phoneDisplay}</a></dd></div>
                <div><dt>Based in</dt><dd>{CONTACT.location}. We work remotely with clients.</dd></div>
              </dl>
            </Glass>
          </div>
        </div>
      </section>
    </>
  )
}
