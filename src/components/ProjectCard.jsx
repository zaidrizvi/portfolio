import { MagneticButton } from './MagneticButton.jsx'
import { Reveal } from './Reveal.jsx'

export function ProjectCard({ project, index }) {
  return <Reveal as="article" direction="card" className="group py-12 md:py-16">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-5">
        <p className="font-mono text-sm uppercase tracking-[0.16em] text-ember-dark">Project 0{index + 1}</p>
        <h3 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em]">{project.title}</h3>
        {project.screenshot && <img src={project.screenshot.src} alt={project.screenshot.alt} width={project.screenshot.width} height={project.screenshot.height} loading="lazy" className="mt-7 h-auto w-full rounded-xl border border-ink/20" />}
        <ul aria-label="Technology" className="mt-6 flex flex-wrap gap-2">{project.stack.map((tech) => <li key={tech} className="rounded-full border border-ink/25 px-3 py-1.5 font-mono text-xs text-ink/80">{tech}</li>)}</ul>
        {project.workflow?.length > 0 && <div className="mt-10 rounded-2xl border border-ink/15 bg-ink/[0.025] p-5 sm:p-7">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.16em] text-ink/60">How it works</p>
          <ol>
            {project.workflow.map((step, i) => <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
              {i < project.workflow.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-9 w-px bg-ink/20" />}
              <span aria-hidden="true" className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-paper font-mono text-xs text-ink">0{i + 1}</span>
              <div className="min-w-0 pt-1"><p className="text-base font-semibold tracking-tight text-ink">{step.title}</p><p className="mt-1 text-sm leading-relaxed text-ink/65">{step.detail}</p></div>
            </li>)}
          </ol>
        </div>}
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
