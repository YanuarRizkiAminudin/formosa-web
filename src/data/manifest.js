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
        youtubeId: 'ugZrS9es_Mc',
        sizeMB: 23.5,
      },
      {
        id: 'intro-zh',
        title: '自我介紹 安睿祺',
        language: 'Mandarin',
        languageCode: 'zh',
        filename: 'Recording_PresentationMandarin_Introdution.mp4',
        youtubeId: 'asUYQhja_QM',
        sizeMB: 27.9,
      },
    ],
    documents: [
      {
        id: 'intro-pptx',
        title: 'Introduction Presentation Slides',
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
        youtubeId: 'jHEC3fEhzgQ',
        sizeMB: 213.4,
      },
      {
        id: 'ud-zh',
        title: '通用設計原則',
        language: 'Mandarin',
        languageCode: 'zh',
        filename: 'Recording_PresentationMandarin_Principle.mp4',
        youtubeId: 'O7sE3Yl-taI',
        sizeMB: 59.4,
      },
    ],
    documents: [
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
        title: 'App Scan Interface Demo',
        language: 'Demo',
        languageCode: 'demo',
        filename: 'Recording_Apps_InterfaceScanner.mp4',
        youtubeId: 'xfVUAd3D7r4',
        sizeMB: 211.9,
        isDemo: true,
      },
      {
        id: 'iscan-en',
        title: 'Individual Project InterfaceScan',
        language: 'English',
        languageCode: 'en',
        filename: 'Recording_PresentationEngglish_interfaceScanner.mp4',
        youtubeId: 'TknbR4YCE4A',
        sizeMB: 271.5,
      },
      {
        id: 'iscan-zh',
        title: '應用程式掃描介面簡報',
        language: 'Mandarin',
        languageCode: 'zh',
        filename: 'Recording_PresentationMandarin_interfaceScanner.mp4',
        youtubeId: 'sGIv2M9kHq4',
        sizeMB: 175.3,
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
]
