import { marked } from 'marked'
import type { NamedSlug, Post } from '@/types'

marked.setOptions({ gfm: true, breaks: false })

export interface FrontMatter {
  title: string
  date: string
  categories: string
  tags: string
  thumb: string
  lang: string
  slug: string
  order: string
  excerpt: string
}

export function parseFrontMatter(raw: string): { meta: Partial<FrontMatter>; body: string } {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/)
  if (!m) return { meta: {}, body: raw }
  const meta: Partial<FrontMatter> = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (!kv || kv[1].startsWith('#')) continue
    let val = kv[2].trim()
    if (val.startsWith('"') && val.endsWith('"')) {
      try { val = JSON.parse(val) } catch { /* keep raw */ }
    }
    meta[kv[1] as keyof FrontMatter] = val
  }
  return { meta, body: m[2] }
}

export function buildFrontMatter(meta: Partial<FrontMatter>, body: string): string {
  const keys: (keyof FrontMatter)[] = ['title', 'date', 'categories', 'tags', 'thumb', 'lang', 'slug', 'order', 'excerpt']
  const lines = keys.map((k) => k + ': ' + JSON.stringify(String(meta[k] ?? '')))
  return '---\n' + lines.join('\n') + '\n---\n\n' + body.replace(/^\n+/, '')
}

function toNamedSlug(list: string | undefined): NamedSlug[] {
  if (!list) return []
  return list.split(',').map((s) => s.trim()).filter(Boolean).map((name) => ({ name, slug: name.toLowerCase().replace(/\s+/g, '-') }))
}

function formatDate(date: string, lang: 'zh' | 'en'): string {
  if (!date) return ''
  const d = new Date(date + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return date
  if (lang === 'zh') return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/** ![caption](/assets/img/x.png "50% center") → 带宽度/对齐的 figure */
export function renderWithFigures(body: string): string {
  const html = marked.parse(body, { async: false }) as string
  return html.replace(/<p>(<img[^>]*\/?>)<\/p>/g, (_full, imgTag: string) => {
    const alt = (imgTag.match(/\salt="([^"]*)"/) || [])[1] || ''
    const title = (imgTag.match(/\stitle="([^"]*)"/) || [])[1] || ''
    const src = (imgTag.match(/\ssrc="([^"]*)"/) || [])[1] || ''
    let width = ''
    let align = ''
    for (const p of title.split(/[\s,]+/).filter(Boolean)) {
      if (/^\d+(\.\d+)?%$/.test(p)) width = p
      else if (/^(left|center|right)$/.test(p)) align = p
    }
    const style = width ? ` style="width:${width}"` : ''
    const a = align ? ` data-align="${align}"` : ''
    return `<figure${a}${style}><img src="${src}" alt="${alt}">${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>`
  })
}

/** Markdown files in content/posts/ (files starting with _ are ignored). */
export function loadMarkdownPosts(): Post[] {
  const files = import.meta.glob('/content/posts/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>
  const out: Post[] = []
  for (const [path, raw] of Object.entries(files)) {
    const file = path.split('/').pop() ?? ''
    if (file.startsWith('_')) continue
    const slug = file.replace(/\.md$/, '')
    const { meta, body } = parseFrontMatter(raw)
    if (!meta.title || !meta.date) continue
    const lang: 'zh' | 'en' = meta.lang === 'en' ? 'en' : 'zh'
    const baseSlug = meta.slug || slug.replace(/\.en$/, '')
    let thumb = meta.thumb || ''
    if (thumb && !thumb.startsWith('/') && !/^https?:\/\//.test(thumb)) thumb = '/assets/img/' + thumb
    out.push({
      url: `/blog/${slug}`,
      slug,
      baseSlug,
      lang,
      order: parseInt(meta.order || '999', 10),
      title: meta.title,
      excerpt: meta.excerpt || '',
      date: meta.date,
      date_display: formatDate(meta.date, lang),
      author: null,
      categories: toNamedSlug(meta.categories),
      tags: toNamedSlug(meta.tags),
      thumb: thumb || null,
      body_html: renderWithFigures(body),
    })
  }
  return out
}
