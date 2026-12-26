import type { ReactNode } from 'react'
import Navigation from './Navigation'
import Footer from './Footer'

export default function PageLayout({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={className}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  )
}
