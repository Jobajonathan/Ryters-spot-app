import fs from 'node:fs'
import path from 'node:path'
import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'

export type PostSummary = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  category: string | null
  published_at: string | null
  updated_at?: string | null
  keywords?: string[]
}

export type Post = PostSummary & { content: string | null; cover_image_url: string | null; updated_at?: string | null; author_name: string }

function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return url && key ? createClient(url, key) : null
}

/* ------------------------------------------------------------------
   Articles kept in the repository (src/content/insights/*.md).
   Front matter: title, slug, category, excerpt, keywords, order and an
   optional date (YYYY-MM-DD). No date means none is shown: we never
   invent publication dates. A post published from Admin with the same
   slug replaces the file version.
   ------------------------------------------------------------------ */
const CONTENT_DIR = path.join(process.cwd(), 'src', 'content', 'insights')

type FilePost = Post & { order: number }

const readFilePosts = cache((): FilePost[] => {
  let files: string[] = []
  try {
    files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md'))
  } catch {
    return []
  }
  return files
    .map((file): FilePost | null => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8').replace(/\r\n/g, '\n')
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
      if (!m) return null
      const fm: Record<string, string> = {}
      for (const line of m[1].split('\n')) {
        const i = line.indexOf(':')
        if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim()
      }
      if (!fm.title || !fm.slug) return null
      const date = /^\d{4}-\d{2}-\d{2}$/.test(fm.date || '') ? fm.date : null
      return {
        id: `file:${fm.slug}`,
        title: fm.title,
        slug: fm.slug,
        excerpt: fm.excerpt || null,
        category: fm.category || null,
        published_at: date,
        updated_at: date,
        keywords: fm.keywords ? fm.keywords.split(',').map((k) => k.trim()).filter(Boolean) : [],
        content: m[2].trim(),
        cover_image_url: null,
        author_name: 'Ryters Spot',
        order: Number(fm.order) || 999,
      }
    })
    .filter((p): p is FilePost => p !== null)
    .sort((a, b) => a.order - b.order)
})

async function getDbPosts(): Promise<PostSummary[]> {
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

/** Published posts: database posts first (newest first), then repository articles. Never placeholders. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  const dbPosts = await getDbPosts()
  const taken = new Set(dbPosts.map((p) => p.slug))
  const filePosts = readFilePosts()
    .filter((p) => !taken.has(p.slug))
    .map(({ id, title, slug, excerpt, category, published_at, updated_at }) => ({ id, title, slug, excerpt, category, published_at, updated_at }))
  return [...dbPosts, ...filePosts]
}

/** Slugs of repository articles, for pre-rendering. */
export function getFilePostSlugs() {
  return readFilePosts().map((p) => p.slug)
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  const fromDb = await getDbPost(slug)
  if (fromDb) return fromDb
  return readFilePosts().find((p) => p.slug === slug) ?? null
}

async function getDbPost(slug: string): Promise<Post | null> {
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
