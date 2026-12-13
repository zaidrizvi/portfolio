import { SectionHeading } from '../components/SectionHeading.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { resume } from '../data/resume.js'

export function Projects() {
  return <section id="projects" className="section-space bg-paper text-ink" aria-labelledby="projects-title">
    <div className="page-shell">
      <SectionHeading index="02" eyebrow="Featured projects" title="Complex systems, made legible." tone="light" />
      <div className="divide-y divide-ink/20 border-y border-ink/20">
        {resume.projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}
      </div>
    </div>
  </section>
}
