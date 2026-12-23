import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

const CLOSE_EASE = [0.4, 0, 0.2, 1]
const ENTER_EASE = [0.22, 1, 0.36, 1]

function CollapsePart({ text, collapsed }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{
        width: collapsed ? 0 : 'auto',
        opacity: collapsed ? 0 : 1,
      }}
      transition={{
        width: { duration: 1.2, ease: CLOSE_EASE },
        opacity: { duration: 1.1, ease: 'linear' },
      }}
      style={
        collapsed
          ? {
              maskImage: 'linear-gradient(90deg, #000 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, #000 70%, transparent 100%)',
            }
          : undefined
      }
      className="inline-block overflow-hidden whitespace-nowrap align-baseline"
    >
      {text}
    </motion.span>
  )
}

function WordGap({ width }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{ width }}
      transition={{ duration: 1.2, ease: CLOSE_EASE }}
      className="inline-block"
    />
  )
}

export default function Preloader({ onDone }) {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [collapsed, setCollapsed] = useState(Boolean(reduceMotion))
  const [fitScale, setFitScale] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 640 ? 0.36 : 0.5))

  const rowRef = useRef(null)
  const collapsedRef = useRef(collapsed)
  collapsedRef.current = collapsed

  useLayoutEffect(() => {
    if (reduceMotion) return

    const updateFitScale = () => {
      if (collapsedRef.current) return
      const row = rowRef.current
      if (!row || !row.offsetWidth) return
      const maxWidth = Math.max(240, window.innerWidth - 48)
      const next = Math.min(0.52, maxWidth / row.offsetWidth)
      setFitScale(Number(next.toFixed(3)))
    }

    updateFitScale()
    let active = true
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) updateFitScale()
      })
    }
    window.addEventListener('resize', updateFitScale)
    return () => {
      active = false
      window.removeEventListener('resize', updateFitScale)
    }
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) {
      setCollapsed(true)
      const done = setTimeout(onDone, 700)
      return () => clearTimeout(done)
    }

    const collapseTimer = setTimeout(() => setCollapsed(true), 1400)
    const doneTimer = setTimeout(onDone, 3150)
    const failsafeTimer = setTimeout(onDone, 4600) // absolute fail-safe: never hang on the preloader
    return () => {
      clearTimeout(collapseTimer)
      clearTimeout(doneTimer)
      clearTimeout(failsafeTimer)
    }
  }, [onDone, reduceMotion])

  const wordGap = collapsed ? '0.24em' : '0.32em'

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#000000] px-5 text-[#FFFFFF]"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-center text-center">
        {reduceMotion ? (
          <div
            dir="ltr"
            aria-label="Modern Specialties for Projects (MSP)"
            className="font-display text-5xl font-semibold tracking-[0.24em] leading-none md:text-7xl"
          >
            MSP
          </div>
        ) : (
          <motion.div
            ref={rowRef}
            dir="ltr"
            aria-label="Modern Specialties for Projects (MSP)"
            initial={{ opacity: 0, y: 8, scale: fitScale * 0.94 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: collapsed ? 1 : fitScale,
            }}
            transition={{
              opacity: { duration: 0.55, ease: 'easeOut' },
              y: { duration: 0.55, ease: ENTER_EASE },
              scale: { duration: collapsed ? 1.2 : 0.65, ease: collapsed ? CLOSE_EASE : ENTER_EASE },
            }}
            className="flex origin-center items-baseline justify-center whitespace-nowrap font-display text-5xl font-semibold leading-none will-change-transform md:text-7xl"
          >
            <span>M</span>
            <CollapsePart text="odern" collapsed={collapsed} />
            <WordGap width={wordGap} />
            <span>S</span>
            <CollapsePart text="pecialties" collapsed={collapsed} />
            <WordGap width={wordGap} />
            <CollapsePart text="for" collapsed={collapsed} />
            <WordGap width={collapsed ? 0 : '0.32em'} />
            <span>P</span>
            <CollapsePart text="rojects" collapsed={collapsed} />
          </motion.div>
        )}

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: reduceMotion || collapsed ? 1 : 0.35 }}
          transition={{ duration: 1.1, ease: CLOSE_EASE }}
          className="mx-auto mt-5 h-[2px] w-16 origin-center bg-[#C9A464]"
        />

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: reduceMotion || collapsed ? 1 : 0, y: reduceMotion || collapsed ? 0 : 6 }}
          transition={{ duration: 0.45, delay: collapsed ? 0.75 : 0, ease: 'easeOut' }}
          className="mt-4 text-xs tracking-wider text-[#BDBDBD]"
        >
          {t('preloaderSubtitle')}
        </motion.p>
      </div>
    </motion.div>
  )
}
