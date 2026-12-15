import { useState } from 'react'
import { Building2, FileText, Lamp, LayoutGrid, SlidersHorizontal, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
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
      <section className="py-16">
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
            <span className="ms-auto text-sm text-[#a5a99e]">{t('brandsCount')}</span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="border border-[#373c33] bg-[#1a1d18] transition-colors hover:border-[#c6a77a]">
                <div className="ph h-28 border-0">{t('brandLogoPh')}</div>
                <div className="p-4">
                  <h3 className="font-medium text-[#f2f0e9]">{t('brandNamePh')}</h3>
                  <p className="text-xs text-[#a5a99e]">{t('brandMetaPh')}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#a5a99e]">{t('brandsDisclaimer')}</p>
        </div>
      </section>
      <section className="border-t border-[#373c33] bg-[#1a1d18] py-14">
        <div className="wrap flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl text-[#f2f0e9]">{t('brandsCtaTitle')}</h2>
            <p className="mt-2 text-[#a5a99e]">{t('brandsCtaSub')}</p>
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
