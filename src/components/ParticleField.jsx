import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery.js'

const stars = Array.from({ length: 40 }, (_, i) => ({ x: (i * 37 + 7) % 100, y: (i * 29 + 11) % 100, size: i % 5 === 0 ? 4 : 2 }))

export function ParticleField({ falling = false }) {
  const reduced = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 640px) and (pointer: fine)')
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.05 })
  const [height, setHeight] = useState(900)
  const animateFall = falling && !reduced && visible
  const pointer = useMotionValue(0)
  const x = useSpring(pointer, { stiffness: 80, damping: 28 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [35, -35])
  useEffect(() => {
    if (!falling || !ref.current) return
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [falling])
  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e) => pointer.set((e.clientX / innerWidth - 0.5) * 24)
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointer, reduced])
  return <div ref={ref} aria-hidden="true" className="particle-field pointer-events-none absolute inset-0 overflow-hidden">
    <motion.div className="absolute -inset-10" style={reduced ? {} : { x, y }}>
      {falling ? stars.slice(0, desktop ? 24 : 12).map((star, i) => {
        const duration = (desktop ? 6 : 8) + (i % 5) * 1.2
        return <motion.span key={i} data-falling-star className="absolute rounded-full bg-acid"
          style={{ left: `${star.x}%`, top: reduced ? `${star.y}%` : 0, width: star.size, height: star.size }}
          initial={false}
          animate={animateFall ? { opacity: [0, 0.7, 0.7, 0], x: [0, desktop ? -70 : -30], y: [-40, height + 80] } : { opacity: 0.5, x: 0, y: 0 }}
          transition={animateFall ? { duration, ease: 'linear', repeat: Infinity, delay: -((i * 2.37) % duration) } : { duration: 0 }}>
          {!reduced && <span className="absolute bottom-full left-1/2 w-px origin-bottom -translate-x-1/2" style={{ height: desktop ? 30 + (i % 3) * 12 : 18, background: 'linear-gradient(to bottom, transparent, #c9ff4a66)', transform: `translateX(-50%) rotate(${desktop ? 4 : 2}deg)` }} />}
        </motion.span>
      }) : stars.slice(0, desktop ? 40 : 18).map((star, i) => <motion.span key={i} className="absolute rounded-full bg-acid"
        style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size, opacity: i % 3 ? 0.5 : 0.85 }}
        initial={reduced ? false : { opacity: 0, y: -12 }} whileInView={{ opacity: i % 3 ? 0.5 : 0.85, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.6, delay: reduced ? 0 : (i % 6) * 0.05, ease: 'easeOut' }} />)}
    </motion.div>
  </div>
}
