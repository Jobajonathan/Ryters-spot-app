import type { Metadata } from 'next'
import { PageHero, Solid } from '@/components/site/ui'
import { CONTACT } from '@/lib/site'
import CookieSettingsButton from './CookieSettingsButton'

export const metadata: Metadata = {
  title: 'Privacy and cookies',
  description: 'How Ryters Spot collects, uses and protects personal and project information, and how we use cookies.',
  alternates: { canonical: '/privacy' },
}

const cookies: [string, string, string, string][] = [
  ['sb-…-auth-token', 'Essential', 'Keeps you signed in to the Client Portal.', 'Until you sign out, or the session expires'],
  ['rs-analytics-consent (browser storage)', 'Essential', 'Remembers your analytics choice.', 'Until you clear your browser storage'],
  ['ryters-theme, rs_currency (browser storage)', 'Preference', 'Remember your light or dark theme and currency in the Client Portal.', 'Until you clear your browser storage'],
  ['_ga, _ga_<ID>', 'Analytics (only if you allow it)', 'Google Analytics: tells visits apart so we can count visitors and enquiries.', 'Up to 2 years, or until you choose “Essential only”'],
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Privacy' }]}
        title="Privacy and cookies"
        lede="How we collect, use and protect personal and project information, and how we use cookies."
      >
        {/* OWNER: replace with the publication date once this notice is approved. */}
        <p className="rs-dark-muted" style={{ fontSize: '0.95rem' }}>Draft revision, December 2026. Previous version: 29 July 2026.</p>
      </PageHero>

      <section className="rs-section rs-light">
        <div className="rs-container">
          <Solid as="article" className="rs-card">
            <div className="rs-prose">
              <h2>1. Who we are</h2>
              <p>Ryters Spot Limited is a research and product development company registered in Nigeria and based in {CONTACT.location.split(',')[0]}. We are the data controller for personal information collected through this website, the Client Portal and our work with clients. We handle personal information in line with the Nigeria Data Protection Act 2023 and, where they apply to you, the data protection laws of the country you live in.</p>
              <p>Contact us about privacy at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>

              <h2>2. What we collect</h2>
              <ul>
                <li><strong>Enquiries.</strong> When you use our contact form, we collect your name, email address, the type of project and your description. You can also give your website, timing and budget.</li>
                <li><strong>Newsletter.</strong> Your email address, if you subscribe.</li>
                <li><strong>Client Portal.</strong> Your account details, messages, bookings, files and project information.</li>
                <li><strong>Project material.</strong> Research, product information, documents and files you share with us during an engagement.</li>
                <li><strong>Payments.</strong> Invoice and payment records. Card and bank details are handled by our payment processors, not stored by us.</li>
                <li><strong>Website use.</strong> Technical information such as browser, device and pages visited. Google Analytics only collects this if you allow it (see section 9).</li>
              </ul>

              <h2>3. How we use it, and why we’re allowed to</h2>
              <ul>
                <li><strong>To reply to your enquiry and prepare a proposal.</strong> You asked us to, and it’s a step towards a contract.</li>
                <li><strong>To deliver our services and run the Client Portal.</strong> We need to, to perform our contract with you.</li>
                <li><strong>To keep business and accounting records.</strong> The law requires it.</li>
                <li><strong>To send our newsletter.</strong> Only with your consent. You can unsubscribe at any time.</li>
                <li><strong>To understand how our website is used.</strong> Only with your consent, through Google Analytics.</li>
                <li><strong>To keep our website and systems secure.</strong> Our legitimate interest in protecting the business and the people who use it.</li>
              </ul>

              <h2>4. Confidential project material</h2>
              <p>Research materials, product ideas, briefs, internal documents and project files you share with us are confidential. We don’t publish, sell or disclose them outside the team needed to do the work, unless the law requires it or you agree in writing. We never name clients or describe their work publicly without written permission.</p>

              <h2>5. Who we share it with</h2>
              <p>We don’t sell personal information. We use service providers who process it for us, under our instructions and only as far as needed:</p>
              <ul>
                <li><strong>Vercel</strong> hosts this website.</li>
                <li><strong>Supabase</strong> stores enquiries, newsletter sign-ups and Client Portal data.</li>
                <li><strong>Resend</strong> sends emails, such as enquiry notifications.</li>
                <li><strong>Google</strong> provides analytics, only if you allow it.</li>
                <li><strong>Payment processors</strong> handle payments for engagements.</li>
              </ul>
              <p>We may also share information with professional advisers, or when the law requires it.</p>

              <h2>6. International transfers</h2>
              <p>Some of these providers store or process data outside Nigeria. Where that happens, we rely on the safeguards the Nigeria Data Protection Act 2023 allows, such as the provider’s contractual commitments to protect the data.</p>

              <h2>7. How long we keep it</h2>
              <p>We keep enquiries that don’t become projects for up to two years, then delete them. We keep client and project records for as long as we need them to provide our services, then for as long as the law requires for business and tax records. We keep newsletter data until you unsubscribe.</p>

              <h2>8. Your rights</h2>
              <p>You can ask us to give you a copy of your information, correct it, delete it, restrict or object to how we use it, or move it to another provider. You can withdraw consent at any time, for example by unsubscribing or changing your cookie settings. Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> to make a request. We’ll reply within 30 days.</p>
              <p>If you’re unhappy with how we’ve handled your information, please tell us first. You also have the right to complain to the Nigeria Data Protection Commission, or to the data protection authority where you live.</p>

              <h2 id="cookies">9. Cookies and similar technologies</h2>
              <p>Cookies are small files a website stores in your browser. We also use your browser’s local storage, which works in a similar way. We use:</p>
              <ul>
                <li><strong>Essential cookies</strong>, which the site and Client Portal need to work. They’re always on.</li>
                <li><strong>Analytics cookies</strong>, only if you choose “Allow analytics”. Until then, Google Analytics doesn’t load at all.</li>
              </ul>
              <p>We don’t use advertising cookies, and we never send your name, email address, phone number or anything you type into our forms to Google Analytics.</p>
              <div className="rs-table-wrap" style={{ margin: '1.25rem 0' }}>
                <table className="rs-table">
                  <caption className="rs-muted">Cookies and browser storage we use</caption>
                  <thead>
                    <tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Purpose</th><th scope="col">How long</th></tr>
                  </thead>
                  <tbody>
                    {cookies.map(([name, type, purpose, time]) => (
                      <tr key={name}><th scope="row">{name}</th><td data-label="Type">{type}</td><td data-label="Purpose">{purpose}</td><td data-label="How long">{time}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p id="analytics">You can change your choice at any time with “Cookie settings” at the bottom of every page, or here: <CookieSettingsButton /></p>
              <p>If you choose “Essential only” after allowing analytics, we stop analytics collection and remove the Google Analytics cookies from your browser.</p>

              <h2>10. Security</h2>
              <p>We use access controls, encrypted connections and reputable providers to protect your information. No system is completely secure, so please tell us straight away if you think your Client Portal account has been accessed without your permission.</p>

              <h2>11. Children</h2>
              <p>Our services are for businesses and adults. We don’t knowingly collect information from children under 18.</p>

              <h2>12. Changes to this notice</h2>
              <p>We’ll update this notice when how we handle information changes, and show the date at the top of the page.</p>

              <h2>13. Contact</h2>
              <p>Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></p>
            </div>
          </Solid>
        </div>
      </section>
    </>
  )
}
