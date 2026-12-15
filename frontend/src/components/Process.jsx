import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function Process({ steps, title }) {
  const { c, t } = useLanguage()
  const displaySteps = steps || c.process
  const displayTitle = title || t('homeProcessTitle')

  return (
    <section className="relative z-10 border-y border-[#373c33] bg-[#1a1d18] py-20">
      <div className="wrap">
        <h2 className="max-w-2xl text-3xl text-[#f2f0e9] md:text-5xl">{displayTitle}</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {displaySteps.map(([t, d], i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border-t-2 border-[#c6a77a] bg-[#22261f] p-5"
            >
              <span className="text-xs font-semibold text-[#c6a77a]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-medium text-[#f2f0e9]">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a5a99e]">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
