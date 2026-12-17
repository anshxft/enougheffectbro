import { useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { site } from '../content'
import { lensRadius, lensTransform } from '../lib/about-optics'
import { tick, whoosh } from '../lib/sound'
import { setSceneCovered } from '../three/fx'
import Scribble from './Scribble'
import './About.css'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

function Odometer({ value }: { value: number }) {
  return (
    <span className="ab-number">
      <span className="sr-only">{value}</span>
      {String(value).split('').map((digit, i) => (
        <span key={i} aria-hidden="true" className="ab-digit">
          <span className="ab-wheel" data-digit={digit} style={{ '--ab-roll': `-${Number(digit) * 10}%` } as CSSProperties}>
            {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  )
}

const LEAD = 'Good to use.'
const HIGHLIGHT = 'Built to verify.'

function Signal({ night }: { night: boolean }) {
  const trace = 'M25 107H96C128 107 142 47 178 47H224C264 47 270 107 308 107H365'
  return (
    <figure className="ab-signal" aria-hidden="true">
      <div className="ab-signal-caption"><span>01 · Signal path</span><span>{night ? 'Blueprint' : '01 / 02'}</span></div>
      <svg viewBox="0 0 390 155" fill="none">
        <path className="ab-signal-grid" d="M25 15v124m85-124v124m85-124v124m85-124v124m85-124v124M25 47h340M25 107h340" />
        <path className="ab-signal-ghost" d={trace} />
        <path className="ab-signal-live" d={trace} pathLength="1" />
        <rect className="ab-signal-block" x="170" y="30" width="56" height="34" rx="7" />
        <path className="ab-signal-glyph" d="m188 47 7 6 14-13" />
        <circle className="ab-signal-point" cx="25" cy="107" r="6" />
        <circle className="ab-signal-point" cx="365" cy="107" r="6" />
        <circle className="ab-signal-core" cx="25" cy="107" r="2" />
        <circle className="ab-signal-core" cx="365" cy="107" r="2" />
      </svg>
      <div className="ab-signal-caption ab-signal-end"><span>Interface</span><span>Smart contract</span></div>
    </figure>
  )
}

// Studio and Blueprint share the same geometry, keeping the lens aligned.
function Stage({ night = false }: { night?: boolean }) {
  return (
    <div className="ab-copy">
      <div className="ab-rail">
        <span><b>01</b> / About</span>
        <span>{night ? 'India · After hours' : `${site.location} · Builder`}</span>
      </div>

      <div className="ab-hero">
        <div className="ab-head">
          <p className="ab-eyebrow"><i /> Design &amp; engineering</p>
          <h2 id={night ? undefined : 'about-title'} className="ab-statement" aria-label={`${LEAD} ${HIGHLIGHT}`}>
            <span className="ab-title-lead" aria-hidden="true">{LEAD.split(' ').map((word, i) => <span className="ab-word" key={i}>{word}{' '}</span>)}</span>
            <span className="ab-highlight" aria-hidden="true">{HIGHLIGHT}<span className="ab-hl-cover" /></span>
          </h2>
        </div>
        <p className="ab-outline" aria-hidden="true">01</p>
        <Signal night={night} />
      </div>

      <div className="ab-detail">
        <div className="ab-bio">
          <p className="ab-para">{site.about}</p>
          <ul className="ab-skills">
            {(night ? site.night.skills : site.skills).map((skill) => <li key={skill} className="ab-skill">{skill}</li>)}
          </ul>
        </div>
        <dl className="ab-stats">
          {site.aboutStats.map((stat, i) => (
            <div key={stat.label} className="ab-stat">
              <dt>{night ? site.night.stats[i] : stat.label}</dt>
              <dd><Odometer value={stat.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export default function About() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const night = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const switchMode = useRef<(open: boolean) => void>(() => {})
  const isOpen = useRef(false)
  const [open, setOpen] = useState(false)

  const toggle = (next: boolean) => {
    isOpen.current = next
    setOpen(next)
    switchMode.current(next)
  }

  useGSAP(() => {
    const section = root.current!
    const s = stage.current!
    const layer = night.current!
    const rim = ring.current!
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(s, { clipPath: 'inset(0% 0% 24% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: true, onEnter: () => whoosh(0.6) },
      })
      const scrollTrigger = { trigger: section, start: 'top 85%', end: 'top 2%', scrub: 0.35 }
      gsap.timeline({ scrollTrigger })
        .fromTo('.ab-word', { y: 8, opacity: 0.82 }, { y: 0, opacity: 1, duration: 0.45, stagger: { amount: 0.18, from: 'start' } })
        .fromTo('.ab-hl-cover', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power3.inOut', onComplete: () => tick() }, 0.28)
        .fromTo('.ab-signal-live', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, 0.12)
        .fromTo('.ab-outline', { xPercent: 5 }, { xPercent: -8, duration: 0.95, ease: 'none' }, 0)
      const reveal = { trigger: section, start: 'top 54%' }
      gsap.from('.ab-stat', { y: 12, opacity: 0.78, duration: 0.7, ease: 'power3.out', scrollTrigger: reveal })
      root.current!.querySelectorAll<HTMLElement>('.ab-wheel').forEach((wheel, i) => {
        gsap.fromTo(wheel, { '--ab-roll': '0%' }, { '--ab-roll': `-${Number(wheel.dataset.digit) * 10}%`, duration: 1.15 + (i % 3) * 0.12, ease: 'expo.out', scrollTrigger: reveal })
      })
      SplitText.create('.ab-para', {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 28, opacity: 0.84, duration: 0.66, ease: 'power3.out', stagger: 0.05, scrollTrigger: reveal }),
      })
      gsap.from('.ab-skill', { y: 8, opacity: 0.76, stagger: 0.035, duration: 0.48, scrollTrigger: reveal })
    })

    const cover = ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', onToggle: (self) => setSceneCovered(self.isActive) })
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const lens = { x: 0, y: 0, r: 0 }
    let inside = false
    let targetR = 0
    let frame = 0
    const draw = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        layer.style.clipPath = lens.r < 0.5 ? 'circle(0px at 0px 0px)' : `circle(${lens.r}px at ${lens.x}px ${lens.y}px)`
        rim.style.transform = lensTransform(lens.x, lens.y, lens.r)
      })
    }
    const quick = { duration: 0.32, ease: 'power3.out', onUpdate: draw }
    const xTo = gsap.quickTo(lens, 'x', quick)
    const yTo = gsap.quickTo(lens, 'y', quick)
    const rTo = gsap.quickTo(lens, 'r', { ...quick, duration: 0.55 })
    const aim = (x: number, y: number, r: number, snapPosition = false) => {
      if (reduce.matches || snapPosition) {
        xTo.tween.pause()
        yTo.tween.pause()
        lens.x = x
        lens.y = y
      } else {
        xTo(x)
        yTo(y)
      }
      if (reduce.matches) {
        rTo.tween.pause()
        lens.r = r
      } else if (r !== targetR) rTo(r)
      targetR = r
      draw()
    }
    const full = (next: boolean) => {
      inside = false
      const w = s.clientWidth
      const h = s.clientHeight
      aim(next ? w / 2 : lens.x, next ? h / 2 : lens.y, next ? lensRadius(w, h, false, true) : 0)
    }
    switchMode.current = full
    const point = (e: MouseEvent, touch = false) => {
      if (isOpen.current || (e.target as Element).closest('button, a')) return
      const rect = s.getBoundingClientRect()
      aim(e.clientX - rect.left, e.clientY - rect.top, lensRadius(rect.width, rect.height, touch), !inside)
      inside = true
    }
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') point(e) }
    const leave = (e: PointerEvent) => { if (!isOpen.current && e.pointerType === 'mouse') full(false) }
    const tap = (e: MouseEvent) => {
      if ((e instanceof PointerEvent && e.pointerType === 'touch') || window.matchMedia('(pointer: coarse)').matches) point(e, true)
    }
    const close = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (isOpen.current) toggle(false)
      else if (inside) full(false)
    }
    const resize = new ResizeObserver(() => {
      if (isOpen.current) full(true)
      else if (inside) full(false)
    })
    resize.observe(s)
    s.addEventListener('pointermove', move, { passive: true })
    s.addEventListener('pointerleave', leave, { passive: true })
    s.addEventListener('click', tap)
    section.addEventListener('keydown', close)

    return () => {
      mm.revert()
      cover.kill()
      setSceneCovered(false)
      if (frame) cancelAnimationFrame(frame)
      resize.disconnect()
      s.removeEventListener('pointermove', move)
      s.removeEventListener('pointerleave', leave)
      s.removeEventListener('click', tap)
      section.removeEventListener('keydown', close)
    }
  }, { scope: root })

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="ab-section">
      <div ref={stage} className="ab-stage" data-night={open}>
        <div className="ab-day">
          <Scribble mode="day" />
          <Stage />
        </div>
        <div ref={night} className="ab-night" aria-hidden="true">
          <Scribble mode="night" />
          <Stage night />
        </div>
        <div ref={ring} className="ab-ring" aria-hidden="true" />
        <div className="ab-footer">
          <p>View / <span>{open ? 'Blueprint' : 'Studio'}</span></p>
          <button type="button" className="ab-switch" aria-label="Blueprint" aria-pressed={open} onClick={() => toggle(!open)}>
            <svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6.2" /><path d="M9 2.8a6.2 6.2 0 0 0 0 12.4Z" fill="currentColor" stroke="none" /></svg>
            Blueprint
            <span className="ab-switch-state">{open ? 'ON' : 'OFF'}</span>
          </button>
        </div>
        <p className="sr-only" role="status">{open ? 'Blueprint active. After-hours workflow: debug, test, replay, deploy.' : ''}</p>
      </div>
    </section>
  )
}
