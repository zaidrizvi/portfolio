import { SectionHeading } from '../components/SectionHeading.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { resume } from '../data/resume.js'

export function Projects() {
  return <section id="projects" className="section-space bg-paper text-ink" aria-labelledby="projects-title">
    <div className="page-shell">
      <SectionHeading index="05" eyebrow="Featured projects" title="Complex systems, made legible." tone="light" />
      <div className="divide-y divide-ink/20 border-y border-ink/20">
        {resume.projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}
      </div>
      <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-dashed border-ink/30 p-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink/65">Project 03</span>
        <p className="text-ink/75">{resume.projectPlaceholder}</p>
      </Reveal>
    </div>
  </section>
}
