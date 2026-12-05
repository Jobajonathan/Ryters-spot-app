export const SITE_URL = 'https://theryters.com'

/** Production = the Vercel production deployment. Local and preview builds are not. */
export const IS_PRODUCTION = process.env.VERCEL_ENV === 'production'

/** Verified existing Client Portal destination (Supabase auth on this app). */
export const CLIENT_PORTAL_HREF = '/login'

export const CONTACT = {
  email: 'hello@theryters.com',
  phoneDisplay: '+234 706 205 7116',
  phoneHref: 'tel:+2347062057116',
  whatsapp: 'https://wa.me/2347062057116',
  location: 'Abuja, Nigeria',
}

export const MAIN_NAV = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' },
]

export type ServiceSlug = 'digital-launch' | 'product-discovery-development' | 'knowledge-products-systems'

export const SERVICES: Record<ServiceSlug, { name: string; short: string; href: string; summary: string }> = {
  'digital-launch': {
    name: 'Digital Launch',
    short: 'Digital Launch',
    href: '/services#digital-launch',
    summary: 'Clarify your offer, improve your website and set up the search and social foundations customers use to find you.',
  },
  'product-discovery-development': {
    name: 'Product Discovery & Development',
    short: 'Product Development',
    href: '/services#product-discovery-development',
    summary: 'Research who would use your idea and why, then decide what to prototype, test or build first.',
  },
  'knowledge-products-systems': {
    name: 'Knowledge Products & Systems',
    short: 'Knowledge Products',
    href: '/services#knowledge-products-systems',
    summary: 'Turn what your team knows into documentation, playbooks, learning materials and workflows others can use.',
  },
}

export const PROJECT_TYPES: { value: string; label: string }[] = [
  { value: 'digital-launch', label: 'Digital Launch: website, search and social' },
  { value: 'product-discovery-development', label: 'Product Discovery & Development' },
  { value: 'knowledge-products-systems', label: 'Knowledge Products & Systems' },
  { value: 'research', label: 'Research only: market, user or competitor research' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export function contactHref(service?: string) {
  return service ? `/contact?service=${encodeURIComponent(service)}` : '/contact'
}
