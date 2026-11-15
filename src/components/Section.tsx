import type { ReactNode } from 'react'
import type { SectionId } from '../data/profile.ts'
import { useInView } from '../hooks/useInView.ts'

interface SectionProps {
  id: SectionId
  title: string
  /** Optional detail shown under the path in the left rail. */
  note?: ReactNode
  children: ReactNode
}

/**
 * Shared section layout: a left rail with the section's path (the same name
 * used by the status bar and by `cd` in the terminal) and the content beside it.
 */
export function Section({ id, title, note, children }: SectionProps) {
  const [ref, seen] = useInView<HTMLDivElement>()

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div
        ref={ref}
        data-shown={seen}
        className="reveal mx-auto grid max-w-6xl gap-x-12 gap-y-6 px-5 py-20 sm:px-8 lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:py-28"
      >
        <div className="font-mono text-sm lg:sticky lg:top-10 lg:self-start lg:pt-2">
          <p className="text-sky">~/{id}</p>
          {note && <p className="mt-1 text-faint">{note}</p>}
        </div>
        <div className="min-w-0">
          <h2
            id={`${id}-title`}
            className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.02em] sm:text-[2.75rem]"
          >
            {title}
          </h2>
          <div className="mt-8 sm:mt-10">{children}</div>
        </div>
      </div>
    </section>
  )
}
