import { Outlet, ScrollRestoration, type Location } from 'react-router'
import { Contours } from './Contours.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { RouteEffects } from './RouteEffects.tsx'

/** Every full page load has the key "default", so tell those apart by address. */
function scrollKey({ key, pathname, hash }: Location): string {
  return key === 'default' ? pathname + hash : key
}

export function Layout() {
  return (
    <>
      <a className="skip-link" href="#tresc">
        Przejdź do treści
      </a>
      <Contours seed={4.2} backdrop />
      <Header />
      <main id="tresc" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <RouteEffects />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
