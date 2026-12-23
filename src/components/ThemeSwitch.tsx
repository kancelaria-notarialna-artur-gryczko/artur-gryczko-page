import { toggleTheme, useTheme } from '../lib/theme.ts'
import { Icon } from './Icon.tsx'
import styles from './ThemeSwitch.module.css'

/** Switches between light and dark. `labeled` shows the text next to the icon. */
export function ThemeSwitch({ labeled = false }: { labeled?: boolean }) {
  const theme = useTheme()
  const label = theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'

  return (
    <button
      type="button"
      className={labeled ? 'button quiet' : styles.iconButton}
      aria-label={label}
      title={labeled ? undefined : label}
      onClick={(event) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        toggleTheme({ x: left + width / 2, y: top + height / 2 })
      }}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={labeled ? 20 : 22} />
      {labeled && label}
    </button>
  )
}
