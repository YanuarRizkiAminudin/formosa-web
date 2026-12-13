import { useState } from 'react'
import { projects } from '../data/manifest'
import VideoPlayer from '../components/VideoPlayer'
import DocumentCard from '../components/DocumentCard'
import styles from './Application.module.css'

export default function Application() {
  const project = projects.find(p => p.id === 'interfacescan')
  if (!project) return null

  const demoVideo = project.videos.find(v => v.isDemo)
  const presVideos = project.videos.filter(v => !v.isDemo)
  const [activePresId, setActivePresId] = useState(presVideos[0]?.id ?? null)
  const activePres = presVideos.find(v => v.id === activePresId) ?? presVideos[0]

  const { apk } = project

  return (
    <div className={styles.page}>
      <div className="container">

        {/* ── Page header ──────────────────────────────── */}
        <div className={styles.pageHeader}>
          <div className={styles.appIconWrapper} aria-hidden="true">
            <span className={styles.appIcon}>📱</span>
          </div>
          <div>
            <div className={styles.projectTag}>Final Academic Project</div>
            <h1 className={styles.pageTitle}>InterfaceScan</h1>
            <p className={styles.pageDesc}>
              An Android application for interface analysis and scanning,
              developed as the final deliverable of this academic program.
            </p>
          </div>
        </div>

        {/* ── APK Download ─────────────────────────────── */}
        <section className={styles.apkSection} aria-labelledby="apk-heading">
          <h2 id="apk-heading" className={styles.sectionTitle}>Download Android Application</h2>

          {apk.available ? (
            <div className={styles.apkCard}>
              <div className={styles.apkInfo}>
                <div className={styles.apkIconWrap} aria-hidden="true">🤖</div>
                <div>
                  <p className={styles.apkName}>{apk.title}</p>
                  <div className={styles.apkMeta}>
                    {apk.version && <span>Version {apk.version}</span>}
                    {apk.sizeMB  && <><span>·</span><span>{apk.sizeMB} MB</span></>}
                    {apk.minAndroid && <><span>·</span><span>Android {apk.minAndroid}+</span></>}
                  </div>
                  <p className={styles.apkNote}>
                    This APK is for Android devices only.
                    It cannot be installed on iOS or desktop operating systems.
                  </p>
                </div>
              </div>
              <a
                href={apk.path}
                download={apk.filename}
                className={styles.apkDownloadBtn}
                aria-label="Download InterfaceScan Android APK"
              >
                <span aria-hidden="true">↓</span>
                Download Android APK
              </a>
            </div>
          ) : (
            <div className={styles.apkUnavailable} role="status">
              <div className={styles.apkUnavailIcon} aria-hidden="true">⚠️</div>
              <div>
                <p className={styles.apkUnavailTitle}>APK not yet available</p>
                <p className={styles.apkUnavailDesc}>
                  The Android application package has not been supplied yet.
                  When available, the APK will be placed at{' '}
                  <code>public/documents/InterfaceScan.apk</code> and
                  this download will be activated.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* ── App Demo Video ────────────────────────────── */}
        {demoVideo && (
          <section className={styles.videoSection} aria-labelledby="demo-heading">
            <h2 id="demo-heading" className={styles.sectionTitle}>Application Demonstration</h2>
            <p className={styles.sectionDesc}>
              A screen recording demonstrating the InterfaceScan application in use.
            </p>
            <VideoPlayer video={demoVideo} projectTitle="InterfaceScan" />
          </section>
        )}

        {/* ── Presentation Recordings ───────────────────── */}
        {presVideos.length > 0 && (
          <section className={styles.videoSection} aria-labelledby="pres-heading">
            <div className={styles.videoSectionHeader}>
              <div>
                <h2 id="pres-heading" className={styles.sectionTitle}>Presentation Recordings</h2>
                <p className={styles.sectionDesc}>Final project presentation in English and Mandarin.</p>
              </div>
              <div className={styles.langTabs} role="group" aria-label="Select language">
                {presVideos.map(v => (
                  <button
                    key={v.id}
                    onClick={() => setActivePresId(v.id)}
                    className={`${styles.langTab} ${v.id === activePresId ? styles.langTabActive : ''}`}
                    aria-pressed={v.id === activePresId}
                  >
                    {v.language === 'English' ? '🇺🇸 English' : '🇹🇼 Mandarin'}
                  </button>
                ))}
              </div>
            </div>
            {activePres && <VideoPlayer video={activePres} projectTitle="InterfaceScan" />}
          </section>
        )}

        {/* ── Documents ─────────────────────────────────── */}
        {project.documents?.length > 0 && (
          <section className={styles.docsSection} aria-labelledby="docs-heading">
            <h2 id="docs-heading" className={styles.sectionTitle}>Reports & Presentation Materials</h2>
            <p className={styles.sectionDesc}>
              Final report, presentation slides, and presentation scripts in both languages.
            </p>
            <div className={styles.docGrid}>
              {project.documents.map(doc => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}
