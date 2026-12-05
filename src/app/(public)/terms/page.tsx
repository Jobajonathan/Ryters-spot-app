import type { Metadata } from 'next'
import { PageHero, Solid } from '@/components/site/ui'

export const metadata: Metadata = {
  title: 'Terms of service',
  description: 'The working terms for Ryters Spot engagements and use of this website.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Terms' }]}
        title="Terms of service"
        lede="The terms for using this website and working with Ryters Spot."
      >
        {/* OWNER: replace with the publication date once these terms are approved. */}
          <p className="rs-dark-muted" style={{ fontSize: '0.95rem' }}>Draft revision, December 2026. Previous version: 29 July 2026.</p>
      </PageHero>

      <section className="rs-section rs-light">
        <div className="rs-container">
          <Solid as="article" className="rs-card">
            <div className="rs-prose">
          <h2>1. Acceptance</h2>
          <p>These Terms govern use of the Ryters Spot website and any Research and Product Development engagement agreed with Ryters Spot Limited. By using the website or commissioning work from us, you agree to these Terms.</p>

          <h2>2. Our services</h2>
              <p>Ryters Spot provides research and product development services, including Digital Launch (website design and build, search setup, Google Business Profile support and social media launch assets), Product Discovery &amp; Development (research, prototypes and first-version delivery), Knowledge Products &amp; Systems (documentation, playbooks, learning materials, reports and workflows) and standalone research. The scope, deliverables, timeline and fees for each engagement are set out in a written proposal or statement of work. If anything in a proposal conflicts with these Terms, the proposal applies.</p>

          <h2>3. Engagements</h2>
          <p>Work begins after written confirmation of scope and receipt of any agreed deposit. Scope changes must be agreed in writing and may affect fees or timelines.</p>

          <h2>4. Payment</h2>
          <p>A deposit may be required before work begins. Balance payments are due according to the relevant proposal or invoice. We may pause work where payment is overdue.</p>

          <h2>5. Intellectual property</h2>
          <p>After full payment, client-specific deliverables created for the engagement are assigned to the client unless otherwise stated in the proposal. Ryters Spot retains ownership of pre-existing frameworks, templates, methods, tools and background materials.</p>

          <h2>6. Confidentiality</h2>
          <p>We treat client information, product ideas, research material, project files and communications as confidential. We will not publicly reference client work or relationships without permission.</p>

          <h2>7. Client responsibilities</h2>
              <p>You’re responsible for giving us accurate information, timely feedback, the materials we need and the right to use any content you supply. Timelines depend on feedback and content arriving when agreed. Where a project needs accounts in your name, such as a domain, hosting, Google Business Profile or social media pages, you own those accounts and pay any third-party fees unless the proposal says otherwise.</p>

              <h2>8. Third-party platforms</h2>
              <p>Search engines, social networks, app stores and other platforms set their own rules and can change them. We follow those rules, but we can’t control or guarantee search rankings, listing approval, reach or platform decisions. We only set up a Google Business Profile where a business is eligible under Google’s guidelines.</p>

          <h2>9. Warranties</h2>
          <p>We deliver work with reasonable skill and care. We don’t guarantee a particular commercial, regulatory, investment or market outcome because many factors sit outside our control.</p>

          <h2>10. Using this website and the Client Portal</h2>
              <p>The content on this website is general information, not professional advice for your situation. Please don’t misuse the website or Client Portal, for example by trying to access accounts or data that aren’t yours, interfering with how they work or uploading anything unlawful or harmful. Keep your Client Portal sign-in details private; you’re responsible for activity on your account. We may suspend access to protect the service or other users. Links to other websites are provided for convenience; we aren’t responsible for their content.</p>
              <p>Our privacy and cookie practices are explained in our <a href="/privacy">privacy notice</a>.</p>

              <h2>11. Liability</h2>
          <p>To the maximum extent permitted by law, Ryters Spot’s total liability for a claim related to an engagement is limited to the fees paid for that specific engagement.</p>

          <h2>12. Governing law</h2>
          <p>These Terms are governed by the laws of the Federal Republic of Nigeria, unless a different governing law is agreed in a project agreement.</p>

          <h2>13. Contact</h2>
          <p>Email: <a href="mailto:hello@theryters.com">hello@theryters.com</a></p>
          <p>Phone: <a href="tel:+2347062057116">+234 706 205 7116</a></p>
            </div>
          </Solid>
        </div>
      </section>
    </>
  )
}
