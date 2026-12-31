// Run against a local production server after building. No third-party requests.
import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'

const origin = 'http://127.0.0.1:3100'
const site = 'https://shrish-07.vercel.app'
const get = (path) => fetch(origin + path, { redirect: 'manual' })
const sitemap = await (await get('/sitemap.xml')).text()
const paths = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => new URL(url).pathname)
assert.equal(paths.length, 21)
assert.equal(new Set(paths).size, paths.length)
const internal = new Set()
const assets = new Map()
const external = new Set()
const pageSizes = []

for (const path of paths) {
  const response = await get(path)
  assert.equal(response.status, 200, path)
  const html = await response.text()
  const body = html.split('<body')[1].replace(/<script.*?<\/script>/gs, '')
  assert.match(html, /<title>[^<]+<\/title>/, path)
  const canonical = new URL(path, site).href.replace(/\/$/, '')
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), path)
  assert.ok(html.includes('property="og:url" content="' + canonical + '"'), path)
  assert.match(html, /property="og:image" content="https:\/\/shrish-07\.vercel\.app\/opengraph-image/, path)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path)
  assert.doesNotMatch(html, /<(video|audio|iframe|blockquote)[ >]/i, path)
  assert.doesNotMatch(body, /[—–]/, path)
  assert.match(body, /<main[ >]/, path)
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (href.startsWith('/')) internal.add(new URL(href, site).pathname)
    if (href.startsWith('https://')) external.add(href.replaceAll('&amp;', '&'))
    if (href.startsWith('#')) assert.ok(html.includes('id="' + href.slice(1) + '"'), path + href)
  }
  const files = new Set(Array.from(html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+\.(?:js|css|woff2))"/g), ([, url]) => url))
  const totals = { js: 0, css: 0, woff2: 0 }
  for (const url of files) {
    if (!assets.has(url)) {
      const asset = await get(url)
      assert.equal(asset.status, 200, url)
      assets.set(url, gzipSync(Buffer.from(await asset.arrayBuffer())).length)
    }
    totals[url.split('.').pop()] += assets.get(url)
  }
  pageSizes.push({ path, html: gzipSync(html).length, ...totals })
}
for (const path of internal) assert.ok(paths.includes(path), path)
for (const [oldPath, destination] of [['mcp-agent', 'mcp-trading-agent'], ['courtlistener-pr', 'courtlistener']]) {
  const response = await get('/projects/' + oldPath)
  assert.equal(response.status, 308, oldPath)
  assert.equal(response.headers.get('location'), '/projects/' + destination)
}
assert.equal((await get('/projects/unknown-project')).status, 404)
for (const path of ['/robots.txt', '/opengraph-image', '/favicon.svg']) {
  assert.equal((await get(path)).status, 200, path)
}
console.log(paths.length, 'pages,', internal.size, 'internal destinations,', external.size, 'external URLs, two redirects and a 404')
console.table(pageSizes.filter(row => ['/', '/projects', '/research', '/projects/orbit', '/projects/courtlistener'].includes(row.path)))
for (const [key, max] of Object.entries({ html: 60000, css: 25000, js: 200000, woff2: 190000 })) {
  const peak = Math.max(...pageSizes.map(row => row[key]))
  console.log(key, peak, 'gzip bytes, budget', max)
  assert.ok(peak <= max, key)
}
