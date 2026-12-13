import styles from './LanguageSelector.module.css'

const LABELS = {
  en:   { label: 'English',  flag: '🇺🇸' },
  zh:   { label: 'Mandarin', flag: '🇹🇼' },
  demo: { label: 'Demo',     flag: '📱'  },
}

export default function LanguageSelector({ videos, activeId, onChange }) {
  return (
    <div className={styles.selector} role="group" aria-label="Select presentation language">
      {videos.map(video => {
        const lang = LABELS[video.languageCode] || { label: video.language, flag: '' }
        const isActive = video.id === activeId
        return (
          <button
            key={video.id}
            onClick={() => onChange(video.id)}
            className={`${styles.btn} ${isActive ? styles.btnActive : ''}`}
            aria-pressed={isActive}
            aria-label={`Watch ${lang.label} recording`}
          >
            <span className={styles.flag} aria-hidden="true">{lang.flag}</span>
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
