import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const base = process.env.PORTFOLIO_BASE || '94fda4d7164b3c3e278d4de72f0c9ae43750d04d'
const read = (path) => readFileSync(path, 'utf8')
const original = (path) => execFileSync('git', ['show', `${base}:${path}`], { encoding: 'utf8' })
const same = [
  'src/three/Scene.tsx', 'src/three/Story.tsx', 'src/three/input.ts',
  'src/three/fx.ts', 'src/three/ParticleLogo.tsx', 'src/three/Backdrop.tsx',
  'src/three/shaders/glass.frag', 'src/three/shaders/glass.vert',
  'src/components/HeroHud.tsx', 'src/components/Loader.tsx',
  'src/components/LiquidLogo.tsx', 'src/components/PageTransition.tsx',
  'src/lib/smooth-scroll.ts', 'src/lib/work-ring.ts', 'src/lib/work-steps.ts',
]
for (const path of same) assert.equal(read(path), original(path), `${path} must stay byte-for-byte unchanged`)

const home = read('src/pages/Home.tsx')
const before = original('src/pages/Home.tsx')
const slice = (str, start, end) => str.slice(str.indexOf(start), str.indexOf(end))
assert.equal(slice(home, '<section id="top"', '{simple ? <WorkIndex'), slice(before, '<section id="top"', '{simple ? <WorkIndex'), 'Opening hero markup unchanged')
assert.equal(slice(home, '<Section id="works"', '<About />').split('</Section>')[0], slice(before, '<Section id="works"', '<About />').split('</Section>')[0], 'Interlude and 3D project ring markup unchanged')
assert.match(home, /<WorkIndex id="project-directory"\s*\/>/, 'Directory must be discoverable after the full project ring')
console.log('PASS: signature motion files and hero, 260vh interlude, works ring; project directory mounted')
