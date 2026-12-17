import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { site } from '../content'
import { lockScroll, prefersReducedMotion } from '../lib/smooth-scroll'
import { TLink } from './PageTransition'
import { LOOP_PATH } from '../lib/logo'
import WorkIndex from './WorkIndex'
import { SoundToggle } from './Sound'

const nav = [
  { label: 'Works', href: '/#works' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
]

function HomeLink({ onClick }: { onClick?: () => void }) {
  return (
    <TLink to="/#top" onClick={onClick} className="group display inline-flex min-h-11 items-center gap-2.5 text-lg" aria-label={`${site.name}, home`}>
      {/* the mark (the hero loop) turns a little on hover */}
      <svg viewBox="0 0 100 100" aria-hidden className="size-6 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-[24deg]">
        <path d={LOOP_PATH} fillRule="evenodd" fill="currentColor" />
      </svg>
      {site.name}
    </TLink>
  )
}

// The native modal keeps both keyboard focus and the sound prompt behind the sheet.
function MobileMenu({ onClose }: { onClose: () => void }) {
  const sheet = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const menu = sheet.current!
    menu.showModal()
    lockScroll(true)
    menu.querySelector<HTMLElement>('.mm-link')?.focus({ preventScroll: true })
    const desktop = window.matchMedia('(min-width: 48rem)')
    desktop.addEventListener('change', onClose)
    const animation = !prefersReducedMotion() && gsap.fromTo(menu.querySelectorAll('.mm-link'), { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06 })
    return () => {
      desktop.removeEventListener('change', onClose)
      if (animation) animation.kill()
      if (menu.open) {
        menu.close()
        lockScroll(false)
      }
    }
  }, [onClose])

  // Unlock before TLink starts a route transition, not after it acquires its own scroll lock.
  const close = () => {
    sheet.current?.close()
    lockScroll(false)
    onClose()
  }

  return (
    <dialog
      ref={sheet}
      id="mobile-menu"
      aria-label="Menu"
      data-lenis-prevent
      onCancel={close}
      className="fixed inset-0 h-dvh max-h-none w-full max-w-none flex-col gap-6 overflow-y-auto overscroll-contain bg-bg px-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] text-fg open:flex backdrop:bg-bg sm:px-8"
    >
      <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between bg-bg pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-4">
        <HomeLink onClick={close} />
        <div className="flex items-center gap-2 sm:gap-4">
          <SoundToggle />
          <button type="button" onClick={close} className="label min-h-11 rounded-full border border-fg/40 px-5 text-fg!">Close</button>
        </div>
      </div>
      <nav aria-label="Menu" className="flex shrink-0 flex-col gap-1">
        {nav.map((n, i) => (
          <span key={n.href} className="overflow-hidden">
            <TLink to={n.href} onClick={close} className="mm-link display flex min-h-11 scroll-mt-24 items-center py-3 text-[clamp(1.75rem,9.5vw,4.5rem)] focus-visible:-outline-offset-2">
              <span aria-hidden className="label mr-3 self-start">{String(i + 1).padStart(2, '0')}</span>
              {n.label}
            </TLink>
          </span>
        ))}
      </nav>
      <a href={`mailto:${site.email}`} onClick={close} className="mt-auto flex min-h-11 items-center self-start font-mono text-sm wrap-anywhere">
        {site.email}
      </a>
    </dialog>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const index = useRef<HTMLDialogElement>(null)
  const indexButton = useRef<HTMLButtonElement>(null)
  const closeIndex = () => {
    index.current?.close()
    lockScroll(false)
    indexButton.current?.focus({ preventScroll: true })
  }
  const button = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => {
    setOpen(false)
    button.current?.focus()
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-4 mix-blend-difference select-none sm:px-8">
        <HomeLink />
        <nav className="hidden gap-4 md:flex lg:gap-8" aria-label="Main">
          {nav.map((n) => (
            <TLink key={n.href} to={n.href} className="label inline-flex min-h-11 min-w-11 items-center justify-center text-fg! transition-opacity hover:opacity-60">
              {n.label}
            </TLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Project index"
            ref={indexButton}
            aria-controls="project-index-dialog"
            className="label inline-flex min-h-11 items-center gap-2 px-1 text-fg! hover:opacity-70 max-[370px]:min-w-11 max-[370px]:justify-center"
            onClick={() => {
              index.current?.showModal()
              index.current?.scrollTo(0, 0)
              lockScroll(true)
            }}
          >
            <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="size-3">
              <path d="M0 0h6v6H0zM10 0h6v6h-6zM0 10h6v6H0zM10 10h6v6h-6z" />
            </svg>
            <span className="max-[370px]:sr-only">Index</span>
          </button>
          <SoundToggle />
          <a href={`mailto:${site.email}`} className="label hidden min-h-11 items-center rounded-full border border-fg/40 px-5 text-fg! transition-colors hover:border-fg lg:inline-flex">
            Email me
          </a>
          <button
            ref={button}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? 'mobile-menu' : undefined}
            className="label inline-flex min-h-11 items-center rounded-full border border-fg/40 px-5 text-fg! md:hidden"
          >
            Menu
          </button>
        </div>
      </header>
      <dialog
        ref={index}
        id="project-index-dialog"
        aria-label="Project index"
        data-lenis-prevent
        onCancel={closeIndex}
        className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overscroll-contain bg-fg text-bg backdrop:bg-bg"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-bg/15 bg-fg px-4 pt-[calc(0.6rem+env(safe-area-inset-top,0px))] pb-2.5 sm:px-8">
          <p className="label text-bg/65!">/ Project index</p>
          <button type="button" onClick={closeIndex} className="label min-h-11 rounded-full border border-bg/40 px-5 text-bg! outline-bg! hover:border-bg">Close <span aria-hidden="true">×</span></button>
        </div>
        <WorkIndex onClose={closeIndex} />
      </dialog>
      {open && <MobileMenu onClose={close} />}
    </>
  )
}
