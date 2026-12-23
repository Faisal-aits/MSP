import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import Sectors from '../components/Sectors'
import { BrokenCircle, LabelBar } from '../components/BrandMotifs'
import { useLanguage } from '../context/LanguageContext'

export default function SectorsPage() {
  const { c, t } = useLanguage()

  return (
    <>
      <PageHead
        crumb={t('sectorsCrumb')}
        path="/sectors"
        title={t('sectorsTitle')}
        intro={t('sectorsIntro')}
      />
      <Sectors />
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap grid gap-8 md:grid-cols-2">
          <div>
            <LabelBar className="mb-3" />
            <h2 className="text-3xl font-light text-[#000000]">{t('sectorsWhoTitle')}</h2>
            <Link to="/contact" className="btn btn-dark mt-6">
              <FileText size={16} />
              {t('requestQuote')}
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.audiences.map(a => (
              <li key={a} className="flex items-center gap-2.5 border border-[#E2E2E2] bg-[#F2F2F2] p-4 text-sm text-[#555555]">
                <BrokenCircle size={16} />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
