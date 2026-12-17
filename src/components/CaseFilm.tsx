import { useEffect, useRef, useState } from 'react'
import { imageDimensions } from '../lib/work-media'

type Props = { film: string; poster?: string; still: string; label: string }

export default function CaseFilm({ film, poster, still, label }: Props) {
  const media = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const inView = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = media.current
    if (!el || !('IntersectionObserver' in window)) return
    const sync = () => {
      if (inView.current && !document.hidden && !userPaused.current) void el.play().catch(() => {})
      else el.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting
      sync()
    }, { threshold: 0.06 })
    observer.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      el.pause()
    }
  }, [failed])

  const toggle = () => {
    const el = media.current
    if (!el) return
    userPaused.current = !el.paused
    if (userPaused.current) el.pause()
    else void el.play().catch(() => {})
  }

  if (failed) return <div className="wk-shot overflow-hidden mix-blend-screen"><img src={still} alt={label} {...imageDimensions(still)} className="block aspect-video w-full object-cover" /></div>

  return (
    <>
      <div className="wk-shot overflow-hidden mix-blend-screen">
        <video
          ref={media}
          src={film}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          className="block aspect-video w-full object-cover"
        />
      </div>
      <button
        type="button"
        onClick={toggle}
        className="label absolute right-3 bottom-3 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/50 bg-black px-3.5 text-fg! hover:border-white sm:right-5 sm:bottom-5"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
          {playing ? <path d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path d="M5 3v10l8-5z" />}
        </svg>
        {playing ? 'Pause preview' : 'Play preview'}
      </button>
    </>
  )
}
