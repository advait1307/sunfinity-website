import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout'

const messages = {
  page: ['Page not found', 'We couldn’t find that page. Check the address or use one of these links.'],
  post: ['Post not found', 'This article may have been moved or removed.'],
  job: ['Role not found', 'This opening may have been filled or removed.'],
} as const

type Props = { kind?: keyof typeof messages; error?: string | null }

export default function NotFound({ kind = 'page', error }: Props) {
  const [title, message] = messages[kind]
  return (
    <PageLayout className="min-h-screen bg-white">
      <section className="orange-grid min-h-[100svh] flex flex-col items-center justify-center text-center text-white px-6 pt-32 pb-16">
        {!error && <span className="text-8xl md:text-[9rem] leading-none font-black tracking-tighter text-white/75" aria-hidden="true">404</span>}
        <h1 className="page-heading mt-4">{title}</h1>
        <p className="text-lg max-w-lg mt-5 leading-relaxed break-words">{error || message}</p>
        <nav aria-label="Explore Sunfinity" className="flex flex-wrap justify-center items-center gap-4 mt-9 font-semibold">
          {kind === 'page' ? (
            <>
              <Link to="/" className="rounded-xl bg-white text-[#984800] px-6 py-3 shadow-md hover:bg-orange-50">Home</Link>
              <Link to="/advanced-data-services" className="p-2 hover:underline">Database services</Link>
              <Link to="/careers" className="p-2 hover:underline">Current openings</Link>
              <a href="mailto:sales@sunfinity.tech" className="p-2 hover:underline">Contact us</a>
            </>
          ) : (
            <Link to={kind === 'job' ? '/careers' : '/blogs'} className="rounded-xl bg-white text-[#984800] px-6 py-3 shadow-md hover:bg-orange-50">
              {kind === 'job' ? '← Back to careers' : '← Back to blog'}
            </Link>
          )}
        </nav>
      </section>
    </PageLayout>
  )
}
