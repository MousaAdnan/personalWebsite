import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useUi } from '../context/ui-context.ts'
import { profile, sections, type SectionId } from '../data/profile.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { useClock } from '../hooks/useClock.ts'

/**
 * Navigation styled as a tmux status line: the session name on the left,
 * one numbered window per section, and the current window marked with *.
 */
export function StatusBar() {
  const active = useActiveSection()
  const { goTo, drawerOpen, setDrawerOpen } = useUi()
  const time = useClock(profile.timeZone)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const activeIndex = sections.findIndex((section) => section.id === active)

  useEffect(() => {
    if (!menuOpen) return
    const onPointer = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const jump = (id: SectionId) => (event: MouseEvent) => {
    event.preventDefault()
    setMenuOpen(false)
    goTo(id)
  }

  const windowClass = (current: boolean) =>
    `flex h-full items-center px-3 transition-colors ${
      current ? 'bg-raised text-green-bright' : 'text-dim hover:bg-raised hover:text-fg'
    }`

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line-strong bg-panel/95 pb-[env(safe-area-inset-bottom)] font-mono text-xs backdrop-blur"
    >
      <div className="flex h-(--bar-h) items-stretch">
        <a
          href="#home"
          onClick={jump('home')}
          aria-label={`${profile.name}, back to the top`}
          className="flex items-center bg-green px-3 font-medium text-ink transition-colors hover:bg-green-bright"
        >
          [{profile.user}]
        </a>

        {/* Wide screens: every window, tmux style. */}
        <ol className="hidden items-stretch lg:flex">
          {sections.map((section, index) => {
            const current = section.id === active
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={jump(section.id)}
                  aria-current={current ? 'location' : undefined}
                  className={windowClass(current)}
                >
                  <span className="text-faint">{index}:</span>
                  {section.id}
                  <span className="w-[1ch]" aria-hidden="true">
                    {current ? '*' : ''}
                  </span>
                </a>
              </li>
            )
          })}
        </ol>

        {/* Narrow screens: the current window, which opens the full list. */}
        <div ref={menuRef} className="relative flex lg:hidden">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="window-list"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${windowClass(true)} gap-2`}
          >
            <span>
              <span className="text-faint">{activeIndex}:</span>
              {active}*
            </span>
            <svg
              viewBox="0 0 10 6"
              className={`h-1.5 w-2.5 transition-transform ${menuOpen ? '' : 'rotate-180'}`}
              aria-hidden="true"
            >
              <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="sr-only">Show all sections</span>
          </button>
          {menuOpen && (
            <ol
              id="window-list"
              className="absolute bottom-full left-0 mb-px w-56 animate-rise border border-line-strong bg-panel py-1 shadow-[0_-16px_40px_-12px_rgb(0_0_0/0.8)]"
            >
              {sections.map((section, index) => {
                const current = section.id === active
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={jump(section.id)}
                      aria-current={current ? 'location' : undefined}
                      className={`flex items-center px-4 py-3 text-sm ${
                        current ? 'text-green-bright' : 'text-dim hover:bg-raised hover:text-fg'
                      }`}
                    >
                      <span className="w-6 text-faint">{index}:</span>
                      {section.id}
                      {current && <span aria-hidden="true">*</span>}
                    </a>
                  </li>
                )
              })}
            </ol>
          )}
        </div>

        <div className="ml-auto flex items-stretch">
          <button
            type="button"
            onClick={() => goTo('home')}
            aria-label="Back to top"
            aria-hidden={active === 'home'}
            tabIndex={active === 'home' ? -1 : 0}
            className={`flex items-center gap-1.5 px-3 text-dim transition-[opacity,color,background-color] hover:bg-raised hover:text-fg ${
              active === 'home' ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            <svg viewBox="0 0 10 10" className="size-2.5" aria-hidden="true">
              <path d="M5 9V1M1.5 4.5L5 1l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="hidden sm:inline">top</span>
          </button>
          <button
            id="terminal-toggle"
            type="button"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(!drawerOpen)}
            className={`flex items-center gap-2 border-l border-line px-3 transition-colors ${
              drawerOpen ? 'bg-raised text-amber' : 'text-amber hover:bg-raised'
            }`}
          >
            <span aria-hidden="true">&gt;_</span>
            <span>terminal</span>
            <kbd className="hidden rounded border border-line-strong px-1 font-mono text-[0.6875rem] text-faint lg:inline">
              `
            </kbd>
          </button>
          <p className="hidden items-center gap-2 border-l border-line px-3 text-faint md:flex">
            <span>{profile.city}</span>
            <time className="text-dim tabular-nums">{time}</time>
          </p>
        </div>
      </div>
    </nav>
  )
}
