import { ArrowUpRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { FROM_PRICE, US_MONTHLY, inr } from '../config/pricing'
import { SITE } from '../config/site'
import { isUs, sectorBySlug, sectorMeta, type Sector } from '../data/sectors'
import { LandingFooter } from '../landing/LandingFooter'
import { LandingHeader } from '../landing/LandingHeader'
import { LandingHero } from '../landing/LandingHero'
import { LetUsMake } from '../landing/LetUsMake'
import { WhyWebsite } from '../landing/WhyWebsite'
import { useShop } from '../landing/useShop'
import { themeToCss } from '../themes'
import { kalvio } from '../themes/kalvio'
import NotFound from './NotFound'

/** /websites/<slug>: the landing page's sample maker, set up and written for one kind of business. */
export default function SectorPage() {
  const sector = sectorBySlug(useParams().slug)
  // A new page for each business: what was typed on the last one doesn't follow.
  return sector ? <SectorView key={sector.key} sector={sector} /> : <NotFound />
}

function SectorView({ sector }: { sector: Sector }) {
  const typed = useShop(sector.key)
  useEffect(() => {
    document.title = sectorMeta(sector).title
  }, [sector])
  const us = isUs(sector)
  return (
    <div data-theme="kalvio" className="min-h-svh bg-bg font-body text-ink">
      <style href="theme-kalvio" precedence="theme">
        {themeToCss(kalvio)}
      </style>
      <LandingHeader base="/" />
      <main>
        <LandingHero typed={typed} us={us} sector={sector} />
        <WhyWebsite name={typed.shop.trim()} area={typed.area.trim()} biz={sector.key} />
        <section aria-labelledby="asks-title" className="section bg-surface">
          <div className="wrap">
            <h2 id="asks-title" className="h2 max-w-3xl">
              {sector.title}
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">Your website answers before the phone rings, even when you’re busy or closed.</p>
            <dl className="mt-8 grid gap-x-12 md:grid-cols-2 lg:mt-10">
              {sector.asks.map((x) => (
                <div key={x.q} className="border-t border-line py-5">
                  <dt className="font-display text-xl sm:text-2xl">“{x.q}”</dt>
                  <dd className="mt-1.5 max-w-lg text-[17px] leading-relaxed text-muted">{x.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section aria-labelledby="price-title" className="bg-surface-alt">
          <div className="wrap flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div>
              <h2 id="price-title" className="h2">
                {us ? `${US_MONTHLY} a month, no setup fee` : `From ${inr(FROM_PRICE)}, paid once`}
              </h2>
              <p className="mt-2 max-w-xl text-lg text-muted">
                You pay only after you’ve seen your website and want it live. It takes about {SITE.delivery}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={`/demo/${sector.key}`} className="btn btn-primary">
                Open the full sample <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a href={us ? '/?region=us#pricing' : '/#pricing'} className="btn btn-ghost">
                See what each plan includes
              </a>
            </div>
          </div>
        </section>
        <LetUsMake sector={sector.key} us={us} />
      </main>
      <LandingFooter base="/" />
    </div>
  )
}
