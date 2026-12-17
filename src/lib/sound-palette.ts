// Glass: a soft two-note signature, short tactile taps, and a low airy sweep.
// No downloaded media or continuous score. These are the same cues used in the audio preview.
export const MIX_LEVEL = 0.62
type Tone = { from: number; to: number; peak: number; attack: number; length: number; at: number }
type Cue = 'enable' | 'hover' | 'tick' | 'sweep'

export const CUES: Record<Exclude<Cue, 'sweep'>, readonly Tone[]> = {
  enable: [
    { from: 392, to: 392, peak: 0.106, attack: 0.026, length: 0.48, at: 0 },
    { from: 587.33, to: 587.33, peak: 0.066, attack: 0.019, length: 0.51, at: 0.1 },
    { from: 1174.66, to: 1174.66, peak: 0.011, attack: 0.012, length: 0.22, at: 0.1 },
  ],
  hover: [{ from: 590, to: 515, peak: 0.024, attack: 0.009, length: 0.078, at: 0 }],
  tick: [
    { from: 720, to: 555, peak: 0.038, attack: 0.007, length: 0.068, at: 0 },
    { from: 1120, to: 890, peak: 0.008, attack: 0.006, length: 0.046, at: 0 },
  ],
}
const limit = (duration: number) => Math.min(1.2, Math.max(0.16, Number.isFinite(duration) ? duration : 0.6))

export function cueLength(cue: Cue, duration = 0.6) {
  return cue === 'sweep' ? limit(duration) : Math.max(...CUES[cue].map(tone => tone.at + tone.length))
}

function volume(ctx: BaseAudioContext, output: AudioNode, at: number, peak: number, attack: number, length: number) {
  const amp = ctx.createGain()
  amp.gain.setValueAtTime(0, at)
  amp.gain.linearRampToValueAtTime(peak, at + attack)
  amp.gain.exponentialRampToValueAtTime(0.00001, at + length - 0.008)
  amp.gain.linearRampToValueAtTime(0, at + length)
  amp.connect(output)
  return amp
}

function note(ctx: BaseAudioContext, out: AudioNode, spec: Tone, at: number, level: number) {
  const time = at + spec.at
  const amp = volume(ctx, out, time, spec.peak * level, spec.attack, spec.length)
  const o = ctx.createOscillator()
  o.type = 'sine'
  o.frequency.setValueAtTime(spec.from, time)
  o.frequency.exponentialRampToValueAtTime(spec.to, time + spec.length)
  o.connect(amp)
  o.start(time)
  o.stop(time + spec.length)
}

const textures = new WeakMap<BaseAudioContext, AudioBuffer>()
function texture(ctx: BaseAudioContext) {
  const cached = textures.get(ctx)
  if (cached) return cached
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 1.2), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let seed = 12673301
  let smooth = 0
  for (let i = 0; i < data.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const white = seed / 2147483648 - 1
    smooth = 0.9 * smooth + 0.1 * white
    data[i] = white * 0.18 + smooth * 0.82
  }
  textures.set(ctx, buffer)
  return buffer
}

export function playCue(ctx: BaseAudioContext, out: AudioNode, cue: Cue, at = ctx.currentTime, duration = 0.6, level = 1) {
  if (cue !== 'sweep') {
    CUES[cue].forEach(tone => note(ctx, out, tone, at, level))
    return
  }
  const len = limit(duration)
  const air = ctx.createBufferSource()
  air.buffer = texture(ctx)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.72
  filter.frequency.setValueAtTime(380, at)
  filter.frequency.exponentialRampToValueAtTime(1280, at + len * 0.38)
  filter.frequency.exponentialRampToValueAtTime(510, at + len)
  air.connect(filter).connect(volume(ctx, out, at, 0.235 * level, len * 0.29, len))
  air.start(at)
  air.stop(at + len)
  note(ctx, out, { from: 234, to: 185, peak: 0.037, attack: len * 0.32, length: len, at: 0 }, at, level)
}
