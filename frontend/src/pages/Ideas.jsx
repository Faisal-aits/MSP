import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'

const filterKeys = ['filterAll', 'filterHospitality', 'filterResidential', 'filterCommercial', 'filterDevelopments']

export default function Ideas() {
  const { c, t, isAr } = useLanguage()
  const [activeKey, setActiveKey] = useState('filterAll')
  const items = [...c.projects, ...c.projects]

  const featuredMeta = [
    [t('lblClient'), t('valClient')],
    [t('lblLocation'), t('valLocation')],
    [t('lblScope'), t('valScope')],
    [t('lblBrands'), t('valBrands')],
    [t('lblYear'), t('valYear')]
  ]

  return (
    <>
      <PageHead
        crumb={t('projectsCrumb')}
        path="/projects"
        title={t('projectsTitle')}
        intro={t('projectsIntro')}
      />
      <section className="py-16">
        <div className="wrap">
          <div className="grid border border-line bg-white md:grid-cols-[1.2fr_1fr]">
            <div className="ph min-h-[300px] whitespace-pre-line">
              {t('featuredPhotoPh')}
            </div>
            <div className="p-8">
              <p className="text-xs text-mute">{t('featuredBadge')}</p>
              <h2 className="mt-2 text-3xl">{t('featuredName')}</h2>
              <p className="mt-3 text-sm text-mute">{t('featuredDesc')}</p>
              <dl className="mt-5 grid grid-cols-[80px_1fr] gap-2 text-sm">
                {featuredMeta.map(([k, v]) => [
                  <dt key={k} className="text-mute">{k}</dt>,
                  <dd key={k + 'v'}>{v}</dd>
                ])}
              </dl>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist">
            {filterKeys.map(k => (
              <button
                key={k}
                role="tab"
                aria-selected={activeKey === k}
                onClick={() => setActiveKey(k)}
                className={`btn !py-2 ${activeKey === k ? 'btn-dark' : 'btn-line'}`}
              >
                {t(k)}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {items.map((p, i) => (
              <div key={i}>
                <div className="ph aspect-[4/3]">{p.label}</div>
                <p className="mt-3 text-xs text-mute">{p.sector}</p>
                <h3 className="text-lg">{p.name}</h3>
                <p className="text-sm text-mute">{p.meta}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-mute">{t('projectsDisclaimer')}</p>
        </div>
      </section>
      <section className="bg-stone/50 py-14">
        <div className="wrap">
          <h2 className="mb-6 text-xs font-semibold text-mute">{t('clientsServedTitle')}</h2>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="ph h-16">{t('clientLogoPh')}</div>
            ))}
          </div>
          <div className="mt-10 flex items-center justify-between border-t border-line pt-8">
            <h2 className="text-2xl">{t('haveProjectTitle')}</h2>
            <Link to="/contact" className="btn btn-dark">{t('discussProject')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
