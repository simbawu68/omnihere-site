// Cloudflare Pages Function: admin-only read of the visit log.
// GET /api/stats with header x-admin-key → newest visits first.

export const onRequestGet = async (context: any): Promise<Response> => {
  const { request, env } = context
  const key = request.headers.get('x-admin-key') ?? ''
  if (!env.ADMIN_PASSWORD || key !== env.ADMIN_PASSWORD) {
    return new Response(JSON.stringify({ message: 'wrong password' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }
  if (!env.VISITS) {
    return new Response(JSON.stringify({ visits: [] }), { headers: { 'Content-Type': 'application/json' } })
  }
  const raw = await env.VISITS.get('visits')
  const visits = raw ? JSON.parse(raw) : []
  visits.reverse()
  return new Response(JSON.stringify({ visits: visits.slice(0, 500) }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}
