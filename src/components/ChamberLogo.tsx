import icon from '../assets/izba-notarialna-bialystok-icon.webp'
import styles from './ChamberLogo.module.css'

/** Icon from the official logo of the notary's chamber. Keep its colors and proportions unchanged. */
export function ChamberLogo() {
  return <img className={styles.logo} src={icon} width={166} height={216} alt="Izba Notarialna w Białymstoku" />
}
