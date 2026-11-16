import { ProjectCard } from '../components/ProjectCard.tsx'
import { Section } from '../components/Section.tsx'
import { projects } from '../data/projects.ts'

export function Projects() {
  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)

  return (
    <Section id="projects" title="Things I’ve built" note={`${projects.length} files`}>
      <ul className="grid gap-4 md:grid-cols-2 sm:gap-5">
        {featured.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <ul className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((project) => (
          <li key={project.slug} className="md:last:odd:col-span-2 xl:last:odd:col-span-1">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
