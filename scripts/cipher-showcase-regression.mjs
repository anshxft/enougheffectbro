import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {works} from '../src/content.ts'
import {notes} from '../src/projectIndex.ts'
const current=works.map(({slug})=>slug)
assert.deepEqual(current,['sooth','sealroom','predictarc','heldby','cipher-gulch'])
const cipher=works.at(-1)
assert.equal(cipher.images.length,3)
for (const {src} of [...cipher.images,{src:cipher.hero.image},{src:'/og-cipher-gulch.jpg'}]) {
  assert.ok(existsSync('public'+src),src+' missing')
}
assert.ok(notes['cipher-gulch'].topics.includes('Games'))
for(const path of ['src/three/Scene.tsx','src/three/Story.tsx','src/three/Works.tsx','src/lib/work-steps.ts','src/lib/work-ring.ts','src/pages/Home.tsx']) {
  assert.equal(readFileSync(path,'utf8'),execFileSync('git',['show','4302146eecddd6f6bad6b3a9086cefebcf02bf76:'+path],{encoding:'utf8'}),path)
}
console.log('PASS: fifth case study, all poster assets, Games filter, and unchanged intro/ring/gesture code')
