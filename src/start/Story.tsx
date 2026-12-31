import { CalendarCheck, Images, Search, Tag } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from '../components/Icon'
import type { BusinessKey } from '../data/types'
import { CUSTOMER, TODAY_ROW, type OnGoogle } from './content'

type Mode = 'today' | 'site'
/** When each beat starts, in ms: the search is typed, results appear, one is tapped, it opens, a message arrives. */
const BEATS: Record<Mode, number[]> = { today: [0, 1300, 2700, 3500], site: [0, 1100, 2300, 3100, 4700] }

const CAPTION: Record<Mode, string[]> = {
  today: ['A customer nearby is searching.', 'Your shop is there, but there is nothing to look at.', 'They tap the shop they can see.', 'You never know they were looking.'],
  site: ['Same customer, same search.', 'Now you can be compared: prices and photos.', 'They like what they see and tap your shop.', 'Everything they want to know is there.', 'And they write to you, even while you’re closed.'],
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** A customer's search at 9 PM, played twice: with the shop as it is today, and with a website. */
export function Story({ name, biz, onGoogle }: { name: string; biz: BusinessKey; onGoogle: OnGoogle }) {
  const [mode, setMode] = useState<Mode>('today')
  const [beat, setBeat] = useState(0)
  const [run, setRun] = useState(0)
  /** Starts when the scene is on screen, so nobody misses the beginning. */
  const [seen, setSeen] = useState(false)
  /** Screen readers hear the captions only after the owner has pressed a button. */
  const [pressed, setPressed] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const { search, message } = CUSTOMER[biz]
  const site = mode === 'site'

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.6 })
    io.observe(stage.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!seen) return
    const last = BEATS[mode].length - 1
    if (calm()) {
      const t = window.setTimeout(() => setBeat(last))
      return () => window.clearTimeout(t)
    }
    const timers = BEATS[mode].map((ms, i) => window.setTimeout(() => setBeat(i), ms))
    // After "today" has played, show the other side without being asked. Once.
    if (mode === 'today' && run === 0) timers.push(window.setTimeout(() => play('site'), BEATS.today[last] + 2600))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [mode, run, seen])

  function play(m: Mode) {
    setBeat(0)
    setMode(m)
    setRun((r) => r + 1)
  }

  const mine = (
    <li
      className={`relative rounded-2xl p-3.5 transition-colors duration-300 ${site ? 'bg-[#efeaff] ring-2 ring-[#5b45e0]' : 'bg-[#f3f2f7] text-[#6a6580]'} ${site && beat === 2 ? 'story-tap' : ''}`}
    >
      <p className={`truncate font-semibold ${site ? 'text-[#14121f]' : ''}`}>{name}</p>
      {site ? (
        <p className="mt-1.5 flex flex-wrap gap-1.5 text-[13px] font-semibold text-[#4c37cf]">
          {[
            [Tag, 'Prices'],
            [Images, 'Photos'],
            [CalendarCheck, 'Book'],
          ].map(([I, t]) => {
            const C = I as typeof Images
            return (
              <span key={t as string} className="flex items-center gap-1 rounded-full bg-white px-2 py-1">
                <C size={14} aria-hidden="true" /> {t as string}
              </span>
            )
          })}
        </p>
      ) : (
        <p className="mt-0.5 text-sm">{TODAY_ROW[onGoogle]}</p>
      )}
    </li>
  )
  const other = (
    <li className={`relative rounded-2xl bg-white p-3.5 ring-1 ring-[#e2ddf2] ${!site && beat === 2 ? 'story-tap' : ''}`}>
      <p className="truncate font-semibold">Another shop nearby</p>
      <p className="mt-0.5 text-sm text-[#4f4a63]">Website · Prices · Photos</p>
    </li>
  )

  return (
    <div>
      <div role="group" aria-label="Show the search" className="mx-auto grid w-full max-w-[360px] grid-cols-2 rounded-full bg-white/10 p-1">
        {(['today', 'site'] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => {
              setPressed(true)
              setSeen(true)
              play(m)
            }}
            className={`min-h-11 rounded-full px-3 text-[15px] font-semibold transition-colors ${mode === m ? 'bg-white text-[#14121f]' : 'text-white/80 hover:text-white'}`}
          >
            {m === 'today' ? 'Today' : 'With a website'}
          </button>
        ))}
      </div>

      <div ref={stage}>
        <div key={`${mode}${run}${seen}`} aria-hidden="true" className="relative mx-auto mt-4 h-[312px] w-full max-w-[360px] overflow-hidden rounded-[28px] bg-white p-4 text-[#14121f] shadow-2xl">
          <p className="flex justify-between text-sm font-semibold text-[#4f4a63]">
            <span className="tabular-nums">9:14 PM</span>
            <span className="font-normal">Example</span>
          </p>
          <p className="mt-2 flex h-12 items-center gap-2.5 rounded-full bg-[#f3f2f7] px-4">
            <Search size={18} className="shrink-0 text-[#4f4a63]" />
            <span className="story-type truncate">{search}</span>
          </p>
          <ul className={`mt-4 grid gap-2.5 transition-all duration-400 ${beat >= 1 ? 'opacity-100' : 'translate-y-3 opacity-0'}`}>
            {/* The same order both times: a website doesn't buy the first place on Google. */}
            {other}
            {mine}
          </ul>

          {/* What opens after the tap. */}
          <div className={`absolute inset-x-0 bottom-0 h-[250px] rounded-t-[24px] bg-white shadow-[0_-12px_40px_rgb(20_18_31/0.22)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${beat >= 3 ? 'translate-y-0' : 'translate-y-full'}`}>
            {site ? (
              <>
                <div className="relative h-[142px] overflow-hidden rounded-t-[24px]">
                  <img src={`/stock/${biz}/hero-480.webp`} alt="" className="size-full object-cover" />
                  <p className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/75 to-transparent px-4 pt-10 pb-3 font-display text-xl text-white">{name}</p>
                </div>
                <div className="flex gap-2 p-4">
                  <span className="grid h-11 flex-1 place-items-center rounded-xl bg-[#14121f] font-semibold text-white">Call</span>
                  <span className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-wa font-semibold text-white">
                    <WhatsAppIcon size={17} /> WhatsApp
                  </span>
                </div>
              </>
            ) : (
              <div className="grid h-full place-items-center px-8 text-center">
                <p className="font-display text-2xl leading-tight">Booked with another shop.</p>
              </div>
            )}
          </div>

          {/* The owner's phone. */}
          {site && (
            <div className={`absolute inset-x-3 top-3 rounded-2xl bg-[#14121f] p-3.5 text-white shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] ${beat >= 4 ? 'translate-y-0 opacity-100' : '-translate-y-[130%] opacity-0'}`}>
              <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#8fe3ad]">
                <WhatsAppIcon size={15} /> New message for you
              </p>
              <p className="mt-1 leading-snug">{message}</p>
            </div>
          )}
        </div>

      </div>

      <p aria-live={pressed ? 'polite' : 'off'} className="mx-auto mt-4 min-h-13 max-w-[360px] text-center text-lg leading-snug font-semibold">
        {CAPTION[mode][beat]}
      </p>
    </div>
  )
}
