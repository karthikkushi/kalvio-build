/** Text on the hero signboard: "Asha Dental’s", or "Your shop’s" before anything is typed. */
export function boardText(name: string, empty = 'Your shop’s'): string {
  if (!name) return empty
  const short = name.length > 32 ? `${name.slice(0, 31).trimEnd()}…` : name
  return /s$/i.test(short) ? `${short}’` : `${short}’s`
}

/** Long names step down so the board never wraps or cuts a letter. Widths are Outfit bold's, in em, rounded up. */
export function boardFontSize(text: string): string {
  const em = [...text].reduce((w, c) => w + (/[A-Z&@]/.test(c) ? 0.74 : /[mwMW]/.test(c) ? 0.86 : /[ .,'’ijltfI]/.test(c) ? 0.3 : 0.58), 0)
  return `min(1em, ${(98 / em).toFixed(1)}cqw)`
}
