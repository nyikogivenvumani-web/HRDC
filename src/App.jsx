import { lazy } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import PageHeader from './components/PageHeader'
import Home from './pages/Home'

// Each inner page is loaded only when visited, so the first page load stays small.
const named = (name) => () => import('./pages/InnerPages').then((m) => ({ default: m[name] }))
const AboutUs = lazy(named('AboutUs'))
const WhoWeAre = lazy(() => import('./pages/WhoWeAre'))
const Governance = lazy(() => import('./pages/Governance'))
const Secretariat = lazy(() => import('./pages/Secretariat'))
const Strategy = lazy(() => import('./pages/Strategy'))
const StrategyDocument = lazy(() => import('./pages/StrategyDocument'))
const PriorityAreas = lazy(() => import('./pages/PriorityAreas'))
const Contact = lazy(() => import('./pages/Contact'))
const news = (name) => () => import('./pages/NewsPages').then((m) => ({ default: m[name] }))
const NewsMedia = lazy(news('NewsMedia'))
const CategoryPage = lazy(news('CategoryPage'))
const PostPage = lazy(news('PostPage'))
const DocumentLibrary = lazy(news('DocumentLibrary'))
const DocumentPage = lazy(news('DocumentPage'))
const ConferencePage = lazy(() => import('./pages/ConferencePage'))

// Conference and summit pages, at the addresses they had on the old site.
// The "/*" versions catch old sub-page links such as /summit2014/gallery/.
const CONFERENCE_ROUTES = [
  ['Conference', 'worker-education'],
  ['summit2014', 'summit2014'],
  ['summit2016', 'summit2016'],
  ['generic/3rdHRDCSummit', 'third'],
  ['generic/5thHRDCSummit', 'fifth'],
]

function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" />
      <div className="py-20 text-center">
        <Link to="/" className="rounded-full bg-slate-900 px-8 py-3.5 font-semibold text-white hover:bg-slate-800">
          Home
        </Link>
      </div>
    </>
  )
}

// Paths match the old WordPress site so existing links keep working.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="who-we-are" element={<WhoWeAre />} />
          <Route path="governance-structure-5" element={<Governance />} />
          <Route path="secretariat" element={<Secretariat />} />
          <Route path="the-strategy" element={<Strategy />} />
          <Route path="strategy-document" element={<StrategyDocument />} />
          <Route path="priority-areas" element={<PriorityAreas />} />
          <Route path="news-media" element={<NewsMedia />} />
          <Route path="category/:slug" element={<CategoryPage />} />
          <Route path="publications-reports" element={<DocumentLibrary library="publications" />} />
          <Route path="research-reports" element={<DocumentLibrary library="research" />} />
          <Route path="services/:slug" element={<DocumentPage />} />
          {/* News posts and reports keep their WordPress addresses, e.g. /2025/11/25/some-title */}
          <Route path=":year/:month/:day/:slug" element={<PostPage />} />
          {CONFERENCE_ROUTES.flatMap(([path, key]) => [
            <Route key={path} path={path} element={<ConferencePage key={key} conferenceKey={key} />} />,
            <Route key={`${path}/*`} path={`${path}/*`} element={<ConferencePage key={key} conferenceKey={key} />} />,
          ])}
          <Route path="contact-us" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
