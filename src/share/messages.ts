import type { BusinessKey } from '../data/types'

/**
 * The two WhatsApp messages Shreya sends after a call where the shop said "send it on WhatsApp":
 * the sample link, then a short note that it's only an example. Simple and human; no prices.
 */

interface Words {
  /** Owners of these are called "Doctor". */
  doctor?: boolean
  /** "your own photos, ___ and details" */
  items: string
  /** We have a reception and billing app (Kalvio Desk) for clinics only. Don't offer it to anyone else. */
  clinic?: boolean
}

const WORDS: Record<BusinessKey, Words> = {
  dentist: { doctor: true, items: 'treatments', clinic: true },
  dermatologist: { doctor: true, items: 'treatments', clinic: true },
  clinic: { doctor: true, items: 'treatments', clinic: true },
  physio: { doctor: true, items: 'treatments', clinic: true },
  eye_clinic: { items: 'services', clinic: true },
  vet: { doctor: true, items: 'services', clinic: true },
  pet_shop: { items: 'products' },
  salon_beauty: { items: 'services' },
  gym_fitness: { items: 'classes' },
  jewellery: { items: 'designs' },
  clothing: { items: 'collections' },
  furniture_home: { items: 'products' },
  events_photo: { items: 'work' },
  tuition: { items: 'courses' },
  restaurant_cafe: { items: 'menu' },
  bakery_sweets: { items: 'products' },
  home_services: { items: 'services' },
}

export interface KitMessages {
  /** Sent first: who we are and the sample link (WhatsApp shows the preview with their name). */
  sample: string
  /** Sent after the link: it's only an example, we customise everything, and, for clinics, what else we make. */
  details: string
}

export function kitMessages({ key, name, link, sender }: { key: BusinessKey; name: string; link: string; sender: string }): KitMessages {
  const w = WORDS[key]
  const hi = w.doctor ? 'Hi Doctor' : 'Hi'
  return {
    sample: `${hi}, this is ${sender} from Kalvio Build. As we talked on the phone, here is the free sample website we made for ${name}:\n${link}`,
    details:
      `The sample I sent is just to give you an idea, so the photos, prices and reviews in it are examples. ` +
      `We will make your website as per your requirements, with your own photos, ${w.items} and details, and change anything you like.\n\n` +
      (w.clinic ? `We also make billing, a reception dashboard and analytics for clinics, if you need them.\n\n` : '') +
      `Please have a look and let me know what you think 🙂`,
  }
}
