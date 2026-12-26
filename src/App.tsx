import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import Metadata from './app/Metadata'
import NotFound from './app/pages/NotFound'
import Home from './app/pages/Home'
import About from './app/pages/About'
import Partnerships from './app/pages/Partnerships'
import AdvancedDataServices from './app/pages/AdvancedDataServices'
import UpskillingServices from './app/pages/UpskillingServices'
import SalesforceConsulting from './app/pages/SalesforceConsulting'
import StaffingServices from './app/pages/StaffingServices'
import BusinessIntelligenceAndAnalytics from './app/pages/BusinessIntelligenceAndAnalytics'
import Blogs from './app/pages/Blogs'
import BlogPost from './app/pages/BlogPost'
import Careers from './app/pages/Careers'
import CareerJob from './app/pages/CareerJob'
import Podcasts from './app/pages/Podcasts'

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return createPortal(<Metadata path={pathname} />, document.head)
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <SiteRoutes />
    </BrowserRouter>
  )
}

export function SiteRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/partnerships" element={<Partnerships />} />
      <Route path="/advanced-data-services" element={<AdvancedDataServices />} />
      <Route path="/upskilling-services" element={<UpskillingServices />} />
      <Route path="/salesforce-consulting" element={<SalesforceConsulting />} />
      <Route path="/business-intelligence-and-analytics" element={<BusinessIntelligenceAndAnalytics />} />
      <Route path="/staffing-services" element={<StaffingServices />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:slug" element={<BlogPost />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/careers/:slug" element={<CareerJob />} />
      <Route path="/podcasts" element={<Podcasts />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
