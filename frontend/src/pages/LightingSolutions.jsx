import { Link } from 'react-router-dom'
import { PageHead, Tags } from './_parts'
import { useLanguage } from '../context/LanguageContext'

export default function LightingSolutions() {
  const { c, t, isAr } = useLanguage()

  return (
    <>
      <PageHead
        crumb={t('solutionsCrumb')}
        path="/lighting-solutions"
        title={t('solutionsTitle')}
        intro={t('solutionsIntro')}
      />
      {c.solutions.map(([title, desc, tags], i) => (
        <section key={title} className="border-b border-line py-16">
          <div className={`wrap grid items-center gap-10 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <div className="ph aspect-[4/3]">
              {isAr ? 'صورة: ' : 'IMAGE: '}{title}
            </div>
            <div>
              <span className="text-xs text-mute">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-1 text-3xl md:text-4xl">{title}</h2>
              <p className="mt-3 text-mute">{desc}</p>
              <h3 className="mt-5 text-sm font-semibold">
                {i === 3 ? t('lblApplications') : t('lblTypicalProducts')}
              </h3>
              <Tags items={tags} />
              <Link to="/contact" className="btn btn-line mt-6">{t('requestQuote')}</Link>
            </div>
          </div>
        </section>
      ))}
      <section className="bg-stone/50 py-14">
        <div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl">{t('solutionsSourcingTitle')}</h2>
            <p className="mt-2 max-w-xl text-mute">{t('solutionsSourcingSub')}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/contact" className="btn btn-dark">{t('discussProject')}</Link>
            <Link to="/brands" className="btn btn-line">{t('btnViewBrands')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
