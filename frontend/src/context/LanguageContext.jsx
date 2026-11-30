import { createContext, useContext, useEffect, useState } from 'react'
import { getContent, translations } from '../content'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('msp_lang')
      if (saved === 'ar' || saved === 'en') return saved
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return document.documentElement.lang === 'ar' ? 'ar' : 'en'
  })

  const setLang = (newLang) => {
    const valid = newLang === 'ar' ? 'ar' : 'en'
    setLangState(valid)
    try {
      localStorage.setItem('msp_lang', valid)
    } catch {
      // Ignore storage errors
    }
  }

  const toggleLang = () => {
    setLang(lang === 'ar' ? 'en' : 'ar')
  }

  useEffect(() => {
    const isAr = lang === 'ar'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    if (isAr) {
      document.documentElement.classList.add('is-arabic')
    } else {
      document.documentElement.classList.remove('is-arabic')
    }
  }, [lang])

  const isAr = lang === 'ar'
  const c = getContent(lang)

  const t = (key, fallback = '') => {
    const langDict = translations[lang] || {}
    if (langDict[key] !== undefined) {
      return langDict[key]
    }
    const enDict = translations.en || {}
    if (enDict[key] !== undefined) {
      return enDict[key]
    }
    return fallback || key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isAr, c, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
