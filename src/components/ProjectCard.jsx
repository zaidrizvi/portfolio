import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion, useMotionValue, useSpring } from 'framer-motion'
import { MagneticButton } from './MagneticButton.jsx'
import { Reveal } from './Reveal.jsx'

export function ProjectCard({ project, index }) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 180, damping: 26 })
  const rotateY = useSpring(y, { stiffness: 180, damping: 26 })
  function move(e) {
    if (reduced || e.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(-(e.clientY - r.top - r.height / 2) / r.height * 6)
    y.set((e.clientX - r.left - r.width / 2) / r.width * 6)
  }
  function reset() { x.set(0); y.set(0) }
  return <Reveal as="article" direction="card" className="group py-12 md:py-16">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-5">
        <p className="font-mono text-sm uppercase tracking-[0.16em] text-ember-dark">Project 0{index + 1}</p>
        <h3 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em]">{project.title}</h3>
        <div style={{ perspective: 900 }} className="mt-7">
          <motion.div onPointerMove={move} onPointerLeave={reset} style={reduced ? {} : { rotateX, rotateY }} className="overflow-hidden rounded-xl border border-ink/25 bg-ink text-paper shadow-xl">
            <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-paper/15 px-4 py-3"><span className="size-2 rounded-full bg-acid" /><span className="size-2 rounded-full bg-paper/30" /><span className="size-2 rounded-full bg-paper/20" /><span className="ml-auto font-mono text-[10px] text-mist">PROJECT PREVIEW</span></div>
            {project.screenshot ? <img src={project.screenshot.src} alt={project.screenshot.alt} width={project.screenshot.width} height={project.screenshot.height} loading="lazy" className="aspect-video w-full object-cover" /> : <div className="preview-placeholder flex aspect-video flex-col justify-end p-6"><span aria-hidden="true" className="mb-auto font-mono text-3xl text-acid">{'</>'}</span><p className="max-w-xs text-lg font-semibold">{project.title}</p><p className="mt-2 font-mono text-xs text-mist">Screenshot to be added</p></div>}
          </motion.div>
        </div>
        <ul aria-label="Technology" className="mt-6 flex flex-wrap gap-2">{project.stack.map((tech) => <li key={tech} className="rounded-full border border-ink/25 px-3 py-1.5 font-mono text-xs text-ink/80">{tech}</li>)}</ul>
      </div>
      <div className="min-w-0 space-y-7 lg:col-span-7">
        <Detail label="Problem" delay={0}>{project.problem}</Detail>
        <Detail label="Architecture" delay={0.05}>{project.architecture}</Detail>
        <Detail label="Key decisions" delay={0.1}><ul className="space-y-3">{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></Detail>
        <Detail label="Results" delay={0.15}>{project.results}</Detail>
        <Detail label="Demo" delay={0.2}><div className="flex flex-wrap gap-3">
          {project.demo && <MagneticButton href={project.demo} ariaLabel={`Open live demo of ${project.title}`}>Live demo</MagneticButton>}
          {project.source && <MagneticButton href={project.source} ariaLabel={`View source code for ${project.title}`}>Source code</MagneticButton>}
        </div></Detail>
      </div>
    </div>
  </Reveal>
}

function Detail({ label, children, delay }) {
  if (!children) return null
  return <Reveal delay={delay} className="grid gap-3 border-t border-ink/20 pt-5 sm:grid-cols-3"><p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/70">{label}</p><div className="leading-relaxed text-ink/80 sm:col-span-2">{children}</div></Reveal>
}
