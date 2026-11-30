import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function Preloader({ onDone }) {
  const { t } = useLanguage()

  useEffect(() => {
    const a = setTimeout(onDone, 1900)
    const b = setTimeout(onDone, 3200) // absolute fail-safe: never hang on the preloader
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])

  return (
    <motion.div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink text-paper" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <div className="text-center">
        <motion.div initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.25em' }} transition={{ duration: 1.2 }} className="font-display text-5xl font-semibold md:text-7xl">MSP</motion.div>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.6, ease: 'easeInOut' }} className="mx-auto mt-5 h-px w-40 origin-left bg-paper/70" />
        <p className="mt-4 text-xs text-paper/60">{t('preloaderSubtitle')}</p>
      </div>
    </motion.div>
  )
}
