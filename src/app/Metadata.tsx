import { catalog, origin, services } from './catalog'

export const pages = catalog()

const logo = origin + '/images/sunfinity-logo-main.png'
const provider = { '@id': origin + '/#organization' }
const organization = {
  ...provider, '@type': 'Organization', name: 'Sunfinity Technology Solutions', url: origin + '/',
  logo, telephone: '+919819332161', email: 'sales@sunfinity.tech',
  address: { '@type': 'PostalAddress', streetAddress: 'H-18 Runals Deepmala, Pimple Saudagar', addressLocality: 'Pune', postalCode: '411027', addressCountry: 'IN' },
  sameAs: ['https://www.linkedin.com/company/sunfintech/'],
  knowsAbout: ['PostgreSQL', 'Database migration', 'Tableau', 'Salesforce', 'Presales training'],
}
const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
function shorten(value: string, length: number) {
  return value.length <= length ? value : value.slice(0, length - 1).replace(/\s+\S*$/, '') + '…'
}


export default function Metadata({ path }: { path: string }) {
  const page = pages[path]
  // A job is loaded by the existing Sanity hooks. Never canonicalize it to the listing.
  if (!page) {
    if (path.startsWith('/careers/')) return <title data-seo="">Careers | Sunfinity</title>
    return <><title data-seo="">Page not found | Sunfinity</title><meta data-seo="" name="robots" content="noindex" /></>
  }
  const { post, name } = page
  const url = origin + path
  const title = shorten(page.title, 60)
  const description = shorten(page.description, 155)
  const image = logo
  const graph: object[] = [organization]
  if (path === '/') graph.push({ '@type': 'WebSite', url, name: organization.name, publisher: provider })
  if (services.includes(path)) graph.push({ '@type': 'Service', name, description, url, provider })
  if (post) graph.push({ '@type': 'BlogPosting', url, headline: post.title, datePublished: post.date,
    author: { '@type': 'Organization', name: post.author }, publisher: provider, description })
  const tags = { title, description, image, url }
  return <>
    <title data-seo="">{title}</title>
    <meta data-seo="" name="description" content={description} />
    <link data-seo="" rel="canonical" href={url} />
    <meta data-seo="" property="og:type" content={post ? 'article' : 'website'} />
    <meta data-seo="" name="twitter:card" content="summary" />
    {Object.entries(tags).map(([key, value]) => <meta data-seo="" key={key} property={'og:' + key} content={value} />)}
    {Object.entries(tags).map(([key, value]) => <meta data-seo="" key={key} name={'twitter:' + key} content={value} />)}
    <script data-seo="" type="application/ld+json" dangerouslySetInnerHTML={{ __html: json({ '@context': 'https://schema.org', '@graph': graph }) }} />
  </>
}
