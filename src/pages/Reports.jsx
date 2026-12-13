import { projects } from '../data/manifest'
import DocumentCard from '../components/DocumentCard'
import styles from './Reports.module.css'

export default function Reports() {
  // Flatten all documents, grouped by project
  const finalReport = projects
    .find(p => p.id === 'interfacescan')
    ?.documents.find(d => d.isFinalReport)

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Reports & Documents</h1>
          <p className={styles.pageDesc}>
            Presentation scripts, slide decks, and the InterfaceScan final academic report.
            PDF files can be opened in-browser or downloaded. PPTX files download directly.
          </p>
        </div>

        {/* Featured: Final Report */}
        {finalReport && (
          <section className={styles.featured} aria-labelledby="final-report-heading">
            <div className={styles.featuredBadge}>Final Project Report</div>
            <div className={styles.featuredContent}>
              <div className={styles.featuredIcon} aria-hidden="true">📋</div>
              <div className={styles.featuredInfo}>
                <h2 id="final-report-heading" className={styles.featuredTitle}>
                  InterfaceScan — Final Project Report
                </h2>
                <p className={styles.featuredMeta}>
                  PDF · {finalReport.sizeMB} MB · English
                </p>
                <p className={styles.featuredDesc}>
                  The final academic report documenting the InterfaceScan project,
                  including research background, design methodology, implementation,
                  and evaluation results.
                </p>
              </div>
              <div className={styles.featuredActions}>
                <a
                  href={finalReport.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                  aria-label="Read Final Project Report online"
                >
                  Read Final Report
                </a>
                <a
                  href={finalReport.path}
                  download
                  className={styles.btnSecondary}
                  aria-label="Download Final Project Report PDF"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Documents by project */}
        {projects.map(project => (
          project.documents?.length > 0 && (
            <section
              key={project.id}
              className={styles.projectSection}
              aria-labelledby={`docs-${project.id}`}
            >
              <div className={styles.projectHeader}>
                <div
                  className={styles.projectAccent}
                  style={{ background: project.color }}
                  aria-hidden="true"
                />
                <div>
                  <h2 id={`docs-${project.id}`} className={styles.projectTitle}>
                    {project.title}
                    {project.titleZh && (
                      <span className={styles.projectTitleZh}> {project.titleZh}</span>
                    )}
                  </h2>
                  <p className={styles.projectCount}>
                    {project.documents.length} document{project.documents.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className={styles.docGrid}>
                {project.documents.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </section>
          )
        ))}
      </div>
    </div>
  )
}
