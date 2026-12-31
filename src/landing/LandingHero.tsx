import { ArrowRight } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { FROM_PRICE, US_MONTHLY, inr } from '../config/pricing'
import { SITE, waLink } from '../config/site'
import type { Sector } from '../data/sectors'
import type { BusinessKey } from '../data/types'
import { useTypedEarly } from '../lib/typedEarly'
import { BusinessSelect } from './BusinessSelect'
import { HELLO } from './LandingHeader'
import { PhonePreview } from './PhonePreview'
import { boardFontSize, boardText } from './board'

/** The owner types their shop's name and sees it on the signboard, then on a real website in the phone. */
export function LandingHero({ sector, us }: { sector?: Sector; us?: boolean }) {
  const uid = useId()
  const navigate = useNavigate()
  const [biz, setBiz] = useState<BusinessKey | ''>(sector?.key ?? (us ? 'home_services' : ''))
  const [shop, setShop] = useState('')
  const [area, setArea] = useState('')
  const form = useRef<HTMLFormElement>(null)
  useTypedEarly(form, (value) => {
    setShop((v) => v || value('shop'))
    setArea((v) => v || value('area'))
    setBiz((v) => v || (value('biz') as BusinessKey | ''))
  })
  const name = shop.trim()
  const board = boardText(name, sector?.board)

  // The signboard line is the page's headline, except on a page about one kind of business.
  const Big = sector ? 'p' : 'h1'

  const params = new URLSearchParams()
  if (name) params.set('name', name)
  if (area.trim()) params.set('area', area.trim())

  function showSample(e: FormEvent) {
    e.preventDefault()
    if (!biz || !name) return
    navigate(`/demo/${biz}?${params}`)
    window.scrollTo(0, 0)
  }

  return (
    <section id="top" aria-labelledby="hero-title" className="bg-highlight text-ink">
      <div className="wrap grid items-center gap-10 pt-6 pb-14 sm:pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 lg:py-14">
        <div>
          {sector && (
            <h1 id="hero-title" className="mb-3 text-lg font-semibold sm:text-xl">
              Websites for {sector.plural} {us ? 'in the USA' : `in ${SITE.city}`}
            </h1>
          )}
          <Big {...(sector ? {} : { id: 'hero-title' })} className="font-display text-[2.35rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
            {/* Fixed height, so the form below never moves while the owner is typing. */}
            <span className="shopboard" data-empty={!name || undefined}>
              <span style={{ fontSize: boardFontSize(board) }}>{board}</span>
            </span>{' '}
            <span className="mt-3 block sm:mt-4">
              website, <br />
              before you pay.
            </span>
          </Big>
          <p className="mt-3 max-w-xl text-[17px] leading-relaxed sm:mt-4 sm:text-xl">
            Type your {us ? 'company’s' : 'shop’s'} name and see it now, free. Like it? It goes live in {SITE.delivery}, {us ? `${US_MONTHLY} a month, no setup fee` : `from ${inr(FROM_PRICE)}`}.
          </p>

          <form id="make" ref={form} onSubmit={showSample} className="card mt-6 grid max-w-2xl gap-3.5 p-4 sm:grid-cols-2 sm:gap-4 sm:p-6">
            <div className="sm:col-span-2">
              <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-semibold">
                {sector ? `${sector.board} name` : 'Your shop’s name'}
              </label>
              <input
                id={`${uid}-name`}
                name="shop"
                className="field text-lg"
                required
                maxLength={80}
                autoComplete="organization"
                enterKeyHint="next"
                placeholder={`e.g. ${sector?.example ?? 'Asha Beauty Studio'}`}
                value={shop}
                onChange={(e) => setShop(e.target.value)}
              />
            </div>
            {!sector && (
              <div>
                <label htmlFor={`${uid}-biz`} className="mb-1.5 block text-sm font-semibold">
                  What kind of business?
                </label>
                <BusinessSelect id={`${uid}-biz`} name="biz" value={biz} onChange={setBiz} required />
              </div>
            )}
            <div className={sector ? 'sm:col-span-2' : ''}>
              <label htmlFor={`${uid}-area`} className="mb-1.5 block text-sm font-semibold">
                Area <span className="font-normal text-muted">(optional)</span>
              </label>
              <input id={`${uid}-area`} name="area" className="field" maxLength={60} placeholder={us ? 'e.g. Round Rock' : 'e.g. Jayanagar'} value={area} onChange={(e) => setArea(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary min-h-13 text-lg sm:col-span-2">
              Show my website <ArrowRight size={20} aria-hidden="true" />
            </button>
          </form>
          <p className="mt-4">
            Not sure you need one?{' '}
            <Link to="/start" className="inline-block py-2 font-semibold underline underline-offset-4">
              See in one minute
            </Link>
          </p>
          <p>
            Rather talk first?{' '}
            <a href={waLink(SITE.whatsapp, HELLO)} target="_blank" rel="noopener" className="inline-block py-2 font-semibold underline underline-offset-4">
              Message us on WhatsApp
            </a>
          </p>
        </div>
        <PhonePreview biz={biz} name={name} query={params.toString()} />
      </div>
    </section>
  )
}
