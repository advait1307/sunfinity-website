import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { render } from '../node_modules/.sunfinity/render.js'

const template = await readFile('dist/index.html', 'utf8')
const documents = render()
// Keep dynamic job URLs on the original empty SPA shell, without homepage metadata.
await writeFile('dist/spa.html', template)
for (const { path, head, html } of documents) {
  const file = 'dist' + (path === '/' ? '/index' : path) + '.html'
  await mkdir(dirname(file), { recursive: true })
  const output = template.replace('<!--seo-->', () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>')
  if (!output.includes(head) || !output.includes(html)) throw Error('Prerender template mismatch')
  await writeFile(file, output)
}
const entries = documents.map(doc => doc.entry).filter(Boolean).join('\n')
await writeFile('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>')
console.log('Generated metadata for', documents.length - 1, 'routes. Careers stays live.')
