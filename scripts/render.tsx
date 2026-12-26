import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { SiteRoutes } from '../src/App'
import Metadata, { pages } from '../src/app/Metadata'
import { origin } from '../src/app/catalog'

export function render() {
  const documents = Object.entries(pages).map(([path, page]) => {
    const head = renderToStaticMarkup(<Metadata path={path} />)
    // Careers must continue fetching current openings directly from Sanity.
    const html = path === '/careers' ? '' : renderToString(
      <StaticRouter location={path}><SiteRoutes /></StaticRouter>
    )
    const lastmod = page.date ? '<lastmod>' + page.date + '</lastmod>' : ''
    return { path, head, html, entry: '<url><loc>' + origin + path + '</loc>' + lastmod + '</url>' }
  })
  documents.push({
    path: '/404',
    head: '<title>Page not found | Sunfinity</title><meta name="robots" content="noindex">',
    html: renderToString(<StaticRouter location="/404"><SiteRoutes /></StaticRouter>),
    entry: '',
  })
  return documents
}
