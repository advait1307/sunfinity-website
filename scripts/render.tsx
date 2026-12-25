import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { SiteRoutes } from '../src/App'
import Metadata, { pages } from '../src/app/Metadata'
import { origin } from '../src/app/catalog'

export function render() {
  return Object.entries(pages).map(([path, page]) => {
    const head = renderToStaticMarkup(<Metadata path={path} />)
    // Careers must continue fetching current openings directly from Sanity.
    const html = path === '/careers' ? '' : renderToString(
      <StaticRouter location={path}><SiteRoutes /></StaticRouter>
    )
    const lastmod = page.date ? '<lastmod>' + page.date + '</lastmod>' : ''
    return { path, head, html, entry: '<url><loc>' + origin + path + '</loc>' + lastmod + '</url>' }
  })
}
