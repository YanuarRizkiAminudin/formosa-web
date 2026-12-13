import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { projects } from '../data/manifest'
import YouTubePlayer from '../components/YouTubePlayer'
import LanguageSelector from '../components/LanguageSelector'
import styles from './Presentations.module.css'

export default function Presentations() {
  const { hash } = useLocation()

  // Scroll to hash on load
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [hash])

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Page header */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Presentation Recordings</h1>
          <p className={styles.pageDesc}>
            All presentations are available in both English and Mandarin.
            Select the language tab beneath each topic to switch recordings.
          </p>
        </div>

        {/* Language legend */}
        <div className={styles.legend} role="note" aria-label="Language availability">
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: '#1D4ED8' }} />
            English recording available
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: '#7C3AED' }} />
            Mandarin recording available
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: '#059669' }} />
            Application demonstration
          </span>
        </div>

        {/* One block per project */}
        <div className={styles.projectList}>
          {projects.map((project, index) => (
            <PresentationBlock key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

function PresentationBlock({ project, index }) {
  const presVideos = project.videos.filter(v => !v.isDemo)
  const demoVideos = project.videos.filter(v => v.isDemo)
  const [activeId, setActiveId] = useState(presVideos[0]?.id ?? null)
  const activeVideo = presVideos.find(v => v.id === activeId) ?? presVideos[0]

  return (
    <article
      id={project.id}
      className={styles.block}
      aria-labelledby={`pres-title-${project.id}`}
    >
      {/* Block header */}
      <div className={styles.blockHeader} style={{ '--accent': project.color }}>
        <div className={styles.blockIndex} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className={styles.blockMeta}>
          <div className={styles.blockTitleRow}>
            <h2 id={`pres-title-${project.id}`} className={styles.blockTitle}>
              {project.title}
            </h2>
            {project.titleZh && (
              <span className={styles.blockTitleZh}>{project.titleZh}</span>
            )}
            {project.isFinalProject && (
              <span className={styles.finalTag}>Final Project</span>
            )}
          </div>
          <p className={styles.blockDesc}>{project.description}</p>
        </div>
      </div>

      <div className={styles.blockBody}>
        {/* Presentation videos with language selector */}
        {presVideos.length > 0 && (
          <div className={styles.videoSection}>
            <div className={styles.videoSectionHeader}>
              <h3 className={styles.sectionLabel}>Presentation Recording</h3>
              {presVideos.length > 1 && (
                <LanguageSelector
                  videos={presVideos}
                  activeId={activeId}
                  onChange={setActiveId}
                />
              )}
            </div>
            <YouTubePlayer video={activeVideo} />
          </div>
        )}

        {/* Demo video */}
        {demoVideos.length > 0 && (
          <div className={styles.videoSection}>
            <h3 className={styles.sectionLabel}>Application Demonstration</h3>
            {demoVideos.map(v => (
              <YouTubePlayer key={v.id} video={v} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
