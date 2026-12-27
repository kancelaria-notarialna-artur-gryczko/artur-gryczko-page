import { Fragment, useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { alwaysNeeded } from '../content/documents.ts'
import { fees } from '../content/fees.ts'
import { office } from '../content/office.ts'
import { openingHours } from '../content/openingHours.ts'
import { MATTER_PREFIX, matterLink, paths } from '../content/pages.ts'
import { serviceGroups, type Service } from '../content/services.ts'
import { t } from '../lib/text.ts'
import { useMediaQuery } from '../lib/useMediaQuery.ts'
import { Checklist } from './Checklist.tsx'
import { Icon } from './Icon.tsx'
import styles from './MatterFinder.module.css'
import { PriceList } from './PriceList.tsx'
import { SearchBox } from './SearchBox.tsx'

/**
 * The visitor picks a matter and sees what it is, what to bring and what it costs. On large screens it looks
 * like a set of files with tabs, on phones everything unfolds under what was tapped. The choice is kept in the
 * address (#sprawa-…), so the office can send a client a link to a single matter.
 */
export function MatterFinder() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const wide = useMediaQuery('(min-width: 861px)')
  const tapped = useRef<HTMLElement>(null)
  const found = useRef(false)

  const chosen = hash.startsWith(`#${MATTER_PREFIX}`) ? hash.slice(MATTER_PREFIX.length + 1) : ''
  // Large screens always show a matter. Phones start with everything folded.
  const openGroup =
    serviceGroups.find(({ id, services }) => id === chosen || services.some((service) => service.id === chosen)) ??
    (wide ? serviceGroups[0] : undefined)
  const openService =
    openGroup?.services.find(({ id }) => id === chosen) ?? (wide ? openGroup?.services[0] : undefined)

  // What folds above the tapped row could push it off the screen.
  useLayoutEffect(() => {
    tapped.current?.scrollIntoView({ block: 'nearest' })
    tapped.current = null

    // Screen readers and the keyboard go on from the matter picked in the search.
    if (found.current) document.getElementById(hash.slice(1))?.focus({ preventScroll: true })
    found.current = false
  }, [hash])

  useEffect(() => {
    const done = () => document.documentElement.removeAttribute('data-print')
    window.addEventListener('afterprint', done)
    return () => window.removeEventListener('afterprint', done)
  }, [])

  function show(id: string, button: HTMLElement) {
    tapped.current = button
    void navigate(id ? matterLink(id) : paths.home, { replace: true, preventScrollReset: true })
  }

  /** A matter found in the search opens here. Other results lead to their own page. */
  function showFound(to: string): boolean {
    const id = to.split(`${paths.services}#`)[1]
    if (!id) return false
    found.current = true
    void navigate(matterLink(id), { replace: true })
    return true
  }

  return (
    <>
      <div className={styles.top}>
        <h2>{t('W czym możemy Państwu pomóc?')}</h2>
        <SearchBox
          size="large"
          label="Szukaj czynności lub dokumentów"
          placeholder="Szukaj, np. testament"
          onPick={showFound}
        />
      </div>

      <div className={styles.files} style={{ '--tabs': serviceGroups.length } as CSSProperties}>
        {serviceGroups.map((group) => {
          const open = group === openGroup
          return (
            <Fragment key={group.id}>
              <h3 id={MATTER_PREFIX + group.id} className={styles.tab}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={({ currentTarget }) => show(open && !wide ? '' : group.id, currentTarget)}
                >
                  {group.title}
                  <Icon name="plus" size={22} />
                </button>
              </h3>
              {open && (
                <div
                  className={styles.file}
                  // The last row takes the height that the details need beyond the list.
                  style={{ gridTemplateRows: `repeat(${group.services.length}, auto) 1fr` }}
                >
                  {group.services.map((service) => {
                    const selected = service === openService
                    return (
                      <Fragment key={service.id}>
                        <h4 className={styles.matter}>
                          <button
                            type="button"
                            aria-expanded={selected}
                            onClick={({ currentTarget }) =>
                              show(selected && !wide ? group.id : service.id, currentTarget)
                            }
                          >
                            {service.title}
                            <Icon name="arrow" size={18} />
                          </button>
                        </h4>
                        {selected && <Details service={service} />}
                      </Fragment>
                    )
                  })}
                </div>
              )}
            </Fragment>
          )
        })}
      </div>
    </>
  )
}

function Details({ service }: { service: Service }) {
  function print() {
    document.documentElement.setAttribute('data-print', 'matter')
    window.print()
  }

  return (
    <article id={MATTER_PREFIX + service.id} className={styles.details} tabIndex={-1} data-matter>
      <p className={styles.title}>{service.title}</p>
      {service.text.map((paragraph, index) => (
        <p key={index} className={styles.text}>
          {paragraph}
        </p>
      ))}

      <div className={styles.lists}>
        <div>
          <h5>{t('Dokumenty do tej sprawy')}</h5>
          {service.documents ? (
            <Checklist items={service.documents.items} />
          ) : (
            <p>{t('Lista zależy od szczegółów sprawy. Podamy ją telefonicznie lub e-mailem.')}</p>
          )}
        </div>
        {alwaysNeeded.length > 0 && (
          <div>
            <h5>Potrzebne zawsze</h5>
            <Checklist items={alwaysNeeded} />
          </div>
        )}
      </div>

      <div className={styles.bottom}>
        <div>
          <h5>Wynagrodzenie notariusza</h5>
          {service.prices.length > 0 ? (
            <PriceList prices={service.prices} withNote />
          ) : (
            <p>{fees.intro}</p>
          )}
        </div>
        <div className={styles.actions}>
          <a className="button" href={office.phone.href}>
            <Icon name="phone" />
            {office.phone.label}
          </a>
          <button type="button" className="button quiet" onClick={print}>
            <Icon name="print" />
            Drukuj
          </button>
        </div>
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
    </article>
  )
}
