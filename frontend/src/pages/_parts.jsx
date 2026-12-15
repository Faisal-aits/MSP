import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { breadcrumb } from '../utils/seoSchemas'
import { useLanguage } from '../context/LanguageContext'

export const PageHead = ({ crumb, path, title, intro, seoDesc }) => {
  const { t } = useLanguage()
  const homeLabel = t('home')

  return (
    <>
      <SEO title={crumb} path={path} description={seoDesc || intro} schema={[breadcrumb([[homeLabel, '/'], [crumb, path]])]} />
      <section className="border-b border-[#373c33] bg-[#1a1d18] pb-14 pt-36 md:pt-48">
        <div className="wrap">
          <p className="mb-3 text-xs text-[#a5a99e]">
            <Link className="text-[#c6a77a] underline underline-offset-4" to="/">{homeLabel}</Link> / {crumb}
          </p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-4xl text-[#f2f0e9] md:text-6xl">
            {title}
          </motion.h1>
          <p className="mt-5 max-w-xl text-[#a5a99e]">{intro}</p>
        </div>
      </section>
    </>
  )
}

export const Tags = ({ items }) => (
  <div className="mt-3 flex flex-wrap gap-2">
    {items.map(tag => (
      <span key={tag} className="border border-[#373c33] bg-[#22261f] px-2.5 py-1 text-xs text-[#b9bdb3]">
        {tag}
      </span>
    ))}
  </div>
)
