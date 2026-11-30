import { motion } from 'framer-motion'

// Animates text center-out without ever breaking words across lines.
// Each word is wrapped in an inline-block with whitespace-nowrap.
export default function InsideOut({ text = '', className = '', as: Tag = 'span' }) {
  if (!text) return null

  const isArabic = /[\u0600-\u06FF]/.test(text)
  const words = text.split(' ')
  const totalChars = text.length
  const mid = (totalChars - 1) / 2
  let globalCharIndex = 0

  return (
    <Tag className={`${className} inline`} aria-label={text}>
      {words.map((word, wordIndex) => {
        const wordChars = [...word]
        const isLastWord = wordIndex === words.length - 1

        const renderedWord = (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {isArabic ? (
              // In Arabic, animate the whole word to preserve cursive ligatures
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: '0.4em' }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: wordIndex * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ) : (
              // In Latin/English, animate each character individually,
              // while outer whitespace-nowrap prevents words from ever breaking in the middle.
              wordChars.map((ch) => {
                const charIdx = globalCharIndex++
                return (
                  <motion.span
                    aria-hidden
                    key={charIdx}
                    className="inline-block whitespace-pre"
                    initial={{ opacity: 0, y: '0.4em' }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: Math.abs(charIdx - mid) * 0.02,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >
                    {ch}
                  </motion.span>
                )
              })
            )}
            {!isLastWord && <span className="inline-block whitespace-pre"> </span>}
          </span>
        )

        if (!isLastWord) {
          globalCharIndex++
        }

        return renderedWord
      })}
    </Tag>
  )
}
