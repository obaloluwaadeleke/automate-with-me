// Runs after both Vite builds. Writes a fully rendered HTML file per route
// (with its own title, description and canonical), a 404 page and the sitemap,
// so search engines see real content without running JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { headFor, render, routes, SITE_URL } from '../dist-server/entry-server.js'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html is missing ${pattern}`)
  return html.replace(pattern, value)
}

function buildPage(url) {
  const head = headFor(url)
  let html = template
  html = replace(html, /<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`)
  html = replace(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(head.description)}" />`)
  html = replace(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(head.title)}" />`)
  html = replace(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(head.socialDescription)}" />`)
  html = replace(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(head.socialDescription)}" />`)

  if (head.canonical) {
    html = replace(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${head.canonical}" />`)
    html = replace(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${head.canonical}" />`)
  } else {
    html = replace(html, /\s*<link rel="canonical" href="[^"]*" \/>/, '')
    html = replace(html, /\s*<meta property="og:url" content="[^"]*" \/>/, '')
  }
  if (head.noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')

  return replace(html, /<div id="root"><\/div>/, `<div id="root">${render(url)}</div>`)
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, contents)
  console.log(`prerendered ${path.relative(dist, file)}`)
}

for (const url of routes) {
  write(path.join(dist, url, 'index.html'), buildPage(url))
}
write(path.join(dist, '404.html'), buildPage('/404'))

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((url) => `  <url><loc>${SITE_URL}${url === '/' ? '/' : url}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
write(path.join(dist, 'sitemap.xml'), sitemap)
