import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion } from 'framer-motion'
import { revealVariants, transition, viewport } from '../motion/config.js'

export function Reveal({ children, direction = 'up', delay = 0, className = '', as = 'div' }) {
  const reduced = useReducedMotion()
  const Tag = motion[as]
  return <Tag data-reveal className={className} initial="hidden" whileInView="visible" viewport={viewport}
    variants={{ hidden: { opacity: 0, ...(reduced ? {} : revealVariants[direction]) }, visible: { opacity: 1, x: 0, y: 0, scale: 1 } }}
    transition={{ ...transition, delay: reduced ? 0 : delay }}>{children}</Tag>
}
