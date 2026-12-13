import { Link } from 'react-router-dom'
import { student, projects, missingAssets } from '../data/manifest'
import styles from './About.module.css'

export default function About() {
  return (
    <div className={styles.page}>
      <div className="container">

        {/* ── Page header ──────────────────────────────── */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>About This Portal</h1>
          <p className={styles.pageDesc}>
            Submission context, student identity, and asset registry.
          </p>
        </div>

        {/* ── Student Identity ──────────────────────────── */}
        <section className={styles.section} aria-labelledby="student-heading">
          <h2 id="student-heading" className={styles.sectionTitle}>Student</h2>
          <div className={styles.identityCard}>
            <div className={styles.avatarCircle} aria-hidden="true">
              <span className={styles.avatarInitials}>YRA</span>
            </div>
            <div className={styles.identityInfo}>
              <p className={styles.identityName}>
                {student.name}
                <span className={styles.identityNameZh}> ({student.nameZh})</span>
              </p>
              <p className={styles.identityInstitution}>{student.institution}</p>
              <p className={styles.identityInstitutionZh}>{student.institutionZh}</p>
            </div>
          </div>
        </section>

        {/* ── Portal Description ───────────────────────── */}
        <section className={styles.section} aria-labelledby="portal-heading">
          <h2 id="portal-heading" className={styles.sectionTitle}>About This Portal</h2>
          <div className={styles.prose}>
            <p>
              This website is a personal academic submission portal created to
              provide convenient access to all project deliverables submitted
              as part of coursework at National Formosa University.
            </p>
            <p>
              The portal is not an official university website or endorsed by
              any institutional authority. It is maintained by the student solely
              for academic submission and review purposes.
            </p>
            <p>
              The professor can browse all deliverables — presentation recordings,
              reports, presentation materials, and the Android application — from
              one organized location without navigating separate files or folders.
            </p>
          </div>
        </section>

        {/* ── Asset Registry ───────────────────────────── */}
        <section className={styles.section} aria-labelledby="registry-heading">
          <h2 id="registry-heading" className={styles.sectionTitle}>Asset Registry</h2>
          <p className={styles.sectionDesc}>
            All available academic files referenced by this portal.
          </p>

          {projects.map(project => (
            <div key={project.id} className={styles.registryGroup}>
              <h3 className={styles.registryTitle} style={{ '--c': project.color }}>
                {project.title}
              </h3>

              <div className={styles.registryTable} role="table" aria-label={`${project.title} assets`}>
                <div className={styles.registryHead} role="row">
                  <span role="columnheader">File</span>
                  <span role="columnheader">Type</span>
                  <span role="columnheader">Language</span>
                  <span role="columnheader">Status</span>
                </div>

                {project.videos.map(v => (
                  <div key={v.id} className={styles.registryRow} role="row">
                    <span role="cell" className={styles.registryFile}>{v.filename}</span>
                    <span role="cell" className={styles.registryType}>MP4</span>
                    <span role="cell">{v.isDemo ? 'Demo' : v.language}</span>
                    <span role="cell">
                      <span className={`${styles.statusBadge} ${v.available ? styles.statusOk : styles.statusMissing}`}>
                        {v.available ? 'Available' : 'Missing'}
                      </span>
                    </span>
                  </div>
                ))}

                {project.documents?.map(d => (
                  <div key={d.id} className={styles.registryRow} role="row">
                    <span role="cell" className={styles.registryFile}>
                      {d.path.split('/').pop()}
                    </span>
                    <span role="cell" className={styles.registryType}>{d.type}</span>
                    <span role="cell">{d.language}</span>
                    <span role="cell">
                      <span className={`${styles.statusBadge} ${d.available ? styles.statusOk : styles.statusMissing}`}>
                        {d.available ? 'Available' : 'Missing'}
                      </span>
                    </span>
                  </div>
                ))}

                {project.apk && (
                  <div className={styles.registryRow} role="row">
                    <span role="cell" className={styles.registryFile}>{project.apk.filename}</span>
                    <span role="cell" className={styles.registryType}>APK</span>
                    <span role="cell">Android</span>
                    <span role="cell">
                      <span className={`${styles.statusBadge} ${project.apk.available ? styles.statusOk : styles.statusMissing}`}>
                        {project.apk.available ? 'Available' : 'Missing'}
                      </span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* ── Missing Assets ───────────────────────────── */}
        {missingAssets.length > 0 && (
          <section className={styles.section} aria-labelledby="missing-heading">
            <h2 id="missing-heading" className={styles.sectionTitle}>Missing Assets</h2>
            <p className={styles.sectionDesc}>
              The following files need to be supplied to complete all portal functionality.
            </p>
            <div className={styles.missingList}>
              {missingAssets.map((item, i) => (
                <div key={i} className={styles.missingItem}>
                  <div className={styles.missingHeader}>
                    <span className={styles.missingIcon} aria-hidden="true">⚠</span>
                    <span className={styles.missingAsset}>{item.asset}</span>
                  </div>
                  <dl className={styles.missingDetails}>
                    <dt>Project</dt>        <dd>{item.project}</dd>
                    <dt>Expected file</dt>  <dd><code>{item.expectedFilename}</code></dd>
                    <dt>Location</dt>       <dd><code>{item.expectedLocation}</code></dd>
                    <dt>Affects</dt>        <dd>{item.section}</dd>
                    <dt>Required action</dt><dd>{item.action}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Navigation ───────────────────────────────── */}
        <section className={styles.section} aria-labelledby="nav-heading">
          <h2 id="nav-heading" className={styles.sectionTitle}>Navigate to</h2>
          <div className={styles.navCards}>
            <Link to="/presentations" className={styles.navCard}>
              <span className={styles.navCardIcon} aria-hidden="true">🎥</span>
              <span>Watch Presentations</span>
            </Link>
            <Link to="/reports" className={styles.navCard}>
              <span className={styles.navCardIcon} aria-hidden="true">📄</span>
              <span>Read Reports</span>
            </Link>
            <Link to="/application" className={styles.navCard}>
              <span className={styles.navCardIcon} aria-hidden="true">📱</span>
              <span>InterfaceScan App</span>
            </Link>
          </div>
        </section>

      </div>
    </div>
  )
}
