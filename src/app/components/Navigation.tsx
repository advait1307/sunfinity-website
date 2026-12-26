import { serviceLinks } from '../data/serviceLinks'
import SiteImage from './SiteImage'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

export default function Navigation() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    if (path === '/blogs' || path === '/careers') return location.pathname.startsWith(path)
    return location.pathname === path
  }

  const linkClass = (path: string) =>
    `transition-colors font-medium ${
      isActive(path) ? 'text-[#ed8416]' : 'text-gray-700 hover:text-[#ed8416]'
    }`

  return (
    <nav
      aria-label="Main navigation"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMobileOpen(false)
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && mobileOpen) {
          setMobileOpen(false)
          event.currentTarget.querySelector<HTMLButtonElement>('#mobile-toggle')?.focus()
        }
      }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo */}
          <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center py-1">
            <SiteImage priority
              src="/images/sunfinity-logo-main.png"
              alt="Sunfinity Technology Solutions"
              className="h-20 md:h-24 w-auto object-contain"

            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/about" className={linkClass('/about')}>About</Link>
            <div
              className="relative group"
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false)
              }}
              onKeyDown={event => {
                if (event.key === 'Escape') {
                  setServicesOpen(false)
                  event.currentTarget.querySelector('button')?.focus()
                }
              }}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setServicesOpen(true) }}
              onMouseLeave={event => {
                if (!event.currentTarget.contains(document.activeElement)) setServicesOpen(false)
              }}
            >
              <button
                aria-expanded={servicesOpen}
                aria-controls="service-links"
                onClick={event => {
                  const mouseClick = event.detail > 0 && window.matchMedia('(hover: hover)').matches
                  setServicesOpen(mouseClick || !servicesOpen)
                }}
                className="flex items-center gap-1 text-gray-700 hover:text-[#ed8416] font-medium transition-colors">
                Services <ChevronDown className="w-4 h-4" />
              </button>
              <div id="service-links" hidden={!servicesOpen} className="absolute top-full left-0 z-50 w-64 pt-2">
                {/* pt-2: padding is hit-testable; mt-* margin created a dead zone and fired mouseLeave */}
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                  {serviceLinks.map(({ to, label }) => (
                    <Link
                      key={to}
                      to={to}
                      className="block px-5 py-2.5 text-gray-700 hover:bg-orange-50 hover:text-[#ed8416] transition-colors"
                      onClick={() => setServicesOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/partnerships" className={linkClass('/partnerships')}>Partnerships</Link>
            <Link to="/blogs" className={linkClass('/blogs')}>Blog</Link>
            <Link to="/podcasts" className={linkClass('/podcasts')}>Podcast</Link>
            <Link to="/careers" className={linkClass('/careers')}>Careers</Link>
            <a
              onClick={() => setMobileOpen(false)}
              href="mailto:sales@sunfinity.tech"
              className="bg-[#ed8416] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#c96d12] transition-colors"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            id="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? 'mobile-links' : undefined}
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-links" className="lg:hidden max-h-[calc(100dvh-80px)] overflow-y-auto py-4 border-t border-gray-100 space-y-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/partnerships', label: 'Partnerships' },
              { to: '/blogs', label: 'Blog' },
              { to: '/podcasts', label: 'Podcasts' },
              ...serviceLinks,
              { to: '/careers', label: 'Careers' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="block px-4 py-2.5 text-gray-700 hover:text-[#ed8416] hover:bg-orange-50 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
            <a
              onClick={() => setMobileOpen(false)}
              href="mailto:sales@sunfinity.tech"
              className="block mx-4 mt-2 bg-[#ed8416] text-white px-5 py-2.5 rounded-lg font-medium text-center"
            >
              Contact Us
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
