import type { Metadata } from 'next'
import { PageHero, Solid } from '@/components/site/ui'
import { CONTACT } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy notice',
  description: 'How Ryters Spot collects, uses and protects personal and project information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Privacy' }]}
        title="Privacy notice"
        lede="How we collect, use and protect personal and project information."
      >
        {/* OWNER: update this date when the revised notice is approved and published. */}
        <p className="rs-dark-muted" style={{ fontSize: '0.95rem' }}>Last updated: 29 July 2026. Analytics section revised in draft, December 2026.</p>
      </PageHero>

      <section className="rs-section rs-light">
        <div className="rs-container">
          <Solid as="article" className="rs-card">
            <div className="rs-prose">
              <h2>1. Who we are</h2>
              <p>Ryters Spot Limited is a research and product development company registered in Nigeria. We are the data controller for personal information collected through this website and in connection with our work. You can contact us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>

              <h2>2. Data we collect</h2>
              <ul>
                <li>Name, email address and phone number when you contact us or send an enquiry.</li>
                <li>Organisation name, role, website and project context you choose to share.</li>
                <li>Research materials, product information, documents or files you share with us.</li>
                <li>Payment information, processed by secure third-party payment processors.</li>
                <li>Website analytics such as browser, device, pages visited and how you reached the site (see section 8).</li>
              </ul>

              <h2>3. How we use data</h2>
              <p>We use personal information to respond to enquiries, scope and deliver engagements, communicate with clients, operate the client portal, improve our website, send updates you’ve opted into and meet legal or accounting obligations.</p>

              <h2>4. Confidential project material</h2>
              <p>Research materials, product ideas, briefs, internal documents and project files you share with us are confidential. We don’t publish, sell or disclose them outside the team needed to do the work, unless the law requires it or you agree in writing.</p>

              <h2>5. Sharing data</h2>
              <p>We use trusted service providers for email, hosting, analytics, payment processing, file storage and business operations. They only receive the information they need to do their job.</p>

              <h2>6. Retention</h2>
              <p>We keep enquiry and client records for as long as we need them to provide services, maintain business records, resolve disputes and comply with the law. We keep newsletter data until you unsubscribe.</p>

              <h2>7. Your rights</h2>
              <p>Depending on where you live, you may ask to access, correct, delete, restrict or move your data, or object to some processing. Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> to make a request.</p>

              <h2 id="analytics">8. Cookies and analytics</h2>
              <p>We use essential cookies to make the website and client portal work. We use Google Analytics 4 to understand which pages help visitors and how many enquiries the site produces.</p>
              <ul>
                <li>Analytics cookies are only set if you choose “Allow analytics”. Until then, Google Analytics runs in a restricted mode without analytics cookies.</li>
                <li>We never send your name, email address, phone number or anything you type into our forms to Google Analytics.</li>
                <li>You can change your choice at any time using “Cookie settings” at the bottom of every page.</li>
              </ul>

              <h2>9. Contact</h2>
              <p>Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></p>
            </div>
          </Solid>
        </div>
      </section>
    </>
  )
}
