import { FROM_PRICE, US_MONTHLY, inr } from '../config/pricing'
import { SITE } from '../config/site'
import type { BusinessKey } from './types'

/**
 * Kalvio Build's own page for each kind of business: /websites/<slug>. Written for owners who search
 * "website for dental clinic Bangalore". Every page needs its own words: Google ignores copies of one page.
 */
export interface Sector {
  key: BusinessKey
  slug: string
  /** "Websites for dental clinics in Bengaluru" */
  plural: string
  /** On the signboard before a name is typed: "Your clinic’s". */
  board: string
  /** An example shop name for the form. */
  example: string
  /** "What patients ask before they book" */
  title: string
  /** A customer's question, and how the website answers it. */
  asks: { q: string; a: string }[]
}

export const SECTORS: Sector[] = [
  {
    key: 'dentist',
    slug: 'dental-clinics',
    plural: 'dental clinics',
    board: 'Your clinic’s',
    example: 'Asha Dental Care',
    title: 'What patients ask before they book a dentist',
    asks: [
      { q: 'How much is a root canal?', a: 'Your treatments with starting prices, so fewer calls end at “I’ll think about it”.' },
      { q: 'Will it hurt?', a: 'A few calm lines on how you treat, next to your real Google reviews.' },
      { q: 'Can I come this evening?', a: 'Morning and evening timings, and a booking request that reaches your WhatsApp.' },
      { q: 'Who is the doctor?', a: 'Your photo, degree and years of practice.' },
    ],
  },
  {
    key: 'dermatologist',
    slug: 'skin-clinics',
    plural: 'skin and hair clinics',
    board: 'Your clinic’s',
    example: 'Asha Skin & Hair Clinic',
    title: 'What patients ask before they choose a skin clinic',
    asks: [
      { q: 'Do you treat my problem?', a: 'Acne, hair fall, pigmentation: each concern with a short, plain explanation.' },
      { q: 'Is it a real dermatologist?', a: 'The doctor’s name, degree and photo, where nobody can miss them.' },
      { q: 'What does a session cost?', a: 'Consultation and session prices, or “from” prices if they vary.' },
      { q: 'Can I ask in private?', a: 'A WhatsApp button, so patients can write what they won’t say on a call.' },
    ],
  },
  {
    key: 'clinic',
    slug: 'clinics',
    plural: 'family clinics',
    board: 'Your clinic’s',
    example: 'Asha Family Clinic',
    title: 'What families ask before they visit a clinic',
    asks: [
      { q: 'Is the doctor in now?', a: 'Today’s timings at the top, with Sunday and holiday hours.' },
      { q: 'Do you see children?', a: 'Your specialities in plain words: fever, vaccinations, BP, diabetes.' },
      { q: 'What is the consultation fee?', a: 'One clear line, so nobody has to ask at the desk.' },
      { q: 'Where exactly are you?', a: 'A Directions button that opens Google Maps at your door.' },
    ],
  },
  {
    key: 'physio',
    slug: 'physiotherapy-clinics',
    plural: 'physiotherapy clinics',
    board: 'Your clinic’s',
    example: 'Asha Physiotherapy',
    title: 'What patients ask before they start physiotherapy',
    asks: [
      { q: 'Can you help my back pain?', a: 'The conditions you treat, in the words patients use.' },
      { q: 'How many sessions will I need?', a: 'How a usual course goes, from first check to last session.' },
      { q: 'Do you come home?', a: 'Home visits and the areas you cover, if you offer them.' },
      { q: 'What does it cost?', a: 'Price per session and per package, before they call.' },
    ],
  },
  {
    key: 'eye_clinic',
    slug: 'eye-clinics-opticals',
    plural: 'eye clinics and opticals',
    board: 'Your shop’s',
    example: 'Asha Opticals',
    title: 'What customers ask before they buy glasses',
    asks: [
      { q: 'Is the eye test free?', a: 'Your eye test, its price and how long it takes.' },
      { q: 'What do glasses cost with lenses?', a: 'Frame and lens prices together, not a surprise at the counter.' },
      { q: 'Which brands do you have?', a: 'Photos of your frames, taken on your phone.' },
      { q: 'How soon will they be ready?', a: 'Your usual delivery time, and a WhatsApp button to ask if they’re done.' },
    ],
  },
  {
    key: 'vet',
    slug: 'pet-clinics',
    plural: 'pet clinics',
    board: 'Your clinic’s',
    example: 'Asha Pet Clinic',
    title: 'What pet owners ask before they come',
    asks: [
      { q: 'My dog is sick. Are you open?', a: 'Timings and a Call button they can reach with one thumb.' },
      { q: 'What vaccines are due, and what do they cost?', a: 'Your vaccination list with prices.' },
      { q: 'Do you treat cats and birds too?', a: 'The animals and problems you see, at a glance.' },
      { q: 'Do you do grooming or surgery?', a: 'Every service on one page, with a photo of the vet.' },
    ],
  },
  {
    key: 'salon_beauty',
    slug: 'salons-bridal-studios',
    plural: 'salons and bridal studios',
    board: 'Your salon’s',
    example: 'Asha Beauty Studio',
    title: 'What customers ask before they choose a salon',
    asks: [
      { q: 'Can I see your bridal work?', a: 'A gallery of your own looks, easier to browse than Instagram.' },
      { q: 'What does bridal makeup cost?', a: 'Your packages side by side, with what each one includes.' },
      { q: 'Are you free on my date?', a: 'A form that asks for the date and sends it to your WhatsApp.' },
      { q: 'Do you come to the venue?', a: 'Home and venue service, and the areas you travel to.' },
    ],
  },
  {
    key: 'gym_fitness',
    slug: 'gyms-fitness-studios',
    plural: 'gyms and fitness studios',
    board: 'Your gym’s',
    example: 'Asha Fitness Studio',
    title: 'What people ask before they join a gym',
    asks: [
      { q: 'What are the fees?', a: 'Monthly, quarterly and yearly plans in one clear table.' },
      { q: 'Can I try it first?', a: 'A free-trial button that sends their name to your WhatsApp.' },
      { q: 'When are the classes?', a: 'Your weekly timetable, with morning and evening batches.' },
      { q: 'What does it look like inside?', a: 'Photos of your floor, machines and trainers.' },
    ],
  },
  {
    key: 'pet_shop',
    slug: 'pet-shops',
    plural: 'pet shops and groomers',
    board: 'Your pet shop’s',
    example: 'Asha Pet Store',
    title: 'What pet owners ask before they visit a pet shop',
    asks: [
      { q: 'Do you have my dog’s food?', a: 'The brands you stock, so they come to you and not to an app.' },
      { q: 'What does grooming cost?', a: 'Grooming prices by size of dog.' },
      { q: 'Do you deliver?', a: 'Your delivery areas, and an order button that opens WhatsApp.' },
      { q: 'When can I bring him in?', a: 'Timings and a request form for grooming slots.' },
    ],
  },
  {
    key: 'jewellery',
    slug: 'jewellery-shops',
    plural: 'jewellery shops',
    board: 'Your showroom’s',
    example: 'Asha Jewellers',
    title: 'What families ask before they visit a jeweller',
    asks: [
      { q: 'What is today’s gold rate?', a: 'A gold-rate board on your site, in the Premium plan.' },
      { q: 'Is it hallmarked?', a: 'Your BIS hallmark and HUID promise, stated clearly.' },
      { q: 'What are the making charges?', a: 'How you calculate them, so there are no doubts at the counter.' },
      { q: 'Can I see designs first?', a: 'A gallery by type, with a WhatsApp button to ask for the price.' },
    ],
  },
  {
    key: 'clothing',
    slug: 'saree-shops-boutiques',
    plural: 'saree shops and boutiques',
    board: 'Your boutique’s',
    example: 'Asha Silks',
    title: 'What customers ask before they visit a boutique',
    asks: [
      { q: 'What is new this season?', a: 'Your latest collection in photos, with a festival offer on top.' },
      { q: 'What is the price range?', a: 'Starting prices for each collection.' },
      { q: 'Do you stitch blouses?', a: 'Stitching and alterations, with the usual delivery time.' },
      { q: 'Can you send me photos?', a: 'A WhatsApp button that already says which piece they liked.' },
    ],
  },
  {
    key: 'furniture_home',
    slug: 'furniture-shops',
    plural: 'furniture and home decor shops',
    board: 'Your showroom’s',
    example: 'Asha Furniture',
    title: 'What customers ask before they buy furniture',
    asks: [
      { q: 'Can you make it to my size?', a: 'Custom work explained: sizes, wood, fabric and time.' },
      { q: 'What does a sofa cost?', a: 'Starting prices by room, so serious buyers walk in.' },
      { q: 'Do you deliver and fit it?', a: 'Delivery areas, charges and fitting.' },
      { q: 'Can I see your work?', a: 'Photos of real rooms you have furnished.' },
    ],
  },
  {
    key: 'restaurant_cafe',
    slug: 'restaurants-cafes',
    plural: 'restaurants and cafes',
    board: 'Your restaurant’s',
    example: 'Asha Kitchen',
    title: 'What people ask before they pick a place to eat',
    asks: [
      { q: 'What is on the menu?', a: 'A menu that opens as a page, not a blurry photo or a slow PDF.' },
      { q: 'Is it pure veg?', a: 'Said once, clearly, at the top.' },
      { q: 'Can we get a table for eight?', a: 'A table request that reaches you on WhatsApp.' },
      { q: 'Are you open now?', a: 'Lunch and dinner timings, and directions to your door.' },
    ],
  },
  {
    key: 'bakery_sweets',
    slug: 'bakeries-sweet-shops',
    plural: 'bakeries and sweet shops',
    board: 'Your bakery’s',
    example: 'Asha Bakery & Sweets',
    title: 'What customers ask before they order a cake',
    asks: [
      { q: 'Can I get a cake by this evening?', a: 'How much notice you need, stated clearly.' },
      { q: 'Do you make eggless?', a: 'Eggless and sugar-free marked on each item.' },
      { q: 'What does one kilo cost?', a: 'Cakes and sweets with prices by weight.' },
      { q: 'Can I order sweets for a function?', a: 'Bulk orders through a WhatsApp message that is already written.' },
    ],
  },
  {
    key: 'tuition',
    slug: 'tuition-centres',
    plural: 'tuition centres and classes',
    board: 'Your centre’s',
    example: 'Asha Tuition Centre',
    title: 'What parents ask before they join a tuition centre',
    asks: [
      { q: 'Which classes and boards?', a: 'Classes, subjects and boards on one screen.' },
      { q: 'How many children in a batch?', a: 'Your batch size and timings, side by side.' },
      { q: 'What are the fees?', a: 'Fees by class, or a button to ask on WhatsApp.' },
      { q: 'Can my child try one class?', a: 'A demo-class form that sends you the child’s class and subject.' },
    ],
  },
  {
    key: 'events_photo',
    slug: 'wedding-photographers',
    plural: 'wedding photographers',
    board: 'Your studio’s',
    example: 'Asha Wedding Studio',
    title: 'What couples ask before they book a photographer',
    asks: [
      { q: 'Can we see a full wedding?', a: 'Your best work in a gallery that opens fast on a phone.' },
      { q: 'Are you free on our date?', a: 'A date request that reaches your WhatsApp with the venue.' },
      { q: 'What is in the package?', a: 'Packages with hours, albums and video, and starting prices.' },
      { q: 'When do we get the photos?', a: 'Your usual delivery time, so nobody has to chase you.' },
    ],
  },
  {
    key: 'home_services',
    slug: 'home-services-usa',
    plural: 'plumbers, electricians and home services',
    board: 'Your company’s',
    example: 'Peak Plumbing Co',
    title: 'What homeowners ask before they call',
    asks: [
      { q: 'Can someone come today?', a: 'Your hours and a tap-to-call button at the top of every screen.' },
      { q: 'Are you licensed and insured?', a: 'Your license number, where people look for it.' },
      { q: 'Do you serve my area?', a: 'The towns and zip codes you cover.' },
      { q: 'What will it cost?', a: 'A quote form that reaches you by text, with the job described.' },
    ],
  },
]

export const sectorBySlug = (slug: string | undefined) => SECTORS.find((s) => s.slug === slug)

export const isUs = (s: Sector) => s.key === 'home_services'

export function sectorMeta(s: Sector) {
  const where = isUs(s) ? 'the USA' : SITE.city
  return {
    title: `Websites for ${s.plural} in ${where} | Kalvio Build`,
    description: `Websites for ${s.plural}. See yours before you pay: type your name and it opens in a minute, free. Live in ${SITE.delivery}, ${isUs(s) ? `${US_MONTHLY} a month, no setup fee` : `from ${inr(FROM_PRICE)}, one-time`}.`,
  }
}
