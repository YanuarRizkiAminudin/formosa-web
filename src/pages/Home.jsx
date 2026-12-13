import { Link } from 'react-router-dom'
import { student, projects } from '../data/manifest'
import styles from './Home.module.css'

const DELIVERABLE_ICONS = ['🎥', '📄', '📱', '📊']

const quickLinks = [
  {
    to: '/presentations',
    icon: '🎥',
    label: 'Watch Presentations',
    desc: 'English & Mandarin recordings for all three topics',
  },
  {
    to: '/reports',
    icon: '📄',
    label: 'Read Reports',
    desc: 'Final project report, scripts, and presentation materials',
  },
  {
    to: '/application',
    icon: '📱',
    label: 'InterfaceScan App',
    desc: 'App demonstration, documentation, and Android APK',
  },
  {
    to: '/about',
    icon: 'ℹ️',
    label: 'About This Portal',
    desc: 'Student identity and submission context',
  },
]

export default function Home() {
  const totalVideos = projects.reduce((n, p) => n + p.videos.length, 0)
  const totalDocs   = projects.reduce((n, p) => n + (p.documents?.length ?? 0), 0)

  return (
    <div className={styles.page}>
      {/* ── Hero ──────────────────────────────────────── */}
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroBadge}>
            <span>National Formosa University</span>
          </div>

          <h1 id="hero-heading" className={styles.heroTitle}>
            Research, Design<br />& Development.
          </h1>

          <p className={styles.heroDesc}>
            A centralized academic repository containing presentation recordings,
            research reports, design documentation, and application deliverables.
          </p>

          <div className={styles.heroMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Student</span>
              <span className={styles.metaValue}>
                {student.name} <span className={styles.metaZh}>({student.nameZh})</span>
              </span>
            </div>
            <div className={styles.metaDivider} aria-hidden="true" />
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Institution</span>
              <span className={styles.metaValue}>{student.institution}</span>
            </div>
          </div>

          <div className={styles.heroStats} role="list" aria-label="Submission summary">
            <div className={styles.stat} role="listitem">
              <span className={styles.statNum}>{projects.length}</span>
              <span className={styles.statLabel}>Topics</span>
            </div>
            <div className={styles.stat} role="listitem">
              <span className={styles.statNum}>{totalVideos}</span>
              <span className={styles.statLabel}>Recordings</span>
            </div>
            <div className={styles.stat} role="listitem">
              <span className={styles.statNum}>{totalDocs}</span>
              <span className={styles.statLabel}>Documents</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick Access ──────────────────────────────── */}
      <section className={styles.section} aria-labelledby="access-heading">
        <div className="container">
          <h2 id="access-heading" className={styles.sectionTitle}>Access Deliverables</h2>
          <p className={styles.sectionDesc}>
            All academic materials are organized by category for quick access.
          </p>

          <div className={styles.quickGrid} role="list">
            {quickLinks.map(({ to, icon, label, desc }) => (
              <Link key={to} to={to} className={styles.quickCard} role="listitem">
                <span className={styles.quickIcon} aria-hidden="true">{icon}</span>
                <div>
                  <p className={styles.quickLabel}>{label}</p>
                  <p className={styles.quickDesc}>{desc}</p>
                </div>
                <span className={styles.quickArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects Overview ─────────────────────────── */}
      <section className={styles.section} aria-labelledby="projects-heading">
        <div className="container">
          <h2 id="projects-heading" className={styles.sectionTitle}>Academic Topics</h2>
          <p className={styles.sectionDesc}>
            Three topics presented in both English and Mandarin.
          </p>

          <div className={styles.projectList} role="list">
            {projects.map((p, i) => (
              <div key={p.id} className={styles.projectItem} role="listitem">
                <div className={styles.projectNum} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className={styles.projectInfo}>
                  <div className={styles.projectTitleRow}>
                    <h3 className={styles.projectTitle}>{p.title}</h3>
                    {p.titleZh && <span className={styles.projectZh}>{p.titleZh}</span>}
                    {p.isFinalProject && (
                      <span className={styles.finalBadge}>Final Project</span>
                    )}
                  </div>
                  <p className={styles.projectDesc}>{p.description}</p>
                  <div className={styles.projectMeta}>
                    <span>{p.videos.length} recording{p.videos.length !== 1 ? 's' : ''}</span>
                    <span>·</span>
                    <span>{p.documents?.length ?? 0} document{(p.documents?.length ?? 0) !== 1 ? 's' : ''}</span>
                  </div>
                </div>
                <div className={styles.projectLinks}>
                  <Link
                    to={`/presentations#${p.id}`}
                    className={styles.projectLinkBtn}
                    aria-label={`Watch ${p.title} presentation`}
                  >
                    Watch
                  </Link>
                  <Link
                    to="/reports"
                    className={`${styles.projectLinkBtn} ${styles.projectLinkBtnOutline}`}
                    aria-label={`View ${p.title} documents`}
                  >
                    Documents
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
