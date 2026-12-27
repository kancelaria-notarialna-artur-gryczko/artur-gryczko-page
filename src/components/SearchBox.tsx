import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { office } from '../content/office.ts'
import { queryTokens, search } from '../lib/search.ts'
import { fold } from '../lib/text.ts'
import { Icon } from './Icon.tsx'
import styles from './SearchBox.module.css'

type SearchBoxProps = {
  label: string
  placeholder: string
  /** `large` has a taller field. */
  size?: 'compact' | 'large'
  onNavigate?: () => void
  /** Gets the address of the chosen result. Returns true if it has shown the result itself. */
  onPick?: (to: string) => boolean
}

function Highlighted({ text, tokens }: { text: string; tokens: string[] }) {
  return text.split(/(\s+)/).map((word, i) => {
    const folded = fold(word)
    const hit = tokens.find((token) => folded.startsWith(token))
    if (!hit) return word
    return (
      <span key={i}>
        <mark>{word.slice(0, hit.length)}</mark>
        {word.slice(hit.length)}
      </span>
    )
  })
}

export function SearchBox({ label, placeholder, size = 'compact', onNavigate, onPick }: SearchBoxProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const results = useMemo(() => search(query), [query])
  const tokens = useMemo(() => queryTokens(query), [query])
  const expanded = open && tokens.length > 0

  function go(to: string) {
    setOpen(false)
    setQuery('')
    inputRef.current?.blur()
    if (onPick?.(to)) return
    onNavigate?.()
    void navigate(to, { viewTransition: to.split('#')[0] !== pathname })
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape' && expanded) {
      // Closes only the results, not the mobile menu around them.
      event.stopPropagation()
      setOpen(false)
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length > 0) {
      event.preventDefault()
      setOpen(true)
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((index) => (index + step + results.length) % results.length)
    }
  }

  return (
    <form
      className={styles.search}
      data-size={size}
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        const result = results[active]
        if (result) go(result.to)
      }}
    >
      <label htmlFor={`${id}-input`} className="visually-hidden">
        {label}
      </label>
      <div className={styles.field}>
        <Icon name="search" size={size === 'large' ? 24 : 18} />
        <input
          ref={inputRef}
          id={`${id}-input`}
          type="search"
          role="combobox"
          autoComplete="off"
          enterKeyHint="search"
          placeholder={placeholder}
          aria-expanded={expanded}
          aria-controls={`${id}-results`}
          aria-autocomplete="list"
          aria-activedescendant={expanded && results.length > 0 ? `${id}-${active}` : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
        />
      </div>

      {expanded && (
        // Keeps focus in the field, so a click is not lost to the blur handler.
        <div className={styles.popover} onMouseDown={(event) => event.preventDefault()}>
          <ul id={`${id}-results`} role="listbox" aria-label="Wyniki wyszukiwania">
            {results.map((result, index) => (
              <li
                key={result.to + result.title}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === active}
                onMouseMove={() => setActive(index)}
                onClick={() => go(result.to)}
              >
                <span className={styles.title}>
                  <Highlighted text={result.title} tokens={tokens} />
                </span>
                <span className={styles.section}>{result.section}</span>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className={styles.empty}>
              Nie znaleźliśmy takiego hasła. Proszę spróbować innego słowa albo zadzwonić:{' '}
              <a href={office.phone.href}>{office.phone.label}</a>.
            </p>
          )}
        </div>
      )}
      <p className="visually-hidden" role="status">
        {expanded && (results.length > 0 ? `Liczba wyników: ${results.length}` : 'Brak wyników')}
      </p>
    </form>
  )
}
