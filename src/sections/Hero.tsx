import { LinkButton } from '../components/LinkButton.tsx'
import { WindowFrame } from '../components/WindowFrame.tsx'
import { profile } from '../data/profile.ts'
import { Terminal } from '../terminal/Terminal.tsx'

export function Hero() {
  const { links } = profile

  return (
    <section id="home" aria-labelledby="home-title" className="relative isolate overflow-hidden">
      <div className="grid-texture pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-12 px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:min-h-[calc(100dvh-var(--bar-h))] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:py-16">
        <div>
          <h1
            id="home-title"
            className="text-[clamp(3.5rem,15vw,6.25rem)] leading-[0.92] font-semibold tracking-[-0.04em]"
          >
            Mousa
            <br />
            Adnan
          </h1>

          <p className="mt-7 text-xl font-medium sm:text-2xl">{profile.role}</p>
          <p className="mt-2 font-mono text-sm text-green sm:text-base">
            {profile.focus.map((area, index) => (
              <span key={area}>
                {index > 0 && <span className="text-faint"> | </span>}
                {area}
              </span>
            ))}
          </p>

          <p className="mt-7 max-w-[33rem] text-lg text-dim">{profile.blurb}</p>

          <ul className="mt-9 flex flex-wrap gap-3">
            <li>
              <LinkButton href={links.resume.href} download={links.resume.label} variant="primary">
                Download resume
              </LinkButton>
            </li>
            <li>
              <LinkButton href={links.github.href}>GitHub</LinkButton>
            </li>
            <li>
              <LinkButton href={links.linkedin.href}>LinkedIn</LinkButton>
            </li>
          </ul>
        </div>

        <WindowFrame title={`${profile.user}@${profile.host}: ~`} aside="zsh" className="shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
          <Terminal className="h-[33rem] sm:h-[27rem] lg:h-[32rem]" />
        </WindowFrame>
      </div>
    </section>
  )
}
