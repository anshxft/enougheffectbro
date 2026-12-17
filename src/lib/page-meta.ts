import { useEffect } from 'react'
import { site, type Work } from '../content.ts'

export const SITE = 'https://enougheffectbro.vercel.app'

// Shared by the postbuild HTML and client navigation. A hard refresh can start on
// any project, so restoring the original document would not always restore Home.
export function pageMeta(work?: Work) {
  const url = work ? `${SITE}/work/${work.slug}` : `${SITE}/`
  const title = work ? `${work.title} — ${site.name}` : `${site.name} — Developer, designer & Web3 builder`
  const description = work?.summary ?? 'Ansh is a developer and designer from India. Explore AI agent projects on NEAR and Switch, prediction markets and USDC escrow on Arc.'
  const image = `${SITE}/og${work ? '-' + work.slug : ''}.jpg`
  const alt = work?.hero.alt ?? 'ANSH in glowing letters behind a glass Möbius loop, inside a dark dotted dome'
  const person = {
    '@type': 'Person',
    name: site.name,
    url: `${SITE}/`,
    jobTitle: 'Developer and designer',
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    sameAs: site.socials.map((s) => s.href),
  }
  return {
    title,
    url,
    tags: {
      description,
      'og:title': title,
      'og:description': description,
      'og:type': work ? 'article' : 'website',
      'og:url': url,
      'og:image': image,
      'og:image:alt': alt,
      'twitter:image': image,
      'twitter:image:alt': alt,
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': work ? 'Article' : 'ProfilePage',
      url, description, image,
      ...(work ? { headline: work.title, author: person, about: { '@type': 'SoftwareApplication', name: work.title, url: work.url } }
        : { name: title, mainEntity: person }),
    },
  }
}

function applyMeta(work?: Work) {
  const { title, url, tags, schema } = pageMeta(work)
  document.title = title
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  for (const [name, value] of Object.entries(tags)) {
    const attr = name.startsWith('og:') ? 'property' : 'name'
    document.querySelector(`meta[${attr}="${name}"]`)?.setAttribute('content', value)
  }
  const json = document.querySelector('script[type="application/ld+json"]')
  if (json) json.textContent = JSON.stringify(schema)
}

export function usePageMeta(page: Work | string | undefined) {
  useEffect(() => {
    if (!page) return
    if (typeof page === 'string') {
      // NotFound: don't index a missing path or overwrite a host's robots tag.
      document.title = page
      const robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.append(robots)
      return () => {
        robots.remove()
        applyMeta()
      }
    }
    applyMeta(page)
    return () => applyMeta()
  }, [page])
}
