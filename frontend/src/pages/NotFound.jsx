import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLanguage } from '../context/LanguageContext'

export default function NotFound() {
  const { t, isAr } = useLanguage()

  return (
    <section className="flex min-h-[80vh] items-center pt-32">
      <SEO title={isAr ? 'الصفحة غير موجودة' : 'Page not found'} path="/404" />
      <div className="wrap">
        <p className="text-sm font-medium uppercase tracking-wider text-[#c6a77a]">{t('error404')}</p>
        <h1 className="mt-2 text-5xl text-[#f2f0e9] md:text-7xl">{t('notLit')}</h1>
        <p className="mt-4 text-[#a5a99e]">{t('notFoundDesc')}</p>
        <Link to="/" className="btn btn-dark mt-8">
          <Home size={16} />
          {t('backToHome')}
        </Link>
      </div>
    </section>
  )
}
