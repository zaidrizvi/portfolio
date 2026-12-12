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
    <section className="hero-section relative flex min-h-[100svh] items-center overflow-hidden pb-6 pt-28" aria-labelledby="hero-title">
      <ParticleField /><motion.div aria-hidden="true" className="hero-glow" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }} />
      <div className="page-shell relative z-10 w-full">
        {resume.person.availability && <p className="mb-5 flex items-center gap-3 font-mono text-xs text-acid"><span aria-hidden="true" className="size-2 rounded-full bg-acid" />{resume.person.availability}</p>}
        <div className="hero-grid grid min-w-0 grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          <motion.h1
            id="hero-title"
            aria-label={`Hi, I'm ${resume.person.name}.`}
            variants={container}
            initial="hidden"
            animate="visible"
            className="min-w-0 max-w-4xl hero-name text-balance text-[clamp(1.8rem,5.4vw,5rem)] font-semibold leading-[1.05] tracking-[-0.06em] lg:col-span-8"
          >
            <span className="mb-4 block overflow-hidden text-[0.65em]"><motion.span variants={word} className="inline-block">Hi, I&apos;m</motion.span></span>
            {greetingWords.map((item, index) => (
              <span key={`${item}-${index}`} className="inline-block overflow-hidden pb-[0.14em] align-top">
                <motion.span variants={word} className="inline-block">
                  {item}{index < greetingWords.length - 1 ? '\u00a0' : ''}
                </motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.aside
            id="about"
            initial={reducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: reducedMotion ? 0 : 0.45 }}
            className="hero-about min-w-0 border-l border-paper/25 pl-5 lg:col-span-4"
            aria-labelledby="hero-about-title"
          >
            <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="hero-profile mb-5 hidden rounded-xl border border-acid/25 bg-ink/80 p-4 font-mono text-xs leading-loose shadow-[0_16px_60px_#0004] lg:block" aria-label="Developer profile">
              <div className="mb-3 flex items-center gap-1.5 border-b border-paper/15 pb-3" aria-hidden="true"><span className="size-2 rounded-full bg-acid" /><span className="size-2 rounded-full bg-paper/30" /><span className="size-2 rounded-full bg-paper/20" /><span className="ml-auto text-mist">profile.js</span></div>
              <p className="text-mist">const developer = {'{'}</p>
              <p className="pl-3 text-paper">name: <span className="text-acid">'{resume.person.shortName}'</span>,</p>
              <p className="pl-3 text-paper">tools: <span className="text-acid">[{resume.heroTools.map(tool => `'${tool}'`).join(', ')}]</span></p>
              <p className="text-mist">{'}'}</p>
            </motion.div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-acid">About</p>
            <h2 id="hero-about-title" className="mt-3 text-2xl font-semibold tracking-[-0.025em]">
              Building software for people.
            </h2>
            <p className="mt-3 leading-relaxed text-mist">{resume.person.summary}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-paper/70">
              {resume.person.location}
            </p>
          </motion.aside>
        </div>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: reducedMotion ? 0 : 0.55 }}
          className="mt-6 flex flex-col gap-4 border-t border-paper/20 pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-lg font-mono text-sm uppercase tracking-[0.14em] text-mist">
            {resume.heroStack}
          </p>
          <div className="flex flex-wrap gap-3">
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
          className="mt-3 inline-flex min-h-11 items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
        >
          <span className="h-px w-12 bg-acid" aria-hidden="true" />
          Explore experience
        </motion.a>
      </div>
    </section>
  )
}
