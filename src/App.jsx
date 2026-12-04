import { lazy } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import PageHeader from './components/PageHeader'
import Home from './pages/Home'

// Each inner page is loaded only when visited, so the first page load stays small.
const named = (name) => () => import('./pages/InnerPages').then((m) => ({ default: m[name] }))
const AboutUs = lazy(named('AboutUs'))
const NewsMedia = lazy(named('NewsMedia'))
const Reports = lazy(named('Reports'))
const WhoWeAre = lazy(() => import('./pages/WhoWeAre'))
const Governance = lazy(() => import('./pages/Governance'))
const Secretariat = lazy(() => import('./pages/Secretariat'))
const Strategy = lazy(() => import('./pages/Strategy'))
const StrategyDocument = lazy(() => import('./pages/StrategyDocument'))
const PriorityAreas = lazy(() => import('./pages/PriorityAreas'))
const Contact = lazy(() => import('./pages/Contact'))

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
          <Route path="category/reports" element={<Reports />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
