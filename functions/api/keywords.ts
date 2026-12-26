// Cloudflare Pages Function: admin-only Google Search Console keywords for omnihere.art.
// GET /api/keywords with header x-admin-key -> top search queries, last 28 days.
// Auth uses a service account JSON stored in the GSC_KEY secret; the service
// account must be added as a user of the omnihere.art Search Console property.

function b64url(data: ArrayBuffer | Uint8Array | string): string {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data instanceof Uint8Array ? data : new Uint8Array(data)
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function pemToBytes(pem: string): ArrayBuffer {
  const b64 = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return bytes.buffer
}

async function getAccessToken(sa: { client_email: string; private_key: string }): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const payload = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  )
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToBytes(sa.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(header + '.' + payload))
  const jwt = header + '.' + payload + '.' + b64url(sig)
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + jwt,
  })
  const data = (await res.json()) as { access_token?: string; error_description?: string }
  if (!data.access_token) throw new Error('Google auth failed: ' + (data.error_description ?? JSON.stringify(data)))
  return data.access_token
}

export const onRequestGet = async (context: any): Promise<Response> => {
  const { request, env } = context
  const json = (obj: unknown, status = 200) =>
    new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

  const key = request.headers.get('x-admin-key') ?? ''
  if (!env.ADMIN_PASSWORD || key !== env.ADMIN_PASSWORD) return json({ message: 'wrong password' }, 401)
  if (!env.GSC_KEY) return json({ configured: false })

  let sa: { client_email: string; private_key: string }
  try {
    sa = JSON.parse(env.GSC_KEY as string)
  } catch {
    return json({ configured: true, error: 'GSC_KEY is not valid JSON. Paste the full contents of the downloaded service account key file.' })
  }

  try {
    const token = await getAccessToken(sa)
    const sitesRes = await fetch('https://www.googleapis.com/webmasters/v3/sites', {
      headers: { Authorization: 'Bearer ' + token },
    })
    const sitesData = (await sitesRes.json()) as { siteEntry?: { siteUrl: string }[] }
    const sites = (sitesData.siteEntry ?? []).map((e) => e.siteUrl)
    // Strictly match omnihere.art only (never fall back to slw-simba or another property).
    const site =
      sites.find((s) => s === 'sc-domain:omnihere.art') ??
      sites.find((s) => s === 'https://omnihere.art/') ??
      sites.find((s) => s.includes('omnihere.art'))
    if (!site) {
      return json({
        configured: true,
        clientEmail: sa.client_email,
        error:
          'Key works, but this service account has not been granted access to the omnihere.art Search Console property yet. Add its email as a user on omnihere.art in Search Console → Settings → Users and permissions.',
      })
    }

    const end = new Date(Date.now() - 3 * 864e5)
    const start = new Date(end.getTime() - 27 * 864e5)
    const fmt = (d: Date) => d.toISOString().slice(0, 10)
    const qRes = await fetch(
      'https://www.googleapis.com/webmasters/v3/sites/' + encodeURIComponent(site) + '/searchAnalytics/query',
      {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ startDate: fmt(start), endDate: fmt(end), dimensions: ['query'], rowLimit: 50 }),
      },
    )
    const qData = (await qRes.json()) as {
      rows?: { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }[]
      error?: { message?: string }
    }
    if (!qRes.ok) throw new Error(qData.error?.message ?? 'Search Console query failed')

    return json({
      configured: true,
      clientEmail: sa.client_email,
      site,
      startDate: fmt(start),
      endDate: fmt(end),
      keywords: qData.rows ?? [],
    })
  } catch (e) {
    return json({ configured: true, clientEmail: sa.client_email, error: (e as Error).message })
  }
}
