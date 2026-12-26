// Cloudflare Pages Function: fallback for uploaded images not yet in the current
// static deployment. Pages serves static assets first; this function only runs
// when a file is missing from the deployment and streams it from GitHub.

const REPO_API = 'https://api.github.com/repos/simbawu68/omnihere-site/contents/assets/uploads'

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

  const asset = await env.ASSETS.fetch(request)
  if (asset.status !== 404) return asset

  const url = new URL(request.url)
  const rel = url.pathname.replace(/^\/assets\/uploads\//, '')
  if (!rel || rel.includes('..')) return new Response('bad path', { status: 400 })

  const ghPath = rel.split('/').map(encodeURIComponent).join('/')
  const resp = await fetch(`${REPO_API}/${ghPath}`, {
    headers: {
      Authorization: `Bearer ${env.GH_TOKEN}`,
      Accept: 'application/vnd.github.raw',
      'User-Agent': 'omnihere-img-fallback',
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
