import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { findPostBySlug, findPostByUrl, SITE } from '@/lib/data'
import { T, useLang, type Lang } from '@/lib/lang'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { lang, setLang } = useLang()
  const location = useLocation()
  const navigate = useNavigate()
  const switchLang = (next: Lang) => {
    setLang(next)
    const cur = findPostByUrl(location.pathname)
    const pair = cur && findPostBySlug(cur.baseSlug, next)
    if (pair && pair.url !== location.pathname) navigate(pair.url, { replace: true })
  }
  const nav = [
    { to: '/', label: T(SITE.nav.index, lang), end: true },
    { to: '/about', label: T(SITE.nav.about, lang) },
    { to: '/contact', label: T(SITE.nav.contact, lang) },
  ]
  return (
    <div className="min-h-screen bg-[#f2efe8] text-[#161513]">
      <header className="sticky top-0 z-50 flex items-center justify-between gap-5 border-b border-[#d9d4c8] bg-[#f2efe8]/95 px-[clamp(14px,3vw,44px)] py-3.5 backdrop-blur">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#161513] font-serif text-lg text-[#f2efe8]">咩</span>
          <span className="min-w-0">
            <strong className="block truncate text-[15px] font-bold tracking-wide">{T(SITE.name, lang)}</strong>
            <small className="block truncate text-[10.5px] text-[#7b766d]">{T(SITE.tagline, lang)}</small>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-6">
          <nav className="flex gap-6 text-[13px] font-medium">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}
                className={({ isActive }) => `border-b-[1.5px] pb-0.5 transition-colors ${isActive ? 'border-[#c6472c] text-[#161513]' : 'border-transparent text-[#7b766d] hover:text-[#161513]'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <button type="button" onClick={() => switchLang('zh')} className={lang === 'zh' ? 'border-b-[1.5px] border-[#161513] text-[#161513]' : 'text-[#7b766d]'}>中</button>
            <span className="text-[#d9d4c8]">/</span>
            <button type="button" onClick={() => switchLang('en')} className={lang === 'en' ? 'border-b-[1.5px] border-[#161513] text-[#161513]' : 'text-[#7b766d]'}>EN</button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1480px] flex-1 px-[clamp(14px,3vw,44px)] pb-28">{children}</main>
      <footer className="flex items-center justify-between gap-4 border-t border-[#d9d4c8] px-[clamp(14px,3vw,44px)] py-5 text-[11px] tracking-wide text-[#7b766d]">
        <span>{T(SITE.footer, lang)}</span>
        <Link to="/admin" className="border-b border-dashed border-[#d9d4c8] hover:text-[#c6472c] hover:border-[#c6472c]">{lang === 'en' ? 'Edit' : '编辑'}</Link>
        <span>omnihere.art</span>
      </footer>
    </div>
  )
}
