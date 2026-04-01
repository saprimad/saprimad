/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Mad Sapri Tumiran',
  author: 'Mad Sapri Tumiran',
  headerTitle: 'Mad Sapri Tumiran',
  description:
    'Pharmacist, PhD Candidate in Pharmacy Practice, and researcher focused on cannabis policy, social acceptance, netnography, and mixed-methods research.',
  language: 'en-us',
  theme: 'system',
  siteUrl: 'https://madsapritumiran.com',
  siteRepo: '',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: 'contact@madsapritumiran.com',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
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
