import { toggleTheme, useTheme } from '../lib/theme.ts'
import { Icon } from './Icon.tsx'
import styles from './ThemeSwitch.module.css'

/** Switches between light and dark. */
export function ThemeSwitch() {
  const theme = useTheme()
  const label = theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={label}
      title={label}
      onClick={(event) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        toggleTheme({ x: left + width / 2, y: top + height / 2 })
      }}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={22} />
    </button>
  )
}
