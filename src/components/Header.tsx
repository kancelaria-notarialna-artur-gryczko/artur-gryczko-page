import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { office } from '../content/office.ts'
import { navigation, paths } from '../content/pages.ts'
import { AppLink } from './AppLink.tsx'
import { ChamberLogo } from './ChamberLogo.tsx'
import styles from './Header.module.css'
import { Icon } from './Icon.tsx'
import { SealMark } from './Seal.tsx'
import { SearchBox } from './SearchBox.tsx'
import { ThemeSwitch } from './ThemeSwitch.tsx'

const searchProps = { label: 'Szukaj na stronie', placeholder: 'Szukaj' }

export function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function openSearch() {
    setMenuOpen(true)
    // The panel is inert until React commits the open state.
    requestAnimationFrame(() => panelRef.current?.querySelector('input')?.focus())
  }

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.bar}`}>
          <AppLink to={paths.home} className={styles.brand} aria-label={`${office.name}, strona główna`} onClick={close}>
            <SealMark />
            <span>
              <span className={styles.officeName}>{office.officeName}</span>
              <span className={styles.notary}>{office.notary}</span>
            </span>
          </AppLink>

          <div className={styles.chamber}>
            <ChamberLogo />
          </div>

          <div className={styles.search}>
            <SearchBox {...searchProps} />
          </div>

          <div className={styles.themeSwitch}>
            <ThemeSwitch />
          </div>

          <div className={styles.toggles}>
            <button type="button" aria-label="Szukaj" onClick={openSearch}>
              <Icon name="search" size={22} />
            </button>
            <button
              ref={toggleRef}
              type="button"
              aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
              aria-expanded={menuOpen}
              aria-controls="menu-panel"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>

        <nav className={`container ${styles.nav}`} aria-label="Menu główne">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end viewTransition={to !== pathname}>
              {label}
              {to === pathname && <span className={styles.indicator} />}
            </NavLink>
          ))}
        </nav>

        <div ref={panelRef} id="menu-panel" className={styles.panel} data-open={menuOpen || undefined} inert={!menuOpen}>
          <div className={`container ${styles.panelInner}`}>
            <SearchBox {...searchProps} onNavigate={close} />
            <nav aria-label="Menu mobilne">
              {navigation.map(({ to, label }) => (
                <NavLink key={to} to={to} end viewTransition={to !== pathname} onClick={close}>
                  {label}
                </NavLink>
              ))}
            </nav>
            <a className="button" href={office.phone.href}>
              <Icon name="phone" />
              {office.phone.label}
            </a>
            <div className={styles.panelThemeSwitch}>
              <ThemeSwitch labeled />
            </div>
          </div>
        </div>
      </header>

      {/* Phones have no room for the logo beside the name, so it sits right below. */}
      <div className={`container ${styles.chamberStrip}`}>
        <ChamberLogo />
      </div>
    </>
  )
}
