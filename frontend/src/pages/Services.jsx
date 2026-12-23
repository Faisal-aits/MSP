import { PageHead } from './_parts'
import Process from '../components/Process'
import { BrokenCircle } from '../components/BrandMotifs'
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
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {c.serviceDetail.map(([title, desc, list]) => (
            <div key={title} className="border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#FFFFFF] p-6">
              <div className="flex items-center gap-2.5">
                <BrokenCircle size={18} />
                <h3 className="text-lg font-semibold text-[#000000]">{title}</h3>
              </div>
              <p className="mt-2 text-sm text-[#555555]">{desc}</p>
              <ul className={`mt-4 list-disc space-y-1 text-sm text-[#555555] marker:text-[#9A7A3F] ${isAr ? 'mr-4 pr-1 list-inside' : 'pl-4'}`}>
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
