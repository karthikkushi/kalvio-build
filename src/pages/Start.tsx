import { ArrowLeft, ArrowRight, Camera, CircleQuestionMark, Footprints, Globe, LayoutGrid, MapPin, Search, SearchX, UserRound, Users, X, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { RequestForm } from '../components/RequestForm'
import { WhatsAppIcon } from '../components/Icon'
import { PRICING, inr } from '../config/pricing'
import { SITE, waLink } from '../config/site'
import { CATALOG } from '../data/catalog'
import type { BusinessKey } from '../data/types'
import { PhonePreview } from '../landing/PhonePreview'
import { boardFontSize, boardText } from '../landing/board'
import { useTypedEarly } from '../lib/typedEarly'
import { FOUND_BY, ON_GOOGLE, SPEND, customersToPayBack, priceText, suggest, type OnGoogle } from '../start/content'
import { START_TITLE } from '../start/meta'
import { Story } from '../start/Story'
import { themeToCss } from '../themes'
import { kalvio } from '../themes/kalvio'

interface Answers {
  name: string
  area?: string
  biz?: BusinessKey
  found?: string
  onGoogle?: OnGoogle
  spend?: number
}

const LAST = 7
/** How far these answers allow: 0 name, 1 business, 2 found by, 3 on Google, 4 the story, 5 spend, 6 pay-back, 7 result. */
function reach(a: Answers): number {
  if (!a.name.trim()) return 0
  if (!a.biz) return 1
  if (!a.found) return 2
  if (!a.onGoogle) return 3
  if (!a.spend) return 5
  return LAST
}

const KEY = 'kb-start'
function load(): Answers | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Answers | null
    return v && typeof v.name === 'string' ? v : null
  } catch {
    return null
  }
}
function save(a: Answers) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(a))
  } catch {
    /* private mode */
  }
}

const FOUND_ICONS: LucideIcon[] = [Footprints, Users, Search, Camera, LayoutGrid]
const GOOGLE_ICONS: LucideIcon[] = [SearchX, MapPin, Camera, Globe, CircleQuestionMark]

