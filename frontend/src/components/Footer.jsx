import { Link } from 'react-router-dom'
import { FileText, MessageCircle, Linkedin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LangToggle } from './Navbar'

const Col = ({ t, items }) => (
  <div>
    <h4 className="mb-4 text-xs font-semibold tracking-wider text-[#c6a77a]">{t}</h4>
    <ul className="space-y-2.5 text-sm text-[#b9bdb3]">
      {items.map(([l, to]) => (
        <li key={l}>
          <Link className="transition-colors hover:text-[#c6a77a]" to={to}>{l}</Link>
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
      <div className="border-t border-[#373c33] bg-[#1b1f19] text-[#f2f0e9]">
        <div className="wrap flex flex-col justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#c6a77a]">{t('footerPlanning')}</p>
            <h3 className="mt-1 text-2xl text-[#f2f0e9] md:text-3xl">{t('footerDiscuss')}</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-dark">
              <FileText size={16} />
              {t('requestQuote')}
            </Link>
            <a href={c.contact.wa} className="btn btn-whatsapp">
              <MessageCircle size={16} />
              {t('footerWhatsapp')}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#292d26] bg-[#0b0d0a] text-[#f2f0e9]">
        <div className="wrap py-14">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_2.7fr]">
            <div>
              <div className="font-display text-xl font-bold tracking-[0.2em] text-[#c6a77a]">MSP</div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#969b90]">
                {t('footerAbout')}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <LangToggle />
                <a aria-label="LinkedIn" href="#" className="border border-[#373c33] p-2 text-[#b9bdb3] transition-colors hover:border-[#c6a77a] hover:text-[#c6a77a]">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <Col t={t('colLighting')} items={lightingItems} />
              <Col t={t('colServices')} items={serviceItems} />
              <Col t={t('colCompany')} items={companyItems} />
              <div>
                <h4 className="mb-4 text-xs font-semibold tracking-wider text-[#c6a77a]">{t('colContact')}</h4>
                <ul className="space-y-2.5 text-sm text-[#b9bdb3]">
                  <li dir="ltr" className={isAr ? 'text-right' : ''}>{c.contact.phone}</li>
                  <li><a href={c.contact.wa} className="transition-colors hover:text-[#c6a77a]">{isAr ? 'واتساب' : 'WhatsApp'}</a></li>
                  <li><a href={'mailto:' + c.contact.email} className="transition-colors hover:text-[#c6a77a]">{c.contact.email}</a></li>
                  <li>{c.contact.hours}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-6 border-t border-[#292d26] pt-8 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city}>
                <div className="font-display font-semibold text-[#f2f0e9]">{city}</div>
                <div className="mt-1 text-sm text-[#969b90]">{addr}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-[#292d26] pt-6 text-sm text-[#969b90]">
            <span className={`font-semibold text-[#f2f0e9] ${isAr ? 'ml-4' : 'mr-4'}`}>{t('footerSectorsLabel')}</span>
            {c.sectors.map(s => (
              <span key={s[0]} className={`inline-block ${isAr ? 'ml-5' : 'mr-5'}`}>{s[0]}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#292d26] pt-6 text-xs text-[#73796e] md:flex-row">
            <span>{t('footerCopyright')}</span>
            <span className="flex gap-5 underline">
              <Link className="hover:text-[#c6a77a]" to="/privacy">{t('privacyPolicy')}</Link>
              <Link className="hover:text-[#c6a77a]" to="/terms">{t('termsOfUse')}</Link>
              <Link className="hover:text-[#c6a77a]" to="/sitemap">{t('sitemap')}</Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
