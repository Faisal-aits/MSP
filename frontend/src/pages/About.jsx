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
          <div className="space-y-4 text-mute">
            <h2 className="text-3xl text-ink md:text-4xl">{t('aboutGapTitle')}</h2>
            <p>{t('aboutGapP1')}</p>
            <p>{t('aboutGapP2')}</p>
            <p>{t('aboutGapP3')}</p>
          </div>
        </div>
      </section>
      <section className="bg-stone/50 py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl">{t('aboutVvcTitle')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {vvc.map(([heading, items]) => (
              <div key={heading} className="bg-white p-6">
                <h3 className="mb-3 text-lg font-medium">{heading}</h3>
                <ul className="space-y-1.5 text-sm text-mute">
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
          <h2 className="mb-8 text-3xl">{t('aboutTeamTitle')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {leaders.map(([n, r], i) => (
              <div key={i}>
                <div className="ph aspect-square whitespace-pre-line">
                  {t('portraitPh')}
                </div>
                <h3 className="mt-3 text-lg">{n}</h3>
                <p className="text-sm font-medium">{r}</p>
                <p className="text-sm text-mute">{t('bioPh')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-stone/50 py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl">{t('threeCitiesTitle')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city} className="bg-white">
                <div className="ph h-36">{t('cityImgPh')}</div>
                <div className="p-5">
                  <h3 className="text-lg">{city}</h3>
                  <p className="text-sm text-mute">{addr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
