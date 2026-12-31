/**
 * The free website check (/check): pure rules shared by the page and the edge function (functions/api/check.ts).
 * Same tests as Lead Finder's checker (leadfinder/verify.py), so a shop hears the same thing from both.
 * When we aren't sure, we say so: telling an owner their working website is down would lose them for good.
 */
export type SiteStatus = 'dead' | 'parked' | 'social' | 'blocked' | 'ok'
export type SiteIssue = 'not_secure' | 'no_mobile' | 'old_year' | 'coming_soon' | 'little_content' | 'free_address' | 'no_contact_tap' | 'no_title'

export interface SiteReport {
  host: string
  status: SiteStatus
  issues: SiteIssue[]
  /** The © year found, when it is old. */
  year?: number
}

const SOCIAL = /(^|\.)(instagram\.com|facebook\.com|fb\.com|wa\.me|whatsapp\.com|youtube\.com|linktr\.ee|justdial\.com|indiamart\.com|sulekha\.com|practo\.com|google\.com|g\.page|goo\.gl)$/
const FREE = /(^|\.)(wixsite\.com|blogspot\.com|weebly\.com|wordpress\.com|godaddysites\.com|business\.site|webnode\.\w+|sites\.google\.com|web\.app|netlify\.app|vercel\.app|pages\.dev|github\.io)$/
const PARKED = /domain (is|may be) for sale|buy this domain|domain parking|sedoparking|hugedomains\.com|afternic|(domain|website) (is |has )?expired|account suspended|website is suspended|renew your domain|parked domain/i
const COMING_SOON = /under construction|coming soon|launching soon|under maintenance/i

/** "www.MyShop.in/about" -> "www.myshop.in". Null when it isn't a public web address. */
export function siteHost(input: string): string | null {
  const s = input.trim()
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) ? s : `https://${s}`)
    if (!/^https?:$/.test(u.protocol) || u.port || u.username) return null
    // Needs a real ending (.in, .com): this also keeps out IP addresses and names like "localhost".
    return /^([a-z0-9-]+\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(u.hostname) && !/\.(local|internal|localhost|test)$/.test(u.hostname) ? u.hostname : null
  } catch {
    return null
  }
}

export const isSocial = (host: string) => SOCIAL.test(host) && !FREE.test(host)

/** The addresses to try, most likely first. */
export function siteUrls(host: string): string[] {
  const urls = [`https://${host}/`, `http://${host}/`]
  if (host.split('.').length === 2) urls.push(`https://www.${host}/`)
  return urls
}

/** 5xx codes 520-530 are Cloudflare saying the website's own server or address isn't there. */
export const isDown = (code: number) => code === 404 || code === 410 || (code >= 500 && code !== 503)

export function gradePage(host: string, page: { code: number; url: string; html: string }, thisYear = new Date().getFullYear()): SiteReport {
  if (isDown(page.code)) return { host, status: 'dead', issues: [] }
  if (page.code >= 400) return { host, status: 'blocked', issues: [] }
  const final = new URL(page.url)
  if (isSocial(final.hostname)) return { host, status: 'social', issues: [] }

  const html = page.html
  if (html.length < 60_000 && PARKED.test(html)) return { host, status: 'parked', issues: [] }
  const text = html.replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  // A page drawn by JavaScript looks empty to us: then we can't judge its words or buttons.
  const drawnByScript = words < 80 && (html.match(/<script/gi)?.length ?? 0) > 0

  const issues: SiteIssue[] = []
  if (final.protocol === 'http:') issues.push('not_secure')
  if (!/<meta[^>]+name=["']?viewport/i.test(html)) issues.push('no_mobile')
  const years = [...html.matchAll(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?((?:19|20)\d{2})/gi)].map((m) => Number(m[1]))
  const year = years.length ? Math.max(...years) : undefined
  const old = year !== undefined && year <= thisYear - 3
  if (old) issues.push('old_year')
  if (words < 400 && COMING_SOON.test(text)) issues.push('coming_soon')
  else if (words < 80 && !drawnByScript) issues.push('little_content')
  if (FREE.test(final.hostname)) issues.push('free_address')
  if (!drawnByScript && !/href=["']?(tel:|whatsapp:|https?:\/\/(wa\.me|(api|web)\.whatsapp))/i.test(html)) issues.push('no_contact_tap')
  if (!/<title[^>]*>\s*[^<\s]/i.test(html)) issues.push('no_title')
  return { host, status: 'ok', issues, ...(old ? { year } : {}) }
}
