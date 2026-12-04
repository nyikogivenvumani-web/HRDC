// Lists from hrdcsa.org.za: Secretariat staff and strategy documents.
// News, reports and articles are in src/data/posts.js; Publications and Research Reports in src/data/documents.js.

const LIVE = 'https://hrdcsa.org.za'

// Secretariat "Management & Staff" and "Extended HRDC Secretariat Staff", copied exactly from
// https://hrdcsa.org.za/secretariat/ in the live order (including its capitals, e.g. "DR RODNEY MANYIKE").
// photo: null = vacant post.
export const secretariatStaff = [
  { name: "Mr Maliviwe Lumka", title: "Head of Secretariat", photo: "/images/secretariat/mr-maliviwe-lumka.jpg" },
  { name: "Vacant", title: "PA: Head of Secretariat", photo: null },
  { name: "DR RODNEY MANYIKE", title: "Director: HRDC Secretariat", photo: "/images/secretariat/dr-rodney-manyike.jpg" },
  { name: "Ms Lineo Ramataboe", title: "Programme Manager: Administration, Coordination and Communication", photo: "/images/secretariat/ms-lineo-ramataboe.jpg" },
  { name: "Mr Lesley Makhubele", title: "Assistant Director: Administration, Coordination And Communication", photo: "/images/secretariat/mr-lesley-makhubele.jpg" },
  { name: "Mr Sydney Mhlongo", title: "Senior Administrative Clerk: Programme Administration, Coordination and Communication", photo: "/images/secretariat/mr-sydney-mhlongo.jpg" },
  { name: "Ms Blondie Chabani", title: "Programme Manager: Planning, Monitoring, Evaluation and Reporting", photo: "/images/secretariat/ms-blondie-chabani.jpg" },
  { name: "MS DIMAKATSO SEBILOANE", title: "Admin Officer : HRDC Secretariat", photo: "/images/secretariat/ms-dimakatso-sebiloane.jpg" },
  { name: "Ms Makkie Nthite", title: "Assistant Director: Planning, Monitoring, Evaluation & Reporting", photo: "/images/secretariat/ms-makkie-nthite.jpg" },
  { name: "Vacant", title: "Senior Administrative Officer: Programme Policy, Research, Information Systems And Special Projects", photo: null },
  { name: "MS SAMANTHA SENOSHA", title: "Programme Manager: Policy, Research, Information System And Special Projects", photo: "/images/secretariat/ms-samantha-senosha.jpg" },
  { name: "VACANT", title: "Senior Admin Clerk: Planning, Monitoring, Evaluation And Reporting", photo: null },
  { name: "Ms Nombuso Msomi", title: "Senior Admin Officer: Planning, Monitoring, Evaluation And Reporting", photo: "/images/secretariat/ms-nombuso-msomi.jpg" },
  { name: "VACANT", title: "Assistant Director: Policy, Research, Information Systems And Special Project", photo: null },
  { name: "VACANT", title: "Personal Assistant: HRDC Director", photo: null },
  { name: "VACANT", title: "Senior Admin Clerk- Admin, Coordination and Communications", photo: null },
]

export const extendedStaff = [
  { name: "Ms Lerato Lentsoane", role: "Director: Strategy and Special Projects (The Presidency)" },
  { name: "Ms Lorraine More", role: "Deputy Director: Outcomes Facilitation, Basic Education and Skills (DPME)" },
  { name: "Ms Rhulani Makhubele", role: "Manager: Planning, Monitoring and Evaluation, Department of Public Service and Administration (DPSA)" },
  { name: "Mr Sam Bopape", role: "Media Liaison Officer: Special Projects and Events (The Presidency)" },
  { name: "Mr Fanie Ngoma", role: "Director: Media and National Communication, Department of Higher Education and Training (DHET)" },
  { name: "Mr John Zulu", role: "National Skill Fund" },
  { name: "Dr Aron Nkosi", role: "Department of Basic Education (DBE)" },
  { name: "Ms Rose Msiza", role: "Department of Science and Technology (DST)" },
  { name: "Ms Angie Ontong", role: "Director: Department of Trade & Industry" },
]

// Strategy Document page: downloadable documents (links point to the live PDFs). Titles and button labels as on the live page.
// `icon` picks the card's lucide icon (see docIcons in src/pages/StrategyDocument.jsx).
export const strategyDocuments = [
  { title: 'Master Skills Plan for South Africa 2025–2030', href: `${LIVE}/wp-content/uploads/2026/04/MSP.pdf`, button: 'View MSP PDF', icon: 'plan' },
  { title: 'The Reconceptualised Human Resource Development Strategy of South Africa 2025–2035', href: `${LIVE}/wp-content/uploads/2026/04/Reconceptualised-HRD-Strategy.pdf`, button: 'View Strategy PDF', icon: 'idea' },
  { title: 'The Human Resource Development Strategy Towards 2030', href: `${LIVE}/wp-content/uploads/2018/02/HRD-Strategy-Towards-2030-web.pdf`, button: 'Download Strategy Towards 2030', icon: 'target' },
  { title: 'HRDC Strategy Document', href: `${LIVE}/wp-content/uploads/HRDC-Strategy-Document.pdf`, button: 'Download Strategy Document', icon: 'book' },
]
