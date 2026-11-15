import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { SectionId } from '../data/profile.ts'
import { UiContext, type Ui } from './ui-context.ts'

export function UiProvider({ children }: { children: ReactNode }) {
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const goTo = useCallback((id: SectionId) => {
    const target = document.getElementById(id)
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    const url = id === 'home' ? window.location.pathname + window.location.search : `#${id}`
    window.history.replaceState(null, '', url)
  }, [])

  const ui = useMemo<Ui>(
    () => ({
      activeProject,
      openProject: setActiveProject,
      closeProject: () => setActiveProject(null),
      goTo,
      drawerOpen,
      setDrawerOpen,
    }),
    [activeProject, drawerOpen, goTo],
  )

  return <UiContext value={ui}>{children}</UiContext>
}
