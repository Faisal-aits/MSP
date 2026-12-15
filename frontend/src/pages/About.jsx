import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { c, t, isAr } = useLanguage()

  const vvc = [
    [t('lblVision'), t('visionItems')],
    [t('lblValues'), t('valuesItems')],
    [t('lblCapabilities'), t('capabilitiesItems')]
  ]

  const partnerName = isAr ? '[اسم الشريك]' : '[Partner name]'
  const leaders = [
    [t('ceoName'), t('ceoRole')],
    [partnerName, t('coFounderRole')],
    [partnerName, t('coFounderRole')]
  ]

  return (
    <>
      <PageHead
        crumb={t('aboutCrumb')}
        path="/about"
        title={t('aboutHeadTitle')}
        intro={t('aboutHeadIntro')}
      />
      <section className="py-20">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div className="ph aspect-square whitespace-pre-line">
            {t('aboutImgPh')}
          </div>
          <div className="space-y-4 text-[#a5a99e]">
            <h2 className="text-3xl text-[#f2f0e9] md:text-4xl">{t('aboutGapTitle')}</h2>
            <p>{t('aboutGapP1')}</p>
            <p>{t('aboutGapP2')}</p>
            <p>{t('aboutGapP3')}</p>
          </div>
        </div>
      </section>
      <section className="border-y border-[#373c33] bg-[#1a1d18] py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl text-[#f2f0e9]">{t('aboutVvcTitle')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {vvc.map(([heading, items]) => (
              <div key={heading} className="border-t-2 border-[#c6a77a] bg-[#22261f] p-6">
                <h3 className="mb-3 text-lg font-medium text-[#f2f0e9]">{heading}</h3>
                <ul className="space-y-1.5 text-sm text-[#a5a99e]">
                  {items.map(x => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="wrap">
          <h2 className="mb-8 text-3xl text-[#f2f0e9]">{t('aboutTeamTitle')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {leaders.map(([n, r], i) => (
              <div key={i}>
                <div className="ph aspect-square whitespace-pre-line">
                  {t('portraitPh')}
                </div>
                <h3 className="mt-3 text-lg text-[#f2f0e9]">{n}</h3>
                <p className="text-sm font-medium text-[#c6a77a]">{r}</p>
                <p className="text-sm text-[#a5a99e]">{t('bioPh')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#373c33] bg-[#1a1d18] py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl text-[#f2f0e9]">{t('threeCitiesTitle')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city} className="border border-[#373c33] bg-[#22261f]">
                <div className="ph h-36 border-0">{t('cityImgPh')}</div>
                <div className="p-5">
                  <h3 className="text-lg text-[#f2f0e9]">{city}</h3>
                  <p className="text-sm text-[#a5a99e]">{addr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
