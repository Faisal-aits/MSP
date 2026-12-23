import { Compass, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ShaderBackground from './ui/shader-background'
import InsideOut from './InsideOut'
import { SectionLabel } from './BrandMotifs'
import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  const stats = [
    [t('statEstablished'), t('statEstablishedVal')],
    [t('statOffices'), t('statOfficesVal')],
    [t('statPartners'), t('statPartnersVal')],
    [t('statScope'), t('statScopeVal')]
  ]

  return (
    <section className="relative z-10 pt-32 md:pt-44">
      <ShaderBackground />
      <div className="wrap relative z-10 grid items-center gap-10 pb-16 md:grid-cols-2">
        <div>
          <SectionLabel className="mb-5">{t('heroTagline')}</SectionLabel>
          <h1 className="text-4xl font-light leading-[1.08] text-[#000000] sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
            <InsideOut text={t('heroLine1')} as="span" />
            <br />
            <InsideOut text={t('heroLine2')} />
            <br />
            <InsideOut text={t('heroLine3')} />
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-6 max-w-md text-base leading-relaxed text-[#555555]"
          >
            {t('heroSub')}
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-dark">
              <FileText size={16} />
              {t('requestQuote')}
            </Link>
            <Link to="/projects" className="btn btn-line">
              <Compass size={16} />
              {t('exploreProjects')}
            </Link>
          </div>
        </div>
        <div className="ph aspect-[4/3] w-full whitespace-pre-line">
          {t('heroImageLabel')}
        </div>
      </div>
      <div className="relative z-10 border-y border-[#E2E2E2] bg-[#F2F2F2]/90 backdrop-blur">
        <dl className="wrap grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
          {stats.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#555555]">{k}</dt>
              <dd className="mt-1 font-display text-lg font-semibold leading-snug text-[#000000]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
