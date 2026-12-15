import { Compass, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ShaderBackground from './ui/shader-background'
import InsideOut from './InsideOut'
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
          <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#c6a77a]">
            <span className="inline-block h-px w-8 bg-[#c6a77a]" aria-hidden="true" />
            <span>{t('heroTagline')}</span>
          </p>
          <h1 className="text-4xl font-medium leading-[1.08] text-[#f2f0e9] sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
            <InsideOut text={t('heroLine1')} as="span" />
            <br />
            <InsideOut text={t('heroLine2')} />
            <br />
            <InsideOut text={t('heroLine3')} className="text-[#c6a77a]" />
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-6 max-w-md text-base leading-relaxed text-[#b9bdb3]"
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
      <div className="relative z-10 border-y border-[#373c33] bg-[#1a1d18]/90 backdrop-blur">
        <dl className="wrap grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
          {stats.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-[0.12em] text-[#aeb2a7]">{k}</dt>
              <dd className="mt-1 font-display text-lg font-semibold leading-snug text-[#c6a77a]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
