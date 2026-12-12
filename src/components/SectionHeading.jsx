import { Reveal } from './Reveal.jsx'
import { m as motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { transition, viewport } from '../motion/config.js'

export function SectionHeading({ index, eyebrow, title, align = 'left', tone = 'dark', id }) {
  const reduced = useReducedMotion()
  return (
    <div className={`mb-12 md:mb-20 ${align === 'right' ? 'md:text-right' : ''}`}>
      <Reveal as="p" direction="left" className={`mb-4 font-mono text-sm uppercase tracking-[0.24em] ${tone === 'light' ? 'text-ember-dark' : 'text-acid'}`}>
        {index} / {eyebrow}
      </Reveal>
      <motion.h2 initial="hidden" whileInView="visible" viewport={viewport} id={id || `${eyebrow.toLowerCase().split(' ').pop()}-title`} className="overflow-hidden text-balance text-4xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
        <motion.span data-reveal className="block" variants={{ hidden: { opacity: 0, y: reduced ? 0 : '100%' }, visible: { opacity: 1, y: 0 } }} transition={{ ...transition, delay: 0.08 }}>{title}</motion.span>
      </motion.h2>
    </div>
  )
}
