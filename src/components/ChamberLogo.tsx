import logo from '../assets/izba-notarialna-bialystok.webp'
import styles from './ChamberLogo.module.css'

/** Official logo of the notary's chamber. Keep its colors and proportions unchanged. */
export function ChamberLogo() {
  return (
    <img
      className={styles.logo}
      src={logo}
      width={983}
      height={216}
      alt="Notariat Rzeczypospolitej, Izba Notarialna w Białymstoku"
    />
  )
}
