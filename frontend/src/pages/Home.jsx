import { LayoutGrid } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Sectors from '../components/Sectors'
import Process from '../components/Process'
import Philosophy from '../components/Philosophy'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { c, t } = useLanguage()

  return (
    <>
      <SEO path="/" description={t('seoDefaultDesc')} />
      <Hero />
      <section className="relative z-10 py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-xl text-3xl text-[#f2f0e9] md:text-5xl">{t('homeSolutionsTitle')}</h2>
          <p className="mt-4 max-w-lg text-[#a5a99e]">{t('homeSolutionsSub')}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.services.map(([title, desc, to]) => (
              <Link key={title} to={to} className="group border border-[#373c33] bg-[#1a1d18]/90 p-6 backdrop-blur transition-colors hover:border-[#c6a77a]">
                <h3 className="text-lg font-medium text-[#f2f0e9]">{title}</h3>
                <p className="mt-2 text-sm text-[#aeb2a7]">{desc}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#c6a77a] underline decoration-[#c6a77a]/60 underline-offset-4">{t('learnMore')}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <section className="relative z-10 bg-[#111310] pb-16 pt-20 md:pb-24">
        <div className="wrap mb-10 flex items-end justify-between">
          <h2 className="text-3xl text-[#f2f0e9] md:text-5xl">{t('homeWorkTitle')}</h2>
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
