// Static metadata and readable no-JavaScript pages for direct links to every case study.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { site, works } from '../src/content.ts'
import { pageMeta, SITE } from '../src/lib/page-meta.ts'

const dist = new URL('../dist/', import.meta.url)
const base = readFileSync(new URL('index.html', dist), 'utf8')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`

function fallback(work) {
  const body = work ? `
    ${link('/', '← All work')}
    <h1>${esc(work.title)}</h1>
    <p>${esc(work.summary)}</p>
    <p>${link(work.url, 'Visit ' + work.urlLabel)}</p>
    <h2>Highlights</h2>
    <ul>${work.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    <h2>Stack</h2>
    <p>${work.tech.map(esc).join(' · ')}</p>` : `
    <h1>${esc(site.name)}</h1>
    <p>Developer, designer &amp; Web3 builder from India.</p>
    <h2>Selected work</h2>
    ${works.map((w) => `<p>${link('/work/' + w.slug, w.title)}: ${esc(w.summary)}</p>`).join('\n    ')}`
  return `${body}
    <h2>Contact</h2>
    <p>${link('mailto:' + site.email, site.email)} · ${site.socials.map((s) => link(s.href, s.label)).join(' · ')}</p>`
}

const urls = []
for (const work of [undefined, ...works]) {
  const { title, url, tags, schema } = pageMeta(work)
  urls.push(url)
  let html = base
  function set(re, value) {
    if (!re.test(html)) throw new Error(`seo: tag not found ${re}`)
    html = html.replace(re, () => value)
  }
  set(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  set(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  for (const [name, value] of Object.entries(tags)) {
    const attr = name.startsWith('og:') ? 'property' : 'name'
    set(new RegExp(`<meta ${attr}="${name}"[^>]*>`), `<meta ${attr}="${name}" content="${esc(value)}" />`)
  }
  const json = JSON.stringify(schema).replaceAll('<', '\\u003c')
  set(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${json}</script>`)
  set(/<main id="fallback">[\s\S]*?<\/main>/, `<main id="fallback">${fallback(work)}</main>`)
  const dir = work ? new URL(`work/${work.slug}/`, dist) : dist
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), html)
}

// Rebuilding is not a content change: don't report today's date as lastmod.
writeFileSync(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`seo: ${works.length} case-study pages, sitemap (${urls.length} urls), robots.txt`)
