import { Section } from '../components/Section.tsx'
import { WindowFrame } from '../components/WindowFrame.tsx'
import { useUi } from '../context/ui-context.ts'
import { profile, running } from '../data/profile.ts'
import { useTerminal } from '../terminal/terminal-context.ts'

export function About() {
  const { setDrawerOpen } = useUi()
  const { run } = useTerminal()

  // The two hobbies with a terminal command behind them open the drawer and run it.
  const play = (command: string) => {
    setDrawerOpen(true)
    run(command)
  }

  return (
    <Section id="about" title="I start with what I don’t know.">
      <div className="grid gap-x-12 gap-y-12 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="max-w-[36rem] space-y-5 text-lg text-dim">
          {profile.about.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'text-fg' : undefined}>
              {paragraph}
            </p>
          ))}
          <p>
            Away from the keyboard it’s guitar and music, cricket and most other sports, the gym, and drawing or
            painting. Two of those have commands:{' '}
            <button type="button" onClick={() => play('guitar')} className="font-mono text-base text-amber underline decoration-amber/30 underline-offset-4 hover:decoration-amber">
              guitar
            </button>{' '}
            and{' '}
            <button type="button" onClick={() => play('cricket')} className="font-mono text-base text-amber underline decoration-amber/30 underline-offset-4 hover:decoration-amber">
              cricket
            </button>
            .
          </p>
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
