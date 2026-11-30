import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Philosophy() {
  const { c, t } = useLanguage()

  return (
    <section className="relative z-10 bg-paper py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl md:text-5xl">{t('philosophyTitle')}</h2>
          <p className="mt-5 max-w-md text-mute">{t('philosophySub')}</p>
          <Link to="/contact" className="btn btn-dark mt-8">{t('discussProject')}</Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2">
          {c.why.map(w => (
            <li key={w} className="flex gap-3 text-sm leading-relaxed">
              <Check size={16} className="mt-0.5 shrink-0" />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
