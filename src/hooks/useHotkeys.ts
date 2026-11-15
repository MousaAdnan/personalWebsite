import { useEffect } from 'react'
import { useUi } from '../context/ui-context.ts'
import { sections } from '../data/profile.ts'

/**
 * Page-wide shortcuts, borrowed from tmux and vim:
 *   `      toggle the terminal drawer
 *   0-6    jump to a section
 *   g g    back to the top
 */
export function useHotkeys() {
  const { goTo, drawerOpen, setDrawerOpen, activeProject } = useUi()

  useEffect(() => {
    let lastG = 0

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || activeProject) return

      if (event.key === '`') {
        event.preventDefault()
        setDrawerOpen(!drawerOpen)
        return
      }

      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return

      if (/^[0-6]$/.test(event.key)) {
        goTo(sections[Number(event.key)].id)
        return
      }

      if (event.key === 'g') {
        const now = Date.now()
        if (now - lastG < 500) goTo('home')
        lastG = now
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeProject, drawerOpen, goTo, setDrawerOpen])
}
