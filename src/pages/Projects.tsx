import { Link } from 'react-router'
import { SITE, langPosts } from '@/lib/data'
import { T, useLang } from '@/lib/lang'

export default function Projects() {
  const { lang } = useLang()
  const list = langPosts(lang)
  const label = lang === 'en' ? 'Index' : '索引'
  const hint = lang === 'en' ? `${list.length} entries · click an image to open` : `${list.length} 篇 · 点击图片进入`

  return (
    <div>
      <section className="py-[clamp(36px,6vw,80px)] pb-[clamp(28px,4vw,52px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-[clamp(40px,7.6vw,104px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              {T(SITE.name, lang)}
            </h1>
            <div className="mt-2 text-[clamp(20px,3vw,38px)] font-semibold tracking-[-0.02em] text-[#7b766d]">
              {lang === 'zh' ? SITE.name.en : SITE.name.zh}
            </div>
          </div>
          <div className="max-w-[340px] pb-1.5 text-[13px] leading-[1.8] text-[#7b766d]">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#c6472c]">
              {label} / {list.length}
            </span>
            {T(SITE.tagline, lang)}
          </div>
        </div>
      </section>

      <div className="flex items-baseline justify-between gap-4 border-t border-[#161513] py-3.5 pb-4.5 text-[11px] font-bold uppercase tracking-[0.18em]">
        <span>{label} &nbsp;·&nbsp; {String(list.length).padStart(2, '0')}</span>
        <span className="font-normal normal-case tracking-normal text-[#7b766d]">{hint}</span>
      </div>

      <div className="omni-grid">
        {list.map((p, i) => (
          <Link key={p.slug} to={p.url} className="group block min-w-0">
            <div className="tile-media relative aspect-square overflow-hidden bg-[#e4dfd4]">
              {p.thumb ? (
                <img src={p.thumb} alt={p.title} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.055]" />
              ) : (
                <div className="tile-placeholder">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </div>
              )}
              <span className="absolute left-2.5 top-2.5 z-[2] bg-[#f2efe8]/90 px-2 py-0.5 text-[10px] font-bold tracking-[0.1em]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="absolute right-2.5 top-2.5 z-[2] bg-[#161513]/80 px-2 py-0.5 text-[10px] text-white">
                {p.categories[0]?.name || ''}
              </span>
              <span className="absolute inset-0 z-[1] flex items-end justify-between gap-2 bg-gradient-to-t from-[#161513]/65 to-transparent p-3.5 text-[12px] font-semibold leading-snug text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span>{p.title}</span><span className="shrink-0 text-lg leading-none">↗</span>
              </span>
            </div>
            <div className="pt-2.5">
              <div className="text-[clamp(13px,1.2vw,15px)] font-semibold leading-snug">{p.title}</div>
              <div className="mt-1 text-[11px] tracking-wide text-[#7b766d]">{p.date_display} · {p.categories[0]?.name || ''}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
