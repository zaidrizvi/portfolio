import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { resume } from '../data/resume.js'

export function Skills() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="skills" className="section-space border-y border-paper/10" aria-labelledby="skills-title">
      <div className="page-shell">
        <SectionHeading index="04" eyebrow="Skills" title="A toolkit organized around the work." />
        <div className="divide-y divide-paper/15 border-y border-paper/15">
          {Object.entries(resume.skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={reducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.35, ease: 'easeOut', delay: reducedMotion ? 0 : index * 0.035 }}
              className="grid gap-5 py-8 md:grid-cols-12 md:gap-8 md:py-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-sm uppercase tracking-[0.18em] text-acid">0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em]">{category}</h3>
              </div>
              <ul className="flex flex-wrap gap-3 md:col-span-8">
                {items.map((item, i) => <Reveal as="li" direction="card" delay={(i % 5) * 0.045} key={item}>
                  <motion.div whileHover={reducedMotion ? undefined : { y: -4, scale: 1.03 }} transition={{ duration: 0.2 }} className="skill-chip flex min-h-12 items-center gap-3 rounded-lg border border-paper/20 bg-paper/[0.03] px-4 py-3">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-acid" aria-hidden="true"><path d={category === 'Databases' ? 'M4 6c0-4 16-4 16 0s-16 4-16 0Zm0 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0' : category === 'Tools' ? 'm14 4 6 6-10 10-6-6L14 4ZM7 11l6 6M15 7l2 2' : category === 'Frameworks' ? 'm12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5' : 'm8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18'} /></svg>
                    <span className="text-sm text-paper sm:text-base">{item}</span>
                  </motion.div>
                </Reveal>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
