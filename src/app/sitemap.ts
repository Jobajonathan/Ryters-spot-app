import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { getPublishedPosts } from '@/lib/posts'

export const revalidate = 3600

/** Only preferred, publicly indexable URLs. No redirects, portal or legal-only pages beyond privacy/terms. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number][] = [
    ['/', 1],
    ['/services', 0.9],
    ['/about', 0.6],
    ['/insights', 0.6],
    ['/contact', 0.8],
    ['/privacy', 0.2],
    ['/terms', 0.2],
  ]
  const posts = await getPublishedPosts()
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE_URL}${path === '/' ? '' : path}`, priority })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/insights/${p.slug}`,
      ...(p.updated_at || p.published_at ? { lastModified: new Date((p.updated_at || p.published_at) as string) } : {}),
      priority: 0.5,
    })),
  ]
}
