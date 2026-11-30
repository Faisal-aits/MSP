import { useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import { trackPage } from './utils/analytics'
import { isAuditBot } from './utils/audit'
import Home from './pages/Home'
import About from './pages/About'
import LightingSolutions from './pages/LightingSolutions'
import Services from './pages/Services'
import Sectors from './pages/Sectors'
import Ideas from './pages/Ideas'
import Brands from './pages/Brands'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

export default function App() {
  const [loading, setLoading] = useState(!isAuditBot)
  const done = useCallback(() => setLoading(false), [])
  const { pathname } = useLocation()

  useEffect(() => {
    // Touch devices keep pure native momentum scrolling (no Lenis)
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return
    const lenis = new Lenis({ lerp: 0.1 }); let raf
    const tick = t => { lenis.raf(t); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    window.__lenis = lenis
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null }
  }, [])

  useEffect(() => {
    window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
    trackPage(pathname)
  }, [pathname])

  return (
    <LanguageProvider>
      <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/lighting-solutions" element={<LightingSolutions />} />
          <Route path="/services" element={<Services />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/projects" element={<Ideas />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="Privacy Policy" path="/privacy" />} />
          <Route path="/terms" element={<Legal kind="Terms of Use" path="/terms" />} />
          <Route path="/sitemap" element={<Legal kind="Sitemap" path="/sitemap" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LanguageProvider>
  )
}
