import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * Renders archived Squarespace block HTML (trusted — scraped from the owner's own site),
 * and enhances it without any Squarespace JS:
 *  - slideshow galleries become horizontally swipeable carousels with ‹ › buttons
 *  - every image opens in a lightbox with prev/next navigation
 */
export default function HtmlContent({ html, className = '' }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)

  const images = useMemo(() => {
    const out: string[] = []
    const re = /<img[^>]*?(?:data-src|src)="(\/assets\/img\/[^"]+)"/g
    let m: RegExpExecArray | null
    while ((m = re.exec(html))) {
      if (!out.includes(m[1])) out.push(m[1])
    }
    return out
  }, [html])

  useEffect(() => {
    const root = ref.current
    if (!root) return

    // Squarespace lazy-loads video embeds: the <iframe> sits HTML-encoded in a
    // data-html attribute and its JS would inject it. Do that ourselves.
    root.querySelectorAll('.sqs-video-wrapper[data-html]').forEach((w) => {
      if (w.querySelector('iframe')) return
      const embed = w.getAttribute('data-html')
      if (embed) w.innerHTML = embed
    })

    // turn slideshow galleries into scrollable carousels with arrows + thumbnail strip
    root.querySelectorAll('.sqs-gallery-block-slideshow').forEach((gal) => {
      const track = gal.querySelector('.sqs-gallery') as HTMLElement | null
      if (!track || gal.querySelector('.gal-btn')) return
      const prev = document.createElement('button')
      prev.className = 'gal-btn gal-prev'
      prev.textContent = '‹'
      prev.setAttribute('aria-label', 'Previous')
      const next = document.createElement('button')
      next.className = 'gal-btn gal-next'
      next.textContent = '›'
      next.setAttribute('aria-label', 'Next')
      prev.onclick = (e) => {
        e.stopPropagation()
        // wrap around: at the first slide, jump to the end
        if (track.scrollLeft <= 5) {
          track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' })
        } else {
          track.scrollBy({ left: -track.clientWidth * 0.9, behavior: 'smooth' })
        }
      }
      next.onclick = (e) => {
        e.stopPropagation()
        // wrap around: at the last slide, jump back to the start
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
          track.scrollTo({ left: 0, behavior: 'smooth' })
        } else {
          track.scrollBy({ left: track.clientWidth * 0.9, behavior: 'smooth' })
        }
      }
      gal.append(prev, next)

      // thumbnail strip: click scrolls the carousel to the matching slide
      const block = gal.closest('.sqs-block-content') ?? gal.parentElement
      const thumbs = [...(block?.querySelectorAll('.sqs-gallery-thumbnails img') ?? [])] as HTMLImageElement[]
      const slides = [...track.querySelectorAll('.slide')] as HTMLElement[]
      thumbs.forEach((thumb, i) => {
        thumb.addEventListener('click', (e) => {
          e.stopPropagation()
          const slide = slides[i]
          if (!slide) return
          track.scrollTo({
            left: slide.offsetLeft - track.clientWidth / 2 + slide.clientWidth / 2,
            behavior: 'smooth',
          })
        })
      })

      // highlight the thumbnail closest to the current slide
      if (thumbs.length) {
        const markActive = () => {
          const center = track.scrollLeft + track.clientWidth / 2
          let best = 0
          let bestDist = Infinity
          slides.forEach((slide, i) => {
            const mid = slide.offsetLeft + slide.clientWidth / 2
            const d = Math.abs(mid - center)
            if (d < bestDist) {
              bestDist = d
              best = i
            }
          })
          thumbs.forEach((t, i) => t.classList.toggle('thumb-active', i === best))
        }
        markActive()
        track.addEventListener('scroll', markActive, { passive: true })
      }
    })

    // lightbox on image click (covers plain imgs and image-slide-anchor links)
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const img = target.closest('img')
      if (!img || !root.contains(img)) return
      if (img.closest('.sqs-gallery-thumbnails')) return
      const src = img.getAttribute('src') || img.getAttribute('data-src')
      if (!src || !src.startsWith('/assets/img/')) return
      e.preventDefault()
      e.stopPropagation()
      const idx = images.indexOf(src)
      setOpen(idx >= 0 ? idx : 0)
    }
    root.addEventListener('click', onClick, true)
    return () => root.removeEventListener('click', onClick, true)
  }, [html, images])

  // keyboard navigation for the lightbox
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % images.length))
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + images.length) % images.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, images.length])

  return (
    <>
      <div ref={ref} className={`sqs-content ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
      {open !== null && images[open] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute left-2 top-1/2 -translate-y-1/2 px-3 text-4xl text-white/70 hover:text-white md:left-4 md:px-4"
            onClick={(e) => {
              e.stopPropagation()
              setOpen((open - 1 + images.length) % images.length)
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <img
            src={images[open]}
            alt=""
            className="max-h-[88vh] w-auto max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 text-4xl text-white/70 hover:text-white md:right-4 md:px-4"
            onClick={(e) => {
              e.stopPropagation()
              setOpen((open + 1) % images.length)
            }}
            aria-label="Next"
          >
            ›
          </button>
          <button
            className="absolute right-4 top-4 text-2xl text-white/70 hover:text-white"
            onClick={() => setOpen(null)}
            aria-label="Close"
          >
            ×
          </button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/60">
            {open + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  )
}
