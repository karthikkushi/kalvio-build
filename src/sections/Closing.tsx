import { useYesLink } from '../lib/actions'
import { WhatsAppIcon } from '../components/Icon'
import { RequestForm } from '../components/RequestForm'
import { FROM_PRICE, US_MONTHLY, inr } from '../config/pricing'
import { SITE } from '../config/site'
import { UI, t } from '../i18n/strings'
import { useDemo } from '../lib/demo'

/** Kalvio Build's sign-off after the sample. Same brand look in every theme. */
export function Closing() {
  const { lang, name, area, city, personalised, preset } = useDemo()
  const price = inr(FROM_PRICE)
  const yes = useYesLink()
  return (
    <section id="get-this" aria-labelledby="closing-title" className="bg-[#14121f] text-white">
      <div className="wrap py-16 text-center lg:py-24">
        <p data-p="closing-eyebrow" className="text-sm font-semibold tracking-[0.12em] text-[#c9c3ff] uppercase">
          {personalised ? `Made for ${name}` : 'Like this for your shop?'}
        </p>
        <h2 id="closing-title" className="mx-auto mt-3 max-w-2xl font-['Outfit',sans-serif] text-[2.1rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
          {t(UI.closingTitle, lang)}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">{preset.region === 'US' ? t(UI.closingBodyUS, lang, { price: US_MONTHLY }) : t(UI.closingBody, lang, { price })}</p>
        <a href={yes} data-p-href="yes" target="_blank" rel="noopener" className="btn btn-wa mt-8 min-h-14 px-8 text-lg">
          <WhatsAppIcon size={22} /> {t(UI.closingCta, lang)}
        </a>
        {/* Owners who made this sample themselves are strangers to us: without a number we never know they were here. */}
        <div className="mx-auto mt-10 max-w-xl border-t border-white/15 pt-8">
          <h3 className="mb-5 font-['Outfit',sans-serif] text-2xl font-bold">{t(UI.closingForm, lang)}</h3>
          <RequestForm
            shop={personalised ? name : undefined}
            category={preset.key}
            area={personalised ? area : undefined}
            city={personalised ? city : undefined}
            country={preset.region}
            message={personalised ? 'Likes this sample, please call' : `Saw the ${preset.label.toLowerCase()} sample, please call`}
            button={t(UI.closingFormCta, lang)}
          />
        </div>
        <p className="mt-10 text-sm text-white/70">
          Kalvio Build · {SITE.whatsappDisplay} · {SITE.city}
        </p>
      </div>
    </section>
  )
}
