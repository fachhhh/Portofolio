import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'hf-portfolio-sfx'

type SoundCue = 'hover' | 'confirm' | 'back' | 'select' | 'transition' | 'paperFlight'

let enabled = (() => {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
})()

const listeners = new Set<() => void>()
let audioContext: AudioContext | null = null
const buffers = new Map<'hover' | 'confirm', AudioBuffer>()
let preloadStarted = false
let lastHoverTime = 0

function notify() {
  listeners.forEach((listener) => listener())
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioContext) {
    const Ctor = window.AudioContext
      ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    try {
      audioContext = new Ctor()
    } catch {
      return null
    }
  }
  if (audioContext.state === 'suspended') {
    void audioContext.resume().catch(() => {})
  }
  return audioContext
}

async function loadSample(name: 'hover' | 'confirm', url: string) {
  const ctx = getContext()
  if (!ctx || buffers.has(name)) return
  try {
    const response = await fetch(url)
    if (!response.ok) return
    const arrayBuffer = await response.arrayBuffer()
    const decoded = await ctx.decodeAudioData(arrayBuffer)
    buffers.set(name, decoded)
  } catch {
    // Graceful fallback to Web Audio synth below.
  }
}

function ensureSamplesLoaded() {
  if (preloadStarted || typeof window === 'undefined') return
  preloadStarted = true
  void loadSample('hover', '/audio/hover.mp3')
  void loadSample('confirm', '/audio/confirm.mp3')
}

function playBuffer(name: 'hover' | 'confirm', gainValue: number): boolean {
  const ctx = getContext()
  const buffer = buffers.get(name)
  if (!ctx || !buffer) return false
  try {
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    gain.gain.value = gainValue
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start(0)
    return true
  } catch {
    return false
  }
}

function playSynthTone(
  type: OscillatorType,
  startFreq: number,
  endFreq: number,
  duration: number,
  volume: number,
  delay = 0,
) {
  const ctx = getContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(startFreq, now)
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration)
    }
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(volume, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  } catch {
    // Ignore autoplay errors silently.
  }
}

export function playSound(cue: SoundCue) {
  if (!enabled || typeof window === 'undefined') return
  ensureSamplesLoaded()

  if (cue === 'hover') {
    const now = performance.now()
    if (now - lastHoverTime < 48) return
    lastHoverTime = now
    if (!playBuffer('hover', 0.24)) {
      playSynthTone('triangle', 880, 1180, 0.045, 0.06)
    }
    return
  }

  if (cue === 'confirm') {
    if (!playBuffer('confirm', 0.34)) {
      playSynthTone('square', 520, 780, 0.07, 0.06, 0)
      playSynthTone('triangle', 780, 1046, 0.11, 0.08, 0.05)
    }
    return
  }

  if (cue === 'select') {
    playSynthTone('triangle', 660, 990, 0.055, 0.07)
    return
  }

  if (cue === 'back') {
    playSynthTone('triangle', 480, 260, 0.085, 0.08, 0)
    playSynthTone('square', 300, 190, 0.08, 0.035, 0.04)
    return
  }

  if (cue === 'transition') {
    playSynthTone('sawtooth', 170, 58, 0.14, 0.065, 0)
    playSynthTone('triangle', 640, 220, 0.12, 0.05, 0.02)
    return
  }

  if (cue === 'paperFlight') {
    playSynthTone('triangle', 523.25, 659.25, 0.12, 0.07, 0)
    playSynthTone('triangle', 659.25, 783.99, 0.14, 0.07, 0.08)
    playSynthTone('triangle', 783.99, 1046.5, 0.22, 0.08, 0.16)
  }
}

export function isSoundEnabled(): boolean {
  return enabled
}

export function setSoundEnabled(next: boolean) {
  if (enabled === next) return
  enabled = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
  } catch {
    // Ignore storage restriction.
  }
  notify()
  if (next) {
    getContext()
    ensureSamplesLoaded()
    playSound('confirm')
  }
}

export function toggleSound() {
  setSoundEnabled(!enabled)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribe, isSoundEnabled, () => false)
}
