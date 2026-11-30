import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'

export default function Legal({ kind = 'Privacy Policy', path = '/privacy' }) {
  const { t } = useLanguage()

  const title = kind === 'Privacy Policy'
    ? t('privacyPolicy')
    : kind === 'Terms of Use'
      ? t('termsOfUse')
      : kind === 'Sitemap'
        ? t('sitemap')
        : kind

  return (
    <>
      <PageHead
        crumb={title}
        path={path}
        title={title}
        intro={t('legalIntroPh')}
      />
      <div className="py-24" />
    </>
  )
}
