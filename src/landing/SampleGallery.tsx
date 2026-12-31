import { useState } from 'react'
import { Link } from 'react-router'
import { CATALOG, CATALOG_GROUPS } from '../data/catalog'

const GROUPS = ['All', ...CATALOG_GROUPS] as const

export function SampleGallery() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All')
  return (
    <section id="samples" aria-labelledby="samples-title" className="section bg-bg">
      <div className="wrap">
        <h2 id="samples-title" className="h2 max-w-2xl text-ink">
          A sample for every kind of local business
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          These are demo shops with made-up names. Yours will have your own name, photos and prices.
        </p>
        <div role="group" aria-label="Show samples for" className="mt-6 flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={g === group}
              onClick={() => setGroup(g)}
              className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors ${g === group ? 'bg-ink text-white' : 'bg-surface-alt text-ink hover:bg-highlight'}`}
            >
              {g}
            </button>
          ))}
        </div>
        {/* One row to swipe on phones, a grid on larger screens. */}
        <ul
          key={group}
          className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scroll-padding-inline:16px] md:mx-0 md:grid md:grid-cols-4 md:gap-x-5 md:gap-y-7 md:overflow-visible md:px-0 lg:grid-cols-6"
        >
          {CATALOG.filter((c) => group === 'All' || c.group === group).map((c) => (
            <li key={c.key} className="w-[42vw] max-w-[190px] shrink-0 snap-start md:w-auto md:max-w-none">
              <Link to={`/demo/${c.key}`} className="group block">
                {/* 393 × 496 pt: the phone screen down to just below every sample's hero photo, so no text is cut in half. */}
                <div className="relative aspect-[393/496] overflow-hidden rounded-2xl bg-surface-alt ring-1 ring-line">
                  <img
                    src={`/previews/${c.key}.webp`}
                    width={600}
                    height={1157}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 leading-snug font-semibold text-ink group-hover:underline group-hover:underline-offset-4">{c.label}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
