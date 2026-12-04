// Homepage content from https://hrdcsa.org.za/ (text and links copied from the live page's HTML).

export const hero = {
  badge: 'Human Resource Development Council of South Africa (HRDC)',
  // Heading = the live site's title "HRDC SA – Human Resource Development Council of South Africa"
  title: 'Human Resource Development Council',
  titleAccent: 'of South Africa',
}

// The six slider tiles, in the live order. `link` = where READ MORE goes on the live site
// (the first three go to About Us, the last three to The Strategy, including "ABOUT US").
export const tiles = [
  { image: '/images/home/who-we-are.jpg', heading: 'WHO ARE WE?', text: 'We are the Human Resource Development Council of South Africa (HRDC)', link: '/about-us' },
  { image: '/images/home/what-we-do.jpg', heading: 'WHAT WE DO', text: 'We aim to create an institutional synergy for human resource development in South Africa', link: '/about-us' },
  { image: '/images/home/what-we-do-3.jpg', heading: 'WHAT WE DO', text: 'We aim to create an institutional synergy for human resource development in South Africa', link: '/about-us' },
  { image: '/images/home/hrdc.jpg', heading: 'HUMAN RESOURCE DEVELOPMENT', text: 'Our strategy has been aligned with increasing competition and the expansion of global production systems', link: '/the-strategy' },
  { image: '/images/home/what-we-do-2.jpg', heading: 'WHAT WE DO', text: 'We aim to create an institutional synergy for human resource development in South Africa', link: '/the-strategy' },
  { image: '/images/home/about-us.jpg', heading: 'ABOUT US', text: '', link: '/the-strategy' }, // no text on the live tile
]

// The four cards under the slider. The live cards show excerpts that end in "…".
export const strategyCards = [
  { heading: 'The Strategy', text: 'The need for a robust HRD strategy is still as prevalent in South Africa today as it was at the beginning of our democracy …', link: '/the-strategy' },
  { heading: 'Implementation Plan', text: 'Towards the end of 2010, the HRD Council approved a Five-Point Implementation Plan based on the eight commitments of the …', link: '/priority-areas' },
  { heading: 'Foundational Learning', text: 'In March 2011, the HRDC established the foundational Learning Technical Task Team (TTT) to identify backlog in the …', link: 'https://hrdcsa.org.za/area/foundational-learning/' },
  { heading: 'Enabling Entrepreneurship', text: 'In South Africa it is estimated that 73% of all workers are employed by firms with less than 50 employees; and that 45% …', link: 'https://hrdcsa.org.za/area/enabling-entrepreneurship/' },
]

// "About us" block.
export const about = {
  heading: 'About us',
  subtitle: 'Human Resource Development Council of South Africa (HRDC)',
  items: [
    // The live text ends with a stray " )"; kept as on the live site. Ask the client whether to remove it.
    { heading: 'About us', text: 'We are the Human Resource Development Council of South Africa (HRDC), a national advisory body led and supervised by the office of the Deputy President of South Africa )' },
    {
      heading: 'Our Aims and Objectives',
      text: [
        'To increase productivity and the human resource development needed to successfully transform South Africa into a knowledge economy.',
        'To substantively improve national economic growth and development through the improved competitiveness of the South African economy.',
      ],
    },
    { heading: 'Our Governance Structure', text: 'Government, civil society sectors, organised business, professional bodies, higher education institutions and more are all represented in the Human Resources Development Council.' },
  ],
}
