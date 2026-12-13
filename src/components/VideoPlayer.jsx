import { useRef, useState, useEffect } from 'react'
import { VIDEO_BASE_URL } from '../data/manifest'
import styles from './VideoPlayer.module.css'

const LANG_BADGE = { en: 'English', zh: 'Mandarin 中文', demo: 'Demo' }
const LANG_COLOR = { en: 'blue', zh: 'purple', demo: 'green' }

export default function VideoPlayer({ video, projectTitle }) {
  const videoRef = useRef(null)
  const [state, setState] = useState('idle') // idle | loading | playing | paused | error
  const [errorMsg, setErrorMsg] = useState('')

  const src = `${VIDEO_BASE_URL}/${video.filename}`

  // Reset if video changes
  useEffect(() => {
    setState('idle')
    setErrorMsg('')
    if (videoRef.current) {
      videoRef.current.load()
    }
  }, [video.filename])

  const handleError = () => {
    setState('error')
    setErrorMsg(
      'This video is not available in the current environment. ' +
      'Videos are served locally or from an external host. ' +
      'Contact the student to access the original recording.'
    )
  }

  const handlePlay  = () => setState('playing')
  const handlePause = () => setState('paused')
  const handleWaiting = () => setState('loading')
  const handleCanPlay = () => {
    if (state === 'loading') setState('paused')
  }

  const langCode  = video.languageCode || 'en'
  const badgeColor = LANG_COLOR[langCode] || 'blue'

  return (
    <div className={styles.player} role="region" aria-label={`Video: ${video.title}`}>
      {/* Header */}
      <div className={styles.playerHeader}>
        <div className={styles.playerMeta}>
          <span className={`${styles.langBadge} ${styles[`lang-${badgeColor}`]}`}>
            {LANG_BADGE[langCode] || video.language}
          </span>
          {video.isDemo && (
            <span className={`${styles.langBadge} ${styles['lang-green']}`}>App Demo</span>
          )}
        </div>
        <h3 className={styles.playerTitle}>{video.title}</h3>
        {projectTitle && (
          <p className={styles.playerProject}>{projectTitle}</p>
        )}
      </div>

      {/* Video element */}
      <div className={styles.videoWrapper}>
        {state === 'error' ? (
          <div className={styles.errorState} role="alert">
            <span className={styles.errorIcon} aria-hidden="true">⚠</span>
            <p className={styles.errorTitle}>Video unavailable</p>
            <p className={styles.errorMsg}>{errorMsg}</p>
          </div>
        ) : (
          <video
            ref={videoRef}
            className={styles.video}
            controls
            preload="metadata"
            onError={handleError}
            onPlay={handlePlay}
            onPause={handlePause}
            onWaiting={handleWaiting}
            onCanPlay={handleCanPlay}
            aria-label={`${video.title} — ${LANG_BADGE[langCode] || video.language} presentation recording`}
          >
            <source src={src} type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        )}
      </div>

      {/* Footer info */}
      <div className={styles.playerFooter}>
        <span className={styles.fileInfo}>
          MP4 · {video.sizeMB} MB
        </span>
        {state !== 'error' && (
          <a
            href={src}
            download={video.filename}
            className={styles.downloadLink}
            aria-label={`Download ${video.title} recording`}
          >
            ↓ Download
          </a>
        )}
      </div>
    </div>
  )
}
