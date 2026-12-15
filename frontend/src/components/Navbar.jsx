import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function LangToggle() {
  const { lang, setLang, isAr } = useLanguage()
  const on = 'bg-[#c6a77a] text-[#111310]'
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-[#373c33] text-xs font-semibold text-[#d3d5cd]" role="group" aria-label={isAr ? 'اللغة' : 'Language'}>
      <button onClick={() => setLang('en')} aria-pressed={!isAr} className={`px-3 py-1.5 transition-colors ${!isAr ? on : 'hover:text-[#f2f0e9]'}`}>EN</button>
      <button onClick={() => setLang('ar')} aria-pressed={isAr} className={`px-3 py-1.5 transition-colors ${isAr ? on : 'hover:text-[#f2f0e9]'}`}>العربية</button>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()
  const { c, t } = useLanguage()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="hidden border-b border-[#292d26] bg-[#111310] text-[11px] text-[#aeb2a7] md:block">
        <div className="wrap flex justify-between py-1.5">
          <div className="flex gap-6">
            <span>{c.contact.phone}</span>
            <span>{c.contact.email}</span>
            <span>{c.contact.hours}</span>
          </div>
          <span className="text-[#c6a77a]">{t('cities')}</span>
        </div>
      </div>
      <div className={`border-b border-[#292d26] transition-all duration-300 ${solid ? 'bg-[#111310]/95 backdrop-blur-xl' : 'bg-[#111310]/85 backdrop-blur-md'}`}>
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link to="/" onClick={() => setOpen(false)} aria-label="MSP home" className="font-display text-xl font-bold tracking-[0.2em] text-[#c6a77a]">MSP</Link>
          <nav className="hidden gap-6 text-[13px] lg:flex">
            {c.nav.map(([l, to]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `border-b-2 pb-1 transition-colors ${isActive ? 'border-[#c6a77a] font-semibold text-[#c6a77a]' : 'border-transparent text-[#d3d5cd] hover:text-[#c6a77a]'}`}>
                {l}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:block"><LangToggle /></div>
            <Link to="/contact" className="btn btn-line hidden !py-2.5 md:inline-flex">
              <FileText size={15} />
              {t('requestQuote')}
            </Link>
            <button className="text-[#f2f0e9] lg:hidden" onClick={() => setOpen(o => !o)} aria-label={t('menu')} aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#373c33] bg-[#151813] pb-8 text-[#f2f0e9] lg:hidden"
          >
            <nav className="wrap flex flex-col pt-6">
              {c.nav.map(([l, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `border-b border-[#292d26] py-4 font-display text-2xl transition-colors ${isActive ? 'font-semibold text-[#c6a77a]' : 'text-[#f2f0e9] active:opacity-75'}`}
                >
                  {l}
                </NavLink>
              ))}
              <div className="mt-6 flex items-center gap-4">
                <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-dark">
                  <FileText size={16} />
                  {t('requestQuote')}
                </Link>
                <LangToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
