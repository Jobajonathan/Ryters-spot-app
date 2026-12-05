import type { Metadata } from 'next'
import Link from 'next/link'
import TrackedLink from '@/components/site/TrackedLink'
import Faq from '@/components/site/Faq'
import { CtaBand, DiscussButton, Glass, FlowDiagram } from '@/components/site/ui'
import Slides from '@/components/site/Slides'
import { DevelopIllustration, DiscoveryIllustration, InvestigateIllustration, LaunchIllustration, ShapeIllustration, TeamIllustration } from '@/components/site/illustrations'

export const metadata: Metadata = {
  title: { absolute: 'Product Development & Website Design in Nigeria | Ryters Spot' },
  description:
    'Ryters Spot helps founders and small businesses in Nigeria research ideas, build websites and develop products customers want. Based in Abuja. Discuss your project.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Build what customers need. Launch it with confidence.',
    description: 'Research, product development and websites for founders and small businesses in Nigeria.',
    url: '/',
  },
}

const paths = [
  {
    service: 'digital-launch',
    title: 'I need to launch or improve my online presence.',
    text: 'Make it easier for customers to find, understand and contact your business. We clarify your offer, improve your website and set up the right search and social foundations.',
    link: 'Explore Digital Launch',
    href: '/services#digital-launch',
    Illo: LaunchIllustration,
  },
  {
    service: 'product-discovery-development',
    title: 'I need to validate or develop a product.',
    text: 'Find out who would use your idea, what they use today and why they would switch. Then decide what to prototype, test or build first.',
    link: 'Explore Product Development',
    href: '/services#product-discovery-development',
    Illo: DiscoveryIllustration,
  },
]

const steps = [
  { kicker: 'Step 1', title: 'Investigate', text: 'We look at the customer, the problem and the alternatives they already use. That means short interviews, a look at competitors and a check of what people pay today.', visual: <InvestigateIllustration /> },
  { kicker: 'Step 2', title: 'Shape', text: 'We decide together what to test or build first, what can wait, and how we’ll know it’s working. You approve the scope and price before any build starts.', visual: <ShapeIllustration /> },
  { kicker: 'Step 3', title: 'Develop', text: 'We build the right first version and put it in front of customers. Then we use what they actually do to decide what to improve next.', visual: <DevelopIllustration /> },
]

const faqs: [string, string][] = [
  ['What does a research and product development company do?', 'We help you find out what customers need before you spend money building, then we build it. Research shows who has the problem, what they use today and what they would pay. Product development turns that into a website, app, service or system, and launch feedback tells you what to improve next.'],
  ['Do you design websites for small businesses in Nigeria?', 'Yes. Our Digital Launch service covers your offer and website copy, design and build, search setup, Google Business Profile support where your business is eligible, and social media launch assets. Ongoing updates and social media management are available after launch if you want them.'],
  ['Can you help me validate a business idea before I build it?', 'Yes. Product discovery can be booked on its own. We research the market and talk to likely customers, then give you a decision brief that says whether to build, change direction or stop. You keep the research whatever you decide.'],
  ['Do you only work with businesses in Abuja?', 'No. We’re based in Abuja and work remotely, so we can work with founders and businesses anywhere in Nigeria.'],
  ['How much does a project cost?', 'It depends on what you need. We agree a fixed scope and price before any work starts, and payment is split across agreed milestones. Tell us about your project and we’ll suggest the smallest useful first step.'],
]

export default function HomePage() {
  return (
    <>
      <section className="rs-dark rs-hero" aria-labelledby="hero-title">
        <div className="rs-container rs-hero-grid">
          <div className="rs-hero-copy">
            <h1 id="hero-title">Build what customers need. Launch it with confidence.</h1>
            <p className="rs-lede">
              Ryters Spot is a Nigeria-based research and product development company. We help founders and small teams make better decisions before they invest, then build the products and systems they need to reach customers.
            </p>
            <div className="rs-actions">
              <DiscussButton location="home_hero" />
            </div>
          </div>
          <FlowDiagram />
        </div>
      </section>

      <section className="rs-paths-band" aria-labelledby="paths-title">
        <div className="rs-container">
          <h2 id="paths-title" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Two ways to start</h2>
          <div className="rs-paths-grid">
            {paths.map(({ Illo, ...p }) => (
              <Glass as="article" blur className="rs-path-card" key={p.service}>
                <Illo className="rs-illo" />
                <h2>{p.title}</h2>
                <p>{p.text}</p>
                <TrackedLink href={p.href} className="rs-link" event={{ name: 'service_card_click', params: { service: p.service, location: 'home_paths' } }}>
                  {p.link}
                </TrackedLink>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      <section className="rs-section rs-light" aria-labelledby="who-title" style={{ paddingTop: 'clamp(2rem, 4vw, 3rem)' }}>
        <div className="rs-container rs-media-split rs-reveal">
          <TeamIllustration className="rs-illo" />
          <div className="rs-stack-lg">
            <div className="rs-accent-rule" aria-hidden="true" />
            <h2 id="who-title">Who we help</h2>
            <p className="rs-lede rs-muted">Founder-led businesses that need research, product or digital skills they don’t have in-house.</p>
            <ul className="rs-audience">
              <li><strong>Founders with a new idea</strong><span className="rs-muted">You want evidence that people will use and pay for it before you commit to development.</span></li>
              <li><strong>Small and medium-sized businesses</strong><span className="rs-muted">Customers struggle to find you online, or your website doesn’t bring in enquiries.</span></li>
              <li><strong>Businesses entering a new market</strong><span className="rs-muted">You’re launching a new service or business line and need it in front of the right people.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="how-we-work" className="rs-section rs-tint" aria-labelledby="how-title">
        <div className="rs-container">
          <div className="rs-section-head rs-reveal">
            <h2 id="how-title">How we work</h2>
            <p className="rs-lede rs-muted">Every project follows the same three steps, whether it’s a website, a product or a playbook.</p>
          </div>
          <Slides label="How we work, in three steps" slides={steps} autoplay />
          <p style={{ marginTop: '2rem' }}><Link href="/services" className="rs-link">See all our services</Link></p>
        </div>
      </section>

      <Faq id="home-faq" title="Common questions" items={faqs} />

      <CtaBand
        location="home_closing"
        title="What are you trying to launch or improve?"
        text="Tell us where you are now and what you want to change."
      />
    </>
  )
}
