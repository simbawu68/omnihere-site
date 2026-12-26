// Keep generator source/data directories private on the public site.
// Runs before static assets: any request under these prefixes returns 404,
// everything else passes through to normal Pages assets/functions.
const BLOCKED = /^\/(\.build|_build|data|scripts)(\/|$)/

export const onRequest = async (context: any): Promise<Response> => {
  const path = new URL(context.request.url).pathname
  if (BLOCKED.test(path)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }
  return context.next()
}
