import { MIX_LEVEL, playCue } from './sound-palette'

// Effects are opt-in. The visitor's choice is remembered, but no sound engine
// is created until a real gesture, and there is no timer-based soundtrack.
const KEY = 'ansh-sound'
let ctx: AudioContext | null = null
let master: GainNode | null = null
let suspendTimer: ReturnType<typeof setTimeout> | undefined
let on = false
let lastHover = -Infinity
let lastSweep = -Infinity
const listeners = new Set<(on: boolean) => void>()

export function soundChoice(): 'on' | 'off' | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'on' || v === 'off' ? v : null
  } catch {
    return null
  }
}
export const isSoundOn = () => on
export function onSoundChange(fn: (on: boolean) => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

function enableAudio() {
  if (ctx && master) return true
  const Ctx = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return false
  try {
    ctx = new Ctx()
    master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    return true
  } catch {
    return false
  }
}

export function setSound(next: boolean, quiet = false) {
  if (next && !enableAudio()) return
  try {
    localStorage.setItem(KEY, next ? 'on' : 'off')
  } catch {
    // Private browsing may prevent saving the choice.
  }
  const changed = on !== next
  on = next
  if (changed) listeners.forEach(fn => fn(on))
  if (!ctx || !master) return
  if (suspendTimer !== undefined) clearTimeout(suspendTimer)
  const time = ctx.currentTime
  master.gain.cancelScheduledValues(time)
  if (next) {
    void ctx.resume().catch(() => {})
    master.gain.setTargetAtTime(MIX_LEVEL, time, 0.028)
    if (changed && !quiet) playCue(ctx, master, 'enable', time + 0.035)
  } else {
    master.gain.setTargetAtTime(0, time, 0.035)
    const context = ctx
    suspendTimer = setTimeout(() => { if (!on) void context.suspend().catch(() => {}) }, 240)
  }
}

function active() {
  return on && !document.hidden && ctx?.state === 'running' && master ? { ctx, master } : null
}

export function tick(at = 0) {
  const audio = active()
  if (!audio) return
  playCue(audio.ctx, audio.master, 'tick', audio.ctx.currentTime + at)
}

export function typing(count = 8, gap = 0.045) {
  const audio = active()
  if (!audio) return
  const steps = Math.min(7, Math.max(0, Math.round(count)))
  for (let i = 0; i < steps; i++) {
    playCue(audio.ctx, audio.master, 'tick', audio.ctx.currentTime + i * Math.max(0.05, gap), 0.6, 0.48)
  }
}

export function blip() {
  const audio = active()
  if (!audio || audio.ctx.currentTime - lastHover < 0.13) return
  lastHover = audio.ctx.currentTime
  playCue(audio.ctx, audio.master, 'hover')
}

export function whoosh(duration = 0.6) {
  const audio = active()
  if (!audio || audio.ctx.currentTime - lastSweep < 0.34) return
  lastSweep = audio.ctx.currentTime
  playCue(audio.ctx, audio.master, 'sweep', audio.ctx.currentTime, duration)
}
