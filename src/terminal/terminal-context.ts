import { createContext, useContext, type ReactNode } from 'react'

export interface Entry {
  id: number
  /** The command as typed. */
  input: string
  output: ReactNode
}

export interface TerminalState {
  entries: Entry[]
  history: readonly string[]
  /** Run a command as if it had been typed and entered. */
  run: (input: string) => void
  /** Text the intro is currently "typing" into the prompt. */
  ghost: string
  introDone: boolean
  /** Finish the intro immediately, so the visitor never waits to type. */
  skipIntro: () => void
}

export const TerminalContext = createContext<TerminalState | null>(null)

export function useTerminal(): TerminalState {
  const state = useContext(TerminalContext)
  if (!state) throw new Error('useTerminal must be used inside <TerminalProvider>')
  return state
}
