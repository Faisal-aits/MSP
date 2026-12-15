import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import Sectors from '../components/Sectors'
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
      <section className="border-t border-[#373c33] bg-[#1a1d18] py-16">
        <div className="wrap grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl text-[#f2f0e9]">{t('sectorsWhoTitle')}</h2>
            <Link to="/contact" className="btn btn-dark mt-6">
              <FileText size={16} />
              {t('requestQuote')}
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.audiences.map(a => (
              <li key={a} className="border border-[#373c33] bg-[#22261f] p-4 text-sm text-[#f2f0e9]">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
