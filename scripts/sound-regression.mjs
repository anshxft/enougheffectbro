import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CUES, MIX_LEVEL, cueLength } from '../src/lib/sound-palette.ts'

assert.equal(cueLength('enable'), 0.61)
assert.ok(cueLength('hover') < 0.1)
assert.ok(cueLength('sweep', 42) <= 1.2)
assert.ok(cueLength('sweep', 0) >= 0.16)
assert.ok(MIX_LEVEL < 0.7)
assert.ok(CUES.enable[1].at > CUES.enable[0].at)
const library = readFileSync('src/lib/sound.ts','utf8')
assert.doesNotMatch(library, /setInterval|startDrone|localStorage\.getItem\(KEY\) === 'on'/)
assert.match(library, /quiet = false/)
const controls = readFileSync('src/components/Sound.tsx', 'utf8')
assert.match(controls, /e\.pointerType !== 'mouse'/)
assert.match(controls, /data-sound-control/)
console.log('PASS: finite soft cues, no background loop, persisted opt-in, and mouse-only hover audio')
