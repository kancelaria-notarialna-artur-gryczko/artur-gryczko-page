import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

export type Theme = 'light' | 'dark'

// The inline script in index.html reads the same key before the first paint.
const STORAGE_KEY = 'theme'

const SYSTEM_DARK = '(prefers-color-scheme: dark)'
const listeners = new Set<() => void>()

let override: Theme | null = null
let theme: Theme = 'light'
let latestTransition: ViewTransition | null = null

function readOverride(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    // Storage can be blocked. The switch then works until the page is closed.
    return null
  }
}

function saveOverride() {
  try {
    if (override) localStorage.setItem(STORAGE_KEY, override)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // See readOverride.
  }
}

function systemTheme(): Theme {
  return window.matchMedia(SYSTEM_DARK).matches ? 'dark' : 'light'
}

function applyTheme() {
  theme = override ?? systemTheme()
  const root = document.documentElement
  root.dataset.theme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim())
  listeners.forEach((listener) => listener())
}

/** Follows the visitor's choice or the system. Call it once, before the app starts. */
export function startTheme() {
  override = readOverride()
  applyTheme()
  window.matchMedia(SYSTEM_DARK).addEventListener('change', applyTheme)
}

/** Switches the theme. The new one spreads from `origin`, the center of the pressed button. */
export function toggleTheme(origin: { x: number; y: number }) {
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  // Choosing what the system already uses means following the system again.
  override = next === systemTheme() ? null : next
  saveOverride()

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reducedMotion) {
    applyTheme()
    return
  }

  const root = document.documentElement
  root.style.setProperty('--theme-x', `${origin.x}px`)
  root.style.setProperty('--theme-y', `${origin.y}px`)
  root.dataset.themeChange = ''
  const transition = document.startViewTransition(() => flushSync(applyTheme))
  latestTransition = transition
  // A quick second click skips the running animation, which rejects `ready`.
  transition.ready.catch(() => {})
  void transition.finished.finally(() => {
    if (latestTransition === transition) delete root.dataset.themeChange
  })
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => theme,
    // The pages are saved during the build in the light theme.
    () => 'light',
  )
}
