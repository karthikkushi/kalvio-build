import { SITE } from '../config/site'

const STEPS = [
  { title: 'See your free sample', text: 'Make it yourself at the top of this page, or ask us on WhatsApp.' },
  { title: 'Send your details', text: 'Photos from your phone, prices and timings. We write the rest.' },
  { title: 'Check it, ask for changes', text: 'You see the finished website before you pay anything.' },
  { title: `Live in ${SITE.delivery}`, text: 'On your own web address, with Call, WhatsApp and Google Maps buttons.' },
]

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="section bg-surface-alt">
      <div className="wrap">
        <h2 id="how-title" className="h2 max-w-2xl text-ink">
          From your shop’s name to a live website in {SITE.delivery}
        </h2>
        <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 border-t-2 border-ink pt-4 lg:block">
              <span className="font-display text-3xl leading-none text-accent-ink tabular-nums lg:text-5xl" aria-hidden="true">
                {i + 1}
              </span>
              <div className="lg:mt-4">
                <h3 className="font-display text-xl text-ink">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
