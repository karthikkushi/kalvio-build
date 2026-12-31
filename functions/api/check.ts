/**
 * GET /api/check?site=myshop.in : opens a shop's website and says what is wrong with it (rules: src/lib/sitecheck.ts).
 * Returns findings only, never the page itself, so it can't be used to browse through us.
 * ponytail: no rate limit beyond the same-site check and a 10-minute cache; add a Cloudflare rate rule if it gets abused.
 */
import { gradePage, isDown, isSocial, siteHost, siteUrls, type SiteReport } from '../../src/lib/sitecheck'

const UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
const MAX = 1_500_000

async function readSome(res: Response): Promise<string> {
  if (!res.body) return ''
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
  let html = ''
  while (html.length < MAX) {
    const { done, value } = await reader.read()
    if (done) return html
    html += value
  }
  await reader.cancel()
  return html
}

async function check(host: string): Promise<SiteReport> {
  if (isSocial(host)) return { host, status: 'social', issues: [] }
  for (const url of siteUrls(host)) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en-IN,en;q=0.9' }, signal: AbortSignal.timeout(9000) })
      if (isDown(res.status)) continue
      return gradePage(host, { code: res.status, url: res.url || url, html: await readSome(res) })
    } catch {
      /* not there, or too slow: try the next address */
    }
  }
  return { host, status: 'dead', issues: [] }
}

export const onRequestGet: PagesFunction = async ({ request }) => {
  const json = (body: unknown, status = 200, cache = 'no-store') => Response.json(body, { status, headers: { 'cache-control': cache, 'x-robots-tag': 'noindex' } })
  // Phones older than 2023 don't send sec-fetch-site: there, the page the request came from has to be ours.
  const from = request.headers.get('sec-fetch-site') ?? (request.headers.get('referer')?.startsWith(new URL(request.url).origin + '/') ? 'same-origin' : 'none')
  if (from !== 'same-origin') return json({ error: 'forbidden' }, 403)
  const host = siteHost((new URL(request.url).searchParams.get('site') ?? '').slice(0, 300))
  if (!host) return json({ error: 'bad_address' }, 400)
  return json(await check(host), 200, 'private, max-age=600')
}