function Option({ icon: I, selected, onClick, children }: { icon?: LucideIcon; selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-15 w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-left text-[17px] font-semibold transition active:scale-[0.98] ${selected ? 'bg-ink text-white' : 'bg-white text-ink hover:ring-2 hover:ring-ink'}`}
    >
      {I && <I size={22} aria-hidden="true" className={`shrink-0 ${selected ? 'text-highlight' : 'text-accent-ink'}`} />}
      {children}
    </button>
  )
}

function Question({ ref, children, className = '' }: { ref: Ref<HTMLHeadingElement>; children: ReactNode; className?: string }) {
  return (
    <h1 ref={ref} tabIndex={-1} className={`font-display text-[2.1rem] leading-[1.08] text-balance outline-none sm:text-5xl ${className}`}>
      {children}
    </h1>
  )
}

/**
 * /start: for owners who aren't sure they need a website. One question a screen, then their own shop in the story,
 * their own numbers, and their own website. Can open with answers from a link: /start?name=Asha%20Salon&biz=salon_beauty
 */
export default function Start() {
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [a, setA] = useState<Answers>({ name: '' })
  const step = Math.min(Math.max(Number(hash.slice(1)) || 0, 0), reach(a))
  const heading = useRef<HTMLHeadingElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const name = a.name.trim()
  const us = a.biz === 'home_services'

  useTypedEarly(form, (value) => setA((v) => ({ ...v, name: v.name || value('shop'), area: v.area || value('area') })))
  useEffect(() => {
    document.title = START_TITLE
    const sp = new URLSearchParams(window.location.search)
    const fromLink = sp.get('name')?.trim().slice(0, 80) ?? ''
    const saved = load()
    const biz = CATALOG.find((c) => c.key === sp.get('biz'))?.key
    const start: Answers | null = fromLink && fromLink !== saved?.name ? { name: fromLink, biz, area: sp.get('area')?.trim().slice(0, 60) } : saved
    const t = window.setTimeout(() => {
      if (start) setA(start)
      const asked = Number(window.location.hash.slice(1)) || 0
      const allowed = start ? reach(start) : 0
      // A ready link skips what it already answers. Any other address can't open further than the answers go.
      const to = start && start !== saved ? allowed : Math.min(asked, allowed)
      if (to !== asked) navigate(`${window.location.search}#${to}`, { replace: true })
    })
    return () => window.clearTimeout(t)
    // Once, when the page starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Phones drop a page to save memory when the owner switches to WhatsApp: keep the answers for when they come back.
  useEffect(() => {
    if (a.name) save(a)
  }, [a])

  // Each screen starts at the top, and screen readers hear the new question.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [step])

  // Every step is a page in the browser's history, so the phone's Back button goes one question back.
  const go = (n: number) => navigate(`${window.location.search}#${n}`)
  const answer = (patch: Partial<Answers>, next: number) => {
    setA((v) => ({ ...v, ...patch }))
    // Long enough to see the choice light up.
    window.setTimeout(() => go(next), 180)
  }

  const pick = a.biz && a.onGoogle ? suggest(a.biz, a.onGoogle) : null
  const price = us ? PRICING.us.monthly : (pick?.plan.price ?? 0)
  const count = a.spend ? customersToPayBack(price, a.spend) : 0
  const money = (n: number) => (us ? `$${n.toLocaleString('en-US')}` : inr(n))
  const area = a.area?.trim() ?? ''
  const query = new URLSearchParams({ name, ...(area ? { area } : {}) }).toString()
  const dark = step === 4 || step === LAST

  const nextButton = (label: string, to: number) => (
    <button type="button" onClick={() => go(to)} className={`btn mt-7 min-h-14 w-full text-lg ${dark ? 'bg-highlight text-ink hover:bg-white' : 'bg-ink text-white'}`}>
      {label} <ArrowRight size={20} aria-hidden="true" />
    </button>
  )

  return (
    <div data-theme="kalvio" className={`flex min-h-svh flex-col font-body transition-colors duration-300 ${dark ? 'bg-ink text-white' : 'bg-highlight text-ink'}`}>
      <style href="theme-kalvio" precedence="theme">
        {themeToCss(kalvio)}
      </style>
      <header className="mx-auto flex h-16 w-full max-w-[560px] items-center gap-2 px-2">
        <button type="button" onClick={() => navigate(-1)} disabled={step === 0} aria-label="Back one question" className="grid size-12 place-items-center rounded-full disabled:invisible">
          <ArrowLeft size={24} aria-hidden="true" />
        </button>
        <div role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={LAST} aria-valuenow={step} className={`h-2 flex-1 overflow-hidden rounded-full ${dark ? 'bg-white/20' : 'bg-ink/15'}`}>
          <div className={`h-full rounded-full transition-[width] duration-500 ease-out ${dark ? 'bg-highlight' : 'bg-ink'}`} style={{ width: `${Math.max(6, (step / LAST) * 100)}%` }} />
        </div>
        <Link to="/" aria-label="Close and go to the home page" className="grid size-12 place-items-center rounded-full">
          <X size={24} aria-hidden="true" />
        </Link>
      </header>

      <main key={step} className="start-step mx-auto flex w-full max-w-[560px] flex-1 flex-col px-5 pt-4 pb-10">
        {step === 0 && (
          <form
            ref={form}
            onSubmit={(e: FormEvent) => {
              e.preventDefault()
              if (name) go(1)
            }}
            className="flex flex-1 flex-col"
          >
            <Question ref={heading}>Does your shop need a website? See in one minute.</Question>
            <p className="mt-3 text-lg leading-relaxed">Five quick questions. At the end you see your own website, free.</p>
            <p aria-hidden="true" className="shopboard mt-6 font-display text-5xl">
              <span style={{ fontSize: boardFontSize(boardText(name, 'Your shop')) }}>{name ? boardText(name).replace(/’s?$/, '') : 'Your shop'}</span>
            </p>
            <label htmlFor="start-name" className="mt-6 mb-1.5 block font-semibold">
              What’s your shop called?
            </label>
            <input
              id="start-name"
              name="shop"
              className="field min-h-14 text-lg"
              required
              maxLength={80}
              autoComplete="organization"
              enterKeyHint="next"
              placeholder="e.g. Asha Beauty Studio"
              value={a.name}
              onChange={(e) => setA((v) => ({ ...v, name: e.target.value }))}
            />
            <label htmlFor="start-area" className="mt-4 mb-1.5 block font-semibold">
              Area <span className="font-normal">(optional)</span>
            </label>
            <input
              id="start-area"
              name="area"
              className="field min-h-14 text-lg"
              maxLength={60}
              placeholder="e.g. Jayanagar"
              value={a.area ?? ''}
              onChange={(e) => setA((v) => ({ ...v, area: e.target.value }))}
            />
            <button type="submit" className="btn mt-4 min-h-14 w-full bg-ink text-lg text-white">
              Start <ArrowRight size={20} aria-hidden="true" />
            </button>
          </form>
        )}

        {step === 1 && (
          <>
            <Question ref={heading}>What do you do at {name}?</Question>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {CATALOG.map((c) => (
                <Option key={c.key} selected={a.biz === c.key} onClick={() => answer({ biz: c.key, spend: undefined }, 2)}>
                  {c.label}
                </Option>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <Question ref={heading}>How do most new customers find you today?</Question>
            <div className="mt-6 grid gap-2.5">
              {FOUND_BY.map((o, i) => (
                <Option key={o} icon={FOUND_ICONS[i]} selected={a.found === o} onClick={() => answer({ found: o }, 3)}>
                  {o}
                </Option>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <Question ref={heading}>If someone searches “{name}” on Google, what comes up?</Question>
            <div className="mt-6 grid gap-2.5">
              {ON_GOOGLE.map((o, i) => (
                <Option key={o} icon={GOOGLE_ICONS[i]} selected={a.onGoogle === o} onClick={() => answer({ onGoogle: o }, 4)}>
                  {o}
                </Option>
              ))}
            </div>
          </>
        )}

        {step === 4 && a.biz && a.onGoogle && (
          <>
            <Question ref={heading} className="mb-5 text-center">9 PM. You’re closed. Someone is looking.</Question>
            <Story name={name} biz={a.biz} onGoogle={a.onGoogle} />
            {nextButton('What is that worth to me?', 5)}
          </>
        )}

        {step === 5 && (
          <>
            <Question ref={heading}>What does one customer usually spend with you?</Question>
            <p className="mt-3 text-lg">A rough number is fine.</p>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {SPEND[us ? 'US' : 'IN'].map((n, i, all) => (
                <Option key={n} selected={a.spend === n} onClick={() => answer({ spend: n }, 6)}>
                  {i === all.length - 1 ? `${money(n)} or more` : `About ${money(n)}`}
                </Option>
              ))}
            </div>
          </>
        )}

        {step === 6 && pick && (
          <>
            <Question ref={heading}>
              {us
                ? `${count === 1 ? 'One customer a month pays' : `${count} customers a month pay`} for your website.`
                : `${count === 1 ? 'One new customer pays' : `${count} new customers pay`} for your website.`}
            </Question>
            <div aria-hidden="true" className={`mt-7 grid gap-2 ${count > 40 ? 'grid-cols-15' : count > 12 ? 'grid-cols-10' : 'grid-cols-6'}`}>
              {Array.from({ length: count }, (_, i) => (
                <UserRound key={i} className="start-dot size-full fill-ink" style={{ animationDelay: `${Math.min(i * 35, 1500)}ms` }} />
              ))}
            </div>
            <p className="mt-7 text-lg leading-relaxed">
              {priceText(us, pick.plan)} ÷ {money(a.spend!)} each = {count}. {us ? 'Anyone else it brings that month is extra.' : 'You pay once. Every customer it brings after that is extra.'} This counts what they spend, not your profit.
            </p>
            <p className="mt-3 leading-relaxed text-ink/80">
              We can’t promise how many will come. That also depends on your reviews, your prices and your area. But today, the ones who search and see nothing go somewhere else.
            </p>
            {nextButton('Show me my website', 7)}
          </>
        )}

        {step === LAST && pick && a.biz && (
          <>
            <Question ref={heading} className="text-center">{name}, on the internet.</Question>
            <p className="mt-3 mb-7 text-center text-lg text-white/80">This is a sample. The photos, prices and words will be yours.</p>
            <PhonePreview biz={a.biz} name={name} query={query} />
            <section aria-labelledby="plan-title" className="mt-9 rounded-card bg-white/10 p-5 sm:p-6">
              <h2 id="plan-title" className="font-display text-2xl">
                {us ? `${priceText(true, pick.plan)}, no setup fee` : `${pick.plan.name}, ${inr(pick.plan.price)} once`}
              </h2>
              <p className="mt-1.5 leading-relaxed text-white/80">
                {us ? 'Website, web address and small changes included.' : `We suggest this one because ${pick.why}.`} Live in about {SITE.delivery}. You pay only after you’ve seen the finished website.
              </p>
              <a href={us ? '/?region=us#pricing' : '/#pricing'} className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Compare all plans
              </a>
            </section>
            <h2 className="mt-9 mb-5 font-display text-2xl">Want it? Leave your number.</h2>
            <RequestForm
              shop={name}
              area={area || undefined}
              category={a.biz}
              country={us ? 'US' : 'IN'}
              message={`Did the 1-minute tour. New customers: ${a.found}. On Google now: ${a.onGoogle}. One customer spends ${money(a.spend!)}. Suggested: ${us ? priceText(true, pick.plan) : `${pick.plan.name} ${inr(pick.plan.price)}`}`}
              button="Yes, talk to me about it"
            />
            <a
              href={waLink(SITE.whatsapp, `Hi Kalvio Build, I saw the sample website for ${name} and I want to know more.`)}
              target="_blank"
              rel="noopener"
              className="btn btn-wa mt-4 min-h-13 w-full text-lg"
            >
              <WhatsAppIcon size={20} /> Or message us now
            </a>
          </>
        )}
      </main>
    </div>
  )
}
