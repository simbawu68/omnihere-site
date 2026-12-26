// Temporary admin-only helper to grant the GSC_KEY service account access to
// https://omnihere.art/ via Site Verification API (FILE method), bypassing the
// Search Console UI bug that rejects service-account emails with "email not found".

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
      scope: 'https://www.googleapis.com/auth/siteverification https://www.googleapis.com/auth/webmasters',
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
  const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string }
  if (!data.access_token) throw new Error('Google token failed: ' + (data.error_description || data.error || JSON.stringify(data)))
  return data.access_token
}

const SITE_URL = 'https://omnihere.art/'
const SITE_BODY = { site: { type: 'SITE', identifier: SITE_URL } }

async function handle(context: any): Promise<Response> {
  const { request, env } = context
  const json = (obj: unknown, status = 200) =>
    new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

  const key = request.headers.get('x-admin-key') ?? ''
  if (!env.ADMIN_PASSWORD || key !== env.ADMIN_PASSWORD) return json({ ok: false, error: 'wrong password' }, 401)

  if (!env.GSC_KEY) return json({ ok: false, step: 'env', error: 'GSC_KEY secret is not saved in Cloudflare yet.' })
  let sa: { client_email: string; private_key: string }
  try {
    sa = JSON.parse(env.GSC_KEY as string)
  } catch {
    return json({ ok: false, step: 'env', error: 'GSC_KEY is not valid JSON.' })
  }

  let action = ''
  try {
    const body = (await request.json()) as { action?: string }
    action = body.action ?? ''
  } catch {
    // default below
  }
  if (!action) {
    const url = new URL(request.url)
    action = url.searchParams.get('action') ?? ''
  }

  try {
    const token = await getAccessToken(sa)
    const authH = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }

    if (action === 'token') {
      const res = await fetch('https://www.googleapis.com/siteVerification/v1/token', {
        method: 'POST',
        headers: authH,
        body: JSON.stringify({ ...SITE_BODY, verificationMethod: 'FILE' }),
      })
      const data = (await res.json()) as { token?: string; error?: { message?: string } }
      if (!res.ok || !data.token) {
        return json({ ok: false, step: 'token', clientEmail: sa.client_email, error: data.error?.message || 'getToken failed (' + res.status + ')' })
      }
      return json({
        ok: true,
        clientEmail: sa.client_email,
        fileName: data.token,
        content: 'google-site-verification: ' + data.token,
      })
    }

    if (action === 'verify') {
      const insRes = await fetch('https://www.googleapis.com/siteVerification/v1/webResource?verificationMethod=FILE', {
        method: 'POST',
        headers: authH,
        body: JSON.stringify(SITE_BODY),
      })
      const insText = await insRes.text()

      // Register the property in the service account's Search Console account.
      const addRes = await fetch('https://www.googleapis.com/webmasters/v3/sites/' + encodeURIComponent(SITE_URL), {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token },
      })
      const addText = await addRes.text()

      const sitesRes = await fetch('https://www.googleapis.com/webmasters/v3/sites', {
        headers: { Authorization: 'Bearer ' + token },
      })
      const sitesData = (await sitesRes.json()) as { siteEntry?: { siteUrl: string; permissionLevel: string }[] }
      const entries = sitesData.siteEntry ?? []
      const matched = entries.filter((e) => e.siteUrl.includes('omnihere.art'))

      // Test an actual Search Analytics query with readonly scope like keywords.ts.
      const end = new Date(Date.now() - 3 * 864e5)
      const start = new Date(end.getTime() - 27 * 864e5)
      const fmt = (d: Date) => d.toISOString().slice(0, 10)
      const qRes = await fetch('https://www.googleapis.com/webmasters/v3/sites/' + encodeURIComponent(SITE_URL) + '/searchAnalytics/query', {
        method: 'POST',
        headers: authH,
        body: JSON.stringify({ startDate: fmt(start), endDate: fmt(end), dimensions: ['query'], rowLimit: 5 }),
      })
      const qData = (await qRes.json()) as { rows?: unknown[]; error?: { message?: string } }

      return json({
        ok: insRes.ok && qRes.ok && matched.length > 0,
        clientEmail: sa.client_email,
        insertStatus: insRes.status,
        insertOk: insRes.ok,
        insertBody: insText.slice(0, 500),
        addSiteStatus: addRes.status,
        addSiteBody: addText.slice(0, 300),
        sitesStatus: sitesRes.status,
        matchedSites: matched,
        queryStatus: qRes.status,
        queryRowCount: (qData.rows ?? []).length,
        queryError: qData.error?.message ?? null,
      })
    }

    return json({ ok: false, error: 'action must be token or verify' })
  } catch (e) {
    return json({ ok: false, clientEmail: sa.client_email, error: (e as Error).message })
  }
}

export const onRequestGet = handle
export const onRequestPost = handle
