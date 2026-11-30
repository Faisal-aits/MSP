import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function LangToggle({ dark }) {
  const { lang, setLang, isAr } = useLanguage()
  const on = dark ? 'bg-paper text-ink' : 'bg-ink text-paper'
  return (
    <div className={`inline-flex overflow-hidden rounded-full border text-xs font-semibold ${dark ? 'border-paper/40' : 'border-ink'}`} role="group" aria-label={isAr ? 'اللغة' : 'Language'}>
      <button onClick={() => setLang('en')} aria-pressed={!isAr} className={`px-3 py-1.5 transition-colors ${!isAr ? on : ''}`}>EN</button>
      <button onClick={() => setLang('ar')} aria-pressed={isAr} className={`px-3 py-1.5 transition-colors ${isAr ? on : ''}`}>العربية</button>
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
      <div className="hidden bg-ink text-[11px] text-paper/80 md:block">
        <div className="wrap flex justify-between py-1.5">
          <div className="flex gap-6">
            <span>{c.contact.phone}</span>
            <span>{c.contact.email}</span>
            <span>{c.contact.hours}</span>
          </div>
          <span>{t('cities')}</span>
        </div>
      </div>
      <div className={`transition-all duration-300 ${solid ? 'bg-white/85 shadow-[0_1px_0_#d9d9d4] backdrop-blur-xl' : 'bg-white/60 backdrop-blur-md'}`}>
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link to="/" aria-label="MSP home" className="font-display text-xl font-semibold tracking-[0.2em]">MSP</Link>
          <nav className="hidden gap-6 text-[13px] lg:flex">
            {c.nav.map(([l, to]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `border-b pb-1 ${isActive ? 'border-ink font-semibold' : 'border-transparent text-mute hover:text-ink'}`}>
                {l}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:block"><LangToggle /></div>
            <Link to="/contact" className="btn btn-dark hidden !py-2.5 md:inline-flex">{t('requestQuote')}</Link>
            <button className="lg:hidden" onClick={() => setOpen(o => !o)} aria-label={t('menu')} aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="absolute inset-x-0 top-full h-[100dvh] bg-paper lg:hidden">
            <nav className="wrap flex flex-col pt-6">
              {c.nav.map(([l, to]) => (
                <Link key={to} to={to} className="border-b border-line py-4 font-display text-2xl">{l}</Link>
              ))}
              <div className="mt-6 flex items-center gap-4">
                <Link to="/contact" className="btn btn-dark">{t('requestQuote')}</Link>
                <LangToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
