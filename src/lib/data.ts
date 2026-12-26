import siteData from '@/data/site.json'
import aboutData from '@/data/about.json'
import contactData from '@/data/contact.json'
import { loadMarkdownPosts } from '@/lib/markdown'
import { marked } from 'marked'
import type { Lang } from '@/lib/lang'

export const posts = loadMarkdownPosts().sort((a, b) => a.order - b.order || (b.date ?? '').localeCompare(a.date ?? ''))
export const SITE = siteData as { name: { zh: string; en: string }; tagline: { zh: string; en: string }; footer: { zh: string; en: string }; nav: Record<string, { zh: string; en: string }> }

const aboutRaw = aboutData as { about_md: string; about_md_en: string }
export const aboutText = (lang: Lang) => marked.parse(lang === 'en' ? aboutRaw.about_md_en : aboutRaw.about_md, { async: false }) as string
const contactRaw = contactData as { body_md: string; body_md_en: string; email: string; socials: { name: string; url: string }[] }
export const contactText = (lang: Lang) => marked.parse(lang === 'en' ? contactRaw.body_md_en : contactRaw.body_md, { async: false }) as string
export const contact = contactRaw

export function langPosts(lang: Lang) { return posts.filter((p) => p.lang === lang) }
export function findPostBySlug(slug: string, lang: Lang) {
  return posts.find((p) => p.lang === lang && (p.slug === slug || p.baseSlug === slug))
}
export function findPostByUrl(url: string) {
  return posts.find((p) => p.url === url)
}
export function siblingPosts(post: typeof posts[number], lang: Lang) {
  const list = langPosts(lang)
  const i = list.findIndex((p) => p.slug === post.slug)
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null }
}
