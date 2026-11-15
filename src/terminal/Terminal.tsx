import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { profile } from '../data/profile.ts'
import { complete, suggested } from './commands.tsx'
import { useTerminal } from './terminal-context.ts'

function Prompt() {
  return (
    <span className="shrink-0 select-none" aria-hidden="true">
      <span className="hidden text-green sm:inline">
        {profile.user}@{profile.host}
      </span>
      <span className="hidden text-faint sm:inline">:</span>
      <span className="text-sky">~</span>
      <span className="text-faint"> $</span>
    </span>
  )
}

/** Longest prefix shared by every candidate, for shell-style partial completion. */
function sharedPrefix(options: string[]): string {
  let prefix = options[0] ?? ''
  for (const option of options) {
    while (!option.startsWith(prefix)) prefix = prefix.slice(0, -1)
  }
  return prefix
}

interface TerminalProps {
  /** Focus the prompt on mount. Used by the drawer, never by the hero. */
  autoFocus?: boolean
  className?: string
}

export function Terminal({ autoFocus = false, className = '' }: TerminalProps) {
  const { entries, history, run, ghost, introDone, skipIntro } = useTerminal()
  const [value, setValue] = useState('')
  const [recall, setRecall] = useState<number | null>(null)
  const [focused, setFocused] = useState(false)
  const [hints, setHints] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Keep the newest output in view, the way a real terminal does.
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [entries, ghost, hints])

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus({ preventScroll: true })
  }, [autoFocus])

  const submit = (input: string) => {
    run(input)
    setValue('')
    setRecall(null)
    setHints([])
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit(value)
      return
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (!history.length) return
      event.preventDefault()
      const step = event.key === 'ArrowUp' ? -1 : 1
      const next = recall === null ? (step === -1 ? history.length - 1 : null) : recall + step
      if (next === null || next >= history.length) {
        setRecall(null)
        setValue('')
      } else {
        const index = Math.max(0, next)
        setRecall(index)
        setValue(history[index])
      }
      return
    }

    // Tab only completes when there is something to complete,
    // so keyboard users can still tab out of an empty prompt.
    if (event.key === 'Tab' && !event.shiftKey && value.trim()) {
      const options = complete(value)
      if (!options.length) return
      event.preventDefault()
      if (options.length === 1) {
        setValue(options[0] + (options[0].endsWith('/') ? '' : ' '))
        setHints([])
      } else {
        setValue(sharedPrefix(options))
        setHints(options)
      }
      return
    }

    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault()
      submit('clear')
      return
    }

    if (event.ctrlKey && event.key.toLowerCase() === 'c' && !window.getSelection()?.toString()) {
      event.preventDefault()
      setValue('')
      setRecall(null)
      setHints([])
    }
  }

  // Clicking empty space focuses the prompt, without hijacking text selection or links.
  const onBodyClick = (event: MouseEvent<HTMLDivElement>) => {
    if (window.getSelection()?.toString()) return
    if ((event.target as HTMLElement).closest('button, a, input')) return
    inputRef.current?.focus({ preventScroll: true })
  }

  const idle = !focused && value === ''

  return (
    <div className={`flex min-h-0 flex-col font-mono text-[0.8125rem] leading-relaxed sm:text-sm ${className}`}>
      <div
        ref={scrollRef}
        onClick={onBodyClick}
        className="thin-scroll min-h-0 flex-1 cursor-text overflow-y-auto overscroll-contain px-4 py-4 sm:px-5"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output">
          {entries.map((entry) => (
            <div key={entry.id} className="mb-4">
              <div className="flex gap-2">
                <Prompt />
                <span className="min-w-0 break-words text-amber">{entry.input}</span>
              </div>
              {entry.output != null && <div className="mt-1.5 text-dim">{entry.output}</div>}
            </div>
          ))}
        </div>

        <label className="flex items-center gap-2">
          <Prompt />
          <span className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => {
                setValue(event.target.value)
                setRecall(null)
                setHints([])
              }}
              onKeyDown={onKeyDown}
              onFocus={() => {
                setFocused(true)
                skipIntro()
              }}
              onBlur={() => setFocused(false)}
              aria-label="Terminal command"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="w-full bg-transparent text-base text-amber caret-green outline-none sm:text-sm"
            />
            {idle && (
              <span className="pointer-events-none absolute inset-0 flex items-center gap-3" aria-hidden="true">
                <span className="flex items-center">
                  <span className="text-amber">{ghost}</span>
                  <span className="cursor-block" />
                </span>
                {introDone && <span className="truncate text-faint">type help, or pick a command below</span>}
              </span>
            )}
          </span>
        </label>

        {hints.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-0.5 text-dim" aria-label="Completions">
            {hints.map((hint) => (
              <li key={hint}>{hint}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3 sm:px-5">
        {suggested.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => submit(command)}
            className="min-h-8 rounded border border-line px-2.5 py-1 text-xs text-amber transition-colors hover:border-amber/60 hover:bg-amber/10"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  )
}
