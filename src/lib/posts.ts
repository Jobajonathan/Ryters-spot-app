import { createClient } from '@supabase/supabase-js'

export type PostSummary = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  category: string | null
  published_at: string | null
}

export type Post = PostSummary & { content: string | null; cover_image_url: string | null; updated_at?: string | null; author_name: string }

function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return url && key ? createClient(url, key) : null
}

/** Published posts only. Returns [] when the database is unavailable; never placeholder posts. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  const client = db()
  if (!client) return []
  try {
    const { data, error } = await client
      .from('blog_posts')
      .select('id, title, slug, excerpt, category, published_at, updated_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    return error || !data ? [] : data
  } catch {
    return []
  }
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  const client = db()
  if (!client) return null
  try {
    const { data, error } = await client
      .from('blog_posts')
      .select('*, profiles:author_id(full_name)')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    if (error || !data) return null
    const author = (data.profiles as { full_name?: string } | null)?.full_name || 'Ryters Spot'
    return { ...data, author_name: author } as Post
  } catch {
    return null
  }
}

export function formatDate(iso: string | null | undefined) {
  return iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
}
