import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { lensRadius, lensTransform } from '../src/lib/about-optics.ts'

assert.equal(lensRadius(390, 844, false), 101.4)
assert.equal(lensRadius(390, 844, true), 124.8)
assert.ok(lensRadius(390, 844, false, true) > Math.hypot(390 / 2, 844 / 2))
assert.equal(lensTransform(30, 80, 100), 'translate3d(30px, 80px, 0) translate(-50%, -50%) scale(1)')
assert.match(readFileSync('src/components/About.tsx', 'utf8'), /aria-pressed=\{open\}/)
console.log('PASS: pointer and touch lens sizes, whole-stage coverage, compositor-only aperture, accessible mode toggle')
