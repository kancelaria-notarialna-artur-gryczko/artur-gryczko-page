import { Outlet, ScrollRestoration, useLocation, type Location } from 'react-router'
import { paths } from '../content/pages.ts'
import { Backdrop } from './Backdrop.tsx'
import { ContactBand } from './ContactBand.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { RouteEffects } from './RouteEffects.tsx'

/** Every full page load has the key "default", so tell those apart by address. */
function scrollKey({ key, pathname, hash }: Location): string {
  return key === 'default' ? pathname + hash : key
}

export function Layout() {
  const { pathname } = useLocation()

  return (
    <>
      <a className="skip-link" href="#tresc">
        Przejdź do treści
      </a>
      <Backdrop />
      <Header />
      <main id="tresc" tabIndex={-1}>
        <Outlet />
        {/* The contact page has all of it at the top. */}
        {pathname !== paths.contact && <ContactBand />}
      </main>
      <Footer />
      <RouteEffects />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
