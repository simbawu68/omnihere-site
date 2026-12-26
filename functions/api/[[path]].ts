// Cloudflare Pages Function: same-origin proxy for GitHub Contents API.
// Browser calls /api/<github-path> with header x-admin-key; this function
// checks the password and forwards the request with the GitHub token attached.
// GH_TOKEN and ADMIN_PASSWORD are set as secrets on the Pages project.

const REPO_API = 'https://api.github.com/repos/simbawu68/omnihere-site'

export const onRequest = async (context: any): Promise<Response> => {
  const { request, env } = context

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }

  const key = request.headers.get('x-admin-key') ?? ''
  if (!env.ADMIN_PASSWORD || key !== env.ADMIN_PASSWORD) {
    return new Response(JSON.stringify({ message: 'wrong password' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const url = new URL(request.url)
  const path = url.pathname.replace(/^\/api\/?/, '')
  // ?raw=1 asks GitHub for the raw file bytes (works for images over 1 MB,
  // where the JSON contents API omits the base64 content)
  const wantsRaw = url.searchParams.get('raw') === '1'
  url.searchParams.delete('raw')
  const target = (path ? `${REPO_API}/${path}` : REPO_API) + url.search

  const headers: Record<string, string> = {
    Authorization: `Bearer ${env.GH_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'omnihere-admin-proxy',
  }

  const init: RequestInit = { method: request.method, headers }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    headers['Content-Type'] = 'application/json'
    init.body = await request.text()
  }

  const resp = await fetch(target, init)

  // Raw text mode: GitHub's vnd.github.raw media type can still return base64 strings.
  // Decode the standard JSON `content` field server-side so callers always get real UTF-8 bytes.
  if (wantsRaw && request.method === 'GET') {
    if (!resp.ok) {
      const errBody = await resp.arrayBuffer()
      return new Response(errBody, { status: resp.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
    }
    const data = (await resp.json()) as { content?: string; encoding?: string; download_url?: string | null; message?: string }
    let outBytes: Uint8Array | null = null
    if (typeof data.content === 'string' && data.content.length > 0) {
      const bin = atob(data.content.replace(/\s+/g, ''))
      const arr = new Uint8Array(bin.length)
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
      outBytes = arr
    } else if (data.download_url) {
      const rawResp = await fetch(data.download_url)
      outBytes = new Uint8Array(await rawResp.arrayBuffer())
    }
    if (outBytes) {
      let ct = 'application/octet-stream'
      if (/\.html?$/i.test(path)) ct = 'text/html; charset=utf-8'
      else if (/\.json$/i.test(path)) ct = 'application/json; charset=utf-8'
      else if (/\.svg$/i.test(path)) ct = 'image/svg+xml'
      else if (/\.(jpg|jpeg)$/i.test(path)) ct = 'image/jpeg'
      else if (/\.png$/i.test(path)) ct = 'image/png'
      return new Response(outBytes, { status: 200, headers: { 'Content-Type': ct, 'Cache-Control': 'no-store' } })
    }
    return new Response(JSON.stringify({ message: data.message || 'File content not available in Contents API response' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    })
  }

  const body = await resp.arrayBuffer()
  return new Response(body, {
    status: resp.status,
    headers: { 'Content-Type': resp.headers.get('Content-Type') ?? 'application/json' },
  })
}
