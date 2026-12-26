export interface NamedSlug {
  slug: string
  name: string
}

export interface Post {
  url: string
  slug: string
  baseSlug: string
  lang: 'zh' | 'en'
  order: number
  title: string
  excerpt: string
  date: string | null
  date_display: string | null
  author: string | null
  categories: NamedSlug[]
  tags: NamedSlug[]
  thumb: string | null
  body_html: string
}

export interface GalleryImage {
  src: string
  caption: string
  alt: string
}
