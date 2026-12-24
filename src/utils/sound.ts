// Subtle Web Audio pentatonic chimes inspired by bright Southern Vietnamese folk warmth.
// No external MP3 dependencies required!

let audioCtx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return null
      audioCtx = new Ctx()
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume()
    }
    return audioCtx
  } catch {
    return null
  }
}

export function playOpenEnvelopeChime(muted: boolean): void {
  if (muted) return
  const ctx = getCtx()
  if (!ctx) return

  // Bright cheerful pentatonic arpeggio: C5 - D5 - E5 - G5 - A5 - C6
  const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
  const now = ctx.currentTime

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = i % 2 === 0 ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(freq, now + i * 0.085)

    gain.gain.setValueAtTime(0.0001, now + i * 0.085)
    gain.gain.exponentialRampToValueAtTime(0.085, now + i * 0.085 + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.72)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.085)
    osc.stop(now + i * 0.085 + 0.78)
  })
}

export function playPopChime(muted: boolean): void {
  if (muted) return
  const ctx = getCtx()
  if (!ctx) return

  const now = ctx.currentTime
  const notes = [659.25, 987.77]
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now + i * 0.055)
    gain.gain.setValueAtTime(0.0001, now + i * 0.055)
    gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.055 + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.35)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.055)
    osc.stop(now + i * 0.055 + 0.38)
  })
}
