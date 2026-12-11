import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { Reel } from '../../data/site'
import { Sparkle } from './Decor'
import {
  markUserPaused,
  registerVideo,
  setVideoVisibility,
  subscribeVideoFocus,
  unregisterVideo,
} from './videoFocus'

const FRAME_COLORS = ['#ff4fae', '#7a5cff', '#ffd23f', '#6fd8ff', '#9fe7dc'] as const
const ROTATIONS = ['-rotate-[0.6deg]', 'rotate-[0.4deg]', '-rotate-[0.3deg]', 'rotate-[0.6deg]'] as const

/**
 * A vertical reel with a cute galaxy sticker frame.
 * Only one video on the whole page plays at a time: the one closest
 * to the centre of the screen. See videoFocus.ts for the shared rule.
 * The short title sits on the frame itself.
 */
export function ReelCard({ reel, index = 0 }: { reel: Reel; index?: number }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [userPaused, setUserPaused] = useState(false)
  const [active, setActive] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const frame = FRAME_COLORS[index % FRAME_COLORS.length]
  const rotate = ROTATIONS[index % ROTATIONS.length]
  // Unique per card, not per file: the same clip may also appear as a
  // cover video, and the shared rule must still allow only one play.
  const key = `reel:${reel.src}:${index}`

  // Register this video with the shared one-playing rule.
  useEffect(() => {
    registerVideo(key, 'reel')
    const off = subscribeVideoFocus((winner) => setActive(winner === key))
    return () => {
      off()
      unregisterVideo(key)
    }
  }, [key])

  // Report how much of this card is on screen. The shared rule then
  // picks the card whose centre is nearest the screen centre.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const obs = new IntersectionObserver(
      (obsEntries) => {
        for (const e of obsEntries) {
          const rect = e.boundingClientRect
          const centre = window.innerHeight / 2
          setVideoVisibility(key, e.intersectionRatio, rect.top + rect.height / 2 - centre)
        }
      },
      { threshold: [0, 0.1, 0.35, 0.55, 0.8, 1] },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [key])

  // Play only while this card is the chosen one, and the user has
  // not pressed pause on it.
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (active && !userPaused) v.play().catch(() => {})
    else v.pause()
  }, [active, userPaused])

  // Keep the button in step with the real <video> state. The shared
  // rule pauses cards that lose the floor, without any tap, so React
  // state alone cannot tell what the button should show.
  useEffect(() => {
    const v = video.current
    if (!v) return
    const sync = () => setIsPlaying(!v.paused && !v.ended)
    v.addEventListener('playing', sync)
    v.addEventListener('pause', sync)
    v.addEventListener('ended', sync)
    sync()
    return () => {
      v.removeEventListener('playing', sync)
      v.removeEventListener('pause', sync)
      v.removeEventListener('ended', sync)
    }
  }, [])

  const toggle = () => {
    // Read the real state of the <video>, not only React state. The
    // shared rule may have paused this card after a tap, so React
    // state alone can point the wrong way.
    const v = video.current
    const isPlaying = v ? !v.paused : false
    const nextPaused = isPlaying ? true : false
    setUserPaused(nextPaused)
    markUserPaused(key, nextPaused)
    if (v) {
      if (nextPaused) v.pause()
      else v.play().catch(() => {})
    }
  }

  // The button shows the real state of the video.
  const showPlay = !isPlaying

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
            preload="metadata"
            aria-label={reel.label}
            onClick={toggle}
            className="block size-full max-w-full cursor-pointer object-cover"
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
            onClick={toggle}
            aria-label={showPlay ? `Play ${reel.label}` : `Pause ${reel.label}`}
            className="absolute bottom-9 right-2 grid size-8 place-items-center rounded-full bg-bg/70 text-fg backdrop-blur-sm transition-colors hover:bg-pink hover:text-bg"
          >
            {showPlay ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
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
