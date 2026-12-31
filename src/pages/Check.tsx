import { ArrowRight, Check as Tick, Loader2, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { RequestForm } from '../components/RequestForm'
import { SITE } from '../config/site'
import { LandingFooter } from '../landing/LandingFooter'
import { LandingHeader } from '../landing/LandingHeader'
import { useTypedEarly } from '../lib/typedEarly'
import { siteHost, type SiteIssue, type SiteReport, type SiteStatus } from '../lib/sitecheck'
import { themeToCss } from '../themes'
import { kalvio } from '../themes/kalvio'

export const CHECK_TITLE = 'Is your shop’s website working? Free check | Kalvio Build'
export const CHECK_DESCRIPTION = 'Type your website address and see in a few seconds if it opens, if it works on phones, and what customers see. Free, no sign-up.'

const RESULT: Record<Exclude<SiteStatus, 'ok'>, { title: string; text: string }> = {
  dead: {
    title: 'It didn’t open for us.',
    text: 'We tried a few times and got an error or no page at all. If it doesn’t open on your phone either, customers who tap it on Google see an error and try the next shop.',
  },
  parked: {
    title: 'Your website is gone.',
    text: 'The address opens a “for sale” or “expired” page, not your shop. This usually means the domain or hosting wasn’t renewed.',
  },
  social: {
    title: 'This isn’t your own website.',
    text: 'The address opens a page on another company’s site. Customers there also see your competitors, and you can’t change how it looks.',
  },
  blocked: {
    title: 'We couldn’t check this one.',
    text: 'The website is there, but it blocks automatic checks like ours. Open it on your phone and look for the points below.',
  },
}

const ISSUE: Record<SiteIssue, { title: string; text: string }> = {
  not_secure: { title: 'The secure address didn’t open', text: 'Only the http address opened for us, not https. Browsers then show “Not secure”, and many people leave.' },
  no_mobile: { title: 'Not made for phones', text: 'The words come out tiny, and customers have to pinch and zoom.' },
  old_year: { title: 'It looks old', text: 'The bottom of the page says {year}. Customers may think the shop has closed.' },
  coming_soon: { title: 'It says “coming soon”', text: 'Customers who come now see nothing about your shop.' },
  little_content: { title: 'Almost nothing on the page', text: 'Customers can’t see your services, prices or timings.' },
  free_address: { title: 'A free web address', text: 'Your own address, like myshop.in, is easier to trust and to remember.' },
  no_contact_tap: { title: 'No Call or WhatsApp button', text: 'We found no button to tap. Customers have to copy your number by hand.' },
  no_title: { title: 'No page title', text: 'Google shows the title in search results. Yours is empty.' },
}

const LOOK_FOR = ['Does it open in a few seconds?', 'Can you read it without zooming?', 'Is there a button to call or WhatsApp you?', 'Are the timings and prices right?']

/** What goes in the lead's notes, so the caller knows what to say first. */
function summary(r: SiteReport): string {
  const what = r.status === 'ok' ? r.issues.map((i) => ISSUE[i].title).join(', ') || 'nothing wrong found' : RESULT[r.status].title
  return `Checked their website ${r.host}: ${what}`
}

function Result({ report }: { report: SiteReport }) {
  const { status, issues, host, year } = report
  const bad = status === 'dead' || status === 'parked' || status === 'social'
  const title = status !== 'ok' ? RESULT[status].title : issues.length === 0 ? 'Good news: we found nothing wrong.' : `It opens, but we found ${issues.length} ${issues.length === 1 ? 'problem' : 'problems'}.`
  const text =
    status !== 'ok'
      ? RESULT[status].text
      : issues.length === 0
        ? 'It opens, it’s secure and it’s made for phones. Check for yourself that the timings and prices are still right.'
        : 'This is what a customer runs into on a phone.'
  return (
    <div className="card p-5 sm:p-8">
      <p className="flex items-center gap-2.5 font-semibold break-all text-muted">
        <span className={`grid size-7 shrink-0 place-items-center rounded-full text-white ${bad ? 'bg-[#b3261e]' : issues.length ? 'bg-[#9a5b00]' : status === 'ok' ? 'bg-wa' : 'bg-muted'}`}>
          {bad || issues.length || status === 'blocked' ? <X size={16} strokeWidth={3} aria-hidden="true" /> : <Tick size={16} strokeWidth={3} aria-hidden="true" />}
        </span>
        {host}
      </p>
      <h2 className="h2 mt-3">{title}</h2>
      <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>
      {issues.length > 0 && (
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-10">
          {issues.map((i) => (
            <li key={i} className="border-t border-line py-3.5">
              <h3 className="font-semibold">{ISSUE[i].title}</h3>
              <p className="mt-0.5 leading-relaxed text-muted">{ISSUE[i].text.replace('{year}', `© ${year}`)}</p>
            </li>
          ))}
        </ul>
      )}
      {status === 'blocked' && (
        <ul className="mt-4 list-disc space-y-1 pl-5">
          {LOOK_FOR.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Free check for owners who already have a website. Also opens ready-made from a link: /check?site=myshop.in */
export default function Check() {
  const [site, setSite] = useState('')
  const [state, setState] = useState<'idle' | 'checking' | 'bad' | 'error' | SiteReport>('idle')
  const report = typeof state === 'object' ? state : null

  const form = useRef<HTMLFormElement>(null)
  useTypedEarly(form, (value) => setSite((v) => v || value('site')))

  // On phones the answer is below the form: bring it into view.
  const answer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (report) answer.current?.scrollIntoView({ block: 'start' })
  }, [report])

  async function run(address: string) {
    const host = siteHost(address)
    if (!host) return setState('bad')
    setState('checking')
    try {
      const res = await fetch(`/api/check?site=${encodeURIComponent(host)}`)
      setState(res.ok ? ((await res.json()) as SiteReport) : 'error')
    } catch {
      setState('error')
    }
  }

  useEffect(() => {
    document.title = CHECK_TITLE
    const fromLink = new URLSearchParams(window.location.search).get('site')
    if (!fromLink) return
    const t = window.setTimeout(() => {
      setSite(fromLink)
      void run(fromLink)
    })
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div data-theme="kalvio" className="min-h-svh bg-bg font-body text-ink">
      <style href="theme-kalvio" precedence="theme">
        {themeToCss(kalvio)}
      </style>
      <LandingHeader base="/" />
      <main>
        <section className="bg-highlight">
          <div className="wrap max-w-[880px] py-10 lg:py-16">
            <h1 className="font-display text-[2.35rem] leading-[1.05] text-balance sm:text-6xl">Is your shop’s website working?</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed sm:text-xl">Many shops don’t know theirs stopped opening. Type the address and see what your customers see. Free.</p>
            <form
              ref={form}
              onSubmit={(e: FormEvent) => {
                e.preventDefault()
                void run(site)
              }}
              className="card mt-6 grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6"
              noValidate
            >
              <div>
                <label htmlFor="site" className="mb-1.5 block text-sm font-semibold">
                  Your website address
                </label>
                <input
                  id="site"
                  name="site"
                  className="field text-lg"
                  inputMode="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  autoComplete="url"
                  maxLength={200}
                  placeholder="e.g. myshop.in"
                  value={site}
                  onChange={(e) => setSite(e.target.value)}
                  aria-invalid={state === 'bad'}
                  aria-describedby={state === 'bad' ? 'site-err' : undefined}
                />
              </div>
              <button type="submit" disabled={state === 'checking'} className="btn btn-primary min-h-13 px-6 text-lg disabled:opacity-80">
                {state === 'checking' ? (
                  <>
                    <Loader2 size={20} aria-hidden="true" className="animate-spin" /> Checking
                  </>
                ) : (
                  <>
                    Check my website <ArrowRight size={20} aria-hidden="true" />
                  </>
                )}
              </button>
              {state === 'bad' && (
                <p id="site-err" role="alert" className="text-sm font-semibold text-[#b3261e] sm:col-span-2">
                  Type a web address, like myshop.in or www.myshop.com.
                </p>
              )}
            </form>
            <p className="mt-4">
              No website yet?{' '}
              <Link to="/" className="inline-block py-2 font-semibold underline underline-offset-4">
                See a free sample of yours
              </Link>
            </p>
          </div>
        </section>

        <div ref={answer} aria-live="polite" className="wrap max-w-[880px] scroll-mt-16">
          {state === 'checking' && <p className="py-10 text-lg text-muted">Opening your website. This can take up to 30 seconds.</p>}
          {state === 'error' && <p className="py-10 text-lg">Our check didn’t run this time. Please try again in a minute.</p>}
          {report && (
            <div className="py-8 lg:py-12">
              <Result report={report} />
            </div>
          )}
        </div>
      </main>
      {report && (
        <section aria-labelledby="fix-title" className="bg-[#14121f] text-white">
          <div className="wrap max-w-[880px] py-12 lg:py-16">
            <h2 id="fix-title" className="h2">
              {report.status === 'ok' && report.issues.length === 0 ? 'Want a second opinion?' : 'Want us to put it right?'}
            </h2>
            <p className="mt-3 mb-7 max-w-xl text-lg leading-relaxed text-white/80">
              Leave your number. We’ll make a free sample of a new website for your shop. You pay only if you want it live, in {SITE.delivery}.
            </p>
            <RequestForm key={report.host} message={summary(report)} button="Send me a free sample">
              <div className="sm:col-span-2">
                <label htmlFor="fix-shop" className="mb-1.5 block text-sm font-semibold">
                  Shop name
                </label>
                <input id="fix-shop" name="shop" className="field" required maxLength={80} autoComplete="organization" />
              </div>
            </RequestForm>
          </div>
        </section>
      )}
      <LandingFooter base="/" />
    </div>
  )
}
