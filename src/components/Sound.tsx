import { useEffect, useState } from 'react'
import { blip, isSoundOn, onSoundChange, setSound, soundChoice } from '../lib/sound'

function useSoundOn() {
  const [on, setOn] = useState(isSoundOn)
  useEffect(() => onSoundChange(setOn), [])
  return on
}

// Header switch with four little level bars that dance while sound is on.
export function SoundToggle() {
  const on = useSoundOn()
  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      data-sound-control
      aria-pressed={on}
      aria-label={on ? 'Turn sound off' : 'Turn sound on'}
      className="label flex min-h-11 min-w-11 items-center justify-center gap-2 text-fg! transition-opacity hover:opacity-70"
    >
      <span className="flex h-3 items-end gap-[2px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-[2px] origin-bottom bg-current ${on ? 'animate-[eq_0.9s_ease-in-out_infinite] motion-reduce:animate-none' : ''}`}
            style={{ height: on ? '100%' : '25%', animationDelay: `${i * -0.22}s` }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">Sound {on ? 'on' : 'off'}</span>
    </button>
  )
}

// First visit: ask once at the bottom (ALCHE-style). A saved "on" resumes on the first gesture,
// since browsers only start audio after the visitor interacts.
export function SoundPrompt() {
  const [ask, setAsk] = useState(false)

  useEffect(() => {
    const choice = soundChoice()
    if (choice === 'on') {
      const detach = () => {
        window.removeEventListener('click', resume, true)
        window.removeEventListener('keydown', resume, true)
      }
      const resume = (event: Event) => {
        if (!event.isTrusted || (event instanceof KeyboardEvent && !['Enter', ' ', 'ArrowDown'].includes(event.key))) return
        detach()
        if (event.target instanceof Element && event.target.closest('[data-sound-control]')) return
        setSound(true, true)
      }
      window.addEventListener('click', resume, true)
      window.addEventListener('keydown', resume, true)
      return detach
    }
    if (choice === null) {
      const t = setTimeout(() => { if (soundChoice() === null) setAsk(true) }, 4500)
      const unsubscribe = onSoundChange(() => setAsk(false))
      return () => { clearTimeout(t); unsubscribe() }
    }
  }, [])

  // a global hover blip for links and buttons (no-op while sound is off)
  useEffect(() => {
    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = (e.target instanceof Element ? e.target.closest('a, button') : null)
      const from = (e.relatedTarget instanceof Element ? e.relatedTarget.closest('a, button') : null)
      if (el && el !== from && !el.hasAttribute('data-sound-control')) blip()
    }
    window.addEventListener('pointerover', over)
    return () => window.removeEventListener('pointerover', over)
  }, [])

  if (!ask) return null
  const choose = (v: boolean) => {
    setSound(v)
    setAsk(false)
  }
  return (
    <div role="dialog" aria-label="Sound" className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-[90] flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-grid bg-bg p-3 pl-4 sm:rounded-full sm:py-2 sm:pr-2 sm:pl-5 sm:inset-x-auto sm:right-8 sm:bottom-8">
      <p className="label text-fg!">Enable subtle sound effects?</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => choose(true)} data-sound-control className="label inline-flex min-h-11 items-center rounded-full bg-fg px-4 text-bg! sm:min-h-0 sm:py-2">
          Sound on
        </button>
        <button type="button" onClick={() => choose(false)} data-sound-control className="label inline-flex min-h-11 items-center rounded-full border border-grid px-4 text-fg! sm:min-h-0 sm:py-2">
          No thanks
        </button>
      </div>
    </div>
  )
}
