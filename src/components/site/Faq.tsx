/**
 * Visible FAQ list with matching FAQPage structured data. The schema only
 * contains questions and answers that are shown on the page.
 */
export default function Faq({ id, title, items }: { id: string; title: string; items: [string, string][] }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <section className="rs-section rs-light" aria-labelledby={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="rs-container rs-faq-wrap rs-reveal">
        <h2 id={id}>{title}</h2>
        <div className="rs-faq">
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
