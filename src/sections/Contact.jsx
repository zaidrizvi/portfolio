import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion } from 'framer-motion'
import { MagneticButton } from '../components/MagneticButton.jsx'
import { resume } from '../data/resume.js'
import { ContactForm } from '../components/ContactForm.jsx'
import { ParticleField } from '../components/ParticleField.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'

export function Contact() {
  const reducedMotion = useReducedMotion()

  return (
    <footer id="contact" className="section-space relative overflow-hidden" aria-labelledby="contact-title">
      <ParticleField />
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="page-shell relative z-10 text-left"
      >
        <SectionHeading index="06" eyebrow="Contact" title="Let&apos;s build something together." />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist">
          Reach out by email, or find more of my work and professional background online.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <MagneticButton href={resume.links.email}>Send an email</MagneticButton>
          <MagneticButton href={resume.links.linkedin} variant="outline" ariaLabel="Visit LinkedIn profile">LinkedIn</MagneticButton>
          <MagneticButton href={resume.links.github} variant="outline" ariaLabel="Visit GitHub profile">GitHub</MagneticButton>
        </div>
        <ContactForm />
        <div className="mt-14 flex flex-col gap-3 border-t border-paper/20 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-mist sm:mt-20 sm:flex-row sm:justify-between">
          <span>{resume.person.name}</span>
          <span>{resume.person.location}</span>
        </div>
      </motion.div>
    </footer>
  )
}
