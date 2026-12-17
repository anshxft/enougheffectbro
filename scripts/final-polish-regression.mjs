import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { site, works } from '../src/content.ts'
import { mediaDimensions, projectThumbnails } from '../src/lib/work-media.ts'

for (const project of works) {
  const thumb = projectThumbnails[project.slug]
  assert.ok(thumb && existsSync('public' + thumb), project.slug)
  assert.ok(statSync('public'+thumb).size < statSync('public'+project.hero.image).size / 2, project.slug)
  for (const image of [project.hero.image, project.hero.poster, project.devices?.src, ...project.images.map(x => x.src)].filter(Boolean)) {
    assert.ok(mediaDimensions[image]?.every(n=>Number.isInteger(n) && n>0), image)
  }
}
assert.doesNotMatch(site.about, /Ansh|Heldby|PredictArc/i)
assert.match(readFileSync('src/pages/Work.tsx','utf8'), /<CaseFilm/)
assert.match(readFileSync('src/components/CaseFilm.tsx','utf8'), /Pause preview/)
assert.match(readFileSync('src/components/RouteFocus.tsx','utf8'), /preventScroll: true/)
console.log('PASS: original art + smaller thumbnails, intrinsic image dimensions, film control, route focus, and name-free bio')
