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
            <div className="bg-stone/60 p-6">
              <h2 className="mb-4 text-lg font-medium">{t('talkToTeam')}</h2>
              {contactDetails.map(([k, v, isDirLtr]) => (
                <div key={k} className="mb-3">
                  <div className="text-xs text-mute">{k}</div>
                  <div className="font-display font-medium" dir={isDirLtr ? 'ltr' : undefined}>
                    {v}
                  </div>
                </div>
              ))}
              <a href={c.contact.wa} className="btn btn-dark mt-2 w-full">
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
      <section className="bg-stone/50 py-14">
        <div className="wrap">
          <h2 className="mb-6 text-xs font-semibold text-mute">{t('ourOffices')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city} className="bg-white p-5">
                <h3 className="text-lg">{city}</h3>
                <p className="text-sm text-mute">{addr}</p>
                <p className="mt-2 text-xs text-mute">{t('mapLinkToConfirm')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
