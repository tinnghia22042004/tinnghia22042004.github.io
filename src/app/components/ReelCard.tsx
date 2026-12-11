import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { Reel } from '../../data/site'
import { Sparkle } from './Decor'

const FRAME_COLORS = ['#ff4fae', '#7a5cff', '#ffd23f', '#6fd8ff', '#9fe7dc'] as const
const ROTATIONS = ['-rotate-[0.6deg]', 'rotate-[0.4deg]', '-rotate-[0.3deg]', 'rotate-[0.6deg]'] as const

type ReelFocus = CustomEvent<{ src: string }>

/**
 * A vertical reel with a cute galaxy sticker frame.
 * Only one reel plays at a time: the one most centred on screen.
 * Scrolling or tapping another reel pauses the rest. The short title
 * sits on the frame itself.
 */
export function ReelCard({ reel, index = 0 }: { reel: Reel; index?: number }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)

  const frame = FRAME_COLORS[index % FRAME_COLORS.length]
  const rotate = ROTATIONS[index % ROTATIONS.length]

  // Claim focus when this card fills most of the middle of the viewport.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.55) {
            window.dispatchEvent(new CustomEvent('reel:focus', { detail: { src: reel.src } }) as ReelFocus)
          }
        }
      },
      { threshold: [0, 0.55, 0.8] },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [reel.src])

  useEffect(() => {
    const onFocus = (e: Event) => setFocused((e as ReelFocus).detail.src === reel.src)
    window.addEventListener('reel:focus', onFocus)
    return () => window.removeEventListener('reel:focus', onFocus)
  }, [reel.src])

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (focused && !paused) {
      v.play().catch(() => {})
    } else if (!focused || paused) v.pause()
  }, [focused, paused])

  return (
    <div ref={wrap} className={`group/v relative ${rotate}`}>
      {/* offset sticker shadow */}
      <span
        aria-hidden
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[18px] opacity-80"
        style={{ background: frame }}
      />
      <div
        className="relative overflow-hidden rounded-[16px] border-[3px] bg-bg shadow-[0_12px_28px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover/v:-translate-y-1"
        style={{ borderColor: frame }}
      >
        <div className="relative aspect-[9/16] w-full overflow-hidden bg-surface">
          <video
            ref={video}
            src={reel.src}
            poster={reel.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={reel.label}
            className="block size-full max-w-full object-cover"
          />
          {/* soft gloss, so the frame reads as a sticker, not a plain player */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/25 to-transparent"
          />
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-bg/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-fg/80 backdrop-blur-sm">
            {String(index + 1).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => {
              const nextPaused = !paused
              setPaused(nextPaused)
              if (!nextPaused) {
                setFocused(true)
                window.dispatchEvent(new CustomEvent('reel:focus', { detail: { src: reel.src } }) as ReelFocus)
                video.current?.play().catch(() => {})
              }
            }}
            aria-label={paused ? `Play ${reel.label}` : `Pause ${reel.label}`}
            className="absolute bottom-9 right-2 grid size-8 place-items-center rounded-full bg-bg/70 text-fg backdrop-blur-sm transition-colors hover:bg-pink hover:text-bg"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
          {/* short content title, on the frame */}
          <p className="pointer-events-none absolute inset-x-1.5 bottom-1.5 flex justify-center">
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-bg/20 bg-fg px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink shadow-sm">
              <Sparkle className="size-2 shrink-0" color={frame} />
              <span className="truncate">{reel.label}</span>
            </span>
          </p>
        </div>
      </div>
      <Sparkle
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-2 size-4 animate-twinkle"
        color={frame}
      />
    </div>
  )
}
