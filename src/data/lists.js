// Lists from hrdcsa.org.za: staff, documents, news and reports.
// TODO-CONTENT: titles marked "verify" were read by a tool that may have shortened them.
// Check each one against the screenshots and correct it to the exact live-site wording.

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

// News & Media, newest first. Titles: verify. Author on all posts: "HRDC Digital".
export const news = [
  { title: 'HRDC Annual Report 2024 | 2025', date: '25 November 2026', href: `${LIVE}/2026/11/25/hrdc-annual-report-2024-2025/` },
  { title: 'Minister Bhuti Manamela Speech', date: '22 April 2026', href: `${LIVE}/2026/04/22/deputy-minister-bhuti-manamela-speech/` },
  { title: 'HRDC Deputy President Speech', date: '20 April 2026', href: `${LIVE}/2026/04/20/hrdc-deputy-president-speech/` },
  { title: 'Launch of the Free State Provincial Human Resource Development Council (FSPHRDC)', date: '25 November 2025', href: `${LIVE}/2025/11/25/launch-of-the-free-state-provincial-human-resource-development-council-fsphrdc/` },
  { title: 'The HRDC Secretariat held a successful Human Resource Development Provincial Coordination Forum (HRDPCF) meeting at the Matthew Goniwe School of Leadership and Governance in Johannesburg, Gauteng Province', date: '25 November 2025', href: `${LIVE}/2025/11/25/the-hrdc-secretariat-held-a-successful-human-resource-development-provincial-coordination-forum-hrdpcf-meeting-at-the-matthew-goniwe-school-of-leadership-and-governance-in-johannesburg-gauteng-prov/` },
  { title: 'The Human Resource Development Council Workshop on the Implementation of the Reconceptualised HRD Strategy and Master Skills Plan', date: '21 November 2025', href: `${LIVE}/2025/11/21/the-human-resource-development-council-workshop-on-the-implementation-of-the-reconceptualised-hrd-strategy-and-master-skills-plan/` },
  { title: 'Limpopo Province hosted the Human Resource Development Provincial Coordinating Forum (HRDPF) 12 September 2025', date: '17 September 2025', href: `${LIVE}/2025/09/17/limpopo-province-hosted-the-human-resource-development-provincial-coordinating-forum-hrdpf-12-september-2025/` },
  { title: 'The Conclusion of the Human Resource Development Council chaired by Deputy President', date: '10 September 2025', href: `${LIVE}/2025/09/10/the-conclusion-of-the-human-resource-development-council-chaired-by-deputy-president/` },
]
export const newsArchive = `${LIVE}/news-media/page/2/`

// Reports category, newest first. Titles: verify. Links: TODO-CONTENT (add each report's URL).
export const reports = [
  { title: 'Final Science Pre-service Teacher Education Report', date: '6 October 2023' },
  { title: 'HRDC Annual Report 2021-2022', date: '6 September 2023' },
  { title: '4th HRDC Summit Report', date: '21 October 2021' },
  { title: 'Annual Report 2019/2020', date: '16 March 2021' },
  { title: 'Maths and Science', date: '14 February 2018' },
  { title: 'Annual Report 2015/16', date: '18 April 2017' },
  { title: 'Assessing the capacity of the District office...', date: '28 November 2014' },
  { title: '20141114 PASHEPI Executive Report', date: '14 November 2014' },
  { title: 'Report on Key Issues for Improving the delivery of Quality Basic Education', date: '1 October 2014' },
  { title: '4. Final Report on Building teacher professionalism', date: '1 October 2014' },
]
export const reportsArchive = `${LIVE}/category/reports/page/2/`
