import { expect, it } from 'vitest'
import { CATALOG } from './catalog'
import { SECTORS } from './sectors'

it('has one page for every business, each with its own words', () => {
  expect(SECTORS.map((s) => s.key).sort()).toEqual(CATALOG.map((c) => c.key).sort())
  expect(new Set(SECTORS.map((s) => s.slug)).size).toBe(SECTORS.length)
  const answers = SECTORS.flatMap((s) => s.asks.map((a) => a.a))
  expect(new Set(answers).size).toBe(answers.length)
  for (const s of SECTORS) expect(s.slug).toMatch(/^[a-z-]+$/)
})
