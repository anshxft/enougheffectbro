import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { site } from '../content'
import ParticleLinks from './ParticleLinks'
import { fx } from '../three/fx'
import { scrollToY } from '../lib/smooth-scroll'
import { whoosh } from '../lib/sound'

const LiquidLogo = lazy(() => import('./LiquidLogo'))

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

// Pulls its content toward the pointer while hovered, springs back on leave (fine pointers only).
function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    const el = ref.current!
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const x = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x((e.clientX - (r.left + r.width / 2)) * strength)
      y((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => {
      x(0)
      y(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  })
  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  )
}

// Ansh's local time in India, ticking each minute, with a guess at what he's doing at that hour.
function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  const time = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' })
  const hour = Number(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', hourCycle: 'h23' }))
  const status = site.hours.find((h) => hour < h.until)!.status
  return (
    <p className="ct-in label mt-4 flex items-center gap-2 text-fg/80!">
      <span aria-hidden className="relative flex size-2">
        <span className="absolute inset-0 rounded-full bg-fg/60 motion-safe:animate-ping" />
        <span className="relative size-2 rounded-full bg-fg" />
      </span>
      {time} in {site.location} · {status}
    </p>
  )
}

// The liquid-chrome A compiles its shader on the main thread (~0.3s on some GPUs), so it's mounted
// during idle time a few seconds after load (while the visitor is reading the top), or sooner if the
// footer comes near, never in the middle of a scroll into the footer.
function FooterLogo() {
  const ref = useRef<HTMLSpanElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '300% 0px' })
    io.observe(ref.current!)
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1))
    const timer = window.setTimeout(() => idle(() => setNear(true), { timeout: 3000 }), 9000)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [])
  const box = <span ref={ref} className="block size-14" />
  return near ? <Suspense fallback={box}><LiquidLogo /></Suspense> : box
}

// Finale: the prism comes back (src/three/Scene.tsx watches #contact), "Let's talk" rises letter by letter.
export default function Contact({ simple }: { simple: boolean }) {
  const root = useRef<HTMLElement>(null)
  const address = useRef<HTMLAnchorElement>(null)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle')

  useEffect(() => {
    if (copyStatus !== 'copied') return
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2000)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create('.ct-title', {
          type: 'words,chars', // words keep a narrow screen from breaking mid-word
          mask: 'chars',
          onSplit: (self) =>
            gsap.from(self.chars, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: '.ct-title', start: 'top 85%' } }),
        })
        gsap.from('.ct-in', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top 60%' } })
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopyStatus('copied')
    } catch {
      // Clipboard access may be blocked in an embedded browser. Don't open a mail app instead.
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setCopyStatus('manual')
    }
  }

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative flex min-h-svh flex-col justify-between px-4 pt-32 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:px-8">
      <div>
        <p className="label mb-10">/ Contact</p>
        <p className="ct-in max-w-xl text-xl text-balance text-fg/85 sm:text-2xl">Building something on-chain, or hiring?</p>
        <LocalTime />
      </div>

      <div className="mt-12 sm:mt-16">
        <h2 id="contact-title">
          <a href={`mailto:${site.email}`} aria-label={`Let's talk: email ${site.name}`} className="group relative inline-flex items-start gap-[0.12em] pb-[0.08em]">
            <span className="ct-title display text-[clamp(2rem,11vw,10rem)]">Let&apos;s talk</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="mt-[0.1em] size-[clamp(1.5rem,7vw,6.5rem)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-[0.12em] group-hover:-translate-y-[0.12em]"
            >
              <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2.25" />
            </svg>
            {/* underline draws in from the left on hover */}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100"
            />
          </a>
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-2 max-sm:-mx-2 max-sm:rounded-2xl max-sm:bg-bg/85 max-sm:p-2 sm:mt-10 lg:gap-4">
          <a ref={address} href={`mailto:${site.email}`} className="ct-in mr-2 inline-flex min-h-11 items-center font-mono text-base wrap-anywhere text-fg/90 underline decoration-fg/40 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg max-sm:basis-full">
            {site.email}
          </a>
          <Magnetic>
            <button type="button" onClick={copy} className="ct-in label inline-flex min-h-11 items-center rounded-full min-w-26 justify-center bg-fg px-3 text-bg! transition-colors hover:bg-fg/80 sm:min-w-32 sm:px-6">
              {copyStatus === 'copied' ? 'Copied ✓' : 'Copy email'}
            </button>
          </Magnetic>
          {site.socials.map((s) => (
            <Magnetic key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="ct-in label inline-flex min-h-11 items-center rounded-full border border-fg/40 px-3 text-fg! transition-colors hover:border-fg sm:px-6">
                {s.label}<span aria-hidden className="ml-2">↗</span>
              </a>
            </Magnetic>
          ))}
        </div>
        <p role="status" className={copyStatus === 'manual' ? 'mt-3 text-sm' : 'sr-only'}>
          {copyStatus === 'copied' && 'Email address copied.'}
          {copyStatus === 'manual' && 'Copy blocked. Select the email address above and choose Copy.'}
        </p>
      </div>

      <div className="mt-16">
        {!simple && <ParticleLinks />}
      </div>

      {/* full circle: the hero's glass loop comes back here (the scene places it over this block);
          clicking spins it and rides the page back up to the start */}
      <button
        id="full-circle"
        type="button"
        onPointerEnter={() => (fx.loopHover = 1)}
        onPointerLeave={() => (fx.loopHover = 0)}
        onClick={() => {
          fx.loopKick = 14
          whoosh(0.9)
          scrollToY(0, 2.4)
        }}
        style={simple ? { height: 48 } : undefined}
        className="group relative mt-16 flex h-[70svh] w-full cursor-pointer items-end justify-center pb-4"
        aria-label="Back to the start"
      >
        <span className="label inline-flex items-center gap-3 text-fg/70! transition-colors group-hover:text-fg!">
          Back to the start
          <span aria-hidden className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1">
            ↑
          </span>
        </span>
      </button>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-grid pt-6">
        <div className="flex items-center gap-3">
          {!simple && <FooterLogo />}
          <p className="label">© 2026 {site.name}</p>
        </div>
        <p className="label">Built with React, three.js & GSAP · {site.location}</p>
      </footer>
    </section>
  )
}
