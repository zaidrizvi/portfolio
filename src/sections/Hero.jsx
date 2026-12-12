import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion } from 'framer-motion'
import { MagneticButton } from '../components/MagneticButton.jsx'
import { ParticleField } from '../components/ParticleField.jsx'
import { resume } from '../data/resume.js'

const greetingWords = resume.person.name.split(' ')
export function Hero() {
  const reducedMotion = useReducedMotion()
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reducedMotion ? 0 : 0.075, delayChildren: 0.15 },
    },
  }
  const word = {
    hidden: reducedMotion ? { opacity: 1 } : { opacity: 0, y: '75%', rotate: 2 },
    visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section className="hero-section relative flex min-h-[100svh] items-center overflow-hidden" aria-labelledby="hero-title">
      <ParticleField /><motion.div aria-hidden="true" className="hero-glow" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }} />
      <div className="page-shell relative z-10 w-full">
        {resume.person.availability && <p className="mb-5 flex items-center gap-3 font-mono text-xs text-acid"><span aria-hidden="true" className="size-2 rounded-full bg-acid" />{resume.person.availability}</p>}
        <div className="hero-grid grid min-w-0 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          <motion.h1
            id="hero-title"
            aria-label={`Hi, I'm ${resume.person.name}.`}
            variants={container}
            initial="hidden"
            animate="visible"
            className="hero-name min-w-0 max-w-4xl font-semibold lg:col-span-8"
          >
            <span className="hero-greeting block overflow-hidden"><motion.span variants={word} className="inline-block">Hi, I&apos;m</motion.span></span>
            <span className="hero-full-name block">
            {greetingWords.map((item, index) => (
              <span key={`${item}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span variants={word} className="inline-block">
                  {item}{index < greetingWords.length - 1 ? '\u00a0' : ''}
                </motion.span>
              </span>
            ))}
            </span>
          </motion.h1>
          <motion.aside
            id="about"
            initial={reducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: reducedMotion ? 0 : 0.45 }}
            className="hero-about min-w-0 lg:col-span-4 lg:border-l lg:border-paper/25 lg:pl-5"
            aria-labelledby="hero-about-title"
          >
            <p className="hidden font-mono text-xs uppercase tracking-[0.18em] text-acid lg:block">About</p>
            <h2 id="hero-about-title" className="sr-only lg:not-sr-only lg:mt-3 lg:text-2xl lg:font-semibold lg:tracking-[-0.025em]">
              Building software for people.
            </h2>
            <p className="hero-summary leading-relaxed text-mist lg:mt-3">{resume.person.summary}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-paper/60 lg:tracking-[0.14em]">
              {resume.person.location}
            </p>
          </motion.aside>
        </div>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: reducedMotion ? 0 : 0.55 }}
          className="hero-actions mt-7 flex flex-col gap-5 lg:mt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:border-t lg:border-paper/20 lg:pt-4"
        >
          <p className="hero-tools order-2 max-w-lg font-mono text-xs leading-relaxed text-mist lg:order-1 lg:text-sm lg:uppercase lg:tracking-[0.14em]">
            {resume.heroStack}
          </p>
          <div className="hero-buttons order-1 flex gap-3 lg:order-2 lg:flex-wrap">
            <MagneticButton href="#projects">View work</MagneticButton>
            <MagneticButton href={resume.links.github} variant="outline" ariaLabel="Visit GitHub profile">
              GitHub
            </MagneticButton>
          </div>
        </motion.div>
        <motion.a
          href="#experience"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: reducedMotion ? 0 : 0.65 }}
          className="mt-6 inline-flex min-h-11 items-center gap-3 font-mono text-xs uppercase tracking-[0.1em] text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid lg:mt-3 lg:tracking-[0.18em]"
        >
          <span className="h-px w-12 bg-acid" aria-hidden="true" />
          Explore experience
        </motion.a>
      </div>
    </section>
  )
}
