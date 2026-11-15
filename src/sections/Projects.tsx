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
      <p className="mt-8 max-w-[36rem] text-dim">
        Select a card for the full write-up: the problem, what it does and what I built. More code is on{' '}
        <a
          href="https://github.com/MousaAdnan"
          target="_blank"
          rel="noreferrer"
          className="text-sky underline decoration-sky/30 underline-offset-4 hover:decoration-sky"
        >
          GitHub
        </a>
        .
      </p>
    </Section>
  )
}
