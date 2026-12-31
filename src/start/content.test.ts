import { expect, it } from 'vitest'
import { PRICING } from '../config/pricing'
import { CATALOG } from '../data/catalog'
import { CUSTOMER, ON_GOOGLE, SPEND, customersToPayBack, suggest } from './content'

it('counts the customers that pay the website back', () => {
  expect(customersToPayBack(7999, 500)).toBe(16)
  expect(customersToPayBack(14999, 200)).toBe(75)
  expect(customersToPayBack(7999, 10000)).toBe(1)
})

it('has words for every business and never suggests the dearest plan', () => {
  const dearest = PRICING.plans[2].key
  for (const { key } of CATALOG) {
    expect(CUSTOMER[key].search).toBeTruthy()
    for (const g of ON_GOOGLE) expect(suggest(key, g).plan.key).not.toBe(dearest)
  }
  // The dots on the pay-back screen fit up to 75.
  expect(customersToPayBack(PRICING.plans[1].price, SPEND.IN[0])).toBeLessThanOrEqual(75)
})
