import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { updateProjectScreen } from '../src/three/screen-updates.ts'
import { caseBriefs } from '../src/lib/case-brief.ts'

const state = () => ({ visible: true, uniforms: {uReveal:{value:0},uDim:{value:1},uTime:{value:0}} })
function counted(obj, key, counts) {
  let value=obj[key]
  Object.defineProperty(obj,key,{get:()=>value,set:v=>{counts.writes++;value=v},enumerable:true})
}
test('unchanged uniforms do not get rewritten but clock and fade stay exact',()=>{
  const mat=state(), counter={writes:0}
  counted(mat,'visible',counter)
  for(const k of Object.keys(mat.uniforms))counted(mat.uniforms[k],'value',counter)
  for(let i=1;i<=120;i++)updateProjectScreen(mat,1,1,i/60)
  assert.equal(counter.writes,121)
  assert.deepEqual(mat,{visible:true,uniforms:{uReveal:{value:1},uDim:{value:1},uTime:{value:2}}})
  updateProjectScreen(mat,0.0001,0.9,3)
  assert.equal(mat.visible,true)
  assert.equal(mat.uniforms.uReveal.value,0.0001)
  updateProjectScreen(mat,0,0.9,4)
  assert.equal(mat.visible,false)
  assert.equal(mat.uniforms.uTime.value,3)
  updateProjectScreen(mat,0.25,0.8,5)
  assert.deepEqual(mat,{visible:true,uniforms:{uReveal:{value:0.25},uDim:{value:0.8},uTime:{value:5}}})
})

test('every original case study has a factual brief without changing the rail order',()=>{
  const core = readFileSync('src/content.ts','utf8').split('export const works: Work[] = [')[1].split('\n]\n')[0]
  const slugs = [...core.matchAll(/^    slug: '([^']+)',/gm)].map(match=>match[1])
  assert.deepEqual(slugs,['sooth','sealroom','predictarc','heldby','cipher-gulch'])
  assert.deepEqual(Object.keys(caseBriefs),slugs)
  for(const brief of Object.values(caseBriefs)) {
    assert(brief.format && brief.network && brief.decision)
    if(brief.source) assert.equal(new URL(brief.source.url).protocol,'https:')
  }
})
test('opening choreography and project rail configuration remain byte-identical',()=>{
  for(const path of ['src/three/Scene.tsx','src/three/Story.tsx','src/three/ParticleLogo.tsx','src/three/input.ts','src/three/fx.ts','src/pages/Home.tsx','src/components/Loader.tsx','src/lib/work-steps.ts','src/lib/work-ring.ts']){
    const base=execFileSync('git',['show','53817a5f60c342862376dd2602a80c891088aec6:'+path],{encoding:'utf8'})
    assert.equal(readFileSync(path,'utf8'),base,path)
  }
})
