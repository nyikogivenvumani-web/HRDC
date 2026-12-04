// Menu structure copied from https://hrdcsa.org.za/ (labels and order unchanged).
// `to` = page inside this React site (same path as the old site, so old links keep working).
// `href` = page not rebuilt yet: links to the current live site for now.

const LIVE = 'https://hrdcsa.org.za'

export const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'About us',
    children: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Who We Are', to: '/who-we-are' },
      { label: 'Governance Structure', to: '/governance-structure-5' },
      { label: 'The Secretariat', to: '/secretariat' },
    ],
  },
  {
    label: 'The Strategy',
    children: [
      { label: 'About The HRD Strategy', to: '/the-strategy' },
      { label: 'Strategy Document', to: '/strategy-document' },
    ],
  },
  {
    label: 'Priority Areas',
    children: [{ label: '2010-2015', to: '/priority-areas' }],
  },
  {
    label: 'News & Publications',
    children: [
      { label: 'Reports', to: '/category/reports' },
      { label: 'News & Media', to: '/news-media' },
      { label: 'Publications & Reports', to: '/publications-reports' },
      { label: 'Research Reports', to: '/research-reports' },
      { label: 'Articles', to: '/category/articles' },
    ],
  },
  {
    label: 'Conference',
    children: [
      { label: 'Worker Education', to: '/Conference' },
      {
        label: 'Summit',
        children: [
          { label: '1st HRDC Summit 2014', to: '/summit2014' },
          { label: '2nd HRDC Summit 2016', to: '/summit2016' },
          { label: '3RD HRDC Summit 2018', to: '/generic/3rdHRDCSummit' },
          // Separate site (its security certificate was failing when checked on 2026-12-04).
          { label: '4th HRDC Summit 2021', href: 'https://summit-2021.hrdcsa.org.za/' },
          { label: '5th HRDC Summit 2026', to: '/generic/5thHRDCSummit' },
        ],
      },
    ],
  },
  { label: 'Contact Us', to: '/contact-us' },
]

export const footerLinks = [
  { label: 'Terms and Conditions', href: `${LIVE}/terms-and-conditions/` },
  { label: 'Privacy Policy', href: `${LIVE}/privacy-policy-2/` },
  { label: 'Disclaimer', href: `${LIVE}/disclaimer/` },
]
