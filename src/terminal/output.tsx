import { useEffect, useState, type ReactNode } from 'react'
import { profile } from '../data/profile.ts'
import { findProject } from '../data/projects.ts'
import { useTerminal } from './terminal-context.ts'

/** A command you can click instead of typing. Amber always means "this is runnable". */
export function Run({ cmd, children, folder = false }: { cmd: string; children?: ReactNode; folder?: boolean }) {
  const { run } = useTerminal()
  const tone = folder
    ? 'text-sky decoration-sky/30 hover:decoration-sky'
    : 'text-amber decoration-amber/30 hover:decoration-amber'
  return (
    <button
      type="button"
      onClick={() => run(cmd)}
      className={`rounded-sm text-left underline underline-offset-4 transition-colors ${tone}`}
    >
      {children ?? cmd}
    </button>
  )
}

/** A link that leaves the terminal. Sky always means "this goes somewhere". */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="rounded-sm text-sky underline decoration-sky/30 underline-offset-4 transition-colors hover:decoration-sky"
    >
      {children}
    </a>
  )
}

export function Lines({ children }: { children: ReactNode }) {
  return <div className="space-y-1">{children}</div>
}

/** Copies the email address and reports honestly whether it worked. */
export function CopyEmail() {
  const address = profile.links.email.label
  const [state, setState] = useState<'pending' | 'copied' | 'failed'>('pending')

  useEffect(() => {
    let live = true
    const done = (next: 'copied' | 'failed') => live && setState(next)
    if (!navigator.clipboard) {
      done('failed')
    } else {
      navigator.clipboard.writeText(address).then(
        () => done('copied'),
        () => done('failed'),
      )
    }
    return () => {
      live = false
    }
  }, [address])

  return (
    <Lines>
      <p>
        {state === 'copied' && (
          <>
            <span className="text-green">Copied</span> {address} to your clipboard.
          </>
        )}
        {state === 'failed' && <>The clipboard is not available here, so here is the address: {address}</>}
        {state === 'pending' && <>Copying {address}</>}
      </p>
      <p>
        Or open a draft: <Ext href={profile.links.email.href}>{address}</Ext>
      </p>
    </Lines>
  )
}

export function ConnectOutput() {
  const { email, github, linkedin } = profile.links
  return (
    <Lines>
      <p className="text-fg">
        Interested in collaborating, building something, or just talking about AI and software? Let’s connect.
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4">
        <dt className="text-faint">email</dt>
        <dd>
          <Ext href={email.href}>{email.label}</Ext>
        </dd>
        <dt className="text-faint">github</dt>
        <dd>
          <Ext href={github.href}>{github.label}</Ext>
        </dd>
        <dt className="text-faint">linkedin</dt>
        <dd>
          <Ext href={linkedin.href}>{linkedin.label}</Ext>
        </dd>
        <dt className="text-faint">resume</dt>
        <dd>
          <Run cmd="resume">download the PDF</Run>
        </dd>
      </dl>
    </Lines>
  )
}

export function ProjectFile({ slug }: { slug: string }) {
  const project = findProject(slug)
  if (!project) return null
  return (
    <Lines>
      <p>
        <span className="text-fg">{project.name}</span> {project.status && <span className="text-faint">[{project.status.toLowerCase()}]</span>}
      </p>
      <p>{project.summary}</p>
      <p className="text-faint">{project.stack.join(', ')}</p>
      <p className="text-faint">
        full write-up: <Run cmd={`open ${slug}`} />
      </p>
    </Lines>
  )
}
