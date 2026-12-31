import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import type { BusinessKey, IconName } from '../data/types'
import { Story } from '../start/Story'

const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'tag', title: 'They see what you offer', text: 'Your services, photos and prices, before they call.' },
  { icon: 'star', title: 'They trust you', text: 'Your real Google rating and reviews, not made-up ones.' },
  { icon: 'phone', title: 'They call or WhatsApp you', text: 'One tap, with the message already typed.' },
  { icon: 'map', title: 'They find your door', text: 'Google Maps directions, address and today’s timings.' },
]

/** Why a shop needs a website, shown and not told: a customer's search at 9 PM with the owner's own shop in it. */
export function WhyWebsite({ name, area, biz }: { name: string; area: string; biz: BusinessKey | '' }) {
  // What the owner has typed already isn't asked again.
  const known = name && new URLSearchParams({ name, ...(area ? { area } : {}), ...(biz ? { biz } : {}) }).toString()
  return (
    <section id="why" aria-labelledby="why-title" className="section bg-ink text-white">
      <div className="wrap grid items-center gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="lg:self-end">
          <h2 id="why-title" className="h2">
            It’s 9 PM. You’re closed. Someone nearby is looking.
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">
            Watch what happens to {name ? <strong className="text-white">{name}</strong> : 'your shop'} today, and what happens with a website.
          </p>
        </div>
        <div className="lg:row-span-2">
          <Story name={name || 'Your shop'} biz={biz || 'salon_beauty'} onGoogle="I’m not sure" />
        </div>
        <div className="lg:self-start">
          <ul className="grid sm:grid-cols-2 sm:gap-x-10">
            {ITEMS.map((it) => (
              <li key={it.title} className="flex gap-3.5 border-t border-white/15 py-3.5">
                <Icon name={it.icon} size={21} className="mt-0.5 shrink-0 text-highlight" />
                <div>
                  <h3 className="text-[17px] font-semibold">{it.title}</h3>
                  <p className="mt-0.5 leading-relaxed text-white/75">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={known ? `/start?${known}` : '/start'} className="btn bg-highlight text-ink hover:bg-white">
              What is it worth to my shop? <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/check" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Check my old website
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
