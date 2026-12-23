import { Award, FileText, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead, Tags } from './_parts'
import { BrokenCircle, LabelBar } from '../components/BrandMotifs'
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
        <section key={title} className={`border-b border-[#E2E2E2] py-16 ${i % 2 ? 'bg-[#F2F2F2]' : 'bg-[#FFFFFF]'}`}>
          <div className={`wrap grid items-center gap-10 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <div className="ph aspect-[4/3]">
              {isAr ? 'صورة: ' : 'IMAGE: '}{title}
            </div>
            <div>
              <LabelBar className="mb-2.5" />
              <div className="flex items-center gap-2">
                <BrokenCircle size={18} />
                <span className="text-xs font-semibold text-[#9A7A3F]">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="mt-2 text-3xl font-light text-[#000000] md:text-4xl">{title}</h2>
              <p className="mt-3 text-[#555555]">{desc}</p>
              <h3 className="mt-5 text-sm font-semibold text-[#000000]">
                {i === 3 ? t('lblApplications') : t('lblTypicalProducts')}
              </h3>
              <Tags items={tags} />
              <Link to="/contact" className="btn btn-line mt-6">
                <FileText size={16} />
                {t('requestQuote')}
              </Link>
            </div>
          </div>
        </section>
      ))}
      <section className="bg-[#FFFFFF] py-14">
        <div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <LabelBar className="mb-3" />
            <h2 className="text-3xl font-light text-[#000000]">{t('solutionsSourcingTitle')}</h2>
            <p className="mt-2 max-w-xl text-[#555555]">{t('solutionsSourcingSub')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-dark">
              <MessageSquare size={16} />
              {t('discussProject')}
            </Link>
            <Link to="/brands" className="btn btn-line">
              <Award size={16} />
              {t('btnViewBrands')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
