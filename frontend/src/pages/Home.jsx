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
          <h2 className="max-w-xl text-3xl md:text-5xl">{t('homeSolutionsTitle')}</h2>
          <p className="mt-4 max-w-lg text-mute">{t('homeSolutionsSub')}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.services.map(([title, desc, to]) => (
              <Link key={title} to={to} className="group border border-line bg-white/80 p-6 backdrop-blur transition-colors hover:border-ink">
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="mt-2 text-sm text-mute">{desc}</p>
                <span className="mt-4 inline-block text-sm font-semibold underline">{t('learnMore')}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <section className="relative z-10 bg-paper pt-20">
        <div className="wrap mb-10 flex items-end justify-between">
          <h2 className="text-3xl md:text-5xl">{t('homeWorkTitle')}</h2>
          <Link to="/projects" className="btn btn-line">{t('viewAllProjects')}</Link>
        </div>
        <Work />
      </section>
      <Sectors />
      <Philosophy />
    </>
  )
}
