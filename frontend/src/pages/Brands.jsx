import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'

const filterKeys = ['filterAllBrands', 'filterArchitectural', 'filterDecorative', 'filterOutdoor', 'filterControls']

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
            {filterKeys.map(k => (
              <button
                key={k}
                aria-pressed={activeKey === k}
                onClick={() => setActiveKey(k)}
                className={`btn !py-2 ${activeKey === k ? 'btn-dark' : 'btn-line'}`}
              >
                {t(k)}
              </button>
            ))}
            <span className="ms-auto text-sm text-mute">{t('brandsCount')}</span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="border border-line bg-white">
                <div className="ph h-28 border-0">{t('brandLogoPh')}</div>
                <div className="p-4">
                  <h3 className="font-medium">{t('brandNamePh')}</h3>
                  <p className="text-xs text-mute">{t('brandMetaPh')}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-mute">{t('brandsDisclaimer')}</p>
        </div>
      </section>
      <section className="bg-stone/50 py-14">
        <div className="wrap flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl">{t('brandsCtaTitle')}</h2>
            <p className="mt-2 text-mute">{t('brandsCtaSub')}</p>
          </div>
          <Link to="/contact" className="btn btn-dark">{t('requestQuote')}</Link>
        </div>
      </section>
    </>
  )
}
