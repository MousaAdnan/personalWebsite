import { useEffect, useState, type ReactNode } from 'react'
import { Section } from '../components/Section.tsx'
import { WindowFrame } from '../components/WindowFrame.tsx'
import { profile } from '../data/profile.ts'
import { useInView } from '../hooks/useInView.ts'
import { useReducedMotion } from '../hooks/useReducedMotion.ts'

const script = './connect.sh'

const linkClass =
  'rounded-sm break-all text-sky underline decoration-sky/30 underline-offset-4 transition-colors hover:decoration-sky'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[6rem_minmax(0,1fr)]">
      <dt className="text-xs text-faint">{label}</dt>
      <dd className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">{children}</dd>
    </div>
  )
}

function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.setTimeout(() => setState('idle'), 2200)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-9 rounded border border-line-strong px-3 text-xs text-dim transition-colors hover:border-green hover:text-green-bright"
    >
      <span aria-live="polite">
        {state === 'idle' ? 'Copy address' : state === 'copied' ? 'Copied' : 'Copy failed, select it instead'}
      </span>
    </button>
  )
}

export function Contact() {
  const { email, github, linkedin, resume } = profile.links
  const reducedMotion = useReducedMotion()
  const [ref, seen] = useInView<HTMLDivElement>('0px 0px -25% 0px')
  const [typed, setTyped] = useState(0)

  // Type the script name once, the first time the section is on screen.
  useEffect(() => {
    if (!seen || reducedMotion || typed >= script.length) return
    const id = window.setTimeout(() => setTyped((count) => count + 1), typed === 0 ? 350 : 70)
    return () => window.clearTimeout(id)
  }, [seen, typed, reducedMotion])

  const shown = reducedMotion && seen ? script.length : typed
  const done = shown >= script.length

  return (
    <Section id="contact" title="Get in touch">
      <div ref={ref}>
        <WindowFrame title={`${profile.user}@${profile.host}: ~/contact`}>
          <div className="min-h-[26rem] px-5 py-6 font-mono text-sm sm:px-8 sm:py-8">
            <p>
              <span className="text-faint">$ </span>
              <span className="text-amber">{script.slice(0, shown)}</span>
              {!done && <span className="cursor-block" aria-hidden="true" />}
              <span className="sr-only">{script}</span>
            </p>

            {done && (
              <div className="animate-rise">
                <p className="mt-6 max-w-[34rem] font-sans text-xl leading-snug text-fg sm:text-2xl">
                  Interested in collaborating, discussing technology, building something interesting, or just talking
                  about AI and software?
                </p>
                <p className="mt-3 font-sans text-xl text-green sm:text-2xl">Let’s connect.</p>

                <dl className="mt-8 divide-y divide-line border-y border-line">
                  <Row label="email">
                    <a href={email.href} className={linkClass}>
                      {email.label}
                    </a>
                    <CopyButton text={email.label} />
                  </Row>
                  <Row label="github">
                    <a href={github.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {github.label}
                    </a>
                  </Row>
                  <Row label="linkedin">
                    <a href={linkedin.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {linkedin.label}
                    </a>
                  </Row>
                  <Row label="resume">
                    <a href={resume.href} download={resume.label} className={linkClass}>
                      Download {resume.label}
                    </a>
                  </Row>
                </dl>

                <p className="mt-6 text-xs text-faint">
                  <span className="text-faint">$ </span>
                  <span className="cursor-block" aria-hidden="true" />
                </p>
              </div>
            )}
          </div>
        </WindowFrame>
      </div>
    </Section>
  )
}
