import { useId, useState } from 'react'
import { RequestForm } from '../components/RequestForm'
import { WhatsAppIcon } from '../components/Icon'
import { SITE, waLink } from '../config/site'
import type { BusinessKey } from '../data/types'
import { BusinessSelect } from './BusinessSelect'
import { HELLO } from './LandingHeader'

/** For owners who would rather be called than fill in a sample themselves. */
export function LetUsMake({ sector, us }: { sector?: BusinessKey; us?: boolean }) {
  const uid = useId()
  const [biz, setBiz] = useState<BusinessKey | ''>(sector ?? (us ? 'home_services' : ''))
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-[#14121f] text-white">
      <div className="wrap grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-24">
        <div>
          <h2 id="contact-title" className="h2">
            {sector ? 'Busy? We’ll make the sample for you.' : 'Busy at the shop? We’ll make the sample for you.'}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
            Leave your number. We’ll make your free sample and send it {us ? 'by text' : 'on WhatsApp'}. You pay only if you want it live.
          </p>
          <a href={waLink(SITE.whatsapp, HELLO)} target="_blank" rel="noopener" className="btn btn-wa mt-7 min-h-13 px-6 text-lg">
            <WhatsAppIcon size={20} /> WhatsApp {SITE.whatsappDisplay}
          </a>
        </div>
        <RequestForm country={us ? 'US' : 'IN'} category={biz || undefined} message="Please make a free sample" button="Send me a free sample">
          <div className={sector ? 'sm:col-span-2' : ''}>
            <label htmlFor={`${uid}-shop`} className="mb-1.5 block text-sm font-semibold">
              {us ? 'Business name' : 'Shop name'}
            </label>
            <input id={`${uid}-shop`} name="shop" className="field" required maxLength={80} autoComplete="organization" />
          </div>
          {!sector && (
            <div>
              <label htmlFor={`${uid}-biz`} className="mb-1.5 block text-sm font-semibold">
                Business <span className="font-normal text-white/70">(optional)</span>
              </label>
              <BusinessSelect id={`${uid}-biz`} value={biz} onChange={setBiz} />
            </div>
          )}
        </RequestForm>
      </div>
    </section>
  )
}
