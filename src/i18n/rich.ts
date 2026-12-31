import { createElement, type ReactNode } from 'react'
import type { Lang, Localized } from '../data/types'

/** Like t(), but wraps each {var} in <span data-p="var"> so the edge function can personalise prerendered HTML. */
export function tRich(text: Localized, lang: Lang, vars: Record<string, string>): ReactNode[] {
  const s = text[lang] ?? text.en
  // Words like "Same-day" stay in one piece at the end of a line.
  return s.split(/(\{\w+\}|[A-Za-z]+(?:-[A-Za-z]+)+)/).map((part, i) => {
    const m = /^\{(\w+)\}$/.exec(part)
    if (m) return createElement('span', { key: i, 'data-p': m[1] }, vars[m[1]] ?? '')
    return part.includes('-') && /^[A-Za-z-]+$/.test(part) ? createElement('span', { key: i, className: 'whitespace-nowrap' }, part) : part
  })
}
