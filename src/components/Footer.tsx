import { office } from '../content/office.ts'
import { navigation } from '../content/pages.ts'
import { AppLink } from './AppLink.tsx'
import styles from './Footer.module.css'
import { SealMark } from './Seal.tsx'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <SealMark />
          <p>
            <strong>{office.officeName}</strong>
            <span className={styles.notary}>{office.notary}</span>
          </p>
        </div>
        <address>
          {office.street}
          <br />
          {office.city}
        </address>
        <p>
          <a href={office.phone.href}>{office.phone.label}</a>
          <br />
          <a href={`mailto:${office.email}`}>{office.email}</a>
        </p>
        <nav aria-label="Menu w stopce">
          {navigation.map(({ to, label }) => (
            <AppLink key={to} to={to}>
              {label}
            </AppLink>
          ))}
        </nav>
      </div>
      <p className={`container ${styles.credit}`}>Projekt i{'\u00a0'}wykonanie strony: Arseni Lysak</p>
    </footer>
  )
}
