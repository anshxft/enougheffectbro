import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
const about = readFileSync('src/components/About.tsx', 'utf8')
const styles = readFileSync('src/components/About.css', 'utf8')
assert.match(about, /const LEAD = 'Interfaces\.'/)
assert.match(about, /className="ab-prism-turn"/)
assert.match(about, /rotationY: 14/)
assert.match(about, /aria-label="X-ray"/)
assert.match(styles, /--ab-paper: var\(--color-bg\)/)
assert.match(styles, /prefers-reduced-motion: reduce/)
assert.ok(statSync('public/about/glass-mobius.webp').size < 65_000, 'glass artwork fits budget')
console.log('PASS: portfolio typography and palette, scroll-driven glass turn, accessible X-ray, and image budget')
