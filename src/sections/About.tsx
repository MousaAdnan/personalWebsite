import { Section } from '../components/Section.tsx'
import { WindowFrame } from '../components/WindowFrame.tsx'
import { profile, running } from '../data/profile.ts'

export function About() {
  return (
    <Section id="about" title="I start with what I don’t know.">
      <div className="grid gap-x-12 gap-y-12 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="max-w-[36rem] space-y-5 text-lg text-dim">
          {profile.about.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'text-fg' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <WindowFrame title="ps --running" className="self-start">
          <ul className="divide-y divide-line">
            {running.map((process) => (
              <li key={process.pid} className="px-4 py-3.5">
                <p className="flex items-baseline justify-between gap-3 font-mono text-xs">
                  <span className="flex items-center gap-2 text-green">
                    <span className="size-1.5 rounded-full bg-green" aria-hidden="true" />
                    {process.pid}
                  </span>
                  <span className="text-faint">since {process.since}</span>
                </p>
                <p className="mt-1.5 text-[0.9375rem] leading-snug text-dim">{process.what}</p>
              </li>
            ))}
          </ul>
        </WindowFrame>
      </div>
    </Section>
  )
}
