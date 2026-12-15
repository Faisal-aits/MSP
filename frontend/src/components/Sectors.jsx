import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function Sectors() {
  const [a, setA] = useState(0)
  const { c, t } = useLanguage()

  const activeIndex = a < c.sectors.length ? a : 0
  const activeSector = c.sectors[activeIndex] || c.sectors[0]

  return (
    <section className="relative z-10 border-y border-[#d4d6d1] bg-[#F5F6F4] py-20 text-[#181a16] md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="mb-8 text-4xl text-[#111310] md:text-5xl">{t('homeSectorsTitle')}</h2>
          <ul>
            {c.sectors.map(([heading, desc], i) => (
              <li
                key={heading}
                onMouseEnter={() => setA(i)}
                onFocus={() => setA(i)}
                tabIndex={0}
                className={`cursor-pointer border-t py-5 transition-all ${i === activeIndex ? 'border-[#8e704a] opacity-100' : 'border-[#d4d6d1] opacity-55 hover:opacity-85'}`}
              >
                <h3 className={`text-2xl md:text-3xl ${i === activeIndex ? 'text-[#8e704a]' : 'text-[#181a16]'}`}>{heading}</h3>
                <p className="mt-1 text-sm text-[#686c62]">{desc}</p>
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
            className="flex aspect-[4/3] items-center justify-center self-start border border-[#d4d6d1] bg-[#e9eae6] p-4 text-center text-xs font-semibold text-[#686c62]"
          >
            {t('sectorImage')} {activeSector ? activeSector[0] : ''}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
