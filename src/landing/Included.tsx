import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import type { IconName } from '../data/types'

const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'phone', title: 'They call or WhatsApp you', text: 'One tap, with the message already typed.' },
  { icon: 'map', title: 'They find your door', text: 'Google Maps directions, address and today’s timings.' },
  { icon: 'tag', title: 'They see what you offer', text: 'Your services and prices, before they call.' },
  { icon: 'star', title: 'They trust you', text: 'Your real Google rating and reviews, not made-up ones.' },
  { icon: 'bolt', title: 'They don’t wait', text: 'Built for ₹10,000 phones on 4G. Opens in about two seconds.' },
  { icon: 'book', title: 'They read it in their language', text: 'English plus Kannada or Hindi, in the Premium plan.' },
]

export function Included() {
  return (
    <section aria-labelledby="included-title" className="section bg-surface">
      <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
        <div>
          <h2 id="included-title" className="h2 text-ink">
            A customer finds your shop on Google. Then what?
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">If there’s no website, or an old one that doesn’t open, they try the next shop.</p>
          <Link to="/check" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent-ink underline underline-offset-4">
            Have a website? Check it free <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid content-start sm:grid-cols-2 sm:gap-x-10">
          {ITEMS.map((it) => (
            <li key={it.title} className="flex gap-4 border-t border-line py-4">
              <Icon name={it.icon} size={22} className="mt-0.5 shrink-0 text-accent-ink" />
              <div>
                <h3 className="text-[17px] font-semibold text-ink">{it.title}</h3>
                <p className="mt-0.5 leading-relaxed text-muted">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
