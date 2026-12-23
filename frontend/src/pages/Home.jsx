import { LayoutGrid } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Sectors from '../components/Sectors'
import Process from '../components/Process'
import Philosophy from '../components/Philosophy'
import { BrokenCircle, LabelBar } from '../components/BrandMotifs'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { c, t } = useLanguage()

  return (
    <>
      <SEO path="/" description={t('seoDefaultDesc')} />
      <Hero />
      <section className="relative z-10 bg-[#FFFFFF] py-20 md:py-28">
        <div className="wrap">
          <LabelBar className="mb-3" />
          <h2 className="max-w-xl text-3xl font-light text-[#000000] md:text-5xl">{t('homeSolutionsTitle')}</h2>
          <p className="mt-4 max-w-lg text-[#555555]">{t('homeSolutionsSub')}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.services.map(([title, desc, to]) => (
              <Link key={title} to={to} className="group border border-[#E2E2E2] bg-[#FFFFFF] p-6 transition-colors hover:border-[#9A7A3F]">
                <div className="flex items-center gap-2.5">
                  <BrokenCircle size={18} />
                  <h3 className="text-lg font-semibold text-[#000000]">{title}</h3>
                </div>
                <p className="mt-2.5 text-sm text-[#555555]">{desc}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#9A7A3F] underline decoration-[#9A7A3F]/60 underline-offset-4">{t('learnMore')}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <section className="relative z-10 bg-[#FFFFFF] pb-16 pt-20 md:pb-24">
        <div className="wrap mb-10 flex items-end justify-between gap-4">
          <div>
            <LabelBar className="mb-3" />
            <h2 className="text-3xl font-light text-[#000000] md:text-5xl">{t('homeWorkTitle')}</h2>
          </div>
          <Link to="/projects" className="btn btn-line">
            <LayoutGrid size={16} />
            {t('viewAllProjects')}
          </Link>
        </div>
        <Work />
      </section>
      <Sectors />
      <Philosophy />
    </>
  )
}
