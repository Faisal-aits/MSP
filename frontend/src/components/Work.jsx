import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

function Card({ p }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <article ref={ref} className="mb-4 md:mb-10">
      <div className="relative h-[80vh] overflow-hidden rounded-2xl bg-stone md:h-[100dvh]">
        <motion.div
          style={{ y }}
          className="absolute inset-x-0 -top-[15%] flex h-[130%] transform-gpu items-center justify-center bg-gradient-to-b from-stone to-[#d7d3c8] text-xs font-semibold text-mute will-change-transform"
        >
          {p.label}
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-paper md:p-10">
          <p className="text-xs opacity-80">{p.sector}</p>
          <h3 className="text-3xl md:text-5xl">{p.name}</h3>
          <p className="mt-1 text-sm opacity-80">{p.meta}</p>
        </div>
      </div>
    </article>
  )
}

export default function Work({ items }) {
  const { c } = useLanguage()
  const displayItems = items || c.projects

  return (
    <div className="wrap relative z-10">
      {displayItems.map((p, i) => (
        <Card key={i} p={p} />
      ))}
    </div>
  )
}
