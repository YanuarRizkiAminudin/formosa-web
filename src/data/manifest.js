/**
 * Academic Asset Manifest
 * Central configuration for all academic content.
 * To add or update assets, edit this file only.
 */

export const student = {
  name: 'Yanuar Rizki Aminudin',
  nameZh: '安睿祺',
  institution: 'National Formosa University',
  institutionZh: '國立虎尾科技大學',
  program: 'Academic Project Submission',
  email: null, // Add if authorized
}

/**
 * Video path base — files served from public/videos/
 * On Vercel production these must be hosted externally (see MISSING_ASSETS).
 * Replace VIDEO_BASE_URL with your CDN/cloud URL after uploading.
 */
export const VIDEO_BASE_URL = '/videos'

export const projects = [
  {
    id: 'introduction',
    title: 'Personal Introduction',
    titleZh: '個人介紹',
    description:
      'A bilingual self-introduction covering background, academic experience, and research interests at National Formosa University.',
    slug: 'introduction',
    color: '#2563EB',
    videos: [
      {
        id: 'intro-en',
        title: 'Personal Introduction',
        language: 'English',
        languageCode: 'en',
        filename: 'Recording_PresentationEngglish_Introdution.mp4',
        sizeMB: 23.5,
        available: true,
      },
      {
        id: 'intro-zh',
        title: '個人介紹',
        language: 'Mandarin',
        languageCode: 'zh',
        filename: 'Recording_PresentationMandarin_Introdution.mp4',
        sizeMB: 27.9,
        available: true,
      },
    ],
    documents: [
      {
        id: 'intro-script-pdf',
        title: 'Introduction Script',
        type: 'PDF',
        language: 'English',
        path: '/documents/Introduction_Script.pdf',
        sizeMB: 0.4,
        available: true,
        action: 'download',
      },
      {
        id: 'intro-pptx',
        title: 'Introduction Presentation',
        type: 'PPTX',
        language: 'English',
        path: '/documents/Introduction_Presentation.pptx',
        sizeMB: 4.0,
        available: true,
        action: 'download',
      },
    ],
  },
  {
    id: 'universal-design',
    title: 'Universal Design Principles',
    titleZh: '通用設計原則',
    description:
      'An academic presentation on the seven principles of universal design and their application in product and architectural contexts.',
    slug: 'universal-design',
    color: '#7C3AED',
    videos: [
      {
        id: 'ud-en',
        title: 'Universal Design Principles',
        language: 'English',
        languageCode: 'en',
        filename: 'Recording_PresentationEngglish_Principle.mp4',
        sizeMB: 213.4,
        available: true,
      },
      {
        id: 'ud-zh',
        title: '通用設計原則',
        language: 'Mandarin',
        languageCode: 'zh',
        filename: 'Recording_PresentationMandarin_Principle.mp4',
        sizeMB: 59.4,
        available: true,
      },
    ],
    documents: [
      {
        id: 'ud-script-pdf',
        title: 'Universal Design Script',
        type: 'PDF',
        language: 'English / 中文',
        path: '/documents/UniversalDesign_Script.pdf',
        sizeMB: 0.4,
        available: true,
        action: 'download',
      },
      {
        id: 'ud-pptx-en',
        title: 'Universal Design Presentation (English)',
        type: 'PPTX',
        language: 'English',
        path: '/documents/UniversalDesign_Presentation_English.pptx',
        sizeMB: 0.1,
        available: true,
        action: 'download',
      },
      {
        id: 'ud-pptx-zh',
        title: 'Universal Design Presentation (Mandarin)',
        type: 'PPTX',
        language: 'Traditional Chinese',
        path: '/documents/UniversalDesign_Presentation_Mandarin.pptx',
        sizeMB: 0.1,
        available: true,
        action: 'download',
      },
    ],
  },
  {
    id: 'interfacescan',
    title: 'InterfaceScan',
    titleZh: '介面掃描器',
    description:
      'A final academic project presenting the InterfaceScan application — an Android tool for interface analysis and scanning.',
    slug: 'interfacescan',
    color: '#059669',
    isFinalProject: true,
    videos: [
      {
        id: 'iscan-demo',
        title: 'Application Demonstration',
        language: 'Demo',
        languageCode: 'demo',
        filename: 'Recording_Apps_InterfaceScanner.mp4',
        sizeMB: 211.9,
        available: true,
        isDemo: true,
      },
      {
        id: 'iscan-en',
        title: 'InterfaceScan Presentation',
        language: 'English',
        languageCode: 'en',
        filename: 'Recording_PresentationEngglish_interfaceScanner.mp4',
        sizeMB: 271.5,
        available: true,
      },
      {
        id: 'iscan-zh',
        title: 'InterfaceScan 簡報',
        language: 'Mandarin',
        languageCode: 'zh',
        filename: 'Recording_PresentationMandarin_interfaceScanner.mp4',
        sizeMB: 175.3,
        available: true,
      },
    ],
    documents: [
      {
        id: 'iscan-report-pdf',
        title: 'Final Project Report',
        type: 'PDF',
        language: 'English',
        path: '/documents/InterfaceScan_Final_Project_Report.pdf',
        sizeMB: 0.7,
        available: true,
        action: 'preview',
        isFinalReport: true,
      },
      {
        id: 'iscan-script-en-pdf',
        title: 'Presentation Script (English)',
        type: 'PDF',
        language: 'English',
        path: '/documents/InterfaceScan_Script_English.pdf',
        sizeMB: 0.2,
        available: true,
        action: 'download',
      },
      {
        id: 'iscan-script-zh-pdf',
        title: 'Presentation Script (Mandarin)',
        type: 'PDF',
        language: 'Traditional Chinese',
        path: '/documents/InterfaceScan_Script_Mandarin.pdf',
        sizeMB: 0.2,
        available: true,
        action: 'download',
      },
      {
        id: 'iscan-pptx-en',
        title: 'Presentation Slides (English)',
        type: 'PPTX',
        language: 'English',
        path: '/documents/InterfaceScan_Presentation_English.pptx',
        sizeMB: 2.9,
        available: true,
        action: 'download',
      },
      {
        id: 'iscan-pptx-zh',
        title: 'Presentation Slides (Mandarin)',
        type: 'PPTX',
        language: 'Traditional Chinese',
        path: '/documents/InterfaceScan_Presentation_Mandarin.pptx',
        sizeMB: 2.9,
        available: true,
        action: 'download',
      },
    ],
    apk: {
      id: 'iscan-apk',
      title: 'InterfaceScan Android App',
      filename: 'InterfaceScan.apk',
      path: '/documents/InterfaceScan.apk',
      available: false, // APK not yet provided
      version: null,
      sizeMB: null,
      minAndroid: null,
      note: 'APK file not yet supplied. Place InterfaceScan.apk in public/documents/ to enable this download.',
    },
  },
]

export const missingAssets = [
  {
    asset: 'InterfaceScan Android APK',
    project: 'InterfaceScan',
    expectedFilename: 'InterfaceScan.apk',
    expectedLocation: 'public/documents/InterfaceScan.apk',
    section: 'Application — Download Android APK',
    action: 'Place the signed APK file in public/documents/ and set apk.available = true in src/data/manifest.js',
  },
  {
    asset: 'Video files on Vercel production',
    project: 'All',
    expectedFilename: 'public/videos/*.mp4 (7 files, ~983 MB total)',
    expectedLocation: 'External host (Google Drive, Cloudflare R2, Bunny CDN, etc.)',
    section: 'All video players',
    action:
      'Upload videos to an external host that supports HTTP range requests. Update VIDEO_BASE_URL in src/data/manifest.js to the external base URL.',
  },
]
