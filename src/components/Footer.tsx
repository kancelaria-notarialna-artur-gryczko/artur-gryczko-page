import { office } from '../content/office.ts'
import { navigation, paths } from '../content/pages.ts'
import { AppLink } from './AppLink.tsx'
import styles from './Footer.module.css'
import { NotaryName } from './NotaryName.tsx'
import { SealMark } from './Seal.tsx'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <SealMark />
          <p>
            <strong>{office.officeName}</strong>
            <NotaryName className={styles.notary} />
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
          {office.secondPhone && (
            <>
              <a href={office.secondPhone.href}>{office.secondPhone.label}</a>
              <br />
            </>
          )}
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
      <div className={`container ${styles.credit}`}>
        <p>
          © {year} Kancelaria Notarialna w{'\u00a0'}Olecku Artur{'\u00a0'}Gryczko
        </p>
        <AppLink to={paths.privacy}>Polityka prywatności</AppLink>
        <p>
          Projekt i{'\u00a0'}wykonanie strony:{' '}
          <a href="https://www.linkedin.com/in/arseni-lysak-10lk/" target="_blank" rel="noreferrer">
            Arseni{'\u00a0'}Lysak
          </a>
        </p>
      </div>
    </footer>
  )
}
