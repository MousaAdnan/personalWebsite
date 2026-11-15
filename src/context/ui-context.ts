import { createContext, useContext } from 'react'
import type { SectionId } from '../data/profile.ts'

export interface Ui {
  /** Slug of the project whose detail dialog is open, if any. */
  activeProject: string | null
  openProject: (slug: string) => void
  closeProject: () => void
  /** Scroll to a section and keep the URL hash in step. */
  goTo: (id: SectionId) => void
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

export const UiContext = createContext<Ui | null>(null)

export function useUi(): Ui {
  const ui = useContext(UiContext)
  if (!ui) throw new Error('useUi must be used inside <UiProvider>')
  return ui
}
