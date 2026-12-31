import { Check, Loader2 } from 'lucide-react'
import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { SITE, waLink } from '../config/site'
import type { BusinessKey } from '../data/types'
import { sendEnquiry } from '../lib/enquiry'
import { WhatsAppIcon } from './Icon'

interface Props {
  /** Known details, sent along with the enquiry. */
  shop?: string
  category?: BusinessKey
  area?: string
  city?: string
  country?: 'IN' | 'US'
  /** What they asked for, saved in the lead's notes. */
  message: string
  button: string
  /** Extra fields between the name and the button. Their values are read by `name`: shop, note. */
  children?: ReactNode
}

/** Name + number, saved in Lead Finder as an interested shop. Always on a dark panel. Falls back to WhatsApp. */
export function RequestForm({ shop, category, area, city, country = 'IN', message, button, children }: Props) {
  const uid = useId()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'whatsapp' | 'bad_phone'>('idle')
  const us = country === 'US'

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const name = get('person')
    const shopName = shop || get('shop')
    setStatus('sending')
    const res = await sendEnquiry({
      name,
      phone: get('mobile'),
      shop: shopName || undefined,
      category,
      area,
      city: city ?? (us ? undefined : SITE.city),
      country,
      message: [message, get('note')].filter(Boolean).join('. '),
      website: get('website'),
    })
    if (res.ok) return setStatus('sent')
    if (res.reason === 'invalid_phone') return setStatus('bad_phone')
    // Couldn't save it: hand over to WhatsApp so the enquiry still reaches us.
    const text = [`Hi Kalvio Build, I’m ${name}.`, shopName && `Shop: ${shopName}`, area && `Area: ${area}`, message].filter(Boolean).join('\n')
    window.open(waLink(SITE.whatsapp, text), '_blank', 'noopener')
    setStatus('whatsapp')
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-white/10 p-5 text-left">
        <p className="flex items-center gap-2 text-lg font-semibold">
          <Check size={22} aria-hidden="true" className="text-[#c9c3ff]" strokeWidth={3} /> Got it, thank you!
        </p>
        <p className="mt-2 text-white/80">We’ll {us ? 'text or call' : 'message or call'} you soon. In a hurry? Message us now.</p>
        <a href={waLink(SITE.whatsapp, `Hi Kalvio Build, I just left my number on your website.${shop ? ` My shop is ${shop}.` : ''}`)} target="_blank" rel="noopener" className="btn btn-wa mt-4">
          <WhatsAppIcon size={18} /> Message us
        </a>
      </div>
    )
  }

  const label = 'mb-1.5 block text-sm font-semibold'
  return (
    <form onSubmit={submit} className="relative grid gap-4 text-left sm:grid-cols-2">
      <div>
        <label htmlFor={`${uid}-person`} className={label}>
          Your name
        </label>
        <input id={`${uid}-person`} name="person" className="field" required minLength={2} maxLength={80} autoComplete="name" />
      </div>
      <div>
        <label htmlFor={`${uid}-mobile`} className={label}>
          {us ? 'Phone number' : 'WhatsApp number'}
        </label>
        <input
          id={`${uid}-mobile`}
          name="mobile"
          className="field"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={16}
          aria-invalid={status === 'bad_phone'}
          aria-describedby={status === 'bad_phone' ? `${uid}-phone-err` : undefined}
        />
        {status === 'bad_phone' && (
          <p id={`${uid}-phone-err`} role="alert" className="mt-1.5 text-sm font-semibold text-[#ffb4a8]">
            Please check the number: 10 digits, like {us ? '512 555 0199' : '98450 12345'}.
          </p>
        )}
      </div>
      {children}
      {/* Honeypot for bots. Hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn min-h-13 bg-[#c9c3ff] text-lg text-[#14121f] hover:bg-white disabled:opacity-70 sm:col-span-2">
        {status === 'sending' && <Loader2 size={20} aria-hidden="true" className="animate-spin" />}
        {button}
      </button>
      <p className="text-sm text-white/70 sm:col-span-2" role={status === 'whatsapp' ? 'status' : undefined}>
        {status === 'whatsapp' ? 'We opened WhatsApp so your message reaches us. Just press send.' : 'We use your number only to talk about your website.'}
      </p>
    </form>
  )
}
