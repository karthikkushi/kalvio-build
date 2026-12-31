export const RIBBON_KEY = 'kb-ribbon-hidden'

/** Kalvio Build's own messages stay away after a tap on the cross, in the landing page's phone and in share pictures. */
export function kalvioHidden(): boolean {
  try {
    return window.self !== window.top || sessionStorage.getItem(RIBBON_KEY) === '1'
  } catch {
    return false
  }
}
