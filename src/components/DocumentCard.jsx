import styles from './DocumentCard.module.css'

const TYPE_ICONS = {
  PDF:  { icon: '📄', color: 'red'  },
  PPTX: { icon: '📊', color: 'orange' },
  DOCX: { icon: '📝', color: 'blue'  },
  APK:  { icon: '📱', color: 'green' },
}

export default function DocumentCard({ doc }) {
  const meta = TYPE_ICONS[doc.type] || { icon: '📎', color: 'gray' }
  const canPreview = doc.action === 'preview' && doc.type === 'PDF' && doc.available

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={`${styles.icon} ${styles[`icon-${meta.color}`]}`} aria-hidden="true">
          {meta.icon}
        </span>
        <div className={styles.info}>
          <p className={styles.title}>{doc.title}</p>
          <div className={styles.meta}>
            <span className={styles.type}>{doc.type}</span>
            {doc.language && <span className={styles.sep}>·</span>}
            {doc.language && <span className={styles.lang}>{doc.language}</span>}
            {doc.sizeMB > 0 && <span className={styles.sep}>·</span>}
            {doc.sizeMB > 0 && <span className={styles.size}>{doc.sizeMB} MB</span>}
          </div>
        </div>
      </div>

      {!doc.available ? (
        <div className={styles.unavailable}>
          <span className={styles.unavailableIcon} aria-hidden="true">⚠</span>
          <span>File not yet available</span>
        </div>
      ) : (
        <div className={styles.actions}>
          {canPreview && (
            <a
              href={doc.path}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnPrimary}`}
              aria-label={`Read ${doc.title} online`}
            >
              Read PDF
            </a>
          )}
          <a
            href={doc.path}
            download
            className={`${styles.btn} ${canPreview ? styles.btnSecondary : styles.btnPrimary}`}
            aria-label={`Download ${doc.title} (${doc.type})`}
          >
            Download {doc.type}
          </a>
        </div>
      )}
    </div>
  )
}
