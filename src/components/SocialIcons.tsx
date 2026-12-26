// Social link icons. Links are editable via /admin (stored in src/data/contact.json);
// names matching ICON_PATHS get a brand icon, anything else renders as a text link.
import { contact } from '@/lib/data'

export const ICON_PATHS: Record<string, string> = {
  LinkedIn:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z',
  Facebook:
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  Instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 6.78 2.618 6.98 6.98 1.281.058 1.689.072 4.948.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  Vimeo:
    'M24 5.572c-.107 2.305-1.71 5.46-4.82 9.467-3.213 4.177-5.93 6.266-8.147 6.266-1.375 0-2.538-1.27-3.49-3.813L5.906 11.06C5.234 8.7 4.562 7.522 3.89 7.522c-.164 0-.738.344-1.72 1.033L1.13 7.228c1.078-.95 2.14-1.9 3.187-2.85 1.44-1.243 2.517-1.898 3.234-1.966 1.697-.164 2.743.998 3.133 3.485.424 2.685.718 4.354.883 5.008.49 2.23 1.03 3.345 1.617 3.345.457 0 1.143-.722 2.057-2.167.914-1.445 1.404-2.544 1.47-3.298.13-1.248-.36-1.872-1.47-1.872-.522 0-1.06.12-1.614.358 1.07-3.514 3.118-5.22 6.14-5.124 2.237.068 3.29 1.517 3.163 4.347l-.03-.002z',
  ResearchGate:
    'M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.545 16.545c-.236.277-.51.406-.818.406-.407 0-.732-.2-.975-.598l-2.13-3.592h-1.91v3.34c0 .375-.129.564-.39.564-.26 0-.388-.19-.388-.563V7.578c0-.145.042-.258.127-.34.085-.082.215-.124.39-.124h2.496c.778 0 1.414.162 1.91.485.495.323.742.818.742 1.484 0 .586-.182 1.072-.545 1.456-.364.385-.897.67-1.6.858l2.364 3.837c.126.218.19.38.19.49 0 .108-.062.236-.183.383l.7-.962zm-4.725-4.98h1.728c.537 0 .966-.113 1.288-.34.321-.226.482-.584.482-1.07 0-.486-.16-.835-.482-1.045-.322-.21-.75-.316-1.288-.316h-1.728v2.77z',
}

export interface SocialLink {
  name: string
  url: string
}

// Silhouette bitmaps rendered via CSS mask so they inherit currentColor
// exactly like the inline SVG icons (dark on light pages, light in footer).
const ICON_MASKS: Record<string, string> = {
  Instagram: '/assets/icons/instagram.png',
  ResearchGate: '/assets/icons/researchgate.png',
}

export default function SocialIcons({
  links,
  className = '',
  iconClass = 'h-5 w-5',
}: {
  links?: SocialLink[]
  className?: string
  iconClass?: string
}) {
  const items = links ?? contact.socials
  return (
    <div className={`flex items-center justify-center gap-5 ${className}`}>
      {items.map((l) => {
        const path = ICON_PATHS[l.name]
        const mask = ICON_MASKS[l.name]
        return (
          <a
            key={l.name + l.url}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={l.name}
            title={l.name}
            className="opacity-80 transition-opacity hover:opacity-100"
          >
            {mask ? (
              <span
                className={`block ${iconClass} bg-current`}
                style={{
                  WebkitMaskImage: `url(${mask})`,
                  maskImage: `url(${mask})`,
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              />
            ) : path ? (
              <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass}>
                <path d={path} />
              </svg>
            ) : (
              <span className="text-sm underline">{l.name}</span>
            )}
          </a>
        )
      })}
    </div>
  )
}
