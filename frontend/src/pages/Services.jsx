import { PageHead } from './_parts'
import Process from '../components/Process'
import { useLanguage } from '../context/LanguageContext'

export default function Services() {
  const { c, t, isAr } = useLanguage()

  return (
    <>
      <PageHead
        crumb={t('servicesCrumb')}
        path="/services"
        title={t('servicesTitle')}
        intro={t('servicesIntro')}
      />
      <section className="py-16">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {c.serviceDetail.map(([title, desc, list]) => (
            <div key={title} className="border border-line bg-white p-6">
              <h3 className="text-lg font-medium">{title}</h3>
              <p className="mt-2 text-sm text-mute">{desc}</p>
              <ul className={`mt-4 list-disc space-y-1 text-sm text-mute ${isAr ? 'mr-4 pr-1 list-inside' : 'pl-4'}`}>
                {list.map(x => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Process steps={c.enquiryProcess} title={t('servicesProcessTitle')} />
    </>
  )
}
