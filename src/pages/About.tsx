import HtmlContent from '@/components/HtmlContent'
import { aboutText } from '@/lib/data'
import { useLang } from '@/lib/lang'

export default function About() {
  const { lang } = useLang()
  return (
    <div className="mx-auto max-w-[860px]">
      <h1 className="border-b border-[#161513] py-[clamp(36px,6vw,70px)] pb-7 text-[clamp(36px,6vw,72px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
        {lang === 'en' ? 'About' : '关于'}
      </h1>
      <div className="mt-10"><HtmlContent html={aboutText(lang)} className="omni-body" /></div>
    </div>
  )
}
