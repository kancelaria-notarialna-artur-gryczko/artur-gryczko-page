import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

function linkedEntry(hash: string): HTMLDetailsElement | null {
  const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  return target instanceof HTMLDetailsElement ? target : null
}

/**
 * Handles what the router leaves out: smooth scrolling within a page, opening and
 * highlighting the linked entry, and moving focus after a page change.
 * Render it before <ScrollRestoration />, which does the scrolling itself.
 */
export function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(pathname)

  // Before the scrolling: opened later, the entry would push the page away from the saved place.
  useLayoutEffect(() => {
    const entry = linkedEntry(hash)
    if (entry) entry.open = true
  }, [pathname, hash, key])

  useLayoutEffect(() => {
    if (!hash || navigationType === 'POP' || previousPath.current !== pathname) return
    const root = document.documentElement
    root.style.scrollBehavior = 'smooth'
    const timer = setTimeout(() => root.style.removeProperty('scroll-behavior'), 100)
    return () => {
      clearTimeout(timer)
      root.style.removeProperty('scroll-behavior')
    }
  }, [pathname, hash, key, navigationType])

  useEffect(() => {
    if (previousPath.current !== pathname && !hash) {
      document.getElementById('tresc')?.focus({ preventScroll: true })
    }
    previousPath.current = pathname

    const entry = linkedEntry(hash)
    // Every full page load has the key "default". Firefox would then draw a frame around the entry.
    const focusVisible = key === 'default' ? false : undefined
    entry?.querySelector('summary')?.focus({ preventScroll: true, focusVisible })
    entry?.animate([{ backgroundColor: 'var(--highlight)' }, { backgroundColor: 'transparent' }], {
      duration: 1800,
      easing: 'ease-out',
    })
  }, [pathname, hash, key])

  return null
}
