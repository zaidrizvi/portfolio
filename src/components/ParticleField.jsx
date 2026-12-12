import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery.js'

const stars = Array.from({ length: 40 }, (_, i) => ({ x: (i * 37 + 7) % 100, y: (i * 29 + 11) % 100, size: i % 5 === 0 ? 4 : 2 }))

export function ParticleField() {
  const reduced = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 640px) and (pointer: fine)')
  const ref = useRef(null)
  const pointer = useMotionValue(0)
  const x = useSpring(pointer, { stiffness: 80, damping: 28 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [35, -35])
  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e) => pointer.set((e.clientX / innerWidth - 0.5) * 24)
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointer, reduced])
  return <div ref={ref} aria-hidden="true" className="particle-field pointer-events-none absolute inset-0 overflow-hidden">
    <motion.div className="absolute -inset-10" style={reduced ? {} : { x, y }}>
      {stars.slice(0, desktop ? 40 : 18).map((star, i) => <motion.span key={i} className="absolute rounded-full bg-acid"
        style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size, opacity: i % 3 ? 0.5 : 0.85 }}
        initial={reduced ? false : { opacity: 0, y: -12 }} whileInView={{ opacity: i % 3 ? 0.5 : 0.85, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.6, delay: reduced ? 0 : (i % 6) * 0.05, ease: 'easeOut' }} />)}
    </motion.div>
  </div>
}
