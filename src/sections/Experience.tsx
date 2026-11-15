import { Section } from '../components/Section.tsx'
import { experience, shortHash } from '../data/experience.ts'

export function Experience() {
  return (
    <Section id="experience" title="Where I’ve worked" note={`${experience.length} commits`}>
      <p className="mb-9 font-mono text-sm">
        <span className="text-faint">$ </span>
        <span className="text-amber">git log --graph --decorate</span>
      </p>

      <ol>
        {experience.map((role, index) => {
          const current = !role.end
          const last = index === experience.length - 1
          return (
            <li key={shortHash(role)} className="grid grid-cols-[1.125rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6">
              {/* The graph lane: one node per role, joined by a line. */}
              <div className="relative flex justify-center" aria-hidden="true">
                {!last && <span className="absolute top-3 -bottom-1 w-px bg-line-strong" />}
                <span
                  className={`relative mt-1 size-2.5 rounded-full ${
                    current ? 'bg-green shadow-[0_0_0_4px_var(--color-green-deep)]' : 'border border-faint bg-ink'
                  }`}
                />
              </div>

              <div className={last ? '' : 'pb-12'}>
                <p className="flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-xs">
                  <span className="text-amber">{shortHash(role)}</span>
                  {current ? (
                    <span className="text-green">(HEAD, present)</span>
                  ) : (
                    <span className="text-sky">(tag: internship)</span>
                  )}
                  <span className="text-faint">
                    {role.start} to {role.end ?? 'present'}
                  </span>
                </p>
                <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{role.title}</h3>
                <p className="mt-0.5 text-dim">
                  <span className="text-fg">{role.org}</span>, {role.place}
                </p>
                <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 text-dim marker:text-line-strong">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
