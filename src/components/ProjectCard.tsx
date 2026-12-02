import { useUi } from '../context/ui-context.ts'
import type { Project } from '../data/projects.ts'
import { StatusTag } from './StatusTag.tsx'

const linkClass =
  '-my-2 rounded-sm py-2 text-sky underline decoration-sky/30 underline-offset-4 transition-colors hover:decoration-sky'

/**
 * The whole card opens the write-up (the title button stretches over it),
 * while the GitHub and demo links sit above that layer and stay real links.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { openProject } = useUi()
  const { slug, featured } = project

  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-panel p-5 transition-colors duration-200 focus-within:border-green/60 hover:border-green/60 hover:bg-raised sm:p-6">
      <div className="flex items-center justify-between gap-3 font-mono text-xs">
        <p className="truncate text-faint">
          {featured && 'projects/'}
          <span className="text-sky">{slug}.md</span>
        </p>
        {project.status && <StatusTag status={project.status} />}
      </div>

      <h3
        className={`mt-5 font-semibold tracking-[-0.015em] ${featured ? 'text-2xl sm:text-[1.75rem] sm:leading-tight' : 'text-xl'}`}
      >
        <button
          type="button"
          onClick={() => openProject(slug)}
          aria-haspopup="dialog"
          className="text-left outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-green-bright"
        >
          {project.name}
        </button>
      </h3>
      <p className="mt-1 font-mono text-xs text-faint">{project.kind}</p>

      <p className={`mt-4 text-dim ${featured ? '' : 'text-[0.9375rem] leading-normal'}`}>{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">
        {project.stack.map((tool) => (
          <li key={tool} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-dim">
            {tool}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-7 font-mono text-xs">
        <p className="relative z-10 flex flex-wrap gap-x-4 gap-y-1">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className={linkClass}>
              GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo.href} target="_blank" rel="noreferrer" className={linkClass}>
              Live demo
            </a>
          )}
          {!project.repo && <span className="text-faint">{project.repoNote}</span>}
        </p>
        <p
          className="text-amber opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
          aria-hidden="true"
        >
          <span className="text-faint">$</span> open {slug}
        </p>
      </div>
    </article>
  )
}
