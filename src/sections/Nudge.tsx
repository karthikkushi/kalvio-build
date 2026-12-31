import { ArrowDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { UI, t } from '../i18n/strings'
import { useDemo } from '../lib/demo'
import { kalvioHidden } from '../lib/ribbon'

/**
 * A sample is about 12 phone screens long and the offer is at the end. Once the owner has scrolled past the
 * first screen, a small button leads there. It goes away when the offer itself is on screen.
 */
export function Nudge() {
  const { lang } = useDemo()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const top = document.getElementById('main')?.firstElementChild
    const offer = document.getElementById('get-this')
    if (!top || !offer) return
    const seen = { top: true, offer: false }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.target === offer ? 'offer' : 'top'] = e.isIntersecting || (e.target === offer && e.boundingClientRect.top < 0)
      setShow(!seen.top && !seen.offer && !kalvioHidden())
    })
    io.observe(top)
    io.observe(offer)
    return () => io.disconnect()
  }, [])
  return (
    <a
      href="#get-this"
      inert={!show}
      className={`fixed right-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-40 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14121f] px-4 text-[15px] font-semibold text-white shadow-[0_8px_30px_rgb(0_0_0/0.35)] ring-1 ring-white/25 transition duration-300 lg:right-6 lg:bottom-6 ${show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      {t(UI.nudge, lang)} <ArrowDown size={17} aria-hidden="true" className="text-[#c9c3ff]" />
    </a>
  )
}
