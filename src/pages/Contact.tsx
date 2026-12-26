import HtmlContent from '@/components/HtmlContent'
import { contactText } from '@/lib/data'
import { useLang } from '@/lib/lang'

export default function Contact() {
  const { lang } = useLang()
  return (
    <div className="mx-auto max-w-[860px]">
      <h1 className="border-b border-[#161513] py-[clamp(36px,6vw,70px)] pb-7 text-[clamp(36px,6vw,72px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
        {lang === 'en' ? 'Contact' : '联系'}
      </h1>
      <div className="mt-10"><HtmlContent html={contactText(lang)} className="omni-body" /></div>
    </div>
  )
}
