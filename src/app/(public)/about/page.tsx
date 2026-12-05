import type { Metadata } from 'next'
import { CtaBand, Glass, PageHero, Solid } from '@/components/site/ui'

export const metadata: Metadata = {
  title: 'About Ryters Spot: a Nigeria-based research and product development company',
  description:
    'Ryters Spot helps founders and organisations use evidence to make better product decisions, then turn those decisions into useful products, services and systems.',
  alternates: { canonical: '/about' },
  openGraph: { title: 'About Ryters Spot', url: '/about' },
}

const principles: [string, string][] = [
  ['Evidence before investment', 'We look at customers and alternatives before recommending what to build.'],
  ['The smallest useful step', 'We suggest the least you need to do to learn what you need to know.'],
  ['Honest reporting', 'We tell you what the evidence shows, including when it says to stop or change direction.'],
  ['Work you can use', 'Everything we hand over is something your team can run, change and build on.'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'About' }]}
        title="Better decisions before the build. Better work after it."
        lede="Ryters Spot is a Nigeria-based research and product development company. We work with founders and small teams that need research, product or digital expertise they don’t have in-house."
      />

      <section className="rs-section rs-dark" style={{ paddingTop: 0 }} aria-label="Mission and vision">
        <div className="rs-container rs-grid-2">
          <Glass className="rs-card">
            <h2 style={{ fontSize: '1.3rem' }}>Our mission</h2>
            <p className="rs-lede">Help founders and organisations use evidence to make better product decisions and turn those decisions into useful products, services and systems.</p>
          </Glass>
          <Glass className="rs-card">
            <h2 style={{ fontSize: '1.3rem' }}>Our vision</h2>
            <p className="rs-lede">Become a trusted research and product development partner for businesses building and growing across Africa.</p>
          </Glass>
        </div>
      </section>

      <section className="rs-section rs-light" aria-labelledby="about-why">
        <div className="rs-container rs-split">
          <div className="rs-stack">
            <div className="rs-accent-rule" aria-hidden="true" />
            <h2 id="about-why">Why we work this way</h2>
          </div>
          <Solid className="rs-card rs-stack">
            <p>Many small businesses spend their budget building before they know what customers want, then spend more trying to fix it. We put research first because a few weeks of evidence costs less than a product nobody uses.</p>
            <p>Research alone doesn’t help much, though. So we stay on to build the website, product or system the evidence points to, and we measure what happens after launch.</p>
          </Solid>
        </div>
      </section>

      <section className="rs-section rs-tint" aria-labelledby="about-principles">
        <div className="rs-container">
          <h2 id="about-principles" className="rs-section-head">How we work with you</h2>
          <div className="rs-grid-2">
            {principles.map(([title, text]) => (
              <div className="rs-card-plain" key={title}>
                <h3>{title}</h3>
                <p className="rs-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand location="about_closing" title="Want to work with us?" text="Tell us where you are now and what you want to change." />
    </>
  )
}
