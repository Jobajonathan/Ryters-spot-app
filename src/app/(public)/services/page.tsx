import type { Metadata } from 'next'
import Link from 'next/link'
import ServiceSchema from '@/components/site/ServiceSchema'
import { CtaBand, DiscussButton, PageHero, Solid } from '@/components/site/ui'
import Slides from '@/components/site/Slides'
import { SERVICES } from '@/lib/site'
import Faq from '@/components/site/Faq'
import { DevelopIllustration, DiscoveryIllustration, InvestigateIllustration, KnowledgeIllustration, LaunchIllustration, ShapeIllustration } from '@/components/site/illustrations'

export const metadata: Metadata = {
  title: 'Website Design, Product Discovery & MVP Development in Nigeria',
  description:
    'Website design and SEO setup, product discovery, prototypes and MVP development, and business documentation for founders and small businesses in Nigeria.',
  alternates: { canonical: '/services' },
  openGraph: { title: 'Ryters Spot services', url: '/services' },
}

const launch: [string, string, string][] = [
  ['Website', 'Offer and messaging, design, build and handover', 'Maintenance, updates and new pages'],
  ['Search', 'Technical setup, Google Search Console and sitemap', 'Monthly search reporting and improvements'],
  ['Google Business Profile', 'Eligibility check and profile setup or clean-up', 'Posts, photo updates and review replies'],
  ['Social media', 'Profile copy, cover images and launch posts', 'Ongoing content and page management'],
  ['Measurement', 'Analytics with enquiry tracking', 'Monthly reports on where enquiries come from'],
]

const stages: [string, string, string][] = [
  ['Discovery', 'Market and user research, what customers use today and why they would switch, demand and pricing tests.', 'A decision brief: build, change direction or stop.'],
  ['Definition', 'Requirements, user flows and clickable prototypes tested with real users.', 'A tested prototype and a brief a build team can price.'],
  ['Delivery', 'MVP delivery support with your developers or ours, a launch plan and a review of early usage.', 'A launched first version and a list of what to improve next.'],
]

const knowledge: [string, string][] = [
  ['Documentation', 'Your product or process is hard to use without asking someone.'],
  ['Playbooks', 'Results depend on who does the work, and new staff take months to get up to speed.'],
  ['Curricula and learning materials', 'You want to teach what you know to customers, staff or partners.'],
  ['Reports', 'You have research or data that stakeholders need to understand and act on.'],
  ['Team workflows', 'Work gets lost between people, tools and inboxes.'],
]

const faqs: [string, string][] = [
  ['How long does a website take to build?', 'It depends on the number of pages and how ready your content is. We agree a timeline with you before we start, and we can only keep to it if feedback and content arrive when agreed.'],
  ['Will my business appear on Google Maps?', 'Only if it qualifies for a Google Business Profile. Google requires businesses to meet customers in person, either at a staffed location or by travelling to them. Online-only businesses aren’t eligible. We check eligibility first and never use a virtual or borrowed address.'],
  ['Can you manage our social media after launch?', 'Yes. Ongoing social media management, website updates and monthly reporting are optional and agreed separately after the launch.'],
  ['What is product discovery?', 'It’s the research you do before building: who has the problem, what they use today, why they would switch and what they would pay. It ends with a recommendation to build, change direction or stop.'],
  ['What is an MVP?', 'A minimum viable product is the smallest version of your product that real customers can use, so you can learn from what they do before you invest in more features.'],
  ['Do I need to use your developers to build the product?', 'No. Discovery and definition work with any development team. We can also support delivery with your developers or ours.'],
]

