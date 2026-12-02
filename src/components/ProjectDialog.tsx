import { useEffect, useRef, useState } from 'react'
import { useUi } from '../context/ui-context.ts'
import { findProject } from '../data/projects.ts'
import { LinkButton } from './LinkButton.tsx'
import { StatusTag } from './StatusTag.tsx'

/**
 * Project write-up in a native <dialog>, which gives focus trapping,
 * Escape to close and inert background for free.
 */
export function ProjectDialog() {
  const { activeProject, closeProject } = useUi()
  const ref = useRef<HTMLDialogElement>(null)
  const current = activeProject ? findProject(activeProject) : undefined

  // Keep the last project rendered so the closing transition has content to fade.
  const [shown, setShown] = useState(current)
  if (current && current !== shown) setShown(current)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (current && !dialog.open) dialog.showModal()
    if (!current && dialog.open) dialog.close()
  }, [current])

  return (
    <dialog
      ref={ref}
      onClose={closeProject}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeProject()
      }}
      aria-labelledby="project-dialog-title"
      className="project-dialog m-auto max-h-[min(48rem,calc(100dvh-2rem))] w-[min(46rem,calc(100vw-1.5rem))] overflow-hidden rounded-lg border border-line-strong bg-panel p-0 text-fg shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)]"
    >
      {shown && (
        <div className="flex max-h-[inherit] flex-col">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line py-2 pr-2 pl-5 font-mono text-xs">
            <p className="truncate text-faint">
              projects/<span className="text-sky">{shown.slug}.md</span>
            </p>
            <button
              type="button"
              onClick={closeProject}
              className="min-h-9 rounded px-3 text-dim transition-colors hover:bg-raised hover:text-fg"
            >
              Close <span className="[@media(hover:none)]:hidden" aria-hidden="true">(esc)</span>
            </button>
          </div>

          <div className="thin-scroll overflow-y-auto overscroll-contain px-5 py-7 sm:px-8 sm:py-9">
            {shown.status && <StatusTag status={shown.status} />}
            <h3 id="project-dialog-title" className="mt-3 text-3xl leading-tight font-semibold tracking-[-0.02em]">
              {shown.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-faint">{shown.kind}</p>
            <p className="mt-5 text-lg text-dim">{shown.summary}</p>

            {shown.facts && (
              <dl className="mt-7 grid grid-cols-3 divide-x divide-line border-y border-line">
                {shown.facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col-reverse px-4 py-4 first:pl-0">
                    <dt className="font-mono text-xs text-faint">{fact.label}</dt>
                    <dd className="text-2xl font-semibold tracking-tight tabular-nums">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <h4 className="mt-8 font-mono text-sm text-green">The problem</h4>
            <p className="mt-2 text-dim">{shown.problem}</p>

            <h4 className="mt-8 font-mono text-sm text-green">What it does</h4>
            <ul className="mt-3 space-y-2.5">
              {shown.features.map((feature) => (
                <li key={feature} className="grid grid-cols-[1.25rem_1fr] text-dim">
                  <span className="font-mono text-green" aria-hidden="true">
                    +
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {shown.myPart && (
              <>
                <h4 className="mt-8 font-mono text-sm text-green">My part</h4>
                <p className="mt-2 text-dim">{shown.myPart}</p>
              </>
            )}

            <h4 className="mt-8 font-mono text-sm text-green">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {shown.stack.map((tool) => (
                <li key={tool} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-dim">
                  {tool}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {shown.repo && (
                <LinkButton href={shown.repo} variant="primary">
                  View code on GitHub
                </LinkButton>
              )}
              {shown.demo && <LinkButton href={shown.demo.href}>Open live demo</LinkButton>}
              {!shown.repo && <p className="font-mono text-sm text-faint">{shown.repoNote}</p>}
            </div>
            {shown.demo?.note && <p className="mt-3 font-mono text-xs text-faint">{shown.demo.note}</p>}
          </div>
        </div>
      )}
    </dialog>
  )
}
