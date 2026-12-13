import { useState } from 'react'
import YouTubePlayer from '../components/YouTubePlayer'
import LanguageSelector from '../components/LanguageSelector'
import DocumentCard from '../components/DocumentCard'
import styles from './ProjectSection.module.css'

export default function ProjectSection({ project, showVideos = true, showDocs = true }) {
  const presVideos = project.videos.filter(v => !v.isDemo)
  const demoVideos = project.videos.filter(v => v.isDemo)
  const initialId  = presVideos[0]?.id ?? project.videos[0]?.id ?? null
  const [activeId, setActiveId] = useState(initialId)

  const activeVideo = project.videos.find(v => v.id === activeId) ?? project.videos[0]

  return (
    <section className={styles.section} aria-labelledby={`project-${project.id}`}>
      {/* Section header */}
      <div className={styles.header}>
        <div className={styles.accentBar} style={{ '--bar-color': project.color }} aria-hidden="true" />
        <div>
          <h2 id={`project-${project.id}`} className={styles.title}>
            {project.title}
            {project.titleZh && (
              <span className={styles.titleZh}> {project.titleZh}</span>
            )}
          </h2>
          <p className={styles.description}>{project.description}</p>
          {project.isFinalProject && (
            <span className={styles.badge}>Final Project</span>
          )}
        </div>
      </div>

      <div className={styles.body}>
        {/* Videos */}
        {showVideos && project.videos.length > 0 && (
          <div className={styles.videoBlock}>
            <div className={styles.videoBlockHeader}>
              <h3 className={styles.blockTitle}>Presentation Recordings</h3>
              {presVideos.length > 1 && (
                <LanguageSelector
                  videos={presVideos}
                  activeId={activeId}
                  onChange={setActiveId}
                />
              )}
            </div>

            {/* Main player */}
            <YouTubePlayer video={activeVideo} projectTitle={project.title} />

            {/* Demo video if exists */}
            {demoVideos.map(v => (
              <div key={v.id} className={styles.demoBlock}>
                <h3 className={styles.blockTitle}>Application Demonstration</h3>
                <YouTubePlayer video={v} projectTitle={project.title} />
              </div>
            ))}
          </div>
        )}

        {/* Documents */}
        {showDocs && project.documents?.length > 0 && (
          <div className={styles.docsBlock}>
            <h3 className={styles.blockTitle}>Documents & Materials</h3>
            <div className={styles.docGrid}>
              {project.documents.map(doc => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
