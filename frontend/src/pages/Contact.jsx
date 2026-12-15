import { MessageCircle } from 'lucide-react'
import { PageHead } from './_parts'
import ContactForm from '../components/Contact'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { c, t, isAr } = useLanguage()

  const contactDetails = [
    [t('lblPhone'), c.contact.phone, true],
    [t('lblEmail'), c.contact.email, false],
    [t('lblHours'), t('valHours'), false]
  ]

  return (
    <>
      <PageHead
        crumb={t('linkContact')}
        path="/contact"
        title={t('contactPageTitle')}
        intro={t('contactPageIntro')}
      />
      <section className="py-16">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <div className="space-y-4">
            <div className="border border-[#373c33] border-t-2 border-t-[#c6a77a] bg-[#1a1d18] p-6">
              <h2 className="mb-4 text-lg font-medium text-[#f2f0e9]">{t('talkToTeam')}</h2>
              {contactDetails.map(([k, v, isDirLtr]) => (
                <div key={k} className="mb-3">
                  <div className="text-xs uppercase tracking-wider text-[#c6a77a]">{k}</div>
                  <div className="font-display font-medium text-[#f2f0e9]" dir={isDirLtr ? 'ltr' : undefined}>
                    {v}
                  </div>
                </div>
              ))}
              <a href={c.contact.wa} className="btn btn-whatsapp mt-2 w-full">
                <MessageCircle size={16} />
                {t('btnChatWa')}
              </a>
            </div>
            <div className="ph h-56 whitespace-pre-line">
              {t('mapPlaceholder')}
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-[#373c33] bg-[#1a1d18] py-14">
        <div className="wrap">
          <h2 className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#c6a77a]">{t('ourOffices')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city} className="border border-[#373c33] bg-[#22261f] p-5">
                <h3 className="text-lg text-[#f2f0e9]">{city}</h3>
                <p className="text-sm text-[#a5a99e]">{addr}</p>
                <p className="mt-2 text-xs text-[#a5a99e]">{t('mapLinkToConfirm')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
