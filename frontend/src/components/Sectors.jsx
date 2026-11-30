import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function Sectors() {
  const [a, setA] = useState(0)
  const { c, t } = useLanguage()

  const activeIndex = a < c.sectors.length ? a : 0
  const activeSector = c.sectors[activeIndex] || c.sectors[0]

  return (
    <section className="relative z-10 bg-paper py-20 md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="mb-8 text-4xl md:text-5xl">{t('homeSectorsTitle')}</h2>
          <ul>
            {c.sectors.map(([heading, desc], i) => (
              <li
                key={heading}
                onMouseEnter={() => setA(i)}
                onFocus={() => setA(i)}
                tabIndex={0}
                className={`border-t border-line py-5 transition-opacity cursor-pointer ${i === activeIndex ? 'opacity-100' : 'opacity-45'}`}
              >
                <h3 className="text-2xl md:text-3xl">{heading}</h3>
                <p className="mt-1 text-sm text-mute">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="ph aspect-[4/3] self-start"
          >
            {t('sectorImage')} {activeSector ? activeSector[0] : ''}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
