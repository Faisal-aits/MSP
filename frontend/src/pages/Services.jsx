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
            <div key={title} className="border border-[#373c33] border-t-2 border-t-[#c6a77a] bg-[#1a1d18] p-6">
              <h3 className="text-lg font-medium text-[#f2f0e9]">{title}</h3>
              <p className="mt-2 text-sm text-[#a5a99e]">{desc}</p>
              <ul className={`mt-4 list-disc space-y-1 text-sm text-[#b9bdb3] marker:text-[#c6a77a] ${isAr ? 'mr-4 pr-1 list-inside' : 'pl-4'}`}>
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
