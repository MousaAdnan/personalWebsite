import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { booted } from '../boot.ts'
import { useUi } from '../context/ui-context.ts'
import { execute, introCommands, NO_ECHO, type Env } from './commands.tsx'
import { TerminalContext, type Entry, type TerminalState } from './terminal-context.ts'

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

/**
 * One terminal session for the whole page. The hero terminal and the drawer
 * are two views of the same scrollback and history.
 */
export function TerminalProvider({ children }: { children: ReactNode }) {
  const ui = useUi()
  const [entries, setEntries] = useState<Entry[]>([])
  const [history, setHistory] = useState<readonly string[]>([])
  const [ghost, setGhost] = useState('')
  const [introDone, setIntroDone] = useState(false)

  const nextId = useRef(0)
  const historyRef = useRef<readonly string[]>([])
  const skipRef = useRef<() => void>(() => {})

  const exec = useCallback(
    (raw: string, record: boolean) => {
      const input = raw.trim()
      if (input && record) {
        historyRef.current = [...historyRef.current, input]
        setHistory(historyRef.current)
      }
      const env: Env = {
        goTo: ui.goTo,
        openProject: ui.openProject,
        closeDrawer: () => ui.setDrawerOpen(false),
        clear: () => setEntries([]),
        history: historyRef.current,
      }
      const output = input ? execute(input, env) : null
      if (output === NO_ECHO) return
      setEntries((current) => [...current, { id: nextId.current++, input, output }])
    },
    [ui],
  )

  // The intro effect must run once, so it reads the latest `exec` through a ref.
  const execRef = useRef(exec)
  useEffect(() => {
    execRef.current = exec
  }, [exec])

  // Type the first two commands on load. Any interaction finishes it instantly.
  useEffect(() => {
    let disposed = false
    let skipped = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pending = [...introCommands] as string[]

    // Print whatever has not been typed yet, in order, and hand over the prompt.
    const finish = () => {
      if (disposed) return
      setGhost('')
      for (const command of pending.splice(0)) execRef.current(command, false)
      setIntroDone(true)
    }

    skipRef.current = () => {
      if (skipped) return
      skipped = true
      finish()
    }

    void (async () => {
      // Start typing once the page has faded in, not while it is still hidden.
      await booted
      await sleep(skipped ? 0 : 500)
      while (pending.length && !skipped && !disposed) {
        const command = pending[0]
        for (let i = 1; i <= command.length && !skipped && !disposed; i++) {
          setGhost(command.slice(0, i))
          await sleep(48 + Math.random() * 55)
        }
        if (skipped || disposed) break
        await sleep(280)
        setGhost('')
        pending.shift()
        execRef.current(command, false)
        await sleep(650)
      }
      finish()
    })()

    return () => {
      disposed = true
    }
  }, [])

  const run = useCallback(
    (input: string) => {
      skipRef.current()
      exec(input, true)
    },
    [exec],
  )

  const skipIntro = useCallback(() => skipRef.current(), [])

  const state = useMemo<TerminalState>(
    () => ({ entries, history, run, ghost, introDone, skipIntro }),
    [entries, history, run, ghost, introDone, skipIntro],
  )

  return <TerminalContext value={state}>{children}</TerminalContext>
}
