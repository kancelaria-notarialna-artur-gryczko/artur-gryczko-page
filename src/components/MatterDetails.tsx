import { alwaysNeeded } from '../content/documents.ts'
import { fees } from '../content/fees.ts'
import { office } from '../content/office.ts'
import { openingHours } from '../content/openingHours.ts'
import type { Service } from '../content/services.ts'
import { t } from '../lib/text.ts'
import { Checklist } from './Checklist.tsx'
import { Icon } from './Icon.tsx'
import styles from './MatterDetails.module.css'
import { PriceList } from './PriceList.tsx'

/** Prints only the entry with this button (see "Drukuj" in global.css). */
function print(button: HTMLElement) {
  const root = document.documentElement
  const entry = button.closest('details')
  root.setAttribute('data-print', 'matter')
  entry?.setAttribute('data-printed', '')
  const done = () => {
    root.removeAttribute('data-print')
    entry?.removeAttribute('data-printed')
  }
  window.addEventListener('afterprint', done, { once: true })
  window.print()
}

/** What to bring for a matter and what it costs. */
export function MatterDetails({ service }: { service: Service }) {
  return (
    <div className={styles.matter}>
      <div className={styles.lists}>
        <div>
          <h4>{t('Dokumenty do tej sprawy')}</h4>
          {service.documents ? (
            <Checklist items={service.documents.items} />
          ) : (
            <p>{t('Lista zależy od szczegółów sprawy. Podamy ją telefonicznie lub e-mailem.')}</p>
          )}
        </div>
        {alwaysNeeded.length > 0 && (
          <div>
            <h4>Potrzebne zawsze</h4>
            <Checklist items={alwaysNeeded} />
          </div>
        )}
      </div>

      <div className={styles.bottom}>
        <p>Taksa notarialna</p>
        <div className={styles.price}>
          {service.prices.length > 0 ? <PriceList prices={service.prices} withNote /> : <p>{fees.intro}</p>}
        </div>
        <button
          type="button"
          className={styles.print}
          aria-label={`Drukuj: ${service.title}`}
          onClick={({ currentTarget }) => print(currentTarget)}
        >
          <Icon name="print" size={18} />
          Drukuj
        </button>
      </div>

      <p className={styles.letterhead}>
        <strong>{office.name}</strong>
        <br />
        {office.street}, {office.city}
        <br />
        {office.phone.label}, {office.email}
        <br />
        {openingHours.map(({ days, hours }) => hours && `${days} ${hours}`).filter(Boolean).join(', ')}
      </p>
    </div>
  )
}
