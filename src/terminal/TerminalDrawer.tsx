import { useEffect, useRef } from 'react'
import { useUi } from '../context/ui-context.ts'
import { profile } from '../data/profile.ts'
import { Terminal } from './Terminal.tsx'

/** The same terminal session, reachable from anywhere on the page. */
export function TerminalDrawer() {
  const { drawerOpen, setDrawerOpen } = useUi()

  const wasOpen = useRef(false)

  useEffect(() => {
    if (!drawerOpen) {
      // Closing removes the focused prompt, which drops focus on <body>.
      // Hand it back to the button that opens the drawer.
      if (wasOpen.current && document.activeElement === document.body) {
        document.getElementById('terminal-toggle')?.focus({ preventScroll: true })
      }
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, setDrawerOpen])

  if (!drawerOpen) return null

  return (
    <div
      role="dialog"
      aria-label="Terminal"
      className="fixed inset-x-0 bottom-[calc(var(--bar-h)+env(safe-area-inset-bottom))] z-30 flex h-[min(27rem,62dvh)] animate-rise flex-col border-t border-line-strong bg-panel shadow-[0_-24px_60px_-20px_rgb(0_0_0/0.7)]"
    >
      <div className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between px-4 pt-2 font-mono text-xs text-faint sm:px-5">
        <span>
          {profile.user}@{profile.host}: ~
        </span>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="rounded px-2 py-1 text-dim transition-colors hover:text-fg"
        >
          Close <span aria-hidden="true">(esc)</span>
        </button>
      </div>
      <Terminal autoFocus className="mx-auto w-full max-w-6xl flex-1" />
    </div>
  )
}
