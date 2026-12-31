import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { CATALOG } from '../data/catalog'
import previews from '../data/previews.generated.json'
import type { BusinessKey } from '../data/types'
import { IPhone } from './IPhone'

const FEATURED: BusinessKey[] = ['salon_beauty', 'dentist', 'gym_fitness', 'jewellery', 'restaurant_cafe', 'clinic', 'bakery_sweets', 'clothing']

interface PreviewMeta {
  width: number
  height: number
  top: string
  topDark: boolean
  bottom: string
  bottomDark: boolean
}

/** The real sample page in the phone's screen, 393 px wide like an iPhone, scaled to fit. Look only: no taps or scrolling. */
function LiveSite({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ scale: 1, height: 0 })
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const el = box.current!
    const ro = new ResizeObserver(() => {
      const scale = el.clientWidth / 393
      setSize({ scale, height: el.clientHeight / scale })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} inert className="absolute inset-0 transition-opacity duration-300" style={{ opacity: ready ? 1 : 0 }}>
      {size.height > 0 && (
        <iframe
          src={src}
          title={title}
          onLoad={() => setReady(true)}
          className="origin-top-left border-0 bg-white"
          style={{ width: 393, height: size.height, transform: `scale(${size.scale})` }}
        />
      )}
    </div>
  )
}

/**
 * Shows sample sites, a new one every few seconds. Once the owner picks a business it stays on that one,
 * and once they stop typing their shop's name the phone loads their own website.
 */
export function PhonePreview({ biz, name, query }: { biz: BusinessKey | ''; name: string; query: string }) {
  const [i, setI] = useState(0)
  const [live, setLive] = useState('')
  const reduce = useReducedMotion()
  const current = CATALOG.find((c) => c.key === (biz || FEATURED[i]))!
  const shot = (previews as Record<string, PreviewMeta>)[current.key]
  const wanted = biz && name.length >= 3 ? `/demo/${biz}?${query}` : ''

  useEffect(() => {
    if (biz || reduce) return
    const t = window.setTimeout(() => setI((n) => (n + 1) % FEATURED.length), 3200)
    return () => window.clearTimeout(t)
  }, [i, biz, reduce])

  useEffect(() => {
    const t = window.setTimeout(() => setLive(wanted), 700)
    return () => window.clearTimeout(t)
  }, [wanted])

  const showLive = live !== '' && live === wanted
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-[min(70vw,290px)] lg:w-[310px]">
        <IPhone domain="kalvio-build.pages.dev" {...shot}>
          <LazyMotion features={domAnimation} strict>
            <AnimatePresence initial={false}>
              <m.img
                key={current.key}
                src={`/previews/${current.key}.webp`}
                width={shot.width}
                height={shot.height}
                alt={`Sample website for a ${current.label.toLowerCase()}: ${current.demoName}`}
                className="absolute inset-0 size-full object-cover object-top"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                decoding="async"
              />
            </AnimatePresence>
          </LazyMotion>
          {showLive && <LiveSite key={live} src={live} title={`Sample website for ${name}`} />}
        </IPhone>
      </div>
      <Link to={showLive ? live : `/demo/${current.key}`} className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4">
        {showLive ? 'Open your website full size' : `Open this ${current.chip.replace(' (US)', '').toLowerCase()} sample`} <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
      {/* Warm the cache for the next image so the switch is instant. */}
      {!biz && <link rel="prefetch" as="image" href={`/previews/${FEATURED[(i + 1) % FEATURED.length]}.webp`} />}
    </div>
  )
}
