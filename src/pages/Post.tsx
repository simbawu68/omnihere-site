import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import HtmlContent from '@/components/HtmlContent'
import { findPostBySlug, findPostByUrl, siblingPosts } from '@/lib/data'
import { useLang } from '@/lib/lang'

export default function PostPage() {
  const { slug = '' } = useParams()
  const { lang, setLang } = useLang()
  const post = findPostByUrl('/blog/' + slug) || findPostBySlug(slug, lang)

  // Opening a shared /blog/<slug>.en link switches the UI language to match the article.
  useEffect(() => { if (post && post.lang !== lang) setLang(post.lang) }, [post, lang, setLang])

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl py-32 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-widest">{lang === 'en' ? 'Not found' : '未找到'}</h1>
        <Link to="/" className="mt-8 inline-block text-sm underline">{lang === 'en' ? 'Back to index' : '返回索引'}</Link>
      </div>
    )
  }

  const { prev, next } = siblingPosts(post, post.lang)
  const other = findPostBySlug(post.baseSlug, post.lang === 'zh' ? 'en' : 'zh')

  return (
    <article className="omni-post mx-auto max-w-[960px]">
      <Link to="/" className="inline-flex items-center gap-2 py-6 text-[12px] font-semibold text-[#7b766d] hover:text-[#c6472c]">
        ← {post.lang === 'en' ? 'Index' : '返回索引'}
      </Link>
      <div className="post-meta mb-3.5 flex flex-wrap items-center gap-3.5 text-[11px] font-bold uppercase tracking-[0.12em]">
        <span className="text-[#c6472c]">{post.categories.map((c) => c.name).join(' / ')}</span>
        <span className="font-medium normal-case tracking-normal text-[#7b766d]">{post.date_display}</span>
        {other && (
          <Link to={other.url} onClick={() => setLang(other.lang)} className="ml-auto border-b border-[#d9d4c8] text-[#7b766d] hover:text-[#c6472c]">
            {other.lang === 'en' ? 'English version' : '中文版本'}
          </Link>
        )}
      </div>
      <h1 className="text-[clamp(30px,5vw,58px)] font-extrabold leading-[1.15] tracking-[-0.025em]">{post.title}</h1>
      {post.excerpt && <p className="mt-3.5 font-serif text-[15px] leading-[1.8] text-[#7b766d]">{post.excerpt}</p>}
      {post.thumb && (
        <div className="post-hero mb-[clamp(32px,5vw,60px)] mt-8">
          <img src={post.thumb} alt={post.title} className="w-full max-h-[70vh] object-cover bg-[#d9d4c8]" />
        </div>
      )}
      <div className="mx-auto max-w-[800px]">
        <HtmlContent html={post.body_html} className={'omni-body post-' + post.slug} />
      </div>
      <nav className="mt-[clamp(60px,8vw,110px)] grid grid-cols-1 gap-5 border-t border-[#d9d4c8] pt-6 sm:grid-cols-2">
        {prev ? (
          <Link to={prev.url} className="group">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7b766d]">← {post.lang === 'en' ? 'Previous' : '上一篇'}</div>
            <div className="text-[14px] font-semibold leading-snug group-hover:text-[#c6472c]">{prev.title}</div>
          </Link>
        ) : <span />}
        {next && (
          <Link to={next.url} className="group sm:text-right">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7b766d]">{post.lang === 'en' ? 'Next' : '下一篇'} →</div>
            <div className="text-[14px] font-semibold leading-snug group-hover:text-[#c6472c]">{next.title}</div>
          </Link>
        )}
      </nav>
    </article>
  )
}
