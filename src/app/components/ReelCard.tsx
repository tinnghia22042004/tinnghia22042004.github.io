import { useInView } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { Reel } from '../../data/site'

/** A vertical reel. It plays muted and on loop while it is on screen. */
export function ReelCard({ reel, index = 0 }: { reel: Reel; index?: number }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(wrap, { margin: '0px 0px -12% 0px' })
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (inView && !paused) v.play().catch(() => {})
    else v.pause()
  }, [inView, paused])

  return (
    <div ref={wrap} className="group relative">
      <div className="relative aspect-[9/16] overflow-hidden rounded-image bg-surface">
        <video
          ref={video}
          src={reel.src}
          poster={reel.poster}
          muted
          loop
          playsInline
          preload="none"
          className="size-full object-cover"
        />
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-bg/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-fg/80 backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? `Play ${reel.label}` : `Pause ${reel.label}`}
          className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-full bg-bg/70 text-fg backdrop-blur-sm transition-colors hover:bg-pink hover:text-bg"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      </div>
      <p className="mt-2 text-[12px] text-muted">{reel.label}</p>
    </div>
  )
}
