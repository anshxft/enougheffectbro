import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { useGSAP } from '@gsap/react'
import { services, works } from '../content'
import { TLink } from './PageTransition'
import { typing } from '../lib/sound'

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, useGSAP)

const TITLE = 'What I do'

// An index of three full-width rows. Titles sit in outline; hovering a row wipes a white panel in
// from the left (a scaled layer, so it never repaints), fills the title and turns the arrow.
// Rows draw their top rule and slide in as the list scrolls up. Monochrome only.
export default function Services() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.sv-title', {
          scrambleText: { text: TITLE, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%/+', revealDelay: 0.35, speed: 0.5 },
          duration: 1.4,
          onStart: () => typing(18),
          scrollTrigger: { trigger: '.sv-title', start: 'top 80%' },
        })
        const list = { trigger: '.sv-list', start: 'top 80%' }
        gsap.from('.sv-rule', { scaleX: 0, transformOrigin: 'left', duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: list })
        gsap.from('.sv-in', { yPercent: 60, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, clearProps: 'transform', scrollTrigger: list })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="services" aria-labelledby="services-title" className="relative px-4 py-32 sm:px-8">
      <p className="label mb-10 text-fg/70!">/ Services</p>
      <h2 id="services-title" className="sv-title display mb-12 text-[clamp(2.25rem,11vw,10rem)] sm:mb-20" aria-label={TITLE}>
        {TITLE}
      </h2>

      <ul className="sv-list border-b border-fg/20">
        {services.map((s, i) => (
          <li key={s.title}>
            <TLink
              to={`/work/${s.project}`}
              aria-labelledby={`service-${i} service-case-${i}`}
              className="group relative block scroll-mt-24 overflow-hidden focus-visible:outline-offset-[-3px]"
            >
              <span aria-hidden className="sv-rule absolute inset-x-0 top-0 h-px bg-fg/20" />
              {/* The page's global link handler plays the hover blip. */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100"
              />
              <div className="relative grid grid-cols-[1fr_auto] items-center gap-5 bg-bg/80 px-2 py-8 transition-colors duration-300 group-hover:bg-transparent group-hover:text-bg sm:px-5 md:grid-cols-[2rem_minmax(0,1fr)_38%_2rem] md:py-10 lg:gap-8">
                <p aria-hidden className="sv-in label text-current! opacity-70">{String(i + 1).padStart(2, '0')}</p>
                <h3
                  id={`service-${i}`}
                  className="sv-in display col-span-2 text-[clamp(2.5rem,12vw,5rem)] text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_rgb(242_242_242/0.8)] group-hover:text-bg group-hover:[-webkit-text-stroke:1.5px_transparent] max-md:text-fg max-md:[-webkit-text-stroke:0] md:col-span-1 md:text-[min(7.3vw,8rem)]"
                >
                  {s.title}
                </h3>
                <div className="sv-in col-span-2 max-w-[46ch] md:col-span-1">
                  <p className="text-current opacity-85">{s.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="label rounded-full border border-current px-3 py-1 text-current! opacity-70">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p id={`service-case-${i}`} className="mt-5 text-sm underline underline-offset-4">
                    View {works.find((w) => w.slug === s.project)?.title} case study
                  </p>
                </div>
                <span
                  aria-hidden
                  className="sv-in col-start-2 row-start-1 text-3xl transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-45 md:col-start-4"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-8">
                    <path d="M5 19 19 5M5 5h14v14" />
                  </svg>
                </span>
              </div>
            </TLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
