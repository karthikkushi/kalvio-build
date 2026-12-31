import { PRICING, US_MONTHLY, inr, type PricingPlan } from '../config/pricing'
import type { BusinessKey } from '../data/types'

/** What a customer types into Google, and what they write on WhatsApp once they have seen the website. */
export const CUSTOMER: Record<BusinessKey, { search: string; message: string }> = {
  dentist: { search: 'dentist near me', message: 'My tooth hurts. Can I come at 10 tomorrow?' },
  dermatologist: { search: 'skin doctor near me', message: 'I want to see the doctor about acne. Is Saturday free?' },
  clinic: { search: 'clinic near me', message: 'My son has a fever. Is the doctor in at 9?' },
  physio: { search: 'physiotherapy near me', message: 'I have back pain. Can I book a first session?' },
  eye_clinic: { search: 'glasses shop near me', message: 'Can I come for an eye test tomorrow?' },
  vet: { search: 'pet doctor near me', message: 'My dog needs his vaccine. Is tomorrow okay?' },
  salon_beauty: { search: 'bridal makeup near me', message: 'I saw your bridal package. Are you free on the 14th?' },
  gym_fitness: { search: 'gym near me', message: 'Can I come for a free trial tomorrow morning?' },
  pet_shop: { search: 'dog grooming near me', message: 'Can I bring my dog for grooming on Sunday?' },
  jewellery: { search: 'gold jewellery shop near me', message: 'I liked the temple necklace. What is the price?' },
  clothing: { search: 'silk sarees near me', message: 'Is the red silk saree still there? Can I come and see it?' },
  furniture_home: { search: 'sofa shop near me', message: 'Can you make this sofa in a smaller size?' },
  restaurant_cafe: { search: 'family restaurant near me', message: 'A table for 6 tomorrow at 8, please.' },
  bakery_sweets: { search: 'birthday cake near me', message: 'Can I get a 1 kg eggless cake by 5 tomorrow?' },
  tuition: { search: 'maths tuition near me', message: 'My daughter is in Class 9. Can she try one class?' },
  events_photo: { search: 'wedding photographer near me', message: 'Our wedding is on 9 February. Are you free?' },
  home_services: { search: 'plumber near me', message: 'My kitchen sink is leaking. Can someone come today?' },
}

export const FOUND_BY = ['They walk past', 'Friends tell them', 'Google or Maps', 'Instagram or Facebook', 'Justdial or another app'] as const

export const ON_GOOGLE = ['Nothing', 'Only a map listing', 'Our Instagram or Facebook', 'An old website', 'I’m not sure'] as const
export type OnGoogle = (typeof ON_GOOGLE)[number]

/** How the shop looks in the search results today, in the owner's own words. */
export const TODAY_ROW: Record<OnGoogle, string> = {
  Nothing: 'Not found',
  'Only a map listing': 'No website · No prices',
  'Our Instagram or Facebook': 'Instagram · Log in to see more',
  'An old website': 'Old website',
  'I’m not sure': 'No prices · No photos',
}

export const SPEND = { IN: [200, 500, 1000, 2500, 5000, 10000], US: [100, 250, 500, 1000] } as const

/** Businesses whose customers book a time, a date or a table. */
const BOOKS = new Set<BusinessKey>(['dentist', 'dermatologist', 'clinic', 'physio', 'vet', 'salon_beauty', 'gym_fitness', 'restaurant_cafe', 'tuition', 'events_photo'])

export interface Suggestion {
  plan: PricingPlan
  /** "because ..." */
  why: string
}

/** The smallest plan that does what this shop needs. The dearest plan is never suggested. */
export function suggest(biz: BusinessKey, onGoogle: OnGoogle): Suggestion {
  const [starter, business] = PRICING.plans
  if (BOOKS.has(biz)) return { plan: business, why: 'your customers book a time, and it has a booking form' }
  if (onGoogle === 'Nothing' || onGoogle === 'I’m not sure') return { plan: business, why: 'it includes setting up your Google listing' }
  return { plan: starter, why: 'one good page is enough to start' }
}

/** Plain arithmetic, not a promise: how many customers' spending adds up to the price. */
export const customersToPayBack = (price: number, spend: number) => Math.ceil(price / spend)

export const priceText = (us: boolean, plan: PricingPlan) => (us ? `${US_MONTHLY} a month` : inr(plan.price))
