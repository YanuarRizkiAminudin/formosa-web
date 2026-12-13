import styles from './YouTubePlayer.module.css'

const LANG_LABEL = { en: 'English', zh: 'Mandarin 中文', demo: 'App Demo' }
const LANG_COLOR = { en: 'blue', zh: 'purple', demo: 'green' }

export default function YouTubePlayer({ video, projectTitle }) {
  const langCode  = video.languageCode || 'en'
  const badgeColor = LANG_COLOR[langCode] || 'blue'

  // Not configured yet
  if (!video.youtubeId) {
    return (
      <div className={styles.player}>
        <div className={styles.playerHeader}>
          <div className={styles.playerMeta}>
            <span className={`${styles.langBadge} ${styles[`lang-${badgeColor}`]}`}>
              {LANG_LABEL[langCode] || video.language}
            </span>
          </div>
          <h3 className={styles.playerTitle}>{video.title}</h3>
          {projectTitle && <p className={styles.playerProject}>{projectTitle}</p>}
        </div>
        <div className={styles.pending}>
          <span className={styles.pendingIcon} aria-hidden="true">▶</span>
          <p className={styles.pendingTitle}>Video coming soon</p>
          <p className={styles.pendingDesc}>
            Upload this recording to YouTube, then paste the video URL to activate playback.
          </p>
          <p className={styles.pendingFile}>{video.filename}</p>
        </div>
      </div>
    )
  }

  const embedUrl = `https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1`

  // Detect YouTube Shorts (portrait aspect ratio)
  const isShorts = video.youtubeId === video.youtubeId && video.isShorts

  return (
    <div className={styles.player} role="region" aria-label={`Video: ${video.title}`}>
      <div className={styles.playerHeader}>
        <div className={styles.playerMeta}>
          <span className={`${styles.langBadge} ${styles[`lang-${badgeColor}`]}`}>
            {LANG_LABEL[langCode] || video.language}
          </span>
          {video.isDemo && (
            <span className={`${styles.langBadge} ${styles['lang-green']}`}>App Demo</span>
          )}
        </div>
        <h3 className={styles.playerTitle}>{video.title}</h3>
        {projectTitle && <p className={styles.playerProject}>{projectTitle}</p>}
      </div>

      <div className={`${styles.videoWrapper} ${isShorts ? styles.videoWrapperPortrait : ''}`}>
        <iframe
          className={styles.iframe}
          src={embedUrl}
          title={`${video.title} — ${LANG_LABEL[langCode] || video.language}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  )
}