export default function ServicesPage() {
  return (
    <>
      <ServiceSchema name={SERVICES['digital-launch'].name} description={SERVICES['digital-launch'].summary} path="/services#digital-launch" offers={launch.map(([a]) => a)} />
      <ServiceSchema name={SERVICES['product-discovery-development'].name} description={SERVICES['product-discovery-development'].summary} path="/services#product-discovery-development" offers={stages.map(([a]) => a)} />
      <ServiceSchema name={SERVICES['knowledge-products-systems'].name} description={SERVICES['knowledge-products-systems'].summary} path="/services#knowledge-products-systems" offers={knowledge.map(([a]) => a)} />

      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Services' }]}
        title="Start with the problem you need to solve."
        lede="Most clients start in one of three places. Each one begins with research, so you know what you’re building and why before you spend on it."
      >
        <nav aria-label="On this page" className="rs-actions" style={{ marginTop: '1.5rem' }}>
          {Object.entries(SERVICES).map(([slug, s]) => (
            <Link key={slug} href={`#${slug}`} className="rs-btn rs-btn-secondary rs-btn-sm">{s.name}</Link>
          ))}
        </nav>
      </PageHero>

      {/* Digital Launch */}
      <section id="digital-launch" className="rs-section rs-light" aria-labelledby="dl-title" style={{ scrollMarginTop: 80 }}>
        <div className="rs-container rs-stack-lg">
          <div className="rs-media-split rs-reveal">
            <div className="rs-stack">
              <div className="rs-accent-rule" aria-hidden="true" />
              <h2 id="dl-title">Digital Launch: website design, SEO and social media setup</h2>
              <p className="rs-lede rs-muted">Give customers a better way to find and contact your business. We clarify your offer, then build your website, search and social foundations around it.</p>
              <p className="rs-muted">For small and medium-sized businesses whose customers can’t easily find them online, or whose website doesn’t bring in enquiries. It starts with what your customers ask before they buy, so your website answers those questions.</p>
            </div>
            <LaunchIllustration className="rs-illo" label="Illustration of a business website, a search result with Website, Call and WhatsApp buttons, and a social media post on a phone" />
          </div>
          <div className="rs-table-wrap">
            <table className="rs-table">
              <caption className="rs-muted">The launch has a fixed scope and ends at handover. Ongoing support is optional.</caption>
              <thead>
                <tr><th scope="col">Area</th><th scope="col">Included in the launch</th><th scope="col">Optional after launch</th></tr>
              </thead>
              <tbody>
                {launch.map(([area, inc, opt]) => (
                  <tr key={area}><th scope="row">{area}</th><td data-label="Included in the launch">{inc}</td><td data-label="Optional after launch">{opt}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="rs-muted">We only set up a Google Business Profile where your business is eligible under Google’s rules.</p>
          <DiscussButton location="services_digital_launch" service="digital-launch" />
        </div>
      </section>

      {/* Product Discovery & Development */}
      <section id="product-discovery-development" className="rs-section rs-dark" aria-labelledby="pd-title" style={{ scrollMarginTop: 80 }}>
        <div className="rs-container rs-stack-lg">
          <div className="rs-media-split rs-media-right rs-reveal">
            <div className="rs-stack">
              <div className="rs-accent-rule" aria-hidden="true" />
              <h2 id="pd-title">Product Discovery &amp; Development: from idea to MVP</h2>
              <p className="rs-lede rs-dark-muted">Find out what’s worth building before you commit to the build. Many new products struggle because nobody checked whether customers wanted them, or whether a strong competitor already serves them.</p>
              <p className="rs-dark-muted">You can book discovery on its own. You keep the research and the decision brief, and you can take them to any development team.</p>
            </div>
            <DiscoveryIllustration className="rs-illo" label="Illustration of customer research questions on sticky notes leading to two app wireframes and a decision to build version one" />
          </div>
          <Slides
            tone="dark"
            label="Product Discovery & Development, in three stages"
            slides={stages.map(([name, what, out], i) => ({
              kicker: `Stage ${i + 1}`,
              title: name,
              text: what,
              extra: <p><strong>You get:</strong> {out}</p>,
              visual: [<InvestigateIllustration key="a" />, <ShapeIllustration key="b" />, <DevelopIllustration key="c" />][i],
            }))}
          />
          <DiscussButton location="services_product_dev" service="product-discovery-development" />
        </div>
      </section>

      {/* Knowledge Products & Systems */}
      <section id="knowledge-products-systems" className="rs-section rs-light" aria-labelledby="kp-title" style={{ scrollMarginTop: 80 }}>
        <div className="rs-container rs-stack-lg">
          <div className="rs-media-split rs-reveal">
            <div className="rs-stack">
              <div className="rs-accent-rule" aria-hidden="true" />
              <h2 id="kp-title">Knowledge Products &amp; Systems: documentation, playbooks and workflows</h2>
              <p className="rs-lede rs-muted">Turn what your team knows into something others can use. When know-how lives in a few people’s heads, work slows down and quality varies.</p>
              <p className="rs-muted">Start with the situation you recognise below.</p>
            </div>
            <KnowledgeIllustration className="rs-illo" label="Illustration of a team playbook with a checklist beside a four-step workflow: request, review, approve, deliver" />
          </div>
          <div className="rs-grid-2 rs-reveal">
            {knowledge.map(([name, when]) => (
              <div className="rs-card-plain" key={name}>
                <h3>{name}</h3>
                <p className="rs-muted">Helps when: {when}</p>
              </div>
            ))}
          </div>
          <DiscussButton location="services_knowledge" service="knowledge-products-systems" />
        </div>
      </section>

      {/* Research */}
      <section id="research-intelligence" className="rs-section-tight rs-tint" aria-labelledby="ri-title" style={{ scrollMarginTop: 80 }}>
        <div className="rs-container rs-split">
          <div className="rs-stack">
            <h2 id="ri-title">Research on its own</h2>
            <p className="rs-muted">Research is part of every project. You can also commission it when you need evidence for a decision.</p>
          </div>
          <Solid className="rs-card">
            <ul className="rs-checklist">
              <li><span>Market and user research</span></li>
              <li><span>Competitor analysis</span></li>
              <li><span>Literature reviews</span></li>
              <li><span>Decision briefs that set out the options, the evidence and our recommendation</span></li>
            </ul>
          </Solid>
        </div>
      </section>

      <Faq id="services-faq" title="Questions about our services" items={faqs} />

      <CtaBand location="services_closing" title="Not sure where to start?" text="Describe what you’re working on. We’ll suggest the smallest useful first step." />
    </>
  )
}
