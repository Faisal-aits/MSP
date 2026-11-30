import { Link } from 'react-router-dom'
import { MessageCircle, Linkedin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LangToggle } from './Navbar'

const Col = ({ t, items }) => (
  <div>
    <h4 className="mb-4 text-xs font-semibold tracking-wider text-paper">{t}</h4>
    <ul className="space-y-2.5 text-sm text-paper/70">
      {items.map(([l, to]) => (
        <li key={l}>
          <Link className="hover:text-paper" to={to}>{l}</Link>
        </li>
      ))}
    </ul>
  </div>
)

export default function Footer() {
  const { c, t, isAr } = useLanguage()

  const lightingItems = c.solutions.map(s => [s[0], '/lighting-solutions'])
  const serviceItems = c.serviceDetail.map(s => [s[0], '/services'])
  const companyItems = [
    [t('linkAbout'), '/about'],
    [t('linkProjects'), '/projects'],
    [t('linkBrands'), '/brands'],
    [t('linkContact'), '/contact'],
    [t('requestQuote'), '/contact']
  ]

  return (
    <footer className="relative z-10">
      <div className="bg-[#222] text-paper">
        <div className="wrap flex flex-col justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs text-paper/60">{t('footerPlanning')}</p>
            <h3 className="text-2xl md:text-3xl">{t('footerDiscuss')}</h3>
          </div>
          <div className="flex gap-3">
            <Link to="/contact" className="btn border-paper bg-paper text-ink hover:bg-transparent hover:text-paper">
              {t('requestQuote')}
            </Link>
            <a href={c.contact.wa} className="btn border-paper/60 text-paper hover:bg-paper hover:text-ink">
              <MessageCircle size={16} />
              {t('footerWhatsapp')}
            </a>
          </div>
        </div>
      </div>
      <div className="bg-[#141414] text-paper">
        <div className="wrap py-14">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_2.7fr]">
            <div>
              <div className="font-display text-xl font-semibold tracking-[0.2em]">MSP</div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
                {t('footerAbout')}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <LangToggle dark />
                <a aria-label="LinkedIn" href="#" className="border border-paper/30 p-2">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <Col t={t('colLighting')} items={lightingItems} />
              <Col t={t('colServices')} items={serviceItems} />
              <Col t={t('colCompany')} items={companyItems} />
              <div>
                <h4 className="mb-4 text-xs font-semibold tracking-wider text-paper">{t('colContact')}</h4>
                <ul className="space-y-2.5 text-sm text-paper/70">
                  <li dir="ltr" className={isAr ? 'text-right' : ''}>{c.contact.phone}</li>
                  <li><a href={c.contact.wa} className="hover:text-paper">{isAr ? 'واتساب' : 'WhatsApp'}</a></li>
                  <li><a href={'mailto:' + c.contact.email} className="hover:text-paper">{c.contact.email}</a></li>
                  <li>{c.contact.hours}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city}>
                <div className="font-display font-semibold">{city}</div>
                <div className="mt-1 text-sm text-paper/70">{addr}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-white/10 pt-6 text-sm text-paper/70">
            <span className={`font-semibold text-paper ${isAr ? 'ml-4' : 'mr-4'}`}>{t('footerSectorsLabel')}</span>
            {c.sectors.map(s => (
              <span key={s[0]} className={`inline-block ${isAr ? 'ml-5' : 'mr-5'}`}>{s[0]}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-paper/60 md:flex-row">
            <span>{t('footerCopyright')}</span>
            <span className="flex gap-5 underline">
              <Link to="/privacy">{t('privacyPolicy')}</Link>
              <Link to="/terms">{t('termsOfUse')}</Link>
              <Link to="/sitemap">{t('sitemap')}</Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
