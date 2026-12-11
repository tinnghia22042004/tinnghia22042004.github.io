import { useEffect, useRef, useState } from 'react'

import type { Project, Reel } from '../../data/site'
import { Planet, Rocket, Stars, Comet } from './Galaxy'
import { Sparkle } from './Decor'
import {
  registerVideo,
  setVideoVisibility,
  subscribeVideoFocus,
  unregisterVideo,
} from './videoFocus'

const FRAME_COLORS = ['#ff4fae', '#7a5cff', '#ffd23f'] as const
const ROTATIONS = ['-rotate-2', 'rotate-1', 'rotate-2'] as const

function CoverVideo({ reel, index, copy, className = '' }: { reel: Reel; index: number; copy: number; className?: string }) {
  const wrap = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)

  const frame = FRAME_COLORS[index % FRAME_COLORS.length]
  const rotate = ROTATIONS[index % ROTATIONS.length]
  const isCenter = index === 1
  // Unique per copy: cover and reel may show the same clip, and the
  // shared rule must still allow only one video to play.
  const key = `cover:${reel.src}:${index}:${copy}`

  // Same shared rule as the reel grid: only one video plays on the
  // page, the one closest to the centre of the screen.
  useEffect(() => {
    registerVideo(key, 'cover')
    const off = subscribeVideoFocus((winner) => setActive(winner === key))
    return () => {
      off()
      unregisterVideo(key)
    }
  }, [key])

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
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

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (active) v.play().catch(() => {})
    else v.pause()
  }, [active])

  return (
    <figure ref={wrap} className={`group/v relative ${rotate} ${className}`}>
      {/* offset shadow blob — cute sticker edge */}
      <span
        aria-hidden
        className="absolute inset-0 translate-x-2 translate-y-2 rounded-[22px] opacity-90 sm:translate-x-3 sm:translate-y-3"
        style={{ background: frame }}
      />
      {/* white offset ring */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-[22px] bg-white/10 ring-1 ring-white/25 backdrop-blur-[2px]"
      />
      <div
        className="relative overflow-hidden rounded-[20px] border-[3px] bg-bg shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover/v:-translate-y-1.5"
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
            className="block size-full max-w-full object-cover"
          />
          {/* gloss shine */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/25 to-transparent"
          />
          {/* label tag */}
          <figcaption className="absolute inset-x-2 bottom-2 flex justify-center">
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-bg/20 bg-fg px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink shadow-sm sm:text-[10px]">
              <Sparkle className="size-2.5 shrink-0" color={frame} />
              <span className="truncate">{reel.label}</span>
            </span>
          </figcaption>
        </div>
      </div>
      {/* corner sparkles */}
      <Sparkle
        className={`pointer-events-none absolute -top-3 ${isCenter ? '-right-3' : '-left-3'} size-6 animate-twinkle sm:size-7`}
        color={frame}
      />
      {isCenter && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-3 -left-3 size-4 rounded-full border-2 border-yellow bg-pink sm:size-5"
        />
      )}
    </figure>
  )
}

/**
 * Cover of a project. With cover reels it shows a cute galaxy collage:
 * rotated video cards with coloured sticker frames, sparkles and planets.
 * Without reels it falls back to the still cover image.
 */
export function CoverMedia({
  project,
  className = '',
}: {
  project: Project
  className?: string
}) {
  if (!project.coverReels || project.coverReels.length === 0) {
    return (
      <div className={`overflow-hidden rounded-image ${className}`}>
        <img src={project.cover} alt={project.title} className="size-full object-cover" loading="lazy" />
      </div>
    )
  }

  const many = project.coverReels.length > 1

  if (!many) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <CoverVideo reel={project.coverReels[0]} index={0} copy={0} className="w-[240px]" />
      </div>
    )
  }

  const reels = project.coverReels
  const center = reels[Math.floor(reels.length / 2)]
  const sides = reels.filter(r => r !== center)

  return (
    <div className={`starfield relative overflow-visible px-2 py-6 sm:py-8 ${className}`}>
      {/* background galaxy bits */}
      <Planet className="pointer-events-none absolute left-0 top-2 size-14 animate-float opacity-90 sm:size-20" />
      <Stars className="pointer-events-none absolute right-1 top-3 w-12 animate-twinkle sm:w-16" color="#ffd23f" />
      <Comet className="pointer-events-none absolute bottom-4 left-6 hidden h-6 w-28 animate-drift sm:block" />
      <Rocket className="pointer-events-none absolute -right-1 bottom-6 hidden w-10 animate-float sm:block sm:w-14" />
      <Sparkle className="pointer-events-none absolute left-[8%] top-[46%] hidden size-5 animate-twinkle sm:block" color="#9fe7dc" />
      <span
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-[44%] hidden size-3 rounded-full bg-lilac animate-twinkle sm:block"
      />

      {/* Mobile: one large center phone with two smaller phones peeking at the sides. */}
      <div className="relative flex items-start justify-center sm:hidden">
        {sides[0] && (
          <div className="relative z-0 mt-4 shrink-0 -mr-11">
            <CoverVideo reel={sides[0]} index={reels.indexOf(sides[0])} copy={0} className="w-[104px] shrink-0" />
          </div>
        )}
        <div className="relative z-10 shrink-0">
          <CoverVideo reel={center} index={reels.indexOf(center)} copy={0} className="w-[190px] shrink-0" />
        </div>
        {sides[1] && (
          <div className="relative z-0 mt-4 shrink-0 -ml-11">
            <CoverVideo reel={sides[1]} index={reels.indexOf(sides[1])} copy={0} className="w-[104px] shrink-0" />
          </div>
        )}
      </div>

      {/* Desktop: the three phones stand side by side. */}
      <div className="relative hidden items-start justify-center gap-5 sm:flex">
        {reels.map((reel, i) => (
          <div key={reel.src} className={i === 1 ? 'relative z-10 mt-4 sm:mt-6' : 'relative z-0'}>
            <CoverVideo reel={reel} index={i} copy={1} className="w-[240px] sm:w-[260px]" />
          </div>
        ))}
      </div>
    </div>
  )
}
