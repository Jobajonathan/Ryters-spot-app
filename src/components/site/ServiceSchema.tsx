import { SITE_URL } from '@/lib/site'

/** Service structured data that mirrors what the page says, nothing more. */
export default function ServiceSchema({ name, description, path, offers }: { name: string; description: string; path: string; offers: string[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    provider: { '@type': 'Organization', name: 'Ryters Spot', url: SITE_URL },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name,
      itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })),
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
