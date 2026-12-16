/**
 * Hands over from the loading skeleton in index.html to the real page.
 *
 * The skeleton stays up until the page has rendered and its fonts have loaded,
 * so the swap never shows a jump in type. It also stays up for a short minimum,
 * so a fast load still reads as a deliberate fade rather than a flicker.
 */

/** Shortest time the skeleton is on screen, counted from navigation start. */
const MIN_VISIBLE_MS = 450
/** Slow fonts never hold the page back longer than this. */
const FONT_WAIT_CAP_MS = 1500
/** Matches the longest skeleton transition in index.html, plus slack. */
const REMOVE_FALLBACK_MS = 900

const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

let resolveBooted!: () => void

/** Resolves when the page starts fading in. The terminal intro waits for it. */
export const booted = new Promise<void>((resolve) => {
  resolveBooted = resolve
})

let started = false

/** Call once the app has committed its first render. Safe to call twice. */
export function revealApp() {
  if (started) return
  started = true

  const skeleton = document.getElementById('boot')
  if (!skeleton) {
    document.documentElement.classList.add('booted')
    resolveBooted()
    return
  }

  const fonts = Promise.race([document.fonts.ready, sleep(FONT_WAIT_CAP_MS)])
  const minimum = sleep(MIN_VISIBLE_MS - performance.now())

  void Promise.all([fonts, minimum]).then(() => {
    // Wait a frame so the page's first paint lands before the fade starts.
    requestAnimationFrame(() => {
      document.documentElement.classList.add('booted')
      resolveBooted()

      const remove = () => skeleton.remove()
      skeleton.addEventListener('transitionend', remove, { once: true })
      window.setTimeout(remove, REMOVE_FALLBACK_MS)
    })
  })
}
