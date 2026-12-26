import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const xml = await readFile('dist/sitemap.xml', 'utf8')
const paths = [...xml.matchAll(/<loc>https:\/\/sunfinity\.tech([^<]+)<\/loc>/g)].map(match => match[1])
const titles = new Set()
const descriptions = new Set()
assert.ok(paths.includes('/') && paths.includes('/careers'))
assert.ok(!paths.some(path => path.startsWith('/careers/')))
for (const path of paths) {
  const html = await readFile('dist' + (path === '/' ? '/index' : path) + '.html', 'utf8')
  assert.ok(html.includes('rel="canonical" href="https://sunfinity.tech' + path + '"'), path)
  const title = html.match(/<title[^>]*>(.*?)<\/title>/s)?.[1]
  const description = html.match(/name="description" content="([^"]+)"/)?.[1]
  assert.ok(title && !titles.has(title) && description && !descriptions.has(description), path)
  titles.add(title)
  descriptions.add(description)
  const graph = JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
  assert.ok(graph.some(node => node['@type'] === 'Organization'))
  if (path === '/careers') {
    assert.ok(html.includes('<div id="root"></div>'))
    continue
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1, path)
  assert.ok(html.includes('href="mailto:sales@sunfinity.tech"'), path)
  assert.ok(!html.includes('<form'), path)
  for (const [, link] of html.matchAll(/href="(\/[^"?#]*)/g)) {
    assert.ok(paths.includes(link) || /^\/(assets|images)\//.test(link) || link === '/sitemap.xml', path + ' ' + link)
  }
}
const shell = await readFile('dist/spa.html', 'utf8')
assert.ok(shell.includes('<div id="root"></div>') && !shell.includes('rel="canonical"'))
console.log(paths.length + ' routes checked, including live careers shell and original email links')

const redirects = await readFile('dist/_redirects', 'utf8')
assert.match(redirects, /^\/index\.html\s+\/\s+301!$/m)
assert.match(redirects, /^\/careers\/:slug\s+\/spa\.html\s+200$/m)
assert.doesNotMatch(redirects, /^\/\*\s/m)
const missing = await readFile('dist/404.html', 'utf8')
assert.match(missing, /content="noindex"/)
assert.match(missing, /href="\/careers"/)
const home = await readFile('dist/index.html', 'utf8')
assert.match(home, /id="service-links"[^>]*hidden/)
assert.match(home, /href="\/staffing-services"/)
assert.match(home, /srcSet="[^"]+\.webp 540w/i)
const images = JSON.parse(await readFile('src/app/data/images.json', 'utf8'))
for (const image of Object.values(images)) {
  const sources = image.srcSet?.split(', ').map(entry => entry.split(' ')[0]) ?? [image.src]
  for (const src of sources) {
    const file = await readFile('dist' + src)
    if (src.endsWith('.webp')) assert.equal(file.toString('ascii', 8, 12), 'WEBP', src)
  }
}
console.log('Redirect rules, 404 page, service links and optimized assets checked')

const podcastHTML = await readFile('dist/podcasts.html', 'utf8')
for (const title of [
  'Value Selling - Amol Diwanji',
  'The trusted advisor - Abhishek Singh',
  'Evolution of the SE role over the years - Rajesh Goel',
  'Episode 1 with Abhijit Potnis',
]) assert.ok(podcastHTML.includes('>' + title + '</a>'), title)
assert.ok(home.includes('href="#services"') && home.includes('id="services"'))
for (const path of ['/advanced-data-services', '/business-intelligence-and-analytics']) {
  const html = await readFile('dist' + path + '.html', 'utf8')
  const panels = [...html.matchAll(/aria-controls="(capability-[^"]+)"/g)].map(m => m[1])
  assert.ok(panels.length && panels.length === new Set(panels).size)
  for (const panel of panels) assert.ok(html.includes('id="' + panel + '"'))
}
console.log('Podcast titles, service navigation and accordion controls checked')

for (const path of [...paths.filter(path => path !== '/careers'), '/404']) {
  const html = await readFile('dist' + (path === '/' ? '/index' : path) + '.html', 'utf8')
  assert.equal(html.match(/<main\b/g)?.length, 1, path)
  assert.ok(html.includes('id="main-content"') && html.includes('href="#main-content"'), path)
  if (path === '/404' || path === '/podcasts') assert.ok(html.includes('orange-grid'), path)
}
assert.ok(!paths.includes('/404'))
console.log('Main landmarks, skip links and 404 template checked')
