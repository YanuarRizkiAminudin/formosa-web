import { useState } from 'react'
import { projects } from '../data/manifest'
import YouTubePlayer from '../components/YouTubePlayer'
import DocumentCard from '../components/DocumentCard'
import styles from './Application.module.css'

export default function Application() {
  const project = projects.find(p => p.id === 'interfacescan')
  if (!project) return null

  const demoVideo  = project.videos.find(v => v.isDemo)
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
                    {apk.version    && <span>Version {apk.version}</span>}
                    {apk.sizeMB     && <><span>·</span><span>{apk.sizeMB} MB</span></>}
                    {apk.minAndroid && <><span>·</span><span>Android {apk.minAndroid}+</span></>}
                  </div>
                  <p className={styles.apkNote}>
                    For Android devices only. File size 277 MB — download may take a few minutes depending on connection speed.
                    After download completes, tap the file to install.
                  </p>
                </div>
              </div>
              <a
                href={apk.path}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.apkDownloadBtn}
                aria-label="Download InterfaceScan Android APK"
              >
                ↓ Download Android APK
              </a>
            </div>
          ) : (
            <div className={styles.apkUnavailable} role="status">
              <span className={styles.apkUnavailIcon} aria-hidden="true">⚠️</span>
              <div>
                <p className={styles.apkUnavailTitle}>APK belum tersedia</p>
                <p className={styles.apkUnavailDesc}>
                  File APK belum disupply. Ketika sudah siap, taruh{' '}
                  <code>InterfaceScan.apk</code> di folder{' '}
                  <code>public/documents/</code> untuk mengaktifkan download ini.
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
              Screen recording demonstrating the InterfaceScan application in use.
            </p>
            <YouTubePlayer video={demoVideo} projectTitle="InterfaceScan" />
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
            {activePres && <YouTubePlayer video={activePres} projectTitle="InterfaceScan" />}
          </section>
        )}

        {/* ── Documents ─────────────────────────────────── */}
        {project.documents?.length > 0 && (
          <section className={styles.docsSection} aria-labelledby="docs-heading">
            <h2 id="docs-heading" className={styles.sectionTitle}>Reports & Presentation Slides</h2>
            <p className={styles.sectionDesc}>
              Final academic report and presentation slide decks in English and Mandarin.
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
