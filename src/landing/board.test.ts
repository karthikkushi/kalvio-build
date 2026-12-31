import { expect, it } from 'vitest'
import { boardFontSize, boardText } from './board'

it('writes the shop name the way a person would', () => {
  expect(boardText('')).toBe('Your shop’s')
  expect(boardText('Asha Dental')).toBe('Asha Dental’s')
  expect(boardText('Sri Lakshmi Jewellers')).toBe('Sri Lakshmi Jewellers’')
  expect(boardText('A'.repeat(80)).length).toBeLessThanOrEqual(34)
})

it('makes long names smaller', () => {
  const cqw = (s: string) => Number(/([\d.]+)cqw/.exec(boardFontSize(s))![1])
  expect(cqw('x'.repeat(30))).toBeLessThan(cqw('x'.repeat(10)))
})
