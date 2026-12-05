import type { NextConfig } from 'next'

/**
 * Old public URLs mapped to the redesigned site (see docs/redesign/HANDOFF.md).
 * The Client Portal (/login, /signup, /dashboard) is unchanged.
 */
const legacyRedirects = [
  { source: '/account', destination: '/login' },
  { source: '/blog', destination: '/insights' },
  { source: '/blog/:slug', destination: '/insights/:slug' },
  { source: '/get-started', destination: '/contact' },
  { source: '/services/product-management', destination: '/services#product-discovery-development' },
  { source: '/services/ai-automation', destination: '/services#knowledge-products-systems' },
  { source: '/services/edtech', destination: '/services#knowledge-products-systems' },
  { source: '/services/writing', destination: '/services#knowledge-products-systems' },
]

const nextConfig: NextConfig = {
  // Insights articles are Markdown files read at request time; ship them with the server bundle.
  outputFileTracingIncludes: {
    '/insights': ['src/content/insights/**/*'],
    '/insights/*': ['src/content/insights/**/*'],
    '/sitemap.xml': ['src/content/insights/**/*'],
  },
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: '*.supabase.in' },
    ],
  },
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }))
  },
}

export default nextConfig
