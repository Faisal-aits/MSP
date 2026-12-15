import { Check, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Philosophy() {
  const { c, t } = useLanguage()

  return (
    <section className="relative z-10 border-t border-[#373c33] bg-[#1a1d18] py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl text-[#f2f0e9] md:text-5xl">{t('philosophyTitle')}</h2>
          <p className="mt-5 max-w-md text-[#a5a99e]">{t('philosophySub')}</p>
          <Link to="/contact" className="btn btn-dark mt-8">
            <MessageSquare size={16} />
            {t('discussProject')}
          </Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2">
          {c.why.map(w => (
            <li key={w} className="flex gap-3 text-sm leading-relaxed text-[#d3d5cd]">
              <Check size={16} className="mt-0.5 shrink-0 text-[#c6a77a]" />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
