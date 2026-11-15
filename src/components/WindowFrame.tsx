import type { ReactNode } from 'react'

interface WindowFrameProps {
  title: string
  /** Small right-aligned detail in the title bar. */
  aside?: ReactNode
  className?: string
  children: ReactNode
}

/** A terminal window: thin border, title bar, nothing that pretends to be clickable. */
export function WindowFrame({ title, aside, className = '', children }: WindowFrameProps) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-lg border border-line-strong bg-panel ${className}`}>
      <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-2.5 font-mono text-xs text-faint">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </span>
        <span className="truncate">{title}</span>
        {aside && <span className="ml-auto shrink-0">{aside}</span>}
      </div>
      {children}
    </div>
  )
}
