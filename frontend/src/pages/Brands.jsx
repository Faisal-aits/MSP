import { useState } from 'react'
import { Building2, FileText, Lamp, LayoutGrid, SlidersHorizontal, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { LabelBar } from '../components/BrandMotifs'
import { useLanguage } from '../context/LanguageContext'

const filters = [
  ['filterAllBrands', LayoutGrid],
  ['filterArchitectural', Building2],
  ['filterDecorative', Lamp],
  ['filterOutdoor', Sun],
  ['filterControls', SlidersHorizontal],
]

export default function Brands() {
  const { t } = useLanguage()
  const [activeKey, setActiveKey] = useState('filterAllBrands')

  return (
    <>
      <PageHead
        crumb={t('brandsCrumb')}
        path="/brands"
        title={t('brandsTitle')}
        intro={t('brandsIntro')}
      />
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map(([k, Icon]) => (
              <button
                key={k}
                aria-pressed={activeKey === k}
                onClick={() => setActiveKey(k)}
                className={`btn !py-2 ${activeKey === k ? 'btn-dark' : 'btn-line'}`}
              >
                <Icon size={14} />
                {t(k)}
              </button>
            ))}
            <span className="ms-auto text-sm text-[#555555]">{t('brandsCount')}</span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="border border-[#E2E2E2] bg-[#FFFFFF] transition-colors hover:border-[#9A7A3F]">
                <div className="ph h-28 border-0">{t('brandLogoPh')}</div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#000000]">{t('brandNamePh')}</h3>
                  <p className="text-xs text-[#555555]">{t('brandMetaPh')}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#555555]">{t('brandsDisclaimer')}</p>
        </div>
      </section>
      <section className="border-t border-[#E2E2E2] bg-[#F2F2F2] py-14">
        <div className="wrap flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <LabelBar className="mb-3" />
            <h2 className="text-3xl font-light text-[#000000]">{t('brandsCtaTitle')}</h2>
            <p className="mt-2 text-[#555555]">{t('brandsCtaSub')}</p>
          </div>
          <Link to="/contact" className="btn btn-dark">
            <FileText size={16} />
            {t('requestQuote')}
          </Link>
        </div>
      </section>
    </>
  )
}
