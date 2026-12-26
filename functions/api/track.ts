// Cloudflare Pages Function: privacy-light visit log.
// Every page view on the site POSTs here; the visit (time, page, referrer,
// location from Cloudflare's edge, device) is appended to the VISITS KV
// namespace. Read back (admin-only) via /api/stats.

const KEY = 'visits'
const MAX_ENTRIES = 1000

interface Visit {
  t: string // ISO timestamp
  p: string // path
  r: string // external referrer ('' = direct / internal)
  ip: string
  country: string
  city: string
  device: string
  browser: string
  os: string
}

function parseUA(ua: string): { device: string; browser: string; os: string } {
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop'
  let browser = 'other'
  if (/Edg\//.test(ua)) browser = 'Edge'
  else if (/OPR\//.test(ua)) browser = 'Opera'
  else if (/Chrome\//.test(ua)) browser = 'Chrome'
  else if (/Firefox\//.test(ua)) browser = 'Firefox'
  else if (/Safari\//.test(ua)) browser = 'Safari'
  let os = 'other'
  if (/Windows/.test(ua)) os = 'Windows'
  else if (/Android/.test(ua)) os = 'Android'
  else if (/iPhone|iPad/.test(ua)) os = 'iOS'
  else if (/Mac OS X/.test(ua)) os = 'macOS'
  else if (/Linux/.test(ua)) os = 'Linux'
  return { device, browser, os }
}

export const onRequestPost = async (context: any): Promise<Response> => {
  const { request, env } = context
  if (!env.VISITS) return new Response(null, { status: 204 })

  let body: { p?: string; r?: string } = {}
  try {
    body = await request.json()
  } catch {
    return new Response(null, { status: 400 })
  }
  const page = typeof body.p === 'string' ? body.p.slice(0, 200) : '/'
  if (page.startsWith('/api') || page.startsWith('/admin')) return new Response(null, { status: 204 })

  // only keep referrers from other sites (search engines, social, …)
  let referrer = ''
  try {
    if (typeof body.r === 'string' && body.r) {
      const u = new URL(body.r)
      if (u.host !== new URL(request.url).host) referrer = u.host + u.pathname
    }
  } catch {
    // ignore malformed referrer
  }

  const cf = (request as any).cf ?? {}
  const ua = request.headers.get('user-agent') ?? ''
  const visit: Visit = {
    t: new Date().toISOString(),
    p: page,
    r: referrer.slice(0, 200),
    ip: request.headers.get('cf-connecting-ip') ?? '',
    country: (cf.country as string) ?? '',
    city: (cf.city as string) ?? '',
    ...parseUA(ua),
  }

  try {
    const raw = await env.VISITS.get(KEY)
    const visits: Visit[] = raw ? JSON.parse(raw) : []
    visits.push(visit)
    if (visits.length > MAX_ENTRIES) visits.splice(0, visits.length - MAX_ENTRIES)
    await env.VISITS.put(KEY, JSON.stringify(visits))
  } catch {
    // never break the page over analytics
  }
  return new Response(null, { status: 204 })
}

export const onRequestGet = async (): Promise<Response> => new Response(null, { status: 405 })
