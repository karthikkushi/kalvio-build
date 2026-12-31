import { useEffect, type RefObject } from 'react'

/**
 * On a slow phone people type before the page's code has loaded. The browser keeps their words in the fields,
 * but React doesn't know about them: read each field once when React takes over.
 */
export function useTypedEarly(form: RefObject<HTMLFormElement | null>, apply: (value: (name: string) => string) => void) {
  useEffect(() => {
    const t = window.setTimeout(() => {
      const el = form.current
      if (el) apply((name) => String(new FormData(el).get(name) ?? ''))
    })
    return () => window.clearTimeout(t)
    // Once, when the page starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
