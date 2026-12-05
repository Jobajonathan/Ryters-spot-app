import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Solid } from '@/components/site/ui'
import { formatDate, getPublishedPosts } from '@/lib/posts'
import { categoryIllustration } from '@/components/site/illustrations'

export const metadata: Metadata = {
  title: 'Insights: practical notes on building and launching',
  description: 'What we’re learning about product discovery, product development and launching digital products, written for founders and small teams.',
  alternates: { canonical: '/insights' },
  openGraph: { title: 'Insights | Ryters Spot', url: '/insights' },
}

// Re-check for newly published posts at most every 10 minutes.
export const revalidate = 600

export default async function InsightsPage() {
  const posts = await getPublishedPosts()

  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Insights' }]}
        title="What we’re learning about building and launching."
        lede="Practical articles for founders and small teams: how to test an idea, what to build first and how to tell whether a launch is working."
      />

      <section className="rs-section rs-tint" aria-label="Articles">
        <div className="rs-container">
          {posts.length === 0 ? (
            <Solid className="rs-empty">
              <h2 style={{ fontSize: '1.4rem' }}>Our first articles are on the way</h2>
              <p className="rs-muted">We’re writing them now. Subscribe at the bottom of this page and we’ll email you when the first one is published.</p>
            </Solid>
          ) : (
            <ul className="rs-grid-3 rs-reveal" style={{ listStyle: 'none' }}>
              {posts.map((post) => (
                <li key={post.id}>
                  <Link href={`/insights/${post.slug}`} className="rs-solid rs-post-card" style={{ height: '100%' }}>
                    {categoryIllustration(post.category, 'rs-illo rs-post-illo')}
                    {post.category && <span className="rs-tag" style={{ alignSelf: 'flex-start' }}>{post.category}</span>}
                    <h2 style={{ fontSize: '1.25rem' }}>{post.title}</h2>
                    {post.excerpt && <p className="rs-muted">{post.excerpt}</p>}
                    {post.published_at && <p className="rs-muted" style={{ fontSize: '0.9rem', marginTop: 'auto' }}><time dateTime={post.published_at}>{formatDate(post.published_at)}</time></p>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
