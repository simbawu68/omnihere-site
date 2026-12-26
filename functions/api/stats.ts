// Cloudflare Pages Function: admin-only read of the omnihere.art visit log.
// GET /api/stats with header x-admin-key -> newest visits first.

export const onRequestGet = async (context: any): Promise<Response> => {
  const { request, env } = context
  const json = (obj: unknown, status = 200) =>
    new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

  const key = request.headers.get('x-admin-key') ?? ''
  if (!env.ADMIN_PASSWORD || key !== env.ADMIN_PASSWORD) return json({ message: 'wrong password' }, 401)
  if (!env.VISITS) return json({ kvBound: false, totalStored: 0, visits: [] })

  const raw = await env.VISITS.get('visits:omnihere')
  const visits = raw ? JSON.parse(raw) : []
  const totalStored = visits.length
  visits.reverse()
  return json({ kvBound: true, totalStored, visits: visits.slice(0, 1000) })
}
