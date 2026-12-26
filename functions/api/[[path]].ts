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
    Accept: wantsRaw ? 'application/vnd.github.raw' : 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'slw-admin-proxy',
  }

  const init: RequestInit = { method: request.method, headers }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    headers['Content-Type'] = 'application/json'
    init.body = await request.text()
  }

  const resp = await fetch(target, init)
  const body = await resp.arrayBuffer()
  return new Response(body, {
    status: resp.status,
    headers: { 'Content-Type': resp.headers.get('Content-Type') ?? 'application/json' },
  })
}
