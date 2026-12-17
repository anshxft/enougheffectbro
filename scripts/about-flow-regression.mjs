import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const component = readFileSync('src/components/About.tsx', 'utf8')
const css = readFileSync('src/components/About.css', 'utf8')
assert.ok(component.includes('Built to verify.'), 'new editorial copy')
assert.match(component, /pathLength="1"/, 'normalized trace')
assert.match(component, /strokeDashoffset: 0/, 'scroll settles the trace')
assert.match(component, /aria-label="Blueprint"/)
assert.match(css, /\.ab-stage\s*{[^}]*position: relative/)
assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
console.log('PASS: new editorial title, scroll-trace, blueprint control, natural mobile scroll')
