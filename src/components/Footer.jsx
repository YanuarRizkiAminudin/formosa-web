import { Link } from 'react-router-dom'
import { student } from '../data/manifest'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <p className={styles.name}>
            {student.name}
            <span className={styles.nameZh}> ({student.nameZh})</span>
          </p>
          <p className={styles.institution}>{student.institution}</p>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <Link to="/">Overview</Link>
          <Link to="/presentations">Presentations</Link>
          <Link to="/reports">Reports</Link>
          <Link to="/application">Application</Link>
          <Link to="/about">About</Link>
        </nav>

        <p className={styles.note}>
          Academic Project Submission Portal · 2026
        </p>
      </div>
    </footer>
  )
}
