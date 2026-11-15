import type { ReactNode } from 'react'

interface LinkButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'quiet'
  /** Set to a filename to download instead of navigating. */
  download?: string
}

const styles = {
  primary: 'bg-green text-ink hover:bg-green-bright',
  quiet: 'border border-line-strong text-fg hover:border-green hover:text-green-bright',
}

export function LinkButton({ href, children, variant = 'quiet', download }: LinkButtonProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`inline-flex min-h-11 items-center gap-2 rounded-md px-4 font-mono text-sm font-medium transition-colors ${styles[variant]}`}
    >
      {children}
      {external && (
        <svg viewBox="0 0 10 10" className="size-2.5 opacity-70" aria-hidden="true">
          <path d="M2 8l6-6M3 2h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
      {download && (
        <svg viewBox="0 0 10 10" className="size-2.5 opacity-80" aria-hidden="true">
          <path d="M5 1v6M2 4.5L5 7.5l3-3M1.5 9h7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
    </a>
  )
}
