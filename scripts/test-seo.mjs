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
