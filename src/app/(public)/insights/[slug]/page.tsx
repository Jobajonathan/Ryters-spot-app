import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CtaBand, PageHero, Solid } from '@/components/site/ui'
import { formatDate, getFilePostSlugs, getPublishedPost } from '@/lib/posts'
import { categoryIllustration } from '@/components/site/illustrations'
import { SITE_URL } from '@/lib/site'

export const revalidate = 600

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getFilePostSlugs().map((slug) => ({ slug }))
}

function bold(text: string, key: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={`${key}-${i}`}>{part}</strong> : part))
}

/** **bold** and [text](url) links: same-site paths and https sources only. */
function inline(text: string) {
  const out: React.ReactNode[] = []
  const re = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    out.push(...bold(text.slice(last, m.index), `t${last}`))
    out.push(m[2].startsWith('/')
      ? <Link key={`l${m.index}`} href={m[2]}>{m[1]}</Link>
      : <a key={`l${m.index}`} href={m[2]} rel="noopener noreferrer">{m[1]}</a>)
    last = m.index + m[0].length
  }
  out.push(...bold(text.slice(last), `t${last}`))
  return out
}

/**
 * Minimal, safe article formatting (no raw HTML):
 * blank line = new block, "## " = heading, "### " = subheading,
 * lines starting "- " = bullet list, **bold** inline.
 */
function renderContent(text: string) {
  return text.split(/\n\s*\n+/).map((block) => block.trim()).filter(Boolean).map((block, index) => {
    if (block.startsWith('### ')) return <h3 key={index}>{inline(block.slice(4))}</h3>
    if (block.startsWith('## ')) return <h2 key={index}>{inline(block.slice(3))}</h2>
    const lines = block.split('\n')
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return <ul key={index}>{lines.map((l, i) => <li key={i}>{inline(l.trim().slice(2))}</li>)}</ul>
    }
    return <p key={index}>{inline(block)}</p>
  })
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPost(slug)
  if (!post) return { title: 'Article not found' }
  return {
    title: post.title,
    description: post.excerpt || undefined,
    ...(post.keywords?.length ? { keywords: post.keywords } : {}),
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt || undefined, type: 'article', url: `/insights/${post.slug}`, ...(post.cover_image_url ? { images: [post.cover_image_url] } : {}) },
  }
}

export default async function InsightPostPage({ params }: Params) {
  const { slug } = await params
  const post = await getPublishedPost(slug)
  if (!post) notFound()

  const words = (post.content || '').split(/\s+/).filter(Boolean).length
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.published_at || undefined,
    dateModified: post.updated_at || post.published_at || undefined,
    author: { '@type': 'Organization', name: 'Ryters Spot' },
    publisher: { '@type': 'Organization', name: 'Ryters Spot', url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/${post.slug}`,
    ...(post.cover_image_url ? { image: post.cover_image_url } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { href: '/insights', label: 'Insights' }, { label: post.title }]}
        title={post.title}
        lede={post.excerpt || undefined}
      >
        <p className="rs-dark-muted" style={{ fontSize: '0.95rem' }}>
          {post.author_name}
          {post.published_at && <> · <time dateTime={post.published_at}>{formatDate(post.published_at)}</time></>}
          {' · '}{Math.max(1, Math.ceil(words / 200))} min read
        </p>
      </PageHero>

      <section className="rs-section rs-light">
        <div className="rs-container">
          <Solid as="article" className="rs-card">
            {post.cover_image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.cover_image_url} alt="" style={{ borderRadius: 12, marginBottom: '1.5rem' }} />
            ) : (
              categoryIllustration(post.category, 'rs-illo rs-article-illo')
            )}
            <div className="rs-prose">{post.content ? renderContent(post.content) : null}</div>
            <p style={{ marginTop: '2rem' }}><Link href="/insights" className="rs-link">Back to Insights</Link></p>
          </Solid>
        </div>
      </section>

      <CtaBand location="article_closing" title="Working on something similar?" text="Tell us where you are now and what you want to change." />
    </>
  )
}
