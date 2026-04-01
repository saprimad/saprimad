/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Mad Sapri Tumiran | Academic & Professional Profile',
  author: 'Mad Sapri Tumiran',
  headerTitle: 'Mad Sapri Tumiran',
  description:
    'Pharmacist, Counsellor, and PhD Candidate at Universiti Teknologi MARA (UiTM), Ministry of Health Malaysia. Research focus includes pharmacy practice, substance use, cannabis policy, social acceptance, netnography, and digital research methods.',
  language: 'en-us',
  theme: 'system',
  siteUrl: 'https://madsapritumiran.com',
  siteRepo: '',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: 'saprimad@moh.gov.my',
  github: 'https://github.com',
  linkedin: 'https://www.linkedin.com',
  locale: 'en-US',
  stickyNav: true,
  analytics: {
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
  },
  newsletter: {
    provider: '',
  },
  comments: {
    provider: '',
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
