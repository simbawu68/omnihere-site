// Cloudflare Pages Function: fallback for not-yet-deployed images.
// Pages serves static assets first; this function only runs when the file
// is missing from the current deployment — i.e. images that were just
// uploaded through /admin and haven't been rebuilt yet. It streams the
// file from the GitHub repo so the admin editor (and the site) can display
// it immediately.

const REPO_API = 'https://api.github.com/repos/simbawu68/omnihere-site/contents/assets/img'

const MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
}

export const onRequest = async (context: any): Promise<Response> => {
  const { request, env } = context
  if (request.method !== 'GET') return new Response('method not allowed', { status: 405 })

  // static asset already deployed → serve it directly (works even if
  // GH_TOKEN is broken); only missing files fall through to GitHub
  const asset = await env.ASSETS.fetch(request)
  if (asset.status !== 404) return asset

  const url = new URL(request.url)
  const rel = url.pathname.replace(/^\/assets\/img\//, '')
  if (!rel || rel.includes('..')) return new Response('bad path', { status: 400 })

  const ghPath = rel.split('/').map(encodeURIComponent).join('/')
  const resp = await fetch(`${REPO_API}/${ghPath}`, {
    headers: {
      Authorization: `Bearer ${env.GH_TOKEN}`,
      Accept: 'application/vnd.github.raw',
      'User-Agent': 'slw-img-fallback',
    },
  })
  if (!resp.ok) return new Response('not found', { status: 404 })

  const ext = rel.split('.').pop()?.toLowerCase() ?? ''
  return new Response(await resp.arrayBuffer(), {
    headers: {
      'Content-Type': MIME[ext] ?? 'application/octet-stream',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
